import { useStore } from 'zustand';

import { track } from '@/lib/analytics';
import { favoritesStore, selectIsFavorite } from '@/stores/favoritesStore';
import { selectIsSignedIn, sessionStore } from '@/stores/sessionStore';

import type { FavoriteStarProps } from '../FavoriteStar.types';
import { toggleFavorite } from './tasks/toggleFavorite';
import { notifyFavoriteToggled } from './utils/notifyFavoriteToggled';
import { notifyFavoriteToggleFailed } from './utils/notifyFavoriteToggleFailed';

export const useFavoriteStarPresenter = ({ show, placement = 'overlay' }: FavoriteStarProps) => {
  const isVisible = useStore(sessionStore, selectIsSignedIn);
  const isFavorite = useStore(favoritesStore, (state) => selectIsFavorite(state, show));

  const toggle = async () => {
    try {
      const { isFavorite: isNowFavorite } = await toggleFavorite(show);
      notifyFavoriteToggled(show.name, isNowFavorite);
      track({
        name: isNowFavorite ? 'favorite_added' : 'favorite_removed',
        props: { showId: show.id, showName: show.name },
      });
    } catch {
      notifyFavoriteToggleFailed();
    }
  };

  const handleToggle = () => {
    void toggle();
  };

  return {
    isVisible,
    isFavorite,
    isOverlay: placement === 'overlay',
    label: isFavorite ? 'Убрать из избранного' : 'Добавить в избранное',
    handleToggle,
  };
};
