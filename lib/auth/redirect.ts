const DEFAULT_REDIRECT = '/dashboard';

/**
 * Accepts only same-origin destinations, so a crafted `callbackUrl` can't send a user
 * to another site after signing in. Returns a relative path.
 */
export function getSafeRedirect(value: unknown, origin: string): string {
  if (typeof value !== 'string' || value === '') {
    return DEFAULT_REDIRECT;
  }

  try {
    const url = new URL(value, origin);
    if (url.origin !== origin) {
      return DEFAULT_REDIRECT;
    }
    const path = `${url.pathname}${url.search}`;
    // Auth pages would just bounce a signed-in user, so go to the dashboard instead.
    return path.startsWith('/sign-in') || path.startsWith('/sign-up') ? DEFAULT_REDIRECT : path;
  } catch {
    return DEFAULT_REDIRECT;
  }
}
