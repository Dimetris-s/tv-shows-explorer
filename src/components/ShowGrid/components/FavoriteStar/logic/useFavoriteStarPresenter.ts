import { useStore } from 'zustand';

import { notify } from '@/lib/notifications';
import { favoritesStore, selectIsFavorite } from '@/stores/favoritesStore';
import { selectIsSignedIn, sessionStore } from '@/stores/sessionStore';

import type { FavoriteStarProps } from '../FavoriteStar.types';
import { toggleFavorite } from './tasks/toggleFavorite';

const notifySuccess = (name: string, isFavorite: boolean) =>
  isFavorite
    ? notify.success('Добавлено в избранное', name)
    : notify.info('Убрано из избранного', name);

const notifyError = () =>
  notify.error(
    'Не удалось обновить избранное',
    'Звёздочка вернулась как было. Попробуйте ещё раз.',
  );

export const useFavoriteStarPresenter = ({ show, placement = 'overlay' }: FavoriteStarProps) => {
  const isVisible = useStore(sessionStore, selectIsSignedIn);
  const isFavorite = useStore(favoritesStore, (state) => selectIsFavorite(state, show));

  const handleToggle = () => {
    toggleFavorite(show).then((result) => notifySuccess(show.name, result.isFavorite), notifyError);
  };

  return {
    isVisible,
    isFavorite,
    isOverlay: placement === 'overlay',
    label: isFavorite ? 'Убрать из избранного' : 'Добавить в избранное',
    handleToggle,
  };
};
