import { ChevronRight, CircleAlert, Funnel, RotateCcw, Search, X } from 'lucide-react';

import type { EventFormatters } from '../../types/eventFormatter';
import { formatResults } from '../utils/formatResults';
import { formatSearchScope } from '../utils/formatSearchScope';

type SearchEventName =
  | 'search_performed'
  | 'search_failed'
  | 'search_retried'
  | 'search_cleared'
  | 'genre_selected'
  | 'genre_reset'
  | 'results_page_changed';

const clearSources = { input: 'В поле поиска', not_found_button: 'Кнопкой «Очистить поиск»' };
const resetSources = {
  chip: 'Повторным кликом по жанру',
  reset_button: 'Кнопкой «Сбросить фильтр»',
};

export const searchFormatters: Pick<EventFormatters, SearchEventName> = {
  search_performed: {
    icon: Search,
    tone: 'muted',
    describe: ({ query, previousQuery, resultsCount }) => ({
      text: `Поиск «${query}» → ${formatResults(resultsCount)}`,
      detail: previousQuery ? `Предыдущий запрос «${previousQuery}»` : '',
    }),
  },
  search_failed: {
    icon: CircleAlert,
    tone: 'danger',
    describe: ({ query, error }) => ({ text: `Поиск «${query}» не удался`, detail: error }),
  },
  search_retried: {
    icon: RotateCcw,
    tone: 'muted',
    describe: ({ query }) => ({ text: `Повтор поиска «${query}»`, detail: '' }),
  },
  search_cleared: {
    icon: X,
    tone: 'muted',
    describe: ({ query, source }) => ({
      text: `Поиск «${query}» очищен`,
      detail: clearSources[source],
    }),
  },
  genre_selected: {
    icon: Funnel,
    tone: 'muted',
    describe: ({ query, genre, count }) => ({
      text: `Жанр ${genre} · ${formatResults(count)}`,
      detail: formatSearchScope(query, null),
    }),
  },
  genre_reset: {
    icon: Funnel,
    tone: 'muted',
    describe: ({ genre, source }) => ({
      text: `Сброс жанра ${genre}`,
      detail: resetSources[source],
    }),
  },
  results_page_changed: {
    icon: ChevronRight,
    tone: 'muted',
    describe: ({ query, genre, from, to }) => ({
      text: `Страница результатов ${from} → ${to}`,
      detail: formatSearchScope(query, genre),
    }),
  },
};
