import type { FeatureFlagName, FeatureFlags } from '@tv/server/contract';

import { getFlagsSnapshot } from '../core/flagsStream';

export const getFeatureFlag = <Name extends FeatureFlagName>(
  name: Name,
): FeatureFlags[Name] | null => getFlagsSnapshot()?.[name] ?? null;
