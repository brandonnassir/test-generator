# Analytics Dashboard - Quick Start Guide

## 🚀 Get Started in 3 Minutes

### Step 1: Start the Application
```bash
cd algo_main/test_gen_app
npm start
```

### Step 2: Navigate to Analytics
- Click **"Analytics Dashboard"** in the top navigation bar
- The dashboard will load automatically (takes 2-3 seconds to parse CSV data)

### Step 3: Start Exploring!

## 📊 Your First Analysis

### Example 1: Overall Exam Difficulty
1. Select **Math** or **Reading & Writing**
2. Leave all filters at "All"
3. Look at the **Difficulty Distribution** pie chart
4. Check the **Average Difficulty** summary card

### Example 2: Test Path Comparison
1. Select your subject
2. Scroll to **Test & Module Analysis** section
3. View **Test Path Comparison** charts
4. See how Module 1+2A (harder) compares to Module 1+2B (easier)

### Example 3: Domain Analysis
1. Select your subject
2. Scroll to **Content Analysis** section
3. View **Difficulty by Domain** chart
4. Identify which content areas are most challenging

## 🎯 Quick Tips

### Efficient Filtering
- **Start broad, then narrow**: Select Test # first, then Module Type, then Domain
- **Watch the summary cards**: They update in real-time
- **Remove filters easily**: Click the × on any filter tag
- **Reset anytime**: Use the "Reset All Filters" button

### Chart Interaction
- **Hover for details**: Every chart element has detailed tooltips
- **Responsive design**: Works on mobile, tablet, and desktop
- **Scroll through sections**: Charts organized by analysis type

### Common Filter Combinations

#### To analyze a specific test:
- Subject: Math
- Test #: Test 10
- Leave others: All

#### To compare module difficulty:
- Subject: Math
- Module_Type: Module 2A (then repeat with 2B)
- Leave others: All

#### To analyze skill patterns:
- Subject: Math
- Skill: Select specific skill
- View across all tests/modules

## 📱 Mobile Usage

1. Rotate device to landscape for better chart viewing
2. Use pinch-to-zoom on detailed charts
3. Scroll horizontally on wide charts
4. Filter panel adapts to mobile screen

## 🔍 What to Look For

### Interesting Patterns
- **Difficulty Progression**: Do questions get harder as you progress?
- **Module Differences**: How much harder is 2A than 2B?
- **Domain Balance**: Are some domains over-represented?
- **Skill Coverage**: Which skills appear most frequently?

### Key Insights
- **Test Consistency**: How similar are tests to each other?
- **Adaptive Logic**: Does the adaptive structure make sense?
- **Content Distribution**: Is content balanced across modules?

## 🆘 Quick Troubleshooting

### "No data matches current filters"
→ You've filtered too narrowly. Click "Reset All Filters"

### Charts not showing
→ Refresh the page (Cmd/Ctrl + R)

### Slow loading
→ Clear browser cache and reload

## 📖 Learn More

- Full documentation: `ANALYTICS_DASHBOARD_GUIDE.md`
- Component details: `src/components/analytics/README.md`
- Test Generator guide: `USAGE_GUIDE.md`

## 🎨 Color Coding

### Difficulty Levels
- 🟢 **Green**: Easy (1)
- 🟠 **Orange**: Medium (2)
- 🔴 **Red**: Hard (3)

### Module Types
- 🔵 **Blue**: Module 1
- 🔴 **Red**: Module 2A (Harder)
- 🟢 **Green**: Module 2B (Easier)

---

**Ready to explore your SAT data? Click "Analytics Dashboard" and dive in!**

