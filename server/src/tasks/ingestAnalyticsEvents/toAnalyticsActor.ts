import type { AnalyticsActor } from '#types/analyticsActor.ts';
import type { User } from '#types/user.ts';

export const toAnalyticsActor = (deviceId: string, user: User | null): AnalyticsActor =>
  user ? { kind: 'user', deviceId, email: user.email } : { kind: 'anonymous', deviceId };
