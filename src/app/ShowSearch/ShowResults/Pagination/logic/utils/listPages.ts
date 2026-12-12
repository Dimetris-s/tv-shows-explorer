export const listPages = (page: number, pageCount: number) =>
  Array.from({ length: pageCount }, (_, index) => ({
    number: index + 1,
    isCurrent: index + 1 === page,
  }));
