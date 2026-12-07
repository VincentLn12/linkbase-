import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';

import { AddLinkDialog } from '@/components/dashboard/add-link-dialog';
import { LinkList } from '@/components/dashboard/link-list';
import { LinksPreview } from '@/components/dashboard/links-preview';
import { ProfileCard } from '@/components/dashboard/profile-card';
import { getCurrentUser } from '@/lib/auth/session';
import { getLinksForUser } from '@/lib/db/links';

export const metadata: Metadata = {
  title: 'My Linkbase — Dashboard',
};

export default function DashboardPage() {
  return (
    // The session and the user's links are request-time data, so they are read inside Suspense.
    <Suspense fallback={<div aria-hidden className="min-h-screen" />}>
      <Dashboard />
    </Suspense>
  );
}

async function Dashboard() {
  // The proxy already redirects signed-out visitors. This checks again next to the data.
  const user = await getCurrentUser();
  if (!user) {
    redirect('/sign-in');
  }

  const links = await getLinksForUser(user.id);
  const name = user.name?.trim() || user.email?.split('@')[0] || 'You';
  const handle = user.handle ?? '';

  return (
    <div className="grid min-w-0 min-[820px]:grid-cols-[minmax(0,1fr)_340px] min-[1180px]:grid-cols-[minmax(0,1fr)_420px]">
      <main className="min-w-0 px-4 pt-5 pb-8 min-[820px]:px-[clamp(20px,3vw,48px)] min-[820px]:pt-7 min-[820px]:pb-12">
        <div className="mx-auto max-w-[640px]">
          <h1 className="mb-6 text-[28px] font-bold tracking-[-0.02em]">My Linkbase</h1>
          <div className="flex flex-col gap-4">
            <ProfileCard name={name} handle={handle} />
            <AddLinkDialog />
            <LinkList links={links} />
          </div>
        </div>
      </main>
      <LinksPreview name={name} handle={handle} links={links} />
    </div>
  );
}
