import { describe, expect, it } from 'vitest';

import { LINK_TITLE_MAX, linkInputSchema } from './link';

const validUrl = 'https://example.com';

function fieldErrors(input: unknown) {
  const result = linkInputSchema.safeParse(input);
  return result.success ? {} : result.error.flatten().fieldErrors;
}

describe('linkInputSchema', () => {
  describe('title', () => {
    it('accepts 1 and 100 characters', () => {
      expect(linkInputSchema.safeParse({ title: 'a', url: validUrl }).success).toBe(true);
      expect(linkInputSchema.safeParse({ title: 'a'.repeat(LINK_TITLE_MAX), url: validUrl }).success).toBe(true);
    });

    it('trims the title', () => {
      expect(linkInputSchema.parse({ title: '  My podcast  ', url: validUrl }).title).toBe('My podcast');
    });

    it.each(['', '   '])('rejects an empty title (%j)', (title) => {
      expect(fieldErrors({ title, url: validUrl }).title).toContain('Enter a title');
    });

    it('rejects 101 characters', () => {
      expect(fieldErrors({ title: 'a'.repeat(LINK_TITLE_MAX + 1), url: validUrl }).title).toContain(
        'Title must be 100 characters or fewer',
      );
    });

    it('rejects a missing title', () => {
      expect(fieldErrors({ url: validUrl }).title).toBeDefined();
    });
  });

  describe('url', () => {
    it.each([
      'https://example.com',
      'http://example.com',
      'https://www.youtube.com/watch?v=abc123',
      'https://sub.example.co.uk/path#frag',
      'HTTPS://EXAMPLE.COM',
    ])('accepts %s', (url) => {
      expect(linkInputSchema.safeParse({ title: 'Link', url }).success).toBe(true);
    });

    it('trims the URL', () => {
      expect(linkInputSchema.parse({ title: 'Link', url: '  https://example.com  ' }).url).toBe(
        'https://example.com',
      );
    });

    it.each(['example.com', 'www.example.com', 'ftp://example.com', 'javascript:alert(1)', 'data:text/html,hi', 'mailto:a@b.co'])(
      'asks for http or https on %s',
      (url) => {
        expect(fieldErrors({ title: 'Link', url }).url).toContain('Include http:// or https://');
      },
    );

    it.each(['https://', 'https://exa mple.com', 'http://localhost'])('rejects the malformed URL %s', (url) => {
      expect(fieldErrors({ title: 'Link', url }).url).toContain('Enter a valid URL');
    });

    it.each(['', '   '])('rejects an empty URL (%j)', (url) => {
      expect(fieldErrors({ title: 'Link', url }).url).toContain('Enter a URL');
    });

    it('rejects a URL over 2048 characters', () => {
      const url = `https://example.com/${'a'.repeat(2048)}`;
      expect(fieldErrors({ title: 'Link', url }).url).toContain('That URL is too long');
    });
  });
});
