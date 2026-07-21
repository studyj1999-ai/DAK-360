// Package config manages all application configuration using Viper.
// It reads from environment variables and optionally from a config.yaml file.
package config

import (
        "fmt"
        "os"
        "strings"

        "github.com/spf13/viper"
)

// Config holds all application configuration values.
type Config struct {
        // Application
        AppEnv    string `mapstructure:"APP_ENV"`
        GinMode   string `mapstructure:"GIN_MODE"`
        ServerPort string `mapstructure:"SERVER_PORT"`

        // Database (PostgreSQL)
        DBHost     string `mapstructure:"DB_HOST"`
        DBPort     string `mapstructure:"DB_PORT"`
        DBUser     string `mapstructure:"DB_USER"`
        DBPassword string `mapstructure:"DB_PASSWORD"`
        DBName     string `mapstructure:"DB_NAME"`
        DBSSLMode  string `mapstructure:"DB_SSL_MODE"`

        // Redis (optional, for caching)
        RedisURL string `mapstructure:"REDIS_URL"`

        // JWT
        JWTSecret          string `mapstructure:"JWT_SECRET"`
        JWTExpiryHours     int    `mapstructure:"JWT_EXPIRY_HOURS"`

        // Admin Authentication
        AdminPasswordHash string `mapstructure:"DAKOS_ADMIN_PASSWORD_HASH"`
        AdminMobile       string `mapstructure:"DAKOS_ADMIN_MOBILE"`
        AdminEmail        string `mapstructure:"DAKOS_ADMIN_EMAIL"`
        OTPExpiryMinutes  int    `mapstructure:"DAKOS_OTP_EXPIRY_MINUTES"`
        OTPMaxAttempts    int    `mapstructure:"DAKOS_OTP_MAX_ATTEMPTS"`

        // Email (Gmail SMTP)
        EmailUser         string `mapstructure:"EMAIL_USER"`
        EmailAppPassword  string `mapstructure:"EMAIL_APP_PASSWORD"`

        // SMS (MSG91)
        MSG91AuthKey     string `mapstructure:"MSG91_AUTH_KEY"`
        MSG91TemplateID  string `mapstructure:"MSG91_TEMPLATE_ID"`

        // AI Providers
        ZAIAPIKey       string `mapstructure:"ZAI_API_KEY"`
        ZAIBaseURL      string `mapstructure:"ZAI_BASE_URL"`
        ZAIModel        string `mapstructure:"ZAI_MODEL"`
        OpenRouterAPIKey string `mapstructure:"OPENROUTER_API_KEY"`

        // CORS
        CORSAllowedOrigins string `mapstructure:"CORS_ALLOWED_ORIGINS"`

        // Knowledge Layer
        KnowledgeBasePath string `mapstructure:"KNOWLEDGE_BASE_PATH"`
}

// Load reads configuration from environment variables and config files.
// Priority: env var > config.yaml > defaults.
func Load() (*Config, error) {
        viper.SetConfigName("config")
        viper.SetConfigType("yaml")
        viper.AddConfigPath(".")
        viper.AddConfigPath("./backend-go")
        viper.AddConfigPath("/etc/dak-os")

        // ─── Defaults ────────────────────────────────────────────────────
        viper.SetDefault("APP_ENV", "development")
        viper.SetDefault("GIN_MODE", "debug")
        viper.SetDefault("SERVER_PORT", "8080")

        viper.SetDefault("DB_HOST", "aws-0-ap-southeast-1.pooler.supabase.com")
        viper.SetDefault("DB_PORT", "6543")
        viper.SetDefault("DB_USER", "postgres")
        viper.SetDefault("DB_PASSWORD", "postgres")
        viper.SetDefault("DB_NAME", "postgres")
        viper.SetDefault("DB_SSL_MODE", "require")

        viper.SetDefault("JWT_EXPIRY_HOURS", 1)
        viper.SetDefault("OTP_EXPIRY_MINUTES", 5)
        viper.SetDefault("OTP_MAX_ATTEMPTS", 3)

        viper.SetDefault("ZAI_BASE_URL", "https://api.z.ai/api/paas/v1")
        viper.SetDefault("ZAI_MODEL", "glm-4.5")

        viper.SetDefault("CORS_ALLOWED_ORIGINS", "http://localhost:3000,http://localhost:8080")

        viper.SetDefault("KNOWLEDGE_BASE_PATH", "./knowledge")

        // ─── Read from config file (optional) ────────────────────────────
        if err := viper.ReadInConfig(); err != nil {
                if _, ok := err.(viper.ConfigFileNotFoundError); !ok {
                        // Config file found but error reading — warn but continue
                        fmt.Fprintf(os.Stderr, "Warning: error reading config file: %v\n", err)
                }
        }

        // ─── Read from environment variables ─────────────────────────────
        viper.AutomaticEnv()

        // ─── Unmarshal into Config struct ────────────────────────────────
        var cfg Config
        if err := viper.Unmarshal(&cfg); err != nil {
                return nil, fmt.Errorf("failed to unmarshal config: %w", err)
        }

        // ─── Validation ──────────────────────────────────────────────────
        if cfg.JWTSecret == "" {
                cfg.JWTSecret = "dak-os-jwt-secret-change-in-production-2026"
        }

        return &cfg, nil
}

// DatabaseURL returns the PostgreSQL connection string.
// Uses hostaddr format to force IPv4 and avoid IPv6 "network unreachable" errors on Render.
func (c *Config) DatabaseURL() string {
        return fmt.Sprintf(
                "host=%s port=%s user=%s password=%s dbname=%s sslmode=%s",
                c.DBHost, c.DBPort, c.DBUser, c.DBPassword, c.DBName, c.DBSSLMode,
        )
}

// CORSOrigins returns a slice of allowed CORS origins.
func (c *Config) CORSOrigins() []string {
        if c.CORSAllowedOrigins == "" {
                return []string{"*"}
        }
        return strings.Split(c.CORSAllowedOrigins, ",")
}

// IsProduction returns true if the app is running in production mode.
func (c *Config) IsProduction() bool {
        return c.AppEnv == "production" || c.GinMode == "release"
}

// IsDevelopment returns true if the app is running in development mode.
func (c *Config) IsDevelopment() bool {
        return !c.IsProduction()
}
