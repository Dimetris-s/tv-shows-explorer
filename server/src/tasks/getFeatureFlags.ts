import type { FeatureFlags } from '#contract/index.ts';
import { featureFlags } from '#stores/featureFlags.ts';

export const getFeatureFlags = (): FeatureFlags => featureFlags.values;
