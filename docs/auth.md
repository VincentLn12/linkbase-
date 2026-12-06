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

## TBD

- Sign-in providers (OAuth, email, credentials).
- Session strategy (JWT or database sessions).
- NextAuth version and adapter for MongoDB.
- Whether the public profile read path needs a separate query function, since it is not scoped to a signed-in user.

## Related docs

- `architecture.md`: where `lib/auth` sits and naming conventions (verb-first Server Actions).
- `database.md`: user-scoped queries and schema rules.
