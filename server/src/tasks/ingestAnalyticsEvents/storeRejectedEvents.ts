import { REJECTED_EVENTS_LIMIT, rejectedEvents } from '#stores/rejectedEvents.ts';
import type { AnalyticsActor, InvalidEvent } from '#types/analyticsActor.ts';

export const storeRejectedEvents = (
  invalidEvents: InvalidEvent[],
  actor: AnalyticsActor,
  at: number,
) => {
  rejectedEvents.list.push(...invalidEvents.map((event) => ({ ...event, at, actor })));
  const overflow = rejectedEvents.list.length - REJECTED_EVENTS_LIMIT;
  if (overflow > 0) rejectedEvents.list.splice(0, overflow);
};
