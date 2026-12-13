import type { AnalyticsEvent } from '@tv/server/contract';

import { track } from './track';

const trackedKeys = new Set<string>();

export const trackOnce = (key: string, event: AnalyticsEvent) => {
  if (trackedKeys.has(key)) return;
  trackedKeys.add(key);
  track(event);
};
