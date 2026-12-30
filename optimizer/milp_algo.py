"""
Put SAT practice tests together with mixed integer linear programming (MILP).

The site runs this same model in the browser (src/generator/model.js). Both versions read the rules from
public/data/rules.json and the questions from public/data/math.json or reading_writing.json.

Run from the project folder:
    python optimizer/milp_algo.py math --count 5
    python optimizer/milp_algo.py reading_writing --count 5 --seed 2

Writes  optimizer/solutions_<subject>.json, which analyze_solutions.py checks.
Needs   PuLP:  pip install -r optimizer/requirements.txt
"""

import argparse
import json
import random
import time
from pathlib import Path

import pulp

from milp_parameters import DIFFICULTIES, MODULES, PATHS, ROOT, RULES, SCOPES, SUBJECTS


def load(subject):
    questions = json.loads((ROOT / "public" / "data" / f"{subject}.json").read_text(encoding="utf-8"))
    rules = json.loads(RULES.read_text(encoding="utf-8"))[subject]
    return questions, rules


# =============================================================================
# BUILD THE MODEL
# =============================================================================

def build_model(questions, rules, rng):
    size = rules["module_length"]
    limits = rules["constraints"]
    average = rules["average_difficulty"]
    model = pulp.LpProblem("SAT_Adaptive_Test_Assembly", pulp.LpMaximize)

    # x[i, m] = 1 if question i goes in module m
    x = {(i, m): pulp.LpVariable(f"x_{i}_{m}", cat=pulp.LpBinary) for i in range(len(questions)) for m in MODULES}

    def total(modules, weight):
        """Sum of weight(question) over the questions chosen for these modules."""
        weights = [(i, weight(q)) for i, q in enumerate(questions)]
        return pulp.lpSum(w * x[i, m] for i, w in weights if w for m in modules)

    def stay_within(modules, weight, limit):
        chosen = total(modules, weight)
        model.addConstraint(chosen >= limit["min"])
        model.addConstraint(chosen <= limit["max"])

    # Objective: any test that follows the rules will do, so give every question a random score and
    # collect the highest total. Each run then lands on a different test, instead of a near copy of the last.
    model += pulp.lpSum(rng.random() * variable for variable in x.values())

    # 1) Every module has the right number of questions
    for m in MODULES:
        model += pulp.lpSum(x[i, m] for i in range(len(questions))) == size

    # 2) No question is used twice in a test
    for i in range(len(questions)):
        model += pulp.lpSum(x[i, m] for m in MODULES) <= 1

    # 3) Multiple choice questions per module
    for m, limit in limits["multiple_choice_ranges"].items():
        stay_within([m], lambda q: q["problem_type"] == "MC", limit)

    # 4) Domains, skills and difficulty levels: per module, then per path and over the whole test
    for field in ("domain", "skill", "difficulty"):
        value_of = DIFFICULTIES if field == "difficulty" else {}
        for table, scopes in ((f"{field}_range_by_module", {m: [m] for m in MODULES}), (f"{field}_count_ranges", SCOPES)):
            for scope, by_value in limits[table].items():
                for name, limit in by_value.items():
                    wanted = value_of.get(name, name)
                    stay_within(scopes[scope], lambda q: q[field] == wanted, limit)

    # 5) Average difficulty close to the seven exams' average, per module and per path
    targets = {**{m: ([m], average["modules"][m]) for m in MODULES}, **{p: (PATHS[p], average["paths"][p]) for p in PATHS}}
    for modules, target in targets.values():
        count = size * len(modules)
        low, high = target - average["tolerance"], target + average["tolerance"]
        stay_within(modules, lambda q: q["difficulty"], {"min": low * count, "max": high * count})

    return model, x


# =============================================================================
# SOLVE IT, ONCE PER TEST
# =============================================================================

def generate_test(questions, rules, seed):
    model, x = build_model(questions, rules, random.Random(seed))
    # Any valid test is good enough, so stop within 5% of the best random score.
    model.solve(pulp.PULP_CBC_CMD(msg=False, gapRel=0.05))
    if pulp.LpStatus[model.status] != "Optimal":
        raise RuntimeError(f"No test follows every rule ({pulp.LpStatus[model.status]}).")
    return {m: [q["item_id"] for i, q in enumerate(questions) if x[i, m].value() > 0.5] for m in MODULES}


def main():
    parser = argparse.ArgumentParser(description="Generate SAT practice tests.")
    parser.add_argument("subject", choices=list(SUBJECTS))
    parser.add_argument("--count", type=int, default=5, help="how many tests to build (default 5)")
    parser.add_argument("--seed", type=int, default=1, help="the same seed always gives the same tests")
    args = parser.parse_args()

    questions, rules = load(args.subject)
    tests = []
    for n in range(args.count):
        started = time.time()
        tests.append(generate_test(questions, rules, seed=f"{args.seed}-{n}"))
        print(f"Test {n + 1} of {args.count} built in {time.time() - started:.1f}s")

    output = Path(__file__).with_name(f"solutions_{args.subject}.json")
    output.write_text(json.dumps({"subject": args.subject, "tests": tests}, indent=1) + "\n", encoding="utf-8")
    print(f"Wrote {output.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
