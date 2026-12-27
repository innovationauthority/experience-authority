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
  "do",
  "does",
  "how",
  "see",
  "visit",
  "visiting",
  "want",
  "would",
  "like",
  "find",
  "near",
  "my",
  "own",
  "from",
  "some",
  "there",
  "go",
  "looking",
  "for",
  "should",
  "any",
  "get",
  "you",
  "me",
  "about",
  "experience",
]);

// Only add terms supported by a specific public programme. Preserve
// qualifiers such as age, free entry, language and accessibility in searches.
export const activityVocabulary: Record<string, string> = {
  "trace-the-glass-wall-around-brnos-onyx-living-room":
    "architecture modern modernism modernist Mies van der Rohe villa tugendhat",
  "san-francisco-watch-the-wheels-pulling-san-franciscos-cable-cars":
    "work works mechanism engines cables cable car machinery museum powerhouse",
  "lima-walk-between-the-pots-in-limas-open-storerooms":
    "pottery ceramic ceramics ancient precolumbian storage clay Larco",
  "antwerp-watch-loose-letters-become-a-printed-page":
    "printing press printer demonstration movable type letters print Plantin Moretus",
  "singapore-artscience-future-world-drawing":
    "interactive digital art teamlab museum drawing aquarium immersive",
  "brno-read-the-arches-in-the-water-tanks":
    "underground architecture reservoirs brick water tanks",
  "shape-hot-glass-with-an-artist-in-adelaide":
    "glassblowing glass blowing blow learn workshop",
  "find-a-garden-inside-seouls-old-waterworks":
    "old waterworks water plant park garden",
  "give-londons-lunch-hour-to-live-chamber-music":
    "concert lunchtime lunch piano music live hear chamber",
  "sydney-watch-the-swell-from-inside-wylies-baths":
    "swim ocean pool baths sea",
  "mexico-city-grown-on-water":
    "mexico city canal canals boat water xochimilco breakfast floating gardens",
  "let-the-fado-room-fall-quiet": "listen hear fado music live",
  "dip-a-farton-into-alborayas-horchata": "drink horchata",
  "a-bowl-of-attention": "drink tea ceremony matcha",
  "fukuoka-follow-a-silk-thread-on-a-hakata-loom":
    "silk loom weave weaving demonstration",
  "quebec-city-cross-the-st-lawrence-to-levis":
    "quebec city ferry river crossing",
  "draw-a-small-shape-in-flame": "glass making lampwork Venice",
  "lift-a-pattern-from-the-water": "make learn paper marbling ebru workshop",
  "london-ronnie-scotts-main-club": "live jazz concert listen",
  "mexico-city-zinco-basement-jazz": "live jazz concert listen",
  "tokyo-kakimori-ink": "make mix ink workshop",

  "meet-lisbons-coast-on-a-surfboard": "learn surf surfing lesson Carcavelos",
  "london-f1-arcade-first-simulator-race": "simulator driving racing",
  "london-lee-valley-track-cycling-taster": "cycle track cycling",
  "singapore-bukit-timah-rail-corridor": "walk walking rail corridor",
};

export function searchTerms(search: string) {
  const words =
    normalizeSearch(search)
      .replace(
        /\b(?:how (?:do|does)|can (?:i|we)|i want to|i would like to)\b/g,
        " ",
      )
      .replace(/\b(?:get on the water|go on the water)\b/g, "boat")
      .replace(/\b(?:is being made|being made)\b/g, "making")
      .replace(/\b(?:with|in) (?:a |an )?view of\b/g, "view")
      .replace(/\bmarbled paper\b/g, "paper marbling")
      .replace(/\b(?:go for a|take a) (walk|swim|ride)\b/g, "$1")
      .replace(/\btokio\b/g, "tokyo")
      .replace(/\bmake my own\b/g, "make")
      .replace(/\bsee (?:a |an )?(concert|show|performance)\b/g, "$1")
      .replace(/\b(?:listen to|hear) (?:live )?jazz\b/g, "jazz")
      .match(/[\p{L}\p{N}]+/gu) ?? [];
  const meaningful = words.filter((word) => !questionWords.has(word));
  return meaningful.length ? meaningful : words;
}

// Equivalence is deliberately narrow. Watching and making, admission and
// availability, and accessibility requirements must stay distinct.
const families = [
  ["swim", "swimming"],
  ["cycle", "cycling"],
  ["walk", "walking"],
  ["surf", "surfing"],
  ["printing", "print", "printed"],
  ["pottery", "ceramics", "ceramic"],
  ["garden", "gardens"],
  ["boat", "boats", "boating"],
  ["ride", "riding"],
  ["photography", "photograph", "photographs"],
  ["marbling", "ebru"],
  ["sail", "sailing"],
  ["weave", "weaving"],
  ["braid", "braiding"],
  ["drawing", "draw"],
  ["make", "making"],
  ["taste", "tasting"],
  ["train", "trains"],
  ["bake", "baking"],
  ["cook", "cooking"],
  ["hike", "hiking"],
  ["climb", "climbing"],
  ["paddle", "paddling"],
  ["music", "musical"],
  ["paint", "painting"],
  ["birdwatching", "birding"],
  ["cars", "car"],
  ["trams", "tram"],
  ["glassblowing", "glassblower"],
  ["colour", "color"],
  ["theatre", "theater"],
  ["harbour", "harbor"],
  ["centre", "center"],
  ["tours", "tour"],
  ["architecture", "architectural"],
];
const related = new Map(
  families.flatMap((group) => group.map((w) => [w, group] as const)),
);
export function termMatches(index: Set<string>, word: string) {
  const forms = related.get(word) ?? [word];
  return forms.some(
    (form) =>
      index.has(form) ||
      index.has(form + "s") ||
      (form.length > 4 &&
        form.endsWith("s") &&
        !form.endsWith("ss") &&
        index.has(form.slice(0, -1))),
  );
}
export function tokens(value: string) {
  return new Set(value.match(/[\p{L}\p{N}]+/gu) ?? []);
}
export function searchDuration(input: string) {
  const d = input.match(/\b(1|one|an|2|two)\s*(?:hours?|hrs?|h)\b/i);
  return {
    time: d ? (/^(2|two)$/i.test(d[1]) ? "two-hours" : "hour") : undefined,
    text: d ? input.replace(d[0], " ").trim() : input,
  };
}
export const sensitiveRequest =
  /\b(?:wheelchair|step[- ]free|accessible|vegan|gluten|allergy|children|child|kids|free|tonight|tomorrow|today|open now|without booking)\b/i;
