# Known Issues (found after release of v1.0.0)

| ID | Issue | Location | Planned CR |
|---|---|---|---|
| KI-001 | Login strips `!@#$%` from the password before comparing, so valid passwords containing these characters are rejected (wrong error "Invalid email or password"). | `src/routes/auth.js` | CR-001 - **Resolved** (fix + regression test in `tests/auth-special-chars.test.js`) |
| KI-002 | Portfolio list runs one extra query per item to get the student name (N+1), and `portfolio_items.user_id` has no index. Slow with thousands of items. | `src/routes/portfolio.js`, `db/schema.sql` | CR-003 (optimise query, add index) |

Both were deliberate in v1.0.0 (PRD section 8). KI-001 is resolved by CR-001. KI-002 is not fixed yet.
