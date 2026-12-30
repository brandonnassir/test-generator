"""
Check generated tests against every rule, then compare them with the seven real exams.

Run from the project folder, after milp_algo.py:
    python optimizer/analyze_solutions.py optimizer/solutions_math.json

Needs only the Python standard library.
"""

import json
import sys
from itertools import combinations
from pathlib import Path

from milp_parameters import DIFFICULTIES, MODULES, ROOT, RULES, SCOPES, load_exam


# =============================================================================
# RULES
# =============================================================================

def check_solution(test, rules):
    """List every rule a test breaks. An empty list means the test is valid."""
    limits = rules["constraints"]
    average = rules["average_difficulty"]
    violations = []

    def check_count(where, what, found, limit):
        if not limit["min"] <= found <= limit["max"]:
            violations.append(f"{where}, {what}: {found} not in [{limit['min']}, {limit['max']}]")

    def check_average(where, questions, target):
        found = sum(q["difficulty"] for q in questions) / len(questions)
        if abs(found - target) > average["tolerance"] + 1e-9:
            violations.append(f"{where}: average difficulty {found:.3f} is not within {average['tolerance']} of {target}")

    # 1) Module length and no repeated question
    everything = [q for m in MODULES for q in test[m]]
    for m in MODULES:
        if len(test[m]) != rules["module_length"]:
            violations.append(f"Module {m}: {len(test[m])} questions instead of {rules['module_length']}")
    if len({q["item_id"] for q in everything}) != len(everything):
        violations.append("The same question is used more than once")

    # 2) Limits inside each module
    for m in MODULES:
        check_count(f"Module {m}", "multiple choice", sum(q["problem_type"] == "MC" for q in test[m]), limits["multiple_choice_ranges"][m])
        for domain, limit in limits["domain_range_by_module"][m].items():
            check_count(f"Module {m}", domain, sum(q["domain"] == domain for q in test[m]), limit)
        for skill, limit in limits["skill_range_by_module"][m].items():
            check_count(f"Module {m}", skill, sum(q["skill"] == skill for q in test[m]), limit)
        for level, limit in limits["difficulty_range_by_module"][m].items():
            check_count(f"Module {m}", level, sum(q["difficulty"] == DIFFICULTIES[level] for q in test[m]), limit)
        check_average(f"Module {m}", test[m], average["modules"][m])

    # 3) Limits over the whole test and along each path
    for scope, modules in SCOPES.items():
        questions = [q for m in modules for q in test[m]]
        for domain, limit in limits["domain_count_ranges"][scope].items():
            check_count(scope, domain, sum(q["domain"] == domain for q in questions), limit)
        for skill, limit in limits["skill_count_ranges"][scope].items():
            check_count(scope, skill, sum(q["skill"] == skill for q in questions), limit)
        for level, limit in limits["difficulty_count_ranges"][scope].items():
            check_count(scope, level, sum(q["difficulty"] == DIFFICULTIES[level] for q in questions), limit)
        if scope in average["paths"]:
            check_average(scope, questions, average["paths"][scope])

    return violations


# =============================================================================
# REAL EXAMS VS GENERATED TESTS
# =============================================================================

def compare_with_real_exams(tests, subject, skills):
    """Print the average difficulty of each module and the average number of questions of each skill."""
    real = [r for r in load_exam(subject) if r["difficulty"]]
    exams = len({r["test"] for r in real})
    mean = lambda levels: sum(levels) / len(levels)

    print(f"\n{'Average difficulty':<50}{'Real':>8}{'Generated':>12}")
    for m in MODULES:
        real_average = mean([r["difficulty"] for r in real if r["module"] == m])
        print(f"{'Module ' + m:<50}{real_average:>8.2f}{mean([q['difficulty'] for t in tests for q in t[m]]):>12.2f}")

    print(f"\n{'Questions per test':<50}{'Real':>8}{'Generated':>12}")
    for skill in skills:
        generated = sum(q["skill"] == skill for t in tests for m in MODULES for q in t[m]) / len(tests)
        print(f"{skill[:48]:<50}{sum(r['skill'] == skill for r in real) / exams:>8.1f}{generated:>12.1f}")


def average_overlap(tests):
    """The share of questions two tests have in common, averaged over every pair."""
    ids = [{q["item_id"] for m in MODULES for q in t[m]} for t in tests]
    pairs = list(combinations(ids, 2))
    return sum(len(a & b) / len(a) for a, b in pairs) / len(pairs) if pairs else None


def main():
    if len(sys.argv) != 2:
        sys.exit("Usage: python optimizer/analyze_solutions.py <solutions file>")
    saved = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    subject = saved["subject"]
    rules = json.loads(RULES.read_text(encoding="utf-8"))[subject]
    bank = {q["item_id"]: q for q in json.loads((ROOT / "public" / "data" / f"{subject}.json").read_text(encoding="utf-8"))}
    tests = [{m: [bank[item_id] for item_id in test[m]] for m in MODULES} for test in saved["tests"]]

    valid = 0
    for n, test in enumerate(tests, start=1):
        violations = check_solution(test, rules)
        valid += not violations
        for violation in violations:
            print(f"Test {n} breaks a rule. {violation}")
    print(f"{valid} of {len(tests)} tests follow every rule.")

    overlap = average_overlap(tests)
    if overlap is not None:
        print(f"Two tests share {overlap:.0%} of their questions on average.")
    compare_with_real_exams(tests, subject, rules["constraints"]["skill_count_ranges"]["overall"])


if __name__ == "__main__":
    main()
