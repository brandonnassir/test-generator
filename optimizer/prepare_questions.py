"""
Clean the saved College Board question bank so the site can use it.

About 1,000 of the questions were typed up twice: once in the question bank and once in the files for
the seven practice exams. The bank's text is used first. Where it is broken, the exam file's text is
used instead. A question is left out only when neither copy is usable.

Reads   data/question_bank/sat_math.csv, sat_eng.csv              the saved question bank
        data/exams/sat_math_questions.csv, sat_rw_questions.csv   the seven Bluebook practice exams
Writes  public/data/math.json, reading_writing.json               the questions the generator draws from
        public/data/exam_labels.json                              the labels the dashboard shows
        data/question_bank/left_out.csv                           every question left out, and why

Run from the project folder:  python optimizer/prepare_questions.py
Needs only the Python standard library.
"""

import csv
import html
import json
import re
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path

from milp_parameters import SUBJECTS, load_exam

ROOT = Path(__file__).resolve().parent.parent
EXAMS = ROOT / "data" / "exams"
BANK = ROOT / "data" / "question_bank"
OUT = ROOT / "public" / "data"
CHOICES = ["option_1", "option_2", "option_3", "option_4"]

# -----------------------------------------------------------------------------
# Problems found by reading. No rule can spot these reliably, so they are listed by id.
# -----------------------------------------------------------------------------

# The bank's copy mentions an equation, table, list or underlined sentence that was never saved.
MISSING_PART = set("""
    01668cd6 083ef63a 0e61101e 159ef46d 16de54c7 1b8e412e 1ce9ffcd 1fe32f7d 270cf326 28c6bd8c 2d54c272 391ae4b2
    3c95093c 3d12b1e0 40049d49 5355c0ef 59352689 59d1f4b5 60f71697 75915e3c 7a8cb72a 7d5d1b32 7eed640d 85939da5 8643d906 8e1da169 90095507
    9cb9beec a1bf1c4e a35c7164 b31c3117 b9839f9e c8fb6bcb ccf414c9 d0efc1dd dc77e0dc df0ef054 e29586d5 ebb717ab
    f2bbd43d f44b4125 f5247e52 f5e8ccf1 f6cbb04a
""".split())

# The text runs together, or was mistyped so that no answer choice is right.
GARBLED = {
    "bank": set("""
        0bebc08c 133f3e41 137cc6fd 13f36b03 1e003284 20291f47 22105871 25290c8d 263f9937 26eb61c1 2992ac30 2c88af4d
        2d1614a1 42f19012 4dd4efcf 52cb8ea4 608eeb6e 6670e407 6d04c89d 75012ee7 781c2f6e 8637294f 9db5b5c1 a04050d8
        ad038c19 b03adde3 b3c7ca1d b47419f4 cd33b015 d41cf4d3 d65b9a87 d89c1513 e8779461 f89e1d6f ff501705
    """.split()),
    "exam": set("133f3e41 2d1614a1 8b2636ee d41cf4d3 d65b9a87".split()),
}

# Both copies look complete, but the exam file's has the right punctuation, numbers or names.
BETTER_IN_EXAM_FILE = set("""
    0770b53d 08d03fe4 0a114526 1be909aa 1ee4485c 1efd7ef3 2b08f514 36fd6752 435809d8 4e063114 5a74f696 615f001e
    821e724e 841ef26c 8f0c82e2 940ff6f7 95388117 9c759a09 a05cc490 a153ad6a af89fa02 b00ad7f2 b62cb782 c15069eb
    ce81d0b7 daaed806 e18d75ea e3c1b4f7 f768090a fa36d803
""".split())


def read_csv(path):
    csv.field_size_limit(10**9)
    with open(path, encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))


# =============================================================================
# MATH: turn the saved LaTeX into text the site can draw
#
# In the output, \( \) marks a formula inside a sentence, \[ \] marks one on its own line,
# <i>, <b> and <u> mark emphasis, and a line break is a line break. Nothing else is special.
# =============================================================================

FORMULA = re.compile(r"\\\[(.+?)\\\]|\\\((.+?)\\\)", re.S)
ROMAN = ["I", "II", "III", "IV", "V"]


