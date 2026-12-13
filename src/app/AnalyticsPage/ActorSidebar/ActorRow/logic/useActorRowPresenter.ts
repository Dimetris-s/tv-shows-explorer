import { findLinkedEmail } from '../../../utils/findLinkedEmail';
import { formatActorLabel } from '../../../utils/formatActorLabel';
import type { ActorRowProps } from '../ActorRow.types';
import { formatActorMeta } from './utils/formatActorMeta';

export const useActorRowPresenter = ({ actor, isSelected, onSelect }: ActorRowProps) => ({
  label: formatActorLabel(actor),
  meta: formatActorMeta(actor),
  linkedEmail: findLinkedEmail(actor),
  isSelected,
  handleClick: onSelect,
});
