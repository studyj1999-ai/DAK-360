// Package database manages PostgreSQL and Redis connections.
package database

import (
	"context"
	"fmt"
	"net"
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
	fmt.Printf("DEBUG: Attempting to resolve host: %s\n", cfg.DBHost)
	
	// 1. Resolve hostname to IPv4 manually
	ips, err := net.LookupIP(cfg.DBHost)
	if err != nil {
		return nil, fmt.Errorf("failed to resolve DB host %s: %w", cfg.DBHost, err)
	}

	var ipv4 string
	for _, ip := range ips {
		fmt.Printf("DEBUG: Found IP: %s\n", ip.String())
		if ip.To4() != nil {
			ipv4 = ip.String()
			fmt.Printf("DEBUG: Selected IPv4: %s\n", ipv4)
			break
		}
	}

	if ipv4 == "" {
		return nil, fmt.Errorf("no IPv4 address found for host %s", cfg.DBHost)
	}

	// 2. Build connection string using hostaddr to bypass IPv6 resolution in lib/pq
	// We keep 'host' for SSL SNI but 'hostaddr' for the actual connection
	connStr := fmt.Sprintf(
		"host=%s hostaddr=%s port=%s user=%s password=%s dbname=%s sslmode=%s connect_timeout=15",
		cfg.DBHost, ipv4, cfg.DBPort, cfg.DBUser, cfg.DBPassword, cfg.DBName, cfg.DBSSLMode,
	)
	
	fmt.Printf("DEBUG: Connecting with hostaddr strategy (host=%s, hostaddr=%s)\n", cfg.DBHost, ipv4)

	// 3. Open connection (Open doesn't actually connect, use Connect to Open+Ping)
	db, err := sqlx.Connect("postgres", connStr)
	if err != nil {
		// Fallback: Try WITHOUT hostaddr if it fails (some providers might be picky)
		fmt.Printf("Warning: hostaddr connection failed, trying simple host IP: %v\n", err)
		simpleConnStr := fmt.Sprintf(
			"host=%s port=%s user=%s password=%s dbname=%s sslmode=%s connect_timeout=15",
			ipv4, cfg.DBPort, cfg.DBUser, cfg.DBPassword, cfg.DBName, cfg.DBSSLMode,
		)
		db, err = sqlx.Connect("postgres", simpleConnStr)
		if err != nil {
			return nil, fmt.Errorf("failed to connect to PostgreSQL (IPv4: %s): %w", ipv4, err)
		}
	}

	// 4. Pool settings
	db.SetMaxOpenConns(10)
	db.SetMaxIdleConns(5)
	db.SetConnMaxLifetime(5 * time.Minute)

	return db, nil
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
