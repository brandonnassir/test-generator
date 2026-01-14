import React, { useState, useEffect } from 'react';
import { loadCSV, processData } from '../../utils/dataLoader';
import FilterPanel from './FilterPanel';
import VisualizationGrid from './VisualizationGrid';
import './AnalyticsDashboard.css';

function AnalyticsDashboard() {
  const [mathData, setMathData] = useState([]);
  const [englishData, setEnglishData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [filters, setFilters] = useState({
    subject: 'math',
    'Test #': [],
    'Module_Type': [],
    'Domain': [],
    'Skill': [],
    'Difficulty': [],
    'Question Number': 'all'
  });

  // Load CSV data on component mount
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        
        // Load both CSV files
        const [mathRaw, englishRaw] = await Promise.all([
          loadCSV('/sat_math_questions.csv'),
          loadCSV('/sat_rw_questions.csv')
        ]);
        
        // Process the data
        const processedMath = processData(mathRaw, 'math');
        const processedEnglish = processData(englishRaw, 'english');
        
        setMathData(processedMath);
        setEnglishData(processedEnglish);
        setFilteredData(processedMath); // Default to math
        
        setLoading(false);
      } catch (err) {
        console.error('Error loading data:', err);
        setError('Failed to load data. Please ensure CSV files are accessible.');
        setLoading(false);
      }
    };
    
    loadData();
  }, []);

  // Apply filters whenever filters change
  useEffect(() => {
    const currentData = filters.subject === 'math' ? mathData : englishData;
    
    // Apply multi-select filters
    const filtered = currentData.filter(row => {
      // Test # filter (multi-select)
      if (filters['Test #'].length > 0 && !filters['Test #'].includes(row['Test #'])) {
        return false;
      }
      
      // Module Type filter (multi-select)
      if (filters['Module_Type'].length > 0 && !filters['Module_Type'].includes(row['Module_Type'])) {
        return false;
      }
      
      // Domain filter (multi-select)
      if (filters['Domain'].length > 0 && !filters['Domain'].includes(row['Domain'])) {
        return false;
      }
      
      // Skill filter (multi-select)
      if (filters['Skill'].length > 0 && !filters['Skill'].includes(row['Skill'])) {
        return false;
      }
      
      // Difficulty filter (multi-select)
      if (filters['Difficulty'].length > 0 && !filters['Difficulty'].includes(row['Difficulty'])) {
        return false;
      }
      
      // Question Number filter (single select)
      if (filters['Question Number'] !== 'all' && row['Question Number'] !== filters['Question Number']) {
        return false;
      }
      
      return true;
    });
    
    setFilteredData(filtered);
  }, [filters, mathData, englishData]);

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }));
  };

  const handleSubjectChange = (subject) => {
    // Reset filters when changing subject
    setFilters({
      subject: subject,
      'Test #': [],
      'Module_Type': [],
      'Domain': [],
      'Skill': [],
      'Difficulty': [],
      'Question Number': 'all'
    });
  };

  const resetFilters = () => {
    setFilters({
      ...filters,
      'Test #': [],
      'Module_Type': [],
      'Domain': [],
      'Skill': [],
      'Difficulty': [],
      'Question Number': 'all'
    });
  };

  if (loading) {
    return (
      <div className="analytics-dashboard">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading SAT analytics data...</p>
        </div>
      </div>
    );
  }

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

  const currentData = filters.subject === 'math' ? mathData : englishData;

  return (
    <div className="analytics-dashboard">
      <header className="dashboard-header">
        <h1>SAT Analytics Dashboard</h1>
        <p className="subtitle">
          Explore the patterns behind official SAT practice exams to study more strategically
        </p>
      </header>

      <FilterPanel
        filters={filters}
        currentData={currentData}
        onFilterChange={handleFilterChange}
        onSubjectChange={handleSubjectChange}
        onReset={resetFilters}
      />

      <div className="data-summary">
        <div className="summary-card">
          <h3>Total Questions</h3>
          <p className="summary-value">{filteredData.length}</p>
        </div>
        <div className="summary-card">
          <h3>Average Difficulty</h3>
          <p className="summary-value">
            {filteredData.length > 0 
              ? (filteredData.reduce((sum, row) => sum + row['Difficulty'], 0) / filteredData.length).toFixed(2)
              : 'N/A'}
          </p>
        </div>
      </div>

      <VisualizationGrid 
        data={filteredData}
        subject={filters.subject}
        allData={currentData}
      />
    </div>
  );
}

export default AnalyticsDashboard;

