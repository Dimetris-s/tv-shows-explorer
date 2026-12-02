import type { ShowListItem } from '@tv/server/contract';

export type CardProps = {
  show: ShowListItem;
  highlightedGenre: string | null;
};
