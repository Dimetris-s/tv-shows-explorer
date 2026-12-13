const pageNames: Record<string, string> = {
  '/': 'Открыта страница поиска',
  '/login': 'Открыта страница входа',
};

export const formatPageName = (path: string) => pageNames[path] ?? `Открыта страница ${path}`;
