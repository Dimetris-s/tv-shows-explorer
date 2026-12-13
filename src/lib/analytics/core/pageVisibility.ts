export const subscribeToPageVisibility = (listener: (isHidden: boolean) => void) => {
  const handleChange = () => listener(document.visibilityState === 'hidden');
  document.addEventListener('visibilitychange', handleChange);
  return () => document.removeEventListener('visibilitychange', handleChange);
};
