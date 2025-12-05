# 🚀 Quick Start Guide

## First Time Setup

### 1. Install Node.js
Make sure you have Node.js 14+ installed:
```bash
node --version  # Should show v14.0.0 or higher
```

### 2. Install Dependencies
```bash
cd test_gen_app
npm install
```

This installs:
- React and React DOM
- KaTeX (for LaTeX math rendering)
- React Scripts (build tools)

### 3. Start the App
```bash
npm start
```

The app will automatically open at **http://localhost:3000**

---

## Using the App

### Generate a Test

1. **Choose Test Type:**
   - Math Only → SAT Math problems
   - English Only → SAT Reading & Writing
   - Full Test → Both sections

2. **Choose Difficulty:**
   - Standard Path (2B) → Easier Module 2
   - Challenge Path (2A) → Harder Module 2

3. **Click "Generate Test"**
   - App calls AWS Lambda
   - Retrieves optimized test from database
   - Displays problems sorted by difficulty

4. **Navigate Through Problems:**
   - Use Previous/Next buttons
   - Click progress dots to jump
   - Switch between modules
   - (Full Test mode: Switch between Math/English)

5. **Generate Another:**
   - Click "← Generate New Test"
   - Choose different options
   - Get a fresh test

---

## What You'll See

### Math Problems
- LaTeX expressions rendered beautifully
- Example: `\(x^2 + 5\)` → x² + 5
- Multiple choice options (A, B, C, D)
- Or student answer input box

### English Problems
- Reading passages with HTML formatting
- Grammar and comprehension questions
- All with multiple choice options
- Linguistic complexity scores

---

## Understanding Test Structure

```
Your SAT Test
├── Module 1 (Baseline)
│   ├── Problem 1 (Difficulty 1)
│   ├── Problem 2 (Difficulty 1)
│   ├── ...
│   └── Problem N (Difficulty 3)
│
└── Module 2 (Adaptive)
    ├── Module 2A (Challenge)
    │   └── Harder problems
    └── Module 2B (Standard)
        └── Easier problems
```

**You choose which Module 2 to attempt!**

---

## Tech Stack

- **Frontend:** React 18
- **Math Rendering:** KaTeX
- **Backend:** AWS Lambda + API Gateway
- **Database:** PostgreSQL on RDS
- **Optimization:** MILP-generated test solutions

---

## Troubleshooting

### "npm: command not found"
→ Install Node.js from https://nodejs.org/

### "Port 3000 is already in use"
→ Kill the process or use a different port:
```bash
PORT=3001 npm start
```

### "Failed to generate test"
→ Check your internet connection and verify the API is running

### LaTeX not rendering
→ Clear cache and reload:
```bash
rm -rf node_modules package-lock.json
npm install
npm start
```

### Build errors
→ Make sure you're using Node 14+:
```bash
node --version
npm --version
```

---

## Building for Production

```bash
# Create optimized build
npm run build

# Output will be in build/ directory
# Deploy to:
# - Netlify (drag & drop build folder)
# - AWS Amplify
# - S3 + CloudFront
# - Any static hosting service
```

---

## Next Steps

### Enhancements You Can Add:

1. **Answer Selection:**
   - Track selected answers
   - Highlight chosen options
   - Show correct/incorrect

2. **Scoring:**
   - Calculate test score
   - Show performance breakdown
   - Track progress over time

3. **Timer:**
   - Add countdown timer per module
   - Alert when time is running out

4. **Test History:**
   - Save completed tests
   - Review past attempts
   - Track improvement

5. **Export:**
   - Print test
   - Export as PDF
   - Share test link

---

## Project Files Overview

```
test_gen_app/
├── package.json              # Dependencies and scripts
├── public/
│   └── index.html           # HTML template
├── src/
│   ├── components/          # React components
│   │   ├── TestGenerator    # Main UI
│   │   ├── TestViewer       # Test display
│   │   ├── MathProblem      # Math rendering
│   │   └── EnglishProblem   # English rendering
│   ├── services/
│   │   └── api.js          # API communication
│   ├── App.js              # Root component
│   └── index.js            # React entry point
└── README.md               # Full documentation
```

---

## API Endpoint

```
https://sftbt9qzb6.execute-api.us-east-1.amazonaws.com/dev/ops/generate-random-test
```

**Parameters:**
- `test_type`: `math_only` | `english_only` | `both`

---

## Resources

- **React Docs:** https://react.dev/
- **KaTeX Docs:** https://katex.org/
- **API Testing:** Use Postman or curl to test the endpoint

---

## Getting Help

1. Check `README.md` for comprehensive documentation
2. Check `USAGE_GUIDE.md` for user instructions
3. Review browser console for errors
4. Inspect Network tab for API issues

---

**Happy Testing! 📚📐**

