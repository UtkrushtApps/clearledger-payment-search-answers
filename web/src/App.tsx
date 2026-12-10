import { FeaturePage } from './pages/FeaturePage';

export function App(): JSX.Element {
  return (
    <main className="app-shell">
      <header className="app-header">
        <span className="brand">ClearLedger</span>
        <span className="environment">Operations</span>
      </header>
      <FeaturePage />
    </main>
  );
}
