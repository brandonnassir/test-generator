import { useMemo } from 'react';
import { averageDifficulty, moduleNames } from '../../../utils/dataLoader';
import './Heatmap.css';

// Color interpolation for heatmap
const getColor = (value, min = 1, max = 3) => {
  if (value === null || isNaN(value)) return '#e0e0e0';
  
  // Normalize value between 0 and 1
  const normalized = (value - min) / (max - min);
  
  // Color scale from green (1) to yellow (2) to red (3)
  if (normalized < 0.5) {
    // Green to Yellow
    const r = Math.round(46 + (243 - 46) * (normalized * 2));
    const g = Math.round(204 + (156 - 204) * (normalized * 2));
    const b = Math.round(113 + (18 - 113) * (normalized * 2));
    return `rgb(${r}, ${g}, ${b})`;
  } else {
    // Yellow to Red
    const r = Math.round(243 + (231 - 243) * ((normalized - 0.5) * 2));
    const g = Math.round(156 + (76 - 156) * ((normalized - 0.5) * 2));
    const b = Math.round(18 + (60 - 18) * ((normalized - 0.5) * 2));
    return `rgb(${r}, ${g}, ${b})`;
  }
};

const moduleTypes = Object.keys(moduleNames);

function QuestionModuleHeatmap({ data, questionsPerModule }) {
  const { matrix, moduleAvgs, overallAvg, questionNumbers } = useMemo(() => {
    // Average difficulty of the matching questions, or null when a filter leaves none
    const averageOf = (matches) => {
      const rows = data.filter(matches);
      return rows.length > 0 ? averageDifficulty(rows) : null;
    };
    const byModule = (average) => Object.fromEntries(moduleTypes.map(mt => [mt, average(mt)]));
    const questionNumbers = Array.from({ length: questionsPerModule }, (_, i) => i + 1);

    return {
      questionNumbers,
      matrix: Object.fromEntries(questionNumbers.map(qn => [
        qn,
        byModule(mt => averageOf(row => row['Question Number'] === qn && row['Module_Type'] === mt)),
      ])),
      moduleAvgs: byModule(mt => averageOf(row => row['Module_Type'] === mt)),
      overallAvg: averageDifficulty(data),
    };
  }, [data, questionsPerModule]);

  return (
    <div className="chart-container full-width">
      <h3>Average Difficulty by Question Number and Module Type</h3>
      <p className="chart-subtitle">Heatmap showing average difficulty for each question position across modules</p>
      
      <div className="heatmap-container">
        <div className="heatmap-wrapper">
          <table className="heatmap-table">
            <thead>
              <tr>
                <th className="header-cell">Question #</th>
                {moduleTypes.map(mt => (
                  <th key={mt} className="header-cell module-header">
                    {moduleNames[mt]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {questionNumbers.map(qn => (
                <tr key={qn}>
                  <td className="row-header">Q{qn}</td>
                  {moduleTypes.map(mt => {
                    const value = matrix[qn][mt];
                    return (
                      <td
                        key={`${qn}-${mt}`}
                        className="heatmap-cell"
                        style={{
                          backgroundColor: getColor(value),
                          color: value !== null && value >= 2 ? 'white' : 'black',
                          fontWeight: 'bold'
                        }}
                        title={value !== null ? `Q${qn}, ${moduleNames[mt]}: ${value.toFixed(2)}` : 'No data'}
                      >
                        {value !== null ? value.toFixed(2) : '—'}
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
            <span className="legend-label">Overall Test Avg:</span>
            <span className="legend-value">{overallAvg.toFixed(2)}</span>
          </div>
          <div className="legend-divider"></div>
          {moduleTypes.map(mt => (
            <div key={mt} className="legend-item">
              <span className="legend-label">{moduleNames[mt]}:</span>
              <span className="legend-value">{moduleAvgs[mt] !== null ? moduleAvgs[mt].toFixed(2) : '—'}</span>
            </div>
          ))}
          <div className="legend-divider"></div>
          <h4>Color Scale</h4>
          <div className="color-scale">
            <div className="scale-bar">
              <div className="scale-gradient"></div>
            </div>
            <div className="scale-labels">
              <span>1.0 (Easy)</span>
              <span>2.0 (Medium)</span>
              <span>3.0 (Hard)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuestionModuleHeatmap;

