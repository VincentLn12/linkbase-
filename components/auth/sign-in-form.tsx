'use client';

import Link from 'next/link';
import { useActionState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { signInUser } from '@/lib/actions/auth';

import { FormError } from './form-error';

type SignInFormProps = {
  callbackUrl?: string;
};

export function SignInForm({ callbackUrl }: SignInFormProps) {
  const [state, formAction, isPending] = useActionState(signInUser, null);

  const failure = state && !state.ok ? state : null;
  const fieldErrors = failure?.fieldErrors ?? {};

  return (
    <form action={formAction} noValidate className="flex flex-col gap-5">
      {callbackUrl && <input type="hidden" name="callbackUrl" value={callbackUrl} />}
      <FormError message={failure?.formError} />
      <Input
        id="email"
        name="email"
        type="email"
        label="Email"
        autoComplete="email"
        defaultValue={failure?.values?.email}
        error={fieldErrors.email?.[0]}
        required
      />
      <Input
        id="password"
        name="password"
        type="password"
        label="Password"
        autoComplete="current-password"
        error={fieldErrors.password?.[0]}
        required
      />
      <Button type="submit" variant="forest" size="lg" fullWidth disabled={isPending}>
        {isPending ? 'Logging in…' : 'Log in'}
      </Button>
      <p className="text-center text-sm text-neutral-600">
        New to Linkbase?{' '}
        <Link href="/sign-up" className="font-semibold text-ink underline">
          Sign up free
        </Link>
      </p>
    </form>
  );
}
