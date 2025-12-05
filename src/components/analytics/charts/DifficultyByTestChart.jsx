import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = {
  1: '#2ecc71',
  2: '#f39c12',
  3: '#e74c3c'
};

function DifficultyByTestChart({ data }) {
  // Group data by test and difficulty
  const testGroups = {};
  
  data.forEach(row => {
    const test = row['Test #'];
    const diff = row['Difficulty'];
    
    if (!testGroups[test]) {
      testGroups[test] = {
        test: `Test ${test}`,
        easy: 0,
        medium: 0,
        hard: 0,
        total: 0,
        avgDifficulty: 0
      };
    }
    
    testGroups[test].total++;
    if (diff === 1) testGroups[test].easy++;
    else if (diff === 2) testGroups[test].medium++;
    else if (diff === 3) testGroups[test].hard++;
  });

  // Calculate averages and proportional values for stacking
  Object.keys(testGroups).forEach(test => {
    const testData = data.filter(row => row['Test #'] === parseInt(test));
    const avgDiff = testData.reduce((sum, row) => sum + row['Difficulty'], 0) / testData.length;
    testGroups[test].avgDifficulty = parseFloat(avgDiff.toFixed(2));
    
    // Calculate proportional heights based on average difficulty
    const total = testGroups[test].total;
    testGroups[test].easyHeight = (testGroups[test].easy / total) * avgDiff;
    testGroups[test].mediumHeight = (testGroups[test].medium / total) * avgDiff;
    testGroups[test].hardHeight = (testGroups[test].hard / total) * avgDiff;
  });

  const chartData = Object.values(testGroups).sort((a, b) => 
    parseInt(a.test.replace('Test ', '')) - parseInt(b.test.replace('Test ', ''))
  );

  return (
    <div className="chart-container">
      <h3>Difficulty Distribution by Test</h3>
      <ResponsiveContainer width="100%" height={420}>
        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis dataKey="test" />
          <YAxis 
            domain={[0, 3.5]}
            label={{ value: 'Average Difficulty', angle: -90, position: 'insideLeft' }} 
          />
          <Tooltip 
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const data = payload[0].payload;
                return (
                  <div className="custom-tooltip">
                    <p className="label">{data.test}</p>
                    <p style={{ color: COLORS[1] }}>Easy: {data.easy}</p>
                    <p style={{ color: COLORS[2] }}>Medium: {data.medium}</p>
                    <p style={{ color: COLORS[3] }}>Hard: {data.hard}</p>
                    <p><strong>Total: {data.total}</strong></p>
                    <p><strong>Avg Difficulty: {data.avgDifficulty}</strong></p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Legend />
          <Bar dataKey="easyHeight" stackId="a" fill={COLORS[1]} name="Easy (1)" />
          <Bar dataKey="mediumHeight" stackId="a" fill={COLORS[2]} name="Medium (2)" />
          <Bar dataKey="hardHeight" stackId="a" fill={COLORS[3]} name="Hard (3)" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default DifficultyByTestChart;

