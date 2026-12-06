# Linkbase data mutations

How writes are done. Reads and caching are in `data-fetching.md`.

## Rule

**All writes go through Server Actions, never API routes.** `app/api` is for webhooks and third-party callbacks only (see `routing.md`).

## Action steps

Every Server Action does these steps, in this order:

1. **Check the session.** Get the signed-in user from the server. Stop if there is none.
2. **Validate input** with the matching Zod schema from `lib/validation/`.
3. **Scope the query to the signed-in user's id.** Take the id from the session, never from the input.
4. **Perform the write.**
5. **Refresh affected views** with `revalidatePath` or `revalidateTag`.
6. **Return a typed result.**

```ts
'use server';

export async function createLink(input: unknown): Promise<ActionResult<Link>> {
  const session = await getSession();
  if (!session) throw new Error('Unauthorized');

  const parsed = createLinkSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, fieldErrors: z.flattenError(parsed.error).fieldErrors };
  }

  await connect();
  const link = await Link.create({ ...parsed.data, userId: session.user.id });

  revalidateTag(`profile:${handle}`, 'max');
  return { ok: true, data: toLinkDto(link) };
}
```

### Order matters

- The session check comes first, so unauthenticated callers never reach validation or the database.
- Validation comes before any database call.
- Invalidate only after the write succeeds.

## Results

Actions return a typed result with **either data or a validation error**. They **don't throw for expected failures**.

```ts
type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; fieldErrors: Record<string, string[]> };
```

- Expected failures (invalid input) are returned so the form can render them inline.
- Unexpected errors (database down, bugs) are thrown and caught by the nearest `error.tsx`. See `errors-and-validation.md`.
- Return plain data the client can use, not raw Mongoose documents. Never return error messages or stack traces.
- Define the result type once in `lib/types/action-result.ts`. A failure can carry `fieldErrors`, a `formError` for problems that belong to no field, and `values` (submitted non-secret values, never passwords) so the form can refill itself.

## Refreshing views

- `revalidatePath(path)` refreshes a route.
- `revalidateTag(tag, 'max')` refreshes cached data by tag. In this version of Next.js the second argument is required, and the one-argument form is deprecated.
- `updateTag(tag)` is the Server Action option when the user must see their own change immediately. It expires the tag with no stale window. Prefer it over `revalidateTag` for edits in the dashboard.
- Pick the tags and paths that cover every view showing the changed data, including the public profile at `/user/[handle]`.

## Conventions

- Forms use `useActionState` with the action, which receives `(previousState, formData)`.
- Action files live in `lib/actions/`, one file per feature area (for example `lib/actions/auth.ts`).
- Action names are verb-first: `createLink`, `updateLink`, `deleteLink`. See `architecture.md`.
- Put actions in files marked `'use server'`. Don't add the directive inside Client Components.
- Don't trust client-sent ids for ownership. Update and delete with `{ _id, userId }` in the filter. See `database.md`.

## TBD

- Results for expected failures other than validation and rate limits, such as a handle already taken.

## Related docs

- `auth.md`: the session check.
- `errors-and-validation.md`: Zod schemas, result types, and thrown errors.
- `database.md`: user-scoped queries.
- `data-fetching.md`: caching, tags, and invalidation.
