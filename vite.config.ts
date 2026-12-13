import { fileURLToPath, URL } from 'node:url';

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, lazyPlugins } from 'vite-plus';

export default defineConfig({
  resolve: {
    alias: [
      { find: /^cn$/, replacement: fileURLToPath(new URL('./src/lib/cn.ts', import.meta.url)) },
      { find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url)) },
    ],
  },
  server: {
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
  fmt: {
    singleQuote: true,
    semi: true,
    trailingComma: 'all',
    printWidth: 100,
    ignorePatterns: ['pnpm-lock.yaml'],
  },
  lint: {
    plugins: ['eslint', 'react', 'typescript', 'oxc', 'import'],
    categories: {
      correctness: 'error',
      suspicious: 'warn',
    },
    rules: {
      'react/rules-of-hooks': 'error',
      'react/exhaustive-deps': 'warn',
      'react/only-export-components': ['warn', { allowConstantExport: true }],
      'react/react-in-jsx-scope': 'off',

      'typescript/consistent-type-imports': ['error', { prefer: 'type-imports' }],
      'typescript/no-explicit-any': 'error',
      'typescript/no-floating-promises': 'error',
      'typescript/no-misused-promises': 'error',

      'import/no-cycle': 'error',
      'import/no-duplicates': 'error',
      'import/no-self-import': 'error',
      'import/no-unassigned-import': ['warn', { allow: ['**/*.css'] }],

      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-nested-ternary': 'error',

      'vite-plus/prefer-vite-plus-imports': 'error',
    },
    overrides: [
      {
        files: ['src/**/*.ts', 'src/**/*.tsx'],
        rules: {
          'max-lines': ['error', { max: 120, skipBlankLines: true, skipComments: true }],
          'import/no-default-export': 'error',
          'simple-architecture/file-naming': 'error',
          'simple-architecture/presenter-usage': 'error',
          'simple-architecture/presenter-shape': 'error',
          'simple-architecture/utils-shape': 'error',
          'simple-architecture/pure-view': 'error',
          'simple-architecture/encapsulated-imports': 'error',
          'simple-architecture/logic-scope': 'error',
          'simple-architecture/server-boundary': 'error',
          'simple-architecture/front-layers': 'error',
          'simple-architecture/lib-modules': 'error',
          'no-restricted-imports': [
            'error',
            {
              paths: [
                {
                  name: 'wouter',
                  message:
                    'Роутер подключён через адаптер: импортируй useNavigate и usePathname из @/lib/router.',
                },
              ],
            },
          ],
        },
      },
      {
        files: ['src/lib/utils.ts'],
        rules: {
          'simple-architecture/utils-shape': 'off',
        },
      },
      {
        files: ['src/lib/router/**'],
        rules: {
          'no-restricted-imports': 'off',
        },
      },
      {
        files: ['server/src/**/*.ts'],
        rules: {
          'max-lines': ['error', { max: 120, skipBlankLines: true, skipComments: true }],
          'import/no-default-export': 'error',
          'simple-architecture/server-layers': 'error',
          'simple-architecture/server-kinds': 'error',
          'simple-architecture/utils-shape': 'error',
          'simple-architecture/lib-modules': 'error',
        },
      },
      {
        files: ['src/**/tasks/**', 'server/src/tasks/**'],
        rules: {
          'simple-architecture/framework-free-tasks': 'error',
          'simple-architecture/task-shape': 'error',
        },
      },
      {
        files: ['src/main.tsx'],
        rules: {
          'simple-architecture/file-naming': 'off',
          'simple-architecture/pure-view': 'off',
        },
      },
      {
        files: ['src/components/ui/**'],
        rules: {
          'react/only-export-components': 'off',
          'max-lines': 'off',
          'typescript/no-unsafe-type-assertion': 'off',
          'simple-architecture/file-naming': 'off',
          'simple-architecture/pure-view': 'off',
        },
      },
    ],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    jsPlugins: [
      {
        name: 'vite-plus',
        specifier: 'vite-plus/oxlint-plugin',
      },
      {
        name: 'simple-architecture',
        specifier: './tools/lint/simple-architecture/index.ts',
      },
    ],
  },
  plugins: lazyPlugins(() => [react(), tailwindcss()]),
});
