import js from '@eslint/js';
import tsParser from '@typescript-eslint/parser';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import prettier from 'eslint-config-prettier';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import query from '@tanstack/eslint-plugin-query';
import checkFile from 'eslint-plugin-check-file';

export default [
  {
    ignores: ['node_modules/', 'dist/', 'build/', '.husky/', 'public/', '/tests/', '**/dist'],
  },

  js.configs.recommended,

  {
    files: ['**/*.{jsx,tsx}'],
    plugins: {
      react,
      'react-hooks': reactHooks,
      'jsx-a11y': jsxA11y,
      '@tanstack/query': query,
    },
    languageOptions: {
        parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
        "react-hooks/rules-of-hooks": "error",
        "react-hooks/exhaustive-deps": "warn",
        ...jsxA11y.configs.recommended.rules,
    }
  },
  {
    files: ['**/*.{js,ts,jsx,tsx}'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: 2021,
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      '@typescript-eslint': tsPlugin,

    },
    rules: {
      ...prettier.rules,
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_' },
      ],
      'no-console': 'off',
    },
  },
  {
      files: ["frontend/src/**/*", "backend/src/**/*"],
      ignores: ["**/tests/**"],
      plugins: {
        "check-file": checkFile,
      },
      rules: {
        "check-file/filename-naming-convention":
        [
          "error",
          { "**/*.{jsx,tsx}": "PASCAL_CASE",
            '**/*.{js,ts}': 'CAMEL_CASE',
           }
        ],
        'check-file/folder-naming-convention': [
        'error',
        {
          'src/*/': 'CAMEL_CASE',
        },
      ]}
    },
];
