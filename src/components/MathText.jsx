import katex from 'katex';
import 'katex/dist/katex.min.css';

// optimizer/prepare_questions.py writes math text with only these marks: \( \) around a formula inside
// a sentence, \[ \] around a formula on its own line, <i>, <b>, <u>, and line breaks.
const MARKS = /\\\[(?<display>.+?)\\\]|\\\((?<inline>.+?)\\\)|<(?<tag>[ibu])>(?<words>.*?)<\/\k<tag>>|\n/gs;

const draw = (tex, displayMode) => ({ __html: katex.renderToString(tex, { displayMode, throwOnError: false }) });

function MathText({ text }) {
  const nodes = [];
  let end = 0;
  for (const match of text.matchAll(MARKS)) {
    const { display, inline, tag: Tag, words } = match.groups;
    const key = match.index;
    nodes.push(text.slice(end, match.index));
    if (display) nodes.push(<div key={key} className="math-display" dangerouslySetInnerHTML={draw(display, true)} />);
    else if (inline) nodes.push(<span key={key} className="math-inline" dangerouslySetInnerHTML={draw(inline, false)} />);
    else if (Tag) nodes.push(<Tag key={key}>{words}</Tag>);
    else nodes.push(<br key={key} />);
    end = match.index + match[0].length;
  }
  return [...nodes, text.slice(end)];
}

export default MathText;
