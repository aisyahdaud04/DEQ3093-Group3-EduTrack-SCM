# Release Notes - EduTrack v1.0.0

**Baseline tag:** v1.0.0-prod
**Release date:** 9 December 2026
**Project:** EduTrack: Student Portfolio & Assessment Management System (DEQ3093 Group 3)

## Summary
First release of EduTrack. Students record portfolio items and lecturers add assessment marks and comments.

## Features
- FR-01, FR-02: Login and logout
- FR-03, FR-04, FR-05: Create, view and edit portfolio items
- FR-06, FR-07: Lecturers add marks; students view their own marks
- FR-08: Role-based access (student and lecturer)

## Requirements covered
FR-01 to FR-08 and NFR-01 to NFR-05 (see the SRS in docs/).

## Installation and run
1. Install Node.js 22
2. Run `npm ci`
3. Run `npm start` and open http://localhost:3000
4. The database (`edutrack.db`) is created and seeded on first run from the scripts in `db/`
5. Test accounts (demo data only): lecturer@edutrack.test (lecturer123); aiman@edutrack.test, siti@edutrack.test, daniel@edutrack.test (student123)

## Database scripts
`db/schema.sql`, `db/seed.sql` and `db/migrations/001_init.sql`. The schema and the first migration are identical (verified by file hash). A clean start (database file deleted) recreates and seeds the database.

## Test results
- Automated tests (Jest): 18 tests, 18 passed
- Coverage: 87.95% statements, 94.4% lines
- Lint (ESLint): no errors
- CI: GitHub Actions passed on develop
- Baseline test execution results: _to be added by Sarah_
- Test cases document: `docs/test-cases.md`

## Included in this release
Source code (`src/`, `public/`), database scripts (`db/`), configuration files (`config/`), test cases (`tests/` and the test case document), CI workflow (`.github/workflows/ci.yml`), and documentation (`docs/`).

## Known issues
See `docs/known-issues.md`:
- KI-001: login rejects some special characters in passwords (planned CR-001)
- KI-002: slow portfolio list query (planned CR-003)

## Environment
Node.js 22, better-sqlite3 11.x, Express 5, Jest, ESLint.
