import { onBeforePageExit } from './analyticsQueue';
import { track } from './track';

const MS_IN_SECOND = 1000;

const secondsSince = (startedAt: number) => Math.round((Date.now() - startedAt) / MS_IN_SECOND);

export const trackPageView = (path: string) => {
  track({ name: 'page_viewed', props: { path } });
  let startedAt = Date.now();
  return onBeforePageExit(() => {
    track({ name: 'page_hidden', props: { path, secondsOnPage: secondsSince(startedAt) } });
    startedAt = Date.now();
  });
};
