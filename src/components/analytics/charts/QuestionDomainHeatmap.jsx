import { useMemo } from 'react';
import { averageDifficulty, getUniqueValues } from '../../../utils/dataLoader';
import './Heatmap.css';

// Color interpolation for heatmap based on count
const getCountColor = (value, max) => {
  if (value === null || value === 0 || isNaN(value)) return '#f0f0f0';
  
  // Normalize value between 0 and 1
  const normalized = Math.min(value / max, 1);
  
  // Color scale from light yellow to dark red
  if (normalized < 0.25) {
    // Very light yellow
    return `rgba(255, 237, 160, ${0.3 + normalized * 2})`;
  } else if (normalized < 0.5) {
    // Yellow to Orange
    const factor = (normalized - 0.25) * 4;
    const r = 255;
    const g = Math.round(237 - (237 - 152) * factor);
    const b = Math.round(160 - (160 - 0) * factor);
    return `rgb(${r}, ${g}, ${b})`;
  } else if (normalized < 0.75) {
    // Orange to Red-Orange
    const factor = (normalized - 0.5) * 4;
    const r = 255;
    const g = Math.round(152 - (152 - 76) * factor);
    const b = 0;
    return `rgb(${r}, ${g}, ${b})`;
  } else {
    // Dark Red
    const factor = (normalized - 0.75) * 4;
    const r = Math.round(255 - (255 - 139) * factor);
    const g = Math.round(76 - 76 * factor);
    const b = 0;
    return `rgb(${r}, ${g}, ${b})`;
  }
};

function QuestionDomainHeatmap({ data, questionsPerModule }) {
  const { matrix, domainAvgs, overallAvg, questionNumbers, domains, maxCount } = useMemo(() => {
    const questionNumbers = Array.from({ length: questionsPerModule }, (_, i) => i + 1);
    const domains = getUniqueValues(data, 'Domain');
    const byDomain = (measure) => Object.fromEntries(domains.map(domain => [domain, measure(domain)]));

    // How many questions of each domain appear at each position
    const matrix = Object.fromEntries(questionNumbers.map(qn => [
      qn,
      byDomain(domain => data.filter(row => row['Question Number'] === qn && row['Domain'] === domain).length),
    ]));

    return {
      questionNumbers,
      domains,
      matrix,
      maxCount: Math.max(...questionNumbers.flatMap(qn => Object.values(matrix[qn]))),
      domainAvgs: byDomain(domain => averageDifficulty(data.filter(row => row['Domain'] === domain))),
      overallAvg: averageDifficulty(data),
    };
  }, [data, questionsPerModule]);

  return (
    <div className="chart-container full-width">
      <h3>Domain Distribution by Question Number</h3>
      <p className="chart-subtitle">Heatmap showing domain occurrence count for each question position</p>
      
      <div className="heatmap-container">
        <div className="heatmap-wrapper wide">
          <table className="heatmap-table">
            <thead>
              <tr>
                <th className="header-cell">Question #</th>
                {domains.map(domain => (
                  <th key={domain} className="header-cell domain-header">
                    <div className="rotated-header">{domain}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {questionNumbers.map(qn => (
                <tr key={qn}>
                  <td className="row-header">Q{qn}</td>
                  {domains.map(domain => {
                    const value = matrix[qn][domain];
                    const color = getCountColor(value, maxCount);
                    return (
                      <td
                        key={`${qn}-${domain}`}
                        className="heatmap-cell"
                        style={{
                          backgroundColor: color,
                          color: value > maxCount * 0.5 ? 'white' : 'black',
                          fontWeight: 'bold'
                        }}
                        title={`Q${qn}, ${domain}: ${value} problems`}
                      >
                        {value > 0 ? value : ''}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="heatmap-legend">
          <h4>Statistics</h4>
          <div className="legend-item overall">
            <span className="legend-label">Overall Test Avg Difficulty:</span>
            <span className="legend-value">{overallAvg.toFixed(2)}</span>
          </div>
          <div className="legend-divider"></div>
          <h4>Domain Avg Difficulty</h4>
          <div className="legend-scroll">
            {domains.map(domain => (
              <div key={domain} className="legend-item">
                <span className="legend-label">{domain}:</span>
                <span className="legend-value">{domainAvgs[domain].toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="legend-divider"></div>
          <h4>Count Scale</h4>
          <div className="color-scale">
            <div className="scale-bar">
              <div className="scale-gradient-count"></div>
            </div>
            <div className="scale-labels">
              <span>0</span>
              <span>{Math.round(maxCount / 2)}</span>
              <span>{maxCount}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuestionDomainHeatmap;

