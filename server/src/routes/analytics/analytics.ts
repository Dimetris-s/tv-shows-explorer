import { Hono } from 'hono';
import { bodyLimit } from 'hono/body-limit';
import { z } from 'zod';

import type { ApiError, EventsAccepted } from '#contract/index.ts';
import { getActorHistory } from '#tasks/getActorHistory/index.ts';
import { ingestAnalyticsEvents } from '#tasks/ingestAnalyticsEvents/index.ts';
import { listActors } from '#tasks/listActors.ts';
import { listRejectedEvents } from '#tasks/listRejectedEvents.ts';

import { eventsBatchSchema } from './schemas/eventSchemas.ts';
import type { AppEnv } from '#types/requestContext.ts';
import { validateAnalyticsEvents } from './utils/validateAnalyticsEvents.ts';
import { validate } from '#middleware/validate.ts';

const MAX_BATCH_BYTES = 64 * 1024;

const actorParam = z.object({ actorId: z.string().min(1) });

const limitBatchSize = bodyLimit({
  maxSize: MAX_BATCH_BYTES,
  onError: (c) => c.json<ApiError>({ error: 'Batch is too large' }, 413),
});

export const analytics = new Hono<AppEnv>()
  .post('/events', limitBatchSize, validate('json', eventsBatchSchema), (c) => {
    const { sentAt, events: payloads } = c.req.valid('json');
    const { events, invalidEvents } = validateAnalyticsEvents(payloads);
    const { deviceId, user } = c.var;
    const result = ingestAnalyticsEvents({ deviceId, user, sentAt, events, invalidEvents });
    return c.json<EventsAccepted>(result, 202);
  })
  .get('/actors', (c) => c.json(listActors()))
  .get('/actors/:actorId', validate('param', actorParam), (c) => {
    const history = getActorHistory(c.req.valid('param').actorId);
    return history ? c.json(history) : c.json<ApiError>({ error: 'Actor not found' }, 404);
  })
  .get('/rejected', (c) => c.json(listRejectedEvents()));
