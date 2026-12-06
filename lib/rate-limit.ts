import { connect } from '@/lib/db/connect';
import { RateLimit } from '@/lib/db/models/rate-limit';

type RateLimitResult = {
  allowed: boolean;
  retryAfterSeconds: number;
};

const DUPLICATE_KEY_ERROR = 11000;

function isDuplicateKeyError(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === DUPLICATE_KEY_ERROR;
}

/**
 * Best-effort client IP from request headers. Only trustworthy behind a proxy that
 * sets `x-forwarded-for` (see docs/security.md).
 */
export function getClientIp(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for');
  return forwarded?.split(',')[0]?.trim() || headers.get('x-real-ip') || 'unknown';
}

/**
 * Fixed-window counter stored in MongoDB, so limits hold across server instances.
 * Each call counts as one attempt.
 */
export async function checkRateLimit(
  key: string,
  limit: number,
  windowSeconds: number,
): Promise<RateLimitResult> {
  await connect();

  const now = new Date();
  const windowEnd = new Date(now.getTime() + windowSeconds * 1000);

  // One atomic upsert: start a new window if the old one ended, otherwise count up.
  const update = [
    {
      $set: {
        count: { $cond: [{ $gt: ['$expiresAt', now] }, { $add: ['$count', 1] }, 1] },
        expiresAt: { $cond: [{ $gt: ['$expiresAt', now] }, '$expiresAt', windowEnd] },
      },
    },
  ];

  const run = () =>
    RateLimit.findOneAndUpdate({ key }, update, {
      upsert: true,
      new: true,
      updatePipeline: true,
    }).lean();

  let counter;
  try {
    counter = await run();
  } catch (error) {
    // Two first requests can race on the upsert. The second one just retries.
    if (!isDuplicateKeyError(error)) {
      throw error;
    }
    counter = await run();
  }

  if (!counter) {
    throw new Error('Rate limit counter was not created');
  }

  return {
    allowed: counter.count <= limit,
    retryAfterSeconds: Math.max(1, Math.ceil((counter.expiresAt.getTime() - now.getTime()) / 1000)),
  };
}
