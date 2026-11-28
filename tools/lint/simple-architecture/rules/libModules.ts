import path from 'node:path';

import { defineRule } from 'vite-plus/lint/plugins';

import { isInside, resolveSpecifier, serverSrcOf, srcRootOf } from '../paths.ts';
import { REACT_PACKAGE } from './frameworkFreeTasks.ts';

const LIB_DIR = 'lib';
const CORE_DIR = 'core';
const ADAPTERS_DIR = 'adapters';
const INDEX_FILES = ['index', 'index.ts'];

type LibLocation = { moduleDir: string; inner: string[] };

const locate = (file: string, cwd: string): LibLocation | null => {
  for (const root of [srcRootOf(cwd), serverSrcOf(cwd)]) {
    const libDir = path.join(root, LIB_DIR);
    if (!isInside(file, libDir)) continue;
    const [name = '', ...inner] = path.relative(libDir, file).split(path.sep);
    return { moduleDir: path.join(libDir, name), inner };
  }
  return null;
};

const isPublicEntry = ({ inner }: LibLocation) =>
  inner.length === 0 || (inner.length === 1 && INDEX_FILES.includes(inner[0] ?? ''));

export const libModules = defineRule({
  meta: {
    type: 'problem',
    docs: { description: 'Lib modules expose an index and keep their core framework-free.' },
    messages: {
      index:
        'Импорт мимо `index` модуля: `{{specifier}}`. Снаружи модуля `{{module}}` импортируй сам модуль, его публичный интерфейс.',
      coreReact:
        '`core/` модуля не зависит от React: импорт `{{specifier}}` запрещён. Интеграция с React — работа `adapters/`.',
      coreAdapters:
        '`core/` не импортирует `adapters/`: адаптеры зависят от ядра, а не наоборот (`{{specifier}}`).',
    },
  },
  createOnce(context) {
    return {
      ImportDeclaration(node) {
        const { filename, cwd } = context;
        const specifier = node.source.value;
        const own = locate(filename, cwd);
        const isCore = own?.inner[0] === CORE_DIR;

        if (isCore && REACT_PACKAGE.test(specifier)) {
          context.report({ node, messageId: 'coreReact', data: { specifier } });
          return;
        }

        const resolved = resolveSpecifier(specifier, filename, cwd);
        const target = resolved ? locate(resolved, cwd) : null;
        if (!target) return;

        const isSameModule = own?.moduleDir === target.moduleDir;
        if (isSameModule && isCore && target.inner[0] === ADAPTERS_DIR) {
          context.report({ node, messageId: 'coreAdapters', data: { specifier } });
        } else if (!isSameModule && !isPublicEntry(target)) {
          const module = path.basename(target.moduleDir).replace(/\.ts$/, '');
          context.report({ node, messageId: 'index', data: { specifier, module } });
        }
      },
    };
  },
});
