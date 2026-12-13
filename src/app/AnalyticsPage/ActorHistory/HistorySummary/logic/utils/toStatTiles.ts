import type { ActorStats } from '@tv/server/contract';

import { formatDayMonth } from '@/lib/dates';

export const toStatTiles = (stats: ActorStats) => [
  { label: 'Первый визит', value: formatDayMonth(stats.firstSeenAt) },
  { label: 'Визиты', value: String(stats.visitsCount) },
  { label: 'События', value: String(stats.eventsCount) },
  { label: 'Устройства', value: String(stats.devicesCount) },
  ...(stats.favoritesCount === null
    ? []
    : [{ label: 'Избранное', value: String(stats.favoritesCount) }]),
];