def lists_to_lines(text):
    """\\begin{itemize} and \\begin{enumerate} become one line per item."""

    def convert(match):
        numbered = match.group(1) == "enumerate"
        lines = []
        for n, (label, item) in enumerate(re.findall(r"\\item\s*(?:\[(.*?)\])?\s*(.*?)(?=\\item|$)", match.group(2), re.S)):
            mark = label.strip() or (f"{ROMAN[n]}." if numbered else "")
            lines.append(f"{mark} {item.strip()}".strip())
        return "\n" + "\n".join(lines) + "\n"

    return re.sub(r"\\begin\{(itemize|enumerate)\}(.*?)\\end\{\1\}", convert, text, flags=re.S)


def table_cell(cell):
    cell = re.sub(r"\\\(|\\\)|(?<!\\)\$", "", cell).strip()
    words = re.sub(r"\\[a-zA-Z]+", "", cell)
    if re.search(r"[A-Za-z]{2,}", words) and "\\text" not in cell:
        return r"\text{" + cell + "}"
    return cell


def tables_to_arrays(text):
    """KaTeX draws \\begin{array} but not \\begin{tabular}."""

    def convert(match):
        rows = []
        for row in re.split(r"\\\\", match.group(2)):
            lines = "".join(r"\hline " for _ in re.findall(r"\\hline", row))
            cells = re.sub(r"\\hline", "", row).strip()
            rows.append(lines + (" & ".join(table_cell(c) for c in cells.split("&")) if cells else ""))
        return r"\[\begin{array}{" + match.group(1) + "}" + r" \\ ".join(rows) + r"\end{array}\]"

    text = re.sub(r"\\begin\{table\}(\[.*?\])?|\\end\{table\}|\\centering|\\begin\{center\}|\\end\{center\}", " ", text)
    return re.sub(r"\\begin\{tabular\}\{([^}]*)\}(.*?)\\end\{tabular\}", convert, text, flags=re.S)


def spread_wide_cells(tex):
    """KaTeX has no \\multicolumn, so a heading over two columns goes in the first and leaves the second empty."""
    return re.sub(r"\\multicolumn\{(\d)\}\{[^}]*\}\{((?:[^{}]|\{[^{}]*\})*)\}", lambda m: m.group(2) + " &" * (int(m.group(1)) - 1), tex)


RELATION = r"(?:=|<|>|\\leq?\b|\\geq?\b|\\neq?\b)"


def one_relation_per_line(tex):
    """'x = 1 \\quad y = 2' is two equations, so return them separately."""
    if "\\begin" in tex or r"\text" in tex:
        return [tex]
    parts = [part.strip() for part in re.split(r"(?:\\quad|\\qquad|\\\\|\\,|\\;)(?:\s*(?:\\quad|\\qquad|\\,|\\;))*", tex) if part.strip()]
    whole = all(re.search(RELATION, part) and part.count("{") == part.count("}") and part.count("(") == part.count(")") for part in parts)
    return parts if len(parts) > 1 and whole else [tex]


def split_formulas(text):
    """Yield (kind, content) pieces, where kind is 'text', 'inline' or 'display'."""
    end = 0
    for match in FORMULA.finditer(text):
        if match.start() > end:
            yield "text", text[end:match.start()]
        yield ("display", match.group(1)) if match.group(1) is not None else ("inline", match.group(2))
        end = match.end()
    if end < len(text):
        yield "text", text[end:]


def clean_formula(tex):
    tex = spread_wide_cells(tex.replace("align*", "aligned").replace("{align}", "{aligned}"))
    tex = tex.replace("−", "-").replace("×", r"\times ").replace("≤", r"\le ").replace("≥", r"\ge ").replace("°", r"^{\circ}")
    tex = re.sub(r"(?<!\\)%", r"\\%", tex)
    tex = re.sub(r"(?<!\\)\$", r"\\$", tex)
    previous = None
    while previous != tex:  # 5,440 needs {,} or KaTeX puts a space after the comma
        previous = tex  # but (12,150) may be a point, so a number alone in brackets is left as it is
        tex = re.sub(r"(?<![\d.(])(\d{1,3}),(\d{3})(?!\d)", r"\1{,}\2", tex)
        tex = re.sub(r"(?<=\()(\d{1,3}),(\d{3})(?=[^\d)])|(?<=\d\()(\d{1,3}),(\d{3})(?=\))",
                     lambda m: f"{m.group(1) or m.group(3)}{{,}}{m.group(2) or m.group(4)}", tex)
        tex = re.sub(r"(\{,\}\d{3}),(\d{3})(?!\d)", r"\1{,}\2", tex)
    return tex.strip()


