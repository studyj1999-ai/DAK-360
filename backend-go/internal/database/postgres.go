// Package database manages PostgreSQL and Redis connections.
// It provides connection pooling, migration execution, and Redis caching.
package database

import (
        "context"
        "fmt"
        "net"
        "os"
        "time"

        "github.com/studyj1999-ai/dak-os/backend-go/internal/config"

        "github.com/jmoiron/sqlx"
        _ "github.com/lib/pq" // PostgreSQL driver
        "github.com/redis/go-redis/v9"
        "go.uber.org/zap"
)

// ─── PostgreSQL ──────────────────────────────────────────────────────

// resolveIPv4 resolves a hostname to an IPv4 address, forcing Go's pure
// resolver and querying only A records (not AAAA/IPv6).
// This is critical for Render free tier which doesn't support IPv6 outbound.
func resolveIPv4(hostname string) (string, error) {
        // Force Go's pure Go resolver (not cgo) — more reliable on Alpine/containers
        os.Setenv("GODEBUG", "netdns=go")

        // Custom resolver that dials DNS over UDP (not UDP6)
        resolver := &net.Resolver{
                PreferGo: true,
                Dial: func(ctx context.Context, network, address string) (net.Conn, error) {
                        d := net.Dialer{Timeout: 5 * time.Second}
                        // Force "udp" (not "udp6") for DNS queries
                        return d.DialContext(ctx, "udp", address)
                },
        }

        // Query ONLY IPv4 addresses ("ip4" = A records only, no AAAA)
        ips, err := resolver.LookupIP(context.Background(), "ip4", hostname)
        if err != nil {
                return "", fmt.Errorf("IPv4 DNS lookup failed for %s: %w", hostname, err)
        }

        for _, ip := range ips {
                if ipv4 := ip.To4(); ipv4 != nil {
                        return ipv4.String(), nil
                }
        }

        return "", fmt.Errorf("no IPv4 address found for %s (IPv6-only DNS?)", hostname)
}

// ConnectPostgres establishes a connection to PostgreSQL with connection pooling.
// Forces IPv4 by resolving the hostname manually — Render free tier doesn't support IPv6.
func ConnectPostgres(cfg *config.Config) (*sqlx.DB, error) {
        // Step 1: Resolve hostname to IPv4 address
        ipv4, err := resolveIPv4(cfg.DBHost)
        if err != nil {
                // If IPv4 resolution fails, fall back to hostname (will likely fail on Render
                // but at least the error message will be clearer)
                ipv4 = cfg.DBHost
        }

        // Step 2: Build connection string with IPv4 address
        // sslmode=require encrypts but doesn't verify hostname (needed for IP-based connection)
        connStr := fmt.Sprintf(
                "host=%s port=%s user=%s password=%s dbname=%s sslmode=%s",
                ipv4, cfg.DBPort, cfg.DBUser, cfg.DBPassword, cfg.DBName, cfg.DBSSLMode,
        )

        db, err := sqlx.Connect("postgres", connStr)
        if err != nil {
                return nil, fmt.Errorf("failed to connect to PostgreSQL (host=%s, ipv4=%s): %w",
                        cfg.DBHost, ipv4, err)
        }

        // Connection pool settings — tuned for Render free tier (512MB RAM)
        db.SetMaxOpenConns(10)
        db.SetMaxIdleConns(5)
        db.SetConnMaxLifetime(5 * time.Minute)
        db.SetConnMaxIdleTime(2 * time.Minute)

        // Verify connection
        if err := db.Ping(); err != nil {
                return nil, fmt.Errorf("failed to ping PostgreSQL (host=%s, ipv4=%s): %w",
                        cfg.DBHost, ipv4, err)
        }

        return db, nil
}

