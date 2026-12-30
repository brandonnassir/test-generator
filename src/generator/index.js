import { newTestId } from './random';

const dataUrl = new URL('data/', document.baseURI).href;
let worker;

function build(subject, testId) {
  worker ??= new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
  return new Promise((resolve, reject) => {
    const fail = (reason) => {
      worker.terminate(); // start fresh next time
      worker = undefined;
      reject(new Error(reason || 'The test generator could not start.'));
    };
    worker.onmessage = ({ data }) => (data.error ? fail(data.error) : resolve(data.test));
    worker.onerror = (event) => fail(event.message);
    worker.postMessage({ subject, testId, dataUrl });
  });
}

const SUBJECTS = {
  math_only: { math: 'math' },
  english_only: { english: 'reading_writing' },
  both: { math: 'math', english: 'reading_writing' },
};

/**
 * Builds a new test and returns it as { math }, { english }, or { math, english }.
 * testType is 'math_only', 'english_only' or 'both'.
 */
export async function generateTest(testType, testId = newTestId()) {
  const test = {};
  for (const [name, subject] of Object.entries(SUBJECTS[testType])) test[name] = await build(subject, testId);
  return test;
}
