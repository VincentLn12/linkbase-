---
name: plan-feature
description: Use at the start of any new feature, whenever the user starts planning, scoping, designing, or says they want to build, add, or implement something new. Enters Plan Mode and produces a short technical plan with files to create or change and QA scenarios, before any code is written.
---

# Plan a feature

Run this at the start of every new feature, before writing any code.

## Steps

1. **Enter Plan Mode** with `EnterPlanMode`. Don't create or edit project files until the plan is approved.
2. **Read the relevant docs** in `/docs`, and list the ones you used in the plan:
   - `docs/architecture.md` (always)
   - `docs/database.md` (if the feature touches data)
   - The matching feature-area docs, for example `routing.md`, `auth.md`, `data-fetching.md`, `data-mutations.md`, `errors-and-validation.md`, `security.md`, `ui.md`.
3. **Write a short technical plan** with these sections:
   - **Goal**: one or two sentences.
   - **Files**: each file to be **created** or **changed**, with one line on what happens in it.
   - **Docs referenced**: the `/docs` files above, and the convention from each that the plan follows.
   - **QA Scenarios**: see below.
4. **Wait for explicit approval.** Present the plan with `ExitPlanMode`. Write no code until the user approves. If they ask for changes, revise and ask again.
5. **After approval, save the plan** before handing off:
   - Get the branch with `git branch --show-current`.
   - Write the plan to `./plans/<current-branch>.md`. Branch names contain slashes (for example `feat/add-links`), so create the folders first with `mkdir -p`, giving `./plans/feat/add-links.md`.
   - Then start the work.

Keep the plan short. Follow the conventions in `/docs` and flag anything that conflicts with them or is **TBD** there, instead of guessing.

## QA Scenarios

End the plan with a **QA Scenarios** section of 3 to 6 concrete scenarios. One line each: what the user does, and what should happen. Cover:

- **Happy path**
- **Auth boundary**: signed-out access, or another user's data
- **Validation**: invalid input
- **Edge cases**

Example:

- Signed-in user submits a valid link title and URL: the link appears on their dashboard and public profile.
- Signed-out visitor opens `/add-links`: they are redirected to sign-in.
- User submits an empty title: an inline field error shows and nothing is saved.
- User submits a `javascript:` URL: it is rejected with an inline error.
