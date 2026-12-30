import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = {
  1: '#2ecc71',
  2: '#f39c12',
  3: '#e74c3c'
};

function DifficultyBySkillChart({ data }) {
  const [topN, setTopN] = useState(10);
  
  // Group data by skill and difficulty
  const skillGroups = {};
  
  data.forEach(row => {
    const skill = row['Skill'];
    const diff = row['Difficulty'];
    
    if (!skillGroups[skill]) {
      skillGroups[skill] = {
        skill: skill,
        easy: 0,
        medium: 0,
        hard: 0,
        total: 0,
        avgDifficulty: 0
      };
    }
    
    skillGroups[skill].total++;
    if (diff === 1) skillGroups[skill].easy++;
    else if (diff === 2) skillGroups[skill].medium++;
    else if (diff === 3) skillGroups[skill].hard++;
  });

  // Calculate averages and get top N skills by count
  const chartData = Object.values(skillGroups)
    .map(skill => {
      const skillData = data.filter(row => row['Skill'] === skill.skill);
      skill.avgDifficulty = (
        skillData.reduce((sum, row) => sum + row['Difficulty'], 0) / skillData.length
      ).toFixed(2);
      return skill;
    })
    .sort((a, b) => b.total - a.total)
    .slice(0, topN);

  return (
    <div className="chart-container full-width skill-chart">
      <div className="chart-header">
        <h3>Difficulty Distribution by Skill (Top {topN} Most Common)</h3>
        <div className="chart-controls">
          <label>Show Top: </label>
          <select value={topN} onChange={(e) => setTopN(parseInt(e.target.value))}>
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={15}>15</option>
            <option value={20}>20</option>
          </select>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={480}>
        <BarChart data={chartData} margin={{ top: 10, right: 20, left: 15, bottom: 100 }}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis 
            dataKey="skill" 
            angle={-40} 
            textAnchor="end" 
            height={100}
            interval={0}
            tick={{ fontSize: 9 }}
            tickFormatter={skill => (skill.length > 36 ? `${skill.slice(0, 34)}…` : skill)}
          />
          <YAxis 
            label={{ value: 'Number of Questions', angle: -90, position: 'insideLeft', style: { fontSize: 11 } }}
            tick={{ fontSize: 10 }}
          />
          <Tooltip 
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const data = payload[0].payload;
                return (
                  <div className="custom-tooltip">
                    <p className="label" style={{ fontSize: '11px', marginBottom: '5px' }}>
                      {data.skill}
                    </p>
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
          <Legend verticalAlign="top" height={36} />
          <Bar dataKey="easy" stackId="a" fill={COLORS[1]} name="Easy (1)" />
          <Bar dataKey="medium" stackId="a" fill={COLORS[2]} name="Medium (2)" />
          <Bar dataKey="hard" stackId="a" fill={COLORS[3]} name="Hard (3)" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default DifficultyBySkillChart;

