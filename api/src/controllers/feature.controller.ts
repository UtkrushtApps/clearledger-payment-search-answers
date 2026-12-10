import type { NextFunction, Request, Response } from 'express';
import {
  paymentSearchConstraints,
  type PaymentSearchRequest,
  type PaymentSearchResponse
} from '@clearledger/shared';
import type { PaymentService } from '../services/feature.service.js';
import { boundedPositiveInteger, limitedSingleText } from '../utils/validation.js';

export class PaymentController {
  public constructor(private readonly service: PaymentService) {}

  public readonly search = async (
    request: Request,
    response: Response<PaymentSearchResponse>,
    next: NextFunction
  ): Promise<void> => {
    try {
      const query: PaymentSearchRequest = {
        search: limitedSingleText(
          request.query.search ?? '',
          'search',
          paymentSearchConstraints.maximumSearchLength
        ),
        page: boundedPositiveInteger(
          request.query.page ?? String(paymentSearchConstraints.defaultPage),
          'page',
          paymentSearchConstraints.maximumPage
        ),
        limit: boundedPositiveInteger(
          request.query.limit ?? String(paymentSearchConstraints.defaultLimit),
          'limit',
          paymentSearchConstraints.maximumLimit
        )
      };

      const result = await this.service.search(query);
      response.json(result);
    } catch (error: unknown) {
      next(error);
    }
  };
}
