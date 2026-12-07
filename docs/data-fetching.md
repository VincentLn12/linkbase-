# Linkbase data fetching

How data is read and cached. Writes go through Server Actions (see `errors-and-validation.md`).

> This project uses Cache Components (`cacheComponents` in `next.config.ts`). Caching follows the `"use cache"` and Suspense model, not older patterns like `fetch` cache options or `unstable_cache`. Check `node_modules/next/dist/docs/app/api-reference/directives/use-cache.md` before writing cached code.

## Reads

- Reads happen in **Server Components**, by calling the database directly through `lib/db/`.
- **No `fetch` to internal API routes** for the app's own data. `app/api` is for webhooks and callbacks only (see `routing.md`).
- **Client Components never query the database.** They receive data as props from a Server Component.
- Wrap slow, uncached reads in `<Suspense>` with a fallback, or use the route's `loading.tsx`.

## Query scoping

| Data | Scoped by |
|---|---|
| Private user data (dashboard) | Signed-in user's id, from the session on the server |
| Public profile (`/user/[handle]`) | The `handle` |

- Private queries always include `userId`. See `database.md` and `auth.md`.
- Public profile queries select only the fields meant to be public. They must not return private fields.

## Caching

Use the caching APIs recommended for the installed Next.js version, where appropriate:

- `"use cache"` marks a function or component as cached.
- `cacheTag` assigns tags to cached data.
- `cacheLife` sets how long cached data lives.
- `updateTag` invalidates a tag from a Server Action when the user must see their own change immediately (read-your-own-writes).
- `revalidateTag(tag, 'max')` invalidates a tag with stale-while-revalidate, where a slightly stale result is acceptable. It also works in Route Handlers, such as webhooks.

Don't use `unstable_cache`. It is replaced by `"use cache"`.

### Private data is uncached by default

- Don't cache private user data unless there is a clear reason.
- Cached scopes can't read `cookies()`, `headers()`, or the session. Read them outside the cached scope and pass values as arguments. Don't pass a user id into a shared cache entry casually, since a cache key mistake can leak data between users.
- `"use cache: private"` exists for cases that must read request data inside a cached scope. Use it only if needed.

### Public profile caching

Implemented in `lib/db/profile.ts` (`getPublicProfile`), tagged `profile:<handle>`. `createLink`, `updateLink`, `deleteLink` and `claimHandle` call `updateTag` on it, so edits and a newly claimed handle (even one that was a cached 404) show up immediately.

The public profile is the main candidate for caching, since it is the same for every visitor.

```ts
async function getProfile(handle: string) {
  'use cache';
  cacheTag(`profile:${handle}`);
  // query by handle, return public fields only
}
```

### Invalidation after mutations

Every Server Action that changes cached data invalidates its tag after the write succeeds.

```ts
await Link.create({ userId, ...data });
updateTag(`profile:${handle}`);
```

- Use `updateTag` in Server Actions, so the editor sees changes right away.
- Use `revalidateTag` where `updateTag` isn't allowed (Route Handlers) or a stale window is fine.
- Tags are case-sensitive and at most 256 characters.

## TBD

- Tag naming scheme beyond `profile:<handle>`.
- `cacheLife` profile for public profiles.
- Whether the dashboard uses any cached reads at all.
- Cache handler for multi-instance hosting. The default is in memory.

## Related docs

- `architecture.md`: Server vs Client Components.
- `database.md`: user-scoped queries and the connection helper.
- `auth.md`: where the signed-in user id comes from.
- `routing.md`: public and protected routes, and `loading.tsx`.
