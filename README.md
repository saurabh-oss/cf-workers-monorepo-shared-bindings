# Cloudflare Workers Monorepo with Shared Bindings

A small monorepo containing three separate Cloudflare Workers that share common resources:

| Worker | Purpose |
|---|---|
| `api-worker` | JSON API endpoint |
| `admin-worker` | Admin / health-check endpoint |
| `cron-worker` | Scheduled Worker (every 5 minutes) |

All three Workers share:
- A single **D1** database (`monorepo_db`)
- A single **KV** namespace (`SESSIONS`)
- A common `shared/` TypeScript utility module

This repo is intentionally "real-world messy": it stresses monorepo + shared-binding scenarios that are common in production but awkward for single-app deployment flows.

---

## Deploy to Cloudflare

Each Worker has its own `wrangler.toml` and must be deployed independently. Add a separate Deploy button per Worker by pointing at the subdirectory:

### API Worker
[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/saurabh-oss/cf-workers-monorepo-shared-bindings&dir=api-worker)

### Admin Worker
[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/saurabh-oss/cf-workers-monorepo-shared-bindings&dir=admin-worker)

### Cron Worker
[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/saurabh-oss/cf-workers-monorepo-shared-bindings&dir=cron-worker)

> The `dir` parameter tells Cloudflare which subfolder contains the Worker application. Cloudflare treats that directory as the app root. Shared code outside the subdirectory (e.g. `shared/`) may not be accessible — this is an intentional friction point this template explores.

Cloudflare currently requires a separate Deploy button per application in a monorepo; multiple Workers cannot be deployed together from a single button click.

---

## Layout

```
.
├── shared/
│   └── logger.ts          # Common logging utility (shared across all Workers)
├── api-worker/
│   ├── wrangler.toml
│   └── src/index.ts
├── admin-worker/
│   ├── wrangler.toml
│   └── src/index.ts
├── cron-worker/
│   ├── wrangler.toml
│   └── src/index.ts
├── package.json
└── tsconfig.json
```

Each `wrangler.toml` declares the same logical bindings so all Workers share the same D1 database and KV namespace by name.

---

## What each Worker does

**api-worker** (`GET /api/data`)
- Reads from D1 and logs via the shared `logger` module.

**admin-worker** (`GET /admin/health`)
- Reads a key from the shared KV namespace (`health-check`) and returns status JSON.

**cron-worker** (runs every 5 minutes)
- Uses `triggers.crons` in `wrangler.toml`.
- Pings D1 (`SELECT datetime('now')`) to confirm the database connection.

---

## Local development

```bash
npm install

# API Worker
cd api-worker && wrangler dev

# Admin Worker
cd ../admin-worker && wrangler dev

# Cron Worker (trigger manually with: wrangler dev --test-scheduled)
cd ../cron-worker && wrangler dev
```

Wrangler + Miniflare emulate D1 and KV locally based on the declared bindings.

---

## Why this template is interesting

This repo is designed to probe questions for a **"Deploy + AI Co-Pilot"** concept:

- How should the Deploy flow detect "this is a monorepo with multiple Workers"?
- Can the UI generate a deployment plan ("deploy all three, sharing one D1 + one KV") from a single intent?
- How should shared bindings be surfaced so users understand what's "global" vs per-service?
- What happens to `shared/` code when the Deploy button is pointed at a subdirectory?

It's deliberately a little awkward so it exercises edge cases in the current Deploy to Cloudflare UX.

---

## About the author

Created by **Saurabh Srivastava** — exploring multi-service cloud architectures, shared infrastructure boundaries, and how edge platforms should reason about *systems*, not just single Workers.

- [GitHub](https://github.com/saurabh-oss)
- [LinkedIn](https://www.linkedin.com/in/saurabh-tcs)
- [X / Twitter](https://x.com/sauvast)