// RunMigrations executes database schema migrations.
// In production, use golang-migrate or sqlc migration tools.
func RunMigrations(db *sqlx.DB, logger *zap.Logger) error {
        migrations := []string{
                // Knowledge Memory table — stores curated knowledge entries
                `CREATE TABLE IF NOT EXISTS knowledge_memory (
                        id VARCHAR(255) PRIMARY KEY,
                        manual VARCHAR(255) NOT NULL,
                        chapter VARCHAR(255),
                        topic VARCHAR(500) NOT NULL,
                        content TEXT NOT NULL,
                        summary TEXT,
                        rule_number VARCHAR(100),
                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )`,
                // Index for keyword search on content, topic, summary
                `CREATE INDEX IF NOT EXISTS idx_knowledge_content ON knowledge_memory USING gin (to_tsvector('english', content))`,
                `CREATE INDEX IF NOT EXISTS idx_knowledge_topic ON knowledge_memory USING gin (to_tsvector('english', topic))`,

                // Question Intelligence table — AI-scored exam questions
                `CREATE TABLE IF NOT EXISTS question_intelligence (
                        id VARCHAR(255) PRIMARY KEY,
                        question_id VARCHAR(255) UNIQUE NOT NULL,
                        question TEXT NOT NULL,
                        explanation TEXT,
                        reference_source VARCHAR(500),
                        subject VARCHAR(255),
                        topic VARCHAR(500),
                        difficulty_score INTEGER DEFAULT 50,
                        frequency_score INTEGER DEFAULT 50,
                        importance_score INTEGER DEFAULT 50,
                        exam_probability INTEGER DEFAULT 50,
                        scoring_model VARCHAR(100) DEFAULT 'glm-4-2026-06',
                        scored_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )`,

                // OTP Store table — temporary OTP storage for 2FA
                `CREATE TABLE IF NOT EXISTS otp_store (
                        id VARCHAR(255) PRIMARY KEY,
                        identifier VARCHAR(255) NOT NULL,
                        otp VARCHAR(6) NOT NULL,
                        attempts INTEGER DEFAULT 0,
                        expires_at TIMESTAMP NOT NULL,
                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )`,

                // Chat History table — stores DAK AI conversation history
                `CREATE TABLE IF NOT EXISTS chat_history (
                        id SERIAL PRIMARY KEY,
                        user_role VARCHAR(50) DEFAULT 'ASPIRANT',
                        user_message TEXT NOT NULL,
                        ai_reply TEXT,
                        action_type VARCHAR(50) DEFAULT 'general',
                        ai_provider VARCHAR(20) DEFAULT 'none',
                        knowledge_bank_notes INTEGER DEFAULT 0,
                        knowledge_bank_pyqs INTEGER DEFAULT 0,
                        live_web_hits INTEGER DEFAULT 0,
                        external_api_hits INTEGER DEFAULT 0,
                        sources TEXT,
                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )`,

                // Notification table — system notifications
                `CREATE TABLE IF NOT EXISTS notifications (
                        id SERIAL PRIMARY KEY,
                        title VARCHAR(500) NOT NULL,
                        body TEXT,
                        category VARCHAR(100) NOT NULL,
                        priority VARCHAR(20) DEFAULT 'normal',
                        source VARCHAR(255),
                        circle VARCHAR(100),
                        published_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )`,
        }

        for _, migration := range migrations {
                if _, err := db.Exec(migration); err != nil {
                        logger.Error("Migration failed", zap.Error(err), zap.String("sql", migration[:min(100, len(migration))]))
                        return fmt.Errorf("migration failed: %w", err)
                }
        }

        return nil
}

// ─── Redis ───────────────────────────────────────────────────────────

// RedisClient wraps the Redis client with connection management.
type RedisClient struct {
        Client *redis.Client
}

// ConnectRedis establishes a connection to Redis for caching.
func ConnectRedis(cfg *config.Config) (*RedisClient, error) {
        opt, err := redis.ParseURL(cfg.RedisURL)
        if err != nil {
                return nil, fmt.Errorf("failed to parse Redis URL: %w", err)
        }

        client := redis.NewClient(opt)

        // Verify connection
        ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
        defer cancel()
        if err := client.Ping(ctx).Err(); err != nil {
                return nil, fmt.Errorf("failed to ping Redis: %w", err)
        }

        return &RedisClient{Client: client}, nil
}

// Close closes the Redis connection.
func (r *RedisClient) Close() error {
        return r.Client.Close()
}

// Get retrieves a value from Redis cache.
func (r *RedisClient) Get(ctx context.Context, key string) (string, error) {
        return r.Client.Get(ctx, key).Result()
}

// Set stores a value in Redis cache with a TTL.
func (r *RedisClient) Set(ctx context.Context, key string, value string, ttl time.Duration) error {
        return r.Client.Set(ctx, key, value, ttl).Err()
}

// Delete removes a key from Redis cache.
func (r *RedisClient) Delete(ctx context.Context, key string) error {
        return r.Client.Del(ctx, key).Err()
}

// Helper function for min (Go 1.21+ has builtin min, but for compatibility)
func min(a, b int) int {
        if a < b {
                return a
        }
        return b
}

// (database/sql not directly used — sqlx wraps it internally)
