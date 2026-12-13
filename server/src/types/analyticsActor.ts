export type AnalyticsActor =
  | { kind: 'anonymous'; deviceId: string }
  | { kind: 'user'; deviceId: string; email: string };

export type ActorId = `user:${string}` | `device:${string}`;

export type InvalidEvent = {
  name: string;
  reason: string;
  payload: unknown;
};

export type RejectedEvent = InvalidEvent & {
  at: number;
  actor: AnalyticsActor;
};
