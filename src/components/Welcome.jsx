import React from 'react';
import './Welcome.css';

function Welcome({ onNavigate }) {
  return (
    <div className="welcome-page">
      <header className="welcome-header">
        <h1>SAT Prep, Decoded</h1>
        <p className="tagline">
          Built to help students develop a more intuitive understanding of the SAT
        </p>
      </header>

      <section className="about-section">
        <div className="about-card">
          <h2>What is this?</h2>
          <p>
            This tool was created by analyzing the statistical structure of the 7 SAT practice 
            exams published in the College Board Bluebook app. By understanding the structural 
            patterns behind SAT design, students can prepare more strategically and study with 
            more confidence.
          </p>
        </div>
      </section>

      <section className="insights-section">
        <h2>Key Insights from the Data</h2>
        <div className="insights-grid">
          <div className="insight-card">
            <h3>Predictable Blueprints</h3>
            <p>
              Each practice test follows a consistent blueprint. The adaptive modules behave 
              predictably, with both easy and hard modules falling within fixed difficulty ranges.
            </p>
          </div>

          <div className="insight-card">
            <h3>High-Value Skills</h3>
            <p>
              Certain skills (like Circles and Right-Triangle Trig) appear seldomly but are 
              disproportionately more difficult. Mastering these can mean the difference 
              between a good score and a perfect score.
            </p>
          </div>

          <div className="insight-card">
            <h3>Predictable Sequences</h3>
            <p>
              In Reading/Writing sections, domains appear in sequence (Craft & Structure → 
              Info & Ideas → Conventions → Expression). Expect certain skills to appear at 
              predictable points in the section.
            </p>
          </div>

          <div className="insight-card">
            <h3>Passage Complexity</h3>
            <p>
              Domains like Craft & Structure and Standard English Conventions tend to include 
              passages with higher surprisal (text complexity), but higher surprisal is not 
              directly associated with more difficult questions.
            </p>
          </div>
        </div>
      </section>

      <section className="takeaway-section">
        <div className="takeaway-card">
          <h2>The Takeaway</h2>
          <p>
            Prioritizing high-value topics, planning pacing, and knowing what to expect can 
            help you study with more confidence. Use the tools below to explore these patterns 
            and generate practice tests that mirror the real exam.
          </p>
        </div>
      </section>

      <section className="tools-section">
        <h2>Explore the Tools</h2>
        <div className="tools-grid">
          <div className="tool-card" onClick={() => onNavigate('analytics')}>
            <h3>Analytics Dashboard</h3>
            <p>
              Explore interactive visualizations of SAT exam structure and difficulty patterns. 
              Filter by test, module, domain, skill, and more.
            </p>
            <span className="tool-cta">Open Dashboard →</span>
          </div>

          <div className="tool-card" onClick={() => onNavigate('generator')}>
            <h3>Test Generator</h3>
            <p>
              Generate practice tests using an algorithm that applies the same structural 
              criteria as the College Board — skills, difficulty distributions, and item constraints.
            </p>
            <span className="tool-cta">Generate Tests →</span>
          </div>
        </div>
      </section>

      <section className="method-section">
        <h2>How It Works</h2>
        <div className="method-content">
          <p>
            After mapping the exam structure from official practice tests, this tool reconstructs 
            SAT exams with similar statistical properties using the full College Board item bank. 
            With over <strong>3,000+ problems</strong> to choose from, there are roughly 
            <strong>10<sup>100</sup> exam combinations</strong>!
          </p>
          <p>
            The algorithm uses <strong>Mixed Integer Linear Programming (MILP)</strong> to filter 
            through the possibilities and generate valid test forms. It applies the same structural 
            criteria used by the College Board — skills, difficulty distributions, module behavior, 
            and item constraints — to create exams that statistically mirror official ones.
          </p>
        </div>
      </section>

      <footer className="welcome-footer">
        <p>Built with data analysis and software engineering to help students succeed on the SAT.</p>
      </footer>
    </div>
  );
}

export default Welcome;
