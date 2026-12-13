import type { ActorsList } from '@tv/server/contract';

import { REJECTED_KEY } from '../../utils/selectionKey';

export const pickLatestActorKey = (actors: ActorsList | undefined) => {
  if (!actors) return null;
  const [latest] = [...actors.users, ...actors.anonymous].sort(
    (a, b) => b.lastSeenAt - a.lastSeenAt,
  );
  if (latest) return latest.actorId;
  return actors.rejectedCount > 0 ? REJECTED_KEY : null;
};
