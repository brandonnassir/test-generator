import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = {
  1: '#2ecc71',
  2: '#f39c12',
  3: '#e74c3c'
};

function DifficultyByModuleTypeChart({ data }) {
  // Group data by module type and difficulty
  const moduleGroups = {};
  
  data.forEach(row => {
    const moduleType = row['Module_Type'];
    const diff = row['Difficulty'];
    
    if (!moduleGroups[moduleType]) {
      moduleGroups[moduleType] = {
        moduleType: `Module ${moduleType}`,
        easy: 0,
        medium: 0,
        hard: 0,
        total: 0,
        avgDifficulty: 0
      };
    }
    
    moduleGroups[moduleType].total++;
    if (diff === 1) moduleGroups[moduleType].easy++;
    else if (diff === 2) moduleGroups[moduleType].medium++;
    else if (diff === 3) moduleGroups[moduleType].hard++;
  });

  // Calculate averages and proportional values for stacking
  Object.keys(moduleGroups).forEach(moduleType => {
    const moduleData = data.filter(row => row['Module_Type'] === moduleType);
    const avgDiff = moduleData.reduce((sum, row) => sum + row['Difficulty'], 0) / moduleData.length;
    moduleGroups[moduleType].avgDifficulty = parseFloat(avgDiff.toFixed(2));
    
    // Calculate proportional heights based on average difficulty
    const total = moduleGroups[moduleType].total;
    moduleGroups[moduleType].easyHeight = (moduleGroups[moduleType].easy / total) * avgDiff;
    moduleGroups[moduleType].mediumHeight = (moduleGroups[moduleType].medium / total) * avgDiff;
    moduleGroups[moduleType].hardHeight = (moduleGroups[moduleType].hard / total) * avgDiff;
  });

  // Update display names for modules
  Object.keys(moduleGroups).forEach(mt => {
    if (mt === '2A') {
      moduleGroups[mt].moduleType = 'Module 2 (Hard)';
    } else if (mt === '2B') {
      moduleGroups[mt].moduleType = 'Module 2 (Easy)';
    }
  });

  const chartData = Object.values(moduleGroups).sort((a, b) => {
    const aType = a.moduleType;
    const bType = b.moduleType;
    if (aType === bType) return 0;
    if (aType === 'Module 1') return -1;
    if (bType === 'Module 1') return 1;
    if (aType === 'Module 2 (Hard)') return -1;
    if (bType === 'Module 2 (Hard)') return 1;
    return 0;
  });

  return (
    <div className="chart-container">
      <h3>Difficulty Distribution by Module Type</h3>
      <ResponsiveContainer width="100%" height={420}>
        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis dataKey="moduleType" />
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
                    <p className="label">{data.moduleType}</p>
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

export default DifficultyByModuleTypeChart;

