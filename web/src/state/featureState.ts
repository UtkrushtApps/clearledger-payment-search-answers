import type { PaymentSearchResponse, PaymentSearchViewState } from '@clearledger/shared';

export type FeatureAction =
  | { type: 'reset' }
  | { type: 'started' }
  | { type: 'succeeded'; result: PaymentSearchResponse }
  | { type: 'failed'; message: string };

export const initialFeatureState: PaymentSearchViewState = { status: 'idle', items: [] };

export function featureReducer(
  state: PaymentSearchViewState,
  action: FeatureAction
): PaymentSearchViewState {
  switch (action.type) {
    case 'reset':
      return initialFeatureState;
    case 'started':
      return { status: 'loading', items: state.items };
    case 'succeeded':
      return { status: 'success', items: action.result.items, total: action.result.total };
    case 'failed':
      return { status: 'error', items: state.items, message: action.message };
  }
}
