import { readFileSync } from 'node:fs';

const read = (name) => JSON.parse(readFileSync(`public/data/${name}.json`, 'utf8'));

export const rules = read('rules');
export const examLabels = read('exam_labels');
export const questions = { math: read('math'), reading_writing: read('reading_writing') };
