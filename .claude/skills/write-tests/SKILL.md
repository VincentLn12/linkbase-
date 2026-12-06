---
name: write-tests
description: Use when the user asks to write, add, or create tests for a feature, for example "write tests for this", "add tests for the handle feature", or "test this schema". Writes Vitest unit tests following docs/testing.md. Tests only: does not run them, no QA, no commits.
---

# Write tests

Run this when the user asks for tests for a feature.

## Steps

1. **Read `docs/testing.md` first.** It defines what gets unit tested, where the files go, and the rules every test follows.
2. **Find what to test.** Use the feature's plan at `./plans/<current-branch>.md` (get the branch with `git branch --show-current`) and the changed files. If the user names the feature or files, use those.
3. **Pick only what testing.md allows for unit tests:** pure functions and Zod schemas (for example `lib/validation/*`, `lib/auth/redirect.ts`).
   - Skip anything that needs the database, the session, or Next.js request APIs. That is covered by QA through `run-qa-suite`. Say which parts you skipped and why.
   - Don't mock Server Actions, Mongoose, or NextAuth.
4. **Pull live Vitest and Zod docs through Context7** before writing the tests. Don't rely on training data for API signatures. If Context7 has no entry, say so before proceeding.
5. **Write the tests** in the style testing.md defines:
   - A `*.test.ts` file **next to the file it tests**.
   - Follow `docs/coding-standards.md` (strict TypeScript, no `any`, import order, `@/` aliases).
   - Every test is independent: no shared state and no order dependencies.
   - Cover valid input, invalid input, and the edge cases, such as boundaries, trimming, case, and reserved values.

## If Vitest is not installed

Check `package.json`. If Vitest is missing, don't install it or add config. Tell the user and ask, since setup is outside this skill.

## Scope

Write **tests only**.

- **Don't run the tests.** Not even `npx vitest`. The user runs them.
- **Don't run QA.** The user triggers `run-qa-suite` when ready.
- **Don't commit.**
- Don't change the code under test. If a function can't be tested without mocks, report it instead of rewriting it.

## Finish

When the tests are written, **stop**. Report what was added in **2 to 3 lines** (files, and what each covers, plus anything skipped) and hand back to the user.
