# BizFlow

Smart Business Management SaaS for small and medium retail businesses: products, inventory,
sales, customers, expenses, reports, employees and roles.

> **Status:** Phase 1 — Design System complete (app shell, themes, uz/ru/en).
> No business features yet.

## Stack

| Layer    | Technology                                                  |
| -------- | ----------------------------------------------------------- |
| Frontend | Next.js (App Router), TypeScript, Tailwind CSS 4, shadcn/ui |
| Backend  | Node.js, Express 5, TypeScript, Zod                         |
| Database | PostgreSQL 17, Prisma ORM                                   |
| Tooling  | npm workspaces, ESLint, Prettier, Vitest, Supertest, Docker |
| UI       | next-intl (uz/ru/en), next-themes, Recharts, lucide-react   |

## Repository layout

```
.
├── apps/
│   ├── web/              Next.js frontend           (port 3000)
│   └── api/              Express REST API           (port 4000)
│       ├── prisma/       schema + migrations
│       ├── src/
│       │   ├── config/   validated environment
│       │   ├── lib/      prisma client, shared helpers
│       │   ├── middleware/
│       │   └── modules/  one folder per feature (health, auth, products, ...)
│       └── tests/
├── docs/                 technical documentation
├── docker-compose.yml    local PostgreSQL
└── package.json          workspace root scripts
```

## Prerequisites

- Node.js ≥ 20.11 (developed on 26.x) and npm ≥ 10
- Docker Desktop (for PostgreSQL), or a local PostgreSQL 15+ server

## Getting started

```bash
# 1. Install all workspace dependencies (also runs `prisma generate`)
npm install

# 2. Environment files — then edit the passwords
cp .env.example .env
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local

# 3. Start PostgreSQL and apply migrations
npm run db:up
npm run db:migrate

# 4. Run web + API in dev mode
npm run dev
```

- Web: http://localhost:3000 (redirects to `/uz`; also `/ru`, `/en`)
- Design system preview: http://localhost:3000/uz/design
- API liveness: http://localhost:4000/health
- API readiness (checks DB): http://localhost:4000/health/ready

## Scripts (root)

| Script                 | Purpose                                   |
| ---------------------- | ----------------------------------------- |
| `npm run dev`          | Start web and API in watch mode           |
| `npm run build`        | Production build of all apps              |
| `npm run lint`         | ESLint in all apps                        |
| `npm run typecheck`    | TypeScript checks in all apps             |
| `npm test`             | Run all test suites                       |
| `npm run format`       | Format with Prettier                      |
| `npm run db:up`/`down` | Start/stop the PostgreSQL container       |
| `npm run db:migrate`   | Create/apply Prisma migrations (dev only) |

## Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — architecture, conventions, decisions
- [docs/ROADMAP.md](docs/ROADMAP.md) — development phases
- [docs/screenshots/phase-1/](docs/screenshots/phase-1/) — UI screenshots (light/dark, desktop/mobile)

## Security notes

- `.env` files are git-ignored; only `*.env.example` files are committed.
- The API validates its environment at startup and refuses to start if it is invalid.
- All request input is validated with Zod; errors never leak internal details.
