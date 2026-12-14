# CheckSố — Cloudflare Workers + D1

## Separate entry links

- User application: `https://scamphone.bonbbgt.workers.dev/`
- Admin dashboard: `https://scamphone.bonbbgt.workers.dev/admin`

Both links are served by the same Worker, but the admin API requires a separate secret.

## Cloudflare Worker configuration

- Worker name: `scamphone`
- Entrypoint: `src/index.js`
- Static assets: repository root, binding `ASSETS`
- Build command: leave empty
- Deploy command: `npx wrangler deploy`
- User app: `/` and `/app`
- Admin app: `/admin`
- API prefix: `/api/v1`

## Create and bind the D1 database

1. In Cloudflare Dashboard, open **Workers & Pages → D1 SQL Database → Create database**.
2. Name it exactly `scamphone-db`.
3. Copy its **Database ID**. Add a D1 binding to this Worker named `DB`, pointing to `scamphone-db`.
4. Add the same binding to `wrangler.jsonc` before the next GitHub deployment:

```json
"d1_databases": [
  {
    "binding": "DB",
    "database_name": "scamphone-db",
    "database_id": "PASTE_THE_REAL_DATABASE_ID",
    "migrations_dir": "migrations"
  }
]
```

5. Apply the schema from the repository root:

```bash
npx wrangler d1 migrations apply scamphone-db --remote
```

The migration is in `migrations/0001_init.sql`. Do not use a made-up database ID.

## Protect the admin dashboard

Set a Worker secret named `ADMIN_TOKEN` in **Workers & Pages → scamphone → Settings → Variables and Secrets**. Use a long random value. Do not put it in GitHub or in source code.

The first visit to `/admin` asks for this token. The browser keeps it in session storage for that tab/session. The API checks it on every admin-state request.

## API endpoints

- `GET /api/v1/health`
- `GET /api/v1/stats`
- `GET /api/v1/reports/latest`
- `POST /api/v1/reports`
- `GET /api/v1/phones/:phone`
- `POST /api/v1/phones/:phone/comments`
- `POST /api/v1/phones/:phone/vote`
- `GET /api/v1/admin/state` (admin token required)
- `PUT /api/v1/admin/state` (admin token required)

Report submissions are stored as pending. They appear in the admin queue on the next refresh (about five seconds); the public phone-risk score changes after an administrator approves a report.

## Notes

- D1 stores report and comment text, moderation state, phone flags, configuration and audit history.
- Uploaded evidence images are not yet stored; the current form only passes an evidence-file count. Add an R2 bucket before treating image evidence as durable.
- Cloudflare Worker deployment can publish the API code before D1 is bound, but API requests return `D1_NOT_CONFIGURED` until the real D1 binding and migration are completed.
