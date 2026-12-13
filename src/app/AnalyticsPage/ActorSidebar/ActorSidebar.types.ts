import type { ActorsList } from '@tv/server/contract';

export type ActorSidebarProps = {
  actors: ActorsList;
  selectedKey: string | null;
  onSelect: (key: string) => void;
};
