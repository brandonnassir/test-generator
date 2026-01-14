import React, { useState } from 'react';
import Welcome from './components/Welcome';
import TestGenerator from './components/TestGenerator';
import AnalyticsDashboard from './components/analytics/AnalyticsDashboard';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('home'); // 'home', 'generator', or 'analytics'

  const renderView = () => {
    switch (currentView) {
      case 'analytics':
        return <AnalyticsDashboard />;
      case 'generator':
        return <TestGenerator />;
      case 'home':
      default:
        return <Welcome onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="App">
      <nav className="app-navigation">
        <button 
          className={`nav-button ${currentView === 'home' ? 'active' : ''}`}
          onClick={() => setCurrentView('home')}
        >
          Home
        </button>
        <button 
          className={`nav-button ${currentView === 'analytics' ? 'active' : ''}`}
          onClick={() => setCurrentView('analytics')}
        >
          Dashboard
        </button>
        <button 
          className={`nav-button ${currentView === 'generator' ? 'active' : ''}`}
          onClick={() => setCurrentView('generator')}
        >
          Generate Test
        </button>
      </nav>
      
      {renderView()}
    </div>
  );
}

export default App;

