---
name: run-qa-suite
description: Use when the user asks to run QA, run the QA suite, or test the app, for example "run QA", "test the feature in the browser", or "check the scenarios". Loads the QA Scenarios from the branch's plan and drives the app at localhost:3000 with Playwright MCP, against the test database only. Fixes failures in code and re-runs, up to 3 attempts per failure.
---

# Run the QA suite

Run this when the user asks to run QA or test the app. Read `docs/testing.md` first. It defines how QA works in this repo.

## Steps

1. **Load the scenarios.** Get the branch with `git branch --show-current` and read `./plans/<current-branch>.md`. Take the **QA Scenarios** section. If the file or section is missing, stop and tell the user. If you are on `main`, ask which plan to use.
2. **Check the test database.** QA never touches the dev or prod database.
   - `.env.test` must exist and define `MONGODB_URI_TEST`. If it doesn't, stop and ask the user to add it. Don't create or edit `.env.test` yourself.
   - `MONGODB_URI_TEST` must **not** be the same as `MONGODB_URI` (compare the database names, not just the full strings). If they match, stop.
   - Never print a connection string. Refer to the database by name only.
3. **Point the app at the test database.** Next.js does not load `.env.test` in `next dev`, and variables set in the shell win over `.env` files. Start the dev server with the override, in the background:
   ```
   set -a; . ./.env.test; set +a; MONGODB_URI="$MONGODB_URI_TEST" npm run dev
   ```
   - If something is already listening on port 3000, it may be a dev server on the dev database. Don't reuse it. Ask the user to stop it, or stop it only if you started it.
   - Wait until `http://localhost:3000` responds before starting.
4. **Reset the test database between scenario runs.** Before each scenario, and again before each re-run, drop all data in the test database so no scenario depends on another.
   - Write a small script in the scratchpad directory (not in the repo) that connects with `MONGODB_URI_TEST` and deletes every document in every collection. Refuse to run if the database name matches the one in `MONGODB_URI`.
   - Each scenario also creates its own data (a fresh email and handle), as `docs/testing.md` requires.
5. **Drive the scenarios with Playwright MCP.** Open the app at `http://localhost:3000` and perform each scenario as the user would, using real forms and real clicks. Check what is shown on screen, the URL, and (where the scenario says so) what is stored in the test database. Cover every scenario in the plan: happy path, auth boundary, validation, and edge cases. Don't mock Server Actions or sessions.
6. **If a scenario fails, diagnose and fix in code, then re-run.**
   - Find the cause first: console and network output, the dev server log, the code. Don't guess.
   - Fix the code, following `/docs` and the approved plan. Pull live library docs through Context7 for any library API you touch. Don't change a scenario to make it pass.
   - Reset the database and re-run the failing scenario. When it passes, run the full suite once more to catch regressions.
   - **Cap at 3 attempts on the same failure.** After the third, stop and report what is blocking: the scenario, what you saw, what you tried, and your best guess at the cause.
7. **Clean up.** Stop the dev server you started. Leave the test database empty.

## Scope

- Fixes go in code only. Don't write unit tests (that is `write-tests`).
- Don't commit.
- Don't touch `.env`, `.env.local`, or `.env.test`.
- Don't go beyond the plan. If a fix needs a decision that is **TBD** in the docs, stop and ask.

## Finish

On all green, **stop**. Report a short summary: which scenarios ran and passed (one line each), any code you changed to fix a failure, and the test database used (by name). On a blocked run, report what is blocking instead, and hand back to the user.
