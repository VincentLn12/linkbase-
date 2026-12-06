import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['**/*.test.ts'],
    exclude: ['node_modules/**', '.next/**', '.agents/**'],
    alias: {
      // Mirrors the `@/*` alias in tsconfig.json.
      '@/': new URL('./', import.meta.url).pathname,
    },
  },
});
