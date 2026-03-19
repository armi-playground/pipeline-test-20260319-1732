import { HealthStatusIndicator } from './HealthStatus';
import { ItemsList } from './ItemsList';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1 className="header-title">ARMI Items</h1>
        <HealthStatusIndicator />
      </header>

      <main className="main">
        <section className="items-section">
          <h2 className="section-title">Items</h2>
          <ItemsList />
        </section>
      </main>
    </div>
  );
}

export default App;
