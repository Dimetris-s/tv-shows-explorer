import { formatDayMonth } from './formatDayMonth';
import { relativeFormat } from './formatters';

const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

export const formatRelativeTime = (timestamp: number, now = Date.now()) => {
  const elapsed = now - timestamp;
  if (elapsed < MINUTE_MS) return 'только что';
  if (elapsed < HOUR_MS) return relativeFormat.format(-Math.floor(elapsed / MINUTE_MS), 'minute');
  if (elapsed < DAY_MS) return relativeFormat.format(-Math.floor(elapsed / HOUR_MS), 'hour');
  if (elapsed < 2 * DAY_MS) return relativeFormat.format(-1, 'day');
  return formatDayMonth(timestamp);
};
