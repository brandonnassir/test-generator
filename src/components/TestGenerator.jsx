import React, { useState } from 'react';
import { generateTest } from '../services/api';
import TestViewer from './TestViewer';
import './TestGenerator.css';

function TestGenerator() {
  const [testData, setTestData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [testType, setTestType] = useState('math_only');
  const [selectedModule, setSelectedModule] = useState('2A'); // '2A' for hard, '2B' for easy

  const handleGenerateTest = async () => {
    setLoading(true);
    setError(null);
    setTestData(null);

    try {
      console.log('Generating test with type:', testType);
      const data = await generateTest(testType);
      console.log('Test data received an set to state:', data);
      setTestData(data);
    } catch (err) {
      console.error('Test generation failed:', err);
      setError(err.message || 'Failed to generate test. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setTestData(null);
    setError(null);
  };

  return (
    <div className="test-generator">
      <header className="generator-header">
        <h1>SAT Adaptive Test Generator</h1>
        <p className="subtitle">Practice with tests that statistically mirror official SAT exams</p>
      </header>

      {!testData ? (
        <div className="generator-controls">
          <div className="control-section">
            <h2>Select Test Type</h2>
            <div className="test-type-buttons">
              <button
                className={`type-button ${testType === 'math_only' ? 'active' : ''}`}
                onClick={() => setTestType('math_only')}
              >
                <span>Math Only</span>
              </button>
              <button
                className={`type-button ${testType === 'english_only' ? 'active' : ''}`}
                onClick={() => setTestType('english_only')}
              >
                <span>English Only</span>
              </button>
              <button
                className={`type-button ${testType === 'both' ? 'active' : ''}`}
                onClick={() => setTestType('both')}
              >
                <span>Complete Test</span>
              </button>
            </div>
          </div>

          <div className="control-section">
            <h2>Select Difficulty Path</h2>
            <p className="helper-text">
              Choose the adaptive module for Module 2 based on desired difficulty
            </p>
            <div className="difficulty-buttons">
              <button
                className={`difficulty-button ${selectedModule === '2B' ? 'active easy' : ''}`}
                onClick={() => setSelectedModule('2B')}
              >
                <span>Standard Difficulty</span>
                <span className="subtext">Module 2B</span>
              </button>
              <button
                className={`difficulty-button ${selectedModule === '2A' ? 'active hard' : ''}`}
                onClick={() => setSelectedModule('2A')}
              >
                <span>Advanced Difficulty</span>
                <span className="subtext">Module 2A</span>
              </button>
            </div>
          </div>

          <div className="control-section">
            <button
              className="generate-button"
              onClick={handleGenerateTest}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  <span>Generating Test...</span>
                </>
              ) : (
                <>
                  <span>Generate Test</span>
                  <span className="icon">→</span>
                </>
              )}
            </button>
          </div>

          {error && (
            <div className="error-message">
              <span className="error-icon">!</span>
              <span>{error}</span>
            </div>
          )}

          <div className="info-section">
            <h3>How It Works</h3>
            <ul>
              <li>Tests are assembled from 500,000,000+ pre-computed optimal solutions using MILP optimization</li>
              <li>Module 1 establishes baseline with questions matching official difficulty distributions</li>
              <li>Module 2 adapts based on your selected difficulty path, just like the real SAT</li>
              <li>Each test follows the same structural blueprint as official College Board exams</li>
            </ul>
          </div>
        </div>
      ) : (
        <TestViewer
          testData={testData}
          testType={testType}
          selectedModule={selectedModule}
          onReset={handleReset}
        />
      )}
    </div>
  );
}

export default TestGenerator;

