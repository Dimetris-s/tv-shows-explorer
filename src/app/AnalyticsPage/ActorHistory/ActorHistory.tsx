import { NetworkError } from '@/components/NetworkError';
import { Skeleton } from '@/components/Skeleton';

import type { ActorHistoryProps } from './ActorHistory.types';
import { HistorySummary } from './HistorySummary';
import { VisitGroup } from './VisitGroup';
import { useActorHistoryPresenter } from './logic/useActorHistoryPresenter';

export const ActorHistory = (props: ActorHistoryProps) => {
  const { history, isLoading, isError, errorMessage, handleRetry, handleOpenUser } =
    useActorHistoryPresenter(props);

  if (isLoading) {
    return (
      <div aria-busy="true" className="flex flex-col gap-5">
        <Skeleton className="h-14 w-64" />
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (isError) return <NetworkError message={errorMessage} onRetry={handleRetry} />;

  if (!history) return null;

  return (
    <div className="flex flex-col gap-7">
      <HistorySummary actor={history.actor} stats={history.stats} onOpenUser={handleOpenUser} />
      {history.visits.map((visit) => (
        <VisitGroup key={`${visit.deviceId}-${visit.startedAt}`} visit={visit} />
      ))}
    </div>
  );
};
