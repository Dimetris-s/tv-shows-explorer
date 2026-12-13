import type { AnalyticsVisit, TimelineEvent } from '#contract/index.ts';
import type { StoredEvent } from '#types/analyticsEvent.ts';

const VISIT_GAP_MS = 30 * 60 * 1000;

const toTimelineEvent = ({ actor, ...event }: StoredEvent, isUser: boolean): TimelineEvent => ({
  ...event,
  isBeforeLogin: isUser && actor.kind === 'anonymous',
});

export const groupVisits = (events: StoredEvent[], isUser: boolean): AnalyticsVisit[] => {
  const lastVisitByDevice = new Map<string, AnalyticsVisit>();
  const visits: AnalyticsVisit[] = [];
  events.forEach((event) => {
    const { deviceId } = event.actor;
    const timelineEvent = toTimelineEvent(event, isUser);
    const lastVisit = lastVisitByDevice.get(deviceId);
    if (lastVisit && event.at - lastVisit.endedAt <= VISIT_GAP_MS) {
      lastVisit.events.push(timelineEvent);
      lastVisit.endedAt = event.at;
      return;
    }
    const visit: AnalyticsVisit = {
      startedAt: event.at,
      endedAt: event.at,
      deviceId,
      viewport: event.context.viewport,
      events: [timelineEvent],
    };
    lastVisitByDevice.set(deviceId, visit);
    visits.push(visit);
  });
  return visits.toReversed();
};
