export type AnalyticsActor =
  | { kind: 'anonymous'; deviceId: string }
  | { kind: 'user'; deviceId: string; email: string };

export type ActorId = `user:${string}` | `device:${string}`;
