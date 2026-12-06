# Linkbase git conventions

How commits, branches, and pull requests work in this repo.

## Commits

Commits follow **Conventional Commits**: `type: subject`.

| Type | Use for |
|---|---|
| `feat` | A new feature |
| `fix` | A bug fix |
| `docs` | Documentation only |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `test` | Adding or changing tests |
| `chore` | Tooling, config, dependencies, and other upkeep |

- Keep the subject **short and imperative**: "add link form", not "added link form" or "adds link form".
- Don't end the subject with a period.
- Add a body when the why isn't obvious from the subject.
- Optional scope is allowed: `feat(links): add reorder`. Scope names are **TBD**.

```
feat: add link creation form
fix: redirect to sign-in when session expires
docs: add security conventions
```

## Branches

Name branches `type/feature`, in kebab-case, using the same types as commits.

```
feat/add-links
fix/session-redirect
chore/claude-code-setup
```

- **Each feature is built on its own branch.**
- Branch from an up-to-date `main`.
- Keep a branch to one purpose. Start a new branch for unrelated work.

## Main and pull requests

- **Never commit straight to `main`.** All changes reach `main` through a pull request.
- Keep history clean: small, focused commits with conventional subjects, and no fix-up or "wip" commits left in the PR.
- The PR title follows the same Conventional Commits format.
- Describe what changed and why in the PR description.
- **A human review is required before merge.** Tooling and AI assistants can open and update PRs but never merge them.
- Merge only when checks (`npm run lint`, `npm run build`) pass.

## TBD

- Merge method (squash, rebase, or merge commit).
- Branch protection rules on `main`.
- Scope names for commits.
- PR template.

## Related docs

- `coding-standards.md`: lint and formatting rules checked before merge.
