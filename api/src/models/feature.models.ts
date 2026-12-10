import type { Currency, PaymentStatus } from '@clearledger/shared';

export interface SeedCustomer {
  id: string;
  name: string;
  email: string | null;
}

export interface SeedPaymentTemplate {
  reference: string;
  customerId: string;
  amountMinor: number;
  currency: Currency;
  status: PaymentStatus;
  createdAt: string;
  archivedAt: string | null;
}

export interface PaymentSeed {
  customers: SeedCustomer[];
  paymentTemplates: SeedPaymentTemplate[];
}

export interface InternalPayment {
  id: string;
  reference: string;
  customerId: string;
  customerName: string;
  customerEmail: string | null;
  amountMinor: number;
  currency: Currency;
  status: PaymentStatus;
  createdAt: string;
  archivedAt: string | null;
}

export interface PaymentQuery {
  search: string;
  page: number;
  limit: number;
}
