import { clockFormat, shortClockFormat } from './formatters';

export const formatClock = (timestamp: number) => clockFormat.format(timestamp);

export const formatShortClock = (timestamp: number) => shortClockFormat.format(timestamp);
