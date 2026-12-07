'use client';

import { Plus } from 'lucide-react';
import { useActionState, useState } from 'react';

import { FormError } from '@/components/auth/form-error';
import { Dialog } from '@/components/ui/dialog';
import { createLink } from '@/lib/actions/links';
import type { ActionResult } from '@/lib/types/action-result';

import { LinkFields } from './link-fields';

const primaryButton =
  'flex h-[52px] cursor-pointer items-center justify-center gap-2 rounded-full bg-ink px-6 font-semibold text-neutral-0 transition duration-[120ms] ease-out hover:bg-[#2E2E2C] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40';

export function AddLinkDialog() {
  const [open, setOpen] = useState(false);
  // A new key per opening gives the form fresh state, so it never shows the last errors.
  const [formKey, setFormKey] = useState(0);

  function openDialog() {
    setFormKey((key) => key + 1);
    setOpen(true);
  }

  return (
    <>
      <button type="button" onClick={openDialog} className={`${primaryButton} w-full sm:w-auto sm:self-start`}>
        <Plus size={18} strokeWidth={2} aria-hidden />
        Add link
      </button>
      <Dialog open={open} onClose={() => setOpen(false)} title="Add a link" description="It shows on your page right away.">
        <AddLinkForm key={formKey} onDone={() => setOpen(false)} />
      </Dialog>
    </>
  );
}

function AddLinkForm({ onDone }: { onDone: () => void }) {
  const [state, formAction, isPending] = useActionState(async (previous: ActionResult | null, formData: FormData) => {
    const result = await createLink(previous, formData);
    if (result.ok) {
      onDone();
    }
    return result;
  }, null);

  const failure = state && !state.ok ? state : null;

  return (
    <form action={formAction} noValidate className="flex flex-col gap-4">
      <FormError message={failure?.formError} />
      <LinkFields idPrefix="new-link" defaults={failure?.values ?? {}} errors={failure?.fieldErrors ?? {}} />
      <button type="submit" disabled={isPending} className={`${primaryButton} mt-2 w-full`}>
        {isPending ? 'Adding…' : 'Add link'}
      </button>
    </form>
  );
}
