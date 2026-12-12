import type { Show } from '@tv/server/contract';

import { formatYears } from '../../../utils/formatYears';

export const formatPosterCaption = (show: Pick<Show, 'premiered' | 'ended'>) =>
  [formatYears(show), 'нет постера'].filter(Boolean).join(' · ');
