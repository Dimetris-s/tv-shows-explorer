import { track } from '@/lib/analytics';

import type { GenreFilterProps } from '../GenreFilter.types';
import { findGenreCount } from './utils/findGenreCount';
import { formatGenreSummary } from './utils/formatGenreSummary';
import { markActiveGenre } from './utils/markActiveGenre';
import { toggleGenre } from './utils/toggleGenre';

export const useGenreFilterPresenter = (props: GenreFilterProps) => {
  const { query, genres, selectedGenre, totalCount, onGenreChange } = props;

  const handleGenreClick = (genre: string) => () => {
    const nextGenre = toggleGenre(genre, selectedGenre);
    if (nextGenre) {
      track({
        name: 'genre_selected',
        props: { query, genre: nextGenre, count: findGenreCount(genres, nextGenre) },
      });
    } else {
      track({ name: 'genre_reset', props: { query, genre, source: 'chip' } });
    }
    onGenreChange(nextGenre);
  };

  const handleReset = () => {
    if (selectedGenre) {
      track({
        name: 'genre_reset',
        props: { query, genre: selectedGenre, source: 'reset_button' },
      });
    }
    onGenreChange(null);
  };

  return {
    summary: formatGenreSummary(props),
    isFiltered: selectedGenre !== null,
    totalCount,
    genres: markActiveGenre(genres, selectedGenre),
    handleGenreClick,
    handleReset,
  };
};
