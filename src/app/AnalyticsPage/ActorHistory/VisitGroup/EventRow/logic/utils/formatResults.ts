import { pluralize } from '../../../../../utils/pluralize';

export const formatResults = (count: number) =>
  count === 0 ? 'ничего не найдено' : pluralize(count, ['результат', 'результата', 'результатов']);
