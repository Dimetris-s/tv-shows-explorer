import { useStore } from 'zustand';

import { favoritesStore, selectIsFavorite } from '@/stores/favoritesStore';
import { selectIsSignedIn, sessionStore } from '@/stores/sessionStore';

import type { FavoriteStarProps } from '../FavoriteStar.types';
import { toggleFavorite } from './tasks/toggleFavorite';
import { notifyFavoriteToggled } from './utils/notifyFavoriteToggled';
import { notifyFavoriteToggleFailed } from './utils/notifyFavoriteToggleFailed';

export const useFavoriteStarPresenter = ({ show, placement = 'overlay' }: FavoriteStarProps) => {
  const isVisible = useStore(sessionStore, selectIsSignedIn);
  const isFavorite = useStore(favoritesStore, (state) => selectIsFavorite(state, show));

  const handleToggle = () => {
    toggleFavorite(show).then(
      (result) => notifyFavoriteToggled(show.name, result.isFavorite),
      notifyFavoriteToggleFailed,
    );
  };

  return {
    isVisible,
    isFavorite,
    isOverlay: placement === 'overlay',
    label: isFavorite ? 'Убрать из избранного' : 'Добавить в избранное',
    handleToggle,
  };
};
