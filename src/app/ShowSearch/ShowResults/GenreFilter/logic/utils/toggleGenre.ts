export const toggleGenre = (genre: string, selectedGenre: string | null) =>
  genre === selectedGenre ? null : genre;
