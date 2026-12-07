# Plan: Public profile `/user/[handle]`

Public, no auth. Shows the username and the user's links in order; each link opens in a new tab; unknown handle → 404. Built on `feat/dashboard-links` (needs the Link model).

## Data
- `lib/db/profile.ts`: `getPublicProfile(handle)`, `'use cache'` + `cacheTag('profile:<handle>')`. Public fields only (`handle`, links' `title`/`url`). Newest first, same as the dashboard.
- `lib/profile/public-profile.ts`: `toPublicLinks` drops non-http(s) URLs and copies no extra fields. Tested.

## Route
- `app/user/[handle]/page.tsx`: `handleSchema` check → `notFound()`; lowercase redirect; `notFound()` when no profile; metadata with canonical URL.
- `ensureStatic = 'navigation'` + placeholder `generateStaticParams` so unknown handles get a real 404 on the first request.
- `app/user/[handle]/not-found.tsx`: friendly 404 with "Claim your link".

## UI (Profile design)
- `components/profile/profile-view.tsx`, `share-button.tsx` (the only client component).
- Not built (no data yet): bio, per-link colored icons, social icons, real name.

## Verified
- Production build: unknown and invalid handles → 404 on first request; known → 200; no name, email or ids in HTML; `javascript:` link filtered.
- A cached 404 turns into the profile right after the handle is claimed; a new dashboard link shows on the profile immediately.
- Gap: mixed-case URLs serve the page instead of redirecting in production; canonical link added.
