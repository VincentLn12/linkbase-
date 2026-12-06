import type { DefaultSession } from 'next-auth';

declare module 'next-auth' {
  interface User {
    handle?: string;
  }

  interface Session {
    user: {
      id: string;
      /** Unset until the user picks one on /choose-handle. */
      handle?: string;
    } & DefaultSession['user'];
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id?: string;
    handle?: string;
  }
}
