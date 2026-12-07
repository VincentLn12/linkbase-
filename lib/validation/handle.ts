import { z } from 'zod';

/** Words that would collide with routes or look official. Compared in lowercase. */
export const RESERVED_HANDLES: ReadonlySet<string> = new Set([
  'about',
  'account',
  'admin',
  'api',
  'app',
  'auth',
  'blog',
  'billing',
  'dashboard',
  'help',
  'home',
  'linkbase',
  'login',
  'logout',
  'mail',
  'null',
  'onboarding',
  'pricing',
  'privacy',
  'profile',
  'root',
  'settings',
  'signin',
  'signout',
  'signup',
  'static',
  'support',
  'terms',
  'undefined',
  'user',
  'users',
  'www',
]);

export const handleSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(3, 'Handle must be at least 3 characters')
  .max(30, 'Handle must be 30 characters or fewer')
  .regex(/^[a-z0-9]/, 'Handle must start with a letter or number')
  .regex(/^[a-z0-9_-]+$/, 'Use only lowercase letters, numbers, hyphens, and underscores')
  .refine((value) => !RESERVED_HANDLES.has(value), { error: 'That handle is not available' });
