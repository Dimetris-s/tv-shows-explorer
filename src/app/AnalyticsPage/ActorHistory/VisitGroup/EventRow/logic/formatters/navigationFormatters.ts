import { Eye, EyeOff, FileText } from 'lucide-react';

import { formatDuration } from '@/lib/dates';

import type { EventFormatters } from '../../types/eventFormatter';
import { formatPageName } from '../utils/formatPageName';

const cardDesignNames = { classic: 'Классика', ticket: 'Билет' };

export const navigationFormatters: Pick<
  EventFormatters,
  'page_viewed' | 'page_hidden' | 'card_design_exposed'
> = {
  page_viewed: {
    icon: FileText,
    tone: 'muted',
    describe: ({ path }) => ({ text: formatPageName(path), detail: `Страница ${path}` }),
  },
  page_hidden: {
    icon: EyeOff,
    tone: 'muted',
    describe: ({ secondsOnPage }) => ({
      text: 'Вкладка скрыта',
      detail: `На странице ${formatDuration(secondsOnPage)}`,
    }),
  },
  card_design_exposed: {
    icon: Eye,
    tone: 'muted',
    describe: ({ design }) => ({
      text: `Показан дизайн карточки «${cardDesignNames[design]}»`,
      detail: 'Флаг showCardDesign',
    }),
  },
};
