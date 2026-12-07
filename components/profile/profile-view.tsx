import { Link2 } from 'lucide-react';
import Link from 'next/link';

import type { PublicProfile } from '@/lib/profile/public-profile';

import { ShareButton } from './share-button';

export function ProfileView({ profile }: { profile: PublicProfile }) {
  const { handle, links } = profile;

  return (
    <div className="min-h-screen bg-mist-400 px-6 py-[clamp(16px,4vw,48px)] max-[640px]:p-0">
      <main className="relative mx-auto max-w-[580px] overflow-hidden rounded-panel bg-mist-100 px-6 pt-20 pb-32 max-[640px]:min-h-screen max-[640px]:rounded-none max-[640px]:px-4 max-[640px]:pt-[72px] max-[640px]:pb-[120px]">
        <Link
          href="/"
          aria-label="Linkbase home"
          className="display absolute top-4 left-4 flex h-11 items-center rounded-full bg-neutral-0 px-4 text-base text-ink no-underline shadow-[0_1px_3px_rgba(12,12,12,0.06)]"
        >
          Lb
        </Link>
        <ShareButton handle={handle} />

        <div className="flex flex-col items-center text-center">
          <div
            aria-hidden="true"
            className="flex size-24 items-center justify-center rounded-full bg-cobalt text-[34px] font-bold text-lime"
          >
            {handle.charAt(0).toUpperCase()}
          </div>
          <h1 className="mt-4 max-w-full truncate text-[22px] font-bold tracking-[-0.02em]">@{handle}</h1>
        </div>

        {links.length > 0 ? (
          <nav aria-label="Links" className="mt-8">
            <ul className="flex flex-col gap-3.5">
              {links.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer nofollow ugc"
                    className="relative flex min-h-[60px] items-center justify-center rounded-link bg-neutral-0 px-[60px] py-2.5 text-center font-semibold break-words text-ink transition duration-200 ease-spring hover:scale-[1.015] hover:shadow-md active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:scale-100"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-2.5 flex size-10 items-center justify-center rounded-input bg-neutral-100"
                    >
                      <Link2 size={20} strokeWidth={1.75} />
                    </span>
                    {link.title}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : (
          <p className="mt-8 text-center text-[15px] text-mist-600">No links yet.</p>
        )}

        <div className="absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-b from-mist-100/0 to-mist-100/90 to-45% px-4 pt-12 pb-5">
          <Link
            href="/sign-up"
            className="flex h-12 items-center gap-2 rounded-full bg-neutral-0 px-[22px] text-[15px] font-semibold text-ink shadow-md"
          >
            Join <span className="display text-base">Linkbase</span> — claim yours free
          </Link>
        </div>
      </main>
    </div>
  );
}
