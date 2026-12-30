// @vitest-environment node
import katex from 'katex';
import { expect, test } from 'vitest';
import { questions, rules } from './data';

const everything = [...questions.math, ...questions.reading_writing];
const choices = (question) => [1, 2, 3, 4].map((n) => question[`option_${n}`]);

test('every question has its text, labels and four different choices', () => {
  expect(new Set(everything.map((q) => q.item_id)).size).toBe(everything.length);
  for (const q of everything) {
    expect([1, 2, 3], q.item_id).toContain(q.difficulty);
    expect(q.problem_text.trim(), q.item_id).not.toBe('');
    if (q.problem_type === 'MC') expect(new Set(choices(q).filter(Boolean)).size, q.item_id).toBe(4);
  }
});

test('every skill the rules ask for has enough questions', () => {
  for (const [subject, { constraints }] of Object.entries(rules)) {
    for (const [skill, { max }] of Object.entries(constraints.skill_count_ranges.overall)) {
      expect(questions[subject].filter((q) => q.skill === skill).length, skill).toBeGreaterThanOrEqual(max);
    }
  }
});

test('every formula can be drawn', () => {
  for (const q of questions.math) {
    for (const text of [q.problem_text, ...choices(q).filter(Boolean)]) {
      for (const [, display, inline] of text.matchAll(/\\\[(.+?)\\\]|\\\((.+?)\\\)/gs)) {
        expect(() => katex.renderToString(display ?? inline, { displayMode: Boolean(display) }), q.item_id).not.toThrow();
      }
    }
  }
});

test('passages hold only plain formatting tags', () => {
  const allowed = /^<\/?(b|i|u|p|blockquote|ul|li|sub|sup|table|tr|th|td)>$|^<br>$/;
  for (const q of questions.reading_writing) {
    for (const text of [q.passage, q.problem_text, ...choices(q)]) {
      for (const [tag] of text.matchAll(/<[^>]*>/g)) expect(tag, q.item_id).toMatch(allowed);
    }
  }
});
