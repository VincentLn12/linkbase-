import type { LinkDto } from '@/lib/types/link';

import { CopyLinkButton } from './copy-link-button';
import { initialsOf } from './profile-card';

type LinksPreviewProps = {
  name: string;
  handle: string;
  links: LinkDto[];
};

export function LinksPreview({ name, handle, links }: LinksPreviewProps) {
  const address = `linkbase.to/${handle}`;

  return (
    <aside
      aria-label="Live preview"
      className="flex flex-col items-center justify-center gap-4 border-t border-neutral-200 bg-neutral-0 p-6 min-[820px]:sticky min-[820px]:top-0 min-[820px]:h-screen min-[820px]:border-t-0 min-[820px]:border-l"
    >
      <div className="flex max-w-full items-center gap-2 rounded-full bg-neutral-100 py-1.5 pr-1.5 pl-3.5 text-sm">
        <span className="truncate">{address}</span>
        <CopyLinkButton text={`https://${address}`} />
      </div>
      <div className="w-[260px] rounded-device bg-ink p-2.5 shadow-[0_12px_40px_rgba(12,12,12,0.10)] min-[1180px]:w-[300px]">
        <div className="flex min-h-[520px] flex-col items-center gap-2.5 overflow-y-auto rounded-panel bg-mist-100 px-4 pt-8 pb-6">
          <div
            aria-hidden="true"
            className="flex size-[72px] flex-none items-center justify-center rounded-full bg-blush text-2xl font-bold text-plum"
          >
            {initialsOf(name)}
          </div>
          <div className="mt-1 max-w-full truncate text-[17px] font-bold">@{handle}</div>
          <div className="mb-2 max-w-full truncate text-[13px] text-mist-600">{name}</div>
          {links.map((link) => (
            <div key={link.id} className="w-full truncate rounded-link bg-neutral-0 p-3.5 text-center text-sm font-semibold">
              {link.title}
            </div>
          ))}
          {links.length === 0 && <div className="py-6 text-[13px] text-mist-600">Add a link to show it here.</div>}
        </div>
      </div>
    </aside>
  );
}
