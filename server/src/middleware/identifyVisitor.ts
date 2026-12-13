import { createMiddleware } from 'hono/factory';

import { createDeviceId } from '#tasks/createDeviceId.ts';
import { findSessionUser } from '#tasks/findSessionUser.ts';

import { readDeviceId, writeDeviceId } from '#utils/deviceCookie.ts';
import type { AppEnv } from '#types/requestContext.ts';
import { readSessionId } from '#utils/sessionCookie.ts';

export const identifyVisitor = createMiddleware<AppEnv>(async (c, next) => {
  const knownDeviceId = readDeviceId(c);
  const deviceId = knownDeviceId ?? createDeviceId();
  if (!knownDeviceId) writeDeviceId(c, deviceId);
  c.set('deviceId', deviceId);
  c.set('user', findSessionUser(readSessionId(c)));
  await next();
});
