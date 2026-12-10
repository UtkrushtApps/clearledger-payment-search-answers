import type { PaymentSearchRequest, PaymentSearchResponse } from '@clearledger/shared';
import type { PaymentRepository } from '../repositories/feature.repository.js';
import { runtime } from '../config/runtime.js';

export class PaymentService {
  public constructor(private readonly repository: PaymentRepository) {}

  public async search(query: PaymentSearchRequest): Promise<PaymentSearchResponse> {
    // The deterministic delay models a slower broad search and helps exercise race handling.
    const delay = Math.max(0, 4 - query.search.length) * runtime.simulatedDelayMs;
    if (delay > 0) {
      await new Promise<void>((resolve) => setTimeout(resolve, delay));
    }

    const result = this.repository.search(query.search, query.page, query.limit);
    return {
      items: result.items,
      page: query.page,
      limit: query.limit,
      total: result.total,
      totalPages: result.total === 0 ? 0 : Math.ceil(result.total / query.limit)
    };
  }
}
