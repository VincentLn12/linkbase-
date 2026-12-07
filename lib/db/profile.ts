import { cacheTag } from 'next/cache';

import { connect } from '@/lib/db/connect';
import { Link } from '@/lib/db/models/link';
import { User } from '@/lib/db/models/user';
import { toPublicLinks } from '@/lib/profile/public-profile';
import type { PublicProfile } from '@/lib/profile/public-profile';

/**
 * The one public read path (no session). Looks up by handle and returns public fields
 * only. Cached and tagged `profile:<handle>`; link actions and claimHandle expire it,
 * so a miss (null) is refreshed too once someone claims the handle.
 */
export async function getPublicProfile(handle: string): Promise<PublicProfile | null> {
  'use cache';
  cacheTag(`profile:${handle}`);

  await connect();
  const user = await User.findOne({ handle }).select('_id handle').lean();
  if (!user?.handle) {
    return null;
  }

  // Same order as the dashboard: newest first.
  const links = await Link.find({ userId: user._id }).sort({ createdAt: -1 }).select('title url').lean();
  return { handle: user.handle, links: toPublicLinks(links) };
}
