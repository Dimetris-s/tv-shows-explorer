import { session } from '#stores/session.ts';
import type { User } from '#types/user.ts';

export type LogInResult = {
  sessionId: string;
  user: User;
};

const normalizeEmail = (email: string) => email.trim().toLowerCase();

export const logIn = (email: string): LogInResult => {
  const user = { email: normalizeEmail(email) };
  const sessionId = crypto.randomUUID();
  session[sessionId] = user.email;
  return { sessionId, user };
};
