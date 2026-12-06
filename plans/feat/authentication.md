# Plan: Authentication (NextAuth credentials login and signup)

## Context

Linkbase has a landing page but no auth. `docs/auth.md` defines the model: NextAuth, protected `(dashboard)` routes enforced by `proxy.ts`, and identity checked in Server Actions and in queries by `userId`. This feature builds that model with email and password. Signup asks for **name, email, password** and **no username**. Handle assignment is a separate feature (next screen after signup). The header shows the signed-in user with a dropdown.

Decisions made:
- **NextAuth v5 beta** (`next-auth@5.0.0-beta.32`, pinned exact). npm `latest` is v4, but current docs and the `auth()` + proxy model are v5.
- **Handle is not part of this feature.** The User schema has an optional `handle` so the later feature can set it.
- Credentials requires the **JWT session strategy**. No adapter.

Note: we are on `main`. Create `feat/authentication` before building (per `docs/git-conventions.md`). The plan is saved to `./plans/feat/authentication.md` after approval.

## Files

### Create

**Data and auth core**
- `lib/db/connect.ts`: cached Mongoose connection on `globalThis`, reads `MONGODB_URI`.
- `lib/db/models/user.ts`: User model (schema below).
- `lib/db/models/rate-limit.ts`: counter model with a TTL index, used by the rate limiter.
- `lib/auth/auth.config.ts`: edge-safe config: `pages.signIn`, `session: { strategy: 'jwt' }`, and an `authorized` callback that allows `(dashboard)` routes only with a session.
- `lib/auth/auth.ts`: `NextAuth({ ...authConfig, providers: [Credentials] })`. `authorize` validates with Zod, looks up the user, verifies the password, returns `{ id, name, email }`. `jwt` and `session` callbacks copy the user id into the token and session. Exports `handlers`, `auth`, `signIn`, `signOut`.
- `lib/auth/password.ts`: `hashPassword`, `verifyPassword` (bcryptjs, cost 12).
- `lib/auth/session.ts`: `getCurrentUser()` / `requireUserId()` helper so every action checks identity the same way.
- `lib/validation/auth.ts`: `signUpSchema` (name 1–80, email, password 8–72 bytes), `signInSchema`. Email is trimmed and lowercased.
- `lib/rate-limit.ts`: `checkRateLimit(key, limit, windowSeconds)`, fixed window stored in MongoDB (works across instances).
- `lib/types/action-result.ts`: shared `ActionResult<T>` from `errors-and-validation.md`.
- `lib/types/next-auth.d.ts`: adds `id` to `Session['user']` and `JWT`.
- `lib/actions/auth.ts`: Server Actions `signUpUser`, `signInUser`, `signOutUser` (verb-first).
- `proxy.ts`: `NextAuth(authConfig).auth` with a matcher that skips `_next`, static files, and `/api/auth`.
- `app/api/auth/[...nextauth]/route.ts`: exports `handlers` (GET, POST). This is the one allowed Route Handler: NextAuth's own callback endpoint.
- `.env.example`: `MONGODB_URI`, `AUTH_SECRET` placeholders.

**UI**
- `app/(auth)/layout.tsx`: centered auth layout.
- `app/(auth)/sign-in/page.tsx`, `app/(auth)/sign-up/page.tsx`: render the forms. Signed-in visitors are redirected to `/dashboard`.
- `components/auth/sign-in-form.tsx`, `components/auth/sign-up-form.tsx`: Client Components using `useActionState`, inline field errors, pending state.
- `components/ui/input.tsx`, `components/ui/button.tsx`: primitives from `ui.md`, only if not already present.
- `components/header/header-auth.tsx`: Server Component. Reads the session and renders either Log in / Sign up links or `UserMenu`.
- `components/header/user-menu.tsx`: Client Component. Avatar button (initial letter), dropdown with name and email, **Dashboard**, **Sign out**. Closes on outside click, Escape, and route change. `aria-expanded`, `aria-haspopup="menu"`, `role="menu"`/`menuitem`, arrow-key focus.
- `app/(dashboard)/layout.tsx` and `app/(dashboard)/dashboard/page.tsx`: minimal **placeholder** so the post-login redirect has a target. Real dashboard is a separate feature.

