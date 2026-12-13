import { RefreshCw } from 'lucide-react';

import { Button } from '@/components/Button';
import { NetworkError } from '@/components/NetworkError';
import { Typography } from '@/components/Typography';

import { ActorHistory } from './ActorHistory';
import { ActorSidebar } from './ActorSidebar';
import { AnalyticsEmpty } from './AnalyticsEmpty';
import { AnalyticsSkeleton } from './AnalyticsSkeleton';
import { RejectedEvents } from './RejectedEvents';
import { useAnalyticsPagePresenter } from './logic/useAnalyticsPagePresenter';

export const AnalyticsPage = () => {
  const {
    listedActors,
    isEmpty,
    isLoading,
    isError,
    errorMessage,
    updatedLabel,
    selectedKey,
    selectedActorId,
    isRejectedSelected,
    refreshKey,
    handleRefresh,
    handleSelect,
    handleRetry,
  } = useAnalyticsPagePresenter();

  return (
    <section className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <Typography variant="overline" tone="muted">
            Внутренний инструмент · события приходят пачками раз в 5 секунд
          </Typography>
          <Typography variant="h1">Аналитика</Typography>
        </div>
        <div className="flex items-center gap-3">
          {updatedLabel && (
            <Typography variant="small" tone="muted">
              {updatedLabel}
            </Typography>
          )}
          <Button variant="outline" onClick={handleRefresh}>
            <RefreshCw aria-hidden="true" />
            Обновить
          </Button>
        </div>
      </div>
      {isLoading && <AnalyticsSkeleton />}
      {isError && <NetworkError message={errorMessage} onRetry={handleRetry} />}
      {isEmpty && <AnalyticsEmpty />}
      {listedActors && (
        <div className="flex flex-wrap items-start gap-6">
          <ActorSidebar actors={listedActors} selectedKey={selectedKey} onSelect={handleSelect} />
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-7">
            {isRejectedSelected && <RejectedEvents refreshKey={refreshKey} />}
            {selectedActorId && (
              <ActorHistory
                actorId={selectedActorId}
                refreshKey={refreshKey}
                onSelectActor={handleSelect}
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
};
