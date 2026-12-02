import type { FeatureFlagName, FeatureFlags } from '@tv/server/contract';
import { useSyncExternalStore } from 'react';

import { getFlagsSnapshot, subscribeToFlags } from '../core/flagsStream';

export const useFeatureFlag = <Name extends FeatureFlagName>(
  name: Name,
): FeatureFlags[Name] | null =>
  useSyncExternalStore(subscribeToFlags, () => getFlagsSnapshot()?.[name] ?? null);
