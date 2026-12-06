# Linkbase auth

NextAuth handles sign-in, sessions, and security, following industry best practices. Don't hand-roll session, token, or password handling.

## Layout

```
lib/auth/           Auth helpers (NextAuth config, session helpers)
proxy.ts            Route protection at the edge of the request (repo root)
app/(dashboard)/    Protected routes
app/user/[handle]/  Public profile
```

> In this version of Next.js the `middleware` file convention is deprecated and renamed to `proxy`. Put route protection in `proxy.ts`, not `middleware.ts`. See `node_modules/next/dist/docs/app/api-reference/file-conventions/proxy.md`.

## Route access

| Route | Access |
|---|---|
| `/app/(dashboard)/*` | Protected by default. Requires an authenticated session. |
| `/user/[handle]` | Public. Open to everyone, no session needed. |
| Sign-in pages | Public. Must stay reachable when signed out. |

- Protection is **opt-out, not opt-in**: any new route under `(dashboard)` is protected automatically. Don't add per-page checks as the only guard.
- `proxy.ts` enforces access. Its matcher covers the dashboard routes. Unauthenticated requests are redirected to sign-in.
- The proxy is a first line of defense, not the only one. Don't rely on it alone for data access (see below).

## Identity enforcement

Users can only read and write their own links. Identity is enforced in three layers:

1. **Proxy:** blocks unauthenticated access to `(dashboard)` routes.
2. **Server Actions:** every Server Action gets the user from the session on the server and stops if there is none. Never trust a user id from client input, form fields, or URL params.
3. **Database:** every query includes an ownership check on `userId`, so a user can only touch their own documents. See `database.md`.

Each layer must hold on its own. A Server Action is a public HTTP endpoint, so it must check the session even if the page that calls it is already protected.

## Best practices

- Read the session with a shared helper in `lib/auth/` so every action checks identity the same way.
- Keep secrets (`AUTH_SECRET`, provider keys) in environment variables. Never commit them.
- Use secure, HTTP-only session cookies. Keep NextAuth's defaults unless there is a reason to change them.
- Don't expose session internals or other users' ids to the client beyond what the UI needs.
- The public profile reads only the data meant to be public. It must not return private fields.

## Implementation

- **NextAuth v5 (Auth.js) beta**, pinned exact (`next-auth@5.0.0-beta.32`). npm `latest` is still v4, but the `auth()` and proxy model here is v5.
- **Credentials provider** (email and password), **JWT sessions**, no adapter. Signup asks for name, email, and password only. The handle is chosen in a separate step, right after signup (see below).
- **Split config:** `lib/auth/auth.config.ts` is edge-safe (no database or bcrypt) and is what `proxy.ts` uses. `lib/auth/auth.ts` adds the Credentials provider and the callbacks.
- **Protected by default:** the `authorized` callback in `auth.config.ts` lists the public paths (`/`, `/user/*`, the auth pages). Everything else requires a session. Signed-in users visiting `/sign-in` or `/sign-up` are redirected to `/dashboard`.
- **Passwords:** hashed with bcrypt (cost 12). Passwords are capped at 72 bytes, the bcrypt limit. Unknown emails still run a hash compare so timing doesn't reveal which emails exist.
- **Sign-in errors** are always the same generic message. The sign-in rate limit lives in `authorize`, because `/api/auth` can be called directly and would skip anything in the action.
- **Handle gate:** every signed-in user needs a handle. The JWT and session carry `handle`. The `authorized` callback sends a signed-in user with no handle to `/choose-handle` from any protected path, and sends one with a handle away from `/choose-handle`, `/sign-in`, and `/sign-up` to `/dashboard`.
- **Session callback lives in `auth.config.ts`**, not `auth.ts`, because the proxy only sees what the edge-safe config puts in the session.
- **Refreshing the handle claim:** after `claimHandle` saves, it calls `unstable_update` to reissue the cookie. The `jwt` callback ignores the update payload (the client can post to the session endpoint) and re-reads `handle` from the database.
- **Session helpers:** `getCurrentUser()` and `requireUserId()` in `lib/auth/session.ts`. Every Server Action gets identity from these.
- **Redirects:** `callbackUrl` is accepted only if it is same-origin (`lib/auth/redirect.ts`).
- The one Route Handler for auth is `app/api/auth/[...nextauth]/route.ts`, which NextAuth requires.

## TBD

- Email verification and password reset.
- OAuth providers.
- Whether the public profile read path needs a separate query function, since it is not scoped to a signed-in user.

## Related docs

- `architecture.md`: where `lib/auth` sits and naming conventions (verb-first Server Actions).
- `database.md`: user-scoped queries and schema rules.
