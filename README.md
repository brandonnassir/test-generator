# SAT Test Generator - React Frontend

A React-based frontend for the SAT Adaptive Test Assembly System. This application allows users to generate and preview SAT practice tests that are automatically assembled using Mixed Integer Linear Programming (MILP) optimization.

## Features

✅ **Three Test Modes:**
- Math Only
- English Only
- Full Test (Both sections)

✅ **Adaptive Difficulty:**
- Standard Path (Module 2B - Easier)
- Challenge Path (Module 2A - Harder)

✅ **Smart Rendering:**
- LaTeX math expressions using KaTeX
- HTML-formatted English passages
- Responsive problem display

✅ **Interactive Navigation:**
- Module switching
- Problem-by-problem navigation
- Progress indicators

✅ **Clean UI:**
- Modern, aesthetic design
- Mobile responsive
- Smooth transitions and animations

✅ **PDF Export:**
- Export complete tests via browser print
- Print-optimized formatting
- Perfect math rendering (KaTeX)
- User-controlled file naming
- Preview before saving

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

The app will open at [http://localhost:3000](http://localhost:3000)

## Project Structure

```
test_gen_app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── TestGenerator.jsx      # Main test generation UI
│   │   ├── TestGenerator.css
│   │   ├── TestViewer.jsx         # Test preview interface
│   │   ├── TestViewer.css
│   │   ├── PrintableTest.jsx      # PDF export component
│   │   ├── PrintableTest.css
│   │   ├── MathProblem.jsx        # Math problem display
│   │   ├── MathProblem.css
│   │   ├── EnglishProblem.jsx     # English problem display
│   │   └── EnglishProblem.css
│   ├── services/
│   │   └── api.js                 # API communication layer
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## API Integration

### Endpoint
```
https://sftbt9qzb6.execute-api.us-east-1.amazonaws.com/dev/ops/generate-random-test
```

### Request Parameters
```javascript
test_type: 'math_only' | 'english_only' | 'both'
```

### Response Format

**Math Only:**
```json
{
  "test_id": 1,
  "test_type": "math_only",
  "module_1": [array of 22 problems],
  "module_2A": [array of 22 problems],
  "module_2B": [array of 22 problems]
}
```

**English Only:**
```json
{
  "test_id": 1,
  "test_type": "english_only",
  "module_1": [array of 27 problems],
  "module_2A": [array of 27 problems],
  "module_2B": [array of 27 problems]
}
```

**Both:**
```json
{
  "test_type": "both",
  "math": { /* math test structure */ },
  "english": { /* english test structure */ }
}
```

## Key Components

### TestGenerator
Main component that handles:
- Test type selection (Math/English/Both)
- Difficulty path selection (2A/2B)
- Test generation via API
- Loading and error states

### TestViewer
Displays generated tests with:
- Module switching (Module 1, Module 2A/2B)
- Subject switching (for 'both' mode)
- Problem navigation
- Progress tracking

### MathProblem
Renders math problems with:
- LaTeX expression support (inline and display)
- Multiple choice options
- Student answer input (for SA type)
- Problem metadata badges

### EnglishProblem
Renders English problems with:
- HTML-formatted passages
- Problem text with formatting
- Multiple choice options
- Linguistic metrics (surprisal)

## LaTeX Rendering

Math expressions are rendered using **KaTeX** and **react-katex**:

- **Inline math:** `\( expression \)` → Renders inline
- **Display math:** `\[ expression \]` → Renders centered block

Example:
```
Problem text: "What is \(x^2 + 5\)?"
Renders as: "What is x² + 5?"
```

## HTML Rendering in English

English passages may contain HTML tags like:
- `<b>Text 1</b>` - Bold text
- `<i>italics</i>` - Italic text
- `<p>paragraph</p>` - Paragraphs
- `<blockquote>quote</blockquote>` - Block quotes

These are safely rendered using `dangerouslySetInnerHTML`.

## User Flow

1. **Select Test Type:** Choose Math, English, or Both
2. **Select Difficulty:** Choose Standard (2B) or Challenge (2A) path
3. **Generate Test:** Click "Generate Test" button
4. **View Test:** Navigate through problems
   - Module 1 → All students
   - Module 2A/2B → Based on selected difficulty
5. **Generate New:** Click "Generate New Test" to start over

## Adaptive Testing Logic

```
Module 1 (Baseline Assessment)
       │
       ↓
   User Selects Path
       │
   ┌───┴───┐
   ↓       ↓
Module 2A  Module 2B
(Harder)   (Easier)
```

## Styling Approach

- **Color Scheme:**
  - Primary: #4A90E2 (Blue)
  - Success: #50C878 (Green)
  - Warning: #FF6B6B (Red)
  - Gradients: Purple-Blue for CTAs

- **Typography:**
  - System fonts for performance
  - Clear hierarchy with font sizes
  - Generous line spacing (1.6-1.8)

- **Spacing:**
  - Consistent padding/margins
  - Card-based layouts
  - Breathing room between elements

- **Interactions:**
  - Smooth transitions (0.2s)
  - Hover effects with transform
  - Visual feedback on all clickable elements

## Dependencies

- **react:** ^18.2.0
- **react-dom:** ^18.2.0
- **react-scripts:** 5.0.1
- **katex:** ^0.16.9 (LaTeX rendering)
- **react-katex:** ^3.0.1 (React wrapper for KaTeX)

## Development

```bash
# Start development server with hot reload
npm start

# Run tests
npm test

# Build optimized production bundle
npm run build

# Eject from Create React App (not recommended)
npm run eject
```

## Deployment

### Option 1: AWS Amplify

```bash
npm run build
# Upload build/ folder to Amplify
```

### Option 2: Netlify

```bash
npm run build
# Drag build/ folder to Netlify
```

### Option 3: S3 + CloudFront

```bash
npm run build
aws s3 sync build/ s3://your-bucket-name
```

## Environment Variables

Create a `.env` file for environment-specific configuration:

```env
REACT_APP_API_URL=https://sftbt9qzb6.execute-api.us-east-1.amazonaws.com/dev/ops
```

Then update `api.js`:
```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://...';
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome)

## Performance Optimizations

- React.StrictMode for development
- Code splitting (automatic with CRA)
- Lazy loading for heavy components (future)
- KaTeX for fast math rendering
- Efficient re-rendering with proper keys

## Accessibility

- Semantic HTML structure
- Keyboard navigation support
- ARIA labels (can be enhanced)
- Color contrast compliance
- Screen reader friendly

## Known Limitations

1. Image data URLs not yet implemented
2. No answer tracking/grading (preview only)
3. No timer functionality
4. No test saving/sharing

## Future Enhancements

- [ ] Answer selection and tracking
- [ ] Test timer
- [ ] Score calculation
- [ ] Test history
- [ ] Print/export test
- [ ] User authentication
- [ ] Test analytics
- [ ] Bookmarking problems
- [ ] Notes and highlighting

## Troubleshooting

### LaTeX not rendering:
- Check KaTeX CSS is imported
- Verify expressions use correct syntax
- Check browser console for errors

### API errors:
- Verify API endpoint URL
- Check CORS configuration
- Verify Lambda function is working
- Check browser network tab

### Build errors:
- Delete node_modules and reinstall
- Clear npm cache: `npm cache clean --force`
- Check Node version compatibility

## Contributing

[Your contribution guidelines]

## License

[Your license]

## Contact

[Your contact information]

