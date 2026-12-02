import type { FeatureFlags } from '#contract/index.ts';
import { subscribe } from '#lib/pubsub/index.ts';
import { FEATURE_FLAGS_TOPIC } from '#stores/featureFlags.ts';

import { getFeatureFlags } from './getFeatureFlags.ts';

export const subscribeToFeatureFlags = (listener: (flags: FeatureFlags) => void) =>
  subscribe(FEATURE_FLAGS_TOPIC, () => listener(getFeatureFlags()));
