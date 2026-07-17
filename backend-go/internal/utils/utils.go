// Package utils provides shared utility functions for JWT, hashing,
// OTP generation, and HTTP response helpers.
package utils

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"math/big"
	"net/http"
	"time"

	"github.com/studyj1999-ai/dak-os/backend-go/internal/models"

	"github.com/golang-jwt/jwt/v5"
)

// ─── JWT ─────────────────────────────────────────────────────────────

// JWTClaims defines the structure of a DAK OS JWT token.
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

// ─── HMAC-SHA256 (for legacy token compatibility) ───────────────────

// CreateHMACToken creates an HMAC-SHA256 signed token (legacy compat).
func CreateHMACToken(payload string, secret string) string {
	h := hmac.New(sha256.New, []byte(secret))
	h.Write([]byte(payload))
	return hex.EncodeToString(h.Sum(nil))
}

// VerifyHMAC verifies an HMAC-SHA256 signature.
func VerifyHMAC(payload, signature, secret string) bool {
	expected := CreateHMACToken(payload, secret)
	return hmac.Equal([]byte(expected), []byte(signature))
}

// ─── HTTP Response Helpers ───────────────────────────────────────────

// JSON sends a JSON response with the given status code and data.
func JSON(w http.ResponseWriter, statusCode int, data interface{}) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(statusCode)
	json.NewEncoder(w).Encode(data)
}

// JSONError sends a JSON error response.
func JSONError(w http.ResponseWriter, statusCode int, message string) {
	JSON(w, statusCode, models.ErrorResponse{
		Status: "error",
		Error:  message,
	})
}

// JSONSuccess sends a JSON success response with optional data.
func JSONSuccess(w http.ResponseWriter, data interface{}) {
	JSON(w, http.StatusOK, models.APIResponse{
		Status: "success",
		Data:   data,
	})
}
