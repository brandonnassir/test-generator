import { useEffect, useState } from 'react';
import { averageDifficulty, loadExamLabels } from '../../utils/dataLoader';
import FilterPanel from './FilterPanel';
import VisualizationGrid from './VisualizationGrid';
import './AnalyticsDashboard.css';

const NO_FILTERS = {
  'Test #': [],
  'Module_Type': [],
  'Domain': [],
  'Skill': [],
  'Difficulty': [],
  'Question Number': 'all',
};

const passes = (row, filters) =>
  Object.entries(filters).every(([field, wanted]) =>
    Array.isArray(wanted) ? wanted.length === 0 || wanted.includes(row[field]) : wanted === 'all' || wanted === row[field],
  );

function AnalyticsDashboard() {
  const [exams, setExams] = useState(null);
  const [error, setError] = useState(null);
  const [subject, setSubject] = useState('math');
  const [filters, setFilters] = useState(NO_FILTERS);

  useEffect(() => {
    loadExamLabels().then(setExams, (err) => setError(err.message));
  }, []);

  if (error) {
    return (
      <div className="analytics-dashboard">
        <div className="error-container">
          <h2>Error Loading Data</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!exams) {
    return (
      <div className="analytics-dashboard">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading SAT analytics data...</p>
        </div>
      </div>
    );
  }

  const labeled = exams[subject].filter((row) => row['Difficulty']);
  const unlabeledCount = exams[subject].length - labeled.length;
  const filtered = labeled.filter((row) => passes(row, filters));

  return (
    <div className="analytics-dashboard">
      <header className="dashboard-header">
        <h1>SAT Analytics Dashboard</h1>
        <p className="subtitle">Explore the patterns behind official SAT practice exams to study more strategically</p>
      </header>

      <FilterPanel
        subject={subject}
        filters={filters}
        currentData={labeled}
        onFilterChange={(field, value) => setFilters({ ...filters, [field]: value })}
        onSubjectChange={(next) => {
          setSubject(next);
          setFilters(NO_FILTERS);
        }}
        onReset={() => setFilters(NO_FILTERS)}
      />

      <div className="data-summary">
        <div className="summary-card">
          <h3>Total Questions</h3>
          <p className="summary-value">{filtered.length}</p>
        </div>
        <div className="summary-card">
          <h3>Average Difficulty</h3>
          <p className="summary-value">{filtered.length > 0 ? averageDifficulty(filtered).toFixed(2) : 'N/A'}</p>
        </div>
      </div>
      {unlabeledCount > 0 && (
        <p className="data-note">
          {unlabeledCount} of the {exams[subject].length} questions in these exams have no domain, skill or difficulty label, so
          they are not counted here.
        </p>
      )}

      <VisualizationGrid data={filtered} allData={labeled} />
    </div>
  );
}

export default AnalyticsDashboard;
