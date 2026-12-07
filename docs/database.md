# Linkbase database

MongoDB accessed through Mongoose. Mongoose handles the schema, validation, and connection pooling.

## Layout

```
lib/db/
  connect.ts        Connection helper (cached, single connection)
  models/           Mongoose models, one file per model
```

- The connection helper lives in `lib/db/`.
- Models live in `lib/db/models/`. Files are kebab-case, for example `link.ts`.

## Connection

- Use a **single cached connection**, reused across Server Actions in both development and production.
- Cache the connection (and its in-flight promise) on `globalThis`. In development, hot reloads re-evaluate modules, and a module-level variable would open a new connection on every reload.
- Call the connect helper at the start of every Server Action or data function before touching a model. It returns the cached connection if one exists.
- Connection pooling is handled by Mongoose. Don't create extra connections or clients.
- The connection string comes from an environment variable (for example `MONGODB_URI`). Never hard-code it or commit it.

## Schemas

Every schema must:

- Use **strict mode**, so fields not in the schema are dropped. Don't turn it off.
- Enable **timestamps** (`createdAt`, `updatedAt`).
- Define **validation** in the schema (required, min/max length, enums, match) rather than in callers.
- Have **indexes on `userId` and `handle`**.

```ts
const schema = new Schema(
  {
    userId: { type: String, required: true, index: true },
    handle: { type: String, required: true, index: true },
  },
  { strict: true, timestamps: true },
);
```

`handle` on the User model is globally unique (sparse, so users without a handle yet don't collide). Decide per model before adding `unique: true` elsewhere.

When exporting a model, reuse an existing one to avoid an `OverwriteModelError` on hot reload: `models.Link || model('Link', schema)`.

## Access control

**Every query is scoped to the signed-in user's id**, so a user can only ever touch their own data.

- Get the user id from the auth helpers in `lib/auth/`. Never take it from client input, form fields, or URL params.
- Include `userId` in the filter of every read, update, and delete, for example `Link.find({ userId })` and `Link.findOneAndUpdate({ _id, userId }, update)`.
- Never query by `_id` alone. A bare `findById` can return another user's document.
- Set `userId` on create from the session, not from the payload.
- If no user is signed in, stop before querying.

Public pages that must read data by `handle` without a session are an exception. There is exactly **one** such read path: `getPublicProfile(handle)` in `lib/db/profile.ts`. It selects only `handle` from User and `title`/`url` from Link, and maps through `toPublicLinks` (`lib/profile/public-profile.ts`), which also drops any non-http(s) URL. Don't loosen the scoped queries above, and add new public fields there deliberately.

## Models

### User (`lib/db/models/user.ts`)

| Field | Rules |
|---|---|
| `name` | required, trimmed, max 80 |
| `email` | required, lowercase, trimmed, **unique index** |
| `passwordHash` | required, `select: false` (use `.select('+passwordHash')` to read it) |
| `handle` | optional, lowercase, **sparse unique index**. Set once by `claimHandle` after signup. Rules in `lib/validation/handle.ts`: 3 to 30 characters, `a-z 0-9 _`, starts with a letter or number, and not on the reserved list. |

A user's `_id` is the `userId` that scopes every other model. `handle` is globally unique and **set once**: `claimHandle` only writes when the user has none. Changing it later is out of scope.

### Link (`lib/db/models/link.ts`)

| Field | Rules |
|---|---|
| `userId` | required ObjectId, set from the session on create |
| `title` | required, trimmed, 1 to 100 characters |
| `url` | required, trimmed, max 2048, must start with `http://` or `https://` |

- Validation lives in `lib/validation/link.ts` (`linkInputSchema`), shared by `createLink` and `updateLink` in `lib/actions/links.ts`.
- One compound index, `{ userId: 1, createdAt: -1 }`, serves the dashboard list (newest first) and every `{ _id, userId }` update and delete.
- **No `handle` on Link**, an exception to the "index `handle` on every schema" rule above. The public profile looks up the user by handle, then the links by `userId`, so a future handle change doesn't have to rewrite every link.
- Reads for the dashboard go through `getLinksForUser` in `lib/db/links.ts`, which returns plain `LinkDto` objects.

### RateLimit (`lib/db/models/rate-limit.ts`)

Counter per key with a TTL index on `expiresAt`. Used by `lib/rate-limit.ts`. See `security.md`.

## Related docs

- `architecture.md`: where `lib/db` and `lib/auth` sit in the codebase and the naming conventions.
