import { useState } from 'react';
import { useStore } from 'zustand';

import { notify } from '@/lib/notifications';
import { selectEmail, sessionStore } from '@/stores/sessionStore';

import { logOut } from './tasks/logOut';

export const useUserMenuPresenter = () => {
  const email = useStore(sessionStore, selectEmail);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogOut = () => {
    setIsLoggingOut(true);
    logOut()
      .catch(() => notify.error('Не удалось выйти', 'Попробуйте ещё раз.'))
      .finally(() => setIsLoggingOut(false));
  };

  return { email, isLoggingOut, handleLogOut };
};
