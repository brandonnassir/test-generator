import React, { useMemo } from 'react';
import './Heatmap.css';

// Helper function to get display name for module
const getModuleDisplay = (type) => {
  if (type === '2A') return 'Module 2 (Hard)';
  if (type === '2B') return 'Module 2 (Easy)';
  return `Module ${type}`;
};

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

function QuestionModuleHeatmap({ data }) {
  const heatmapData = useMemo(() => {
    // Get unique question numbers and module types
    const questionNumbers = [...Array(27)].map((_, i) => i + 1);
    const moduleTypes = ['1', '2A', '2B'];
    
    // Calculate average difficulty for each question-module combination
    const matrix = {};
    const moduleTotals = {};
    const questionTotals = {};
    
    questionNumbers.forEach(qn => {
      matrix[qn] = {};
      moduleTypes.forEach(mt => {
        const relevant = data.filter(row => 
          row['Question Number'] === qn && row['Module_Type'] === mt
        );
        
        if (relevant.length > 0) {
          const avg = relevant.reduce((sum, row) => sum + row['Difficulty'], 0) / relevant.length;
          matrix[qn][mt] = avg;
          
          // Accumulate for module averages
          if (!moduleTotals[mt]) {
            moduleTotals[mt] = { sum: 0, count: 0 };
          }
          moduleTotals[mt].sum += avg * relevant.length;
          moduleTotals[mt].count += relevant.length;
          
          // Accumulate for question averages
          if (!questionTotals[qn]) {
            questionTotals[qn] = { sum: 0, count: 0 };
          }
          questionTotals[qn].sum += avg * relevant.length;
          questionTotals[qn].count += relevant.length;
        } else {
          matrix[qn][mt] = null;
        }
      });
    });
    
    // Calculate module averages
    const moduleAvgs = {};
    Object.keys(moduleTotals).forEach(mt => {
      moduleAvgs[mt] = moduleTotals[mt].count > 0 
        ? moduleTotals[mt].sum / moduleTotals[mt].count 
        : 0;
    });
    
    // Calculate overall test average
    const overallSum = Object.values(moduleTotals).reduce((sum, mt) => sum + mt.sum, 0);
    const overallCount = Object.values(moduleTotals).reduce((sum, mt) => sum + mt.count, 0);
    const overallAvg = overallCount > 0 ? overallSum / overallCount : 0;
    
    return {
      matrix,
      moduleAvgs,
      overallAvg,
      questionNumbers,
      moduleTypes
    };
  }, [data]);

  if (data.length === 0) {
    return (
      <div className="chart-container full-width">
        <h3>Average Difficulty by Question Number and Module Type</h3>
        <div className="no-data">
          <p>No data available. Please select at least one test to view this heatmap.</p>
        </div>
      </div>
    );
  }

  const { matrix, moduleAvgs, overallAvg, questionNumbers, moduleTypes } = heatmapData;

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
                    {getModuleDisplay(mt)}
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
                        title={value !== null ? `Q${qn}, ${getModuleDisplay(mt)}: ${value.toFixed(2)}` : 'No data'}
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
              <span className="legend-label">{getModuleDisplay(mt)}:</span>
              <span className="legend-value">{moduleAvgs[mt].toFixed(2)}</span>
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

