'use client';

import { Pencil, Trash2 } from 'lucide-react';
import { useActionState, useEffect, useRef, useState } from 'react';

import { FormError } from '@/components/auth/form-error';
import { Dialog } from '@/components/ui/dialog';
import { deleteLink, updateLink } from '@/lib/actions/links';
import type { ActionResult } from '@/lib/types/action-result';
import type { LinkDto } from '@/lib/types/link';

import { LinkFields } from './link-fields';

const iconButton =
  'flex size-11 flex-none cursor-pointer items-center justify-center rounded-full bg-neutral-100 text-ink transition duration-[120ms] ease-out hover:bg-neutral-200';

function displayUrl(url: string): string {
  try {
    const { hostname, pathname } = new URL(url);
    return `${hostname.replace(/^www\./, '')}${pathname === '/' ? '' : pathname}`;
  } catch {
    return url;
  }
}

export function LinkRow({ link }: { link: LinkDto }) {
  const [editing, setEditing] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const editButtonRef = useRef<HTMLButtonElement>(null);
  const wasEditing = useRef(false);

  // Return focus to the edit button when the editor closes, so keyboard users don't lose their place.
  useEffect(() => {
    if (wasEditing.current && !editing) {
      editButtonRef.current?.focus();
    }
    wasEditing.current = editing;
  }, [editing]);

  return (
    <li className="rounded-card border border-neutral-200 bg-neutral-0 transition duration-[120ms] ease-out hover:border-neutral-300">
      {editing ? (
        <EditLinkForm link={link} onDone={() => setEditing(false)} />
      ) : (
        <div className="flex items-center gap-3 py-4 pr-4 pl-5">
          <div className="min-w-0 flex-1">
            <div className="truncate font-semibold">{link.title}</div>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="mt-0.5 block truncate text-[13px] text-neutral-600 hover:text-ink"
            >
              {displayUrl(link.url)}
            </a>
          </div>
          <button
            ref={editButtonRef}
            type="button"
            aria-label={`Edit ${link.title}`}
            onClick={() => setEditing(true)}
            className={iconButton}
          >
            <Pencil size={18} strokeWidth={1.75} aria-hidden />
          </button>
          <button type="button" aria-label={`Delete ${link.title}`} onClick={() => setConfirming(true)} className={iconButton}>
            <Trash2 size={18} strokeWidth={1.75} aria-hidden />
          </button>
        </div>
      )}

      <Dialog
        open={confirming}
        onClose={() => setConfirming(false)}
        title="Delete this link?"
        description={`“${link.title}” will be removed from your page. This can’t be undone.`}
      >
        <DeleteLinkForm id={link.id} onCancel={() => setConfirming(false)} />
      </Dialog>
    </li>
  );
}

function EditLinkForm({ link, onDone }: { link: LinkDto; onDone: () => void }) {
  const [state, formAction, isPending] = useActionState(async (previous: ActionResult | null, formData: FormData) => {
    const result = await updateLink(previous, formData);
    if (result.ok) {
      onDone();
    }
    return result;
  }, null);

  const failure = state && !state.ok ? state : null;
  const firstFieldRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    firstFieldRef.current?.querySelector<HTMLInputElement>('input[name="title"]')?.focus();
  }, []);

  return (
    <form
      ref={firstFieldRef}
      action={formAction}
      noValidate
      aria-label={`Edit ${link.title}`}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onDone();
        }
      }}
      className="flex flex-col gap-3 p-4"
    >
      <input type="hidden" name="id" value={link.id} />
      <FormError message={failure?.formError} />
      <LinkFields
        idPrefix={`edit-${link.id}`}
        defaults={failure?.values ?? { title: link.title, url: link.url }}
        errors={failure?.fieldErrors ?? {}}
        compact
      />
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onDone}
          className="h-11 cursor-pointer rounded-full bg-neutral-100 px-5 font-semibold transition duration-[120ms] ease-out hover:bg-neutral-200"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="h-11 cursor-pointer rounded-full bg-ink px-5 font-semibold text-neutral-0 transition duration-[120ms] ease-out hover:bg-[#2E2E2C] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isPending ? 'Saving…' : 'Save'}
        </button>
      </div>
    </form>
  );
}

function DeleteLinkForm({ id, onCancel }: { id: string; onCancel: () => void }) {
  const [state, formAction, isPending] = useActionState(deleteLink, null);
  const failure = state && !state.ok ? state : null;

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <input type="hidden" name="id" value={id} />
      <FormError message={failure?.formError} />
      <div className="flex justify-end gap-2">
        <button
          type="button"
          autoFocus
          onClick={onCancel}
          className="h-12 cursor-pointer rounded-full bg-neutral-100 px-6 font-semibold transition duration-[120ms] ease-out hover:bg-neutral-200"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="h-12 cursor-pointer rounded-full bg-danger px-6 font-semibold text-neutral-0 transition duration-[120ms] ease-out hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isPending ? 'Deleting…' : 'Delete'}
        </button>
      </div>
    </form>
  );
}
