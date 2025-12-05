import React from 'react';
import MathProblem from './MathProblem';
import EnglishProblem from './EnglishProblem';
import 'katex/dist/katex.min.css';
import './PrintableTest.css';

function PrintableTest({ testData, testType, selectedModule, currentSubject }) {
  const getMathTest = () => {
    if (testType === 'both') return testData.math;
    if (testType === 'math_only') return testData;
    return null;
  };

  const getEnglishTest = () => {
    if (testType === 'both') return testData.english;
    if (testType === 'english_only') return testData;
    return null;
  };

  const mathTest = getMathTest();
  const englishTest = getEnglishTest();

  const renderModule = (subject, moduleKey, moduleName) => {
    const test = subject === 'math' ? mathTest : englishTest;
    if (!test) return null;

    const problems = test[moduleKey] || [];
    if (problems.length === 0) return null;

    return (
      <div className="printable-module" key={moduleKey}>
        <div className="module-header">
          <h2>{subject === 'math' ? 'Mathematics' : 'Reading and Writing'} - {moduleName}</h2>
          <div className="module-info-print">
            Test ID: {test.test_id} | {problems.length} Problems
          </div>
        </div>
        
        <div className="problems-list">
          {problems.map((problem, index) => (
            <div className="problem-wrapper" key={index}>
              {subject === 'math' ? (
                <MathProblem problem={problem} number={index + 1} />
              ) : (
                <EnglishProblem problem={problem} number={index + 1} />
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="printable-test">
      <div className="print-cover">
        <h1>SAT Adaptive Test</h1>
        <div className="test-metadata">
          <p>Generated: {new Date().toLocaleDateString()}</p>
          {testType === 'both' && <p>Complete Test (Math & English)</p>}
          {testType === 'math_only' && <p>Math Section Only</p>}
          {testType === 'english_only' && <p>English Section Only</p>}
        </div>
      </div>

      {/* Render Math sections */}
      {(testType === 'both' || testType === 'math_only') && mathTest && (
        <>
          {renderModule('math', 'module_1', 'Module 1')}
          {selectedModule === '2A' && renderModule('math', 'module_2A', 'Module 2A (Harder)')}
          {selectedModule === '2B' && renderModule('math', 'module_2B', 'Module 2B (Easier)')}
        </>
      )}

      {/* Render English sections */}
      {(testType === 'both' || testType === 'english_only') && englishTest && (
        <>
          {renderModule('english', 'module_1', 'Module 1')}
          {selectedModule === '2A' && renderModule('english', 'module_2A', 'Module 2A (Harder)')}
          {selectedModule === '2B' && renderModule('english', 'module_2B', 'Module 2B (Easier)')}
        </>
      )}

      <div className="print-footer">
        <p>End of Test</p>
      </div>
    </div>
  );
}

export default PrintableTest;

