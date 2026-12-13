import { CircleAlert, LogIn, LogOut, PanelTop, Star } from 'lucide-react';

import { formatDuration } from '@/lib/dates';

import { pluralize } from '../../../../../utils/pluralize';
import type { EventFormatters } from '../../types/eventFormatter';

type AccountEventName =
  | 'favorite_added'
  | 'favorite_removed'
  | 'favorites_opened'
  | 'favorites_closed'
  | 'login_cta_clicked'
  | 'login_succeeded'
  | 'login_failed'
  | 'logout_clicked'
  | 'logout_failed';

const loginFailures = { invalid_email: 'Похоже, это не email', network: 'Ошибка сети' };

export const accountFormatters: Pick<EventFormatters, AccountEventName> = {
  favorite_added: {
    icon: Star,
    tone: 'primary',
    isFilled: true,
    describe: ({ showName }) => ({ text: `В избранное: «${showName}»`, detail: '' }),
  },
  favorite_removed: {
    icon: Star,
    tone: 'muted',
    describe: ({ showName }) => ({ text: `Из избранного убран «${showName}»`, detail: '' }),
  },
  favorites_opened: {
    icon: PanelTop,
    tone: 'muted',
    describe: ({ count }) => ({
      text: `Открыто «Избранное» · ${pluralize(count, ['сериал', 'сериала', 'сериалов'])}`,
      detail: '',
    }),
  },
  favorites_closed: {
    icon: PanelTop,
    tone: 'muted',
    describe: ({ secondsOpen }) => ({
      text: 'Закрыто «Избранное»',
      detail: `Было открыто ${formatDuration(secondsOpen)}`,
    }),
  },
  login_cta_clicked: {
    icon: LogIn,
    tone: 'primary',
    describe: ({ from }) => ({ text: 'Клик «Войти» в шапке', detail: `Со страницы ${from}` }),
  },
  login_succeeded: { icon: LogIn, tone: 'primary', describe: () => ({ text: 'Вход', detail: '' }) },
  login_failed: {
    icon: CircleAlert,
    tone: 'danger',
    describe: ({ reason }) => ({ text: 'Вход не удался', detail: loginFailures[reason] }),
  },
  logout_clicked: {
    icon: LogOut,
    tone: 'primary',
    describe: () => ({ text: 'Выход из аккаунта', detail: '' }),
  },
  logout_failed: {
    icon: CircleAlert,
    tone: 'danger',
    describe: () => ({ text: 'Выход не удался', detail: '' }),
  },
};
