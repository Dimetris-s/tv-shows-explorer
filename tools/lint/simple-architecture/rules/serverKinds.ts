import path from 'node:path';

import { defineRule } from 'vite-plus/lint/plugins';
import type { ESTree } from 'vite-plus/lint/plugins';

import { isInside, serverSrcOf } from '../paths.ts';

const ROUTE_PART_DIRS = new Set(['schemas', 'utils']);

type Statement = ESTree.Statement | ESTree.Directive | ESTree.ModuleDeclaration;
type Expression = ESTree.Expression | null | undefined;

const exportedValuesOf = (body: Statement[]) =>
  body.flatMap((statement) => {
    if (statement.type !== 'ExportNamedDeclaration' || statement.exportKind === 'type') return [];
    const { declaration } = statement;
    if (declaration?.type !== 'VariableDeclaration') return [];
    return declaration.declarations.map((d) => d.init);
  });

const isReexportOnly = (body: Statement[]) =>
  body.every(
    (statement) => statement.type === 'ExportNamedDeclaration' && statement.source !== null,
  );

const innermostCallTarget = (expression: Expression): Expression => {
  let current = expression;
  while (current?.type === 'CallExpression' && current.callee.type === 'MemberExpression') {
    current = current.callee.object;
  }
  return current;
};

const isHonoApp = (expression: Expression) => {
  const target = innermostCallTarget(expression);
  return (
    target?.type === 'NewExpression' &&
    target.callee.type === 'Identifier' &&
    target.callee.name === 'Hono'
  );
};

const isCreateMiddlewareCall = (expression: Expression) =>
  expression?.type === 'CallExpression' &&
  expression.callee.type === 'Identifier' &&
  expression.callee.name === 'createMiddleware';

const isMiddleware = (expression: Expression) =>
  isCreateMiddlewareCall(expression) ||
  (expression?.type === 'ArrowFunctionExpression' && expression.body.type === 'CallExpression');

export const serverKinds = defineRule({
  meta: {
    type: 'problem',
    docs: {
      description:
        'Server folders hold one kind of file: routes in routes/, middleware in middleware/.',
    },
    messages: {
      route:
        'В `routes/` лежат только роуты: файл должен экспортировать `new Hono()`. Общие части роутов — `middleware/`, `utils/`, `types/`; приватные части одного роута — `routes/<name>/schemas/` и `routes/<name>/utils/`.',
      routeIndex:
        "`index.ts` роута — только реэкспорт: `export { {{name}} } from './{{name}}.ts';`.",
      routePart:
        'Приватные части роута `{{name}}` раскладываются по видам: zod-схемы — `routes/{{name}}/schemas/`, утилиты — `routes/{{name}}/utils/`. Рядом с `{{name}}.ts` — только `index.ts`.',
      middleware:
        'В `middleware/` лежат только middleware: экспорт — `createMiddleware(...)` или фабрика, возвращающая middleware. Утилиты — в `utils/`, типы — в `types/`.',
      middlewareFlat: 'Папка `middleware/` плоская: один файл — один middleware.',
    },
  },
  createOnce(context) {
    return {
      Program(node) {
        const { filename, cwd } = context;
        const serverSrc = serverSrcOf(cwd);
        const routesDir = path.join(serverSrc, 'routes');
        const middlewareDir = path.join(serverSrc, 'middleware');
        const values = exportedValuesOf(node.body);

        if (isInside(filename, routesDir)) {
          const parts = path.relative(routesDir, filename).split(path.sep);
          const [owner, file] = parts;
          if (parts.length === 1) {
            if (!values.some(isHonoApp)) context.report({ node, messageId: 'route' });
            return;
          }
          if (parts.length === 2 && file === 'index.ts') {
            if (!isReexportOnly(node.body)) {
              context.report({ node, messageId: 'routeIndex', data: { name: owner } });
            }
            return;
          }
          if (parts.length === 2 && file === `${owner}.ts`) {
            if (!values.some(isHonoApp)) context.report({ node, messageId: 'route' });
            return;
          }
          if (!ROUTE_PART_DIRS.has(file ?? '')) {
            context.report({ node, messageId: 'routePart', data: { name: owner } });
          }
          return;
        }

        if (isInside(filename, middlewareDir)) {
          if (path.dirname(filename) !== middlewareDir) {
            context.report({ node, messageId: 'middlewareFlat' });
            return;
          }
          if (values.length === 0 || !values.every(isMiddleware)) {
            context.report({ node, messageId: 'middleware' });
          }
        }
      },
    };
  },
});
