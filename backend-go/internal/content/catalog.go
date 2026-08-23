// Package content owns the source-traceable text catalog used by every DAK OS surface.
package content

import (
	"context"
	_ "embed"
	"encoding/json"
	"fmt"
	"strings"
	"time"

	"github.com/jmoiron/sqlx"
)

//go:embed seed/frontend-data.json
var frontendData []byte

//go:embed seed/official-insurance.json
var officialInsuranceData []byte

type Catalog struct {
	SchemaVersion int          `json:"schemaVersion"`
	GeneratedAt   time.Time    `json:"generatedAt"`
	SourceFiles   []SourceFile `json:"sourceFiles"`
	Documents     []Document   `json:"documents"`
}

type SourceFile struct {
	Module   string `json:"module"`
	Path     string `json:"path"`
	Checksum string `json:"checksum"`
}

type Document struct {
	ID                 string          `json:"id" db:"id"`
	Module             string          `json:"module" db:"source_module"`
	ExportName         string          `json:"exportName" db:"source_export"`
	Title              string          `json:"title" db:"title"`
	ContentType        string          `json:"contentType" db:"content_type"`
	ContentText        string          `json:"contentText" db:"content_text"`
	SourceReference    string          `json:"sourceReference" db:"source_reference"`
	VerificationStatus string          `json:"verificationStatus" db:"verification_status"`
	Metadata           json.RawMessage `json:"metadata" db:"metadata"`
	SourceChecksum     string          `json:"-" db:"source_checksum"`
	CurrentVersion     int             `json:"currentVersion" db:"current_version"`
	SourceDocument     string          `json:"sourceDocument,omitempty" db:"source_document"`
	SourceVolume       string          `json:"sourceVolume,omitempty" db:"source_volume"`
	SourceChapter      string          `json:"sourceChapter,omitempty" db:"source_chapter"`
	SourceSection      string          `json:"sourceSection,omitempty" db:"source_section"`
	SourcePage         string          `json:"sourcePage,omitempty" db:"source_page"`
	PublicationDate    *time.Time      `json:"publicationDate,omitempty" db:"publication_date"`
	EffectiveFrom      *time.Time      `json:"effectiveFrom,omitempty" db:"effective_from"`
	EffectiveUntil     *time.Time      `json:"effectiveUntil,omitempty" db:"effective_until"`
	RevisionDate       *time.Time      `json:"revisionDate,omitempty" db:"revision_date"`
	RecordStatus       string          `json:"recordStatus" db:"record_status"`
	LastVerifiedAt     *time.Time      `json:"lastVerifiedAt,omitempty" db:"last_verified_at"`
	CreatedAt          time.Time       `json:"createdAt" db:"created_at"`
	UpdatedAt          time.Time       `json:"updatedAt" db:"updated_at"`
}

type SeedReport struct {
	CatalogGeneratedAt time.Time `json:"catalogGeneratedAt"`
	SourceFileCount    int       `json:"sourceFileCount"`
	DocumentCount      int       `json:"documentCount"`
	InsertedVersions   int       `json:"insertedVersions"`
}

type SearchFilter struct {
	Query       string
	Module      string
	ContentType string
	Limit       int
	Offset      int
}

// LoadCatalog decodes the generated text catalog compiled into the Go binary.
func LoadCatalog() (*Catalog, error) {
	var catalog Catalog
	if err := json.Unmarshal(frontendData, &catalog); err != nil {
		return nil, fmt.Errorf("decode embedded frontend text catalog: %w", err)
	}
	if catalog.SchemaVersion != 1 {
		return nil, fmt.Errorf("unsupported catalog schema version: %d", catalog.SchemaVersion)
	}
	if len(catalog.Documents) == 0 {
		return nil, fmt.Errorf("embedded text catalog is empty")
	}
	var insuranceCatalog struct {
		Documents []Document `json:"documents"`
	}
	if err := json.Unmarshal(officialInsuranceData, &insuranceCatalog); err != nil {
		return nil, fmt.Errorf("decode embedded official insurance catalog: %w", err)
	}
	catalog.Documents = append(catalog.Documents, insuranceCatalog.Documents...)
	catalog.SourceFiles = append(catalog.SourceFiles, SourceFile{
		Module:   "officialInsurance",
		Path:     "backend-go/internal/content/seed/official-insurance.json",
		Checksum: "official-source-register",
	})
	return &catalog, nil
}

