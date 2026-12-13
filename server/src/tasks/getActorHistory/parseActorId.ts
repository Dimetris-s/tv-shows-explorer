export type ActorKey = { kind: 'user'; email: string } | { kind: 'device'; deviceId: string };

export const parseActorId = (actorId: string): ActorKey | null => {
  const [prefix, ...rest] = actorId.split(':');
  const value = rest.join(':');
  if (!value) return null;
  if (prefix === 'user') return { kind: 'user', email: value };
  if (prefix === 'device') return { kind: 'device', deviceId: value };
  return null;
};
