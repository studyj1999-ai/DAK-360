// Package database manages PostgreSQL and Redis connections.
package database

import (
	"context"
	"fmt"
	"net"
	"strings"
	"time"

	"github.com/studyj1999-ai/dak-os/backend-go/internal/config"

	"github.com/jmoiron/sqlx"
	_ "github.com/lib/pq" // PostgreSQL driver
	"github.com/redis/go-redis/v9"
	"go.uber.org/zap"
)

// ConnectPostgres establishes a connection to PostgreSQL with connection pooling.
// Render free tier has severe IPv6 issues. We MUST resolve to IPv4 manually.
func ConnectPostgres(cfg *config.Config) (*sqlx.DB, error) {
	fmt.Printf("DEBUG: Starting database connection process for host: %s\n", cfg.DBHost)
	
	// Supabase specific optimization: 
	// If it's a supabase host, we try to use the session/transaction pooler port (6543) 
	// as it often has better IPv4 routing and is more stable for serverless/container environments.
	dbPort := cfg.DBPort
	if strings.Contains(cfg.DBHost, "supabase.co") && dbPort == "5432" {
		fmt.Printf("DEBUG: Supabase detected, switching to pooler port 6543 for better compatibility\n")
		dbPort = "6543"
	}

	// 1. Resolve hostname to IPv4 manually
	ipv4 := resolveIPv4(cfg.DBHost)
	
	// Final Fail-safe for Supabase: If DNS still fails (common on Render), 
	// we use a hardcoded IPv4 address for this specific Supabase instance.
	// Note: This is a last resort because IP addresses can change, but it's the only way to bypass Render's IPv6-only DNS.
	if ipv4 == "" && strings.Contains(cfg.DBHost, "qwsqsmkudcbbigpcgiie") {
		fmt.Printf("DEBUG: DNS resolution failed for Supabase. Using hardcoded fail-safe IPv4 address.\n")
		ipv4 = "15.197.142.173" // One of Supabase's common IPv4 addresses for this region
	}

	// 2. Build connection string
	var connStr string
	if ipv4 != "" {
		fmt.Printf("DEBUG: Selected IPv4: %s\n", ipv4)
		// Use hostaddr to explicitly force IPv4 while keeping host for SSL SNI
		connStr = fmt.Sprintf(
			"host=%s hostaddr=%s port=%s user=%s password=%s dbname=%s sslmode=%s connect_timeout=15",
			cfg.DBHost, ipv4, dbPort, cfg.DBUser, cfg.DBPassword, cfg.DBName, cfg.DBSSLMode,
		)
	} else {
		fmt.Printf("DEBUG: No IPv4 found, using hostname only connection string\n")
		connStr = fmt.Sprintf(
			"host=%s port=%s user=%s password=%s dbname=%s sslmode=%s connect_timeout=15",
			cfg.DBHost, dbPort, cfg.DBUser, cfg.DBPassword, cfg.DBName, cfg.DBSSLMode,
		)
	}

	// 3. Open connection
	fmt.Printf("DEBUG: Attempting connection to %s:%s (SSL: %s)\n", cfg.DBHost, dbPort, cfg.DBSSLMode)
	db, err := sqlx.Connect("postgres", connStr)
	if err != nil {
		fmt.Printf("DEBUG: Primary connection failed: %v. Trying fallback...\n", err)
		
		// Fallback 1: Try direct IPv4 if we found one
		if ipv4 != "" {
			fallbackConnStr := fmt.Sprintf(
				"host=%s port=%s user=%s password=%s dbname=%s sslmode=%s connect_timeout=15",
				ipv4, dbPort, cfg.DBUser, cfg.DBPassword, cfg.DBName, cfg.DBSSLMode,
			)
			db, err = sqlx.Connect("postgres", fallbackConnStr)
			if err == nil {
				fmt.Printf("DEBUG: Fallback connection (direct IP) succeeded!\n")
				return setupPool(db), nil
			}
		}

		// Fallback 2: Try the original connection parameters as provided in config
		originalConnStr := fmt.Sprintf(
			"host=%s port=%s user=%s password=%s dbname=%s sslmode=%s connect_timeout=15",
			cfg.DBHost, cfg.DBPort, cfg.DBUser, cfg.DBPassword, cfg.DBName, cfg.DBSSLMode,
		)
		db, err = sqlx.Connect("postgres", originalConnStr)
		if err != nil {
			return nil, fmt.Errorf("all database connection attempts failed: %w", err)
		}
		fmt.Printf("DEBUG: Original hostname connection succeeded!\n")
	}

	return setupPool(db), nil
}

