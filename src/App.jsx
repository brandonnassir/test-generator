import { lazy, Suspense, useState } from 'react';
import Welcome from './components/Welcome';
import './App.css';

// The charts and the math renderer are large, so each loads the first time its page is opened.
const TestGenerator = lazy(() => import('./components/TestGenerator'));
const AnalyticsDashboard = lazy(() => import('./components/analytics/AnalyticsDashboard'));

const PAGES = { home: 'Home', analytics: 'Dashboard', generator: 'Generate Test' };

function App() {
  const [currentView, setCurrentView] = useState('home');

  return (
    <div className="App">
      <nav className="app-navigation">
        {Object.entries(PAGES).map(([view, label]) => (
          <button
            key={view}
            className={`app-nav-button ${currentView === view ? 'active' : ''}`}
            aria-current={currentView === view ? 'page' : undefined}
            onClick={() => setCurrentView(view)}
          >
            {label}
          </button>
        ))}
      </nav>

      <Suspense fallback={<p className="page-loading">Loading...</p>}>
        {currentView === 'home' && <Welcome onNavigate={setCurrentView} />}
        {currentView === 'analytics' && <AnalyticsDashboard />}
        {currentView === 'generator' && <TestGenerator />}
      </Suspense>
    </div>
  );
}

export default App;
