import React from 'react';
import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import './MathProblem.css';

function MathProblem({ problem, number }) {
  // Check if text contains LaTeX commands (without delimiters)
  const hasLatexCommands = (text) => {
    if (!text) return false;
    return /\\frac|\\sqrt|\\left|\\right|\\cdot|\\times|\^|_|\{|\}/.test(text);
  };

  // Parse text with LaTeX expressions
  const renderTextWithLatex = (text, isOption = false) => {
    if (!text) return null;

    // For options that are pure LaTeX (no delimiters), wrap entire text
    if (isOption && hasLatexCommands(text) && !text.includes('\\(') && !text.includes('\\[')) {
      // Check if it looks like a complete math expression
      return <InlineMath math={text} />;
    }

    const parts = [];
    let lastIndex = 0;
    let key = 0;

    // First handle display math \[...\]
    const displayRegex = /\\\[(.*?)\\\]/gs;
    const displayMatches = [];
    let displayMatch;

    while ((displayMatch = displayRegex.exec(text)) !== null) {
      displayMatches.push({
        start: displayMatch.index,
        end: displayMatch.index + displayMatch[0].length,
        content: displayMatch[1],
        type: 'display'
      });
    }

    // Then handle inline math \(...\)
    const inlineRegex = /\\\((.*?)\\\)/gs;
    const inlineMatches = [];
    let inlineMatch;

    while ((inlineMatch = inlineRegex.exec(text)) !== null) {
      // Capture values in block-scoped variables to avoid closure issues
      const matchIndex = inlineMatch.index;
      const matchLength = inlineMatch[0].length;
      const matchContent = inlineMatch[1];
      
      // Check if this match is inside a display math block
      const insideDisplay = displayMatches.some(
        dm => matchIndex >= dm.start && matchIndex < dm.end
      );
      if (!insideDisplay) {
        inlineMatches.push({
          start: matchIndex,
          end: matchIndex + matchLength,
          content: matchContent,
          type: 'inline'
        });
      }
    }

    // Combine and sort all matches
    const allMatches = [...displayMatches, ...inlineMatches].sort((a, b) => a.start - b.start);

    // If no delimited math found but has LaTeX commands, might be raw LaTeX
    if (allMatches.length === 0 && hasLatexCommands(text)) {
      // Try to render as inline math
      try {
        return <InlineMath math={text} />;
      } catch (e) {
        // If KaTeX fails, return as plain text
        return text;
      }
    }

    // Build the parts array
    allMatches.forEach((match, index) => {
      // Add text before this match
      if (match.start > lastIndex) {
        const textBefore = text.substring(lastIndex, match.start);
        if (textBefore) {
          parts.push(<span key={key++}>{textBefore}</span>);
        }
      }

      // Add the math component
      if (match.type === 'display') {
        parts.push(
          <div key={key++} className="math-display">
            <BlockMath math={match.content} />
          </div>
        );
      } else {
        parts.push(
          <span key={key++} className="math-inline">
            <InlineMath math={match.content} />
          </span>
        );
      }

      lastIndex = match.end;
    });

    // Add any remaining text
    if (lastIndex < text.length) {
      parts.push(<span key={key++}>{text.substring(lastIndex)}</span>);
    }

    return parts.length > 0 ? parts : text;
  };

  return (
    <div className="math-problem">
      <div className="problem-header">
        <div className="problem-number">Question {number}</div>
        <div className="problem-meta">
          <span className="badge domain">{problem.domain}</span>
          <span className="badge skill">{problem.skill}</span>
          <span className={`badge difficulty diff-${problem.difficulty}`}>
            Difficulty: {problem.difficulty}
          </span>
          <span className={`badge type ${problem.problem_type === 'MC' ? 'mc' : 'sa'}`}>
            {problem.problem_type === 'MC' ? 'Multiple Choice' : 'Student Answer'}
          </span>
        </div>
      </div>

      <div className="problem-content">
        <div className="problem-text">
          {renderTextWithLatex(problem.problem_text)}
        </div>

        {problem.image === 'Yes' && (
          <div className="graphics-coming-soon">
            <span className="graphics-icon">🖼️</span>
            <span className="graphics-text">Graphics coming soon!</span>
          </div>
        )}

        {problem.problem_type === 'MC' && (
          <div className="answer-options">
            {[1, 2, 3, 4].map((optNum) => {
              const optionText = problem[`option_${optNum}`];
              if (!optionText) return null;

              return (
                <div key={optNum} className="option">
                  <div className="option-label">{String.fromCharCode(64 + optNum)}</div>
                  <div className="option-text">
                    {renderTextWithLatex(optionText, true)}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {problem.problem_type === 'SA' && (
          <div className="student-answer">
            <div className="answer-box">
              <label>Student Answer:</label>
              <input type="text" placeholder="Enter your answer here" disabled />
            </div>
            <p className="sa-note">
              This is a student-produced atm response question. You would grid your answer.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MathProblem;

