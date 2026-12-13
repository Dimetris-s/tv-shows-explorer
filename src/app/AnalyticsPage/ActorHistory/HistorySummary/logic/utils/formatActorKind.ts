import type { AnalyticsActorRef } from '@tv/server/contract';

export const formatActorKind = (actor: AnalyticsActorRef) =>
  actor.kind === 'user' ? 'Пользователь' : 'Анонимный посетитель';
