# SAT Analytics Dashboard - User Guide

## 🎯 Overview

The SAT Analytics Dashboard provides interactive visualizations of SAT exam data with powerful multi-select filtering capabilities. The dashboard focuses on two core interactive heatmaps that reveal question-level patterns across the exam structure.

## 🚀 Quick Start

1. **Launch the app**: `npm start`
2. **Navigate to Analytics**: Click "Analytics Dashboard" in the top navigation
3. **Select a subject**: Choose Math or Reading & Writing
4. **Select test(s)**: Check one or more tests to analyze
5. **Explore heatmaps**: Scroll to view the interactive heatmaps and insights

## 📊 Core Features

### 1. Interactive Heatmaps (Main Dashboard)

#### Heatmap 1: Average Difficulty by Question & Module
**Purpose**: Visualize difficulty progression across question positions for each module type

**How to Read**:
- **Y-axis**: Question numbers (Q1-Q27)
- **X-axis**: Module types (Module 1, Module 2 (Hard), Module 2 (Easy))
- **Cell Values**: Average difficulty score (1.00-3.00)
- **Colors**: 
  - Green = Easy (≈1.0)
  - Yellow = Medium (≈2.0)
  - Red = Hard (≈3.0)

**Statistics Panel**:
- Overall Test Avg: Average difficulty across all modules
- Module 1 Avg: Average difficulty for Module 1
- Module 2 (Hard) Avg: Average difficulty for Module 2A
- Module 2 (Easy) Avg: Average difficulty for Module 2B

**Interactions**:
- Hover over cells to see exact values
- Cells scale slightly on hover for emphasis
- Tooltip shows question number, module, and exact difficulty

**Insights to Look For**:
- Do later questions get harder? (vertical pattern)
- Is Module 2 (Hard) consistently harder? (column comparison)
- Which questions show the biggest difficulty jump between modules?

#### Heatmap 2: Domain Distribution by Question
**Purpose**: Understand which content domains appear at which question positions

**How to Read**:
- **Y-axis**: Question numbers (Q1-Q27)
- **X-axis**: Domain names (varies by subject)
- **Cell Values**: Count of problems from that domain at that position
- **Colors**: Light (few/none) to Dark Red (many)

**Statistics Panel**:
- Overall Test Avg Difficulty: For all selected data
- Domain Avg Difficulty: Average difficulty for each domain

**Interactions**:
- Hover to see exact counts
- Empty cells indicate no problems from that domain at that position
- Darker colors = more problems

**Insights to Look For**:
- Which domains dominate early vs late questions?
- Are certain domains only tested in specific modules?
- Which domains are most heavily represented?

### 2. Multi-Select Filters

All filters (except Question Number) support multiple selections:

#### Test # Filter
- Select one or more tests (4, 5, 6, 7, 8, 9, 10)
- Heatmaps aggregate data across selected tests
- Useful for comparing test consistency

#### Module Type Filter
- Module 1, Module 2 (Hard), Module 2 (Easy)
- Select multiple to compare difficulty patterns
- Deselect to focus on specific modules

#### Difficulty Filter
- Easy (1), Medium (2), Hard (3)
- Select multiple difficulty levels
- Useful for isolating question types

#### Domain Filter
- Content areas (varies by subject)
- Math: Algebra, Geometry, Advanced Math, etc.
- Reading & Writing: Craft & Structure, Information & Ideas, etc.
- Select multiple to compare domains

#### Skill Filter
- Specific skills tested
- Select multiple skills of interest
- Scrollable list with many options

#### Question Number Filter (Single-Select)
- Filter to a specific question position
- Dropdown selection
- All Questions = no filtering

### 3. Test Path Analysis

**Static visualization** that shows all tests for the selected subject:

**Average Difficulty by Test Path**:
- Bar chart comparing Module 1+2 (Easy) vs Module 1+2 (Hard)
- Shows average difficulty for each path by test
- Tooltips show question counts and difference

**Difficulty Trend Across Tests**:
- Line chart showing trends over time
- Compare consistency across tests
- Identify outlier tests

**Note**: This section uses ALL data for the selected subject and ignores other filters

### 4. Additional Analytics

#### Difficulty Distribution (Pie Chart)
- Overall breakdown of Easy/Medium/Hard questions
- Percentage labels
- Updates with filters

#### Difficulty by Test (Stacked Bar)
- See difficulty composition for each test
- Compare test consistency
- Average difficulty in tooltips

#### Difficulty by Module Type (Stacked Bar)
- Compare Module 1, Module 2 (Hard), Module 2 (Easy)
- Validate adaptive test structure
- See average difficulty per module

#### Average Difficulty by Question Number (Line Chart)
- Trend line showing if questions get harder
- Tooltips show difficulty breakdown
- Identify progression patterns

