import { brokenRules, buildModel, MODULES } from './model';
import { randomFrom } from './random';

/** Puts a module's questions in the order the real exams use. */
function inExamOrder(questions, rules, random) {
  const group = new Map((rules.question_order ?? []).flatMap((skills, i) => skills.map((skill) => [skill, i])));
  return questions
    .map((question) => [question, group.get(question.skill) ?? 0, random()])
    .sort(([a, groupA, tieA], [b, groupB, tieB]) => groupA - groupB || a.difficulty - b.difficulty || tieA - tieB)
    .map(([question]) => question);
}

/** Builds one subject's test. The same Test ID always gives the same test. */
export function assembleTest(highs, { questions, rules, testId }) {
  const random = randomFrom(testId);
  // Any test that follows the rules will do, so the solver may stop once it is within 5% of the best random score.
  const { Status, Columns } = highs.solve(buildModel(questions, rules, random), { mip_rel_gap: 0.05, output_flag: false });
  if (Status !== 'Optimal') throw new Error(`The solver could not find a test (${Status}).`);

  const picked = Object.fromEntries(
    MODULES.map((module) => [module, questions.filter((_, q) => Columns[`x${q}_${module}`].Primal > 0.5)]),
  );
  const broken = brokenRules(picked, rules);
  if (broken.length) throw new Error(`The solver returned a test that breaks a rule: ${broken.join(', ')}.`);

  return {
    test_id: testId,
    ...Object.fromEntries(MODULES.map((module) => [`module_${module}`, inExamOrder(picked[module], rules, random)])),
  };
}
