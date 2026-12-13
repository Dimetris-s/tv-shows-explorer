import type { ActorHistory } from '@tv/server/contract';

export const selectHistoryOf = (history: ActorHistory | undefined, actorId: string) =>
  history?.actor.actorId === actorId ? history : undefined;
