type GenreSummaryParams = {
  query: string;
  selectedGenre: string | null;
  totalCount: number;
  filteredCount: number;
};

export const formatGenreSummary = ({
  query,
  selectedGenre,
  totalCount,
  filteredCount,
}: GenreSummaryParams) => {
  if (selectedGenre) return `${selectedGenre} · ${filteredCount} из ${totalCount}`;
  return `Результатов по «${query}»: ${totalCount}`;
};
