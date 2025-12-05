# SAT Analytics Dashboard - Complete Guide

## Table of Contents
1. [Overview](#overview)
2. [Installation & Setup](#installation--setup)
3. [Features](#features)
4. [Usage Instructions](#usage-instructions)
5. [Architecture](#architecture)
6. [Visualizations Explained](#visualizations-explained)
7. [Troubleshooting](#troubleshooting)

---

## Overview

The SAT Analytics Dashboard is a powerful interactive tool that provides comprehensive insights into SAT exam data, mirroring the analytical capabilities of the Python scripts (`math_analysis.py` and `eng_analysis.py`) but with real-time filtering and dynamic visualization capabilities.

### Key Capabilities
- **Interactive Data Exploration**: Filter and slice data across 8 different dimensions
- **Real-time Updates**: Visualizations update instantly as filters change
- **Comprehensive Analytics**: 8+ different chart types covering all aspects of exam structure
- **Subject Comparison**: Easily switch between Math and Reading & Writing analytics
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

---

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation Steps

1. **Install Dependencies**
   ```bash
   cd algo_main/test_gen_app
   npm install
   ```

   The following packages are now installed:
   - `recharts`: React charting library
   - `papaparse`: CSV parsing library

2. **Verify CSV Files**
   Ensure these files are in the `public/` directory:
   - `sat_math_questions.csv`
   - `sat_rw_questions.csv`

3. **Start the Application**
   ```bash
   npm start
   ```

4. **Access the Dashboard**
   - Open browser to `http://localhost:3000`
   - Click "Analytics Dashboard" in the top navigation

---

## Features

### 1. Dynamic Filtering System

#### Available Filters:
- **Subject**: Math or Reading & Writing
- **Test #**: Filter by specific test (4, 5, 6, 7, 8, 9, 10)
- **Module Type**: Filter by Module 1, 2A, or 2B
- **Difficulty**: Easy (1), Medium (2), or Hard (3)
- **Domain**: Content area (e.g., Algebra, Geometry, Problem-Solving for Math)
- **Skill**: Specific skill tested (e.g., Linear equations, Percentages)
- **Problem Type**: Multiple Choice (MC) or Short Answer (SA)
- **Question Number**: Question position in module (1-27)

#### Filter Features:
- **Active Filter Display**: See all currently applied filters at a glance
- **Quick Remove**: Click × on any filter tag to remove it
- **Reset All**: One-click reset to clear all filters
- **Cascading Logic**: Filters work together to refine your data view

### 2. Real-Time Summary Statistics

Four key metrics updated in real-time:
- **Total Questions**: Count of questions matching current filters
- **Average Difficulty**: Mean difficulty score (1.0 - 3.0)
- **Tests Represented**: Number of unique tests in filtered data
- **Domains Covered**: Number of unique content domains

### 3. Comprehensive Visualizations

#### Overall Distribution
- **Difficulty Distribution Pie Chart**
  - Visual breakdown of Easy/Medium/Hard questions
  - Percentage labels
  - Interactive tooltips

#### Test & Module Analysis
- **Difficulty by Test**: Stacked bars showing difficulty composition per test
- **Difficulty by Module Type**: Compare Module 1, 2A, and 2B difficulty patterns
- **Test Path Comparison**: 
  - Compare Module 1+2B (easier path) vs Module 1+2A (harder path)
  - Line charts showing trends across tests
  - Difference calculations

#### Content Analysis
- **Difficulty by Domain**: Difficulty distribution across content areas
- **Domain by Module Type**: How content is distributed across modules
- **Difficulty by Skill**: Top N skills (configurable: 5, 10, 15, or 20)

#### Question Position Analysis
- **Average Difficulty by Question Number**: Trend line showing difficulty progression
- **Problem Type by Question Number**: MC vs SA distribution across positions

---

## Usage Instructions

### Basic Workflow

1. **Start with Subject Selection**
   - Click either "Math" or "Reading & Writing"
   - This resets all other filters

2. **Apply Filters Progressively**
   - Start broad (e.g., select a test number)
   - Add more specific filters (e.g., module type, then domain)
   - Watch visualizations update in real-time

3. **Explore Visualizations**
   - Scroll through different chart sections
   - Hover over chart elements for detailed tooltips
   - Adjust Top N setting in skill chart for more/fewer skills

4. **Analyze Patterns**
   - Compare difficulty across tests
   - Identify domain distribution patterns
   - Analyze question position trends

5. **Reset and Repeat**
   - Use "Reset All Filters" to start fresh
   - Or remove individual filters using × buttons

### Example Use Cases

#### Use Case 1: Compare Test Difficulty
**Goal**: Determine which test is hardest overall

1. Select subject (Math or Reading & Writing)
2. Leave all filters at "All"
3. View "Difficulty by Test" chart
4. Check average difficulty in tooltips

#### Use Case 2: Analyze Module 2A vs 2B
**Goal**: Understand difficulty difference between paths

1. Select subject
2. Leave other filters at "All"
3. View "Test Path Comparison" charts
4. Observe the difference metrics

#### Use Case 3: Skill-Specific Analysis
**Goal**: Find which skills are most common and their difficulty

1. Select subject
2. Optionally filter by module type or test
3. View "Difficulty by Skill" chart
4. Adjust Top N setting to see more/fewer skills

#### Use Case 4: Question Progression Analysis
**Goal**: See if questions get harder as the module progresses

1. Select subject and optionally test/module
2. View "Question Number Analysis" charts
3. Observe the difficulty trend line

---

## Architecture

### Component Hierarchy

```
App
└── AnalyticsDashboard
    ├── FilterPanel
    │   └── Individual filter dropdowns
    └── VisualizationGrid
        └── Individual Chart Components
            ├── DifficultyDistributionChart
            ├── DifficultyByTestChart
            ├── DifficultyByModuleTypeChart
            ├── DifficultyByDomainChart
            ├── DifficultyBySkillChart
            ├── QuestionNumberAnalysisChart
            ├── TestPathComparisonChart
            └── DomainByModuleTypeChart
```

### Data Flow

1. **Loading**: CSV files loaded on component mount
2. **Processing**: Data cleaned and structured
3. **Filtering**: User selections filter dataset
4. **Visualization**: Charts receive filtered data
5. **Update**: Changes propagate through React state

### Isolation Strategy

The analytics system is completely separated from the test generator:

- **Separate Directory**: All analytics code in `components/analytics/`
- **Independent State**: No shared state between systems
- **Separate Utilities**: Data loading utils in `utils/dataLoader.js`
- **No Cross-Dependencies**: Analytics doesn't import test generator code
- **Navigation Layer**: App.js manages view switching

---

## Visualizations Explained

### 1. Difficulty Distribution (Pie Chart)
**Purpose**: Overview of difficulty balance  
**Insights**: 
- Are questions evenly distributed across difficulty levels?
- What percentage are easy vs medium vs hard?

**Colors**:
- Green: Easy (1)
- Orange: Medium (2)
- Red: Hard (3)

### 2. Difficulty by Test (Stacked Bar Chart)
**Purpose**: Compare difficulty across different test administrations  
**Insights**:
- Which tests are harder overall?
- How consistent is difficulty across tests?
- Do some tests have more hard questions?

### 3. Difficulty by Module Type (Stacked Bar Chart)
**Purpose**: Compare Module 1, 2A, and 2B difficulty  
**Insights**:
- Is Module 2A consistently harder than 2B?
- How does Module 1 compare to adaptive modules?

### 4. Test Path Comparison (Bar + Line Charts)
**Purpose**: Analyze the two possible test paths  
**Insights**:
- How much harder is the 1+2A path vs 1+2B path?
- Is the difference consistent across tests?
- Average difficulty trends

**Note**: Module 1 + 2B = easier path, Module 1 + 2A = harder path

### 5. Difficulty by Domain (Stacked Bar Chart)
**Purpose**: Difficulty distribution across content areas  
**Insights**:
- Which domains are hardest?
- Which domains have more questions?
- Domain-specific difficulty patterns

### 6. Domain by Module Type (Grouped Bar Chart)
**Purpose**: Content distribution across modules  
**Insights**:
- Which domains appear in which modules?
- How is content balanced across the adaptive structure?

### 7. Difficulty by Skill (Stacked Bar Chart)
**Purpose**: Skill-level difficulty analysis  
**Insights**:
- Which skills are most commonly tested?
- Which skills are hardest?
- Skill distribution patterns

**Controls**: Adjust "Top N" to show 5, 10, 15, or 20 skills

### 8. Question Number Analysis (Line + Bar Charts)
**Purpose**: Analyze question position effects  
**Insights**:
- Do questions get harder as the module progresses?
- Where are Short Answer questions positioned?
- Question position patterns

---

## Troubleshooting

### Issue: Dashboard Shows "Failed to load data"

**Possible Causes & Solutions**:

1. **CSV files not in public folder**
   - Verify `sat_math_questions.csv` and `sat_rw_questions.csv` exist in `public/`
   - Run: `ls public/*.csv` to check

2. **File path issues**
   - CSV files must be in `public/` to be accessible
   - Don't move them to `src/` or other locations

3. **CSV format issues**
   - Ensure CSV files have proper headers
   - Check for required columns: Test #, Module, Difficulty, Domain, Skill, etc.

### Issue: Charts Not Displaying

**Possible Causes & Solutions**:

1. **No data matches filters**
   - Click "Reset All Filters" to clear filters
   - Try broader filter selections

2. **Browser compatibility**
   - Use modern browsers (Chrome, Firefox, Safari, Edge)
   - Clear browser cache and reload

### Issue: Filters Not Working

**Solutions**:
1. Check browser console for errors (F12)
2. Ensure React app is running in development mode
3. Verify CSV data has the expected column names

### Issue: Slow Performance

**Solutions**:
1. Use more specific filters to reduce data volume
2. Close other browser tabs
3. Consider reducing Top N in skill chart

### Issue: Mobile Display Issues

**Solutions**:
1. Rotate device to landscape for better chart viewing
2. Use pinch-to-zoom on charts
3. Scroll horizontally on wide charts

---

## Data Requirements

### Required CSV Columns

Both CSV files must contain these columns:
- `Test #`: Integer test number
- `Section`: "Math" or "Reading and Writing"
- `Module`: "Module 1", "Module 2A", or "Module 2B"
- `Question Number`: Integer 1-27
- `Domain`: Content domain string
- `Skill`: Specific skill string
- `Problem Type`: "MC" or "SA"
- `Difficulty`: 1, 2, or 3 (or numeric equivalents)

### Optional Columns
- `average_suprisal`: For English surprisal analysis (future feature)
- Other metadata columns (ignored by dashboard)

---

## Technical Notes

### Performance Optimization
- CSV files loaded once on mount
- All filtering done client-side
- React.memo used for chart components (implicit in Recharts)
- Efficient data structures for grouping/aggregation

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Accessibility
- All filters have proper labels
- Charts have descriptive titles
- Color choices consider color blindness (where feasible)
- Keyboard navigation supported

---

## Comparison with Python Analysis

The dashboard provides equivalent insights to the Python scripts:

| Python Analysis | Dashboard Equivalent |
|----------------|---------------------|
| `difficulty_by_test.png` | Difficulty by Test chart |
| `difficulty_by_module_type.png` | Difficulty by Module Type chart |
| `difficulty_by_domain.png` | Difficulty by Domain chart |
| `difficulty_by_skill.png` | Difficulty by Skill chart |
| `question_number_analysis.png` | Question Number Analysis charts |
| `test_path_comparison.png` | Test Path Comparison charts |
| `domain_distribution_by_module_type.png` | Domain by Module Type chart |

**Advantages of Dashboard**:
- Interactive filtering
- Real-time updates
- No need to regenerate images
- Easier to explore data patterns
- Share via URL (future enhancement)

---

## Future Enhancements

### Planned Features
1. **Export Capabilities**
   - Download charts as PNG/SVG
   - Export filtered data as CSV
   - Generate PDF reports

2. **Advanced Analytics**
   - Correlation analysis
   - Statistical significance testing
   - Trend predictions

3. **Comparison Mode**
   - Side-by-side filter comparisons
   - Diff highlighting

4. **Surprisal Analysis**
   - Full integration of English surprisal data
   - Correlation visualizations

5. **URL State Management**
   - Save filter combinations in URL
   - Share specific views via link

6. **Custom Ranges**
   - Filter by difficulty ranges (e.g., 1.5-2.5)
   - Multi-select for domains/skills

---

## Support

For questions or issues:
1. Check this guide's Troubleshooting section
2. Review the component-level README in `src/components/analytics/README.md`
3. Check browser console for error messages
4. Verify CSV file format and contents

---

## Version History

### v1.0.0 (Current)
- Initial release
- 8 visualization types
- 8 filter dimensions
- Math and Reading & Writing support
- Responsive design
- Real-time summary statistics

---

## Credits

**Data Source**: College Board SAT Practice Tests  
**Analysis Methodology**: Based on `math_analysis.py` and `eng_analysis.py`  
**Visualization Library**: Recharts  
**CSV Parsing**: PapaParse  
**Framework**: React 18

