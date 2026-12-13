import type { AnalyticsActorRef } from '@tv/server/contract';

import { formatDeviceTag } from './formatDeviceTag';

export const formatActorLabel = (actor: AnalyticsActorRef) =>
  actor.kind === 'user' ? actor.email : `Аноним ${formatDeviceTag(actor.deviceId)}`;
