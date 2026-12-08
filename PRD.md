# PRD: EduTrack - Student Portfolio & Assessment Management System

> Purpose: a small, working web app used as the subject of an SCM (Software Configuration Management) assignment (DEQ3093). The app only needs to be simple and correct. The marks are for the SCM process around it (branches, change requests, baselines, CI/CD), not for app size.

## 1. Instructions for Claude Code (read first)

- Keep the app **small**: about 10 source files, plain and readable.
- Use only the stack in section 4. Do not add extra frameworks.
- Work in **small commits** with clear messages (`feat:`, `fix:`, `docs:`, `test:`, `chore:`).
- Do **not** commit directly to `main`. Use branches (`feature/*`, `hotfix/*`) and Pull Requests as described in section 9.
- Do **not** fabricate commit history, authors or dates. Every team member commits with their own git identity.
- Do **not** implement the change requests in section 8 until the team asks for them. Build v1.0.0 only (sections 5 to 7).
- v1.0.0 must contain the two deliberate weaknesses in section 8 (CR-001 and CR-003 setup) so the post-release change requests are realistic. Document them in `docs/known-issues.md`.

## 2. Problem and goals

Lecturers and students need one place to record student work (portfolio items) and assessment results. This version is a minimal system with login, portfolio items and assessments.

**Goals**
1. Users can log in securely.
2. Students can create, view and edit their portfolio items.
3. Lecturers can record assessment marks for a student's portfolio item.
4. The app has unit tests, config files, database scripts and a CI pipeline, so that each can be tracked as a Configuration Item.

**Non-goals (v1.0.0):** PDF export, QR codes, email notifications, file uploads, admin dashboards, deployment to cloud.

## 3. Users and roles

| Role | Can do |
|---|---|
| Student | Log in, create/view/edit own portfolio items, view own marks |
| Lecturer | Log in, view all students' portfolio items, add/edit marks and comments |

(Role is stored in the `users` table. No self-registration; users come from the seed script.)

## 4. Tech stack

- Node.js 20, Express
- SQLite via `better-sqlite3`
- Frontend: plain HTML, CSS and vanilla JavaScript (no framework)
- Password hashing: `bcryptjs`; sessions: `express-session`
- Tests: Jest + Supertest
- Lint: ESLint
- CI: GitHub Actions
- Config: `config/app.json` and `config/app.yaml` (see section 6)

## 5. Functional requirements

IDs are used in the traceability matrix (Requirement -> Design -> Code -> Test -> CR).

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-01 | Login | Valid email and password create a session; invalid ones return an error message. |
| FR-02 | Logout | Session is destroyed and user returns to the login page. |
| FR-03 | Create portfolio item (student) | Title (required), description, category, date saved to the user's account. |
| FR-04 | View portfolio list | Student sees own items; lecturer sees all items with student name. Sorted newest first. |
| FR-05 | Edit portfolio item (student) | Student can edit only own items. |
| FR-06 | Add assessment (lecturer) | Mark (0-100) and comment saved against a portfolio item. |
| FR-07 | View assessment | Student sees marks and comments for own items. |
| FR-08 | Role-based access | Students cannot see other students' items or add marks (HTTP 403). |

## 6. Non-functional requirements

| ID | Requirement |
|---|---|
| NFR-01 | Passwords stored hashed (bcrypt); never logged or returned by the API. |
| NFR-02 | All inputs validated on the server; SQL uses parameterised queries. |
| NFR-03 | Pages load in under 2 seconds with up to 5,000 portfolio items (baseline measure). |
| NFR-04 | Code passes ESLint with no errors; test coverage of at least 60 percent. |
| NFR-05 | App settings come from config files, not hard-coded values. |

**Config files (needed as Configuration Items)**
- `config/app.json`: port, session secret name, DB path, bcrypt rounds
- `config/app.yaml`: app name, version, roles, pagination size
- `.github/workflows/ci.yml`: CI pipeline

## 7. Data model and scripts

Database scripts live in `db/`:
- `db/schema.sql`: creates tables
- `db/seed.sql`: seeds 1 lecturer, 3 students, about 10 sample portfolio items
- `db/migrations/001_init.sql`: first migration (same as schema)

```
users(id, name, email UNIQUE, password_hash, role CHECK IN ('student','lecturer'))
portfolio_items(id, user_id -> users.id, title, description, category, created_at)
assessments(id, item_id -> portfolio_items.id, lecturer_id -> users.id, mark, comment, created_at)
```

## 8. Deliberate weaknesses for the later change requests

