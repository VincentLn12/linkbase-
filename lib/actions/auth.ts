'use server';

import { AuthError } from 'next-auth';
import { headers } from 'next/headers';
import { z } from 'zod';

import { pickValues } from '@/lib/actions/pick-values';
import { RATE_LIMITED_CODE, signIn, signOut } from '@/lib/auth/auth';
import { hashPassword } from '@/lib/auth/password';
import { getSafeRedirect } from '@/lib/auth/redirect';
import { connect } from '@/lib/db/connect';
import { User } from '@/lib/db/models/user';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import type { ActionResult } from '@/lib/types/action-result';
import { signInSchema, signUpSchema } from '@/lib/validation/auth';
import { handleSchema } from '@/lib/validation/handle';

const SIGN_UP_LIMIT = 5;
const SIGN_UP_WINDOW_SECONDS = 60 * 60;
const DUPLICATE_KEY_ERROR = 11000;

const RATE_LIMITED_MESSAGE = 'Too many attempts. Please try again later.';

function isDuplicateKeyError(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === DUPLICATE_KEY_ERROR;
}

async function getOrigin(): Promise<string> {
  const requestHeaders = await headers();
  const protocol = requestHeaders.get('x-forwarded-proto') ?? 'http';
  const host = requestHeaders.get('x-forwarded-host') ?? requestHeaders.get('host');
  return `${protocol}://${host}`;
}

export async function signUpUser(
  _previousState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const values = pickValues(formData, ['name', 'email', 'handle']);
  const parsed = signUpSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { ok: false, fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }
  const { name, email, password } = parsed.data;

  const limit = await checkRateLimit(
    `sign-up:${getClientIp(await headers())}`,
    SIGN_UP_LIMIT,
    SIGN_UP_WINDOW_SECONDS,
  );
  if (!limit.allowed) {
    return { ok: false, formError: RATE_LIMITED_MESSAGE, values };
  }

  await connect();
  const passwordHash = await hashPassword(password);

  try {
    await User.create({ name, email, passwordHash });
  } catch (error) {
    // The unique email index is the source of truth, so there is no check-then-insert race.
    if (isDuplicateKeyError(error)) {
      return {
        ok: false,
        fieldErrors: { email: ['An account with this email already exists'] },
        values,
      };
    }
    throw error;
  }

  // The landing page can pass a handle along. It only pre-fills the next step, and an
  // invalid one is dropped.
  const requestedHandle = handleSchema.safeParse(formData.get('handle'));
  const redirectTo = requestedHandle.success
    ? `/choose-handle?handle=${requestedHandle.data}`
    : '/choose-handle';

  try {
    await signIn('credentials', { email, password, redirectTo });
  } catch (error) {
    // signIn redirects by throwing, so anything that isn't an AuthError must pass through.
    if (error instanceof AuthError) {
      return {
        ok: false,
        formError: 'Your account was created, but we could not sign you in. Please log in.',
        values,
      };
    }
    throw error;
  }

  return { ok: true, data: null };
}

export async function signInUser(
  _previousState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const values = pickValues(formData, ['email']);
  const parsed = signInSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { ok: false, fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }
  const { email, password } = parsed.data;

  const redirectTo = getSafeRedirect(formData.get('callbackUrl'), await getOrigin());

  try {
    await signIn('credentials', { email, password, redirectTo });
  } catch (error) {
    if (error instanceof AuthError) {
      if (error.type === 'CredentialsSignin') {
        const isRateLimited = 'code' in error && error.code === RATE_LIMITED_CODE;
        return {
          ok: false,
          formError: isRateLimited ? RATE_LIMITED_MESSAGE : 'Invalid email or password',
          values,
        };
      }
      console.error('[auth] sign-in failed', { type: error.type });
      return { ok: false, formError: 'Something went wrong. Please try again.', values };
    }
    throw error;
  }

  return { ok: true, data: null };
}

export async function signOutUser(): Promise<void> {
  await signOut({ redirectTo: '/' });
}
