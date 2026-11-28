import cloudflare from '@cloudflare/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [cloudflare],
  env: cloudflare.env,
  ignorePatterns: [
    ...(cloudflare.ignorePatterns ?? []),
    '**/.next/**',
    '**/out/**',
    '**/dist/**',
    '**/.turbo/**',
    '**/.wrangler/**',
    '**/next-env.d.ts',
    'packages/eslint-config/**',
    'oxlint.config.ts',
  ],
  rules: {
    // Baseline exemptions for pre-existing code (migrate-oxlint-config baseline)
    'import/consistent-type-specifier-style': 'off',
    'import/no-namespace': 'off',
    'no-console': 'off',
    'react/button-has-type': 'off',
    'typescript/array-type': 'off',
    'typescript/consistent-type-imports': 'off',
    'typescript/no-import-type-side-effects': 'off',
    'unicorn/numeric-separators-style': 'off',
  },
  overrides: [
    {
      files: ['apps/web3-app/src/components/**'],
      rules: {
        'typescript/no-floating-promises': 'off',
      },
    },
  ],
});
