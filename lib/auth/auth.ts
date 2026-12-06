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

export const { handlers, auth, signIn, signOut } = NextAuth({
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

        return { id: user._id.toString(), name: user.name, email: user.email };
      },
    }),
  ],
  callbacks: {
    ...authConfig.callbacks,
    jwt({ token, user }) {
      if (user?.id) {
        token.id = user.id;
      }
      return token;
    },
    session({ session, token }) {
      if (typeof token.id === 'string') {
        session.user.id = token.id;
      }
      return session;
    },
  },
});
