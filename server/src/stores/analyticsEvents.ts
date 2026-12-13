import type { StoredEvent } from '#types/analyticsEvent.ts';

export const ANALYTICS_EVENTS_LIMIT = 10_000;

export const analyticsEvents: { list: StoredEvent[]; ids: Set<string> } = {
  list: [],
  ids: new Set(),
};