def clean_words(text):
    """Text outside formulas."""
    text = re.sub(r"\\begin\{(array|align\*?|aligned|cases)\}.*?\\end\{\1\}", lambda m: r"\[" + clean_formula(m.group(0)) + r"\]", text, flags=re.S)
    pieces = []
    for kind, piece in split_formulas(text):
        if kind != "text":
            pieces.append(r"\[" + piece + r"\]")
            continue
        piece = re.sub(r"\\(?:textit|emph)\{([^{}]*)\}", r"<i>\1</i>", piece)
        piece = re.sub(r"\\textbf\{([^{}]*)\}", r"<b>\1</b>", piece)
        piece = re.sub(r"\\underline\{([^{}]*)\}", r"<u>\1</u>", piece)
        piece = re.sub(r"\s*\^\{?\\circ\}?\s*(?:\\text\{\s*([A-Z])\s*\}|([A-Z])\b)?", lambda m: "°" + (m.group(1) or m.group(2) or ""), piece)
        piece = re.sub(r"\\text\{([^{}]*)\}", r"\1", piece)
        piece = re.sub(r"\\\\|\\quad|\\qquad", "\n", piece)
        piece = re.sub(r"\\([$%&#_])", r"\1", piece).replace("{,}", ",").replace(r"\ ", " ").replace(r"\,", " ")
        pieces.append(re.sub(r"[ \t]*\n[ \t\n]*", "\n", re.sub(r"[ \t]+", " ", piece)))
    return "".join(pieces)


def equation_first(text):
    """The bank often stores the equation or table after the question. The exams print it above, so move it up."""
    match = re.match(r"^((?:(?!\\\[).)+?)((?:\s*\\\[(?:(?!\\\]).)+\\\])+)\s*$", text, re.S)
    if not match:
        return text
    words, equations = match.group(1).strip(), match.group(2).strip()
    leads_in = words.endswith((":", ",")) or not re.search(r"[.?)]$", words) or re.search(r"\bbelow\b", words)
    is_a_list_to_pick_from = re.match(r"Which\b", words) and not re.search(r"\b(above|given|shown|table)\b", words)
    return text if leads_in or is_a_list_to_pick_from or r"\text{I" in equations else f"{equations} {words}"


def equation_on_its_own_line(text):
    """'\\(x + 40 = 95\\) What value of ...' starts with the given equation, so give it its own line."""
    match = re.match(r"^((?:\\\((?:(?!\\\)).)+\\\)[\s,;]*)+)(?=[A-Z])", text, re.S)
    if not match:
        return text
    return "".join(r"\[" + tex + r"\]" for tex in re.findall(r"\\\((.+?)\\\)", match.group(1), re.S)) + " " + text[match.end():]


def stack_equations(text):
    """Draw equations that follow one another as a single block with one equation to a line."""

    def stack(match):
        equations = re.findall(r"\\\[(.+?)\\\]", match.group(0), re.S)
        if any(r"\begin" in tex for tex in equations):
            return match.group(0)
        return r"\[\begin{gathered}" + r" \\ ".join(equations) + r"\end{gathered}\]"

    return re.sub(r"\\\[(?:(?!\\\]).)+\\\](?:\s*\\\[(?:(?!\\\]).)+\\\])+", stack, text, flags=re.S)


def clean_math(text):
    text = tables_to_arrays(lists_to_lines(text.replace("\r\n", "\n").strip()))
    if not text.startswith("\\(") and not text.startswith("\\["):  # '14j + 5k = m The given equation ...'
        text = re.sub(r"^([^A-Z\n]*=[^A-Z\n]*?)\s+(?=(?:The|What|Which|In|If|How)\b)", r"\\(\1\\) ", text)
    pieces = []
    for kind, piece in split_formulas(text):
        if kind == "text":
            pieces.append(clean_words(piece))
        else:
            wrap = r"\[{}\]" if kind == "display" else r"\({}\)"
            pieces.append(("" if kind == "display" else "\n").join(wrap.format(clean_formula(part)) for part in one_relation_per_line(piece)))
    # Two equations in a row inside a sentence go on separate lines.
    text = re.sub(r"(\\\((?:(?!\\\)).)*=(?:(?!\\\)).)*\\\))[ ]*(?=\\\((?:(?!\\\)).)*=)", r"\1\n", "".join(pieces))
    text = stack_equations(equation_first(equation_on_its_own_line(text.strip())))
    return re.sub(r"\s*(\\\[(?:(?!\\\]).)+\\\])\s*", r"\1", text, flags=re.S)


