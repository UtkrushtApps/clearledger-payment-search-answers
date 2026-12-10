import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
  resolve: {
    alias: {
      '@clearledger/shared': path.resolve('./shared/src/index.ts')
    }
  },
  test: {
    include: ['api/src/**/*.test.ts', 'web/src/**/*.test.tsx'],
    environmentMatchGlobs: [['web/src/**/*.test.tsx', 'jsdom']],
    setupFiles: ['./web/src/testSetup.ts'],
    pool: 'forks',
    poolOptions: { forks: { singleFork: true } }
  }
});
