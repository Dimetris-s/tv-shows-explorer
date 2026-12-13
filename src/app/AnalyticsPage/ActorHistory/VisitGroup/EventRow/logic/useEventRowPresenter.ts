import { formatClock } from '@/lib/dates';

import type { EventRowProps } from '../EventRow.types';
import { describeEvent } from './utils/describeEvent';

export const useEventRowPresenter = ({ event }: EventRowProps) => {
  const { icon, tone, isFilled = false, text, detail } = describeEvent(event);

  return {
    time: formatClock(event.at),
    Icon: icon,
    tone,
    isFilled,
    text,
    detail,
    isBeforeLogin: event.isBeforeLogin,
  };
};
