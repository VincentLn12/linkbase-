import NextAuth, { CredentialsSignin } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';

import { connect } from '@/lib/db/connect';
import { User } from '@/lib/db/models/user';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { signInSchema } from '@/lib/validation/auth';

import { authConfig } from './auth.config';
import { verifyPassword } from './password';

const SIGN_IN_LIMIT = 5;
const SIGN_IN_WINDOW_SECONDS = 15 * 60;

export const RATE_LIMITED_CODE = 'rate_limited';

class RateLimitedError extends CredentialsSignin {
  code = RATE_LIMITED_CODE;
}

export const { handlers, auth, signIn, signOut, unstable_update } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      // The rate limit lives here, not in the sign-in action, because /api/auth can
      // be called directly and would skip anything in the action.
      async authorize(credentials, request) {
        const parsed = signInSchema.safeParse(credentials);
        if (!parsed.success) {
          return null;
        }
        const { email, password } = parsed.data;

        const limit = await checkRateLimit(
          `sign-in:${getClientIp(request.headers)}:${email}`,
          SIGN_IN_LIMIT,
          SIGN_IN_WINDOW_SECONDS,
        );
        if (!limit.allowed) {
          throw new RateLimitedError();
        }

        await connect();
        const user = await User.findOne({ email }).select('+passwordHash').lean();

        const passwordMatches = await verifyPassword(password, user?.passwordHash ?? null);
        if (!user || !passwordMatches) {
          return null;
        }

        return { id: user._id.toString(), name: user.name, email: user.email, handle: user.handle };
      },
    }),
  ],
  callbacks: {
    ...authConfig.callbacks,
    async jwt({ token, user, trigger }) {
      if (user?.id) {
        token.id = user.id;
        token.handle = user.handle;
      }

      // The update payload can come from the client, so it is ignored. The handle is
      // always re-read from the database, the only source we trust.
      if (trigger === 'update' && typeof token.id === 'string') {
        await connect();
        const current = await User.findById(token.id).select('handle').lean();
        token.handle = current?.handle;
      }

      return token;
    },
  },
});
