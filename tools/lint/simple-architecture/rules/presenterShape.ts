import path from 'node:path';

import { defineRule } from 'vite-plus/lint/plugins';
import type { ESTree } from 'vite-plus/lint/plugins';

const PRESENTER_FILE = /^use[A-Za-z0-9]*Presenter\.ts$/;
const FUNCTION_TYPES = new Set(['ArrowFunctionExpression', 'FunctionExpression']);

type Statement = ESTree.Statement | ESTree.Directive | ESTree.ModuleDeclaration;

const declarationOf = (statement: Statement) =>
  statement.type === 'ExportNamedDeclaration' ? statement.declaration : statement;

const helpersOf = (statement: Statement, presenter: string) => {
  const declaration = declarationOf(statement);
  if (declaration?.type === 'FunctionDeclaration') {
    return declaration.id ? [{ node: declaration, name: declaration.id.name }] : [];
  }
  if (declaration?.type !== 'VariableDeclaration') return [];
  return declaration.declarations.flatMap((declarator) => {
    if (declarator.id.type !== 'Identifier' || declarator.id.name === presenter) return [];
    if (!declarator.init || !FUNCTION_TYPES.has(declarator.init.type)) return [];
    return [{ node: declarator, name: declarator.id.name }];
  });
};

export const presenterShape = defineRule({
  meta: {
    type: 'problem',
    docs: { description: 'A presenter file holds only the presenter hook.' },
    messages: {
      helper:
        'В файле презентера только сам презентер. Функцию `{{name}}` вынеси в утилиту `logic/utils/{{name}}.ts` (вспомогательный хук — в `logic/`).',
    },
  },
  createOnce(context) {
    return {
      Program(node) {
        const file = path.basename(context.filename);
        if (!PRESENTER_FILE.test(file)) return;
        const presenter = file.slice(0, -'.ts'.length);
        for (const statement of node.body) {
          for (const helper of helpersOf(statement, presenter)) {
            context.report({ node: helper.node, messageId: 'helper', data: { name: helper.name } });
          }
        }
      },
    };
  },
});
