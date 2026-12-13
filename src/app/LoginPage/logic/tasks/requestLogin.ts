import type { LoginRequest, LoginResponse } from '@tv/server/contract';

import { httpPost } from '@/lib/http';

export const requestLogin = async (email: string) => {
  const body: LoginRequest = { email };
  const { user } = await httpPost<LoginResponse>('/api/auth/login', { body });
  return user;
};
