import type { AnalyticsVisit } from '@tv/server/contract';

import { formatDayMonth, formatShortClock } from '@/lib/dates';

export const formatVisitTitle = ({ startedAt, endedAt }: AnalyticsVisit) =>
  `Визит · ${formatDayMonth(startedAt)}, ${formatShortClock(startedAt)}–${formatShortClock(endedAt)}`;
