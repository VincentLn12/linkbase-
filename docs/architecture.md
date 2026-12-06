# Linkbase architecture

How the codebase is organized and the conventions to follow when adding code.

## Routing and rendering

- The app uses the Next.js **App Router**. Routes live in `app/`.
- **Server Components are the default.** Fetch data and render on the server wherever possible.
- Add `'use client'` only where interactivity is needed (state, effects, event handlers, browser APIs). Keep Client Components small and push them to the leaves of the tree so the rest stays on the server.

## Directory layout

```
app/                    Routes, layouts, and route-level files
components/
  ui/                   UI primitives (Button, Input, Switch, ...)
  [feature]/            Feature components, one folder per feature
lib/
  db/                   Database client
  auth/                 Auth helpers
  types/                Shared types
docs/                   Project documentation
```

### Shared code in `/lib`

Shared code lives in `/lib`. The database client, auth helpers, and types each get their own folder:

| Folder | Holds |
|---|---|
| `lib/db/` | Database client and data-access code |
| `lib/auth/` | Auth helpers |
| `lib/types/` | Shared TypeScript types |

### Components

- **UI primitives** live in `components/ui/`. They are generic, styled building blocks with no feature or business logic.
- **Feature components** live in `components/[feature]/`, for example `components/profile/`. They compose primitives and carry feature-specific logic.

## Naming conventions

| Thing | Convention | Example |
|---|---|---|
| Files and folders | kebab-case | `link-card.tsx`, `claim-form.tsx` |
| Components | PascalCase | `LinkCard`, `ClaimForm` |
| Server Actions | verb-first | `createLink`, `updateProfile`, `deleteLink` |

## Related docs

- `design-system.md`: tokens and styling foundations.
- `ui.md`: component specs and patterns.
