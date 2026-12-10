import type { ApiErrorBody, PaymentSearchRequest, PaymentSearchResponse } from '@clearledger/shared';

function errorMessage(body: unknown): string | undefined {
  if (typeof body !== 'object' || body === null || !('error' in body)) return undefined;
  const error = (body as Partial<ApiErrorBody>).error;
  return typeof error?.message === 'string' ? error.message : undefined;
}

export async function searchPayments(
  query: PaymentSearchRequest,
  signal?: AbortSignal
): Promise<PaymentSearchResponse> {
  const parameters = new URLSearchParams({
    search: query.search,
    page: String(query.page),
    limit: String(query.limit)
  });

  const init: RequestInit = {
    method: 'GET',
    headers: { accept: 'application/json' }
  };
  if (signal !== undefined) init.signal = signal;

  const response = await fetch(`/api/payments?${parameters.toString()}`, init);
  let body: unknown;

  try {
    body = await response.json();
  } catch {
    throw new Error('Payment search returned an unreadable response');
  }

  if (!response.ok) {
    throw new Error(errorMessage(body) ?? 'Payment search failed');
  }

  return body as PaymentSearchResponse;
}
