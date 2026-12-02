import type { FeatureFlags } from '#contract/index.ts';
import { publish } from '#lib/pubsub/index.ts';
import { FEATURE_FLAGS_TOPIC, featureFlags } from '#stores/featureFlags.ts';
import { FEATURE_FLAG_VALUES } from '#types/featureFlags.ts';
import type { FeatureFlagName, FeatureFlagValue } from '#types/featureFlags.ts';

const isFlagName = (name: string): name is FeatureFlagName =>
  Object.hasOwn(FEATURE_FLAG_VALUES, name);

const isAllowed = (name: FeatureFlagName, value: string): value is FeatureFlagValue =>
  FEATURE_FLAG_VALUES[name].some((allowed) => allowed === value);

export const setFeatureFlag = (name: string, value: string): FeatureFlags | null => {
  if (!isFlagName(name) || !isAllowed(name, value)) return null;
  featureFlags.values = { ...featureFlags.values, [name]: value };
  publish(FEATURE_FLAGS_TOPIC);
  return featureFlags.values;
};
