import { useState } from 'react';
import { useStore } from 'zustand';

import { track } from '@/lib/analytics';
import { useQuery } from '@/lib/query';
import { selectEmail, sessionStore } from '@/stores/sessionStore';

import { fetchShowsPage } from './tasks/fetchShowsPage';
import { useDebouncedValue } from './useDebouncedValue';
import { useSearchTracking } from './useSearchTracking';
import { isSearchPending } from './utils/isSearchPending';
import { toSearchView } from './utils/toSearchView';
import type { SearchResult } from './utils/toSearchView';

const DEBOUNCE_MS = 400;

export const useShowSearchPresenter = () => {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const trimmedQuery = query.trim();
  const searchedQuery = useDebouncedValue(trimmedQuery, DEBOUNCE_MS);
  const viewer = useStore(sessionStore, selectEmail);

  const { data, error, isFetching, refetch } = useQuery<SearchResult>({
    queryKey: ['shows', viewer, searchedQuery, genre, page],
    queryFn: async ({ signal }) => ({
      query: searchedQuery,
      page: await fetchShowsPage({ query: searchedQuery, genre, page }, signal),
    }),
    enabled: searchedQuery.length > 0,
    keepPreviousData: true,
  });

  useSearchTracking({ searchedQuery, result: data, error });

  const resetSearch = (value: string) => {
    setQuery(value);
    setGenre(null);
    setPage(1);
  };

  const handleQueryChange = (value: string) => {
    if (!value.trim() && trimmedQuery) {
      track({ name: 'search_cleared', props: { query: trimmedQuery, source: 'input' } });
    }
    resetSearch(value);
  };

  const handleClear = () => {
    track({ name: 'search_cleared', props: { query: trimmedQuery, source: 'not_found_button' } });
    resetSearch('');
  };

  const handlePageChange = (nextPage: number) => {
    track({
      name: 'results_page_changed',
      props: { query: searchedQuery, genre, from: page, to: nextPage },
    });
    setPage(nextPage);
  };

  const handleRetry = () => {
    track({ name: 'search_retried', props: { query: searchedQuery } });
    refetch();
  };

  const handleGenreChange = (value: string | null) => {
    setGenre(value);
    setPage(1);
  };

  return {
    query,
    pendingQuery: trimmedQuery,
    selectedGenre: genre,
    isSearching: isSearchPending({ query: trimmedQuery, searchedQuery, isFetching }),
    view: toSearchView({ query: trimmedQuery, result: data, error }),
    handleQueryChange,
    handleGenreChange,
    handlePageChange,
    handleClear,
    handleRetry,
  };
};
