import type { PaginationProps } from '../Pagination.types';
import { listPages } from './utils/listPages';

export const usePaginationPresenter = ({ page, pageCount, onPageChange }: PaginationProps) => {
  const handlePageClick = (target: number) => () => onPageChange(target);

  return {
    isHidden: pageCount <= 1,
    pages: listPages(page, pageCount),
    isFirst: page <= 1,
    isLast: page >= pageCount,
    handlePageClick,
    handlePrevious: handlePageClick(page - 1),
    handleNext: handlePageClick(page + 1),
  };
};
