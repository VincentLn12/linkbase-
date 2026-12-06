import type { NextAuthConfig } from 'next-auth';

const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

const AUTH_PATHS = ['/sign-in', '/sign-up'];
const CHOOSE_HANDLE_PATH = '/choose-handle';

function isPublicPath(pathname: string): boolean {
  return pathname === '/' || pathname === '/user' || pathname.startsWith('/user/');
}

/**
 * Edge-safe half of the config. It is imported by proxy.ts, so it must not import the
 * database, bcrypt, or the Credentials provider. The full config is in auth.ts.
 */
export const authConfig = {
  providers: [],
  pages: { signIn: '/sign-in' },
  session: { strategy: 'jwt', maxAge: SESSION_MAX_AGE_SECONDS },
  callbacks: {
    // Lives here, not in auth.ts, because the proxy only sees what this config puts in
    // the session. It needs `handle` to send new users to /choose-handle.
    session({ session, token }) {
      if (typeof token.id === 'string') {
        session.user.id = token.id;
      }
      session.user.handle = typeof token.handle === 'string' ? token.handle : undefined;
      return session;
    },

    // Runs in proxy.ts. Everything is protected unless it is listed as public here.
    authorized({ auth, request: { nextUrl, method } }) {
      const isSignedIn = Boolean(auth?.user);
      const hasHandle = Boolean(auth?.user?.handle);
      const { pathname } = nextUrl;
      const home = hasHandle ? '/dashboard' : CHOOSE_HANDLE_PATH;

      if (AUTH_PATHS.includes(pathname)) {
        return isSignedIn ? Response.redirect(new URL(home, nextUrl)) : true;
      }

      if (isPublicPath(pathname)) {
        return true;
      }

      if (!isSignedIn) {
        return false;
      }

      // A signed-in user can't use the app until they have picked a handle.
      if (pathname === CHOOSE_HANDLE_PATH) {
        // A Server Action POST from a stale tab can't follow a redirect. claimHandle keeps
        // an existing handle and redirects to /dashboard itself.
        if (method === 'POST') {
          return true;
        }
        return hasHandle ? Response.redirect(new URL('/dashboard', nextUrl)) : true;
      }

      return hasHandle ? true : Response.redirect(new URL(CHOOSE_HANDLE_PATH, nextUrl));
    },
  },
} satisfies NextAuthConfig;