def is_formula(choice):
    """True for '3x + 5' or '\\frac{1}{2}', false for 'I only' or 'The cost of one drink'."""
    if "^" in choice and not re.search(r"\b(and|or|the|is)\b", choice):
        return True
    bare = re.sub(r"\\(?:text|textbf|mathrm)\{[^}]*\}|\\[a-zA-Z]+", " ", choice)
    return not re.search(r"[A-Za-z]{3,}", re.sub(r"\b(sin|cos|tan|log)\b", "", bare)) and bool(re.search(r"[0-9a-zA-Z]", choice))


def clean_choices(raw):
    choices = []
    for choice in raw:
        choice = tables_to_arrays(choice.strip())
        if "\\(" in choice or "\\[" in choice:
            choices.append(clean_math(choice))
        elif re.fullmatch(r"\\?\$-?[\d,.]+|-?[\d,.]+\s*\\?%", choice):
            choices.append(clean_words(choice))
        elif re.fullmatch(r"-?[\d,.]+", choice) or not is_formula(choice):
            choices.append(choice if re.fullmatch(r"-?[\d,.]+", choice) else clean_words(choice).strip())
        else:
            choices.append("\n".join(r"\(" + clean_formula(part) + r"\)" for part in one_relation_per_line(choice)))
    # Plain numbers look out of place beside formulas, and a hyphen is a poor minus sign.
    numbers = [re.fullmatch(r"-?[\d,.]+", c) for c in choices]
    if any(numbers) and (not all(numbers) or any(c.startswith("-") for c in choices)):
        choices = [r"\(" + clean_formula(c) + r"\)" if n else c for c, n in zip(choices, numbers)]
    return [c.replace(r"\[", r"\(").replace(r"\]", r"\)") for c in choices]


def why_math_is_left_out(q):
    if q["image"] == "t":
        return "needs a figure"
    if q["skill"] not in SUBJECTS["math"]["skills"]:
        return "skill is not on the seven exams"
    if q["source"] == "bank" and q["item_id"] in MISSING_PART:
        return "refers to an equation, table or list that was never saved"
    if q["item_id"] in GARBLED[q["source"]]:
        return "text is garbled or mistyped"
    if q["problem_type"] == "MC":
        choices = [q[c].strip() for c in CHOICES]
        if any(not c or c.count(r"\[") != c.count(r"\]") or c.count(r"\begin") != c.count(r"\end") for c in choices):
            return "answer choices are cut off"
        if len({re.sub(r"\s+", "", c) for c in choices}) < 4:
            return "two answer choices are the same"
    return None


# =============================================================================
# READING AND WRITING: tidy the saved HTML
# =============================================================================

KEEP_TAGS = {"b", "i", "u", "p", "br", "blockquote", "ul", "li", "sub", "sup", "table", "tr", "th", "td"}


