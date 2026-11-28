import { httpGet } from '#lib/http/index.ts';

import { TVMAZE_URL } from './config.ts';
import type { TvmazeSearchResult } from './types.ts';

export const requestShowSearch = (query: string) =>
  httpGet<TvmazeSearchResult[]>(`${TVMAZE_URL}/search/shows`, { params: { q: query } });
