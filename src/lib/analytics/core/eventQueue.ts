export type SendOutcome = 'sent' | 'retry' | 'drop';

export type EventQueueOptions<Event> = {
  send: (events: Event[]) => Promise<SendOutcome>;
  sendOnExit: (events: Event[]) => void;
  batchSize: number;
  flushDelayMs: number;
  maxSize: number;
};

export const createEventQueue = <Event>(options: EventQueueOptions<Event>) => {
  let events: Event[] = [];
  let timer: ReturnType<typeof setTimeout> | null = null;
  let sending: Promise<void> | null = null;
  let isWaitingToRetry = false;

  const keepNewest = () => {
    events = events.slice(-options.maxSize);
  };

  const cancelTimer = () => {
    if (timer) clearTimeout(timer);
    timer = null;
  };

  const scheduleFlush = () => {
    timer ??= setTimeout(() => {
      timer = null;
      isWaitingToRetry = false;
      void flush();
    }, options.flushDelayMs);
  };

  const takeAll = () => {
    cancelTimer();
    const batch = events;
    events = [];
    return batch;
  };

  const settle = (batch: Event[], outcome: SendOutcome) => {
    if (outcome === 'retry') {
      events = [...batch, ...events];
      keepNewest();
      isWaitingToRetry = true;
      scheduleFlush();
      return;
    }
    if (events.length >= options.batchSize) void flush();
    else if (events.length > 0) scheduleFlush();
  };

  const sendBatch = async () => {
    const batch = takeAll();
    settle(batch, await options.send(batch));
  };

  const flush = async (): Promise<void> => {
    if (sending) {
      await sending;
      return flush();
    }
    if (events.length === 0) return undefined;
    sending = sendBatch().finally(() => {
      sending = null;
    });
    return sending;
  };

  const enqueue = (event: Event) => {
    events.push(event);
    keepNewest();
    if (events.length >= options.batchSize && !isWaitingToRetry && !sending) void flush();
    else scheduleFlush();
  };

  const flushOnExit = () => {
    if (events.length > 0) options.sendOnExit(takeAll());
  };

  return { enqueue, flush, flushOnExit };
};
