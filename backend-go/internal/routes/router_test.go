package routes

import (
	"testing"

	"github.com/studyj1999-ai/dak-os/backend-go/internal/config"
	"go.uber.org/zap"
)

func TestAcademyRoutesAreRegistered(t *testing.T) {
	router := SetupRouter(&config.Config{CORSAllowedOrigins: "http://localhost:3000"}, nil, nil, zap.NewNop())

	routes := map[string]bool{}
	for _, route := range router.Routes() {
		routes[route.Method+" "+route.Path] = true
	}

	for _, expected := range []string{
		"GET /api/v1/academy/exams",
		"GET /api/v1/academy/exams/:code",
		"GET /api/v1/academy/syllabus",
		"GET /api/v1/academy/topics",
		"GET /api/v1/academy/topics/:id",
		"GET /api/v1/academy/topics/:id/visuals",
		"GET /api/v1/academy/questions",
		"GET /api/v1/academy/knowledge-units",
		"GET /api/v1/academy/search",
		"GET /api/v1/academy/brain/stats",
		"POST /api/v1/academy/mock-test/start",
		"POST /api/v1/academy/mock-test/submit",
	} {
		if !routes[expected] {
			t.Errorf("expected Academy route %s to be registered", expected)
		}
	}
}
