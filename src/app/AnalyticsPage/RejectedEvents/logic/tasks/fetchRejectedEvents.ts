import type { RejectedEvent } from '@tv/server/contract';

import { httpGet } from '@/lib/http';

export const fetchRejectedEvents = (signal?: AbortSignal) =>
  httpGet<RejectedEvent[]>('/api/analytics/rejected', { ...(signal && { signal }) });
