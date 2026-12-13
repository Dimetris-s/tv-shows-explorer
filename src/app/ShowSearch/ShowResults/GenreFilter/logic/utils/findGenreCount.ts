import type { GenreCount } from '@tv/server/contract';

export const findGenreCount = (genres: GenreCount[], name: string) =>
  genres.find((genre) => genre.name === name)?.count ?? 0;
