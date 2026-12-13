import type { ClientEvent, EventsBatch } from '@tv/server/contract';

import { HttpError, httpPost } from '@/lib/http';

import type { SendOutcome } from './eventQueue';

const EVENTS_URL = '/api/analytics/events';

const toBatch = (events: ClientEvent[]): EventsBatch => ({ sentAt: Date.now(), events });

const isClientError = (error: unknown) =>
  error instanceof HttpError && error.status !== undefined && error.status < 500;

export const sendEvents = async (events: ClientEvent[]): Promise<SendOutcome> => {
  try {
    await httpPost(EVENTS_URL, { body: toBatch(events), keepalive: true });
    return 'sent';
  } catch (error) {
    return isClientError(error) ? 'drop' : 'retry';
  }
};

export const beaconEvents = (events: ClientEvent[]) => {
  const body = new Blob([JSON.stringify(toBatch(events))], { type: 'application/json' });
  navigator.sendBeacon(EVENTS_URL, body);
};
