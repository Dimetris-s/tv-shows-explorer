import { useEffect, useRef } from 'react';

import { track } from '@/lib/analytics';

import type { SearchResult } from './utils/toSearchView';

type SearchTrackingState = {
  searchedQuery: string;
  result: SearchResult | undefined;
  error: Error | null;
};

export const useSearchTracking = ({ searchedQuery, result, error }: SearchTrackingState) => {
  const previousQuery = useRef<string | null>(null);
  const trackedQuery = useRef<string | null>(null);
  const resultQuery = result?.query;
  const resultsCount = result?.page.totalCount;

  useEffect(() => {
    if (!searchedQuery) trackedQuery.current = null;
  }, [searchedQuery]);

  useEffect(() => {
    if (resultsCount === undefined || resultQuery !== searchedQuery) return;
    if (trackedQuery.current === resultQuery) return;
    track({
      name: 'search_performed',
      props: { query: resultQuery, previousQuery: previousQuery.current, resultsCount },
    });
    previousQuery.current = resultQuery;
    trackedQuery.current = resultQuery;
  }, [searchedQuery, resultQuery, resultsCount]);

  useEffect(() => {
    if (!error || !searchedQuery) return;
    track({ name: 'search_failed', props: { query: searchedQuery, error: error.message } });
  }, [error, searchedQuery]);
};
