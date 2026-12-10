import express, { type Express } from 'express';
import { createRoutes } from './routes/index.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { requestLogger } from './middleware/requestLogger.js';

export function createApp(): Express {
  const app = express();
  app.disable('x-powered-by');

  // Install request metadata before parsers so parser failures also receive a request ID.
  app.use(requestLogger);
  app.use(express.json({ limit: '32kb' }));

  app.get('/health', (_request, response) => response.json({ status: 'ok' }));
  app.use('/api', createRoutes());
  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
