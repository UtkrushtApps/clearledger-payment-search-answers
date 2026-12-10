import type { PaymentSearchViewState } from '@clearledger/shared';
import { formatMoney, formatTimestamp } from '../utils/formatters';

export function FeatureList({ state }: { state: PaymentSearchViewState }): JSX.Element {
  if (state.status === 'success' && state.items.length === 0) {
    return <div className="empty">No payments match this search.</div>;
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Reference</th>
            <th>Customer</th>
            <th>Status</th>
            <th>Created</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {state.items.map((payment) => (
            <tr key={payment.id}>
              <td className="reference">{payment.reference}</td>
              <td>{payment.customerName}</td>
              <td><span className={`badge badge-${payment.status}`}>{payment.status}</span></td>
              <td>{formatTimestamp(payment.createdAt)}</td>
              <td>{formatMoney(payment.amountMinor, payment.currency)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
