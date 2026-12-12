import type { Show } from '@tv/server/contract';

import { formatMeta } from '../../../utils/formatMeta';

export const formatMetaPrefix = (show: Pick<Show, 'channel' | 'runtime' | 'genres'>) => {
  const meta = formatMeta(show).join(' · ');
  if (!meta || show.genres.length === 0) return meta;
  return `${meta} · `;
};
