import js from '@eslint/js';
import globals from 'globals';

export default [
  {
    ignores: ['build/**'],
  },
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      globals: {
        ...globals.browser,
        ...globals.webextensions, // covers chrome.* APIs
      },
    },
  },
  {
    files: ['config/**/*.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: globals.node,
    },
  },
];