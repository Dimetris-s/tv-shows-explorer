import { useStore } from 'zustand';

import { favoritesStore } from '@/stores/favoritesStore';

import type { FavoritesButtonProps } from '../FavoritesButton.types';
import { formatFavoritesLabel } from './utils/formatFavoritesLabel';

export const useFavoritesButtonPresenter = ({ onClick }: FavoritesButtonProps) => {
  const count = useStore(favoritesStore, (state) => state.count);

  return {
    count,
    hasCount: count !== null,
    hasFavorites: count !== null && count > 0,
    label: formatFavoritesLabel(count),
    handleClick: onClick,
  };
};
