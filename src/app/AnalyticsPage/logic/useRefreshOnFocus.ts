import { useEffect, useEffectEvent } from 'react';

export const useRefreshOnFocus = (refresh: () => void) => {
  const handleFocus = useEffectEvent(refresh);

  useEffect(() => {
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, []);
};
