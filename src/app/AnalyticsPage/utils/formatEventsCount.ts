import { pluralize } from './pluralize';

export const formatEventsCount = (count: number) =>
  pluralize(count, ['событие', 'события', 'событий']);
