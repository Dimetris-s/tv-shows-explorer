import type { Show } from '#types/show.ts';
import { getShow } from '#lib/tvmaze/index.ts';
import { cache } from '#stores/cache.ts';

import { loadCached } from './loadCached.ts';

export const fetchShow = (id: number): Promise<Show | null> =>
  loadCached(cache.shows, String(id), () => getShow(id));
