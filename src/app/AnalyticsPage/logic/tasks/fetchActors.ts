import type { ActorsList } from '@tv/server/contract';

import { httpGet } from '@/lib/http';

export const fetchActors = (signal?: AbortSignal) =>
  httpGet<ActorsList>('/api/analytics/actors', { ...(signal && { signal }) });
