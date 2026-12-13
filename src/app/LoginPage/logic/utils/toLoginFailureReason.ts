import type { AnalyticsEventProps } from '@tv/server/contract';

import { HttpError } from '@/lib/http';

const BAD_REQUEST = 400;

export const toLoginFailureReason = (
  error: unknown,
): AnalyticsEventProps['login_failed']['reason'] =>
  error instanceof HttpError && error.status === BAD_REQUEST ? 'invalid_email' : 'network';
