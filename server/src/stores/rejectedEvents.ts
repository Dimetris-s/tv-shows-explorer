import type { RejectedEvent } from '#types/analyticsActor.ts';

export const REJECTED_EVENTS_LIMIT = 100;

export const rejectedEvents: { list: RejectedEvent[] } = { list: [] };
