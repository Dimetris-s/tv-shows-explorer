export const formatSearchScope = (query: string, genre: string | null) =>
  genre ? `Поиск «${query}», жанр ${genre}` : `Поиск «${query}»`;
