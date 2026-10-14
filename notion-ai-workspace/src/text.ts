const STOPWORDS = new Set(
  'a an and are as at be by for from has have how i in is it its me my of on or our should so tell that the their them then there these they this to was we what when where which who whom why will with you your'.split(
    ' ',
  ),
);

/** Plural-normalised tokens so "embeddings" and "embedding" match. */
export function tokens(text: string): string[] {
  return String(text)
    .toLowerCase()
    .split(/[^a-z0-9]+/g)
    .filter(Boolean)
    .map((t) => (t.length > 4 && t.endsWith('s') ? t.slice(0, -1) : t));
}

export function keywordTokens(text: string): Set<string> {
  return new Set(tokens(text).filter((t) => !STOPWORDS.has(t)));
}

/** True when query and document share at least one meaningful term. */
export function hasSubstance(query: string, document: string): boolean {
  const documentTokens = new Set(tokens(document));
  for (const t of keywordTokens(query)) if (documentTokens.has(t)) return true;
  return false;
}