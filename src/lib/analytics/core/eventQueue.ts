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
  let isSending = false;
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

  const flush = async (): Promise<void> => {
    if (isSending || events.length === 0) return;
    isSending = true;
    const batch = takeAll();
    const outcome = await options.send(batch);
    isSending = false;
    if (outcome === 'retry') {
      events = [...batch, ...events];
      keepNewest();
      isWaitingToRetry = true;
      scheduleFlush();
      return undefined;
    }
    if (events.length >= options.batchSize) return flush();
    if (events.length > 0) scheduleFlush();
  };

  const enqueue = (event: Event) => {
    events.push(event);
    keepNewest();
    if (events.length >= options.batchSize && !isWaitingToRetry) void flush();
    else scheduleFlush();
  };

  const flushOnExit = () => {
    if (events.length > 0) options.sendOnExit(takeAll());
  };

  return { enqueue, flushOnExit };
};
