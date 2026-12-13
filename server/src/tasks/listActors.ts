import type { ActorSummary, ActorsList } from '#contract/index.ts';
import { analyticsEvents } from '#stores/analyticsEvents.ts';
import { deviceIdentity } from '#stores/deviceIdentity.ts';
import { rejectedEvents } from '#stores/rejectedEvents.ts';

type ActorTally = { eventsCount: number; lastSeenAt: number };

const countEvent = (tallies: Map<string, ActorTally>, key: string, at: number) => {
  const tally = tallies.get(key) ?? { eventsCount: 0, lastSeenAt: at };
  tallies.set(key, {
    eventsCount: tally.eventsCount + 1,
    lastSeenAt: Math.max(tally.lastSeenAt, at),
  });
};

const byLastSeen = (a: ActorSummary, b: ActorSummary) => b.lastSeenAt - a.lastSeenAt;

const toUserSummaries = (tallies: Map<string, ActorTally>): ActorSummary[] =>
  [...tallies].map(([email, tally]) => ({
    actorId: `user:${email}`,
    kind: 'user',
    email,
    ...tally,
  }));

const toDeviceSummaries = (tallies: Map<string, ActorTally>): ActorSummary[] =>
  [...tallies].map(([deviceId, tally]) => ({
    actorId: `device:${deviceId}`,
    kind: 'anonymous',
    deviceId,
    linkedEmail: deviceIdentity[deviceId] ?? null,
    ...tally,
  }));

export const listActors = (): ActorsList => {
  const users = new Map<string, ActorTally>();
  const devices = new Map<string, ActorTally>();
  analyticsEvents.list.forEach(({ actor, at }) => {
    if (actor.kind === 'user') {
      countEvent(users, actor.email, at);
      return;
    }
    countEvent(devices, actor.deviceId, at);
    const linkedEmail = deviceIdentity[actor.deviceId];
    if (linkedEmail) countEvent(users, linkedEmail, at);
  });
  return {
    users: toUserSummaries(users).sort(byLastSeen),
    anonymous: toDeviceSummaries(devices).sort(byLastSeen),
    rejectedCount: rejectedEvents.list.length,
  };
};
