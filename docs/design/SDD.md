# Software Design Description (EDU-DES-004)

- **Stack:** Node.js 20, Express, better-sqlite3, bcryptjs, express-session; vanilla JS frontend.
- **Structure:** `createApp(db)` in `src/server.js` wires three route modules; each takes a db handle (tests use an in-memory db).
- **Auth:** session cookie holds `{id, name, role}`. `requireLogin` gives 401, `requireRole` gives 403.
- **API:**
  - `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`
  - `GET|POST /api/portfolio`, `PUT /api/portfolio/:id`
  - `GET|POST /api/assessments`, `PUT /api/assessments/:id`
- **Validation:** done in the route files; SQL always uses `?` parameters.
- **Config:** `src/config.js` reads `config/app.json` and `config/app.yaml`; the session secret can come from an environment variable named in `app.json`.