// SeedCatalog upserts catalog records and retains an immutable version row per source checksum.
func SeedCatalog(ctx context.Context, db *sqlx.DB) (*SeedReport, error) {
	catalog, err := LoadCatalog()
	if err != nil {
		return nil, err
	}

	tx, err := db.BeginTxx(ctx, nil)
	if err != nil {
		return nil, fmt.Errorf("begin text catalog seed: %w", err)
	}
	defer tx.Rollback()

	report := &SeedReport{
		CatalogGeneratedAt: catalog.GeneratedAt,
		SourceFileCount:    len(catalog.SourceFiles),
		DocumentCount:      len(catalog.Documents),
	}

	for _, document := range catalog.Documents {
		metadata := document.Metadata
		if len(metadata) == 0 {
			metadata = []byte("{}")
		}
		checksum := sourceChecksum(document)

		if _, err := tx.ExecContext(ctx, `
			INSERT INTO knowledge_text_documents
				(id, source_module, source_export, title, content_type, content_text, source_reference, verification_status, metadata, source_checksum, current_version, source_document, source_volume, source_chapter, source_section, source_page, publication_date, effective_from, effective_until, revision_date, record_status, last_verified_at)
			VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10, 1, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21)
			ON CONFLICT (id) DO UPDATE SET
				source_module = EXCLUDED.source_module,
				source_export = EXCLUDED.source_export,
				title = EXCLUDED.title,
				content_type = EXCLUDED.content_type,
				content_text = EXCLUDED.content_text,
				source_reference = EXCLUDED.source_reference,
				verification_status = EXCLUDED.verification_status,
				metadata = EXCLUDED.metadata,
				source_checksum = EXCLUDED.source_checksum,
				source_document = EXCLUDED.source_document,
				source_volume = EXCLUDED.source_volume,
				source_chapter = EXCLUDED.source_chapter,
				source_section = EXCLUDED.source_section,
				source_page = EXCLUDED.source_page,
				publication_date = EXCLUDED.publication_date,
				effective_from = EXCLUDED.effective_from,
				effective_until = EXCLUDED.effective_until,
				revision_date = EXCLUDED.revision_date,
				record_status = EXCLUDED.record_status,
				last_verified_at = EXCLUDED.last_verified_at,
				current_version = CASE
					WHEN knowledge_text_documents.source_checksum IS DISTINCT FROM EXCLUDED.source_checksum
					THEN knowledge_text_documents.current_version + 1
					ELSE knowledge_text_documents.current_version
				END,
				updated_at = NOW()`,
			document.ID, document.Module, document.ExportName, document.Title, document.ContentType, document.ContentText,
			document.SourceReference, document.VerificationStatus, string(metadata), checksum,
			document.SourceDocument, document.SourceVolume, document.SourceChapter, document.SourceSection, document.SourcePage,
			document.PublicationDate, document.EffectiveFrom, document.EffectiveUntil, document.RevisionDate, recordStatus(document), document.LastVerifiedAt,
		); err != nil {
			return nil, fmt.Errorf("seed document %s: %w", document.ID, err)
		}

		if _, err := tx.ExecContext(ctx, `
			UPDATE knowledge_text_document_versions
			SET superseded_at = NOW()
			WHERE document_id = $1 AND source_checksum <> $2 AND superseded_at IS NULL`, document.ID, checksum); err != nil {
			return nil, fmt.Errorf("supersede previous version %s: %w", document.ID, err)
		}

		result, err := tx.ExecContext(ctx, `
			INSERT INTO knowledge_text_document_versions
				(document_id, source_checksum, content_text, source_reference, verification_status, metadata)
			VALUES ($1, $2, $3, $4, $5, $6::jsonb)
			ON CONFLICT (document_id, source_checksum) DO NOTHING`,
			document.ID, checksum, document.ContentText, document.SourceReference, document.VerificationStatus, string(metadata),
		)
		if err != nil {
			return nil, fmt.Errorf("seed version %s: %w", document.ID, err)
		}
		if added, _ := result.RowsAffected(); added > 0 {
			report.InsertedVersions += int(added)
		}
	}

	if err := tx.Commit(); err != nil {
		return nil, fmt.Errorf("commit text catalog seed: %w", err)
	}
	return report, nil
}

