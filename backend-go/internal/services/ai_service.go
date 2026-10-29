// Package services contains business logic for all DAK 360 features.
// This file implements the 3-layer AI fallback chain — the heart of DAK 360.
package services

import (
        "bytes"
        "encoding/json"
        "fmt"
        "io"
        "net/http"
        "time"

        "github.com/studyj1999-ai/dak-os/backend-go/internal/config"
)

// AIService handles all AI-related operations including the 3-layer fallback chain.
type AIService struct {
        cfg    *config.Config
        client *http.Client
}

// NewAIService creates a new AI service instance.
func NewAIService(cfg *config.Config) *AIService {
        return &AIService{
                cfg: cfg,
                client: &http.Client{
                        Timeout: 60 * time.Second, // Long timeout for AI calls
                },
        }
}

// ChatResult holds the result of a chat completion attempt.
type ChatResult struct {
        Text     string
        Provider string // "zai" | "openrouter" | "none"
}

// ChatMessage represents a message in the AI conversation.
type ChatMessage struct {
        Role    string `json:"role"`
        Content string `json:"content"`
}

// ChatWithFallback tries each AI provider in order and returns the first successful response.
// This is the Go equivalent of chatWithFallback() in the TypeScript backend.
//
// Layer 1a: ZAI Direct REST (ZAI_API_KEY env) — works on Vercel/Docker
// Layer 1b: (SDK path skipped — Go doesn't use the ZAI SDK)
// Layer 2:  OpenRouter free tier (OPENROUTER_API_KEY env)
// Layer 3:  Returns empty string — caller handles knowledge-layer fallback
func (s *AIService) ChatWithFallback(messages []ChatMessage, opts *ChatOptions) *ChatResult {
        if opts == nil {
                opts = &ChatOptions{Temperature: 0.4, MaxTokens: 1200}
        }

        // ─── Layer 1: ZAI Direct REST ────────────────────────────────────
        if s.cfg.ZAIAPIKey != "" {
                reply := s.callZAI(messages, opts)
                if reply != "" {
                        return &ChatResult{Text: reply, Provider: "zai"}
                }
        }

        // ─── Layer 2: OpenRouter Free Tier ───────────────────────────────
        if s.cfg.OpenRouterAPIKey != "" {
                reply := s.callOpenRouter(messages, opts)
                if reply != "" {
                        return &ChatResult{Text: reply, Provider: "openrouter"}
                }
        }

        // ─── Layer 3: Caller handles knowledge-layer fallback ────────────
        return &ChatResult{Text: "", Provider: "none"}
}

// ChatOptions configures the AI chat request.
type ChatOptions struct {
        Temperature float64
        MaxTokens   int
}

// ─── Layer 1: ZAI Direct REST ────────────────────────────────────────

// callZAI calls the Z.ai REST API directly using the ZAI_API_KEY environment variable.
// This bypasses the ZAI SDK (which only reads .z-ai-config files) and works
// in any deployment environment (Docker, Vercel, bare metal).
func (s *AIService) callZAI(messages []ChatMessage, opts *ChatOptions) string {
        baseURL := s.cfg.ZAIBaseURL
        if baseURL == "" {
                baseURL = "https://api.z.ai/api/paas/v4"
        }
        model := s.cfg.ZAIModel
        if model == "" {
                model = "glm-4.6"
        }

        reqBody := map[string]interface{}{
                "model":       model,
                "messages":    messages,
                "temperature": opts.Temperature,
                "max_tokens":  opts.MaxTokens,
                "thinking":    map[string]string{"type": "disabled"},
        }

        jsonBody, _ := json.Marshal(reqBody)

        req, err := http.NewRequest("POST", baseURL+"/chat/completions", bytes.NewReader(jsonBody))
        if err != nil {
                return ""
        }
        req.Header.Set("Authorization", "Bearer "+s.cfg.ZAIAPIKey)
        req.Header.Set("Content-Type", "application/json")
        req.Header.Set("X-Z-AI-From", "Z")

        resp, err := s.client.Do(req)
        if err != nil {
                return ""
        }
        defer resp.Body.Close()

        if resp.StatusCode != http.StatusOK {
                return ""
        }

        body, err := io.ReadAll(resp.Body)
        if err != nil {
                return ""
        }

        var result struct {
                Choices []struct {
                        Message struct {
                                Content string `json:"content"`
                        } `json:"message"`
                } `json:"choices"`
        }
        if err := json.Unmarshal(body, &result); err != nil {
                return ""
        }

        if len(result.Choices) > 0 {
                return result.Choices[0].Message.Content
        }
        return ""
}

// ─── Layer 2: OpenRouter Free Tier ───────────────────────────────────

// callOpenRouter calls OpenRouter's free tier API using Llama 3.1 8B.
const openRouterModel = "meta-llama/llama-3.1-8b-instruct:free"

