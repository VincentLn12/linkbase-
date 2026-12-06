# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev` — dev server (Turbopack) at http://localhost:3000
- `npm run build` — production build (also type-checks)
- `npm start` — serve the production build
- `npm run lint` — ESLint (flat config in `eslint.config.mjs`, `eslint-config-next`)

- `npm test` — Vitest unit tests (`vitest run`); `npm run test:watch` for watch mode. See `docs/testing.md`.

## Stack and architecture

- Next.js 16.5 App Router, React 19.3, TypeScript (strict), Tailwind CSS v4.
- Routes live in `app/` (`layout.tsx` is the root layout, `page.tsx` the home page, `globals.css` imports Tailwind).
- `next.config.ts` enables `cacheComponents` and `partialPrefetching`. With Cache Components, data fetching and caching follow the `"use cache"` / Suspense model: read the docs in `node_modules/next/dist/docs/` before writing data-fetching code instead of relying on older Next.js patterns.
- Tailwind runs through a Turbopack loader rule (`@tailwindcss/turbopack` on `*.css`), not PostCSS — there is no `postcss.config`.
- Import alias: `@/*` maps to the repo root.

## Doc Convention

Whenever a new file is created in `/docs`, add it to the Project Docs section below with one line on what it covers and when to read it.

## Project Docs

- `docs/design-system.md` — Design system foundations (tokens, Tailwind v3/v4 setup, fonts, palette). Read before styling anything or touching theme/globals.css.
- `docs/ui.md` — UI components, layout patterns, accessibility, and porting notes for Next.js. Read before building or modifying any component or page layout.
- `docs/architecture.md` — App Router structure, Server vs Client Components, `/lib` and `/components` layout, naming conventions. Read before adding files, components, or Server Actions.
- `docs/database.md` — MongoDB/Mongoose setup: cached connection, model location, schema rules, user-scoped queries. Read before writing models, queries, or Server Actions that touch data.
- `docs/auth.md` — NextAuth setup, protected `(dashboard)` routes via proxy, public `/user/[handle]`, and identity checks in Server Actions and queries. Read before touching auth, route protection, or Server Actions.
- `docs/coding-standards.md` — TypeScript strict, Prettier/ESLint, import order, component and export rules, async/await, error and type rules. Read before writing or reviewing any code.
- `docs/routing.md` — Route map, public vs protected vs auth route groups, per-route layout/loading/error files, Route Handlers vs Server Actions. Read before adding or moving routes or API handlers.
- `docs/errors-and-validation.md` — Zod validation at the Server Action boundary, typed result objects for field errors, thrown unexpected errors, logging, and what the client may see. Read before writing Server Actions, forms, or error handling.
- `docs/data-fetching.md` — Direct DB reads in Server Components, user/handle query scoping, `"use cache"` with tags and invalidation, uncached private data. Read before fetching or caching data, or invalidating after mutations.
- `docs/data-mutations.md` — Server Action write flow: session, Zod validation, user-scoped write, revalidation, typed results. Read before writing or changing any Server Action.
- `docs/security.md` — Secrets and env files, security headers, rate limiting, escaping user content, outbound link rules. Read before handling secrets, headers, user-generated content, or abuse protection.
- `docs/git-conventions.md` — Conventional Commits, branch naming, PR-only merges to main, human review. Read before committing, branching, or opening a pull request.
- `docs/testing.md` — Vitest unit tests next to source, Playwright MCP QA via `run-qa-suite`, separate test database (`MONGODB_URI_TEST`), test independence. Read before writing tests, running QA, or touching test config.

## Live Docs (Context7)

Before writing code that uses Next.js, Mongoose, NextAuth, Zod, or any other library, pull the current docs through Context7 first. Don't rely on training data for API signatures, config, or version-specific behavior.

If Context7 has no entry for a library, say so before proceeding.

## React Best Practices (Vercel skill)

Use the `vercel-react-best-practices` skill whenever you write, review, or refactor React or Next.js code: components, pages, data fetching, bundle size, or performance work. Invoke it before writing the code, not after.

The project's `/docs` conventions and the installed Next.js docs win over the skill. If a rule conflicts with them (for example on caching, exports, or data fetching), follow `/docs` and say so.
