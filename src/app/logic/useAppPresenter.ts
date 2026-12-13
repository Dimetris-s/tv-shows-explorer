import { useEffect, useState } from 'react';
import { useStore } from 'zustand';

import { paths } from '@/constants/paths';
import { track, usePageViewTracking } from '@/lib/analytics';
import { usePathname } from '@/lib/router';
import { favoritesStore } from '@/stores/favoritesStore';
import { selectIsSignedIn, sessionStore } from '@/stores/sessionStore';

import { restoreSession } from './tasks/restoreSession';
import { secondsSince } from './utils/secondsSince';

export const useAppPresenter = () => {
  const [favoritesOpenedAt, setFavoritesOpenedAt] = useState<number | null>(null);
  const isSignedIn = useStore(sessionStore, selectIsSignedIn);
  const favoritesCount = useStore(favoritesStore, (state) => state.count);
  const pathname = usePathname();

  const isAnalyticsPage = pathname === paths.analytics;
  usePageViewTracking({ isEnabled: !isAnalyticsPage });

  useEffect(() => {
    restoreSession().catch(() => undefined);
  }, []);

  const handleFavoritesOpen = () => {
    track({ name: 'favorites_opened', props: { count: favoritesCount ?? 0 } });
    setFavoritesOpenedAt(Date.now());
  };

  const handleFavoritesClose = () => {
    if (favoritesOpenedAt !== null) {
      track({ name: 'favorites_closed', props: { secondsOpen: secondsSince(favoritesOpenedAt) } });
    }
    setFavoritesOpenedAt(null);
  };

  return {
    isLoginPage: pathname === paths.login,
    isAnalyticsPage,
    isSearchPage: pathname !== paths.login && !isAnalyticsPage,
    isFavoritesOpen: isSignedIn && favoritesOpenedAt !== null,
    handleFavoritesOpen,
    handleFavoritesClose,
  };
};
