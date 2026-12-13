import { ANALYTICS_EVENTS_LIMIT, analyticsEvents } from '#stores/analyticsEvents.ts';
import type { AnalyticsActor } from '#types/analyticsActor.ts';
import type { ClientEvent, StoredEvent } from '#types/analyticsEvent.ts';

const toStoredEvent = (
  { clientAt, ...event }: ClientEvent,
  actor: AnalyticsActor,
  clockSkew: number,
): StoredEvent => ({ ...event, at: clientAt + clockSkew, actor });

const dropOldestEvents = () => {
  const overflow = analyticsEvents.list.length - ANALYTICS_EVENTS_LIMIT;
  if (overflow <= 0) return;
  const droppedEvents = analyticsEvents.list.splice(0, overflow);
  droppedEvents.forEach((event) => analyticsEvents.ids.delete(event.id));
};

export const storeEvents = (events: ClientEvent[], actor: AnalyticsActor, clockSkew: number) => {
  const unseenEvents = events.filter((event) => !analyticsEvents.ids.has(event.id));
  unseenEvents.forEach((event) => {
    analyticsEvents.ids.add(event.id);
    analyticsEvents.list.push(toStoredEvent(event, actor, clockSkew));
  });
  analyticsEvents.list.sort((a, b) => a.at - b.at);
  dropOldestEvents();
};
