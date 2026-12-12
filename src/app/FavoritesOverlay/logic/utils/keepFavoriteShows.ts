import type { ShowListItem } from '@tv/server/contract';

import { selectIsFavorite } from '@/stores/favoritesStore';
import type { FavoritesState } from '@/stores/favoritesStore';

export const keepFavoriteShows = (shows: ShowListItem[] | undefined, favorites: FavoritesState) =>
  (shows ?? []).filter((show) => selectIsFavorite(favorites, show));
