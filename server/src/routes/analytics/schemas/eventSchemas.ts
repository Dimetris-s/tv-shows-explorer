import { z } from 'zod';

import type { AnalyticsContext, AnalyticsEventName, AnalyticsEventProps } from '#contract/index.ts';
import { FEATURE_FLAG_VALUES } from '#types/featureFlags.ts';

const MAX_BATCH_SIZE = 50;

const query = z.string().max(200);
const count = z.number().int().nonnegative();
const seconds = z.number().nonnegative();
const cardDesign = z.enum(FEATURE_FLAG_VALUES.showCardDesign);

const favoriteProps = z.strictObject({
  showId: z.number().int().positive(),
  showName: z.string(),
});

export const eventPropsSchemas = {
  page_viewed: z.strictObject({ path: z.string() }),
  page_hidden: z.strictObject({ path: z.string(), secondsOnPage: seconds }),
  search_performed: z.strictObject({
    query,
    previousQuery: query.nullable(),
    resultsCount: count,
  }),
  search_failed: z.strictObject({ query, error: z.string() }),
  search_retried: z.strictObject({ query }),
  search_cleared: z.strictObject({ query, source: z.enum(['input', 'not_found_button']) }),
  genre_selected: z.strictObject({ query, genre: z.string(), count }),
  genre_reset: z.strictObject({
    query,
    genre: z.string(),
    source: z.enum(['chip', 'reset_button']),
  }),
  results_page_changed: z.strictObject({
    query,
    genre: z.string().nullable(),
    from: count,
    to: count,
  }),
  favorite_added: favoriteProps,
  favorite_removed: favoriteProps,
  favorites_opened: z.strictObject({ count }),
  favorites_closed: z.strictObject({ secondsOpen: seconds }),
  login_cta_clicked: z.strictObject({ from: z.string() }),
  login_succeeded: z.strictObject({}),
  login_failed: z.strictObject({ reason: z.enum(['invalid_email', 'network']) }),
  logout_clicked: z.strictObject({}),
  logout_failed: z.strictObject({}),
  card_design_exposed: z.strictObject({ design: cardDesign }),
} satisfies { [Name in AnalyticsEventName]: z.ZodType<AnalyticsEventProps[Name]> };

const contextSchema = z.strictObject({
  path: z.string(),
  cardDesign: cardDesign.nullable(),
  viewport: z.enum(['mobile', 'tablet', 'desktop']),
}) satisfies z.ZodType<AnalyticsContext>;

export const eventEnvelopeSchema = z.strictObject({
  id: z.uuid(),
  name: z.string(),
  props: z.unknown(),
  context: contextSchema,
  clientAt: z.number(),
});

export const eventsBatchSchema = z.strictObject({
  sentAt: z.number(),
  events: z.array(z.unknown()).min(1).max(MAX_BATCH_SIZE),
});
