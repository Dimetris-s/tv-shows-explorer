import type { FeatureFlags } from '@tv/server/contract';
import type { ComponentType } from 'react';

import { ClassicCard } from '../ClassicCard';
import { TicketCard } from '../TicketCard';
import type { CardProps } from '../types/cardProps';

type CardDesign = {
  Card: ComponentType<CardProps>;
  gridClassName: string;
};

export const DEFAULT_CARD_DESIGN = 'classic';

export const cardDesigns = {
  classic: {
    Card: ClassicCard,
    gridClassName: 'grid grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-3',
  },
  ticket: {
    Card: TicketCard,
    gridClassName: 'grid grid-cols-1 gap-x-8 gap-y-6 lg:grid-cols-2',
  },
} satisfies Record<FeatureFlags['showCardDesign'], CardDesign>;
