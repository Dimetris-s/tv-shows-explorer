import type { GenreCount } from '@tv/server/contract';

export const markActiveGenre = (genres: GenreCount[], selectedGenre: string | null) =>
  genres.map((genre) => ({ ...genre, isActive: genre.name === selectedGenre }));
