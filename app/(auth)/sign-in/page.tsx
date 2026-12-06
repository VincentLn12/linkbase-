import type { Metadata } from 'next';
import { Suspense } from 'react';

import { AuthCard } from '@/components/auth/auth-card';
import { SignInForm } from '@/components/auth/sign-in-form';

export const metadata: Metadata = {
  title: 'Log in — Linkbase',
};

export default function SignInPage({ searchParams }: PageProps<'/sign-in'>) {
  return (
    <AuthCard title="Welcome back" description="Log in to manage your Linkbase.">
      {/* searchParams is request-time data, so it is read inside Suspense. */}
      <Suspense fallback={<div aria-hidden className="h-[330px]" />}>
        <SignInFormWithCallback searchParams={searchParams} />
      </Suspense>
    </AuthCard>
  );
}

async function SignInFormWithCallback({
  searchParams,
}: {
  searchParams: PageProps<'/sign-in'>['searchParams'];
}) {
  const { callbackUrl } = await searchParams;
  return <SignInForm callbackUrl={typeof callbackUrl === 'string' ? callbackUrl : undefined} />;
}
