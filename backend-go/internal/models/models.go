// Package models defines all data structures used across the DAK OS backend.
// These types represent database entities, API request/response shapes,
// and internal data transfer objects.
package models

import "time"

// ─── User & Auth ─────────────────────────────────────────────────────

// UserRole represents the five user types in DAK OS.
type UserRole string

const (
	RoleAspirant       UserRole = "ASPIRANT"
	RoleEmployee       UserRole = "EMPLOYEE"
	RoleTrainer        UserRole = "TRAINER"
	RoleAdministrator  UserRole = "ADMINISTRATOR"
	RoleKnowledgeMgr   UserRole = "KNOWLEDGE_MANAGER"
	RoleSuperAdmin     UserRole = "SUPER_ADMIN"
)

// User represents an authenticated user.
type User struct {
	ID        string    `json:"id" db:"id"`
	Role      UserRole  `json:"role" db:"role"`
	Email     string    `json:"email" db:"email"`
	Mobile    string    `json:"mobile" db:"mobile"`
	Name      string    `json:"name" db:"name"`
	CreatedAt time.Time `json:"created_at" db:"created_at"`
}

// AuthRequest is the login request body.
type AuthRequest struct {
	Password string `json:"password" binding:"required"`
}

// OTPVerifyRequest is the OTP verification request body.
type OTPVerifyRequest struct {
	Identifier string `json:"identifier" binding:"required"`
	OTP        string `json:"otp" binding:"required,len=6"`
}

// TokenResponse is the JWT token response after successful authentication.
type TokenResponse struct {
	Token     string    `json:"token"`
	ExpiresAt time.Time `json:"expires_at"`
	Role      UserRole  `json:"role"`
}

// ─── Chat / AI ───────────────────────────────────────────────────────

// ChatMessage represents a single message in a conversation.
type ChatMessage struct {
	Role    string `json:"role"`
	Content string `json:"content"`
}

// ChatRequest is the DAK AI chat request body.
type ChatRequest struct {
	Message string        `json:"message" binding:"required"`
	History []ChatMessage `json:"history"`
	Role    UserRole      `json:"role"`
}

// ChatResponse is the DAK AI chat response.
type ChatResponse struct {
	Reply             string   `json:"reply"`
	Role              string   `json:"role"`
	ActionType        string   `json:"actionType"`
	AIProvider        string   `json:"aiProvider"`
	Timestamp         int64    `json:"ts"`
	MemorySources     []string `json:"memorySources,omitempty"`
	KnowledgeBankHits KBHits   `json:"knowledgeBankHits"`
	LiveWebHits       int      `json:"liveWebHits"`
	ExternalAPIHits   int      `json:"externalApiHits"`
}

// KBHits represents knowledge bank search results count.
type KBHits struct {
	Notes int `json:"notes"`
	PYQs  int `json:"pyqs"`
}

// ─── Pincode / Post Office ───────────────────────────────────────────

// PostOffice represents a single Indian post office.
type PostOffice struct {
	Name           string `json:"name"`
	Pincode        string `json:"pincode"`
	District       string `json:"district"`
	State          string `json:"state"`
	Country        string `json:"country"`
	BranchType     string `json:"branchType"`
	DeliveryStatus string `json:"deliveryStatus"`
	Division       string `json:"division"`
	Region         string `json:"region"`
	Circle         string `json:"circle"`
}

// PincodeResult is the response from the India Post Pincode API.
type PincodeResult struct {
	Message      string       `json:"message"`
	Status       string       `json:"status"`
	PostOffices  []PostOffice `json:"postOffices"`
}

// ─── Weather ─────────────────────────────────────────────────────────

// WeatherData represents current weather conditions.
type WeatherData struct {
	Latitude          float64 `json:"latitude"`
	Longitude         float64 `json:"longitude"`
	Timezone          string  `json:"timezone"`
	Temperature       float64 `json:"temperature"`
	ApparentTemp      float64 `json:"apparentTemperature"`
	Humidity          float64 `json:"humidity"`
	WindSpeed         float64 `json:"windSpeed"`
	WindDirection     float64 `json:"windDirection"`
	WeatherCode       int     `json:"weatherCode"`
	WeatherDesc       string  `json:"weatherDescription"`
	IsDay             bool    `json:"isDay"`
	Precipitation     float64 `json:"precipitation"`
	CloudCover        float64 `json:"cloudCover"`
	Pressure          float64 `json:"pressure"`
	UVIndex           float64 `json:"uvIndex"`
	MaxTemp           float64 `json:"maxTemp,omitempty"`
	MinTemp           float64 `json:"minTemp,omitempty"`
	Sunrise           string  `json:"sunrise,omitempty"`
	Sunset            string  `json:"sunset,omitempty"`
}

// ─── Geocoding ───────────────────────────────────────────────────────

// GeocodeResult represents a geocoding result from Nominatim/OSM.
type GeocodeResult struct {
	Lat         float64 `json:"lat"`
	Lon         float64 `json:"lon"`
	DisplayName string  `json:"displayName"`
	Type        string  `json:"type"`
	Importance  float64 `json:"importance"`
	Address     Address `json:"address,omitempty"`
}

