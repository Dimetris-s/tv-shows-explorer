import { useState } from 'react';

import { useQuery } from '@/lib/query';
import { useSearchParam } from '@/lib/router';

import { isRejectedKey } from '../utils/selectionKey';
import { fetchActors } from './tasks/fetchActors';
import { useRefreshOnFocus } from './useRefreshOnFocus';
import { formatUpdatedAt } from './utils/formatUpdatedAt';
import { isAnalyticsEmpty } from './utils/isAnalyticsEmpty';
import { pickLatestActorKey } from './utils/pickLatestActorKey';
import { toActorId } from './utils/toActorId';

export const useAnalyticsPagePresenter = () => {
  const [actorParam, setActorParam] = useSearchParam('actor');
  const [refreshKey, setRefreshKey] = useState(0);
  const handleRefresh = () => setRefreshKey((key) => key + 1);
  useRefreshOnFocus(handleRefresh);

  const { data, error, isLoading, updatedAt, refetch } = useQuery({
    queryKey: ['analytics', 'actors', refreshKey],
    queryFn: ({ signal }) => fetchActors(signal),
    staleTime: 0,
    keepPreviousData: true,
  });

  const isEmpty = data !== undefined && isAnalyticsEmpty(data);
  const selectedKey = actorParam ?? pickLatestActorKey(data);

  return {
    listedActors: isEmpty ? undefined : data,
    isEmpty,
    isLoading,
    isError: data === undefined && error !== null,
    errorMessage: error?.message ?? '',
    updatedLabel: formatUpdatedAt(updatedAt),
    selectedKey,
    selectedActorId: toActorId(selectedKey),
    isRejectedSelected: isRejectedKey(selectedKey),
    refreshKey,
    handleRefresh,
    handleSelect: setActorParam,
    handleRetry: refetch,
  };
};
