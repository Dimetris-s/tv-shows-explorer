import type { GenreFilterProps } from '../GenreFilter.types';
import { formatGenreSummary } from './utils/formatGenreSummary';
import { markActiveGenre } from './utils/markActiveGenre';
import { toggleGenre } from './utils/toggleGenre';

export const useGenreFilterPresenter = (props: GenreFilterProps) => {
  const { genres, selectedGenre, totalCount, onGenreChange } = props;

  const handleGenreClick = (genre: string) => () =>
    onGenreChange(toggleGenre(genre, selectedGenre));
  const handleReset = () => onGenreChange(null);

  return {
    summary: formatGenreSummary(props),
    isFiltered: selectedGenre !== null,
    totalCount,
    genres: markActiveGenre(genres, selectedGenre),
    handleGenreClick,
    handleReset,
  };
};
