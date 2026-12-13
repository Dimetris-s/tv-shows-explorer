import { useState } from 'react';
import { useStore } from 'zustand';

import { flushAnalytics, track } from '@/lib/analytics';
import { notify } from '@/lib/notifications';
import { selectEmail, sessionStore } from '@/stores/sessionStore';

import { logOut } from './tasks/logOut';

export const useUserMenuPresenter = () => {
  const email = useStore(sessionStore, selectEmail);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const logOutUser = async () => {
    setIsLoggingOut(true);
    track({ name: 'logout_clicked', props: {} });
    try {
      await flushAnalytics();
      await logOut();
    } catch {
      track({ name: 'logout_failed', props: {} });
      notify.error('Не удалось выйти', 'Попробуйте ещё раз.');
    } finally {
      setIsLoggingOut(false);
    }
  };

  const handleLogOut = () => {
    void logOutUser();
  };

  return { email, isLoggingOut, handleLogOut };
};
