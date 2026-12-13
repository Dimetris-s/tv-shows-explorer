import { useEffect } from 'react';

import { trackOnce } from '@/lib/analytics';
import { useFeatureFlag } from '@/lib/featureFlags';

import type { ShowGridProps } from '../ShowGrid.types';
import { cardDesigns, DEFAULT_CARD_DESIGN } from './cardDesigns';

export const useShowGridPresenter = ({ label, shows, highlightedGenre }: ShowGridProps) => {
  const design = useFeatureFlag('showCardDesign') ?? DEFAULT_CARD_DESIGN;
  const { Card, gridClassName } = cardDesigns[design];

  useEffect(() => {
    trackOnce(`card_design:${design}`, { name: 'card_design_exposed', props: { design } });
  }, [design]);

  return { label, shows, highlightedGenre, Card, gridClassName };
};
