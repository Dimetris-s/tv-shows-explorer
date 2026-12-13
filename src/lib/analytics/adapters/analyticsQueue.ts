import type { ClientEvent } from '@tv/server/contract';

import { createEventQueue } from '../core/eventQueue';
import { subscribeToPageVisibility } from '../core/pageVisibility';
import { beaconEvents, sendEvents } from '../core/transport';

const beforeExitListeners = new Set<() => void>();

const queue = createEventQueue<ClientEvent>({
  send: sendEvents,
  sendOnExit: beaconEvents,
  batchSize: 10,
  flushDelayMs: 5000,
  maxSize: 100,
});

subscribeToPageVisibility((isHidden) => {
  if (!isHidden) return;
  beforeExitListeners.forEach((listener) => listener());
  queue.flushOnExit();
});

export const enqueueEvent = (event: ClientEvent) => queue.enqueue(event);

export const flushAnalytics = () => queue.flush();

export const onBeforePageExit = (listener: () => void) => {
  beforeExitListeners.add(listener);
  return () => {
    beforeExitListeners.delete(listener);
  };
};
