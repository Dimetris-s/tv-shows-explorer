import type { ActorsList } from '@tv/server/contract';

export const isAnalyticsEmpty = ({ users, anonymous, rejectedCount }: ActorsList) =>
  users.length === 0 && anonymous.length === 0 && rejectedCount === 0;
