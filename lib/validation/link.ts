import { z } from 'zod';

export const LINK_TITLE_MAX = 100;
export const LINK_URL_MAX = 2048;

const titleSchema = z
  .string({ error: 'Enter a title' })
  .trim()
  .min(1, 'Enter a title')
  .max(LINK_TITLE_MAX, `Title must be ${LINK_TITLE_MAX} characters or fewer`);

const urlSchema = z
  .string({ error: 'Enter a URL' })
  .trim()
  .min(1, 'Enter a URL')
  .max(LINK_URL_MAX, 'That URL is too long')
  // Only web links: blocks javascript:, data: and other schemes that could run code.
  .refine((value) => /^https?:\/\//i.test(value), { error: 'Include http:// or https://' })
  .pipe(z.url({ protocol: /^https?$/, hostname: z.regexes.domain, error: 'Enter a valid URL' }));

/** Shared by createLink and updateLink, so add and edit follow the same rules. */
export const linkInputSchema = z.object({
  title: titleSchema,
  url: urlSchema,
});

export type LinkInput = z.infer<typeof linkInputSchema>;
