import type { ActorHistory, AnalyticsActorRef, AnalyticsVisit } from '#contract/index.ts';
import { deviceIdentity } from '#stores/deviceIdentity.ts';
import type { StoredEvent } from '#types/analyticsEvent.ts';

import { countFavorites } from '#tasks/countFavorites.ts';
import { collectActorEvents } from './collectActorEvents.ts';
import { groupVisits } from './groupVisits.ts';
import { parseActorId } from './parseActorId.ts';
import type { ActorKey } from './parseActorId.ts';

const toActorRef = (actorKey: ActorKey): AnalyticsActorRef =>
  actorKey.kind === 'user'
    ? { actorId: `user:${actorKey.email}`, kind: 'user', email: actorKey.email }
    : {
        actorId: `device:${actorKey.deviceId}`,
        kind: 'anonymous',
        deviceId: actorKey.deviceId,
        linkedEmail: deviceIdentity[actorKey.deviceId] ?? null,
      };

const countFavoritesOf = (actorKey: ActorKey) =>
  actorKey.kind === 'user' ? countFavorites(actorKey.email).count : null;

const buildStats = (
  actorKey: ActorKey,
  events: StoredEvent[],
  visits: AnalyticsVisit[],
  firstSeenAt: number,
) => ({
  firstSeenAt,
  visitsCount: visits.length,
  eventsCount: events.length,
  devicesCount: new Set(events.map(({ actor }) => actor.deviceId)).size,
  favoritesCount: countFavoritesOf(actorKey),
});

export const getActorHistory = (actorId: string): ActorHistory | null => {
  const actorKey = parseActorId(actorId);
  if (!actorKey) return null;
  const events = collectActorEvents(actorKey);
  const [firstEvent] = events;
  if (!firstEvent) return null;
  const visits = groupVisits(events, actorKey.kind === 'user');
  return {
    actor: toActorRef(actorKey),
    stats: buildStats(actorKey, events, visits, firstEvent.at),
    visits,
  };
};
