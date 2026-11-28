import { HttpError, httpGet } from '#lib/http/index.ts';

import { TVMAZE_URL } from './config.ts';
import type { TvmazeShow } from './types.ts';

const NOT_FOUND = 404;

const isNotFound = (error: unknown) => error instanceof HttpError && error.status === NOT_FOUND;

export const requestShow = async (id: number): Promise<TvmazeShow | null> => {
  try {
    return await httpGet<TvmazeShow>(`${TVMAZE_URL}/shows/${id}`);
  } catch (error) {
    if (isNotFound(error)) return null;
    throw error;
  }
};
