import { isRejectedKey } from '../../utils/selectionKey';

export const toActorId = (selectedKey: string | null) =>
  isRejectedKey(selectedKey) ? null : selectedKey;
