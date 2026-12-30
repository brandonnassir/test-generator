/** Loads the labels of the seven practice exams as { math, reading_writing }, one object per question. */
export async function loadExamLabels() {
  const response = await fetch('./data/exam_labels.json');
  if (!response.ok) throw new Error(`The exam data did not load (${response.status}).`);
  const { math, reading_writing } = await response.json();
  const name = ([test, module, number, domain, skill, difficulty]) => ({
    'Test #': test,
    'Module_Type': module,
    'Question Number': number,
    'Domain': domain,
    'Skill': skill,
    'Difficulty': difficulty,
  });
  return { math: math.map(name), reading_writing: reading_writing.map(name) };
}

/** The different values in one column, with numbers in number order and words in alphabetical order. */
export const getUniqueValues = (data, field) =>
  [...new Set(data.map((row) => row[field]))].sort((a, b) => (typeof a === 'number' ? a - b : a.localeCompare(b)));

export const averageDifficulty = (rows) => rows.reduce((sum, row) => sum + row['Difficulty'], 0) / rows.length;

export const moduleNames = { 1: 'Module 1', '2A': 'Module 2 (Hard)', '2B': 'Module 2 (Easy)' };
