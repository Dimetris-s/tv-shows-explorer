import type { Show } from '@tv/server/contract';

import { formatYears } from './formatYears';

const typeLabels: Record<string, string> = {
  Scripted: 'Сериал',
  Reality: 'Реалити',
  Animation: 'Анимация',
  Documentary: 'Документальный',
};

export const formatOverline = (show: Pick<Show, 'type' | 'premiered' | 'ended'>) =>
  [typeLabels[show.type] ?? show.type, formatYears(show)].filter(Boolean).join(' · ');
