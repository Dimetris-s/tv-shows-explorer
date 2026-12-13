import type { AnalyticsActor } from './analyticsActor.ts';
import type { FeatureFlags } from './featureFlags.ts';

type FavoriteProps = { showId: number; showName: string; source: 'search' | 'overlay' };

type EmptyProps = Record<string, never>;

export type AnalyticsEventProps = {
  page_viewed: { path: string };
  page_hidden: { path: string; secondsOnPage: number };
  search_performed: { query: string; previousQuery: string | null; resultsCount: number };
  search_failed: { query: string; error: string };
  search_retried: { query: string };
  search_cleared: { query: string; source: 'input' | 'not_found_button' };
  genre_selected: { query: string; genre: string; count: number };
  genre_reset: { query: string; genre: string; source: 'chip' | 'reset_button' };
  results_page_changed: { query: string; genre: string | null; from: number; to: number };
  favorite_added: FavoriteProps;
  favorite_removed: FavoriteProps;
  favorites_opened: { count: number };
  favorites_closed: { secondsOpen: number };
  login_cta_clicked: { from: string };
  login_succeeded: EmptyProps;
  login_failed: { reason: 'invalid_email' | 'network' };
  logout_clicked: EmptyProps;
  logout_failed: EmptyProps;
  card_design_exposed: { design: FeatureFlags['showCardDesign'] };
};

export type AnalyticsEventName = keyof AnalyticsEventProps;

export type AnalyticsEvent = {
  [Name in AnalyticsEventName]: { name: Name; props: AnalyticsEventProps[Name] };
}[AnalyticsEventName];

export type Viewport = 'mobile' | 'tablet' | 'desktop';

export type AnalyticsContext = {
  path: string;
  cardDesign: FeatureFlags['showCardDesign'] | null;
  viewport: Viewport;
};

export type ClientEvent = AnalyticsEvent & {
  id: string;
  context: AnalyticsContext;
  clientAt: number;
};

export type EventsBatch = {
  sentAt: number;
  events: ClientEvent[];
};

export type StoredEvent = AnalyticsEvent & {
  id: string;
  context: AnalyticsContext;
  at: number;
  actor: AnalyticsActor;
};
