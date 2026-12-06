import { cache } from 'react';

import { auth } from './auth';

/** The signed-in user, or null. Deduplicated per request. */
export const getCurrentUser = cache(async () => {
  const session = await auth();
  return session?.user?.id ? session.user : null;
});

/**
 * Use at the top of every Server Action that needs identity. The id always comes from
 * the server session, never from client input.
 */
export async function requireUserId(): Promise<string> {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error('Unauthorized');
  }
  return user.id;
}
