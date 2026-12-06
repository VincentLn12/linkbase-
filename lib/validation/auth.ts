import { z } from 'zod';

const MAX_PASSWORD_BYTES = 72; // bcrypt ignores everything after 72 bytes

const email = z
  .string()
  .trim()
  .toLowerCase()
  .max(254, 'Email is too long')
  .pipe(z.email('Enter a valid email address'));

export const signUpSchema = z.object({
  name: z.string().trim().min(1, 'Enter your name').max(80, 'Name must be 80 characters or fewer'),
  email,
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .refine((value) => new TextEncoder().encode(value).length <= MAX_PASSWORD_BYTES, {
      error: 'Password is too long',
    }),
});

export const signInSchema = z.object({
  email,
  password: z.string().min(1, 'Enter your password'),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
