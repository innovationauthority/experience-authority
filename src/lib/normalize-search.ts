export function normalizeSearch(value: string) {
  const normalized = value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase();
  const aliases: Record<string, string> = {
    nyc: "new york city",
    usa: "united states",
    uk: "united kingdom",
  };
  return Object.hasOwn(aliases, normalized.trim())
    ? aliases[normalized.trim()]
    : normalized;
}

// Peel away common question grammar. Activity, timing and access words
// still have to match, even when they leave the search with no results.
const questionWords = new Set([
  "a",
  "an",
  "the",
  "can",
  "could",
  "where",
  "what",
  "is",
  "are",
  "i",
  "we",
  "in",
  "on",
  "inside",
  "at",
  "of",
  "to",
  "by",
  "try",
  "please",
]);

// Only add terms supported by a specific public programme. Preserve
// qualifiers such as age, free entry, language and accessibility in searches.
export const activityVocabulary: Record<string, string> = {
  "trace-the-glass-wall-around-brnos-onyx-living-room": "architecture modernism modernist Mies van der Rohe villa tugendhat",
  "london-ronnie-scotts-main-club": "live jazz concert listen",
  "mexico-city-zinco-basement-jazz": "live jazz concert listen",
  "tokyo-kakimori-ink": "make mix ink workshop",
  "lift-a-pattern-from-the-water": "learn paper marbling ebru",
  "meet-lisbons-coast-on-a-surfboard": "learn surf surfing lesson Carcavelos",
  "london-f1-arcade-first-simulator-race": "simulator driving racing",
  "london-lee-valley-track-cycling-taster": "cycle track cycling",
  "singapore-bukit-timah-rail-corridor": "walk walking rail corridor",
};

export function searchTerms(search: string) {
  const words =
    normalizeSearch(search)
      .replace(/\btokio\b/g, "tokyo")
      .replace(/\bmake my own\b/g, "make")
      .replace(/\bsee (?:a |an )?(concert|show|performance)\b/g, "$1")
      .replace(/\b(?:listen to|hear) (?:live )?jazz\b/g, "jazz")
      .match(/[\p{L}\p{N}]+/gu) ?? [];
  const meaningful = words.filter((word) => !questionWords.has(word));
  return meaningful.length ? meaningful : words;
}

export const variants: Record<string, string> = {
  swimming: "swim",
  swim: "swimming",
  cycling: "cycle",
  cycle: "cycling",
  walking: "walk",
  walk: "walking",
  surfing: "surf",
  surf: "surfing",
};
