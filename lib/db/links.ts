import { connect } from '@/lib/db/connect';
import { Link } from '@/lib/db/models/link';
import type { LinkDto } from '@/lib/types/link';

/** The signed-in user's links, newest first. Uncached: this is private data. */
export async function getLinksForUser(userId: string): Promise<LinkDto[]> {
  await connect();
  const links = await Link.find({ userId }).sort({ createdAt: -1 }).select('title url').lean();
  return links.map((link) => ({ id: String(link._id), title: link.title, url: link.url }));
}
