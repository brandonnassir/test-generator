import React from 'react';
import { getUniqueValues } from '../../utils/dataLoader';
import './FilterPanel.css';

function FilterPanel({ filters, currentData, onFilterChange, onSubjectChange, onReset }) {
  // Get unique values for each filter
  const tests = getUniqueValues(currentData, 'Test #');
  const moduleTypes = getUniqueValues(currentData, 'Module_Type');
  const domains = getUniqueValues(currentData, 'Domain');
  const skills = getUniqueValues(currentData, 'Skill');
  const questionNumbers = getUniqueValues(currentData, 'Question Number');
  const difficulties = [1, 2, 3];

  // Helper function to get display name for module
  const getModuleDisplay = (type) => {
    if (type === '2A') return 'Module 2 (Hard)';
    if (type === '2B') return 'Module 2 (Easy)';
    return `Module ${type}`;
  };

  // Handle multi-select toggle
  const handleMultiSelectToggle = (filterName, value) => {
    const currentValues = filters[filterName];
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value];
    onFilterChange(filterName, newValues);
  };

  return (
    <div className="filter-panel">
      <div className="filter-header">
        <h2>Filters</h2>
        <button className="reset-button" onClick={onReset}>
          Reset All Filters
        </button>
      </div>

      <div className="filter-grid">
        {/* Subject Toggle */}
        <div className="filter-group subject-toggle">
          <label>Subject</label>
          <div className="toggle-buttons">
            <button
              className={`toggle-btn ${filters.subject === 'math' ? 'active' : ''}`}
              onClick={() => onSubjectChange('math')}
            >
              Math
            </button>
            <button
              className={`toggle-btn ${filters.subject === 'english' ? 'active' : ''}`}
              onClick={() => onSubjectChange('english')}
            >
              Reading & Writing
            </button>
          </div>
        </div>

        {/* Test Number - Multi-select */}
        <div className="filter-group multi-select">
          <label>Test # (Multi-select)</label>
          <div className="checkbox-group">
            {tests.map(test => (
              <label key={test} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={filters['Test #'].includes(test)}
                  onChange={() => handleMultiSelectToggle('Test #', test)}
                />
                <span>Test {test}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Module Type - Multi-select */}
        <div className="filter-group multi-select">
          <label>Module Type (Multi-select)</label>
          <div className="checkbox-group">
            {moduleTypes.map(type => (
              <label key={type} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={filters['Module_Type'].includes(type)}
                  onChange={() => handleMultiSelectToggle('Module_Type', type)}
                />
                <span>{getModuleDisplay(type)}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Difficulty - Multi-select */}
        <div className="filter-group multi-select">
          <label>Difficulty (Multi-select)</label>
          <div className="checkbox-group">
            {difficulties.map(diff => (
              <label key={diff} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={filters['Difficulty'].includes(diff)}
                  onChange={() => handleMultiSelectToggle('Difficulty', diff)}
                />
                <span>
                  {diff === 1 ? 'Easy (1)' : diff === 2 ? 'Medium (2)' : 'Hard (3)'}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Domain - Multi-select */}
        <div className="filter-group multi-select">
          <label>Domain (Multi-select)</label>
          <div className="checkbox-group scrollable">
            {domains.map(domain => (
              <label key={domain} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={filters['Domain'].includes(domain)}
                  onChange={() => handleMultiSelectToggle('Domain', domain)}
                />
                <span>{domain}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Skill - Multi-select */}
        <div className="filter-group multi-select">
          <label>Skill (Multi-select)</label>
          <div className="checkbox-group scrollable">
            {skills.map(skill => (
              <label key={skill} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={filters['Skill'].includes(skill)}
                  onChange={() => handleMultiSelectToggle('Skill', skill)}
                />
                <span>{skill}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Question Number - Single select */}
        <div className="filter-group">
          <label htmlFor="question-filter">Question Number</label>
          <select
            id="question-filter"
            value={filters['Question Number']}
            onChange={(e) => onFilterChange('Question Number', e.target.value === 'all' ? 'all' : parseInt(e.target.value))}
          >
            <option value="all">All Questions</option>
            {questionNumbers.map(qn => (
              <option key={qn} value={qn}>Question {qn}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="active-filters">
        <h3>Active Filters:</h3>
        <div className="filter-tags">
          {filters['Test #'].length > 0 && (
            <span className="filter-tag">
              Test #: {filters['Test #'].map(t => `Test ${t}`).join(', ')}
              <button 
                className="remove-filter"
                onClick={() => onFilterChange('Test #', [])}
              >
                ×
              </button>
            </span>
          )}
          {filters['Module_Type'].length > 0 && (
            <span className="filter-tag">
              Module: {filters['Module_Type'].map(m => getModuleDisplay(m)).join(', ')}
              <button 
                className="remove-filter"
                onClick={() => onFilterChange('Module_Type', [])}
              >
                ×
              </button>
            </span>
          )}
          {filters['Difficulty'].length > 0 && (
            <span className="filter-tag">
              Difficulty: {filters['Difficulty'].map(d => d === 1 ? 'Easy' : d === 2 ? 'Medium' : 'Hard').join(', ')}
              <button 
                className="remove-filter"
                onClick={() => onFilterChange('Difficulty', [])}
              >
                ×
              </button>
            </span>
          )}
          {filters['Domain'].length > 0 && (
            <span className="filter-tag">
              Domain: {filters['Domain'].join(', ')}
              <button 
                className="remove-filter"
                onClick={() => onFilterChange('Domain', [])}
              >
                ×
              </button>
            </span>
          )}
          {filters['Skill'].length > 0 && (
            <span className="filter-tag">
              Skill: {filters['Skill'].join(', ')}
              <button 
                className="remove-filter"
                onClick={() => onFilterChange('Skill', [])}
              >
                ×
              </button>
            </span>
          )}
          {filters['Question Number'] !== 'all' && (
            <span className="filter-tag">
              Question: {filters['Question Number']}
              <button 
                className="remove-filter"
                onClick={() => onFilterChange('Question Number', 'all')}
              >
                ×
              </button>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default FilterPanel;
