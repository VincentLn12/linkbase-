import type { NextAuthConfig } from 'next-auth';

const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

const AUTH_PATHS = ['/sign-in', '/sign-up'];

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
    // Runs in proxy.ts. Everything is protected unless it is listed as public here.
    authorized({ auth, request: { nextUrl } }) {
      const isSignedIn = Boolean(auth?.user);

      if (AUTH_PATHS.includes(nextUrl.pathname)) {
        return isSignedIn ? Response.redirect(new URL('/dashboard', nextUrl)) : true;
      }

      if (isPublicPath(nextUrl.pathname)) {
        return true;
      }

      return isSignedIn;
    },
  },
} satisfies NextAuthConfig;
