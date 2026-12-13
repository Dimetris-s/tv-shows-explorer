import type { Context } from 'hono';
import { getCookie, setCookie } from 'hono/cookie';

const COOKIE = 'device';
const YEAR_SECONDS = 60 * 60 * 24 * 365;
const OPTIONS = {
  httpOnly: true,
  secure: true,
  sameSite: 'Lax',
  path: '/',
  maxAge: YEAR_SECONDS,
} as const;

export const readDeviceId = (c: Context) => getCookie(c, COOKIE);

export const writeDeviceId = (c: Context, deviceId: string) =>
  setCookie(c, COOKIE, deviceId, OPTIONS);
