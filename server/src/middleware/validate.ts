import { zValidator } from '@hono/zod-validator';
import type { ValidationTargets } from 'hono';
import type { ZodType } from 'zod';

import type { ApiError } from '#contract/index.ts';
import { formatValidationError } from '#utils/formatValidationError.ts';

export const validate = <Target extends keyof ValidationTargets, Schema extends ZodType>(
  target: Target,
  schema: Schema,
) =>
  zValidator(target, schema, (result, c) =>
    result.success
      ? undefined
      : c.json<ApiError>({ error: formatValidationError(result.error.issues) }, 400),
  );
