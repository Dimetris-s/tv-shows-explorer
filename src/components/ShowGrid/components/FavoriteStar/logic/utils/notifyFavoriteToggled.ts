import { notify } from '@/lib/notifications';

export const notifyFavoriteToggled = (name: string, isFavorite: boolean) => {
  if (isFavorite) {
    notify.success('Добавлено в избранное', name);
    return;
  }
  notify.info('Убрано из избранного', name);
};
