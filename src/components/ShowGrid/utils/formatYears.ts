import type { Show } from '@tv/server/contract';

const yearOf = (date: string | null) => date?.slice(0, 4) ?? null;

export const formatYears = ({ premiered, ended }: Pick<Show, 'premiered' | 'ended'>) => {
  const start = yearOf(premiered);
  const end = yearOf(ended);
  if (!start) return null;
  if (!end || end === start) return start;
  return `${start}–${end}`;
};
