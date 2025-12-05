/**
 * API Service for SAT Test Assembly System
 * Communicates with AWS Lambda via API Gateway
 */

const API_BASE_URL = 'https://sftbt9qzb6.execute-api.us-east-1.amazonaws.com/dev/ops';

/**
 * Generate a random SAT test
 * @param {string} testType - 'math_only', 'english_only', or 'both'
 * @returns {Promise<Object>} Test data with modules
 */
export async function generateTest(testType) {
  try {
    const response = await fetch(`${API_BASE_URL}/generate-random-test`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        test_type: testType
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    let data = await response.json();
    console.log('✅ Raw API Response:', data);
    
    // Check if response is wrapped in Lambda response format
    if (data.statusCode && data.body) {
      console.log('🔄 Unwrapping Lambda response...');
      // Parse the body string to get actual test data
      data = JSON.parse(data.body);
      console.log('✅ Unwrapped test data:', data);
    }
    
    console.log('📊 Final data structure:', {
      test_type: data.test_type,
      has_module_1: !!data.module_1,
      has_module_2A: !!data.module_2A,
      has_module_2B: !!data.module_2B,
      has_math: !!data.math,
      has_english: !!data.english,
      module_1_length: data.module_1?.length,
      module_2A_length: data.module_2A?.length,
      module_2B_length: data.module_2B?.length
    });
    return data;
  } catch (error) {
    console.error('Error generating test:', error);
    throw error;
  }
}

/**
 * Parse LaTeX expressions in text
 * Handles both inline \(...\) and display \[...\] math
 */
export function extractLatexExpressions(text) {
  if (!text) return [];
  
  const expressions = [];
  
  // Find display math \[...\]
  const displayRegex = /\\\[(.*?)\\\]/gs;
  let match;
  while ((match = displayRegex.exec(text)) !== null) {
    expressions.push({
      type: 'display',
      content: match[1],
      fullMatch: match[0]
    });
  }
  
  // Find inline math \(...\)
  const inlineRegex = /\\\((.*?)\\\)/gs;
  while ((match = inlineRegex.exec(text)) !== null) {
    expressions.push({
      type: 'inline',
      content: match[1],
      fullMatch: match[0]
    });
  }
  
  return expressions;
}

