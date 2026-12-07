import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';

import { ChooseHandleFlow } from '@/components/onboarding/choose-handle-flow';
import { getCurrentUser } from '@/lib/auth/session';
import { handleSchema } from '@/lib/validation/handle';

export const metadata: Metadata = {
  title: 'Welcome — Linkbase',
};

export default function ChooseHandlePage({ searchParams }: PageProps<'/choose-handle'>) {
  return (
    // The session and searchParams are request-time data, so they are read inside Suspense.
    <Suspense fallback={<div aria-hidden className="min-h-screen" />}>
      <ChooseHandleContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ChooseHandleContent({
  searchParams,
}: {
  searchParams: PageProps<'/choose-handle'>['searchParams'];
}) {
  // The proxy already routes people here. This checks again next to the data.
  const user = await getCurrentUser();
  if (!user) {
    redirect('/sign-in');
  }
  if (user.handle) {
    redirect('/dashboard');
  }

  const { handle } = await searchParams;
  const suggestion = handleSchema.safeParse(handle);

  return (
    <ChooseHandleFlow
      defaultHandle={suggestion.success ? suggestion.data : ''}
      name={user.name ?? ''}
    />
  );
}
