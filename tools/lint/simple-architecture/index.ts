import { definePlugin } from 'vite-plus/lint/plugins';

import { encapsulatedImports } from './rules/encapsulatedImports.ts';
import { fileNaming } from './rules/fileNaming.ts';
import { frontLayers } from './rules/frontLayers.ts';
import { frameworkFreeTasks } from './rules/frameworkFreeTasks.ts';
import { libModules } from './rules/libModules.ts';
import { logicScope } from './rules/logicScope.ts';
import { presenterShape } from './rules/presenterShape.ts';
import { presenterUsage } from './rules/presenterUsage.ts';
import { pureView } from './rules/pureView.ts';
import { serverBoundary } from './rules/serverBoundary.ts';
import { serverKinds } from './rules/serverKinds.ts';
import { serverLayers } from './rules/serverLayers.ts';
import { taskShape } from './rules/taskShape.ts';
import { utilsShape } from './rules/utilsShape.ts';

const plugin = definePlugin({
  meta: { name: 'simple-architecture' },
  rules: {
    'file-naming': fileNaming,
    'presenter-usage': presenterUsage,
    'presenter-shape': presenterShape,
    'pure-view': pureView,
    'encapsulated-imports': encapsulatedImports,
    'logic-scope': logicScope,
    'framework-free-tasks': frameworkFreeTasks,
    'front-layers': frontLayers,
    'lib-modules': libModules,
    'task-shape': taskShape,
    'utils-shape': utilsShape,
    'server-boundary': serverBoundary,
    'server-layers': serverLayers,
    'server-kinds': serverKinds,
  },
});

export default plugin;
