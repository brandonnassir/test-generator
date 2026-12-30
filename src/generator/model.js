// The integer programming model that puts a test together. optimizer/milp_algo.py is the same model in Python.
//
// Choices:    x<question>_<module> is 1 when that question goes in that module, otherwise 0.
// Rules:      the limits measured from the seven practice exams (public/data/rules.json).
// Objective:  random, so each run lands on a different test that follows the same rules.

export const MODULES = ['1', '2A', '2B'];
const PATHS = { path1: ['1', '2A'], path2: ['1', '2B'] };
const SCOPES = { 1: ['1'], '2A': ['2A'], '2B': ['2B'], overall: MODULES, ...PATHS };
const LEVELS = { Easy: 1, Medium: 2, Hard: 3 };

/**
 * Every limit in the rules as { name, modules, weight, min, max }: add up the weight of each question
 * chosen for those modules, and the total has to land between min and max.
 */
export function listLimits(rules) {
  const limits = [];
  const isLevel = (level) => (question) => (question.difficulty === LEVELS[level] ? 1 : 0);
  const has = (field) => (value) => (question) => (question[field] === value ? 1 : 0);
  const count = (table, weightFor) => {
    for (const [scope, ranges] of Object.entries(table)) {
      for (const [value, { min, max }] of Object.entries(ranges)) {
        limits.push({ name: `${value} in ${scope}`, modules: SCOPES[scope], weight: weightFor(value), min, max });
      }
    }
  };

  const { constraints, average_difficulty: average, module_length: size } = rules;
  count(constraints.domain_range_by_module, has('domain'));
  count(constraints.domain_count_ranges, has('domain'));
  count(constraints.skill_range_by_module, has('skill'));
  count(constraints.skill_count_ranges, has('skill'));
  count(constraints.difficulty_range_by_module, isLevel);
  count(constraints.difficulty_count_ranges, isLevel);
  for (const [module, { min, max }] of Object.entries(constraints.multiple_choice_ranges)) {
    limits.push({ name: `multiple choice in ${module}`, modules: [module], weight: has('problem_type')('MC'), min, max });
  }
  for (const [scope, target] of Object.entries({ ...average.modules, ...average.paths })) {
    const questions = size * SCOPES[scope].length;
    limits.push({
      name: `average difficulty in ${scope}`,
      modules: SCOPES[scope],
      weight: (question) => question.difficulty,
      min: (target - average.tolerance) * questions,
      max: (target + average.tolerance) * questions,
    });
  }
  return limits;
}

/** The model as text in the LP format that the HiGHS solver reads. */
export function buildModel(questions, rules, random) {
  const lines = ['Maximize'];
  const sum = (terms) => terms.join(' + ');
  const everyChoice = questions.flatMap((_, q) => MODULES.map((module) => `x${q}_${module}`));

  lines.push(` variety: ${sum(everyChoice.map((choice) => `${random().toFixed(4)} ${choice}`))}`, 'Subject To');

  for (const module of MODULES) {
    lines.push(` size_${module}: ${sum(questions.map((_, q) => `x${q}_${module}`))} = ${rules.module_length}`);
  }
  questions.forEach((_, q) => {
    lines.push(` once_${q}: ${sum(MODULES.map((module) => `x${q}_${module}`))} <= 1`);
  });
  listLimits(rules).forEach(({ name, modules, weight, min, max }, i) => {
    const terms = questions.flatMap((question, q) => {
      const amount = weight(question);
      return amount ? modules.map((module) => `${amount} x${q}_${module}`) : [];
    });
    if (terms.length) {
      lines.push(` least_${i}: ${sum(terms)} >= ${min}`, ` most_${i}: ${sum(terms)} <= ${max}`);
    } else if (min > 0) {
      throw new Error(`The question bank has nothing for "${name}".`);
    }
  });

  lines.push('Binary', ` ${everyChoice.join(' ')}`, 'End');
  return lines.join('\n');
}

/** Checks a finished test against every rule and returns the names of any it breaks. */
export function brokenRules(test, rules) {
  const broken = MODULES.filter((module) => test[module].length !== rules.module_length).map((module) => `size of ${module}`);
  const ids = MODULES.flatMap((module) => test[module].map((question) => question.item_id));
  if (new Set(ids).size !== ids.length) broken.push('no repeated questions');
  for (const { name, modules, weight, min, max } of listLimits(rules)) {
    const total = modules.flatMap((module) => test[module]).reduce((sum, question) => sum + weight(question), 0);
    if (total < min - 1e-6 || total > max + 1e-6) broken.push(name);
  }
  return broken;
}
