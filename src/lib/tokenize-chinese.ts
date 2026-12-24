const WORDS = /\p{Script=Han}+|(?:(?!\p{Script=Han})[\p{L}\p{N}_])+/gu;
const HAN = /^\p{Script=Han}/u;

/**
 * Splits text for the docs search. Chinese has no spaces, so a run of characters becomes its overlapping
 * pairs (開發者 → 開發, 發者); the same split on the page and on the query makes any phrase findable.
 * Everything else, such as the English terms in the Chinese docs, stays a whole lower-case word.
 */
export function tokenizeChinese(text: string): string[] {
  const tokens = new Set<string>();
  for (const word of text.toLowerCase().match(WORDS) ?? []) {
    const characters = HAN.test(word) ? [...word] : [word];
    if (characters.length === 1) tokens.add(word);
    for (let i = 1; i < characters.length; i += 1) tokens.add(characters[i - 1] + characters[i]);
  }
  return [...tokens];
}
