import { Router } from 'express';
import { PaymentController } from '../controllers/feature.controller.js';
import { PaymentService } from '../services/feature.service.js';
import { PaymentRepository } from '../repositories/feature.repository.js';

export function createPaymentRoutes(): Router {
  const router = Router();
  const repository = new PaymentRepository();
  const service = new PaymentService(repository);
  const controller = new PaymentController(service);
  router.get('/', controller.search);
  return router;
}
