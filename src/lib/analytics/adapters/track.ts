import type { AnalyticsEvent } from '@tv/server/contract';

import { enqueueEvent } from './analyticsQueue';
import { buildEventContext } from './buildEventContext';

export const track = (event: AnalyticsEvent) =>
  enqueueEvent({
    ...event,
    id: crypto.randomUUID(),
    context: buildEventContext(),
    clientAt: Date.now(),
  });
