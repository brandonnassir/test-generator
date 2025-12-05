import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const COLORS = {
  1: '#2ecc71', // Green for Easy
  2: '#f39c12', // Orange for Medium
  3: '#e74c3c'  // Red for Hard
};

const LABELS = {
  1: 'Easy (1)',
  2: 'Medium (2)',
  3: 'Hard (3)'
};

function DifficultyDistributionChart({ data }) {
  // Count questions by difficulty
  const difficultyCounts = data.reduce((acc, row) => {
    const diff = row['Difficulty'];
    acc[diff] = (acc[diff] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.entries(difficultyCounts).map(([difficulty, count]) => ({
    name: LABELS[difficulty],
    value: count,
    difficulty: parseInt(difficulty)
  }));

  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
    const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        fontWeight="bold"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="chart-container">
      <h3>Difficulty Distribution</h3>
      <ResponsiveContainer width="100%" height={360}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={renderCustomLabel}
            outerRadius={120}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[entry.difficulty]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
      <div className="chart-stats">
        <p>Total Questions: {data.length}</p>
        <p>Average Difficulty: {(data.reduce((sum, row) => sum + row['Difficulty'], 0) / data.length).toFixed(2)}</p>
      </div>
    </div>
  );
}

export default DifficultyDistributionChart;

