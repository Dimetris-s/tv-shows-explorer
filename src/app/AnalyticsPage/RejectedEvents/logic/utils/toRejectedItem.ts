import type { RejectedEvent } from '@tv/server/contract';

import { formatClock, formatDayMonth } from '@/lib/dates';

import { formatDeviceTag } from '../../../utils/formatDeviceTag';

const formatAuthor = ({ actor }: RejectedEvent) =>
  actor.kind === 'user' ? actor.email : `Аноним ${formatDeviceTag(actor.deviceId)}`;

export const toRejectedItem = (event: RejectedEvent, index: number) => ({
  key: `${event.at}-${index}`,
  name: event.name,
  meta: `${formatDayMonth(event.at)}, ${formatClock(event.at)} · ${formatAuthor(event)}`,
  reason: event.reason,
  payload: JSON.stringify(event.payload, null, 2),
});
