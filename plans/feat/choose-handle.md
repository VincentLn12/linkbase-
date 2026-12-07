# Plan: Handle selection after signup

## Context

Signup (merged in #3) creates an account with name, email, and password and no username. The public profile lives at `/user/[handle]`, so every user needs a unique handle before their page can exist. This feature adds a "choose your handle" step right after signup and makes it required: a signed-in user with no handle can't reach anything else until they pick one.

Decisions made:
- **Handle rules:** `a-z`, `0-9`, `_`, 3 to 30 characters, must start with a letter or digit, plus a reserved-word list (`admin`, `api`, `dashboard`, ...). Stored lowercase.
- **Landing "Claim your link" form** passes its handle to `/sign-up?handle=...`, and the choose-handle step pre-fills it. Nothing is reserved before signup.
- **Availability** is checked on submit only. The existing sparse unique index on `User.handle` is the source of truth.
- A handle is **set once**. Changing it later (settings) is out of scope.

Note: we are on `main`. Create `feat/choose-handle` before building. The plan is saved to `./plans/feat/choose-handle.md` after approval.

## How the gate works

- The JWT and session carry `handle`. It is set at sign-in from the database.
- `proxy.ts` (edge-safe, reads the session only) decides: signed in with no handle goes to `/choose-handle` from any protected path; signed in with a handle never sees `/choose-handle`, `/sign-in`, or `/sign-up` (goes to `/dashboard`).
- The session callback must live in the **edge-safe config**, because the proxy only sees what that config puts in the session. Today it is in `auth.ts`, so `handle` would be invisible to the proxy. Move the pure token-to-session mapping into `auth.config.ts`.
- After the action saves the handle, it calls `unstable_update` so the cookie is reissued with the new handle. The `jwt` callback then **re-reads the handle from the database** and ignores whatever the update payload says. The client can also post to the session-update endpoint, so the payload can't be trusted.

## Files

### Create
- `lib/validation/handle.ts`: `handleSchema` (trim, lowercase, 3-30, `^[a-z0-9][a-z0-9_]*$`, not reserved) and the reserved list.
- `lib/actions/handle.ts`: Server Action `claimHandle`. Order: session (`requireUserId`), validate, rate limit (10 per hour per user), then `User.findOneAndUpdate({ _id: userId, handle: { $exists: false } }, { handle })` so it is scoped to the user and set only once. A duplicate key error (11000) returns a field error on `handle`. If the user already has a handle (second tab or device), it skips the write and continues. Then `unstable_update`, `updateTag('profile:<handle>')`, and `redirect('/dashboard')` outside any try/catch.
- `components/auth/choose-handle-form.tsx`: Client Component with `useActionState(claimHandle)`, a prefixed input, inline errors, pending state.
- `app/(auth)/choose-handle/page.tsx`: reads `searchParams.handle` for the pre-fill and re-checks the session next to the data, both inside `<Suspense>`. Redirects to `/sign-in` if signed out, and to `/dashboard` if a handle already exists.

### Change
- `lib/auth/auth.config.ts`: add the `jwt`-to-`session` mapping (`id`, `handle`) and extend `authorized` with the handle gate above.
- `lib/auth/auth.ts`: `authorize` returns `handle`. The `jwt` callback sets `token.handle` on sign-in, and on `trigger === 'update'` re-reads it from the database by `token.id`. Export `unstable_update`.
- `lib/types/next-auth.d.ts`: add `handle?: string` to `User`, `Session['user']`, and `JWT`.
- `lib/actions/auth.ts`: `signUpUser` reads an optional `handle` field, checks it with `handleSchema`, and redirects to `/choose-handle?handle=<handle>` (or `/choose-handle`). It never trusts the raw value.
- `components/auth/sign-up-form.tsx`: hidden `handle` input when one was passed.
- `app/(auth)/sign-up/page.tsx`: read `searchParams.handle` inside `<Suspense>` (same pattern as sign-in).
- `components/landing/claim-form.tsx`: becomes a plain `GET` form to `/sign-up` with the `handle` input. It no longer needs client state, so the `'use client'` directive and the fake "check your inbox" message go away.
- `components/ui/input.tsx`: add the `prefix` prop from `ui.md` (`linkbase.to/`).
- `components/header/header-auth.tsx`, `components/header/user-menu.tsx`: show `@handle` under the name in the dropdown.
- `app/(dashboard)/dashboard/page.tsx`: show the user's handle on the placeholder.
- `docs/auth.md`: handle gate, session claim, update flow.
- `docs/routing.md`: `/choose-handle` and the claim-form flow.
- `docs/database.md`: handle rules and set-once behavior.
- `docs/security.md`: claim-handle rate limit.

## Docs referenced

- `architecture.md`: Server Components by default, Client Component only for the form; verb-first action (`claimHandle`); kebab-case route (`choose-handle`).
- `database.md`: user-scoped writes (`_id` + `userId` in the filter), sparse unique index on `handle`, lowercase and trim.
- `auth.md`: identity checked in the proxy, the action, and the query; `requireUserId` from `lib/auth/session.ts`.
- `routing.md`: `(auth)` group for auth-flow pages. `/choose-handle` sits there but requires a session. The doc gets a note.
- `data-mutations.md`: session, validate, scoped write, refresh, typed result.
- `errors-and-validation.md`: Zod at the boundary, field errors returned inline, `values` to refill the form.
- `data-fetching.md`: `updateTag` after a write that affects `profile:<handle>`.
- `security.md`: rate limit stored in MongoDB.
- `coding-standards.md`, `ui.md`: strict TS, named exports, Input `prefix` prop.

## Open items (flagged, not guessed)

- **Profile URL shape:** the input prefix shows `linkbase.to/` to match the landing page, but the real route is `/user/[handle]`. Decide the public URL before launch.
- **Changing a handle later** (settings) and releasing old handles: out of scope.
- **Public profile page** `/user/[handle]`: not built, so a claimed handle has no page yet.
- `unstable_update` is NextAuth's current name for this API. It may be renamed.

## Verification

1. `npx tsc --noEmit`, `npm run lint`, and `npm run build` pass.
2. Run the QA scenarios below in `npm run dev`.
3. In the database: `handle` stored lowercase, the second user claiming the same handle fails on the unique index, and an existing user keeps their handle.
4. Check the cookie refresh: after claiming, `/choose-handle` redirects to `/dashboard` without signing in again.

## QA Scenarios

- Visitor types `maya` in the landing claim form and signs up: lands on `/choose-handle` with `maya` pre-filled, submits, and reaches `/dashboard` where the header menu shows `@maya`.
- New user signs up with no handle from the landing form: `/choose-handle` is empty, and visiting `/dashboard` before choosing redirects back to `/choose-handle`.
- Signed-out visitor opens `/choose-handle`: redirected to `/sign-in`. A user who already has a handle opening it is redirected to `/dashboard`.
- User submits `ab`, `Maya!`, `_maya`, or `admin`: an inline field error shows for each and nothing is saved.
- Second user submits a handle that is already taken (try `MAYA` too): inline "taken" error and no change to either account.
- User claims a handle in one tab, then submits the form from a stale second tab: no error, no overwrite, and they land on `/dashboard`.

---

# Follow-up: onboarding to the Welcome design

Requested rules: unique, 3 to 30 characters, lowercase letters, numbers, hyphens, and underscores. Every authenticated route redirects to `/choose-handle` until a handle is set, then to `/dashboard`. The public profile at `/user/[handle]` uses it.

## Changes

- `lib/validation/handle.ts`: allow `-` (`^[a-z0-9_-]+$`). Still must start with a letter or number. Tests updated.
- `lib/actions/handle.ts`: `checkHandleAvailability`, a read-only action for the live check while typing (session, Zod, 60 per minute per user). `claimHandle` and the unique index still decide on submit.
- `lib/validation/suggest-handles.ts`: three valid ideas from the typed handle or the user's name.
- Route moved to `app/(onboarding)/choose-handle/` with its own layout. The URL is unchanged.
- `components/onboarding/choose-handle-flow.tsx` and `profile-preview.tsx` build the Welcome design: form on the left, plum art panel with a phone that mirrors the handle on the right.
- Index: the existing unique sparse `handle` index already serves both uniqueness and the profile lookup. No new index.

## Where this differs from the design

- Dots aren't allowed (design) because the rules say hyphens and underscores.
- "You can always change it later" is replaced, because a handle is set once for now.
- "Step 1 of 3" becomes a single progress bar marked "Last step", since onboarding has one step.
- Terms and Privacy links stay `#` until those pages exist.
