import tseslint from 'typescript-eslint';
import prettierPlugin from 'eslint-plugin-prettier';
import prettierConfig from 'eslint-config-prettier';
import angularPlugin from '@angular-eslint/eslint-plugin';
import angularTemplatePlugin from '@angular-eslint/eslint-plugin-template';
import angularParser from '@angular-eslint/template-parser';
import unusedImports from "eslint-plugin-unused-imports";

/** @type {import("@eslint/type-utils").FlatConfig[]} */
export default [
  {
    ignores: ['dist', 'node_modules'],
  },
  {
    files: ['**/*.enum.ts'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: ['./tsconfig.json'],
        tsconfigRootDir: process.cwd(),
        sourceType: 'module',
      },
    },
    rules: {
      '@typescript-eslint/no-unused-vars': 'off',
    },
  },
  // TypeScript files (src/**/*.ts)
  {
    files: ['**/*.ts'],
    ignores: ['**/*.enum.ts', '**/main.ts'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: ['./tsconfig.json'],
        tsconfigRootDir: process.cwd(),
        sourceType: 'module',
      },
    },
    plugins: {
      '@angular-eslint': angularPlugin,
      prettier: prettierPlugin,
      'unused-imports': unusedImports
    },
    rules: {
      ...angularPlugin.configs.recommended.rules,
      'prettier/prettier': 'error',
      'no-console': 'error',
      // 'no-unused-vars': ['error', { vars: 'all', args: 'after-used', ignoreRestSiblings: false }],
      '@angular-eslint/prefer-inject': 'off',
      '@angular-eslint/prefer-standalone': 'off',
      'unused-imports/no-unused-imports': 'error'
    },
  },
  // HTML templates (inline or external)
  {
    files: ['**/*.html'],
    languageOptions: {
      parser: angularParser,
    },
    plugins: {
      '@angular-eslint/template': angularTemplatePlugin,
    },
    rules: {
      ...angularTemplatePlugin.configs.recommended.rules,
    },
  },
  // Disable conflicting rules from ESLint core when using Prettier
  prettierConfig,
];
