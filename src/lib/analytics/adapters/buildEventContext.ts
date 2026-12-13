import type { AnalyticsContext, Viewport } from '@tv/server/contract';

import { getFeatureFlag } from '@/lib/featureFlags';

const TABLET_MIN_WIDTH = 768;
const DESKTOP_MIN_WIDTH = 1024;

const detectViewport = (width: number): Viewport => {
  if (width >= DESKTOP_MIN_WIDTH) return 'desktop';
  if (width >= TABLET_MIN_WIDTH) return 'tablet';
  return 'mobile';
};

export const buildEventContext = (): AnalyticsContext => ({
  path: window.location.pathname,
  cardDesign: getFeatureFlag('showCardDesign'),
  viewport: detectViewport(window.innerWidth),
});
