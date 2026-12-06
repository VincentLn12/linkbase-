'use server';

import { redirect } from 'next/navigation';
import { updateTag } from 'next/cache';
import { z } from 'zod';

import { pickValues } from '@/lib/actions/pick-values';
import { unstable_update } from '@/lib/auth/auth';
import { requireUserId } from '@/lib/auth/session';
import { connect } from '@/lib/db/connect';
import { User } from '@/lib/db/models/user';
import { checkRateLimit } from '@/lib/rate-limit';
import type { ActionResult } from '@/lib/types/action-result';
import { handleSchema } from '@/lib/validation/handle';

const CLAIM_LIMIT = 10;
const CLAIM_WINDOW_SECONDS = 60 * 60;
const DUPLICATE_KEY_ERROR = 11000;

function isDuplicateKeyError(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === DUPLICATE_KEY_ERROR;
}

export async function claimHandle(
  _previousState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const userId = await requireUserId();

  const values = pickValues(formData, ['handle']);
  const parsed = handleSchema.safeParse(formData.get('handle'));
  if (!parsed.success) {
    return { ok: false, fieldErrors: { handle: z.flattenError(parsed.error).formErrors }, values };
  }
  let handle = parsed.data;

  const limit = await checkRateLimit(`claim-handle:${userId}`, CLAIM_LIMIT, CLAIM_WINDOW_SECONDS);
  if (!limit.allowed) {
    return { ok: false, formError: 'Too many attempts. Please try again later.', values };
  }

  await connect();

  try {
    // Scoped to the signed-in user, and only if they have no handle yet, so a handle is
    // set once and a stale second tab can't overwrite it.
    const updated = await User.findOneAndUpdate(
      { _id: userId, handle: { $exists: false } },
      { $set: { handle } },
      { new: true },
    )
      .select('handle')
      .lean();

    if (!updated) {
      // They already have one, for example from another tab. Keep it and carry on.
      const existing = await User.findById(userId).select('handle').lean();
      if (!existing?.handle) {
        throw new Error('User not found');
      }
      handle = existing.handle;
    }
  } catch (error) {
    // The unique index is the source of truth, so there is no check-then-write race.
    if (isDuplicateKeyError(error)) {
      return { ok: false, fieldErrors: { handle: ['That handle is already taken'] }, values };
    }
    throw error;
  }

  // Reissues the session cookie. The jwt callback re-reads the handle from the database.
  await unstable_update({ user: { handle } });
  updateTag(`profile:${handle}`);

  redirect('/dashboard');
}
