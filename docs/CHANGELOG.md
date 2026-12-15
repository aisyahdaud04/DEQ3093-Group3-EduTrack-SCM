# Changelog

## [1.0.1] - unreleased
### Fixed
- CR-001: login no longer strips ! @ # $ % from the password, so valid passwords with these characters are accepted (KI-001). Added regression test.

## [1.0.0] - unreleased
### Added
- Login/logout, portfolio items, assessments, role-based access (FR-01 to FR-08).
- SQLite schema, seed and first migration in `db/`.
- Config files `config/app.json` and `config/app.yaml`.
- Jest tests, ESLint and GitHub Actions CI.
