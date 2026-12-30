// Runs the solver off the main thread, so the page stays responsive while a test is being built.
import loadHighs from 'highs';
import solverUrl from 'highs/runtime?url';
import { assembleTest } from './assembleTest';

const solver = loadHighs({ locateFile: () => solverUrl }).catch(() => {
  throw new Error('The solver did not load.');
});
const files = {};

function load(url) {
  files[url] ??= fetch(url).then((response) => {
    if (!response.ok) throw new Error(`${url.split('/').pop()} did not load (${response.status}).`);
    return response.json();
  });
  return files[url];
}

self.onmessage = async ({ data: { subject, testId, dataUrl } }) => {
  try {
    const [highs, rules, questions] = await Promise.all([solver, load(`${dataUrl}rules.json`), load(`${dataUrl}${subject}.json`)]);
    self.postMessage({ test: assembleTest(highs, { questions, rules: rules[subject], testId }) });
  } catch (error) {
    self.postMessage({ error: error.message });
  }
};