func (s *AIService) callOpenRouter(messages []ChatMessage, opts *ChatOptions) string {
        reqBody := map[string]interface{}{
                "model":       openRouterModel,
                "messages":    messages,
                "temperature": opts.Temperature,
                "max_tokens":  opts.MaxTokens,
        }

        jsonBody, _ := json.Marshal(reqBody)

        req, err := http.NewRequest("POST", "https://openrouter.ai/api/v1/chat/completions", bytes.NewReader(jsonBody))
        if err != nil {
                return ""
        }
        req.Header.Set("Authorization", "Bearer "+s.cfg.OpenRouterAPIKey)
        req.Header.Set("Content-Type", "application/json")
        req.Header.Set("HTTP-Referer", "https://dak-360.vercel.app")
        req.Header.Set("X-Title", "DAK 360")

        resp, err := s.client.Do(req)
        if err != nil {
                return ""
        }
        defer resp.Body.Close()

        if resp.StatusCode != http.StatusOK {
                return ""
        }

        body, err := io.ReadAll(resp.Body)
        if err != nil {
                return ""
        }

        var result struct {
                Choices []struct {
                        Message struct {
                                Content string `json:"content"`
                        } `json:"message"`
                } `json:"choices"`
        }
        if err := json.Unmarshal(body, &result); err != nil {
                return ""
        }

        if len(result.Choices) > 0 {
                return result.Choices[0].Message.Content
        }
        return ""
}

// ─── Web Search (Z.ai web_search function) ──────────────────────────

// WebSearchResult represents a single web search result.
type WebSearchResult struct {
        Title   string `json:"title"`
        URL     string `json:"url"`
        Snippet string `json:"snippet"`
}

// LiveWebSearch calls the Z.ai web_search function via REST.
// Returns live search results from the internet.
func (s *AIService) LiveWebSearch(query string, maxResults int) []WebSearchResult {
        if s.cfg.ZAIAPIKey == "" {
                return nil
        }

        baseURL := s.cfg.ZAIBaseURL
        if baseURL == "" {
                baseURL = "https://api.z.ai/api/paas/v4"
        }

        reqBody := map[string]interface{}{
                "function_name": "web_search",
                "arguments": map[string]interface{}{
                        "query": query,
                        "num":   maxResults,
                },
        }

        jsonBody, _ := json.Marshal(reqBody)

        req, err := http.NewRequest("POST", baseURL+"/functions/invoke", bytes.NewReader(jsonBody))
        if err != nil {
                return nil
        }
        req.Header.Set("Authorization", "Bearer "+s.cfg.ZAIAPIKey)
        req.Header.Set("Content-Type", "application/json")
        req.Header.Set("X-Z-AI-From", "Z")

        resp, err := s.client.Do(req)
        if err != nil {
                return nil
        }
        defer resp.Body.Close()

        if resp.StatusCode != http.StatusOK {
                return nil
        }

        body, err := io.ReadAll(resp.Body)
        if err != nil {
                return nil
        }

        // Parse the result — Z.ai returns { result: [...] }
        var wrapper struct {
                Result json.RawMessage `json:"result"`
        }
        if err := json.Unmarshal(body, &wrapper); err != nil {
                return nil
        }

        // Result might be an array or an object with results array
        var results []WebSearchResult

        // Try as array first
        if err := json.Unmarshal(wrapper.Result, &results); err != nil {
                // Try as object with results field
                var obj struct {
                        Results []WebSearchResult `json:"results"`
                }
                if err := json.Unmarshal(wrapper.Result, &obj); err != nil {
                        return nil
                }
                results = obj.Results
        }

        return results
}

// FetchLiveIndiaPostData searches the web for India Post related data.
// Prefixes the query with "India Post" if not already present.
func (s *AIService) FetchLiveIndiaPostData(userQuery string, maxResults int) (context string, sources []string) {
        searchQuery := userQuery
        lower := fmt.Sprintf("%s", userQuery)
        if !contains(lower, "india post") && !contains(lower, "postal") && !contains(lower, "dak") {
                searchQuery = "India Post " + userQuery
        }

        results := s.LiveWebSearch(searchQuery, maxResults)
        if len(results) == 0 {
                return "", nil
        }

        context = "\n\n=== LIVE WEB SEARCH RESULTS — Real-time India Post data ===\n"
        for i, r := range results {
                context += fmt.Sprintf("\n[Live Source %d: %s]\n", i+1, r.Title)
                context += fmt.Sprintf("URL: %s\n", r.URL)
                context += r.Snippet + "\n"
                sources = append(sources, fmt.Sprintf("%s (%s)", r.Title, r.URL))
        }
        context += "\n=== END LIVE WEB SEARCH ===\n"

        return context, sources
}

// contains checks if a string contains a substring (case-insensitive).
func contains(s, substr string) bool {
        return len(s) >= len(substr) &&
                (s == substr ||
                        (len(s) > len(substr) &&
                                (findSubstring(s, substr))))
}

// findSubstring does a case-insensitive substring search.
func findSubstring(s, substr string) bool {
        sLower := toLower(s)
        subLower := toLower(substr)
        for i := 0; i <= len(sLower)-len(subLower); i++ {
                if sLower[i:i+len(subLower)] == subLower {
                        return true
                }
        }
        return false
}

// toLower converts a string to lowercase (ASCII only).
func toLower(s string) string {
        result := make([]byte, len(s))
        for i := 0; i < len(s); i++ {
                c := s[i]
                if c >= 'A' && c <= 'Z' {
                        c += 32
                }
                result[i] = c
        }
        return string(result)
}

// (models.ChatMessage is not used in this file — the services package
// defines its own ChatMessage type for AI conversations)
