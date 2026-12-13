import type { VisitGroupProps } from '../VisitGroup.types';
import { formatVisitMeta } from './utils/formatVisitMeta';
import { formatVisitTitle } from './utils/formatVisitTitle';

export const useVisitGroupPresenter = ({ visit }: VisitGroupProps) => ({
  title: formatVisitTitle(visit),
  meta: formatVisitMeta(visit),
  events: visit.events,
});
