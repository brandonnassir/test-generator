import EnglishProblem from './EnglishProblem';
import MathProblem from './MathProblem';
import './PrintableTest.css';

/** The whole test, one question to a page. Hidden on screen and shown only when printing. */
function PrintableTest({ test, selectedModule }) {
  const sections = [
    { title: 'Reading and Writing', subjectTest: test.english, Problem: EnglishProblem },
    { title: 'Mathematics', subjectTest: test.math, Problem: MathProblem },
  ].filter(({ subjectTest }) => subjectTest);

  return (
    <div className="printable-test">
      <div className="print-cover">
        <h1>SAT Adaptive Test</h1>
        <div className="test-metadata">
          <p>Generated: {new Date().toLocaleDateString()}</p>
          <p>{sections.map(({ title }) => title).join(' and ')}</p>
        </div>
      </div>

      {sections.flatMap(({ title, subjectTest, Problem }) =>
        ['1', selectedModule].map((module) => (
          <div className="printable-module" key={title + module}>
            <div className="module-header">
              <h2>
                {title} - Module {module}
                {module === '2A' && ' (Harder)'}
                {module === '2B' && ' (Easier)'}
              </h2>
              <div className="module-info-print">
                Test ID: {subjectTest.test_id} | {subjectTest[`module_${module}`].length} Problems
              </div>
            </div>

            {subjectTest[`module_${module}`].map((problem, i) => (
              <div className="problem-wrapper" key={problem.item_id}>
                <Problem problem={problem} number={i + 1} />
              </div>
            ))}
          </div>
        )),
      )}

      <div className="print-footer">
        <p>End of Test</p>
      </div>
    </div>
  );
}

export default PrintableTest;
