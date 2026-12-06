'use client';

import Link from 'next/link';
import { useActionState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { signUpUser } from '@/lib/actions/auth';

import { FormError } from './form-error';

type SignUpFormProps = {
  /** A handle carried over from the landing page. Only pre-fills the next step. */
  handle?: string;
};

export function SignUpForm({ handle }: SignUpFormProps) {
  const [state, formAction, isPending] = useActionState(signUpUser, null);

  const failure = state && !state.ok ? state : null;
  const fieldErrors = failure?.fieldErrors ?? {};

  return (
    <form action={formAction} noValidate className="flex flex-col gap-5">
      {handle && <input type="hidden" name="handle" value={handle} />}
      <FormError message={failure?.formError} />
      <Input
        id="name"
        name="name"
        label="Name"
        autoComplete="name"
        defaultValue={failure?.values?.name}
        error={fieldErrors.name?.[0]}
        required
      />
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
        autoComplete="new-password"
        hint="At least 8 characters"
        error={fieldErrors.password?.[0]}
        required
      />
      <Button type="submit" variant="forest" size="lg" fullWidth disabled={isPending}>
        {isPending ? 'Creating account…' : 'Create account'}
      </Button>
      <p className="text-center text-sm text-neutral-600">
        Already have an account?{' '}
        <Link href="/sign-in" className="font-semibold text-ink underline">
          Log in
        </Link>
      </p>
    </form>
  );
}