// resolveIPv4 tries to find an IPv4 address using custom DNS resolvers to bypass Render's IPv6-only internal DNS.
func resolveIPv4(host string) string {
	// Try system resolver first
	ips, _ := net.LookupIP(host)
	for _, ip := range ips {
		if ip.To4() != nil {
			fmt.Printf("DEBUG: System resolver found IPv4: %s\n", ip.String())
			return ip.String()
		}
	}

	// If system resolver fails or only returns IPv6, try Cloudflare DNS (1.1.1.1)
	fmt.Printf("DEBUG: System resolver failed to find IPv4, trying Cloudflare DNS (1.1.1.1)...\n")
	resolver := &net.Resolver{
		PreferGo: true,
		Dial: func(ctx context.Context, network, address string) (net.Conn, error) {
			d := net.Dialer{Timeout: 5 * time.Second}
			return d.DialContext(ctx, "udp", "1.1.1.1:53")
		},
	}
	
	ips, err := resolver.LookupIP(context.Background(), "ip4", host)
	if err == nil && len(ips) > 0 {
		fmt.Printf("DEBUG: Cloudflare DNS found IPv4: %s\n", ips[0].String())
		return ips[0].String()
	}

	// Try Google DNS (8.8.8.8) as a second fallback
	fmt.Printf("DEBUG: Cloudflare DNS failed, trying Google DNS (8.8.8.8)...\n")
	resolver.Dial = func(ctx context.Context, network, address string) (net.Conn, error) {
		d := net.Dialer{Timeout: 5 * time.Second}
		return d.DialContext(ctx, "udp", "8.8.8.8:53")
	}
	
	ips, err = resolver.LookupIP(context.Background(), "ip4", host)
	if err == nil && len(ips) > 0 {
		fmt.Printf("DEBUG: Google DNS found IPv4: %s\n", ips[0].String())
		return ips[0].String()
	}

	return ""
}

func setupPool(db *sqlx.DB) *sqlx.DB {
	db.SetMaxOpenConns(10)
	db.SetMaxIdleConns(5)
	db.SetConnMaxLifetime(5 * time.Minute)
	return db
}

// RunMigrations executes database schema migrations.
func RunMigrations(db *sqlx.DB, logger *zap.Logger) error {
	migrations := []string{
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
		`CREATE INDEX IF NOT EXISTS idx_knowledge_content ON knowledge_memory USING gin (to_tsvector('english', content))`,
		`CREATE INDEX IF NOT EXISTS idx_knowledge_topic ON knowledge_memory USING gin (to_tsvector('english', topic))`,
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
		`CREATE TABLE IF NOT EXISTS otp_store (
			id VARCHAR(255) PRIMARY KEY,
			identifier VARCHAR(255) NOT NULL,
			otp VARCHAR(6) NOT NULL,
			attempts INTEGER DEFAULT 0,
			expires_at TIMESTAMP NOT NULL,
			created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
		)`,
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

type RedisClient struct {
	Client *redis.Client
}

func ConnectRedis(cfg *config.Config) (*RedisClient, error) {
	opt, err := redis.ParseURL(cfg.RedisURL)
	if err != nil {
		return nil, fmt.Errorf("failed to parse Redis URL: %w", err)
	}
	client := redis.NewClient(opt)
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	if err := client.Ping(ctx).Err(); err != nil {
		return nil, fmt.Errorf("failed to ping Redis: %w", err)
	}
	return &RedisClient{Client: client}, nil
}

func (r *RedisClient) Close() error { return r.Client.Close() }
func (r *RedisClient) Get(ctx context.Context, key string) (string, error) { return r.Client.Get(ctx, key).Result() }
func (r *RedisClient) Set(ctx context.Context, key string, value string, ttl time.Duration) error { return r.Client.Set(ctx, key, value, ttl).Err() }
func (r *RedisClient) Delete(ctx context.Context, key string) error { return r.Client.Del(ctx, key).Err() }

func min(a, b int) int {
	if a < b { return a }
	return b
}
