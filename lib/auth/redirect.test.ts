import { describe, expect, it } from 'vitest';

import { getSafeRedirect } from './redirect';

const ORIGIN = 'https://linkbase.test';

describe('getSafeRedirect', () => {
  describe('same-origin destinations', () => {
    it('keeps a relative path', () => {
      expect(getSafeRedirect('/dashboard/links', ORIGIN)).toBe('/dashboard/links');
    });

    it('keeps the query string', () => {
      expect(getSafeRedirect('/dashboard?tab=links', ORIGIN)).toBe('/dashboard?tab=links');
    });

    it('turns an absolute same-origin URL into a relative path', () => {
      expect(getSafeRedirect(`${ORIGIN}/dashboard/links?x=1`, ORIGIN)).toBe('/dashboard/links?x=1');
    });

    it('drops the hash', () => {
      expect(getSafeRedirect('/dashboard#top', ORIGIN)).toBe('/dashboard');
    });
  });

  describe('other origins', () => {
    it.each([
      'https://evil.example/dashboard',
      'http://linkbase.test/dashboard',
      'https://linkbase.test.evil.example/',
      '//evil.example/dashboard',
      '/\\evil.example',
      'javascript:alert(1)',
      'data:text/html,hi',
    ])('falls back to the dashboard for %s', (value) => {
      expect(getSafeRedirect(value, ORIGIN)).toBe('/dashboard');
    });
  });

  describe('auth pages', () => {
    it.each(['/sign-in', '/sign-in?callbackUrl=%2Fdashboard', '/sign-up', '/sign-up?handle=maya'])(
      'sends %s to the dashboard',
      (value) => {
        expect(getSafeRedirect(value, ORIGIN)).toBe('/dashboard');
      },
    );

    it('does not treat a similar path as an auth page', () => {
      expect(getSafeRedirect('/choose-handle', ORIGIN)).toBe('/choose-handle');
    });
  });

  describe('missing or invalid values', () => {
    it.each([undefined, null, '', 42, {}, ['/dashboard']])(
      'falls back to the dashboard for %s',
      (value) => {
        expect(getSafeRedirect(value, ORIGIN)).toBe('/dashboard');
      },
    );

    it('falls back when the origin is not a valid base URL', () => {
      expect(getSafeRedirect('/dashboard/links', 'not a url')).toBe('/dashboard');
    });
  });
});
