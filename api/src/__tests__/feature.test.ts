import { describe, expect, it } from 'vitest';
import request from 'supertest';
import { createApp } from '../app.js';
import { PaymentRepository } from '../repositories/feature.repository.js';

const app = createApp();

describe('payment search API', () => {
  it('rejects unsafe pagination', async () => {
    const response = await request(app)
      .get('/api/payments')
      .query({ search: 'INV', page: -2, limit: 500 });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('INVALID_QUERY');
    expect(response.headers['x-request-id']).toBe(response.body.error.requestId);
  });

  it('keeps a valid page bounded', async () => {
    const response = await request(app)
      .get('/api/payments')
      .query({ search: 'INV', page: 1, limit: 50 });

    expect(response.status).toBe(200);
    expect(response.body.items.length).toBeLessThanOrEqual(50);
    expect(response.body.page).toBe(1);
    expect(response.body.limit).toBe(50);
  });

  it('rejects repeated and non-integer query parameters', async () => {
    const repeated = await request(app).get('/api/payments?search=INV&page=1&page=2&limit=20');
    const decimal = await request(app).get('/api/payments').query({ search: 'INV', page: '1.5', limit: 20 });

    expect(repeated.status).toBe(400);
    expect(repeated.body.error.code).toBe('INVALID_QUERY');
    expect(decimal.status).toBe(400);
  });

  it('returns an empty, stable page when the page is beyond the result set', async () => {
    const response = await request(app)
      .get('/api/payments')
      .query({ search: 'INV-1042', page: 10_000, limit: 20 });

    expect(response.status).toBe(200);
    expect(response.body.page).toBe(10_000);
    expect(response.body.items).toEqual([]);
    expect(response.body.total).toBeGreaterThanOrEqual(0);
  });

  it('serves repeated repository searches within the latency budget', () => {
    const repository = new PaymentRepository();
    repository.search('market', 1, 20);

    const startedAt = performance.now();
    for (let index = 0; index < 100; index += 1) repository.search('market', 1, 20);
    const duration = performance.now() - startedAt;

    expect(duration).toBeLessThan(120);
  });
});
