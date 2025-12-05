import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = {
  1: '#2ecc71',
  2: '#f39c12',
  3: '#e74c3c'
};

function QuestionNumberAnalysisChart({ data }) {
  // Group data by question number
  const questionGroups = {};
  
  data.forEach(row => {
    const qn = row['Question Number'];
    const diff = row['Difficulty'];
    
    if (!questionGroups[qn]) {
      questionGroups[qn] = {
        questionNumber: qn,
        total: 0,
        avgDifficulty: 0,
        easy: 0,
        medium: 0,
        hard: 0
      };
    }
    
    questionGroups[qn].total++;
    
    if (diff === 1) questionGroups[qn].easy++;
    else if (diff === 2) questionGroups[qn].medium++;
    else if (diff === 3) questionGroups[qn].hard++;
  });

  // Calculate averages
  Object.keys(questionGroups).forEach(qn => {
    const qnData = data.filter(row => row['Question Number'] === parseInt(qn));
    questionGroups[qn].avgDifficulty = (
      qnData.reduce((sum, row) => sum + row['Difficulty'], 0) / qnData.length
    );
  });

  const chartData = Object.values(questionGroups).sort((a, b) => a.questionNumber - b.questionNumber);

  return (
    <div className="chart-container full-width">
      <h3>Average Difficulty by Question Number</h3>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis 
            dataKey="questionNumber" 
            label={{ value: 'Question Number', position: 'insideBottom', offset: -5 }}
          />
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
                    <p className="label">Question {data.questionNumber}</p>
                    <p style={{ color: COLORS[1] }}>Easy: {data.easy}</p>
                    <p style={{ color: COLORS[2] }}>Medium: {data.medium}</p>
                    <p style={{ color: COLORS[3] }}>Hard: {data.hard}</p>
                    <p><strong>Avg Difficulty: {data.avgDifficulty.toFixed(2)}</strong></p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="avgDifficulty" 
            stroke="#3498db" 
            strokeWidth={3}
            name="Average Difficulty"
            dot={{ r: 5 }}
            activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default QuestionNumberAnalysisChart;
