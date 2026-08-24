// Package models defines all data structures used across the DAK 360 backend.
// These types represent database entities, API request/response shapes,
// and internal data transfer objects.
package models

import "time"

// ─── User Roles ─────────────────────────────────────────────────────

// UserRole represents the five user types in DAK 360.
type UserRole string

const (
        RoleAspirant      UserRole = "ASPIRANT"
        RoleEmployee      UserRole = "EMPLOYEE"
        RoleTrainer       UserRole = "TRAINER"
        RoleAdministrator UserRole = "ADMINISTRATOR"
        RoleKnowledgeMgr  UserRole = "KNOWLEDGE_MANAGER"
        RoleSuperAdmin    UserRole = "SUPER_ADMIN"
)

// ─── Auth ────────────────────────────────────────────────────────────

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
// Used by both handlers and the AI service — single source of truth.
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
        Message     string       `json:"message"`
        Status      string       `json:"status"`
        PostOffices []PostOffice `json:"postOffices"`
}

// ─── Weather ─────────────────────────────────────────────────────────

// WeatherData represents current weather conditions.
type WeatherData struct {
        Latitude      float64 `json:"latitude"`
        Longitude     float64 `json:"longitude"`
        Timezone      string  `json:"timezone"`
        Temperature   float64 `json:"temperature"`
        ApparentTemp  float64 `json:"apparentTemperature"`
        Humidity      float64 `json:"humidity"`
        WindSpeed     float64 `json:"windSpeed"`
        WindDirection float64 `json:"windDirection"`
        WeatherCode   int     `json:"weatherCode"`
        WeatherDesc   string  `json:"weatherDescription"`
        IsDay         bool    `json:"isDay"`
        Precipitation float64 `json:"precipitation"`
        CloudCover    float64 `json:"cloudCover"`
        Pressure      float64 `json:"pressure"`
        UVIndex       float64 `json:"uvIndex"`
        MaxTemp       float64 `json:"maxTemp,omitempty"`
        MinTemp       float64 `json:"minTemp,omitempty"`
        Sunrise       string  `json:"sunrise,omitempty"`
        Sunset        string  `json:"sunset,omitempty"`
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
        Date      string   `json:"date"`
        LocalName string   `json:"localName"`
        Name      string   `json:"name"`
        Country   string   `json:"countryCode"`
        Fixed     bool     `json:"fixed"`
        Global    bool     `json:"global"`
        Counties  []string `json:"counties,omitempty"`
        Types     []string `json:"types"`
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

// ─── API Analytics / Monitoring ─────────────────────────────────────

// AnalyticsLog represents a single recorded API request for monitoring.
type AnalyticsLog struct {
        ID             int64     `json:"id" db:"id"`
        Method         string    `json:"method" db:"method"`
        Path           string    `json:"path" db:"path"`
        StatusCode     int       `json:"statusCode" db:"status_code"`
        ResponseTimeMs int64     `json:"responseTimeMs" db:"response_time_ms"`
        IPAddress      string    `json:"ipAddress" db:"ip_address"`
        UserAgent      string    `json:"userAgent" db:"user_agent"`
        UserRole       string    `json:"userRole" db:"user_role"`
        CreatedAt      time.Time `json:"createdAt" db:"created_at"`
}

// AnalyticsOverview is the aggregated analytics response for the admin dashboard.
type AnalyticsOverview struct {
        TotalRequests int64            `json:"totalRequests"`
        TodayRequests int64            `json:"todayRequests"`
        AvgResponseMs float64          `json:"avgResponseMs"`
        P50Ms         float64          `json:"p50Ms"`
        P99Ms         float64          `json:"p99Ms"`
        ErrorRate     float64          `json:"errorRate"`
        TopEndpoints  []EndpointStats  `json:"topEndpoints"`
        HourlyToday   []HourlyStats    `json:"hourlyToday"`
        RecentErrors  []AnalyticsLog   `json:"recentErrors"`
        UptimeSeconds int64            `json:"uptimeSeconds"`
}

// EndpointStats shows request count, average latency, and error rate for one endpoint.
type EndpointStats struct {
        Method    string  `json:"method"`
        Path      string  `json:"path"`
        Count     int64   `json:"count"`
        AvgMs     float64 `json:"avgMs"`
        ErrorRate float64 `json:"errorRate"`
}

// HourlyStats shows request volume and average latency per hour (today only).
type HourlyStats struct {
        Hour  int     `json:"hour"`
        Count int64   `json:"count"`
        AvgMs float64 `json:"avgMs"`
}