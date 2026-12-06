'use client';

import { useActionState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { claimHandle } from '@/lib/actions/handle';

import { FormError } from './form-error';

type ChooseHandleFormProps = {
  defaultHandle?: string;
};

export function ChooseHandleForm({ defaultHandle }: ChooseHandleFormProps) {
  const [state, formAction, isPending] = useActionState(claimHandle, null);

  const failure = state && !state.ok ? state : null;
  const fieldErrors = failure?.fieldErrors ?? {};

  return (
    <form action={formAction} noValidate className="flex flex-col gap-5">
      <FormError message={failure?.formError} />
      <Input
        id="handle"
        name="handle"
        label="Your handle"
        prefix="linkbase.to/"
        placeholder="yourname"
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        defaultValue={failure?.values?.handle ?? defaultHandle}
        hint="3 to 30 characters: letters, numbers, and underscores"
        error={fieldErrors.handle?.[0]}
        required
      />
      <Button type="submit" variant="forest" size="lg" fullWidth disabled={isPending}>
        {isPending ? 'Saving…' : 'Claim handle'}
      </Button>
    </form>
  );
}
