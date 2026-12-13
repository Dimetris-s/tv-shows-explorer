import { Hono } from 'hono';
import { z } from 'zod';

import type { LoginResponse, Session } from '#contract/index.ts';
import { createDeviceId } from '#tasks/createDeviceId.ts';
import { identifyDevice } from '#tasks/identifyDevice.ts';
import { logIn } from '#tasks/logIn.ts';
import { logOut } from '#tasks/logOut.ts';

import { writeDeviceId } from '#utils/deviceCookie.ts';
import type { AppEnv } from '#types/requestContext.ts';
import { clearSessionId, readSessionId, writeSessionId } from '#utils/sessionCookie.ts';
import { validate } from '#middleware/validate.ts';

const loginBody = z.object({ email: z.string().trim().pipe(z.email()) });

export const auth = new Hono<AppEnv>()
  .get('/me', (c) => c.json<Session>({ user: c.var.user }))
  .post('/login', validate('json', loginBody), (c) => {
    const { sessionId, user } = logIn(c.req.valid('json').email);
    writeSessionId(c, sessionId);
    identifyDevice(c.var.deviceId, user.email);
    return c.json<LoginResponse>({ user });
  })
  .post('/logout', (c) => {
    const sessionId = readSessionId(c);
    if (sessionId) logOut(sessionId);
    clearSessionId(c);
    writeDeviceId(c, createDeviceId());
    return c.body(null, 204);
  });
