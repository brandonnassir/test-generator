import React, { useState, useRef } from 'react';
import MathProblem from './MathProblem';
import EnglishProblem from './EnglishProblem';
import PrintableTest from './PrintableTest';
import html2pdf from 'html2pdf.js';
import './TestViewer.css';

function TestViewer({ testData, testType, selectedModule, onReset }) {
  const [currentModule, setCurrentModule] = useState('module_1');
  const [currentProblemIndex, setCurrentProblemIndex] = useState(0);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const printableRef = useRef();

  // PDF Export function using browser print
  const exportToPDF = async () => {
    setIsGeneratingPDF(true);
    
    try {
      const element = printableRef.current;
      
      if (!element) {
        throw new Error('Printable element not found');
      }

      // Wait for KaTeX to fully render
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Clone the element to avoid affecting the original
      const clonedElement = element.cloneNode(true);
      
      // Create a new window for printing
      const printWindow = window.open('', '_blank');
      
      if (!printWindow) {
        throw new Error('Please allow pop-ups to export PDF. Then try again.');
      }
      
      // Get all stylesheets from the current document
      const stylesheets = Array.from(document.styleSheets)
        .map(sheet => {
          try {
            return Array.from(sheet.cssRules)
              .map(rule => rule.cssText)
              .join('\n');
          } catch (e) {
            // Handle CORS issues with external stylesheets
            if (sheet.href) {
              return `@import url("${sheet.href}");`;
            }
            return '';
          }
        })
        .join('\n');
      
      // Build the print document
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <title>SAT Test - ${new Date().toISOString().split('T')[0]}</title>
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css">
            <style>
              ${stylesheets}
              
              @media print {
                @page {
                  size: letter;
                  margin: 0.5in;
                }
                
                body {
                  margin: 0;
                  padding: 0;
                }
                
                .printable-module {
                  page-break-before: always;
                }
                
                .problem-wrapper {
                  page-break-inside: avoid;
                }
                
                button {
                  display: none !important;
                }
              }
            </style>
          </head>
          <body>
            ${clonedElement.innerHTML}
          </body>
        </html>
      `);
      
      printWindow.document.close();
      
      // Wait for content and stylesheets to load
      await new Promise(resolve => {
        if (printWindow.document.readyState === 'complete') {
          resolve();
        } else {
          printWindow.addEventListener('load', resolve);
        }
      });
      
      // Additional wait for KaTeX rendering in new window
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Trigger print dialog
      printWindow.focus();
      printWindow.print();
      
      // Close the window after printing (or if cancelled)
      setTimeout(() => {
        printWindow.close();
      }, 100);
      
      console.log('Print dialog opened successfully!');
    } catch (error) {
      console.error('Detailed error generating PDF:', error);
      console.error('Error stack:', error.stack);
      alert(`Failed to generate PDF: ${error.message}`);
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  // Extract the appropriate test data based on type
  const getMathTest = () => {
    if (testType === 'both') return testData.math;
    if (testType === 'math_only') return testData;
    return null;
  };

  const getEnglishTest = () => {
    if (testType === 'both') return testData.english;
    if (testType === 'english_only') return testData;
    return null;
  };

  const [currentSubject, setCurrentSubject] = useState(
    testType === 'english_only' ? 'english' : 'math'
  );

  // Get current problems array
  const getCurrentProblems = () => {
    const test = currentSubject === 'math' ? getMathTest() : getEnglishTest();
    console.log('Getting problems - test object:', test);
    
    if (!test) {
      console.log('No test object found');
      return [];
    }

    if (currentModule === 'module_1') {
      console.log('Module 1 problems:', test.module_1?.length || 0);
      return test.module_1 || [];
    } else if (currentModule === 'module_2') {
      // Use selectedModule to determine 2A or 2B
      // Note: API returns module_2A and module_2B (with uppercase A/B)
      const problems = selectedModule === '2A' ? (test.module_2A || []) : (test.module_2B || []);
      console.log(`Module 2${selectedModule} problems:`, problems.length);
      return problems;
    }
    return [];
  };

  const problems = getCurrentProblems();
  const currentProblem = problems[currentProblemIndex];

  // Debug logging
  React.useEffect(() => {
    console.log('TestViewer - Current state:', {
      testType,
      currentSubject,
      currentModule,
      selectedModule,
      problemsCount: problems.length,
      currentProblemIndex,
      testData: testData
    });
  }, [testType, currentSubject, currentModule, selectedModule, problems.length, currentProblemIndex, testData]);

  const handleNext = () => {
    if (currentProblemIndex < problems.length - 1) {
      setCurrentProblemIndex(currentProblemIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentProblemIndex > 0) {
      setCurrentProblemIndex(currentProblemIndex - 1);
    }
  };

  const handleModuleChange = (module) => {
    setCurrentModule(module);
    setCurrentProblemIndex(0);
  };

  const handleSubjectChange = (subject) => {
    setCurrentSubject(subject);
    setCurrentModule('module_1');
    setCurrentProblemIndex(0);
  };

  const mathTest = getMathTest();
  const englishTest = getEnglishTest();

  return (
    <div className="test-viewer">
      <div className="viewer-header">
        <h2>Test Preview</h2>
        <div className="header-buttons">
          <button 
            className="export-button" 
            onClick={exportToPDF}
            disabled={isGeneratingPDF}
            title="Opens print dialog - save as PDF from there"
          >
            {isGeneratingPDF ? 'Preparing...' : 'Export as PDF'}
          </button>
          <button className="reset-button" onClick={onReset}>
            ← Generate New Test
          </button>
        </div>
      </div>

      {/* Subject selector for 'both' mode */}
      {testType === 'both' && (
        <div className="subject-selector">
          <button
            className={`subject-tab ${currentSubject === 'math' ? 'active' : ''}`}
            onClick={() => handleSubjectChange('math')}
          >
            Mathematics
          </button>
          <button
            className={`subject-tab ${currentSubject === 'english' ? 'active' : ''}`}
            onClick={() => handleSubjectChange('english')}
          >
            Reading and Writing
          </button>
        </div>
      )}

      {/* Module selector */}
      <div className="module-selector">
        <button
          className={`module-tab ${currentModule === 'module_1' ? 'active' : ''}`}
          onClick={() => handleModuleChange('module_1')}
        >
          Module 1
          <span className="module-info">
            ({currentSubject === 'math' ? mathTest?.module_1?.length : englishTest?.module_1?.length} problems)
          </span>
        </button>
        <button
          className={`module-tab ${currentModule === 'module_2' ? 'active' : ''}`}
          onClick={() => handleModuleChange('module_2')}
        >
          Module 2{selectedModule === '2A' ? 'A' : 'B'}
          <span className="module-info">
            {selectedModule === '2A' ? '(Harder)' : '(Easier)'} - 
            ({currentSubject === 'math' 
              ? (selectedModule === '2A' ? mathTest?.module_2A?.length : mathTest?.module_2B?.length)
              : (selectedModule === '2A' ? englishTest?.module_2A?.length : englishTest?.module_2B?.length)} problems)
          </span>
        </button>
      </div>

      {/* Test info bar */}
      <div className="test-info-bar">
        <div className="info-item">
          <span className="label">Test ID:</span>
          <span className="value">
            {currentSubject === 'math' ? mathTest?.test_id : englishTest?.test_id}
          </span>
        </div>
        <div className="info-item">
          <span className="label">Current Module:</span>
          <span className="value">
            {currentModule === 'module_1' ? 'Module 1' : `Module 2${selectedModule}`}
          </span>
        </div>
        <div className="info-item">
          <span className="label">Problem:</span>
          <span className="value">{currentProblemIndex + 1} of {problems.length}</span>
        </div>
      </div>

      {/* Problem display */}
      <div className="problem-container">
        {currentProblem ? (
          currentSubject === 'math' ? (
            <MathProblem problem={currentProblem} number={currentProblemIndex + 1} />
          ) : (
            <EnglishProblem problem={currentProblem} number={currentProblemIndex + 1} />
          )
        ) : (
          <div className="no-problem">No problems available</div>
        )}
      </div>

      {/* Navigation */}
      <div className="navigation">
        <button
          className="nav-button prev"
          onClick={handlePrevious}
          disabled={currentProblemIndex === 0}
        >
          ← Previous
        </button>
        <div className="progress-dots">
          {problems.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentProblemIndex ? 'active' : ''}`}
              onClick={() => setCurrentProblemIndex(index)}
              title={`Problem ${index + 1}`}
            />
          ))}
        </div>
        <button
          className="nav-button next"
          onClick={handleNext}
          disabled={currentProblemIndex === problems.length - 1}
        >
          Next →
        </button>
      </div>

      {/* Hidden printable version for PDF export */}
      <div style={{ 
        position: 'fixed', 
        left: '-9999px', 
        top: 0,
        width: '1200px',
        visibility: 'hidden',
        pointerEvents: 'none'
      }}>
        <div ref={printableRef}>
          <PrintableTest 
            testData={testData}
            testType={testType}
            selectedModule={selectedModule}
            currentSubject={currentSubject}
          />
        </div>
      </div>
    </div>
  );
}

export default TestViewer;

