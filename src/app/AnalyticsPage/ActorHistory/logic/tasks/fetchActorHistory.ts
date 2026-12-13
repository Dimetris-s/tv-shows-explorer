import type { ActorHistory } from '@tv/server/contract';

import { httpGet } from '@/lib/http';

export const fetchActorHistory = (actorId: string, signal?: AbortSignal) =>
  httpGet<ActorHistory>(`/api/analytics/actors/${encodeURIComponent(actorId)}`, {
    ...(signal && { signal }),
  });
