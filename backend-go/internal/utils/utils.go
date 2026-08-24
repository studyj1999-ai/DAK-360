// Package utils provides shared utility functions for JWT, password hashing,
// OTP generation, and string helpers used across the DAK 360 backend.
package utils

import (
        "crypto/hmac"
        "crypto/rand"
        "crypto/sha256"
        "encoding/hex"
        "fmt"
        "math/big"
        "strings"
        "time"

        "github.com/studyj1999-ai/dak-os/backend-go/internal/models"
        "github.com/golang-jwt/jwt/v5"
)

// ─── JWT ─────────────────────────────────────────────────────────────

// JWTClaims defines the structure of a DAK 360 JWT token.
type JWTClaims struct {
        UserID string          `json:"user_id"`
        Role   models.UserRole `json:"role"`
        Email  string          `json:"email"`
        jwt.RegisteredClaims
}

// GenerateJWT creates a signed JWT token for an authenticated user.
func GenerateJWT(userID string, role models.UserRole, email string, secret string, expiryHours int) (string, time.Time, error) {
        expiresAt := time.Now().Add(time.Duration(expiryHours) * time.Hour)

        claims := JWTClaims{
                UserID: userID,
                Role:   role,
                Email:  email,
                RegisteredClaims: jwt.RegisteredClaims{
                        ExpiresAt: jwt.NewNumericDate(expiresAt),
                        IssuedAt:  jwt.NewNumericDate(time.Now()),
                        Issuer:    "dak-os",
                        Subject:   userID,
                },
        }

        token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
        signed, err := token.SignedString([]byte(secret))
        if err != nil {
                return "", time.Time{}, fmt.Errorf("failed to sign JWT: %w", err)
        }

        return signed, expiresAt, nil
}

// VerifyJWT validates a JWT token and returns the claims.
func VerifyJWT(tokenString string, secret string) (*JWTClaims, error) {
        claims := &JWTClaims{}
        token, err := jwt.ParseWithClaims(tokenString, claims, func(token *jwt.Token) (interface{}, error) {
                if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
                        return nil, fmt.Errorf("unexpected signing method: %v", token.Header["alg"])
                }
                return []byte(secret), nil
        })
        if err != nil {
                return nil, fmt.Errorf("invalid token: %w", err)
        }
        if !token.Valid {
                return nil, fmt.Errorf("invalid token")
        }
        return claims, nil
}

// ─── Password Hashing (SHA-256 with double salt) ────────────────────

const saltPrefix = "dak-os-fixed-salt-2026-change-in-production"

// HashPassword hashes a password using SHA-256 with double salting.
// The salt is applied both before and after the password for enhanced security.
func HashPassword(password string) string {
        hasher := sha256.New()
        hasher.Write([]byte(saltPrefix + password + saltPrefix))
        return hex.EncodeToString(hasher.Sum(nil))
}

// VerifyPassword compares a plaintext password against a stored hash.
// Uses constant-time comparison to prevent timing attacks.
func VerifyPassword(password, storedHash string) bool {
        computedHash := HashPassword(password)
        return hmac.Equal([]byte(computedHash), []byte(storedHash))
}

// ─── OTP Generation ──────────────────────────────────────────────────

// GenerateOTP generates a cryptographically secure 6-digit OTP.
func GenerateOTP() (string, error) {
        max := big.NewInt(1000000) // 0 to 999999
        n, err := rand.Int(rand.Reader, max)
        if err != nil {
                return "", fmt.Errorf("failed to generate OTP: %w", err)
        }
        return fmt.Sprintf("%06d", n.Int64()), nil
}

// ─── String Helpers (shared across packages) ──────────────────────────

// Truncate truncates a string to n characters, appending "..." if truncated.
func Truncate(s string, n int) string {
        if len(s) <= n {
                return s
        }
        return s[:n] + "..."
}

// ContainsLower checks if s contains substr (case-insensitive).
// Uses strings.ToLower for correctness instead of manual byte manipulation.
func ContainsLower(s, substr string) bool {
        return strings.Contains(strings.ToLower(s), strings.ToLower(substr))
}

// ExtractPincode finds the first 6 consecutive digits in a string.
// Returns empty string if not found.
func ExtractPincode(s string) string {
        digits := 0
        start := -1
        for i, c := range s {
                if c >= '0' && c <= '9' {
                        if digits == 0 {
                                start = i
                        }
                        digits++
                        if digits == 6 {
                                return s[start : start+6]
                        }
                } else {
                        digits = 0
                        start = -1
                }
        }
        return ""
}

// IsAllDigits returns true if the string contains only digits.
func IsAllDigits(s string) bool {
        for _, c := range s {
                if c < '0' || c > '9' {
                        return false
                }
        }
        return true
}

