import { Suspense } from 'react';

import { HeaderAuth } from '@/components/header/header-auth';
import { SignedOutActions } from '@/components/header/signed-out-actions';

export function SiteNav() {
  return (
    <header className="bg-lime px-5 pt-5 sm:px-10">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 rounded-full bg-neutral-0 py-2.5 pr-2.5 pl-7 shadow-md"
      >
        <a href="#top" className="display text-2xl text-ink no-underline">
          Linkbase
        </a>
        <div className="hidden gap-7 text-[15px] font-medium lg:flex">
          <a href="#why" className="hover:text-neutral-700">
            Why Linkbase
          </a>
          <a href="#faq" className="hover:text-neutral-700">
            FAQ
          </a>
        </div>
        <Suspense fallback={<SignedOutActions />}>
          <HeaderAuth />
        </Suspense>
      </nav>
    </header>
  );
}
