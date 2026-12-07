# Plan: Dashboard links (add, edit, delete)

From the dashboard, a user adds a link (title and URL) through a dialog, edits it inline on its row, and deletes it after confirming. Title 1 to 100 characters; URL must be a valid http or https URL. Links are scoped to the signed-in user and show up immediately.

## Data
- `lib/db/models/link.ts`: `userId`, `title`, `url`, timestamps, strict. Index `{ userId: 1, createdAt: -1 }`. No `handle` (see `docs/database.md`).
- `lib/validation/link.ts`: `linkInputSchema`, shared by add and edit. URL must start with `http://` or `https://`, no auto-prefix, so `javascript:` and `data:` are refused. Tests in `link.test.ts`.
- `lib/db/links.ts`: `getLinksForUser(userId)`, uncached, returns `LinkDto`.

## Actions (`lib/actions/links.ts`)
- `createLink`, `updateLink`, `deleteLink`: session, Zod, `{ _id, userId }` scoping, write, then `updateTag('profile:<handle>')` and `refresh()`, typed result.
- Invalid or foreign ids return "Link not found" without touching other users' data.
- Create is rate limited to 60 per hour per user.

## UI (Dashboard design)
- `app/(dashboard)/layout.tsx`: icon rail (96px, 80px at ≤1180px, bottom bar at ≤820px). Only Links works; Shop, Design and Insights are shown disabled. Sign out sits at the end of the rail.
- `app/(dashboard)/dashboard/page.tsx`: editor column (max 640px) plus sticky phone preview (420px, 340px at ≤1180px, below the editor at ≤820px).
- `components/dashboard/`: profile card, add-link dialog, link list and rows with inline edit and delete confirm, preview with copy-link button. `components/ui/dialog.tsx` wraps the native modal `<dialog>`.

## Differs from the design
- The design's inline title-only input becomes an "Add link" button and a dialog with title and URL, as requested.
- Edit and delete buttons are added to each row (not in the design).
- Out of scope: show/hide switch, drag to reorder, stats, Upgrade, Share, edit profile, bio (the profile card shows the name instead).
- New links appear at the top, as in the design.
