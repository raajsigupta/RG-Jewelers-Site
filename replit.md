# Workspace

## Overview

pnpm workspace monorepo using TypeScript. The project now includes a standalone RG Jewelers React/Vite website artifact at `artifacts/rg-jewelers`, served from the root preview path `/`.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend artifact**: React + Vite + Tailwind CSS

## Artifacts

- `artifacts/api-server` — shared Express API server at `/api`
- `artifacts/mockup-sandbox` — design/canvas preview sandbox at `/__mockup`
- `artifacts/rg-jewelers` — RG Jewelers luxury jewelry brand website at `/`

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/rg-jewelers run dev` — run the RG Jewelers website locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
