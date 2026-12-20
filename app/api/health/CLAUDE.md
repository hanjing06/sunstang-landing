# app/api/health/

`GET /api/health` returns `{ status: "ok" }` with `Cache-Control: no-store`. It is used for uptime monitoring and checked by `scripts/smoke.mjs`. Keep the response shape stable.
