import seedDocument from '../data/seed.json' with { type: 'json' };
import type { Payment } from '@clearledger/shared';
import type { InternalPayment, PaymentSeed } from '../models/feature.models.js';
import { runtime } from '../config/runtime.js';

const seed = seedDocument as PaymentSeed;
const MAX_CACHE_ENTRIES = 200;

type SearchResult = { items: Payment[]; total: number };

interface SearchablePayment {
  payment: Payment;
  searchText: string;
  createdAtEpoch: number;
  sequence: number;
}

function loadPayments(): InternalPayment[] {
  const customers = new Map(seed.customers.map((customer) => [customer.id, customer]));

  return Array.from({ length: runtime.expandedRecordCount }, (_, index) => {
    const template = seed.paymentTemplates[index % seed.paymentTemplates.length];
    if (!template) throw new Error('Payment template is missing');

    const customer = customers.get(template.customerId);
    if (!customer) throw new Error('Payment customer is missing');

    const sequence = Math.floor(index / seed.paymentTemplates.length);
    return {
      id: `pay_${String(index + 1).padStart(6, '0')}`,
      reference: sequence === 0 ? template.reference : `${template.reference}-${sequence}`,
      customerId: customer.id,
      customerName: customer.name,
      customerEmail: customer.email,
      amountMinor: template.amountMinor + sequence,
      currency: template.currency,
      status: template.status,
      createdAt: template.createdAt,
      archivedAt: template.archivedAt
    };
  });
}

function preparePayments(): SearchablePayment[] {
  return loadPayments()
    .map(({ customerId: _customerId, ...payment }, sequence): SearchablePayment => ({
      payment,
      searchText: `${payment.reference}\u0000${payment.customerName}`.toLocaleLowerCase(),
      createdAtEpoch: Date.parse(payment.createdAt),
      sequence
    }))
    .sort((left, right) => {
      const timestampOrder = right.createdAtEpoch - left.createdAtEpoch;
      return timestampOrder !== 0 ? timestampOrder : left.sequence - right.sequence;
    });
}

// Sorting and normalization are invariant, so perform them once instead of on every request.
const searchablePayments = preparePayments();

export class PaymentRepository {
  private readonly cache = new Map<string, SearchResult>();

  public search(search: string, page: number, limit: number): SearchResult {
    const normalized = search.toLocaleLowerCase();
    const cacheKey = `${normalized}\u0000${page}\u0000${limit}`;
    const cached = this.cache.get(cacheKey);

    if (cached) {
      // Refresh insertion order to provide bounded least-recently-used behavior.
      this.cache.delete(cacheKey);
      this.cache.set(cacheKey, cached);
      return cached;
    }

    const start = (page - 1) * limit;
    const end = start + limit;
    const items: Payment[] = [];
    let total = 0;

    for (const entry of searchablePayments) {
      if (!entry.searchText.includes(normalized)) continue;
      if (total >= start && total < end) items.push(entry.payment);
      total += 1;
    }

    const result: SearchResult = { items, total };
    this.cache.set(cacheKey, result);

    if (this.cache.size > MAX_CACHE_ENTRIES) {
      const oldestKey = this.cache.keys().next().value as string | undefined;
      if (oldestKey !== undefined) this.cache.delete(oldestKey);
    }

    return result;
  }

  public size(): number {
    return searchablePayments.length;
  }
}
