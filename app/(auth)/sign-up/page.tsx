import type { Metadata } from 'next';

import { AuthCard } from '@/components/auth/auth-card';
import { SignUpForm } from '@/components/auth/sign-up-form';

export const metadata: Metadata = {
  title: 'Sign up — Linkbase',
};

export default function SignUpPage() {
  return (
    <AuthCard title="Create your account" description="Free forever. No card needed.">
      <SignUpForm />
    </AuthCard>
  );
}
