# SAT Test Generator - Usage Guide

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm start

# 3. Open browser to http://localhost:3000
```

## How to Use the Application

### Step 1: Select Test Type

Choose which section(s) you want to practice:

- **📐 Math Only** - SAT Math section with 22 problems per module
- **📚 English Only** - SAT Reading & Writing with 27 problems per module
- **🎯 Full Test** - Both Math and English sections

### Step 2: Select Difficulty Path

Choose the adaptive module difficulty:

- **⭐ Standard Path (Module 2B)** - Easier second module, good for building confidence
- **🔥 Challenge Path (Module 2A)** - Harder second module, good for advanced preparation

> **Note:** In actual SAT adaptive testing, your Module 1 performance determines which Module 2 you receive. This app lets you choose to practice either path.

### Step 3: Generate Test

Click the **"Generate Test"** button. The system will:
1. Randomly select from 100,000+ pre-optimized test solutions
2. Retrieve problems from the database
3. Sort problems by ascending difficulty within each module
4. Display the test in preview mode

### Step 4: Navigate the Test

**Module Navigation:**
- Click "Module 1" to view the baseline assessment
- Click "Module 2A" or "Module 2B" to view the adaptive module

**Subject Navigation (Full Test only):**
- Click "📐 Math Section" or "📚 English Section" tabs
- Each section has independent modules

**Problem Navigation:**
- Use **← Previous** and **Next →** buttons
- Click progress dots to jump to specific problems
- See current position (e.g., "Problem 5 of 22")

### Step 5: Review Problems

**Math Problems:**
- View problem text with rendered LaTeX expressions
- See multiple choice options (A, B, C, D)
- Or student answer input for grid-in questions
- View difficulty, domain, and skill metadata

**English Problems:**
- Read passages (if applicable)
- View question with HTML formatting
- See answer options
- View linguistic complexity (surprisal score)

### Step 6: Export to PDF

Click **"🖨️ Print / Save as PDF"** to export the complete test:

**Process:**
1. Click the Print/Save button
2. Allow pop-ups if prompted (only needed first time)
3. Wait for print window to open (2-3 seconds)
4. Print dialog appears automatically
5. Choose "Save as PDF" as destination
6. Save to your desired location

**What's Included:**
- All problems from both modules
- Formatted for printing
- Cover page with test metadata
- Preserves LaTeX math rendering and HTML formatting
- Proper page breaks for clean printing

**Note:** If the button says "Please allow pop-ups", click your browser's pop-up blocker icon and enable pop-ups for this site.

### Step 7: Generate New Test

Click **"← Generate New Test"** to return to the selection screen and create a different test.

---

## Understanding the Interface

### Problem Metadata Badges

Each problem displays informational badges:

**Domain** (Blue) - Subject area
- Math: Advanced Math, Algebra, Geometry, etc.
- English: Craft & Structure, Expression of Ideas, etc.

**Skill** (Purple) - Specific skill tested
- Math: "Equivalent expressions", "Nonlinear functions"
- English: "Words in Context", "Central Ideas"

**Difficulty** (Green/Orange/Red)
- Level 1: Green (Easiest)
- Level 2: Orange (Medium)
- Level 3: Red (Hardest)

**Type** (for Math)
- MC: Multiple Choice
- SA: Student Answer (grid-in)

**Surprisal** (for English)
- Linguistic complexity metric
- Higher = more complex text

### Test Structure

**Module 1:**
- Mixed difficulty (but sorted low to high)
- Everyone takes the same Module 1
- Establishes baseline performance

**Module 2A (Challenge Path):**
- Higher average difficulty
- More Level 3 problems
- For advanced students

**Module 2B (Standard Path):**
- Lower average difficulty
- More Level 1 problems
- For building fundamentals

### Problem Count

**Math Tests:**
- Module 1: 22 problems
- Module 2A: 22 problems
- Module 2B: 22 problems
- Total: 44 problems per test (1 + 2A or 1 + 2B)

**English Tests:**
- Module 1: 27 problems
- Module 2A: 27 problems
- Module 2B: 27 problems
- Total: 54 problems per test (1 + 2A or 1 + 2B)

---

## Features in Detail

### PDF Export

Export any generated test to a professionally formatted PDF using your browser's print function:

**Features:**
- **Complete Test Export:** Includes Module 1 and selected Module 2 (2A or 2B)
- **Cover Page:** Test title, date, and test type information
- **Print-Optimized:** Proper page breaks and margins for clean printing
- **Math Rendering:** Preserves all LaTeX mathematical expressions perfectly
- **HTML Formatting:** Maintains passage formatting and styling
- **Preview Before Saving:** See exactly what you'll get
- **Custom Naming:** Choose your own filename

**How to Use:**
1. Generate a test and review it
2. Click the "🖨️ Print / Save as PDF" button in the header
3. Allow pop-ups if prompted (only needed once)
4. Wait for print window to open (2-3 seconds)
5. Browser print dialog opens automatically
6. Select "Save as PDF" as your printer/destination
7. Choose location and filename, then save

**PDF Structure:**
- Cover page with test metadata
- Module 1 problems (all subjects if full test)
- Module 2A or 2B problems (based on your selection)
- Footer page marking end of test

**Troubleshooting:**
- If you get "Please allow pop-ups" error, click the blocker icon in your address bar
- If math doesn't render, wait a few more seconds before saving
- For best results, use Chrome or Edge browsers
- See PDF_TROUBLESHOOTING.md for detailed help

### LaTeX Math Rendering

Math expressions are automatically rendered:

**Inline math** `\(x^2\)` → x²

**Display math:**
```
\[ \frac{x^2 + 6x - 7}{x + 7} = ax + d \]
```
Renders as centered, formatted equation.

### HTML Passage Rendering

English passages support:
- **Bold text:** `<b>Text 1</b>`
- **Italic text:** `<i>italics</i>`
- **Paragraphs:** `<p>content</p>`
- **Block quotes:** `<blockquote>quote</blockquote>`
- **Lists:** `<ul>`, `<ol>`

### Progress Tracking

- **Progress Dots:** One dot per problem
- **Blue Dot:** Current problem
- **Gray Dots:** Other problems
- Click any dot to jump to that problem

### Responsive Design

The interface adapts to screen size:
- **Desktop:** Side-by-side layouts
- **Tablet:** Stacked cards
- **Mobile:** Full-width, vertical layout

---

## Tips for Best Experience

### For Test Practice:
1. Generate multiple tests to see variety
2. Try both difficulty paths
3. Note the difficulty progression within modules
4. Pay attention to skill distribution

### For System Demonstration:
1. Show the adaptive path selection
2. Highlight the automatic difficulty sorting
3. Demonstrate LaTeX rendering
4. Show the variety of test compositions

### For Development:
1. Open browser DevTools to inspect API responses
2. Check Network tab for API call details
3. Use React DevTools to inspect component state
4. Check Console for any warnings/errors

---

## Keyboard Shortcuts

(Can be implemented as enhancement)

- **Arrow Left:** Previous problem
- **Arrow Right:** Next problem
- **1:** Switch to Module 1
- **2:** Switch to Module 2
- **Escape:** Return to generator

---

## Customization

### Changing API Endpoint

Edit `src/services/api.js`:
```javascript
const API_BASE_URL = 'your-new-endpoint';
```

### Adjusting Colors

Edit CSS files:
- Primary color: Search for `#4A90E2`
- Success color: Search for `#50C878`
- Warning color: Search for `#FF6B6B`