#### Difficulty by Skill (Stacked Bar)
- Top N most common skills (adjustable: 5, 10, 15, 20)
- See which skills are tested most
- Difficulty breakdown per skill

### 5. Summary Statistics

Two real-time metrics:
- **Total Questions**: Count of questions matching filters
- **Average Difficulty**: Mean difficulty (1.00-3.00 scale)

## 💡 Usage Examples

### Example 1: Compare Two Tests
**Goal**: See if Test 10 is harder than Test 4

1. Select subject (Math)
2. Check **Test 4** and **Test 10** in Test # filter
3. View Question-Module heatmap
4. Compare overall averages in statistics panel
5. Look for patterns in color intensity

### Example 2: Analyze Module 2 (Hard) Questions
**Goal**: Understand what makes Module 2A difficult

1. Select subject
2. Check **Module 2 (Hard)** in Module Type filter
3. View Question-Module heatmap (only Hard column visible)
4. View Difficulty by Domain chart
5. Check which domains are most represented

### Example 3: Find Skill Patterns
**Goal**: See which skills appear together

1. Select subject
2. Check 2-3 related skills in Skill filter
3. View Question-Domain heatmap
4. See which question positions test these skills
5. Check difficulty distribution

### Example 4: Question Position Analysis
**Goal**: Determine if questions get progressively harder

1. Select subject and test(s)
2. Leave other filters blank
3. View Question-Module heatmap
4. Look for vertical color progression (green → yellow → red)
5. Check "Average Difficulty by Question Number" line chart

### Example 5: Domain Coverage Analysis
**Goal**: Understand content distribution across test

1. Select subject and test(s)
2. View Question-Domain heatmap
3. Look for which domains appear most frequently
4. Check domain average difficulties in statistics panel
5. Identify underrepresented domains

## 🎨 Visual Design Elements

### Color Schemes

**Difficulty (Continuous Scale)**:
- 🟢 Green (1.00): Easy
- 🟡 Yellow (2.00): Medium  
- 🔴 Red (3.00): Hard

**Count (Gradient Scale)**:
- ⬜ Light Gray: 0 problems
- 🟡 Light Yellow: Few problems
- 🟠 Orange: Moderate count
- 🔴 Dark Red: Many problems

**Module Types**:
- 🔵 Blue: Module 1
- 🔴 Red: Module 2 (Hard) / formerly 2A
- 🟢 Green: Module 2 (Easy) / formerly 2B

### Interactive Elements

- **Hover Effects**: All chart elements respond to hover
- **Tooltips**: Detailed information on hover
- **Cell Highlighting**: Heatmap cells scale on hover
- **Filter Tags**: Active filters shown as removable tags
- **Responsive**: Adapts to screen size

## 🔧 Advanced Tips

### Efficient Analysis Workflow

1. **Start Broad**:
   - Select subject only
   - View overall patterns in heatmaps
   - Note interesting patterns

2. **Narrow Down**:
   - Add test filter to focus
   - Compare specific tests
   - Look for anomalies

3. **Deep Dive**:
   - Add module or domain filters
   - Isolate specific content
   - Analyze skill patterns

4. **Compare & Contrast**:
   - Use multi-select to compare
   - Example: Select Tests 4 and 10, compare patterns
   - Example: Select Modules 2 (Hard) and 2 (Easy), see difference

### Understanding the Heatmaps

**Question-Module Heatmap Best Practices**:
- Select 1-2 tests for clearest patterns
- Look for vertical trends (question progression)
- Compare columns (module differences)
- Note where values are missing (sparse data)

**Question-Domain Heatmap Best Practices**:
- Select subject first
- Add 1-3 tests for focused view
- Identify domain clustering (rows with same domain)
- Look for question positions that test multiple domains

### Filter Combinations

**Recommended Combinations**:
- Subject + Test # (1-2 tests) = clearest heatmap patterns
- Subject + Module Type = module-specific analysis
- Subject + Domain (1-2) = content-specific deep dive
- Subject + Difficulty (1-2 levels) = difficulty-focused view

**Avoid**:
- Too many filters simultaneously (data becomes sparse)
- Conflicting filters (e.g., hard difficulty + easy module)

## 📱 Mobile Usage

### Responsive Features
- Filters stack vertically on mobile
- Heatmaps scroll horizontally
- Statistics panel moves below heatmap
- Touch-friendly checkboxes and buttons

### Mobile Tips
- Rotate to landscape for better heatmap viewing
- Use two-finger scroll for heatmap tables
- Tap and hold on cells for tooltips
- Collapse sections to save space

## 🔍 Interpreting Results

### Key Patterns to Look For

**Module Progression**:
- Module 1 should be balanced (mix of all difficulties)
- Module 2 (Hard) should skew harder
- Module 2 (Easy) should skew easier

