import NextAuth from 'next-auth';

import { authConfig } from '@/lib/auth/auth.config';

// Uses only the edge-safe config. The `authorized` callback decides who gets in.
const { auth } = NextAuth(authConfig);

export const proxy = auth;

export const config = {
  // Skip NextAuth's own endpoints, Next.js internals, and static files.
  matcher: ['/((?!api/auth|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