### Modifying Layout

- Component layouts: Edit `.jsx` files
- Styling: Edit corresponding `.css` files
- Global styles: Edit `App.css`

---

## Common Questions

**Q: Can I take the test and get scored?**
A: This is a preview tool. Answer selection and scoring not yet implemented.

**Q: Can I save tests?**
A: Not currently. Each generation creates a fresh test from the database.

**Q: Are tests always different?**
A: Yes! With 100,000+ solutions, repetition is extremely unlikely.

**Q: Why do some problems have passages and others don't?**
A: English tests mix passage-based questions with standalone grammar questions.

**Q: What's the difference between 2A and 2B?**
A: 2A has higher average difficulty and more hard problems. 2B is easier with more basic problems.

**Q: Can I see the correct answers?**
A: Not in preview mode. This could be added as an enhancement.

**Q: Can I print or save the test?**
A: Yes! Use the "🖨️ Print / Save as PDF" button. It opens your browser's print dialog where you can choose "Save as PDF" to download a print-ready version.

**Q: What's included in the PDF export?**
A: The PDF includes all problems from Module 1 and your selected Module 2 (2A or 2B), with a cover page and proper formatting for printing.

**Q: Why does it open a print dialog instead of directly downloading?**
A: Using the browser's native print function ensures perfect rendering of math expressions and gives you control over the final PDF settings and filename.

**Q: The PDF button says "Please allow pop-ups" - what do I do?**
A: Click the pop-up blocker icon in your browser's address bar and allow pop-ups for this site. This is needed only once.

---

## Technical Notes

### Problem Sorting

Problems are sorted by difficulty **within each module** after retrieval:
```javascript
problems.sort((a, b) => a.difficulty - b.difficulty)
```

This ensures smooth progression from easy to hard in each module.

### Module Column Naming

Note the API returns:
- `module_2A` (uppercase A)
- `module_2B` (uppercase B)

But database uses:
- `module_2a` (lowercase)
- `module_2b` (lowercase)

The Lambda function handles this mapping.

### State Management

Uses React's `useState` hooks:
- `testData` - Currently loaded test
- `loading` - API call in progress
- `error` - Error message if any
- `testType` - Selected test mode
- `selectedModule` - 2A or 2B
- `currentModule` - Which module viewing
- `currentProblemIndex` - Which problem

### Error Handling

Errors are caught and displayed to user:
- Network errors
- API errors
- Invalid responses
- Missing data

---

## Browser Requirements

- JavaScript enabled
- Modern browser (2020+)
- Internet connection for API calls
- ~10MB available memory

---

## Support

For issues or questions:
1. Check browser console for errors
2. Verify API endpoint is accessible
3. Check network tab for failed requests
4. Review component state in React DevTools

---

## Credits

- **MILP Optimization:** Custom algorithm for optimal test assembly
- **LaTeX Rendering:** KaTeX library
- **UI Framework:** React 18
- **Design:** Custom clean aesthetic

---

## Version History

**v0.2.0** - PDF Export Update
- PDF export functionality for generated tests
- Print-optimized formatting
- Automatic file naming with dates
- Complete test export (all modules)

**v0.1.0** - Initial Release
- Test generation for Math, English, and Both
- Difficulty path selection
- LaTeX and HTML rendering
- Navigation and preview

---

**Built with ❤️ for SAT test preparation**

