# Linkbase routing

Route map and routing rules for the App Router. See `auth.md` for how access is enforced.

## Route map

```
app/
  page.tsx                  /                  Landing page (public)
  user/[handle]/page.tsx    /user/[handle]     Public profile (public)
  (auth)/                   Auth routes (public)
    sign-in/page.tsx        /sign-in
    sign-up/page.tsx        /sign-up
    choose-handle/page.tsx  /choose-handle (needs a session)
  (dashboard)/              Authenticated routes (protected)
    dashboard/page.tsx      /dashboard
  api/                      Route Handlers (webhooks and callbacks only)
```

Route groups in parentheses don't appear in the URL. `(dashboard)` and `(auth)` only organize files and let routes share a layout.

| Route | Access |
|---|---|
| `/` | Public |
| `/user/[handle]` | Public, open to everyone. Unknown or invalid handles return a real **404** (`app/user/[handle]/not-found.tsx`). See below. |
| `(auth)/*` | Public, so signed-out users can sign in |
| `(dashboard)/*` (dashboard) | Authenticated |

## Public profile (`/user/[handle]`)

- `ensureStatic = 'navigation'` plus a placeholder `generateStaticParams` make the first request for an unlisted handle wait for the full render. Without it, Cache Components streams an App Shell with a `200` before `notFound()` can run.
- The handle is checked with `handleSchema` first; invalid values 404 without a query.
- Mixed case (`/user/Maya`) redirects to lowercase in `next dev`, but the production static output serves the page directly. A canonical link to the lowercase URL covers that case.
- Links open in a new tab with `rel="noopener noreferrer nofollow ugc"`.

## Protected routes

- Everything under `(dashboard)` is protected by default.
- The proxy redirects unauthenticated users to sign-in.
- In this version of Next.js the `middleware` file convention is deprecated and renamed to `proxy`, so the enforcement lives in `proxy.ts`. See `auth.md`.
- Don't rely on the redirect alone. Server Actions and database queries check identity too.

## Auth routes

`/choose-handle` lives in `(auth)` for its layout but is **not public**: it requires a session and is only for users who have no handle yet. The landing page's claim form is a plain GET form to `/sign-up?handle=...`. The handle only pre-fills `/choose-handle` and reserves nothing.

- Auth routes sit under the `(auth)` route group.
- Exact paths (`/sign-in`, sign-up, and so on) are **TBD**. They depend on the providers chosen in `auth.md`.

## Route files

Each route owns its own `layout.tsx`, `loading.tsx`, and `error.tsx` where needed. Add them per route when the route needs them. Don't create empty ones, and don't share one across unrelated routes.

- `layout.tsx`: shared UI for the route and its children.
- `loading.tsx`: loading state while the route streams.
- `error.tsx`: error boundary. It must be a Client Component.

Route files (`page`, `layout`, `loading`, `error`) are the only files that use default exports. See `coding-standards.md`.

## Route Handlers and Server Actions

- Route Handlers in `app/api` are **reserved for webhooks and third-party callbacks only**, for example auth provider callbacks.
- **Everything else goes through Server Actions.** Don't add API routes for the app's own reads and writes.
- Server Actions are verb-first (`createLink`) and check the session. See `architecture.md` and `auth.md`.

## TBD

- Whether the dashboard gets nested routes. Adding, editing, and deleting links all happen on `/dashboard` (a dialog and inline row editing), so there is no `/add-links` route.

## Related docs

- `auth.md`: how protected routes are enforced.
- `architecture.md`: directory layout and naming.
- `coding-standards.md`: export rules for route files.
