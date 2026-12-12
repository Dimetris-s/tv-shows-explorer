export const formatFavoritesLabel = (count: number | null) =>
  count === null ? 'Избранное' : `Избранное, сериалов: ${count}`;
