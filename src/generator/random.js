const LETTERS = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; // leaves out 0, 1, I, L and O, which are easy to misread

export const newTestId = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(6)), (byte) => LETTERS[byte % LETTERS.length]).join('');

/** Repeatable random numbers between 0 and 1: the same text always gives the same sequence. */
export function randomFrom(text) {
  let state = 2166136261; // FNV-1a hash of the text
  for (const letter of text) state = Math.imul(state ^ letter.charCodeAt(0), 16777619);
  return () => {
    state = (state + 0x6d2b79f5) | 0; // mulberry32
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
