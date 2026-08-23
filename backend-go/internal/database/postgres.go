// Package database manages PostgreSQL and Redis connections.
package database

import (
	"context"
	"fmt"
	"strings"
	"time"

	"github.com/studyj1999-ai/dak-os/backend-go/internal/config"

	"github.com/jmoiron/sqlx"
	_ "github.com/lib/pq" // PostgreSQL driver
	"github.com/redis/go-redis/v9"
	"go.uber.org/zap"
)

// ConnectPostgres establishes a connection to PostgreSQL with connection pooling.
func ConnectPostgres(cfg *config.Config) (*sqlx.DB, error) {
	// Standard PostgreSQL connection string
	// We use the pooler port 6543 for Supabase if detected, as it is much more stable on Render.
	dbPort := cfg.DBPort
	if strings.Contains(cfg.DBHost, "supabase.co") && dbPort == "5432" {
		dbPort = "6543"
	}

	connStr := fmt.Sprintf(
		"host=%s port=%s user=%s password=%s dbname=%s sslmode=%s connect_timeout=10",
		cfg.DBHost, dbPort, cfg.DBUser, cfg.DBPassword, cfg.DBName, cfg.DBSSLMode,
	)

	var db *sqlx.DB
	var err error

	// Retry logic for initial connection - crucial for Render/Supabase cold starts
	for i := 1; i <= 5; i++ {
		db, err = sqlx.Connect("postgres", connStr)
		if err == nil {
			// Test the connection
			if err = db.Ping(); err == nil {
				return setupPool(db), nil
			}
		}
		time.Sleep(time.Duration(i) * time.Second)
	}

	return nil, fmt.Errorf("failed to connect to database after 5 attempts: %w", err)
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
		`CREATE TABLE IF NOT EXISTS knowledge_text_documents (
			id VARCHAR(255) PRIMARY KEY,
			source_module VARCHAR(255) NOT NULL,
			source_export VARCHAR(255) NOT NULL,
			title VARCHAR(1000) NOT NULL,
			content_type VARCHAR(100) NOT NULL,
			content_text TEXT NOT NULL,
			source_reference TEXT NOT NULL,
			verification_status VARCHAR(100) NOT NULL,
			metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
			source_checksum VARCHAR(128) NOT NULL,
			current_version INTEGER NOT NULL DEFAULT 1,
			created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
			updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
		)`,
		`ALTER TABLE knowledge_text_documents ADD COLUMN IF NOT EXISTS source_document VARCHAR(1000)`,
		`ALTER TABLE knowledge_text_documents ADD COLUMN IF NOT EXISTS source_volume VARCHAR(255)`,
		`ALTER TABLE knowledge_text_documents ADD COLUMN IF NOT EXISTS source_chapter VARCHAR(1000)`,
		`ALTER TABLE knowledge_text_documents ADD COLUMN IF NOT EXISTS source_section VARCHAR(1000)`,
		`ALTER TABLE knowledge_text_documents ADD COLUMN IF NOT EXISTS source_page VARCHAR(100)`,
		`ALTER TABLE knowledge_text_documents ADD COLUMN IF NOT EXISTS publication_date DATE`,
		`ALTER TABLE knowledge_text_documents ADD COLUMN IF NOT EXISTS effective_from DATE`,
		`ALTER TABLE knowledge_text_documents ADD COLUMN IF NOT EXISTS effective_until DATE`,
		`ALTER TABLE knowledge_text_documents ADD COLUMN IF NOT EXISTS revision_date DATE`,
		`ALTER TABLE knowledge_text_documents ADD COLUMN IF NOT EXISTS record_status VARCHAR(50) NOT NULL DEFAULT 'active'`,
		`ALTER TABLE knowledge_text_documents ADD COLUMN IF NOT EXISTS last_verified_at TIMESTAMP`,
		`CREATE INDEX IF NOT EXISTS idx_knowledge_text_documents_module ON knowledge_text_documents (source_module, content_type)`,
		`CREATE INDEX IF NOT EXISTS idx_knowledge_text_documents_status ON knowledge_text_documents (record_status, verification_status)`,
		`CREATE INDEX IF NOT EXISTS idx_knowledge_text_documents_search ON knowledge_text_documents USING gin (to_tsvector('english', title || ' ' || content_text || ' ' || source_reference))`,
		`CREATE TABLE IF NOT EXISTS knowledge_text_document_versions (
			id SERIAL PRIMARY KEY,
			document_id VARCHAR(255) NOT NULL REFERENCES knowledge_text_documents(id) ON DELETE CASCADE,
			source_checksum VARCHAR(128) NOT NULL,
			content_text TEXT NOT NULL,
			source_reference TEXT NOT NULL,
			verification_status VARCHAR(100) NOT NULL,
			metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
			imported_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
			superseded_at TIMESTAMP,
			UNIQUE (document_id, source_checksum)
		)`,
		`CREATE INDEX IF NOT EXISTS idx_knowledge_text_versions_document ON knowledge_text_document_versions (document_id, imported_at DESC)`,
		`CREATE TABLE IF NOT EXISTS knowledge_relationships (
			id SERIAL PRIMARY KEY,
			from_document_id VARCHAR(255) NOT NULL REFERENCES knowledge_text_documents(id) ON DELETE CASCADE,
			to_document_id VARCHAR(255) NOT NULL REFERENCES knowledge_text_documents(id) ON DELETE CASCADE,
			relation_type VARCHAR(100) NOT NULL,
			source_reference TEXT,
			verification_status VARCHAR(100) NOT NULL DEFAULT 'unverified',
			metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
			created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
			updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
			UNIQUE (from_document_id, to_document_id, relation_type)
		)`,
		`CREATE INDEX IF NOT EXISTS idx_knowledge_relationships_from ON knowledge_relationships (from_document_id, relation_type)`,
		`CREATE INDEX IF NOT EXISTS idx_knowledge_relationships_to ON knowledge_relationships (to_document_id, relation_type)`,
		`CREATE TABLE IF NOT EXISTS knowledge_structured_rules (
			id VARCHAR(255) PRIMARY KEY,
			domain VARCHAR(100) NOT NULL,
			rule_type VARCHAR(255) NOT NULL,
			rule_value JSONB NOT NULL,
			condition_text TEXT,
			source_document_id VARCHAR(255) REFERENCES knowledge_text_documents(id) ON DELETE RESTRICT,
			source_excerpt TEXT NOT NULL,
			source_page VARCHAR(100),
			effective_from DATE,
			effective_until DATE,
			rule_status VARCHAR(50) NOT NULL DEFAULT 'unverified',
			verification_status VARCHAR(100) NOT NULL DEFAULT 'unverified',
			last_verified_at TIMESTAMP,
			created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
			updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
		)`,
		`CREATE INDEX IF NOT EXISTS idx_knowledge_structured_rules_active ON knowledge_structured_rules (domain, rule_type, rule_status, effective_from)`,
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
		`CREATE TABLE IF NOT EXISTS api_logs (
                        id SERIAL PRIMARY KEY,
                        method VARCHAR(10) NOT NULL,
                        path VARCHAR(500) NOT NULL,
                        status_code INTEGER NOT NULL,
                        response_time_ms INTEGER NOT NULL,
                        ip_address VARCHAR(45),
                        user_agent TEXT,
                        user_role VARCHAR(50) DEFAULT 'anonymous',
                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )`,
		`CREATE INDEX IF NOT EXISTS idx_api_logs_created ON api_logs (created_at)`,
		`CREATE INDEX IF NOT EXISTS idx_api_logs_path ON api_logs (path, method)`,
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
func (r *RedisClient) Get(ctx context.Context, key string) (string, error) {
	return r.Client.Get(ctx, key).Result()
}
func (r *RedisClient) Set(ctx context.Context, key string, value string, ttl time.Duration) error {
	return r.Client.Set(ctx, key, value, ttl).Err()
}
func (r *RedisClient) Delete(ctx context.Context, key string) error {
	return r.Client.Del(ctx, key).Err()
}

// Note: Go 1.21+ provides built-in min(). No custom implementation needed.
