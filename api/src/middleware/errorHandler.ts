import type { NextFunction, Request, Response } from 'express';
import type { ApiErrorBody } from '@clearledger/shared';
import { HttpError } from '../utils/httpErrors.js';
import { logger } from '../utils/logger.js';

export function notFoundHandler(request: Request, _response: Response, next: NextFunction): void {
  next(new HttpError(404, 'NOT_FOUND', `No resource exists at ${request.path}`));
}

function isMalformedJson(error: unknown): boolean {
  return error instanceof SyntaxError &&
    typeof error === 'object' &&
    error !== null &&
    'status' in error &&
    error.status === 400;
}

export function errorHandler(
  error: unknown,
  request: Request,
  response: Response<ApiErrorBody>,
  _next: NextFunction
): void {
  const known = error instanceof HttpError;
  const malformedJson = isMalformedJson(error);
  const status = known ? error.status : malformedJson ? 400 : 500;
  const code = known ? error.code : malformedJson ? 'INVALID_JSON' : 'INTERNAL_ERROR';
  const message = known
    ? error.message
    : malformedJson
      ? 'The request body must contain valid JSON'
      : 'The request could not be completed';

  const details = {
    event: 'request_failed',
    requestId: request.id,
    method: request.method,
    path: request.path,
    status,
    code
  };

  if (status >= 500) logger.error(details);
  else logger.warn(details);

  response.status(status).json({ error: { code, message, requestId: request.id } });
}
