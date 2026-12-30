import QuestionModuleHeatmap from './charts/QuestionModuleHeatmap';
import QuestionDomainHeatmap from './charts/QuestionDomainHeatmap';
import DifficultyByTestChart from './charts/DifficultyByTestChart';
import DifficultyByModuleTypeChart from './charts/DifficultyByModuleTypeChart';
import DifficultyBySkillChart from './charts/DifficultyBySkillChart';
import TestPathComparisonChart from './charts/TestPathComparisonChart';
import DifficultyDistributionChart from './charts/DifficultyDistributionChart';
import './VisualizationGrid.css';

function VisualizationGrid({ data, allData }) {
  const questionsPerModule = Math.max(...allData.map(row => row['Question Number']));

  if (data.length === 0) {
    return (
      <div className="visualization-grid">
        <div className="no-data-message">
          <h2>No data matches the current filters</h2>
          <p>Try adjusting your filters to see visualizations</p>
        </div>
      </div>
    );
  }

  return (
    <div className="visualization-grid">
      {/* Main Interactive Heatmaps */}
      <div className="viz-section primary-section">
        <h2>Interactive Heatmaps</h2>
        <p className="section-subtitle">
          Core visualizations showing question-level patterns across modules and domains
        </p>
        
        <div className="chart-row">
          <QuestionModuleHeatmap data={data} questionsPerModule={questionsPerModule} />
        </div>
        
        <div className="chart-row">
          <QuestionDomainHeatmap data={data} questionsPerModule={questionsPerModule} />
        </div>
      </div>

      {/* Test Path Comparison - Subject-based only */}
      <div className="viz-section">
        <h2>Test Path Analysis</h2>
        <p className="section-subtitle">
          Comparison of Module 1+2 (Easy) vs Module 1+2 (Hard) paths (updates only when subject changes)
        </p>
        <div className="chart-row">
          <TestPathComparisonChart data={allData} />
        </div>
      </div>

      {/* Additional Analytics */}
      <div className="viz-section">
        <h2>Additional Analytics</h2>
        <div className="chart-row three-columns">
          <DifficultyDistributionChart data={data} />
          <DifficultyByTestChart data={data} />
          <DifficultyByModuleTypeChart data={data} />
        </div>
        <div className="chart-row">
          <DifficultyBySkillChart data={data} />
        </div>
      </div>
    </div>
  );
}

export default VisualizationGrid;
