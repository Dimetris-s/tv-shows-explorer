const SECONDS_IN_MINUTE = 60;

export const formatDuration = (seconds: number) => {
  const minutes = Math.floor(seconds / SECONDS_IN_MINUTE);
  const rest = seconds % SECONDS_IN_MINUTE;
  if (minutes === 0) return `${rest} с`;
  if (rest === 0) return `${minutes} мин`;
  return `${minutes} мин ${rest} с`;
};
