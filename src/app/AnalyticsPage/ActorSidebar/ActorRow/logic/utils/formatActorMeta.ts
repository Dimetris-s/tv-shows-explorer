import type { ActorSummary } from '@tv/server/contract';

import { formatRelativeTime } from '@/lib/dates';

import { formatEventsCount } from '../../../../utils/formatEventsCount';

export const formatActorMeta = ({ eventsCount, lastSeenAt }: ActorSummary) =>
  `${formatEventsCount(eventsCount)} · ${formatRelativeTime(lastSeenAt)}`;
