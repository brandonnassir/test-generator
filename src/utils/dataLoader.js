import Papa from 'papaparse';

/**
 * Load and parse CSV data from a file
 * @param {string} filePath - Path to the CSV file
 * @returns {Promise<Array>} Parsed CSV data
 */
export const loadCSV = (filePath) => {
  return new Promise((resolve, reject) => {
    Papa.parse(filePath, {
      download: true,
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: (results) => {
        resolve(results.data);
      },
      error: (error) => {
        reject(error);
      }
    });
  });
};

/**
 * Process and clean the loaded data
 * @param {Array} data - Raw CSV data
 * @param {string} subject - 'math' or 'english'
 * @returns {Array} Processed data
 */
export const processData = (data, subject) => {
  return data
    .filter(row => {
      // Filter out rows with invalid or missing data
      if (!row['Test #'] || !row['Module'] || !row['Difficulty']) return false;
      
      // Convert difficulty to number and filter out N/A values
      const difficulty = parseFloat(row['Difficulty']);
      if (isNaN(difficulty)) return false;
      
      return true;
    })
    .map(row => {
      // Extract module type from module name (e.g., "Module 1" -> "1", "Module 2A" -> "2A")
      const moduleMatch = row['Module']?.match(/Module\s+(.+)/i);
      const moduleType = moduleMatch ? moduleMatch[1] : row['Module'];
      
      return {
        ...row,
        'Module_Type': moduleType,
        'Difficulty': parseFloat(row['Difficulty']),
        'Question Number': parseInt(row['Question Number']),
        'Test #': parseInt(row['Test #'])
      };
    });
};

/**
 * Calculate statistics for grouped data
 * @param {Array} data - Processed data
 * @param {string} groupBy - Field to group by
 * @returns {Object} Statistics grouped by the specified field
 */
export const calculateStats = (data, groupBy) => {
  const groups = {};
  
  data.forEach(row => {
    const key = row[groupBy];
    if (!groups[key]) {
      groups[key] = {
        count: 0,
        difficulties: [],
        difficultyCount: { 1: 0, 2: 0, 3: 0 }
      };
    }
    
    groups[key].count++;
    groups[key].difficulties.push(row['Difficulty']);
    groups[key].difficultyCount[row['Difficulty']]++;
  });
  
  // Calculate averages
  Object.keys(groups).forEach(key => {
    const difficulties = groups[key].difficulties;
    groups[key].avgDifficulty = difficulties.reduce((a, b) => a + b, 0) / difficulties.length;
  });
  
  return groups;
};

/**
 * Get unique values for a field
 * @param {Array} data - Processed data
 * @param {string} field - Field name
 * @returns {Array} Sorted unique values
 */
export const getUniqueValues = (data, field) => {
  const values = [...new Set(data.map(row => row[field]))];
  return values.filter(v => v !== undefined && v !== null).sort();
};

/**
 * Filter data based on selected criteria
 * @param {Array} data - Processed data
 * @param {Object} filters - Filter criteria
 * @returns {Array} Filtered data
 */
export const filterData = (data, filters) => {
  return data.filter(row => {
    for (const [key, value] of Object.entries(filters)) {
      if (value && value !== 'all' && row[key] !== value) {
        return false;
      }
    }
    return true;
  });
};

