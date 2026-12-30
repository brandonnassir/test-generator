import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, ReferenceLine } from 'recharts';
import { getUniqueValues } from '../../../utils/dataLoader';

function TestPathComparisonChart({ data }) {
  // Use all data for the selected subject (static - doesn't change with other filters)
  const pathData = useMemo(() => {
    const tests = getUniqueValues(data, 'Test #');
    
    return tests.map(test => {
      const testData = data.filter(row => row['Test #'] === test);
      
      // Path 1: Module 1 + 2 (Easy) - formerly 2B
      const path1_2easy = testData.filter(row => 
        row['Module_Type'] === '1' || row['Module_Type'] === '2B'
      );
      const avg1_2easy = path1_2easy.length > 0
        ? path1_2easy.reduce((sum, row) => sum + row['Difficulty'], 0) / path1_2easy.length
        : 0;
      
      // Path 2: Module 1 + 2 (Hard) - formerly 2A
      const path1_2hard = testData.filter(row => 
        row['Module_Type'] === '1' || row['Module_Type'] === '2A'
      );
      const avg1_2hard = path1_2hard.length > 0
        ? path1_2hard.reduce((sum, row) => sum + row['Difficulty'], 0) / path1_2hard.length
        : 0;
      
      return {
        test: `Test ${test}`,
        'Module 1+2 (Easy)': parseFloat(avg1_2easy.toFixed(3)),
        'Module 1+2 (Hard)': parseFloat(avg1_2hard.toFixed(3)),
        difference: parseFloat((avg1_2hard - avg1_2easy).toFixed(3)),
        count1_2easy: path1_2easy.length,
        count1_2hard: path1_2hard.length
      };
    }).filter(item => item['Module 1+2 (Easy)'] > 0 || item['Module 1+2 (Hard)'] > 0);
  }, [data]);

  if (pathData.length === 0) {
    return (
      <div className="chart-container full-width">
        <h3>Test Path Comparison</h3>
        <div className="no-data">
          <p>No data available for test path comparison</p>
        </div>
      </div>
    );
  }

  return (
    <div className="chart-container full-width">
      <h3>Average Difficulty by Test Path</h3>
      <ResponsiveContainer width="100%" height={420}>
        <BarChart data={pathData} margin={{ top: 15, right: 20, left: 15, bottom: 5 }}>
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
                    <p style={{ color: '#3498db' }}>
                      Module 1+2 (Easy): {data['Module 1+2 (Easy)']} ({data.count1_2easy} questions)
                    </p>
                    <p style={{ color: '#e74c3c' }}>
                      Module 1+2 (Hard): {data['Module 1+2 (Hard)']} ({data.count1_2hard} questions)
                    </p>
                    <p><strong>Difference: {data.difference}</strong></p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Legend />
          <Bar dataKey="Module 1+2 (Easy)" fill="#3498db" />
          <Bar dataKey="Module 1+2 (Hard)" fill="#e74c3c" />
        </BarChart>
      </ResponsiveContainer>

      <h3>Difficulty Trend Across Tests</h3>
      <ResponsiveContainer width="100%" height={420}>
        <LineChart data={pathData} margin={{ top: 15, right: 100, left: 15, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis dataKey="test" />
          <YAxis 
            domain={[1.5, 2.5]}
            label={{ value: 'Average Difficulty', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip />
          <Legend />
          {/* Average lines for Easy and Hard paths */}
          {pathData.length > 0 && (
            <>
              <ReferenceLine 
                y={pathData.reduce((sum, item) => sum + item['Module 1+2 (Easy)'], 0) / pathData.length}
                stroke="#3498db" 
                strokeDasharray="5 5"
                strokeWidth={2}
                label={{ 
                  value: `Avg Easy: ${(pathData.reduce((sum, item) => sum + item['Module 1+2 (Easy)'], 0) / pathData.length).toFixed(2)}`,
                  position: 'right',
                  fill: '#3498db',
                  fontSize: 11,
                  fontWeight: 'bold'
                }}
              />
              <ReferenceLine 
                y={pathData.reduce((sum, item) => sum + item['Module 1+2 (Hard)'], 0) / pathData.length}
                stroke="#e74c3c" 
                strokeDasharray="5 5"
                strokeWidth={2}
                label={{ 
                  value: `Avg Hard: ${(pathData.reduce((sum, item) => sum + item['Module 1+2 (Hard)'], 0) / pathData.length).toFixed(2)}`,
                  position: 'right',
                  fill: '#e74c3c',
                  fontSize: 11,
                  fontWeight: 'bold'
                }}
              />
            </>
          )}
          <Line 
            type="monotone" 
            dataKey="Module 1+2 (Easy)" 
            stroke="#3498db" 
            strokeWidth={3}
            dot={{ r: 6 }}
          />
          <Line 
            type="monotone" 
            dataKey="Module 1+2 (Hard)" 
            stroke="#e74c3c" 
            strokeWidth={3}
            dot={{ r: 6, fill: '#e74c3c' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default TestPathComparisonChart;

