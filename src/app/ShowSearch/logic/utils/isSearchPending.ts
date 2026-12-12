type SearchProgress = {
  query: string;
  searchedQuery: string;
  isFetching: boolean;
};

export const isSearchPending = ({ query, searchedQuery, isFetching }: SearchProgress) =>
  query.length > 0 && (isFetching || query !== searchedQuery);
