import type { Metadata } from 'next';
import { Suspense } from 'react';

import { AuthCard } from '@/components/auth/auth-card';
import { SignUpForm } from '@/components/auth/sign-up-form';
import { handleSchema } from '@/lib/validation/handle';

export const metadata: Metadata = {
  title: 'Sign up — Linkbase',
};

export default function SignUpPage({ searchParams }: PageProps<'/sign-up'>) {
  return (
    <AuthCard title="Create your account" description="Free forever. No card needed.">
      {/* searchParams is request-time data, so it is read inside Suspense. */}
      <Suspense fallback={<div aria-hidden className="h-[480px]" />}>
        <SignUpFormWithHandle searchParams={searchParams} />
      </Suspense>
    </AuthCard>
  );
}

async function SignUpFormWithHandle({
  searchParams,
}: {
  searchParams: PageProps<'/sign-up'>['searchParams'];
}) {
  const { handle } = await searchParams;
  const requested = handleSchema.safeParse(handle);

  return <SignUpForm handle={requested.success ? requested.data : undefined} />;
}
