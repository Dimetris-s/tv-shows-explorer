import { notify } from '@/lib/notifications';

export const notifyFavoriteToggleFailed = () =>
  notify.error(
    'Не удалось обновить избранное',
    'Звёздочка вернулась как было. Попробуйте ещё раз.',
  );
