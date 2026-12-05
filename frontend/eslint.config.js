import prettier from "eslint-config-prettier";
import js from '@eslint/js';
import { includeIgnoreFile } from '@eslint/compat';
import svelte from 'eslint-plugin-svelte';
import globals from 'globals';
import { fileURLToPath } from 'node:url';
import ts from 'typescript-eslint';
const gitignorePath = fileURLToPath(new URL("./.gitignore", import.meta.url));

export default ts.config(
  includeIgnoreFile(gitignorePath),
  js.configs.recommended,
  ...ts.configs.recommended,
  ...svelte.configs["flat/recommended"],
  prettier,
  ...svelte.configs['flat/prettier'],
  {
    languageOptions: {
	  globals: {
	    ...globals.browser,
	    ...globals.node
	  }
	}
  },
  {
    files: ["**/*.svelte", "**/*.svelte.ts"],

    languageOptions: {
	  parserOptions: {
	    parser: ts.parser
	  }
	}
  },
  {
    rules: {
      // TypeScript already reports undefined names, and no-undef does not understand
      // type-only names such as Svelte's generics="T" (typescript-eslint recommends this).
      'no-undef': 'off',
      // Allow intentionally unused placeholders like `_` in `{#each items as _, i}`.
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }
      ],
      // resolve() only matters when the app is served under a base path, which this site
      // is not; the rule would also flag every external link. goto() etc. stay checked.
      'svelte/no-navigation-without-resolve': ['error', { ignoreLinks: true }]
    }
  }
);
