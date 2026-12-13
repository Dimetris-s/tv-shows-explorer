import type { ActorSummary } from '@tv/server/contract';

export const markSelected = (actors: ActorSummary[], selectedKey: string | null) =>
  actors.map((actor) => ({ actor, isSelected: actor.actorId === selectedKey }));
