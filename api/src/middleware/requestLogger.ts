import { randomUUID } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { logger } from '../utils/logger.js';

export function requestLogger(request: Request, response: Response, next: NextFunction): void {
  request.id = randomUUID();
  const startedAt = performance.now();
  response.setHeader('x-request-id', request.id);

  response.on('finish', () => {
    logger.info({
      event: 'request_completed',
      requestId: request.id,
      method: request.method,
      path: request.path,
      status: response.statusCode,
      durationMs: Math.round(performance.now() - startedAt)
    });
  });

  next();
}

declare global {
  namespace Express {
    interface Request {
      id: string;
    }
  }
}
