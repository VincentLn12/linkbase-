import bcrypt from 'bcryptjs';

const COST = 12;

// A valid hash of a throwaway string. Comparing against it when the email is unknown
// keeps response time the same, so timing doesn't reveal which emails have accounts.
const TIMING_EQUALIZER_HASH = '$2b$12$FAXfRjnpiZ4TO6jsEISbduoS3tsFZi3HX4nOi0k7vtDZUfP4QEJxK';

export function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, COST);
}

/** Pass `null` when no user was found. It still does the work and always returns false. */
export async function verifyPassword(password: string, hash: string | null): Promise<boolean> {
  const matches = await bcrypt.compare(password, hash ?? TIMING_EQUALIZER_HASH);
  return hash !== null && matches;
}
