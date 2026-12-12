import type { Show } from '@tv/server/contract';

import { formatYears } from '../../../utils/formatYears';

export const formatTicketOverline = (show: Pick<Show, 'premiered' | 'ended'>) =>
  ['Сеанс', formatYears(show)].filter(Boolean).join(' · ');
