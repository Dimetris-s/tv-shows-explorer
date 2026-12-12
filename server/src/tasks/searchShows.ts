import type { Show } from '#types/show.ts';
import { findShows } from '#lib/tvmaze/index.ts';
import { cache } from '#stores/cache.ts';

import { loadCached } from './loadCached.ts';

const normalizeQuery = (query: string) => query.trim().toLowerCase();

export const searchShows = (query: string): Promise<Show[]> => {
  const normalized = normalizeQuery(query);
  return loadCached(cache.searches, normalized, () => findShows(normalized));
};
