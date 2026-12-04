# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev` — dev server (Turbopack) at http://localhost:3000
- `npm run build` — production build (also type-checks)
- `npm start` — serve the production build
- `npm run lint` — ESLint (flat config in `eslint.config.mjs`, `eslint-config-next`)

No test runner is configured yet.

## Stack and architecture

- Next.js 16.5 App Router, React 19.3, TypeScript (strict), Tailwind CSS v4.
- Routes live in `app/` (`layout.tsx` is the root layout, `page.tsx` the home page, `globals.css` imports Tailwind).
- `next.config.ts` enables `cacheComponents` and `partialPrefetching`. With Cache Components, data fetching and caching follow the `"use cache"` / Suspense model: read the docs in `node_modules/next/dist/docs/` before writing data-fetching code instead of relying on older Next.js patterns.
- Tailwind runs through a Turbopack loader rule (`@tailwindcss/turbopack` on `*.css`), not PostCSS — there is no `postcss.config`.
- Import alias: `@/*` maps to the repo root.
