import { useStore } from 'zustand';

import { paths } from '@/constants/paths';
import { track } from '@/lib/analytics';
import { usePathname } from '@/lib/router';
import { selectIsGuest, selectIsSignedIn, sessionStore } from '@/stores/sessionStore';

import type { HeaderProps } from '../Header.types';

export const useHeaderPresenter = ({ onFavoritesOpen }: HeaderProps) => {
  const isSignedIn = useStore(sessionStore, selectIsSignedIn);
  const isGuest = useStore(sessionStore, selectIsGuest);
  const pathname = usePathname();

  return {
    isSignedIn,
    canLogIn: isGuest && pathname !== paths.login,
    loginPath: paths.login,
    analyticsPath: paths.analytics,
    isAnalyticsPage: pathname === paths.analytics,
    handleFavoritesOpen: onFavoritesOpen,
    handleLoginClick: () => track({ name: 'login_cta_clicked', props: { from: pathname } }),
  };
};
