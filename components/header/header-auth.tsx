import { getCurrentUser } from '@/lib/auth/session';

import { SignedOutActions } from './signed-out-actions';
import { UserMenu } from './user-menu';

/**
 * Reads the session, which is request-time data. Render it inside <Suspense> with
 * <SignedOutActions /> as the fallback so the rest of the page can stay static.
 */
export async function HeaderAuth() {
  const user = await getCurrentUser();

  if (!user) {
    return <SignedOutActions />;
  }

  // Pass only what the menu shows, not the whole session.
  return <UserMenu name={user.name ?? null} handle={user.handle ?? null} email={user.email ?? ''} />;
}
