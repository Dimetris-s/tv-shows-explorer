import { DEFAULT_FEATURE_FLAGS } from '#types/featureFlags.ts';
import type { FeatureFlags } from '#types/featureFlags.ts';

export const FEATURE_FLAGS_TOPIC = 'featureFlags';

export const featureFlags: { values: FeatureFlags } = { values: DEFAULT_FEATURE_FLAGS };