// Address is the structured address from geocoding.
type Address struct {
	City     string `json:"city,omitempty"`
	Town     string `json:"town,omitempty"`
	Village  string `json:"village,omitempty"`
	State    string `json:"state,omitempty"`
	Postcode string `json:"postcode,omitempty"`
	Country  string `json:"country,omitempty"`
}

// ─── Holidays ────────────────────────────────────────────────────────

// Holiday represents an Indian public holiday.
type Holiday struct {
	Date       string   `json:"date"`
	LocalName  string   `json:"localName"`
	Name       string   `json:"name"`
	Country    string   `json:"countryCode"`
	Fixed      bool     `json:"fixed"`
	Global     bool     `json:"global"`
	Counties   []string `json:"counties,omitempty"`
	Types      []string `json:"types"`
}

// ─── Knowledge Layer ─────────────────────────────────────────────────

// KnowledgeMemory represents a stored knowledge entry in the database.
type KnowledgeMemory struct {
	ID         string    `json:"id" db:"id"`
	Manual     string    `json:"manual" db:"manual"`
	Chapter    string    `json:"chapter,omitempty" db:"chapter"`
	Topic      string    `json:"topic" db:"topic"`
	Content    string    `json:"content" db:"content"`
	Summary    string    `json:"summary,omitempty" db:"summary"`
	RuleNumber string    `json:"ruleNumber,omitempty" db:"rule_number"`
	CreatedAt  time.Time `json:"createdAt" db:"created_at"`
	UpdatedAt  time.Time `json:"updatedAt" db:"updated_at"`
}

// KnowledgeQuery is the request body for knowledge layer search.
type KnowledgeQuery struct {
	Query      string `json:"query" binding:"required"`
	MaxResults int    `json:"maxResults"`
}

// KnowledgeChunk represents a text chunk from uploaded PDFs.
type KnowledgeChunk struct {
	Text       string  `json:"text"`
	Category   string  `json:"category"`
	Filename   string  `json:"filename"`
	ChunkID    int     `json:"chunkId"`
	Score      float64 `json:"score"`
}

// ─── Question Intelligence ───────────────────────────────────────────

// QuestionIntelligence represents an AI-scored exam question.
type QuestionIntelligence struct {
	ID              string    `json:"id" db:"id"`
	QuestionID      string    `json:"questionId" db:"question_id"`
	Question        string    `json:"question" db:"question"`
	Explanation     string    `json:"explanation,omitempty" db:"explanation"`
	ReferenceSource string    `json:"referenceSource,omitempty" db:"reference_source"`
	Subject         string    `json:"subject,omitempty" db:"subject"`
	Topic           string    `json:"topic,omitempty" db:"topic"`
	DifficultyScore int       `json:"difficultyScore" db:"difficulty_score"`
	FrequencyScore  int       `json:"frequencyScore" db:"frequency_score"`
	ImportanceScore int       `json:"importanceScore" db:"importance_score"`
	ExamProbability int       `json:"examProbability" db:"exam_probability"`
	ScoringModel    string    `json:"scoringModel" db:"scoring_model"`
	ScoredAt        time.Time `json:"scoredAt" db:"scored_at"`
}

// ─── Notification ────────────────────────────────────────────────────

// Notification represents a system notification.
type Notification struct {
	ID           int       `json:"id" db:"id"`
	Title        string    `json:"title" db:"title"`
	Body         string    `json:"body" db:"body"`
	Category     string    `json:"category" db:"category"`
	Priority     string    `json:"priority" db:"priority"`
	Source       string    `json:"source,omitempty" db:"source"`
	Circle       string    `json:"circle,omitempty" db:"circle"`
	PublishedAt  time.Time `json:"publishedAt" db:"published_at"`
}

// ─── API Response Helpers ────────────────────────────────────────────

// APIResponse is the standard JSON response wrapper.
type APIResponse struct {
	Status  string      `json:"status"`
	Message string      `json:"message,omitempty"`
	Data    interface{} `json:"data,omitempty"`
}

// ErrorResponse is the standard error response.
type ErrorResponse struct {
	Status  string `json:"status"`
	Error   string `json:"error"`
	Details string `json:"details,omitempty"`
}

// ─── IFSC / Bank ─────────────────────────────────────────────────────

// BankDetails represents bank branch information from IFSC lookup.
type BankDetails struct {
	IFSC     string `json:"ifsc"`
	Bank     string `json:"bank"`
	Branch   string `json:"branch"`
	Address  string `json:"address"`
	City     string `json:"city"`
	District string `json:"district"`
	State    string `json:"state"`
	MICR     string `json:"micr,omitempty"`
	RTGS     bool   `json:"rtgs"`
	NEFT     bool   `json:"neft"`
	IMPS     bool   `json:"imps"`
	UPI      bool   `json:"upi"`
}
