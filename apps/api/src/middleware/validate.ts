import type { RequestHandler } from 'express';
import type { z } from 'zod';
import { HttpError } from '../lib/http-error.js';

type Part = 'body' | 'query' | 'params';

/**
 * Validates a request part against a Zod schema. Parsed (and coerced) data is stored in
 * `res.locals.validated[part]`, so handlers never read unvalidated input.
 */
export function validate(part: Part, schema: z.ZodType): RequestHandler {
  return (req, res, next) => {
    const result = schema.safeParse(req[part]);
    if (!result.success) {
      next(
        new HttpError(400, 'VALIDATION_ERROR', 'Request validation failed', result.error.issues),
      );
      return;
    }
    res.locals.validated = { ...(res.locals.validated ?? {}), [part]: result.data };
    next();
  };
}
