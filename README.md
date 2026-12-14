# CheckSố

Static HTML application deployed to Cloudflare Workers Static Assets.

## Cloudflare Workers Builds

- Repository: `bonbbgt-ctrl/scamphone`
- Production branch: `main`
- Root directory: repository root (`/`)
- Build command: leave empty (plain HTML; no build step)
- Deploy command: `npx wrangler deploy`
- Worker name: `scamphone` (must match `wrangler.jsonc`)

The Wrangler configuration publishes the repository root as static assets. `.assetsignore` prevents Git metadata, CI configuration, and Wrangler configuration files from being published as public website files.

## Pages

- `/` — entry page
- `/app.html` — user app
- `/admin.html` — admin demo
- `/manifest.webmanifest` — PWA manifest
