import { findLinkedEmail } from '../../../utils/findLinkedEmail';
import { formatActorLabel } from '../../../utils/formatActorLabel';
import type { HistorySummaryProps } from '../HistorySummary.types';
import { formatActorKind } from './utils/formatActorKind';
import { toStatTiles } from './utils/toStatTiles';

export const useHistorySummaryPresenter = ({ actor, stats, onOpenUser }: HistorySummaryProps) => {
  const linkedEmail = findLinkedEmail(actor);

  return {
    kindLabel: formatActorKind(actor),
    title: formatActorLabel(actor),
    linkedEmail,
    tiles: toStatTiles(stats),
    handleOpenUser: () => {
      if (linkedEmail) onOpenUser(linkedEmail);
    },
  };
};
