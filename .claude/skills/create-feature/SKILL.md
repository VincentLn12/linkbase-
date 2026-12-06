---
name: create-feature
description: Use when the user starts building or implementing a feature whose plan has been approved, for example "build it", "implement the plan", or "start on the feature". Writes the code following the approved plan and the /docs conventions. Code only: no tests, no QA, no commits.
---

# Create a feature

Run this after a plan is approved (see `plan-feature`). If there is no approved plan, stop and suggest running `plan-feature` first.

## Steps

1. **Read the approved plan**, saved at `./plans/<current-branch>.md`. Get the branch with `git branch --show-current`.
2. **Read the relevant docs in `/docs` first.** Start with the ones the plan lists, usually `architecture.md` and `coding-standards.md`, plus the matching feature areas (`database.md`, `routing.md`, `auth.md`, `data-fetching.md`, `data-mutations.md`, `errors-and-validation.md`, `security.md`, `ui.md`, `design-system.md`).
3. **Pull live library docs through Context7** before writing code that uses a library (Next.js, Mongoose, NextAuth, Zod, and others). Don't rely on training data for API signatures, config, or version-specific behavior. If Context7 has no entry for a library, say so before proceeding. For Next.js, also check `node_modules/next/dist/docs/`, as `AGENTS.md` requires.
4. **Load the `vercel-react-best-practices` skill** before writing React or Next.js code. If a rule conflicts with `/docs` or the approved plan, follow `/docs` and the plan.
5. **Build the feature** following the plan's file list and the doc conventions. If the plan and a doc conflict, or something needed is **TBD** in the docs, stop and ask instead of guessing.

## Scope

Write **code only**.

- **Don't write tests.** The user triggers `write-tests` when ready.
- **Don't run QA.** The user triggers `run-qa-suite` when ready.
- **Don't commit.**

Running `npm run lint` and `npm run build` to check your own code is fine. Don't go beyond the plan.

## Finish

When the build is done, **stop**. Report what was built in **2 to 3 lines** and hand back to the user. Don't continue into tests, QA, or commits.
