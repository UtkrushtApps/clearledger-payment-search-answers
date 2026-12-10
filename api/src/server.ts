import { createApp } from './app.js';
import { runtime } from './config/runtime.js';
import { logger } from './utils/logger.js';

const app = createApp();

const server = app.listen(runtime.port, runtime.host, () => {
  logger.info({ event: 'server_started', host: runtime.host, port: runtime.port });
});

const shutdown = (): void => {
  logger.info({ event: 'server_stopping' });
  server.close(() => process.exit(0));
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
