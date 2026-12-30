import { useState } from 'react';
import { generateTest } from '../generator';
import TestViewer from './TestViewer';
import './TestGenerator.css';

const TEST_TYPES = { math_only: 'Math Only', english_only: 'English Only', both: 'Complete Test' };

function TestGenerator() {
  const [test, setTest] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [testType, setTestType] = useState('math_only');
  const [selectedModule, setSelectedModule] = useState('2A'); // '2A' is the harder Module 2, '2B' the easier one

  const handleGenerateTest = async () => {
    setLoading(true);
    setError(null);
    try {
      setTest(await generateTest(testType));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="test-generator">
      <header className="generator-header">
        <h1>SAT Adaptive Test Generator</h1>
        <p className="subtitle">Practice with tests that statistically mirror official SAT exams</p>
      </header>

      {test ? (
        <TestViewer test={test} selectedModule={selectedModule} onReset={() => setTest(null)} />
      ) : (
        <div className="generator-controls">
          <div className="control-section">
            <h2>Select Test Type</h2>
            <div className="test-type-buttons">
              {Object.entries(TEST_TYPES).map(([type, label]) => (
                <button
                  key={type}
                  className={`type-button ${testType === type ? 'active' : ''}`}
                  aria-pressed={testType === type}
                  onClick={() => setTestType(type)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="control-section">
            <h2>Select Difficulty Path</h2>
            <p className="helper-text">Choose the adaptive module for Module 2 based on desired difficulty</p>
            <div className="difficulty-buttons">
              <button
                className={`difficulty-button ${selectedModule === '2B' ? 'active easy' : ''}`}
                aria-pressed={selectedModule === '2B'}
                onClick={() => setSelectedModule('2B')}
              >
                <span>Standard Difficulty</span>
                <span className="subtext">Module 2B</span>
              </button>
              <button
                className={`difficulty-button ${selectedModule === '2A' ? 'active hard' : ''}`}
                aria-pressed={selectedModule === '2A'}
                onClick={() => setSelectedModule('2A')}
              >
                <span>Advanced Difficulty</span>
                <span className="subtext">Module 2A</span>
              </button>
            </div>
          </div>

          <div className="control-section">
            <button className="generate-button" onClick={handleGenerateTest} disabled={loading}>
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
            <div className="error-message" role="alert">
              <span className="error-icon">!</span>
              <span>The test could not be generated. {error} Please try again.</span>
            </div>
          )}

          <div className="info-section">
            <h3>How It Works</h3>
            <ul>
              <li>Each test is built on the spot, in your browser, with mixed integer linear programming (MILP)</li>
              <li>Every module stays within the limits measured from the seven Bluebook practice exams: domains, skills, difficulty and question types</li>
              <li>On the real SAT, your Module 1 answers decide which Module 2 you get. Here, you choose</li>
              <li>Questions that need a figure are left out</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default TestGenerator;
