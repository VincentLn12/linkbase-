# Testing

Two kinds of tests: unit tests for pure logic, and end-to-end QA driven through Playwright MCP.

> Status: Vitest is installed (`vitest.config.ts`, `npm test`). `run-qa-suite` is not written yet.
>
> Vitest is pinned to v4 because v5 needs Node 22.12 or newer and this repo runs on 22.11. Move to v5 after upgrading Node.

## Unit tests (Vitest)

- Vitest covers **pure functions and Zod schemas** only. Examples: `lib/validation/handle.ts`, `lib/validation/auth.ts`, `lib/auth/redirect.ts`.
- A test file lives **next to the file it tests**, named `*.test.ts` (`handle.ts` → `handle.test.ts`). There is no separate `__tests__` or `tests/` folder.
- Don't unit test code that needs the database, the session, or Next.js request APIs. That code is covered by QA (below).
- Don't mock Server Actions, Mongoose, or NextAuth to force a unit test. If a function can't be tested without mocks, it belongs in QA.

## End-to-end QA (Playwright MCP)

- QA is driven by the **`run-qa-suite` skill** through Playwright MCP. Claude opens the real app in a browser and walks through the QA Scenarios from the feature's plan in `./plans/<branch>.md`.
- **No `/e2e` folder, no `playwright.config.ts`, no committed `.spec.ts` files.** The plan's QA Scenarios are the source of truth, not generated test code.
- **Server Actions are tested through this QA, not mocked.** A scenario submits the real form and checks what the user sees, and what is stored.

## Test database

- QA runs against a **separate test database**, set with `MONGODB_URI_TEST` in `.env.test`.
- **Never run QA against the dev or prod database.** `run-qa-suite` must stop if `MONGODB_URI_TEST` is missing, or if it points to the same database as `MONGODB_URI`.
- `.env.test` holds secrets, so it is gitignored like `.env.local`. Add a placeholder `MONGODB_URI_TEST` to `.env.example` as the template.
- The PreToolUse hook protects `.env` and `.env.local` only. Don't edit `.env.test` without being asked.

## Rules for every test

- **Every test is independent.** No shared state and no order dependencies. Any test or scenario can run alone, or in any order.
- A QA scenario creates its own data (for example a fresh email and handle per run) and does not rely on another scenario's data.
- Unit tests don't touch the network, the filesystem, or the clock unless the test sets that up itself.

## When to write which

- New or changed Zod schema or pure helper: add a Vitest test beside it.
- New feature or changed user flow: QA Scenarios in the plan, run with `run-qa-suite`.
- Both are triggered by the user (`write-tests`, `run-qa-suite`). `create-feature` does not write tests or run QA.
