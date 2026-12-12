import path from 'node:path';

import { defineRule } from 'vite-plus/lint/plugins';
import type { ESTree } from 'vite-plus/lint/plugins';

import { ownerOfSegment, resolveSpecifier } from '../paths.ts';
import { REACT_PACKAGE } from './frameworkFreeTasks.ts';

const UTILS_DIR = 'utils';
const DUMP_NAMES = new Set(['utils', 'util', 'helpers', 'helper', 'common', 'misc', 'shared']);
const HOOK_NAME = /^use[A-Z]/;

type Statement = ESTree.Statement | ESTree.Directive | ESTree.ModuleDeclaration;

const valueExportsOf = (body: Statement[]) =>
  body.flatMap((statement) => {
    if (statement.type !== 'ExportNamedDeclaration' || statement.exportKind === 'type') return [];
    const { declaration } = statement;
    if (declaration?.type === 'VariableDeclaration') {
      return declaration.declarations.flatMap((d) =>
        d.id.type === 'Identifier' ? [d.id.name] : [],
      );
    }
    if (declaration?.type === 'FunctionDeclaration' && declaration.id) return [declaration.id.name];
    return [];
  });

export const utilsShape = defineRule({
  meta: {
    type: 'problem',
    docs: { description: 'Utilities live one function per file, without dump files.' },
    messages: {
      dump: 'Файл `{{file}}` — свалка утилит. Одна функция — один файл с именем функции (`findNextItem.ts`), а несколько функций с одной целью — файл с существительным по смыслу (`currentTab.ts`).',
      barrel:
        'У папки `utils/` нет barrel: утилита импортируется напрямую (`./utils/formatYears`).',
      tsx: 'Утилита — это `.ts` без отображения, а не `.tsx`.',
      hook: 'Утилита — обычная функция, а не хук (`{{name}}`). Вспомогательный хук лежит в `logic/` или `src/hooks/`.',
      react: 'Утилита не зависит от React: из `{{specifier}}` можно импортировать только типы.',
      name: 'Единственная функция файла `{{file}}` должна называться как файл: `{{stem}}` (сейчас `{{name}}`).',
    },
  },
  createOnce(context) {
    return {
      Program(node) {
        const { filename } = context;
        const file = path.basename(filename);
        const stem = file.replace(/\.tsx?$/, '');
        if (DUMP_NAMES.has(stem.toLowerCase())) {
          context.report({ node, messageId: 'dump', data: { file } });
          return;
        }
        if (ownerOfSegment(path.dirname(filename), UTILS_DIR) === null) return;
        if (/\.test\.tsx?$/.test(file)) return;
        if (file.endsWith('.tsx')) {
          context.report({ node, messageId: 'tsx' });
          return;
        }
        if (stem === 'index') {
          context.report({ node, messageId: 'barrel' });
          return;
        }
        if (HOOK_NAME.test(stem)) {
          context.report({ node, messageId: 'hook', data: { name: stem } });
          return;
        }
        const exports = valueExportsOf(node.body);
        const [only] = exports;
        if (exports.length === 1 && only !== stem) {
          context.report({ node, messageId: 'name', data: { file, stem, name: only } });
        }
      },
      ImportDeclaration(node) {
        const { filename, cwd } = context;
        if (ownerOfSegment(path.dirname(filename), UTILS_DIR) === null) return;
        if (node.importKind === 'type') return;
        const specifier = node.source.value;
        const resolved = resolveSpecifier(specifier, filename, cwd);
        const isHook = resolved !== null && HOOK_NAME.test(path.basename(resolved));
        if (REACT_PACKAGE.test(specifier) || isHook) {
          context.report({ node, messageId: 'react', data: { specifier } });
        }
      },
    };
  },
});