### Change
- `components/landing/site-nav.tsx`: replace the Log in / Sign up buttons with `<Suspense><HeaderAuth /></Suspense>`. "Sign up free" points to `/sign-up`.
- `package.json`: add `next-auth@5.0.0-beta.32`, `mongoose`, `bcryptjs`, `zod`.
- `.gitignore`: add `!.env.example`.
- `docs/auth.md`: resolve TBDs (Credentials, JWT, v5 beta, no adapter, split config).
- `docs/data-mutations.md`: resolve "action file location" to `lib/actions/`.
- `docs/security.md`: record rate limit values and MongoDB storage.
- `docs/database.md`: add the User model.

## User schema (`lib/db/models/user.ts`)

| Field | Type | Rules |
|---|---|---|
| `name` | String | required, trim, max 80 |
| `email` | String | required, lowercase, trim, **unique index** |
| `passwordHash` | String | required, `select: false` |
| `handle` | String | optional, lowercase, **sparse unique index** (set by the later handle feature) |

Options: `{ strict: true, timestamps: true }`. Export with `models.User || model('User', schema)`. The user's `_id` is the `userId` used to scope every other model.

## Behavior

- **Sign up:** rate limit, validate, check email not taken, hash password, create user, then `signIn` and redirect to `/dashboard`. A taken email returns a field error on `email`.
- **Sign in:** rate limit, validate, `signIn('credentials')`. Any failure returns one generic error ("Invalid email or password"). `authorize` runs a dummy hash compare when the email is unknown, so timing doesn't reveal which emails exist.
- **Sign out:** `signOutUser` action, redirect to `/`.
- **Redirects:** `callbackUrl` is accepted only as a same-origin relative path.
- **Rate limits** (`docs/security.md` TBD, proposed): sign-in 5 per 15 min per IP+email, sign-up 5 per hour per IP. Returned as a typed result, not thrown.
- **Cache Components:** `HeaderAuth` reads the session (cookies), so it must sit inside `<Suspense>` or the build fails. Fallback is the signed-out buttons.
- **Libraries:** before coding, pull current NextAuth, Mongoose, and Zod docs through Context7, and check `node_modules/next/dist/docs/` for `proxy`. Load `vercel-react-best-practices`.

## Docs referenced

- `architecture.md`: Server Components by default, Client Components only for forms and the menu; `lib/db`, `lib/auth`, `lib/types` folders; kebab-case files, PascalCase components, verb-first actions.
- `database.md`: connection helper in `lib/db`, models in `lib/db/models`, strict + timestamps + indexes, user-scoped queries.
- `auth.md`: NextAuth, proxy protects `(dashboard)`, identity checked in every action.
- `routing.md`: `(auth)` and `(dashboard)` groups; the NextAuth route is the one allowed Route Handler.
- `errors-and-validation.md`: Zod at the action boundary, validation errors returned inline, unexpected errors thrown and generic to the client.
- `data-mutations.md`: action order is session, validate, scoped write, refresh, typed result.
- `security.md`: secrets in env vars, `.env.example` checked in, rate limit sign-in.
- `coding-standards.md`: strict TS, no `any`, async/await, import order, named exports except route files.
- `ui.md`, `design-system.md`: Button, Input, and dropdown styling.

## Out of scope (flag, don't build)

Email verification, password reset, OAuth providers, handle selection, real dashboard content.

## Verification

1. `npm run lint` and `npm run build` pass.
2. Run the QA scenarios below in `npm run dev` against a local MongoDB.
3. Check in the database: password stored only as a bcrypt hash, unique index on `email`, no extra fields saved.
4. Confirm the env hook still blocks edits to `.env.local`. `AUTH_SECRET` must be added by the user (generate with `npx auth secret`).

## QA Scenarios

- New visitor submits name, a valid email, and an 8+ character password on `/sign-up`: account is created, they land on `/dashboard`, and the header shows their avatar with a dropdown (name, email, Dashboard, Sign out).
- Signed-out visitor opens `/dashboard`: redirected to `/sign-in`, and after signing in returns to `/dashboard`.
- User signs up with an email that already exists: inline error on the email field and no second account is created.
- User submits a short password or invalid email: inline field errors show and nothing is saved.
- User signs in with a wrong password, or an unknown email: the same generic "Invalid email or password" message appears in both cases.
- User makes a sixth failed sign-in within 15 minutes: they are blocked with a "try again later" message, even with the correct password.
