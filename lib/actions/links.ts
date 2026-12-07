'use server';

import { isValidObjectId } from 'mongoose';
import { refresh, updateTag } from 'next/cache';
import { z } from 'zod';

import { pickValues } from '@/lib/actions/pick-values';
import { getCurrentUser } from '@/lib/auth/session';
import { connect } from '@/lib/db/connect';
import { Link } from '@/lib/db/models/link';
import { checkRateLimit } from '@/lib/rate-limit';
import type { ActionResult } from '@/lib/types/action-result';
import { linkInputSchema } from '@/lib/validation/link';

const CREATE_LIMIT = 60;
const CREATE_WINDOW_SECONDS = 60 * 60;
const NOT_FOUND = 'Link not found. It may have been deleted.';

/** Session first, so unauthenticated callers never reach validation or the database. */
async function requireUser() {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error('Unauthorized');
  }
  return user;
}

/** The dashboard re-renders with fresh data, and the cached public profile is expired. */
function refreshViews(handle: string | undefined) {
  if (handle) {
    updateTag(`profile:${handle}`);
  }
  refresh();
}

function parseLinkForm(formData: FormData) {
  return linkInputSchema.safeParse({ title: formData.get('title'), url: formData.get('url') });
}

export async function createLink(_previousState: ActionResult | null, formData: FormData): Promise<ActionResult> {
  const user = await requireUser();

  const values = pickValues(formData, ['title', 'url']);
  const parsed = parseLinkForm(formData);
  if (!parsed.success) {
    return { ok: false, fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }

  const limit = await checkRateLimit(`create-link:${user.id}`, CREATE_LIMIT, CREATE_WINDOW_SECONDS);
  if (!limit.allowed) {
    return { ok: false, formError: 'You’re adding links too fast. Try again later.', values };
  }

  await connect();
  // userId comes from the session, never from the form.
  await Link.create({ ...parsed.data, userId: user.id });

  refreshViews(user.handle);
  return { ok: true, data: null };
}

export async function updateLink(_previousState: ActionResult | null, formData: FormData): Promise<ActionResult> {
  const user = await requireUser();

  const values = pickValues(formData, ['title', 'url']);
  const id = formData.get('id');
  if (typeof id !== 'string' || !isValidObjectId(id)) {
    return { ok: false, formError: NOT_FOUND, values };
  }

  const parsed = parseLinkForm(formData);
  if (!parsed.success) {
    return { ok: false, fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }

  await connect();
  // Scoped to the owner, so another user's link id matches nothing.
  const updated = await Link.findOneAndUpdate({ _id: id, userId: user.id }, { $set: parsed.data }, { runValidators: true })
    .select('_id')
    .lean();
  if (!updated) {
    return { ok: false, formError: NOT_FOUND, values };
  }

  refreshViews(user.handle);
  return { ok: true, data: null };
}

export async function deleteLink(_previousState: ActionResult | null, formData: FormData): Promise<ActionResult> {
  const user = await requireUser();

  const id = formData.get('id');
  if (typeof id !== 'string' || !isValidObjectId(id)) {
    return { ok: false, formError: NOT_FOUND };
  }

  await connect();
  const result = await Link.deleteOne({ _id: id, userId: user.id });
  if (result.deletedCount === 0) {
    return { ok: false, formError: NOT_FOUND };
  }

  refreshViews(user.handle);
  return { ok: true, data: null };
}
