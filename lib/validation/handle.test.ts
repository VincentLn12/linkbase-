import { describe, expect, it } from 'vitest';

import { RESERVED_HANDLES, handleSchema } from './handle';

function errorMessages(input: unknown): string[] {
  const result = handleSchema.safeParse(input);
  return result.success ? [] : result.error.issues.map((issue) => issue.message);
}

describe('handleSchema', () => {
  describe('valid handles', () => {
    it.each(['maya', 'maya_01', 'ma-ya', 'maya-roams_01', 'a1b', '007', 'a_b', 'x'.repeat(30)])('accepts %s', (input) => {
      expect(handleSchema.safeParse(input).success).toBe(true);
    });

    it('trims whitespace and lowercases the result', () => {
      const result = handleSchema.safeParse('  MaYa_01  ');
      expect(result.success).toBe(true);
      expect(result.data).toBe('maya_01');
    });
  });

  describe('length', () => {
    it('rejects 2 characters', () => {
      expect(errorMessages('ab')).toContain('Handle must be at least 3 characters');
    });

    it('accepts exactly 3 and exactly 30 characters', () => {
      expect(handleSchema.safeParse('abc').success).toBe(true);
      expect(handleSchema.safeParse('a'.repeat(30)).success).toBe(true);
    });

    it('rejects 31 characters', () => {
      expect(errorMessages('a'.repeat(31))).toContain('Handle must be 30 characters or fewer');
    });

    it('rejects an empty string and whitespace only', () => {
      expect(handleSchema.safeParse('').success).toBe(false);
      expect(handleSchema.safeParse('     ').success).toBe(false);
    });
  });

  describe('characters', () => {
    it.each(['_maya', '-maya'])('rejects a leading %s', (input) => {
      expect(errorMessages(input)).toContain('Handle must start with a letter or number');
    });

    it.each(['Maya!', 'ma ya', 'ma.ya', 'maya@home', 'มายา', 'mäya', 'ma/ya'])(
      'rejects %s',
      (input) => {
        expect(errorMessages(input)).toContain('Use only lowercase letters, numbers, hyphens, and underscores');
      },
    );
  });

  describe('reserved handles', () => {
    it.each(['admin', 'api', 'dashboard', 'user', 'signin'])('rejects %s', (input) => {
      expect(errorMessages(input)).toContain('That handle is not available');
    });

    it('rejects reserved words in any case and with surrounding spaces', () => {
      expect(handleSchema.safeParse('ADMIN').success).toBe(false);
      expect(handleSchema.safeParse('  Admin ').success).toBe(false);
    });

    it('accepts a reserved word with extra characters', () => {
      expect(handleSchema.safeParse('admin1').success).toBe(true);
      expect(handleSchema.safeParse('my_admin').success).toBe(true);
    });

    it('keeps every reserved word lowercase so the lowercase check can match it', () => {
      for (const word of RESERVED_HANDLES) {
        expect(word).toBe(word.toLowerCase());
      }
    });
  });

  describe('non-string input', () => {
    it.each([undefined, null, 42, {}, ['maya']])('rejects %s', (input) => {
      expect(handleSchema.safeParse(input).success).toBe(false);
    });
  });
});
