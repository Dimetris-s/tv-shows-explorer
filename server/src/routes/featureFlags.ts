import { zValidator } from '@hono/zod-validator';
import { Hono } from 'hono';
import { streamSSE } from 'hono/streaming';
import type { SSEStreamingApi } from 'hono/streaming';
import { z } from 'zod';

import type { ApiError, FeatureFlags } from '#contract/index.ts';
import { getFeatureFlags } from '#tasks/getFeatureFlags.ts';
import { setFeatureFlag } from '#tasks/setFeatureFlag.ts';
import { subscribeToFeatureFlags } from '#tasks/subscribeToFeatureFlags.ts';

import type { AppEnv } from './env.ts';
import { onInvalid } from './onInvalid.ts';

const HEARTBEAT_MS = 25_000;

const flagQuery = z.object({ value: z.string().min(1) });

const sendFlags = (stream: SSEStreamingApi, flags: FeatureFlags) =>
  stream.writeSSE({ event: 'flags', data: JSON.stringify(flags) });

export const featureFlags = new Hono<AppEnv>()
  .get('/', (c) => c.json(getFeatureFlags()))
  .get('/stream', (c) => {
    c.header('X-Accel-Buffering', 'no');
    return streamSSE(c, async (stream) => {
      const unsubscribe = subscribeToFeatureFlags((flags) => void sendFlags(stream, flags));
      stream.onAbort(unsubscribe);
      await sendFlags(stream, getFeatureFlags());
      while (!stream.aborted) {
        await stream.sleep(HEARTBEAT_MS);
        if (!stream.aborted) await stream.write(': ping\n\n');
      }
    });
  })
  .get('/:name', zValidator('query', flagQuery, onInvalid), (c) => {
    const name = c.req.param('name');
    const { value } = c.req.valid('query');
    const flags = setFeatureFlag(name, value);
    return flags
      ? c.json(flags)
      : c.json<ApiError>({ error: `Unknown feature flag or value: ${name}=${value}` }, 400);
  });
