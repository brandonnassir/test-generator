"""
Measure how the seven Bluebook practice exams (tests 4 to 10) are put together.

For each subject this finds the fewest and most questions of every domain, skill, difficulty and
answer type that any of the seven exams has, module by module and path by path, plus the average
difficulty. A generated test has to stay inside those limits.

Reads   data/exams/sat_math_questions.csv, sat_rw_questions.csv
Writes  public/data/rules.json      used by the site and by milp_algo.py

Run from the project folder:  python optimizer/milp_parameters.py
Needs only the Python standard library.
"""

import csv
import json
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EXAMS = ROOT / "data" / "exams"
RULES = ROOT / "public" / "data" / "rules.json"

# =============================================================================
# CONFIG: what differs between the two subjects, and what they share
# =============================================================================

SUBJECTS = {
    "math": {
        "module_length": 22,
        "exam_csv": "sat_math_questions.csv",
        "domains": [
            "Algebra",
            "Advanced Math",
            "Problem-Solving and Data Analysis",
            "Geometry and Trigonometry",
        ],
        "skills": [
            "Linear equations in one variable",
            "Linear functions",
            "Linear equations in two variables",
            "Systems of two linear equations in two variables",
            "Linear inequalities in one or two variables",
            "Equivalent expressions",
            "Nonlinear equations in one variable and systems of equations in two variables",
            "Nonlinear functions",
            "Ratios, rates, proportional relationships, and units",
            "Percentages",
            "One-variable data: Distributions and measures of center and spread",
            "Two-variable data: Models and scatterplots",
            "Probability and conditional probability",
            "Inference from sample statistics and margin of error",
            "Evaluating Statistical Claims: Observational Studies and Experiments",
            "Area and volume",
            "Lines, angles, and triangles",
            "Right triangles and trigonometry",
            "Circles",
        ],
        # Math questions simply get harder through a module.
        "question_order": None,
    },
    "reading_writing": {
        "module_length": 27,
        "exam_csv": "sat_rw_questions.csv",
        "domains": [
            "Craft and Structure",
            "Information and Ideas",
            "Standard English Conventions",
            "Expression of Ideas",
        ],
        "skills": [
            "Words in Context",
            "Text Structure and Purpose",
            "Cross-Text Connections",
            "Central Ideas and Details",
            "Command of Evidence",
            "Inferences",
            "Boundaries",
            "Form, Structure, and Sense",
            "Transitions",
            "Rhetorical Synthesis",
        ],
        # Reading and writing questions come in skill order and get harder within each group.
        # The two grammar skills are mixed together.
        "question_order": [
            ["Words in Context"],
            ["Text Structure and Purpose"],
            ["Cross-Text Connections"],
            ["Central Ideas and Details"],
            ["Command of Evidence"],
            ["Inferences"],
            ["Boundaries", "Form, Structure, and Sense"],
            ["Transitions"],
            ["Rhetorical Synthesis"],
        ],
    },
}

MODULES = ["1", "2A", "2B"]  # 2A is the harder second module, 2B the easier one
PATHS = {"path1": ["1", "2A"], "path2": ["1", "2B"]}  # what one student actually sits
SCOPES = {"overall": MODULES, **PATHS}
DIFFICULTIES = {"Easy": 1, "Medium": 2, "Hard": 3}
DIFFICULTY_TOLERANCE = 0.1  # how far an average may sit from the seven exams' average


# =============================================================================
# READ THE EXAMS
# =============================================================================

def load_exam(subject):
    """One subject's exam questions. Domain, skill and difficulty are None where the label is missing."""
    rows = []
    with open(EXAMS / SUBJECTS[subject]["exam_csv"], encoding="utf-8-sig", newline="") as f:
        for r in csv.DictReader(f):
            label = lambda column: None if r[column].strip() in ("", "N/A") else r[column].strip()
            level = label("Difficulty")
            rows.append({
                "test": int(r["Test #"]),
                "module": r["Module"].replace("Module ", "").strip(),
                "number": int(float(r["Question Number"])),
                "domain": label("Domain"),
                "skill": label("Skill"),
                "difficulty": int(float(level)) if level else None,
                "problem_type": label("Problem Type"),
            })
    return sorted(rows, key=lambda r: (r["test"], r["module"], r["number"]))


# =============================================================================
# MEASURE THE LIMITS
# =============================================================================

def count_ranges(rows, field, values, modules):
    """Fewest and most questions with each value in these modules, over the seven exams."""
    tests = sorted({r["test"] for r in rows})
    counts = Counter((r["test"], r[field]) for r in rows if r["module"] in modules)
    result = {}
    for name, value in values.items():
        per_test = [counts[test, value] for test in tests]
        result[name] = {"min": min(per_test), "max": max(per_test)}
    return result


def average_difficulty(rows, modules):
    levels = [r["difficulty"] for r in rows if r["module"] in modules]
    return round(sum(levels) / len(levels), 2)


def measure(subject):
    config = SUBJECTS[subject]
    rows = [r for r in load_exam(subject) if r["difficulty"]]  # 20 reading and writing questions have no labels
    domains = {d: d for d in config["domains"]}
    skills = {s: s for s in config["skills"]}

    def by_module(field, values):
        return {m: count_ranges(rows, field, values, [m]) for m in MODULES}

    def by_scope(field, values):
        return {scope: count_ranges(rows, field, values, modules) for scope, modules in SCOPES.items()}

    return {
        "module_length": config["module_length"],
        "question_order": config["question_order"],
        "constraints": {
            "domain_range_by_module": by_module("domain", domains),
            "skill_range_by_module": by_module("skill", skills),
            "difficulty_range_by_module": by_module("difficulty", DIFFICULTIES),
            "domain_count_ranges": by_scope("domain", domains),
            "skill_count_ranges": by_scope("skill", skills),
            "difficulty_count_ranges": by_scope("difficulty", DIFFICULTIES),
            "multiple_choice_ranges": {m: count_ranges(rows, "problem_type", {"MC": "MC"}, [m])["MC"] for m in MODULES},
        },
        "average_difficulty": {
            "tolerance": DIFFICULTY_TOLERANCE,
            "modules": {m: average_difficulty(rows, [m]) for m in MODULES},
            "paths": {p: average_difficulty(rows, modules) for p, modules in PATHS.items()},
        },
    }


def main():
    rules = {subject: measure(subject) for subject in SUBJECTS}
    RULES.parent.mkdir(parents=True, exist_ok=True)
    RULES.write_text(json.dumps(rules, indent=1) + "\n", encoding="utf-8")
    for subject, r in rules.items():
        print(f"{subject}: {r['module_length']} questions a module, average difficulty {r['average_difficulty']['modules']}")
    print(f"Wrote {RULES.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
