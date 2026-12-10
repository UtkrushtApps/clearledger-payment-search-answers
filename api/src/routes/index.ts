import { Router } from 'express';
import { createPaymentRoutes } from './feature.routes.js';

export function createRoutes(): Router {
  const router = Router();
  router.use('/payments', createPaymentRoutes());
  return router;
}