func sourceChecksum(document Document) string {
	if document.Metadata != nil {
		var metadata struct {
			SourceChecksum string `json:"sourceChecksum"`
			RecordChecksum string `json:"recordChecksum"`
		}
		if err := json.Unmarshal(document.Metadata, &metadata); err == nil && metadata.RecordChecksum != "" {
			return metadata.RecordChecksum
		}
		if err := json.Unmarshal(document.Metadata, &metadata); err == nil && metadata.SourceChecksum != "" {
			return metadata.SourceChecksum
		}
	}
	return "legacy-unversioned"
}

func ListDocuments(ctx context.Context, db *sqlx.DB, filter SearchFilter) ([]Document, int, error) {
	filter = normaliseFilter(filter)
	conditions := []string{"1=1"}
	args := []interface{}{}
	if filter.Module != "" {
		args = append(args, filter.Module)
		conditions = append(conditions, fmt.Sprintf("source_module = $%d", len(args)))
	}
	if filter.ContentType != "" {
		args = append(args, filter.ContentType)
		conditions = append(conditions, fmt.Sprintf("content_type = $%d", len(args)))
	}
	if filter.Query != "" {
		args = append(args, "%"+strings.ToLower(filter.Query)+"%")
		placeholder := fmt.Sprintf("$%d", len(args))
		conditions = append(conditions, fmt.Sprintf("(LOWER(title) LIKE %s OR LOWER(content_text) LIKE %s OR LOWER(source_reference) LIKE %s)", placeholder, placeholder, placeholder))
	}
	where := strings.Join(conditions, " AND ")

	countArgs := append([]interface{}{}, args...)
	var total int
	if err := db.GetContext(ctx, &total, "SELECT COUNT(*) FROM knowledge_text_documents WHERE "+where, countArgs...); err != nil {
		return nil, 0, fmt.Errorf("count text documents: %w", err)
	}
	args = append(args, filter.Limit, filter.Offset)
	query := fmt.Sprintf(`SELECT id, source_module, source_export, title, content_type, content_text,
		source_reference, verification_status, metadata, source_checksum, current_version, source_document, source_volume, source_chapter, source_section, source_page, publication_date, effective_from, effective_until, revision_date, record_status, last_verified_at, created_at, updated_at
		FROM knowledge_text_documents WHERE %s ORDER BY title ASC LIMIT $%d OFFSET $%d`, where, len(args)-1, len(args))
	var documents []Document
	if err := db.SelectContext(ctx, &documents, query, args...); err != nil {
		return nil, 0, fmt.Errorf("list text documents: %w", err)
	}
	return documents, total, nil
}

func GetDocument(ctx context.Context, db *sqlx.DB, id string) (*Document, error) {
	var document Document
	err := db.GetContext(ctx, &document, `SELECT id, source_module, source_export, title, content_type, content_text,
		source_reference, verification_status, metadata, source_checksum, current_version, source_document, source_volume, source_chapter, source_section, source_page, publication_date, effective_from, effective_until, revision_date, record_status, last_verified_at, created_at, updated_at
		FROM knowledge_text_documents WHERE id = $1`, id)
	if err != nil {
		return nil, err
	}
	return &document, nil
}

func normaliseFilter(filter SearchFilter) SearchFilter {
	filter.Module = strings.TrimSpace(filter.Module)
	filter.ContentType = strings.TrimSpace(filter.ContentType)
	filter.Query = strings.TrimSpace(filter.Query)
	if filter.Limit <= 0 {
		filter.Limit = 24
	}
	if filter.Limit > 100 {
		filter.Limit = 100
	}
	if filter.Offset < 0 {
		filter.Offset = 0
	}
	return filter
}

func recordStatus(document Document) string {
	if strings.TrimSpace(document.RecordStatus) == "" {
		return "active"
	}
	return document.RecordStatus
}
