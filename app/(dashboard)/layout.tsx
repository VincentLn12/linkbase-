import Link from 'next/link';
import { Suspense } from 'react';

import { HeaderAuth } from '@/components/header/header-auth';
import { SignedOutActions } from '@/components/header/signed-out-actions';

export default function DashboardLayout({ children }: LayoutProps<'/'>) {
  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="px-5 pt-5 sm:px-10">
        <nav
          aria-label="Main"
          className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 rounded-full bg-neutral-0 py-2.5 pr-2.5 pl-7 shadow-md"
        >
          <Link href="/dashboard" className="display text-2xl text-ink no-underline">
            Linkbase
          </Link>
          <Suspense fallback={<SignedOutActions />}>
            <HeaderAuth />
          </Suspense>
        </nav>
      </header>
      <main className="mx-auto max-w-[1200px] px-5 py-12 sm:px-10">{children}</main>
    </div>
  );
}