class Tidy(HTMLParser):
    """Keeps a short list of tags, drops their attributes, and closes what was left open."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out, self.open = [], []

    def handle_starttag(self, tag, attrs):
        tag = {"strong": "b", "em": "i"}.get(tag, tag)
        if tag in KEEP_TAGS:
            self.out.append(f"<{tag}>")
            if tag != "br":
                self.open.append(tag)

    def handle_endtag(self, tag):
        tag = {"strong": "b", "em": "i"}.get(tag, tag)
        if tag in self.open:
            while True:
                last = self.open.pop()
                self.out.append(f"</{last}>")
                if last == tag:
                    break

    def handle_data(self, data):
        self.out.append(html.escape(re.sub(r"\s+", " ", data), quote=False))


def tidy(markup):
    parser = Tidy()
    parser.feed(markup or "")
    parser.close()
    parser.out += [f"</{tag}>" for tag in reversed(parser.open)]
    text = re.sub(r"<(b|i|u|p|blockquote)>\s*</\1>", "", "".join(parser.out))
    text = re.sub(r"\s*(</?(?:table|tr|th|td|ul|li|p|blockquote)>)\s*", r"\1", text)
    return re.sub(r"^(?:\s|<br>)+|(?:\s|<br>)+$", "", text)


def words_of(markup):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", markup or ""))).strip()


def recover_passage(passage, asks):
    """Where the passage was never filled in, the question field sometimes holds the passage and the question."""
    if words_of(re.sub(r"\(Missing\)|\(Only include if .*?\)", "", passage, flags=re.I | re.S)):
        return passage, asks
    both = re.match(r"(.{120,}?[.!?_:”\"])(?:\s|<br>|</?p>|</?b>)*(Which (?:choice|quotation)\b[^?]*\?)(?:</p>|</b>)*$", asks, re.S)
    return (tidy(both.group(1)), tidy(both.group(2))) if both else ("", asks)


def restore_blank(passage, asks, skill):
    """Put the blank back where a sentence stops short, at the end or just before a table."""
    if "______" in passage + asks or not (skill == "Inferences" or re.search(r"complete the (statement|example|text)", asks)):
        return passage
    text, table = re.match(r"(.*?)((?:<table>.*)?)$", passage, re.S).groups()
    closing = re.search(r"(?:</p>|\s)*$", text)
    body = text[: closing.start()]
    return f"{body} ______{closing.group(0)}{table}" if re.search(r"[a-z,]$", body) else passage


def restore_underline(passage):
    """Some passages kept the underlined part as bold or italic. Fix it when only one part can be meant."""
    if "<u>" in passage:
        return passage
    for tag in ("b", "i"):
        marked = [m for m in re.finditer(rf"<{tag}>(.*?)</{tag}>", passage, re.S) if not re.match(r"\s*Text [12]", m.group(1))]
        if len(marked) == 1 and len(words_of(marked[0].group(1)).split()) >= 4:
            m = marked[0]
            return passage[: m.start()] + "<u>" + m.group(1) + "</u>" + passage[m.end():]
    return passage


def clean_reading(q):
    blank = lambda text: re.sub(r"(?:<u>\s*)?(?:_{2,}|[—–]{3,})(?:\s*</u>)?", "______", text)
    passage, asks = recover_passage(tidy(q["passage"]), tidy(q["problem_text"]))
    passage = blank(re.sub(r"(?:<b>)?\s*\bID:\s*[0-9a-f]{8}\s*(?:</b>)?", "", passage))
    passage, asks = restore_blank(passage, blank(asks), q["skill"]), blank(asks)
    if "underlin" in asks.lower():
        passage = restore_underline(passage)
    choices = [re.sub(r"</?(?:b|u)>", "", tidy(q[c])).strip() for c in CHOICES]
    if all(re.match(rf"\(?{letter}[.)]?\s+\S", c) for letter, c in zip("ABCD", choices)):
        choices = [re.sub(r"^\(?[A-D][.)]?\s+", "", c) for c in choices]
    elif sum(bool(re.match(rf"{letter}[.)]\s*\S", c)) for letter, c in zip("ABCD", choices)) >= 3:
        choices = [re.sub(r"^[A-D][.)]\s*", "", c) for c in choices]
    return {
        "item_id": q["item_id"], "domain": q["domain"], "skill": q["skill"], "problem_type": "MC",
        "difficulty": int(q["difficulty"]), "average_surprisal": round(float(q["average_surprisal"] or 0), 2),
        "passage": passage, "problem_text": asks, **dict(zip(CHOICES, choices)),
    }


def why_reading_is_left_out(raw):
    q = clean_reading(raw)
    asks, passage = words_of(q["problem_text"]), words_of(q["passage"])
    choices = [words_of(q[c]) for c in CHOICES]
    if raw["skill"] not in SUBJECTS["reading_writing"]["skills"]:
        return "skill is not on the seven exams"
    if raw["source"] == "bank" and raw["item_id"] in MISSING_PART:
        return "refers to a sentence or claim that was never saved"
    if raw["item_id"] in GARBLED[raw["source"]]:
        return "text is garbled or mistyped"
    if re.search(r"\b(graph|figure|chart)\b", asks, re.I) or "<img" in raw["passage"] or (re.search(r"\btable\b", asks) and "<table>" not in q["passage"]):
        return "needs a figure"
    if not passage or "(missing)" in passage.lower():
        return "passage is missing"
    if any(not c or "(missing)" in c.lower() for c in choices):
        return "answer choices are cut off"
    if len(set(choices)) < 4:
        return "two answer choices are the same"
    if any(len(c) > 20 and c in asks for c in choices) or re.search(r"\?[”\"’)]*\s+\S", asks):
        return "question text contains part of an answer choice"
    if "underlin" in asks.lower() and "<u>" not in q["passage"]:
        return "underlined part is missing"
    if re.search(r"completes? the (text|sentence|passage)", asks, re.I) and "______" not in q["passage"] + q["problem_text"]:
        return "blank is missing"
    if re.search(r"\bText [12]\b|\bthe (two )?texts\b", asks) and not ("Text 1" in passage and "Text 2" in passage):
        return "one of the two texts is missing"
    return None


# =============================================================================
# WRITE THE FILES
# =============================================================================

def write_json(path, rows):
    path.parent.mkdir(parents=True, exist_ok=True)
    lines = ",\n".join(json.dumps(r, ensure_ascii=False, separators=(",", ":")) for r in rows)
    path.write_text(f"[\n{lines}\n]\n", encoding="utf-8")


def write_exam_labels(path):
    """The dashboard only needs the labels, so the question text stays out of its download."""
    fields = ["test", "module", "number", "domain", "skill", "difficulty"]
    blocks = []
    for subject in SUBJECTS:
        rows = ",\n".join(json.dumps([r[f] for f in fields]) for r in load_exam(subject))
        blocks.append(f'"{subject}": [\n{rows}\n]')
    path.write_text('{\n"fields": ' + json.dumps(fields) + ",\n" + ",\n".join(blocks) + "\n}\n", encoding="utf-8")


def both_copies(subject, bank_csv):
    """Yield each question's bank copy and, where there is one, its exam copy, in the same shape."""
    exam_rows = {r["Question ID"].strip(): r for r in read_csv(EXAMS / SUBJECTS[subject]["exam_csv"])}
    for bank_copy in read_csv(BANK / bank_csv):
        bank_copy["source"] = "bank"
        row, exam_copy = exam_rows.get(bank_copy["item_id"]), None
        if row:
            exam_copy = {**bank_copy, "source": "exam", "problem_text": row["Problem Text"], "passage": row.get("Passage", "")}
            exam_copy.update({f"option_{n}": row[f"Option {n}"] for n in range(1, 5)})
        yield bank_copy, exam_copy


