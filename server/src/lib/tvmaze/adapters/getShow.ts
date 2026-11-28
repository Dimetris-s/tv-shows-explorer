import type { Show } from '#types/show.ts';

import { requestShow } from '../core/requestShow.ts';
import { mapTvmazeShow } from './mapTvmazeShow.ts';

export const getShow = async (id: number): Promise<Show | null> => {
  const show = await requestShow(id);
  return show && mapTvmazeShow(show);
};
