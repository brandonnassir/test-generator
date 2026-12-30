import { useState } from 'react';
import { createPortal } from 'react-dom';
import EnglishProblem from './EnglishProblem';
import MathProblem from './MathProblem';
import PrintableTest from './PrintableTest';
import './TestViewer.css';

const SUBJECTS = {
  math: { label: 'Mathematics', Problem: MathProblem },
  english: { label: 'Reading and Writing', Problem: EnglishProblem },
};

/** test holds a math test, an english test, or both. selectedModule is '2A' (harder) or '2B' (easier). */
function TestViewer({ test, selectedModule, onReset }) {
  const [subject, setSubject] = useState(test.math ? 'math' : 'english');
  const [module, setModule] = useState('1');
  const [index, setIndex] = useState(0);

  const subjectTest = test[subject];
  const problems = subjectTest[`module_${module}`];
  const { Problem } = SUBJECTS[subject];

  const openModule = (nextSubject, nextModule) => {
    setSubject(nextSubject);
    setModule(nextModule);
    setIndex(0);
  };

  // Printing swaps the page for the hidden PrintableTest below, so "Save as PDF" gives the whole test.
  const exportToPDF = () => {
    const title = document.title;
    document.title = `SAT Test ${subjectTest.test_id}`; // browsers suggest the page title as the file name
    window.addEventListener('afterprint', () => { document.title = title; }, { once: true });
    window.print();
  };

  return (
    <div className="test-viewer">
      <div className="viewer-header">
        <h2>Test Preview</h2>
        <div className="header-buttons">
          <button className="export-button" onClick={exportToPDF} title="Opens the print dialog. Save as PDF from there">
            Export as PDF
          </button>
          <button className="new-test-button" onClick={onReset}>
            ← Generate New Test
          </button>
        </div>
      </div>

      {test.math && test.english && (
        <div className="subject-selector">
          {Object.entries(SUBJECTS).map(([key, { label }]) => (
            <button key={key} className={`subject-tab ${subject === key ? 'active' : ''}`} onClick={() => openModule(key, '1')}>
              {label}
            </button>
          ))}
        </div>
      )}

      <div className="module-selector">
        {['1', selectedModule].map((key) => (
          <button key={key} className={`module-tab ${module === key ? 'active' : ''}`} onClick={() => openModule(subject, key)}>
            Module {key}
            <span className="module-info">
              {key === '2A' && 'Harder, '}
              {key === '2B' && 'Easier, '}
              {subjectTest[`module_${key}`].length} problems
            </span>
          </button>
        ))}
      </div>

      <div className="test-info-bar">
        <div className="info-item">
          <span className="label">Test ID:</span>
          <span className="value">{subjectTest.test_id}</span>
        </div>
        <div className="info-item">
          <span className="label">Current Module:</span>
          <span className="value">Module {module}</span>
        </div>
        <div className="info-item">
          <span className="label">Problem:</span>
          <span className="value">{index + 1} of {problems.length}</span>
        </div>
      </div>

      <div className="problem-container">
        <Problem problem={problems[index]} number={index + 1} />
      </div>

      <div className="navigation">
        <button className="nav-button prev" onClick={() => setIndex(index - 1)} disabled={index === 0}>
          ← Previous
        </button>
        <div className="progress-dots">
          {problems.map((problem, i) => (
            <button
              key={problem.item_id}
              className={`dot ${i === index ? 'active' : ''}`}
              onClick={() => setIndex(i)}
              title={`Problem ${i + 1}`}
              aria-label={`Problem ${i + 1}`}
            />
          ))}
        </div>
        <button className="nav-button next" onClick={() => setIndex(index + 1)} disabled={index === problems.length - 1}>
          Next →
        </button>
      </div>

      {createPortal(<PrintableTest test={test} selectedModule={selectedModule} />, document.body)}
    </div>
  );
}

export default TestViewer;
