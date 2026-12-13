import { analyticsEvents } from '#stores/analyticsEvents.ts';
import { deviceIdentity } from '#stores/deviceIdentity.ts';
import type { StoredEvent } from '#types/analyticsEvent.ts';

import type { ActorKey } from './parseActorId.ts';

const belongsToUser = ({ actor }: StoredEvent, email: string) =>
  actor.kind === 'user' ? actor.email === email : deviceIdentity[actor.deviceId] === email;

const belongsToDevice = ({ actor }: StoredEvent, deviceId: string) =>
  actor.kind === 'anonymous' && actor.deviceId === deviceId;

export const collectActorEvents = (actorKey: ActorKey): StoredEvent[] =>
  analyticsEvents.list.filter((event) =>
    actorKey.kind === 'user'
      ? belongsToUser(event, actorKey.email)
      : belongsToDevice(event, actorKey.deviceId),
  );
