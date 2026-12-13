import { afterEach, beforeEach, describe, expect, it, vi } from 'vite-plus/test';

import { createEventQueue } from './eventQueue';
import type { SendOutcome } from './eventQueue';

const setup = (outcomes: SendOutcome[] = []) => {
  const sent: number[][] = [];
  const sentOnExit: number[][] = [];
  const queue = createEventQueue<number>({
    send: (events) => {
      sent.push(events);
      return Promise.resolve(outcomes.shift() ?? 'sent');
    },
    sendOnExit: (events) => sentOnExit.push(events),
    batchSize: 3,
    flushDelayMs: 5000,
    maxSize: 5,
  });
  return { queue, sent, sentOnExit };
};

describe('createEventQueue', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('sends a batch after the delay', async () => {
    const { queue, sent } = setup();
    queue.enqueue(1);
    queue.enqueue(2);
    expect(sent).toEqual([]);
    await vi.advanceTimersByTimeAsync(5000);
    expect(sent).toEqual([[1, 2]]);
  });

  it('sends right away when the batch is full', async () => {
    const { queue, sent } = setup();
    [1, 2, 3].forEach(queue.enqueue);
    await vi.advanceTimersByTimeAsync(0);
    expect(sent).toEqual([[1, 2, 3]]);
  });

  it('puts the batch back and retries on a retryable failure', async () => {
    const { queue, sent } = setup(['retry']);
    queue.enqueue(1);
    await vi.advanceTimersByTimeAsync(5000);
    queue.enqueue(2);
    await vi.advanceTimersByTimeAsync(5000);
    expect(sent).toEqual([[1], [1, 2]]);
  });

  it('drops the batch when the server rejects it', async () => {
    const { queue, sent } = setup(['drop']);
    queue.enqueue(1);
    await vi.advanceTimersByTimeAsync(5000);
    queue.enqueue(2);
    await vi.advanceTimersByTimeAsync(5000);
    expect(sent).toEqual([[1], [2]]);
  });

  it('waits for the timer before retrying a full batch', async () => {
    const { queue, sent } = setup(['retry']);
    [1, 2, 3].forEach(queue.enqueue);
    await vi.advanceTimersByTimeAsync(0);
    queue.enqueue(4);
    await vi.advanceTimersByTimeAsync(0);
    expect(sent).toEqual([[1, 2, 3]]);
    await vi.advanceTimersByTimeAsync(5000);
    expect(sent).toEqual([
      [1, 2, 3],
      [1, 2, 3, 4],
    ]);
  });

  it('keeps only the newest events when full', async () => {
    const { queue, sentOnExit } = setup(['retry']);
    [1, 2, 3].forEach(queue.enqueue);
    await vi.advanceTimersByTimeAsync(0);
    [4, 5, 6].forEach(queue.enqueue);
    queue.flushOnExit();
    expect(sentOnExit).toEqual([[2, 3, 4, 5, 6]]);
  });

  it('flush waits for the batch in flight and then sends the rest', async () => {
    const { queue, sent } = setup();
    [1, 2, 3].forEach(queue.enqueue);
    queue.enqueue(4);
    await queue.flush();
    expect(sent).toEqual([[1, 2, 3], [4]]);
  });

  it('sends everything on exit without waiting for the timer', () => {
    const { queue, sent, sentOnExit } = setup();
    queue.enqueue(1);
    queue.flushOnExit();
    expect(sentOnExit).toEqual([[1]]);
    expect(sent).toEqual([]);
  });
});
