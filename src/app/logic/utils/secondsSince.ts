const MS_IN_SECOND = 1000;

export const secondsSince = (startedAt: number) =>
  Math.round((Date.now() - startedAt) / MS_IN_SECOND);
