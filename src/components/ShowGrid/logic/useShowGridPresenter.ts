import { useFeatureFlag } from '@/lib/featureFlags';

import type { ShowGridProps } from '../ShowGrid.types';
import { cardDesigns, DEFAULT_CARD_DESIGN } from './cardDesigns';

export const useShowGridPresenter = ({ label, shows, highlightedGenre }: ShowGridProps) => {
  const { Card, gridClassName } =
    cardDesigns[useFeatureFlag('showCardDesign') ?? DEFAULT_CARD_DESIGN];

  return { label, shows, highlightedGenre, Card, gridClassName };
};
