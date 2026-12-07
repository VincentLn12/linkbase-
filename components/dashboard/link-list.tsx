import type { LinkDto } from '@/lib/types/link';

import { LinkRow } from './link-row';

export function LinkList({ links }: { links: LinkDto[] }) {
  if (links.length === 0) {
    return (
      <p className="rounded-card border border-dashed border-neutral-300 bg-neutral-0 p-8 text-center text-neutral-600">
        No links yet. Add your first one.
      </p>
    );
  }

  return (
    <ul aria-label="Your links" className="flex flex-col gap-4">
      {links.map((link) => (
        <LinkRow key={link.id} link={link} />
      ))}
    </ul>
  );
}
