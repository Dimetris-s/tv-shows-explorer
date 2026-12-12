import type { Show } from '@tv/server/contract';

export const formatMeta = ({ channel, runtime }: Pick<Show, 'channel' | 'runtime'>) =>
  [channel, runtime ? `${runtime} мин` : null].filter(Boolean);
