# Repository Guidelines

## Project Structure & Module Organization
- `docs/`: Phase 1 planning (01-Project-Brief.md, 02-PRD.md, 03-Technical-Architecture.md, 04-Frontend-Spec.md, 05-UIUX-Design-Brief.md, 06-Development-Roadmap.md).
- Phase 2 (to be created): Next.js 14 + TypeScript app using:
  - `app/`, `components/`, `src/lib/`, `styles/`, `public/`, `tests/`, `scripts/`.
- See `docs/03-Technical-Architecture.md` for high-level system design.

## Build, Test, and Development Commands
(After Phase 2 initialization)
- `npm i` — install dependencies.
- `npm run dev` — start local dev server.
- `npm run build` — production build.
- `npm start` — run built app.
- `npm run lint` — ESLint checks.
- `npm run test` — run unit tests.
- `npm run format` — Prettier format.

## Coding Style & Naming Conventions
- TypeScript strict; 2-space indent; Prettier + ESLint (Next/TS rules).
- Components: PascalCase (`components/StatCard.tsx`).
- Hooks/utils: camelCase with `use*` for hooks (`src/lib/usePrice.ts`).
- Routes/pages: kebab-case paths (`app/purchase-events/page.tsx`).
- Tests mirror source: `*.test.ts` / `*.test.tsx`.

## Testing Guidelines
- Framework: Vitest + React Testing Library (target ≥ 80% coverage).
- Location: `tests/` mirroring source, or co-located next to files.
- Commands: `npm run test`, coverage via `npm run test -- --coverage`.

## Commit & Pull Request Guidelines
- Conventional Commits:
  - `feat(allocation): add 100g block allocator`
  - `fix(delivery): apply ceil kg rounding`
  - `docs(roadmap): add SLA rules`
- PRs: clear description, linked issue(s), relevant screenshots, checklist, green CI.

## Security & Configuration Tips
- Never commit secrets. Use `.env.local`; provide `.env.example`.
- Example vars: `PRICE_PROVIDER_API_KEY`, `DATABASE_URL`, `NEXTAUTH_SECRET`.
- Follow UAE PDPL practices: minimize PII, enforce RBAC, keep audit logs.

## Agent-Specific Instructions
- Phase-gated process: do not implement code until Phase 2 is explicitly approved.
- Read `docs/` and this file before changes; keep patches small and scoped.
- Prefer `rg` for search; avoid unrelated refactors; maintain consistent style.
