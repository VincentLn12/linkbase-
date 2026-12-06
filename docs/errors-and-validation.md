# Linkbase errors and validation

How input is validated and how errors are handled. See `coding-standards.md` for the general error rules.

## Validation

- Validate **all input with Zod** at the Server Action boundary, **before touching the database**.
- Shared schemas live in `lib/validation/`. Reuse them across actions and forms. Don't redefine the same schema in two places.
- Validate on the server even if the form also validates on the client. A Server Action is a public endpoint.
- Parse with `safeParse` so a failure becomes a result object instead of an exception.
- Validation happens after the session check and before any query. See `auth.md` and `database.md`.

```ts
// lib/validation/link.ts
import { z } from 'zod';

export const createLinkSchema = z.object({
  title: z.string().min(1).max(80),
  url: z.url(),
});
```

## Validation errors

Validation errors are **returned, never thrown**. A Server Action returns a typed result object that the form renders inline next to the fields.

```ts
type ActionResult =
  | { ok: true }
  | { ok: false; fieldErrors: Record<string, string[]> };
```

- The `fieldErrors` keys match the form field names, so each message renders next to its field.
- Messages are written for users. They don't include internals.
- Define the result type once, in `lib/types/`, and reuse it. The exact shape above is a starting point and is **TBD** until the first action is built.

## Unexpected errors

Anything that isn't a validation failure (database down, bug, failed assumption) is **thrown** as a real `Error`.

- The **nearest `error.tsx`** catches it. Add one per route where a custom fallback is needed. See `routing.md`.
- **Log with enough context to debug**: the action or route name, the user id, and the relevant ids or inputs. Never log secrets, tokens, or passwords.
- Log on the server. Don't rely on the client to report errors.

## What the client sees

- **Never expose raw error messages or stack traces to the client.**
- Show a generic message and, optionally, an opaque error id (Next.js provides `error.digest`) that can be matched to server logs.
- Don't put `error.message` from caught errors into returned results.

## TBD

- Logging tool and format (plain console or a logging service).
- Error reporting or monitoring service.
- Shape of the typed result for non-validation expected failures (for example, a handle already taken).

## Related docs

- `coding-standards.md`: throw real `Error` objects, no `any`.
- `auth.md`: identity checks that run before validation.
- `database.md`: user-scoped queries and schema validation.
- `routing.md`: where `error.tsx` files live.
