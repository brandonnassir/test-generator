# SAT Test Generator

See how the SAT is put together, and generate practice tests that follow the same blueprint.

**Live site:** https://spiffy-zuccutto-9f6d72.netlify.app

- **Dashboard:** charts of question difficulty, domain and skill across the seven practice exams in the College Board's Bluebook app (tests 4 to 10).
- **Test generator:** builds a new math test, reading and writing test, or complete test in a second or two, then shows it question by question or saves it as a PDF.

Everything runs in the browser. There is no server or database.

## How a test is built

Picking questions for a test is an integer programming problem.

1. **Measure the real exams.** For every module, path and full test, `optimizer/milp_parameters.py` finds the fewest and most questions of each domain, skill, difficulty and answer type that any of the seven exams has, plus the average difficulty.
2. **Clean the question bank.** `optimizer/prepare_questions.py` repairs what it can and leaves out questions that can't be used. 2,519 of 2,970 remain.
3. **Solve.** The browser gives each question a random score, then asks the [HiGHS](https://highs.dev) solver for the highest-scoring set that follows every rule.

| Part of the model | Meaning |
| --- | --- |
| Choices | `x[question, module]` is 1 if the question goes in that module, otherwise 0 |
| Modules | 1, 2A (harder) and 2B (easier), with 22 math or 27 reading and writing questions each |
| Rules | Each question is used at most once. Counts stay within the limits from step 1 for each module, for each path (1 + 2A and 1 + 2B) and for the whole test. Average difficulty stays within 0.1 of the real exams |
| Objective | The highest total of random scores, so every run gives a different test |

Each finished test is checked against every rule again before it is shown. Two tests share about 6% of their questions on average.

Every test has a Test ID. The same ID always gives the same test, as long as the question files don't change.

## Run it

Needs [Node.js](https://nodejs.org) 22.12 or newer.

```
npm install
npm start        # open the site locally
npm test         # run the automated tests
npm run build    # make the version Netlify publishes, in build/
```

## Rebuild the data

Only needed after changing something in `data/` or `optimizer/`. Run these from the project folder. They use plain Python, with nothing to install.

```
python optimizer/milp_parameters.py      # writes public/data/rules.json
python optimizer/prepare_questions.py    # writes the question files, and the list of what was left out
```

There is also a Python version of the generator, useful for building many tests at once:

```
pip install -r optimizer/requirements.txt
python optimizer/milp_algo.py math --count 20
python optimizer/analyze_solutions.py optimizer/solutions_math.json
```

The last step checks each test against every rule and compares the set with the real exams.

## Where things are

| Folder | Contents |
| --- | --- |
| `data/exams/` | The seven practice exams, with a domain, skill and difficulty for each question |
| `data/question_bank/` | The saved question bank, and `left_out.csv`, which gives the reason for every question left out |
| `optimizer/` | The Python scripts |
| `public/data/` | The rules, questions and exam labels the site loads. The scripts write these files |
| `src/generator/` | The integer programming model and solver that run in the browser |
| `src/components/` | The pages |
| `tests/` | The automated tests |

## Known limits

- There is no answer key.
- Questions that need a figure are left out, because the images were never saved. This leaves only 8 questions for "Two-variable data: Models and scatterplots", so those come up often.
- The question text was extracted automatically. Many errors have been fixed, but some may remain.
- 20 reading and writing questions in the exam files have no labels, so the limits and the dashboard don't count them.
- For 89 of the 543 labeled reading and writing questions that are in both the exams and the bank, the two files give different difficulty levels.

The questions belong to the College Board. SAT and Bluebook are its trademarks. This project is not affiliated with or endorsed by the College Board.