These are placed on purpose so the post-baseline CRs in the assignment are realistic. The team must write them into `docs/known-issues.md` as "found after release".

| CR | Setup in v1.0.0 | What the team will do later |
|---|---|---|
| **CR-001** Critical defect | The login password check is wrong for some valid passwords. Example: the input is sanitised by stripping special characters (`!@#$%`) before comparing, so valid passwords containing them are rejected. | Fix with a `hotfix/*` branch, add a regression test. |
| **CR-002** New requirement | Not built in v1.0.0. | Add PDF export of a student's portfolio and marks (or QR code to a portfolio item). |
| **CR-003** Performance | The portfolio list query loads items then queries the user name per item (N+1 problem) and `portfolio_items.user_id` has no index. | Optimise the query and add an index (or upgrade a library). |
| **CR-004** Rejected/deferred | Nothing to build. | A request such as "add real-time chat" or "migrate to microservices" is recorded and rejected/deferred. |

## 9. Repository structure and workflow

```
edutrack/
  src/
    server.js
    routes/{auth.js, portfolio.js, assessments.js}
    middleware/auth.js
    db.js
  public/{index.html, login.html, app.js, style.css}
  tests/{auth.test.js, portfolio.test.js, assessments.test.js}
  db/{schema.sql, seed.sql, migrations/001_init.sql}
  config/{app.json, app.yaml}
  docs/{SRS.md, design/, known-issues.md, CI-REGISTER.md, CHANGELOG.md, RELEASE-NOTES.md}
  .github/workflows/ci.yml
  .eslintrc.json
  package.json
  README.md
```

**Branching (three-tier library)**
- Dynamic: `feature/*`, `hotfix/*`
- Controlled: `develop` (integration and QA testing)
- Static: `main` (protected; release archive)

**Rules**
- Every change goes through a Pull Request into `develop`, then `develop` into `main` for releases.
- Branch protection on `main` and `develop`: PR required, at least 1 review.
- Commit messages reference the CR, for example `fix: allow special characters in password (CR-001)`.

**Baseline tags**
- `v1.0.0-req` (requirements approved), `v1.0.0-des` (design approved), `v1.0.0-prod` (frozen release), later `v1.1.0` (after CR-001 to CR-003).

## 10. CI/CD requirements

`.github/workflows/ci.yml` must run on every Pull Request and push to `develop` and `main`:
1. Install dependencies (`npm ci`)
2. Lint (`npm run lint`)
3. Run tests (`npm test`)

Optionally generate a changelog entry. Logs must be viewable in the Actions tab.

## 11. Testing requirements

- At least 12 tests covering FR-01 to FR-08.
- Each test name starts with the requirement ID, for example `FR-01 rejects invalid password`.
- Test cases are tracked as Configuration Items, each with an ID (e.g. `EDU-TST-001`).
- When CR-001 is fixed, add a regression test for passwords with special characters.

## 12. Documents the repo must contain (Configuration Items)

At least 10 CIs with unique IDs, names and versions, for example:

| ID | CI | Type |
|---|---|---|
| EDU-SRS-001 | `docs/SRS.md` | Requirement document |
| EDU-DES-001 | Architecture diagram | Design document |
| EDU-DES-002 | ERD | Design document |
| EDU-DES-003 | UML use case diagram | Design document |
| EDU-DES-004 | SDD | Design document |
| EDU-SRC-001 | `src/` | Source code |
| EDU-CFG-001 | `config/app.json` | Configuration file |
| EDU-CFG-002 | `config/app.yaml` | Configuration file |
| EDU-DB-001 | `db/schema.sql` and `db/seed.sql` | Database scripts |
| EDU-TST-001 | `tests/` | Test cases |

Track them in `docs/CI-REGISTER.md`.

## 13. Definition of done for v1.0.0

- [ ] `npm install`, `npm run lint` and `npm test` all pass
- [ ] App runs with `npm start` and the seeded users can log in
- [ ] FR-01 to FR-08 work
- [ ] The two deliberate weaknesses (CR-001, CR-003) exist and are documented
- [ ] All documents in section 12 exist
- [ ] README explains setup in under 10 lines

## 14. Suggested first prompt for Claude Code

> Read PRD.md. Build only v1.0.0 as described (sections 5 to 7 and 9). Start with the repo structure, `db/` scripts and config files, then the backend routes, then the simple frontend, then tests and ESLint. Keep it small. Commit in small steps on a `feature/*` branch. Do not implement CR-001 to CR-004.
