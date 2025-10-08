module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: './tsconfig.json',
  },
  plugins: ['@typescript-eslint', 'testing-library', 'vitest-globals'],
  extends: [
    'next/core-web-vitals',
    'plugin:@typescript-eslint/recommended',
    'plugin:testing-library/react',
    'plugin:vitest-globals/recommended',
    'prettier',
  ],
  env: {
    browser: true,
    es2021: true,
  },
  settings: {
    next: {
      rootDir: ['.'],
    },
  },
  rules: {
    '@typescript-eslint/explicit-module-boundary-types': 'off',
    '@typescript-eslint/no-misused-promises': ['error', { checksVoidReturn: { attributes: false } }],
    'testing-library/no-render-in-setup': 'off'
  },
  overrides: [
    {
      files: ['tests/**/*.{test,spec}.ts?(x)'],
      env: {
        'vitest-globals/env': true,
      },
    },
  ],
};
