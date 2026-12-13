import type { ActorId, AnalyticsActor } from '#types/analyticsActor.ts';
import type {
  AnalyticsContext,
  AnalyticsEvent,
  AnalyticsEventName,
  AnalyticsEventProps,
  ClientEvent,
  EventsBatch,
  Viewport,
} from '#types/analyticsEvent.ts';

export type {
  ActorId,
  AnalyticsActor,
  AnalyticsContext,
  AnalyticsEvent,
  AnalyticsEventName,
  AnalyticsEventProps,
  ClientEvent,
  EventsBatch,
  Viewport,
};

export type EventsAccepted = {
  accepted: number;
  rejected: number;
};

export type ActorSummary = AnalyticsActorRef & {
  eventsCount: number;
  lastSeenAt: number;
};

export type AnalyticsActorRef =
  | { actorId: ActorId; kind: 'user'; email: string }
  | { actorId: ActorId; kind: 'anonymous'; deviceId: string; linkedEmail: string | null };

export type ActorsList = {
  users: ActorSummary[];
  anonymous: ActorSummary[];
  rejectedCount: number;
};

export type ActorStats = {
  firstSeenAt: number;
  visitsCount: number;
  eventsCount: number;
  devicesCount: number;
  favoritesCount: number | null;
};

export type TimelineEvent = AnalyticsEvent & {
  id: string;
  at: number;
  context: AnalyticsContext;
  isBeforeLogin: boolean;
};

export type AnalyticsVisit = {
  startedAt: number;
  endedAt: number;
  deviceId: string;
  viewport: Viewport;
  events: TimelineEvent[];
};

export type ActorHistory = {
  actor: AnalyticsActorRef;
  stats: ActorStats;
  visits: AnalyticsVisit[];
};

export type RejectedEvent = {
  at: number;
  actor: AnalyticsActor;
  name: string;
  reason: string;
  payload: unknown;
};
