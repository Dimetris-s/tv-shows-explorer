export const FEATURE_FLAG_VALUES = {
  showCardDesign: ['classic', 'ticket'],
} as const;

export type FeatureFlagName = keyof typeof FEATURE_FLAG_VALUES;

export type FeatureFlags = {
  [Name in FeatureFlagName]: (typeof FEATURE_FLAG_VALUES)[Name][number];
};

export type FeatureFlagValue = FeatureFlags[FeatureFlagName];

export const DEFAULT_FEATURE_FLAGS: FeatureFlags = {
  showCardDesign: 'classic',
};
