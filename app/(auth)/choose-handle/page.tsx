import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';

import { AuthCard } from '@/components/auth/auth-card';
import { ChooseHandleForm } from '@/components/auth/choose-handle-form';
import { getCurrentUser } from '@/lib/auth/session';
import { handleSchema } from '@/lib/validation/handle';

export const metadata: Metadata = {
  title: 'Choose your handle — Linkbase',
};

export default function ChooseHandlePage({ searchParams }: PageProps<'/choose-handle'>) {
  return (
    <AuthCard
      title="Choose your handle"
      description="This is your public Linkbase address. Pick one you're happy to share."
    >
      {/* The session and searchParams are request-time data, so they are read inside Suspense. */}
      <Suspense fallback={<div aria-hidden className="h-[230px]" />}>
        <ChooseHandleContent searchParams={searchParams} />
      </Suspense>
    </AuthCard>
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

  return <ChooseHandleForm defaultHandle={suggestion.success ? suggestion.data : undefined} />;
}
