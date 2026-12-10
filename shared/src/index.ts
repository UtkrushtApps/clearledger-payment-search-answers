export const paymentStatuses = ['authorized', 'captured', 'refunded', 'failed'] as const;
export const currencies = ['EUR', 'GBP', 'SEK'] as const;

export const paymentSearchConstraints = Object.freeze({
  minimumClientSearchLength: 3,
  maximumSearchLength: 200,
  defaultPage: 1,
  maximumPage: 10_000,
  defaultLimit: 20,
  maximumLimit: 100
});

export type PaymentStatus = (typeof paymentStatuses)[number];
export type Currency = (typeof currencies)[number];

export interface Payment {
  id: string;
  reference: string;
  customerName: string;
  customerEmail: string | null;
  amountMinor: number;
  currency: Currency;
  status: PaymentStatus;
  createdAt: string;
  archivedAt: string | null;
}

export interface PaymentSearchRequest {
  search: string;
  page: number;
  limit: number;
}

export interface PaymentSearchResponse {
  items: Payment[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiErrorBody {
  error: {
    code: string;
    message: string;
    requestId: string;
  };
}

export type PaymentSearchViewState =
  | { status: 'idle'; items: Payment[] }
  | { status: 'loading'; items: Payment[] }
  | { status: 'success'; items: Payment[]; total: number }
  | { status: 'error'; items: Payment[]; message: string };
