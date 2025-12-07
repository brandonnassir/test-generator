import React from 'react';
import './EnglishProblem.css';

function EnglishProblem({ problem, number }) {
  // Safely render HTML content from passages
  const createMarkup = (html) => {
    return { __html: html };
  };

  return (
    <div className="english-problem">
      <div className="problem-header">
        <div className="problem-number">Question {number}</div>
        <div className="problem-meta">
          <span className="badge domain">{problem.domain}</span>
          <span className="badge skill">{problem.skill}</span>
          <span className={`badge difficulty diff-${problem.difficulty}`}>
            Difficulty: {problem.difficulty}
          </span>
          {problem.average_surprisal && parseFloat(problem.average_surprisal) > 0 && (
            <span className="badge surprisal" title="Linguistic complexity metric">
              Surprisal: {parseFloat(problem.average_surprisal).toFixed(2)}
            </span>
          )}
        </div>
      </div>

      <div className="problem-content">
        {/* Display passage if it exists */}
        {problem.passage && problem.passage.trim() !== '' && (
          <div className="passage-container">
            <div className="passage-label">Reading Passage</div>
            <div 
              className="passage-text"
              dangerouslySetInnerHTML={createMarkup(problem.passage)}
            />
          </div>
        )}

        {/* Display problem text */}
        <div className="problem-text">
          <div 
            className="question-text"
            dangerouslySetInnerHTML={createMarkup(problem.problem_text)}
          />
        </div>

        {problem.image === 'Yes' && (
          <div className="graphics-coming-soon">
            <span className="graphics-icon">🖼️</span>
            <span className="graphics-text">Graphics coming soon!</span>
          </div>
        )}

        {/* Answer options - English problems are typically all MC */}
        <div className="answer-options">
          {[1, 2, 3, 4].map((optNum) => {
            const optionText = problem[`option_${optNum}`];
            if (!optionText) return null;

            return (
              <div key={optNum} className="option">
                <div className="option-label">{String.fromCharCode(64 + optNum)}</div>
                <div 
                  className="option-text"
                  dangerouslySetInnerHTML={createMarkup(optionText)}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default EnglishProblem;

