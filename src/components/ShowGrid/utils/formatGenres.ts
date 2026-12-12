import type { Show } from '@tv/server/contract';

export const formatGenres = (
  { genres }: Pick<Show, 'genres'>,
  highlightedGenre: string | null,
  separator: string,
) =>
  genres.map((genre, index) => ({
    name: genre,
    separator: index > 0 ? separator : '',
    isHighlighted: genre === highlightedGenre,
  }));
