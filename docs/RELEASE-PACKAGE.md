# Release Package - v1.0.0

Contents of the product baseline `v1.0.0-prod`.

| Item | Location | CI ID |
|---|---|---|
| Source code | `src/`, `public/` | EDU-SRC-001 |
| Database scripts | `db/schema.sql`, `db/seed.sql`, `db/migrations/001_init.sql` | EDU-DB-001 |
| Configuration files | `config/app.json`, `config/app.yaml` | EDU-CFG-001, EDU-CFG-002 |
| Test cases | `tests/` and `docs/test-cases.md` | EDU-TST-001 |
| QA test results | _to be added by Sarah_ | _to be assigned by Aisyah_ |
| CI pipeline | `.github/workflows/ci.yml` | EDU-CFG-003 |
| Release notes | `docs/RELEASE-NOTES.md` | EDU-DOC-001 |
| Requirements | `docs/EduTrack_SRS.pdf`, `docs/SRS.md` | EDU-SRS-001, EDU-SRS-002 |
| Design documents | `docs/design/` (architecture.md, erd.md, SDD.md, use-cases.md), `docs/EduTrack_SDD_v1.0.docx` | EDU-DES-001, EDU-DES-002 |
| Known issues | `docs/known-issues.md` | EDU-DOC-003 |

## Verification before release
- `npm ci`, `npm run lint` and `npm test` pass (18 of 18 tests).
- Clean start test: database deleted, app recreates and seeds it, lecturer login works.
- Baseline tags `v1.0.0-req` and `v1.0.0-des` exist; `v1.0.0-prod` is created by the Configuration Manager after this package is merged.
