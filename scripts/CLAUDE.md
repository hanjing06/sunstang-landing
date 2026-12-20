# scripts/

`smoke.mjs` runs post-deploy checks against a running server. It confirms every route returns 200, unknown routes return 404, the health check works, the CSP and nosniff headers are set, and /join links to the team fee. Run it with `SMOKE_BASE_URL=<url> npm run smoke`, and add new routes to `expectedRoutes`.
