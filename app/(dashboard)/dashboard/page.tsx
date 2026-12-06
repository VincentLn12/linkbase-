import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';

import { getCurrentUser } from '@/lib/auth/session';

export const metadata: Metadata = {
  title: 'Dashboard — Linkbase',
};

// Placeholder so sign-in has somewhere to land. The real dashboard is a separate feature.
export default function DashboardPage() {
  return (
    <Suspense fallback={<div aria-hidden className="h-24" />}>
      <Welcome />
    </Suspense>
  );
}

async function Welcome() {
  // The proxy already redirects signed-out visitors. This checks again next to the data.
  const user = await getCurrentUser();
  if (!user) {
    redirect('/sign-in');
  }

  return (
    <section>
      <h1 className="display text-5xl text-forest">Welcome, {user.name ?? user.email}</h1>
      {user.handle && <p className="mt-4 text-neutral-600">Your handle: @{user.handle}</p>}
      <p className="mt-2 text-neutral-600">Your dashboard is on its way.</p>
    </section>
  );
}
