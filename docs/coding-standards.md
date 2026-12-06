# Linkbase coding standards

Rules for writing code in this repo. See `architecture.md` for file layout and naming.

## Language and tooling

- Write everything in **TypeScript with `strict` mode on**. Don't loosen `tsconfig.json`.
- Format with **Prettier**. Don't hand-format or debate style.
- Lint with **ESLint** using the Next.js config (`eslint-config-next`, flat config in `eslint.config.mjs`). Run `npm run lint` before committing.
- Fix lint errors. Don't disable a rule without a comment saying why.

## Imports

Order imports in three groups, in this order:

1. External packages
2. Internal aliases (`@/lib`, `@/components`)
3. Relative imports

```ts
import { z } from 'zod';

import { getSession } from '@/lib/auth/session';
import { Button } from '@/components/ui/button';

import { formatHandle } from './format-handle';
```

## Components

- Components are **function declarations** with **typed props**.
- **No default exports**, except for Next.js route files (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, and similar) where the framework requires them. Use named exports everywhere else.

```tsx
type LinkCardProps = {
  title: string;
  url: string;
};

export function LinkCard({ title, url }: LinkCardProps) {
  return <a href={url}>{title}</a>;
}
```

## Async code

- Use **`async`/`await`**. Never use `.then` chains.
- Always `await` or return a promise. Don't leave floating promises.

## Errors

- Throw **real `Error` objects** (or subclasses), never strings.
- Include a clear message that says what went wrong.

```ts
throw new Error('Link not found');
```

## Types

- **No `any`.** Use a specific type, a generic, or `unknown` and narrow it.
- **No `@ts-ignore`** unless it has a comment explaining why. Prefer `@ts-expect-error` with the reason, so it fails when the underlying error goes away.

```ts
// @ts-expect-error: the library types omit `foo`, fixed upstream in v2
client.foo();
```

## TBD

- Prettier options (quotes, semicolons, line width). The examples above use single quotes, but no Prettier config exists yet, so confirm before relying on it.
- Test conventions. No test runner is configured.

## Related docs

- `architecture.md`: directory layout and naming conventions.
- `ui.md`: component specs and patterns.
