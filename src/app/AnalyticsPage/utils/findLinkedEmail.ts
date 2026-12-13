import type { AnalyticsActorRef } from '@tv/server/contract';

export const findLinkedEmail = (actor: AnalyticsActorRef) =>
  actor.kind === 'anonymous' ? actor.linkedEmail : null;
