import { useQuery } from '@/lib/query';

import type { RejectedEventsProps } from '../RejectedEvents.types';
import { fetchRejectedEvents } from './tasks/fetchRejectedEvents';
import { toRejectedItem } from './utils/toRejectedItem';

export const useRejectedEventsPresenter = ({ refreshKey }: RejectedEventsProps) => {
  const { data, error, isLoading, refetch } = useQuery({
    queryKey: ['analytics', 'rejected', refreshKey],
    queryFn: ({ signal }) => fetchRejectedEvents(signal),
    staleTime: 0,
    keepPreviousData: true,
  });

  return {
    items: (data ?? []).map(toRejectedItem),
    isLoading,
    isError: data === undefined && error !== null,
    isEmpty: data?.length === 0,
    errorMessage: error?.message ?? '',
    handleRetry: refetch,
  };
};
