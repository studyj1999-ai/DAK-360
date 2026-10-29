// Package database manages PostgreSQL and Redis connections.
package database

import (
	"context"
	"database/sql"
	"fmt"
	"strings"
	"time"

	"github.com/studyj1999-ai/dak-os/backend-go/internal/config"

	"github.com/jmoiron/sqlx"
	_ "github.com/lib/pq" // PostgreSQL driver
	"github.com/redis/go-redis/v9"
	"go.uber.org/zap"
)

// OpenPostgres opens a LAZY PostgreSQL handle without connecting. The
// returned *sqlx.DB is safe to hand to handlers immediately: pings and
// queries keep retrying the connection underneath, and every call simply
// returns an error while the database is unreachable. The server can
// therefore boot — and /api/v1/health can answer "degraded" — even when
// Supabase is paused or the dashboard env vars are not set yet, so a
// database outage can never fail a Render deploy again.
func OpenPostgres(cfg *config.Config) (*sqlx.DB, error) {
	dbPort := cfg.DBPort
	if strings.Contains(cfg.DBHost, "supabase.co") && dbPort == "5432" {
		dbPort = "6543"
	}

	connStr := fmt.Sprintf(
		"host=%s port=%s user=%s password=%s dbname=%s sslmode=%s connect_timeout=10",
		cfg.DBHost, dbPort, cfg.DBUser, cfg.DBPassword, cfg.DBName, cfg.DBSSLMode,
	)

	sqlDB, err := sql.Open("postgres", connStr)
	if err != nil {
		return nil, fmt.Errorf("failed to open postgres handle: %w", err)
	}
	return setupPool(sqlx.NewDb(sqlDB, "postgres")), nil
}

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
		`CREATE TABLE IF NOT EXISTS academy_source_documents (
                        id VARCHAR(120) PRIMARY KEY,
                        title VARCHAR(500) NOT NULL,
                        authority VARCHAR(255) NOT NULL,
                        source_kind VARCHAR(80) NOT NULL,
                        source_url TEXT,
                        source_file_name VARCHAR(500),
                        publication_note TEXT,
                        verification_status VARCHAR(40) NOT NULL,
                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )`,
		`CREATE TABLE IF NOT EXISTS academy_exams (
                        id VARCHAR(120) PRIMARY KEY,
                        code VARCHAR(80) UNIQUE NOT NULL,
                        title VARCHAR(255) NOT NULL,
                        subtitle TEXT,
                        status VARCHAR(40) NOT NULL,
                        sort_order INTEGER NOT NULL DEFAULT 0,
                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )`,
		`CREATE TABLE IF NOT EXISTS academy_papers (
                        id VARCHAR(120) PRIMARY KEY,
                        exam_id VARCHAR(120) NOT NULL REFERENCES academy_exams(id) ON DELETE CASCADE,
                        code VARCHAR(80) NOT NULL,
                        title VARCHAR(500) NOT NULL,
                        duration_minutes INTEGER,
                        maximum_marks INTEGER,
                        question_count INTEGER,
                        eligibility_note TEXT,
                        content_status VARCHAR(40) NOT NULL,
                        sort_order INTEGER NOT NULL DEFAULT 0,
                        UNIQUE(exam_id, code)
                )`,
		`CREATE TABLE IF NOT EXISTS academy_syllabus_topics (
                        id VARCHAR(160) PRIMARY KEY,
                        paper_id VARCHAR(120) NOT NULL REFERENCES academy_papers(id) ON DELETE CASCADE,
                        section_label VARCHAR(255),
                        source_document_id VARCHAR(120) REFERENCES academy_source_documents(id),
                        source_label VARCHAR(500) NOT NULL,
                        source_section VARCHAR(500),
                        source_page_reference VARCHAR(255),
                        title VARCHAR(500) NOT NULL,
                        syllabus_text TEXT NOT NULL,
                        question_allocation VARCHAR(120),
                        content_status VARCHAR(40) NOT NULL,
                        sort_order INTEGER NOT NULL DEFAULT 0,
                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )`,
		`CREATE INDEX IF NOT EXISTS idx_academy_topics_paper ON academy_syllabus_topics(paper_id, sort_order)`,
		`CREATE TABLE IF NOT EXISTS academy_study_materials (
                                id VARCHAR(160) PRIMARY KEY,
                        topic_id VARCHAR(160) UNIQUE NOT NULL REFERENCES academy_syllabus_topics(id) ON DELETE CASCADE,
                        official_extract TEXT,
                        extract_source_reference TEXT,
                        extract_page_reference VARCHAR(255),
                        explanation_en TEXT,
                        explanation_hi TEXT,
                        verification_status VARCHAR(40) NOT NULL,
                        content_version INTEGER NOT NULL DEFAULT 1,
                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                        )`,
		`ALTER TABLE academy_study_materials ADD COLUMN IF NOT EXISTS explanation_hinglish TEXT`,
		`ALTER TABLE academy_study_materials ADD COLUMN IF NOT EXISTS learning_objective TEXT`,
		`ALTER TABLE academy_study_materials ADD COLUMN IF NOT EXISTS key_definitions TEXT`,
		`ALTER TABLE academy_study_materials ADD COLUMN IF NOT EXISTS example_text TEXT`,
		`ALTER TABLE academy_study_materials ADD COLUMN IF NOT EXISTS exam_focus TEXT`,
		`ALTER TABLE academy_study_materials ADD COLUMN IF NOT EXISTS quick_revision TEXT`,
		`ALTER TABLE academy_study_materials ADD COLUMN IF NOT EXISTS teaching_aid_label VARCHAR(255)`,
		`ALTER TABLE academy_study_materials ADD COLUMN IF NOT EXISTS teaching_aid_text TEXT`,
		`CREATE TABLE IF NOT EXISTS academy_chapter_notes (
                        id VARCHAR(180) PRIMARY KEY,
                        topic_id VARCHAR(160) NOT NULL REFERENCES academy_syllabus_topics(id) ON DELETE CASCADE,
                        source_document_id VARCHAR(120) NOT NULL REFERENCES academy_source_documents(id),
                        note_kind VARCHAR(60) NOT NULL,
                        title VARCHAR(500) NOT NULL,
                        body TEXT NOT NULL,
                        source_reference TEXT,
                        source_url TEXT,
                        verification_status VARCHAR(40) NOT NULL,
                        current_facts_allowed BOOLEAN NOT NULL DEFAULT FALSE,
                        effective_date DATE,
                        reviewed_at TIMESTAMP,
                        content_version INTEGER NOT NULL DEFAULT 1,
                        sort_order INTEGER NOT NULL DEFAULT 0,
                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                        UNIQUE(topic_id, sort_order)
                )`,
		`CREATE INDEX IF NOT EXISTS idx_academy_chapter_notes_topic ON academy_chapter_notes(topic_id, sort_order)`,
		`CREATE TABLE IF NOT EXISTS academy_knowledge_units (
                        id VARCHAR(180) PRIMARY KEY,
                        source_document_id VARCHAR(120) NOT NULL REFERENCES academy_source_documents(id) ON DELETE CASCADE,
                        parent_unit_id VARCHAR(180) REFERENCES academy_knowledge_units(id) ON DELETE CASCADE,
                        unit_kind VARCHAR(60) NOT NULL,
                        title VARCHAR(500) NOT NULL,
                        section_reference VARCHAR(500),
                        page_reference VARCHAR(255),
                        bounded_text TEXT,
                        content_summary TEXT,
                        verification_status VARCHAR(40) NOT NULL,
                        current_facts_allowed BOOLEAN NOT NULL DEFAULT FALSE,
                        effective_date DATE,
                        reviewed_at TIMESTAMP,
                        content_version INTEGER NOT NULL DEFAULT 1,
                        sort_order INTEGER NOT NULL DEFAULT 0,
                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )`,
		`CREATE INDEX IF NOT EXISTS idx_academy_knowledge_units_source ON academy_knowledge_units(source_document_id, sort_order)`,
		`CREATE TABLE IF NOT EXISTS academy_topic_visual_blueprints (
                        id VARCHAR(180) PRIMARY KEY,
                        topic_id VARCHAR(160) NOT NULL REFERENCES academy_syllabus_topics(id) ON DELETE CASCADE,
                        source_document_id VARCHAR(120) REFERENCES academy_source_documents(id),
                        visual_kind VARCHAR(60) NOT NULL,
                        title VARCHAR(500) NOT NULL,
                        visual_data JSONB NOT NULL,
                        source_basis TEXT,
                        verification_status VARCHAR(40) NOT NULL,
                        sort_order INTEGER NOT NULL DEFAULT 0,
                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )`,
		`CREATE INDEX IF NOT EXISTS idx_academy_visual_blueprints_topic ON academy_topic_visual_blueprints(topic_id, sort_order)`,
		`CREATE TABLE IF NOT EXISTS academy_questions (
                        id VARCHAR(160) PRIMARY KEY,
                        topic_id VARCHAR(160) NOT NULL REFERENCES academy_syllabus_topics(id) ON DELETE CASCADE,
                        question_kind VARCHAR(40) NOT NULL,
                        question_text TEXT NOT NULL,
                        options JSONB,
                        correct_answer TEXT,
                        explanation TEXT,
                        source_reference TEXT,
                        verification_status VARCHAR(40) NOT NULL,
                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )`,
		`CREATE INDEX IF NOT EXISTS idx_academy_questions_topic ON academy_questions(topic_id, question_kind)`,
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
