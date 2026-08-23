# Project TODO

- [x] Preserve the current `main` revision as a rollback baseline and perform all work on `migration/text-backend-unification`.
- [ ] Inventory every tracked PDF, document, and frontend data module, including all consuming routes and components.
- [ ] Add an additive PostgreSQL schema for source documents, source-traceable text sections, structured records, and migration provenance in `backend-go`.
- [ ] Create an idempotent Go importer that converts all active frontend knowledge data into backend text records without deleting source files.
- [ ] Add Go API endpoints for document browsing, text search, Academy topics, PYQs, products, claims, tariffs, and migration status while retaining every existing live endpoint.
- [ ] Replace the current frontend data imports with typed backend API clients, loading states, empty states, and error handling.
- [ ] Restructure the frontend around the six user-facing destinations: Dashboard, Academy, Office, Business, Citizen, and DAK AI.
- [ ] Integrate the existing Academy screen into the application only after it reads backend-owned syllabus, topic, source, and PYQ data.
- [ ] Verify source metadata, text extraction coverage, duplicate detection, and consumer migration before any original source file is deleted.
- [ ] Restore frontend package/lockfile consistency and make clean installation, type checking, linting, and production builds pass.
- [ ] Add Go backend tests, frontend tests, and deployment smoke checks for existing Render and Vercel-compatible paths.
- [ ] Remove only data/PDF files that have verified backend text equivalents and no remaining consumer imports.
- [ ] Push the completed migration branch, retain the rollback branch, and provide deployment-safe merge instructions.
- [x] Restore the last known working main-branch revision through a reversible rollback commit so the Vercel and Render auto-deployments rebuild from the proven configuration.
- [x] Verify the restored Vercel homepage, Vercel API rewrite, Render health endpoint, and Render Academy API before resuming migration work.
- [x] Preserve all previously completed transition work without modification on `migration/text-backend-unification`; do not overwrite, squash, or delete it while restoring the stable deployment path.
