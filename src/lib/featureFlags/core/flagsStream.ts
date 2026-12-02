import type { FeatureFlags } from '@tv/server/contract';

const STREAM_URL = '/api/flags/stream';
const FLAGS_EVENT = 'flags';

const listeners = new Set<() => void>();
let snapshot: FeatureFlags | null = null;
let source: EventSource | null = null;

const handleFlags = (event: MessageEvent<string>) => {
  const flags: FeatureFlags = JSON.parse(event.data);
  snapshot = flags;
  for (const listener of listeners) listener();
};

const connect = () => {
  source = new EventSource(STREAM_URL);
  source.addEventListener(FLAGS_EVENT, handleFlags);
};

const disconnect = () => {
  source?.close();
  source = null;
};

export const getFlagsSnapshot = () => snapshot;

export const subscribeToFlags = (listener: () => void) => {
  listeners.add(listener);
  if (!source) connect();
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) disconnect();
  };
};
