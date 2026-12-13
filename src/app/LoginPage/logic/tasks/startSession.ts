import type { User } from '@tv/server/contract';

import { loadFavoritesCount } from '@/tasks/loadFavoritesCount';
import { setCurrentUser } from '@/tasks/setCurrentUser';

export const startSession = async (user: User) => {
  setCurrentUser(user);
  await loadFavoritesCount().catch(() => undefined);
};
