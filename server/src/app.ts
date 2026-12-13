import { Hono } from 'hono';
import { logger } from 'hono/logger';

import type { ApiError } from '#contract/index.ts';
import { HttpError } from '#lib/http/index.ts';

import { analytics } from './routes/analytics/index.ts';
import { auth } from './routes/auth.ts';
import type { AppEnv } from './types/requestContext.ts';
import { favorites } from './routes/favorites.ts';
import { featureFlags } from './routes/featureFlags.ts';
import { identifyVisitor } from './middleware/identifyVisitor.ts';
import { shows } from './routes/shows.ts';

export const app = new Hono<AppEnv>()
  .basePath('/api')
  .use(logger())
  .use(identifyVisitor)
  .route('/auth', auth)
  .route('/shows', shows)
  .route('/favorites', favorites)
  .route('/flags', featureFlags)
  .route('/analytics', analytics)
  .notFound((c) => c.json<ApiError>({ error: 'Not found' }, 404))
  .onError((error, c) => {
    if (error instanceof HttpError) {
      return c.json<ApiError>({ error: `TVmaze is unavailable: ${error.message}` }, 502);
    }
    console.error(error);
    return c.json<ApiError>({ error: 'Internal server error' }, 500);
  });
