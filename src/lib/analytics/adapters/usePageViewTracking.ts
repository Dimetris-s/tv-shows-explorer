import { useEffect } from 'react';

import { usePathname } from '@/lib/router';

import { trackPageView } from './trackPageView';

export const usePageViewTracking = ({ isEnabled }: { isEnabled: boolean }) => {
  const path = usePathname();

  useEffect(() => {
    if (!isEnabled) return undefined;
    const stopTracking = trackPageView(path);
    return () => {
      stopTracking();
    };
  }, [path, isEnabled]);
};
