import React, { useState } from 'react';
import TestGenerator from './components/TestGenerator';
import AnalyticsDashboard from './components/analytics/AnalyticsDashboard';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('generator'); // 'generator' or 'analytics'

  return (
    <div className="App">
      <nav className="app-navigation">
        <button 
          className={`nav-button ${currentView === 'generator' ? 'active' : ''}`}
          onClick={() => setCurrentView('generator')}
        >
          Generate Test
        </button>
        <button 
          className={`nav-button ${currentView === 'analytics' ? 'active' : ''}`}
          onClick={() => setCurrentView('analytics')}
        >
          Dashboard
        </button>
      </nav>
      
      {currentView === 'generator' ? <TestGenerator /> : <AnalyticsDashboard />}
    </div>
  );
}

export default App;

