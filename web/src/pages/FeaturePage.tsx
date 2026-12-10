import { useState } from 'react';
import { FeatureFilters } from '../components/FeatureFilters';
import { FeatureList } from '../components/FeatureList';
import { FeatureSummary } from '../components/FeatureSummary';
import { useFeatureData } from '../hooks/useFeatureData';

export function FeaturePage(): JSX.Element {
  const [search, setSearch] = useState('');
  const result = useFeatureData(search);

  return (
    <section className="page">
      <div>
        <p className="eyebrow">Payment investigation</p>
        <h1>Search payments</h1>
        <p className="subtitle">Find a payment by its reference or customer name.</p>
      </div>
      <FeatureFilters search={search} onSearchChange={setSearch} />
      <FeatureSummary state={result.state} />
      <FeatureList state={result.state} />
    </section>
  );
}
