# Architecture (EDU-DES-001)

```
Browser (public/*.html, app.js)
      | HTTP + JSON, session cookie
Express (src/server.js)
  |- middleware/auth.js   (login and role checks)
  |- routes/auth.js, portfolio.js, assessments.js
  |- config.js            (config/app.json, config/app.yaml)
      |
better-sqlite3 (src/db.js) -> SQLite file (db/schema.sql, db/seed.sql)
```
