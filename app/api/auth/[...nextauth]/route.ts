import { handlers } from '@/lib/auth/auth';

// NextAuth's own endpoints (session, CSRF, credentials callback). The one Route Handler
// allowed for auth, since the library requires it.
export const { GET, POST } = handlers;
