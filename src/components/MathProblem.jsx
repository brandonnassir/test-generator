import MathText from './MathText';
import './MathProblem.css';

function MathProblem({ problem, number }) {
  const isMultipleChoice = problem.problem_type === 'MC';

  return (
    <div className="math-problem">
      <div className="problem-header">
        <div className="problem-number">Question {number}</div>
        <div className="problem-meta">
          <span className="badge domain">{problem.domain}</span>
          <span className="badge skill">{problem.skill}</span>
          <span className={`badge difficulty diff-${problem.difficulty}`}>Difficulty: {problem.difficulty}</span>
          <span className={`badge type ${isMultipleChoice ? 'mc' : 'sa'}`}>
            {isMultipleChoice ? 'Multiple Choice' : 'Student Answer'}
          </span>
        </div>
      </div>

      <div className="problem-content">
        <div className="problem-text">
          <MathText text={problem.problem_text} />
        </div>

        {isMultipleChoice ? (
          <div className="answer-options">
            {['A', 'B', 'C', 'D'].map((letter, i) => (
              <div key={letter} className="option">
                <div className="option-label">{letter}</div>
                <div className="option-text">
                  <MathText text={problem[`option_${i + 1}`]} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="student-answer">
            <div className="answer-box">
              <label>
                Student Answer:
                <input type="text" placeholder="Enter your answer here" disabled />
              </label>
            </div>
            <p className="sa-note">This is a student-produced response question. You would type in your answer.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MathProblem;
