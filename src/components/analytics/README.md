# SAT Analytics Dashboard

## Overview

The Analytics Dashboard is an interactive data visualization tool that provides comprehensive insights into SAT exam structure, difficulty patterns, and question characteristics. It allows users to explore exam data through multiple lenses with dynamic filtering capabilities.

## Features

### Interactive Filters
- **Subject Selection**: Toggle between Math and Reading & Writing
- **Test #**: Filter by specific test number
- **Module Type**: Filter by Module 1, 2A, or 2B
- **Difficulty**: Filter by Easy (1), Medium (2), or Hard (3)
- **Domain**: Filter by content domain
- **Skill**: Filter by specific skill tested
- **Problem Type**: Filter by MC (Multiple Choice) or SA (Short Answer)
- **Question Number**: Filter by question position (1-27)

### Visualizations

#### Overall Distribution
- **Difficulty Distribution**: Pie chart showing the proportion of easy, medium, and hard questions

#### Test & Module Analysis
- **Difficulty by Test**: Stacked bar chart showing difficulty distribution across different tests
- **Difficulty by Module Type**: Comparison of difficulty across Module 1, 2A, and 2B
- **Test Path Comparison**: Analysis of Module 1+2A (harder path) vs Module 1+2B (easier path)

#### Content Analysis
- **Difficulty by Domain**: Distribution of difficulty levels across content domains
- **Domain by Module Type**: How domains are distributed across different module types
- **Difficulty by Skill**: Top N most common skills with difficulty breakdown

#### Question Position Analysis
- **Question Number Analysis**: Average difficulty trends by question position
- **Problem Type Distribution**: MC vs SA distribution by question number

### Summary Statistics
Real-time statistics updated based on current filters:
- Total Questions
- Average Difficulty
- Tests Represented
- Domains Covered

## Usage

1. **Navigate to Dashboard**: Click the "Analytics Dashboard" button in the top navigation
2. **Select Subject**: Choose between Math or Reading & Writing
3. **Apply Filters**: Use dropdown menus to filter data by various attributes
4. **View Active Filters**: See which filters are currently applied and remove individual filters as needed
5. **Reset**: Click "Reset All Filters" to clear all filters and view all data
6. **Explore Visualizations**: Scroll through various charts and graphs
7. **Interact with Charts**: Hover over chart elements to see detailed tooltips

## Component Structure

```
analytics/
├── AnalyticsDashboard.jsx       # Main dashboard container
├── FilterPanel.jsx              # Filter controls and active filter display
├── VisualizationGrid.jsx        # Grid layout for all visualizations
├── charts/
│   ├── DifficultyDistributionChart.jsx
│   ├── DifficultyByTestChart.jsx
│   ├── DifficultyByModuleTypeChart.jsx
│   ├── DifficultyByDomainChart.jsx
│   ├── DifficultyBySkillChart.jsx
│   ├── QuestionNumberAnalysisChart.jsx
│   ├── TestPathComparisonChart.jsx
│   └── DomainByModuleTypeChart.jsx
└── *.css                        # Corresponding stylesheets
```

## Data Source

The dashboard uses the following CSV files located in the `public/` directory:
- `sat_math_questions.csv`: Math exam questions with difficulty ratings, domains, and skills
- `sat_rw_questions.csv`: Reading & Writing questions with difficulty ratings, domains, and skills

## Technical Details

### Libraries Used
- **Recharts**: Charting library for React
- **PapaParse**: CSV parsing library

### Data Processing
- CSV files are loaded and parsed on component mount
- Data is cleaned to remove invalid entries (missing difficulty, etc.)
- Module types are extracted from module names
- Statistics are calculated in real-time based on active filters

### Performance Considerations
- Data is loaded once and cached in component state
- Filtering is done client-side for instant updates
- Charts are responsive and optimized for various screen sizes

## Isolation from Test Generator

The analytics dashboard is completely isolated from the test generation system:
- Separate component directory (`analytics/`)
- Independent data loading and processing
- No shared state with test generator components
- Navigation managed at the App level

## Future Enhancements

Potential additions:
- Export visualizations as images
- Download filtered data as CSV
- Advanced statistical analysis (correlations, trends)
- Comparison mode (compare multiple filters side-by-side)
- Custom date range filtering
- Skill proficiency scoring predictions

