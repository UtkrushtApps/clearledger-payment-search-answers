import type { PaymentSearchViewState } from '@clearledger/shared';

export function FeatureSummary({ state }: { state: PaymentSearchViewState }): JSX.Element {
  if (state.status === 'loading') return <p role="status">Searching payments…</p>;
  if (state.status === 'error') return <p role="alert">{state.message}</p>;
  if (state.status === 'success') return <p className="summary">{state.total} payments found</p>;
  return <p className="summary">Enter at least three characters to search.</p>;
}
