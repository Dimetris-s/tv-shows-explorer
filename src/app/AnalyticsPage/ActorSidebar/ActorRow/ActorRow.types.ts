import type { ActorSummary } from '@tv/server/contract';

export type ActorRowProps = {
  actor: ActorSummary;
  isSelected: boolean;
  onSelect: () => void;
};