def usable_copy(bank_copy, exam_copy, why_left_out):
    """The copy to use and None, or None and the reason neither can be used."""
    reason = why_left_out(bank_copy)
    if exam_copy and (reason or bank_copy["item_id"] in BETTER_IN_EXAM_FILE) and not why_left_out(exam_copy):
        return exam_copy, None
    return (None, reason) if reason else (bank_copy, None)


def math_question(q):
    choices = clean_choices([q[c] for c in CHOICES]) if q["problem_type"] == "MC" else []
    return {
        "item_id": q["item_id"], "domain": q["domain"], "skill": q["skill"], "problem_type": q["problem_type"],
        "difficulty": int(q["difficulty"]), "problem_text": clean_math(q["problem_text"]), **dict(zip(CHOICES, choices)),
    }


def main():
    left_out = []
    for subject, bank_csv, why_left_out, finish in [
        ("math", "sat_math.csv", why_math_is_left_out, math_question),
        ("reading_writing", "sat_eng.csv", why_reading_is_left_out, clean_reading),
    ]:
        kept, from_exam_file, reasons = [], 0, Counter()
        for bank_copy, exam_copy in both_copies(subject, bank_csv):
            copy, reason = usable_copy(bank_copy, exam_copy, why_left_out)
            if copy:
                kept.append(finish(copy))
                from_exam_file += copy["source"] == "exam"
            else:
                left_out.append((bank_copy["item_id"], subject, reason))
                reasons[reason] += 1
        write_json(OUT / f"{subject}.json", kept)
        print(f"{subject}: kept {len(kept)} ({from_exam_file} using the exam file's text), left out {sum(reasons.values())}")
        for reason, n in reasons.most_common():
            print(f"   {n:4}  {reason}")

    write_exam_labels(OUT / "exam_labels.json")
    with open(BANK / "left_out.csv", "w", encoding="utf-8", newline="") as f:
        writer = csv.writer(f, lineterminator="\n")
        writer.writerow(["item_id", "subject", "reason"])
        writer.writerows(sorted(left_out, key=lambda r: (r[1], r[2], r[0])))


if __name__ == "__main__":
    main()
