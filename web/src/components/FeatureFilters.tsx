import { paymentSearchConstraints } from '@clearledger/shared';

interface FeatureFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
}

export function FeatureFilters({ search, onSearchChange }: FeatureFiltersProps): JSX.Element {
  return (
    <label className="search-field">
      <span>Reference or customer</span>
      <input
        aria-label="Reference or customer"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Start typing to search"
        autoComplete="off"
        maxLength={paymentSearchConstraints.maximumSearchLength}
      />
    </label>
  );
}
