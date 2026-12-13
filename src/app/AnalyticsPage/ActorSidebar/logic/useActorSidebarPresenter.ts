import { isRejectedKey, REJECTED_KEY } from '../../utils/selectionKey';
import type { ActorSidebarProps } from '../ActorSidebar.types';
import { formatGroupTitle } from './utils/formatGroupTitle';
import { markSelected } from './utils/markSelected';

export const useActorSidebarPresenter = ({ actors, selectedKey, onSelect }: ActorSidebarProps) => {
  const handleSelect = (key: string) => () => onSelect(key);

  return {
    users: markSelected(actors.users, selectedKey),
    anonymous: markSelected(actors.anonymous, selectedKey),
    isUsersEmpty: actors.users.length === 0,
    isAnonymousEmpty: actors.anonymous.length === 0,
    usersTitle: formatGroupTitle('Пользователи', actors.users.length),
    anonymousTitle: formatGroupTitle('Анонимы', actors.anonymous.length),
    rejectedCount: actors.rejectedCount,
    isRejectedSelected: isRejectedKey(selectedKey),
    handleSelect,
    handleRejectedSelect: handleSelect(REJECTED_KEY),
  };
};