**Question Progression**:
- Early questions (1-10) often easier
- Middle questions (11-17) mixed
- Late questions (18-22) often harder
- Last questions (18-22) hardest on Module 2 (Hard)

**Domain Patterns**:
- Some domains may cluster in specific question ranges
- Certain domains may only appear in specific modules
- Domain frequency varies by test

**Test Consistency**:
- Tests should show similar overall patterns
- Average difficulties should be comparable
- Domain distribution should be relatively stable

### Statistical Significance

**Sample Size Matters**:
- More tests selected = more reliable averages
- Single test + many filters = sparse data
- Check question counts in tooltips

**Confidence Levels**:
- High confidence: 10+ questions in cell/category
- Medium confidence: 5-10 questions
- Low confidence: <5 questions (treat as anecdotal)

## ⚠️ Limitations

### Current Limitations

1. **Static Test Path Charts**: Only updates when subject changes, not with other filters
2. **Missing Data**: Some question-module combinations may have no data
3. **Aggregation**: Heatmaps average across selected tests (may hide test-specific variations)
4. **Mobile Heatmaps**: Large heatmaps require horizontal scrolling on mobile

### Workarounds

- **For test-specific analysis**: Select only one test
- **For missing data**: Broaden filters
- **For mobile viewing**: Use landscape mode

## 🆘 Troubleshooting

### Issue: Heatmap Shows "No data available"
**Solution**: Select at least one test in the Test # filter

### Issue: Heatmap Cells Show "—"
**Meaning**: No questions exist for that combination  
**Action**: Normal behavior, indicates sparse data

### Issue: Colors All Similar
**Meaning**: Data has narrow difficulty range with current filters  
**Action**: Broaden filters or check if expected

### Issue: Too Many Domains in Domain Heatmap
**Solution**: Use Domain filter to focus on specific domains

### Issue: Statistics Panel Values Seem Wrong
**Check**: 
- Verify filters are as intended
- Look at Total Questions count
- Ensure you selected appropriate tests

## 📈 Best Practices

### For Presentations/Reports

1. **Screenshot Mode**:
   - Apply specific filters for your analysis
   - Use browser screenshot tools
   - Capture heatmap + statistics panel together

2. **Comparison Analysis**:
   - Take screenshots with different filter settings
   - Compare side-by-side
   - Document filter settings

3. **Trend Identification**:
   - Use Question Number line chart for trends
   - Use Test Path charts for path comparison
   - Use heatmaps for detailed patterns

### For Research

1. **Systematic Exploration**:
   - Analyze one subject at a time
   - Start with all tests, then narrow
   - Document interesting patterns

2. **Cross-Validation**:
   - Check patterns across multiple tests
   - Verify with different filter combinations
   - Use statistics panel for quantitative backing

3. **Export Strategy**:
   - Screenshot key visualizations
   - Record filter settings used
   - Note sample sizes (question counts)

## 🔗 Related Documentation

- `ANALYTICS_DASHBOARD_GUIDE.md`: Comprehensive technical documentation
- `ANALYTICS_QUICKSTART.md`: 3-minute quick start guide
- `src/components/analytics/README.md`: Component-level documentation
- `USAGE_GUIDE.md`: Test Generator documentation

## ✨ New Features Summary

### What's Different from Original Dashboard

**Removed**:
- ❌ Difficulty Distribution by Domain chart
- ❌ Domain Distribution by Module Type chart  
- ❌ Problem Type Distribution chart
- ❌ Tests Represented summary card
- ❌ Domains Covered summary card
- ❌ Problem Type filter

**Added**:
- ✅ Interactive Question-Module heatmap with statistics
- ✅ Interactive Question-Domain heatmap with statistics
- ✅ Multi-select filters for Test #, Module, Difficulty, Domain, Skill
- ✅ Reorganized layout with primary heatmaps prominently featured
- ✅ Module renaming: 2A → Module 2 (Hard), 2B → Module 2 (Easy)

**Modified**:
- ✅ Test Path Comparison now static (subject-based only)
- ✅ Consolidated remaining charts into "Additional Analytics" section
- ✅ Enhanced filter panel with checkbox interface
- ✅ Improved visual hierarchy

## 💡 Pro Tips

1. **Start with Heatmaps**: They provide the most comprehensive view
2. **Use Multi-Select Wisely**: 2-3 selections per filter is usually optimal
3. **Check Statistics Panel**: Validates what you're seeing visually
4. **Compare Tests**: Select 2 tests to see consistency
5. **Mobile Users**: Landscape mode for heatmaps
6. **Color Intensity**: Trust your eyes—darker = more extreme
7. **Missing Data**: Empty cells are informative too
8. **Filter Tags**: Use them to track your analysis path

---

**Happy analyzing! 📊**

