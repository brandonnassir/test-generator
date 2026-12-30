import './EnglishProblem.css';

// The passages keep a short list of plain HTML tags, checked by optimizer/prepare_questions.py.
const markup = (html) => ({ __html: html });

function EnglishProblem({ problem, number }) {
  return (
    <div className="english-problem">
      <div className="problem-header">
        <div className="problem-number">Question {number}</div>
        <div className="problem-meta">
          <span className="badge domain">{problem.domain}</span>
          <span className="badge skill">{problem.skill}</span>
          <span className={`badge difficulty diff-${problem.difficulty}`}>Difficulty: {problem.difficulty}</span>
          {problem.average_surprisal > 0 && (
            <span className="badge surprisal" title="Linguistic complexity metric">
              Surprisal: {problem.average_surprisal.toFixed(2)}
            </span>
          )}
        </div>
      </div>

      <div className="problem-content">
        <div className="passage-container">
          <div className="passage-label">Reading Passage</div>
          <div className="passage-text" dangerouslySetInnerHTML={markup(problem.passage)} />
        </div>

        <div className="question-text" dangerouslySetInnerHTML={markup(problem.problem_text)} />

        <div className="answer-options">
          {['A', 'B', 'C', 'D'].map((letter, i) => (
            <div key={letter} className="option">
              <div className="option-label">{letter}</div>
              <div className="option-text" dangerouslySetInnerHTML={markup(problem[`option_${i + 1}`])} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default EnglishProblem;
