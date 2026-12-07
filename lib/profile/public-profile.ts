import type { LinkDto } from '@/lib/types/link';

/** Everything the public profile page may show. No email, name or ids beyond link keys. */
export type PublicProfile = {
  handle: string;
  links: LinkDto[];
};

type RawLink = { _id: unknown; title?: unknown; url?: unknown };

const WEB_URL = /^https?:\/\//i;

/**
 * Keeps only safe, complete links. Writes are validated already; this guards against
 * older or hand-edited data ever rendering a javascript: or data: href.
 */
export function toPublicLinks(links: RawLink[]): LinkDto[] {
  return links.flatMap((link) => {
    if (typeof link.title !== 'string' || typeof link.url !== 'string' || !WEB_URL.test(link.url)) {
      return [];
    }
    return [{ id: String(link._id), title: link.title, url: link.url }];
  });
}
