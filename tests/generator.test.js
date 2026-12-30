// @vitest-environment node
import loadHighs from 'highs';
import { beforeAll, describe, expect, test } from 'vitest';
import { assembleTest } from '../src/generator/assembleTest';
import { brokenRules, MODULES } from '../src/generator/model';
import { newTestId } from '../src/generator/random';
import { questions, rules } from './data';

let highs;
beforeAll(async () => {
  highs = await loadHighs();
});

const byModule = (built) => Object.fromEntries(MODULES.map((module) => [module, built[`module_${module}`]]));
const ids = (built) => MODULES.flatMap((module) => built[`module_${module}`].map((question) => question.item_id));

describe.each(['math', 'reading_writing'])('%s tests', (subject) => {
  const build = (testId) => assembleTest(highs, { questions: questions[subject], rules: rules[subject], testId });

  test('follow every rule and never repeat a question', () => {
    for (let i = 0; i < 5; i++) {
      const built = build(newTestId());
      expect(brokenRules(byModule(built), rules[subject])).toEqual([]);
      expect(new Set(ids(built)).size).toBe(3 * rules[subject].module_length);
    }
  });

  test('are the same for the same Test ID and different for different ones', () => {
    const [first, again, other] = ['ABC234', 'ABC234', 'XYZ789'].map((testId) => ids(build(testId)));
    expect(again).toEqual(first);
    const shared = other.filter((id) => first.includes(id)).length;
    expect(shared).toBeLessThan(first.length / 3);
  });

  test('put questions in the order the real exams use', () => {
    const order = rules[subject].question_order ?? [Object.keys(rules[subject].constraints.skill_count_ranges.overall)];
    for (const module of Object.values(byModule(build('ABC234')))) {
      const position = module.map((q) => 10 * order.findIndex((group) => group.includes(q.skill)) + q.difficulty);
      expect(position).toEqual([...position].sort((a, b) => a - b));
    }
  });

  test('that break a rule are caught', () => {
    const picked = byModule(build('ABC234'));
    picked['2A'][0] = picked['1'][0];
    expect(brokenRules(picked, rules[subject])).toContain('no repeated questions');
    picked['2A'].pop();
    expect(brokenRules(picked, rules[subject])).toContain('size of 2A');
  });
});
