import { useQuery } from '@/lib/query';

import type { ActorHistoryProps } from '../ActorHistory.types';
import { fetchActorHistory } from './tasks/fetchActorHistory';
import { selectHistoryOf } from './utils/selectHistoryOf';
import { toUserActorId } from './utils/toUserActorId';

export const useActorHistoryPresenter = ({
  actorId,
  refreshKey,
  onSelectActor,
}: ActorHistoryProps) => {
  const { data, error, refetch } = useQuery({
    queryKey: ['analytics', 'history', actorId, refreshKey],
    queryFn: ({ signal }) => fetchActorHistory(actorId, signal),
    staleTime: 0,
    keepPreviousData: true,
  });

  const history = selectHistoryOf(data, actorId);

  return {
    history,
    isLoading: history === undefined && error === null,
    isError: history === undefined && error !== null,
    errorMessage: error?.message ?? '',
    handleRetry: refetch,
    handleOpenUser: (email: string) => onSelectActor(toUserActorId(email)),
  };
};
