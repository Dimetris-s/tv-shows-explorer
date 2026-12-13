import type { ActorStats, AnalyticsActorRef } from '@tv/server/contract';

export type HistorySummaryProps = {
  actor: AnalyticsActorRef;
  stats: ActorStats;
  onOpenUser: (email: string) => void;
};
