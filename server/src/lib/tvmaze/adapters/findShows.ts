import type { Show } from '#types/show.ts';

import { requestShowSearch } from '../core/requestShowSearch.ts';
import { mapTvmazeShow } from './mapTvmazeShow.ts';

export const findShows = async (query: string): Promise<Show[]> => {
  const results = await requestShowSearch(query);
  return results.map(({ show }) => mapTvmazeShow(show));
};
