import type { EventsAccepted } from '#contract/index.ts';
import type { InvalidEvent } from '#types/analyticsActor.ts';
import type { ClientEvent } from '#types/analyticsEvent.ts';
import type { User } from '#types/user.ts';

import { storeEvents } from './storeEvents.ts';
import { storeRejectedEvents } from './storeRejectedEvents.ts';
import { toAnalyticsActor } from './toAnalyticsActor.ts';

export type IngestAnalyticsEventsInput = {
  deviceId: string;
  user: User | null;
  sentAt: number;
  events: ClientEvent[];
  invalidEvents: InvalidEvent[];
};

export const ingestAnalyticsEvents = (input: IngestAnalyticsEventsInput): EventsAccepted => {
  const receivedAt = Date.now();
  const actor = toAnalyticsActor(input.deviceId, input.user);
  storeEvents(input.events, actor, receivedAt - input.sentAt);
  storeRejectedEvents(input.invalidEvents, actor, receivedAt);
  return { accepted: input.events.length, rejected: input.invalidEvents.length };
};
