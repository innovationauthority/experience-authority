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
  "eat-currywurst-beneath-berlins-elevated-railway":
    "street food sausage imbiss curry wurst",
  "fukuoka-eat-ramen-at-an-akasaka-yatai": "street food stall",
  "make-a-brussels-pause-out-of-a-portion-of-frites": "street food fries chips",

  "falkirk-go-up-a-canal-without-climbing-a-staircase-of-locks":
    "rotating boat lift canals",
  "waterford-watch-the-first-cut-change-a-waterford-crystal-blank":
    "crystal factory glass cutting",
  "genoa-ride-sideways-before-the-lift-goes-up":
    "horizontal lift elevator ascensore",
  "hannover-walk-the-symmetry-of-hanovers-great-garden":
    "Hannover Hanover Baroque garden Herrenhausen",
  "zaandam-see-a-wooden-shoe-copied-from-a-turning-model":
    "clog making clogs wooden shoes",
  "wuppertal-follow-the-wupper-from-a-train-hanging-over-the-river":
    "suspension railway suspended train schwebebahn",
  "ottawa-follow-the-making-of-a-collectors-coin": "mint tour coins",
  "hakone-see-the-steam-vents-from-above-the-hakone-valley":
    "volcanic steam ropeway",
  "manchester-hear-a-manchester-band-at-close-range-on-swan-street":
    "live music concert venue gigs",
  "hague-find-where-the-real-sand-ends-in-a-painted-seaside-town":
    "panorama painting Scheveningen",
  "alexandria-look-across-the-terraces-of-alexandrias-reading-room":
    "library Bibliotheca reading room",
  "christchurch-read-christchurch-from-a-heritage-tram-window":
    "tram ride tramway",
  "casablanca-trace-the-join-between-wood-and-plaster":
    "mosque architecture woodwork",
  "sevres-follow-porcelain-through-two-working-ateliers-at-sevres":
    "porcelain workshops ateliers",
  "sinsheim-compare-two-rival-supersonic-cabins":
    "Concorde supersonic aircraft",
  "dortmund-face-dortmunds-standing-terrace-in-an-empty-stadium":
    "football stadium soccer",
  "tin-shui-wai-take-a-seat-in-a-bird-hide-on-hong-kongs-wetland-edge":
    "birdwatching bird hide",
  "sheffield-follow-a-sheffield-blade-from-one-little-workshop-to-the-next":
    "steel workshops knives cutlery",
  "houston-find-the-scars-of-re-entry-on-an-apollo-cabin":
    "Apollo 17 capsule spacecraft",
  "new-lanark-count-spindles-on-a-cotton-frame-above-the-clyde":
    "cotton mill industrial heritage",
  "phoenix-wait-for-a-landing-in-a-phoenix-butterfly-pavilion":
    "butterflies butterfly garden",
  "durban-find-where-one-banyan-ends": "banyan tree botanical garden",
  "taste-the-difference-a-barrel-battery-makes-in-spilamberto":
    "traditional balsamic vinegar aceto balsamico",
  "learn-the-start-of-a-cape-breton-fiddle-phrase-in-judique":
    "fiddle music interactive exhibit",
  "try-blowing-glass-at-limmareds-working-glasshouse":
    "glassblowing blow glass",
  "put-a-painted-motif-on-a-ceramic-piece-in-deruta":
    "ceramic painting pottery",
  "watch-one-wooden-ring-become-a-line-of-toy-animals-in-seiffen":
    "wooden toys woodturning",
  "catch-a-first-inland-wave-outside-bristol": "surf lesson surfing",
  "move-between-thermal-pools-beneath-bad-wildbads-historic-halls":
    "thermal baths",
  "make-an-evening-walk-between-kinosakis-public-baths": "onsen public baths",
  "kotohira-knead-sanuki-udon": "udon making noodles",
  "muharraq-pearling-path-houses": "pearl trade pearling history",
  "karuizawa-tombo-no-yu-forest-bath": "hot springs onsen",
  "papenburg-meyer-shipbuilding-view": "shipyard shipbuilding",
  "tilcajete-paint-wooden-nahual": "wood painting carving",
  "shimamoto-yamazaki-monozukuri": "whisky distillery whiskey tasting",
  "otake-simose-movable-galleries": "moving architecture museum galleries",
  "wales-bounce-below": "underground trampolines slate mine",
  "fabriano-paper-sheet": "papermaking handmade paper",
  "compare-buildings-on-foot-at-the-vitra-campus":
    "architecture tour buildings design walk",
  "bathe-among-hundertwassers-curves-in-styria":
    "Hundertwasser spa thermal baths",
  "change-landscapes-without-leaving-albert-kahns-garden": "Japanese garden",
  "taste-what-changes-inside-a-spoonful": "gelato tasting ice cream",
  "paddle-below-waterlands-low-bridges": "canoeing canoe paddle",
  "give-baden-three-hours-of-warm-water": "thermal baths",
  "read-the-veld-with-a-san-guide": "San culture tracking walk",
  "stay-where-the-town-knows-your-host": "homestay community",
  "pick-the-leaf-before-the-cup": "tea picking plantation",
  "coil-the-lowcountry-one-stitch-at-a-time": "basket weaving sweetgrass",
  "raise-a-room-from-a-circle": "yurt building installation",
  "let-the-drum-recover-its-history": "tambu music drum history",
  "when-the-sap-starts-to-run": "maple syrup sugar shack",
  "when-the-sky-moves-as-one": "starling murmuration birds",
  "the-pour-before-the-glass": "cider pouring sidra",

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
  "find-a-victorian-painters-world-behind-a-london-door":
    "art museum painter studio Leighton House",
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

// Distinguish visitors asking to watch or eat from people booking a class.
// A city-only query is deliberately unaffected.
export function servesIntent(slug: string, query: string) {
  if (slug === "stretch-the-dough-before-tasting-naples")
    return (
      !/\b(eat|order|pizzeria|restaurant|dinner|lunch)\b/.test(query) ||
      /\b(make|learn|class|workshop|cook)\b/.test(query)
    );
  if (slug === "draw-a-small-shape-in-flame")
    return (
      !/\b(see|watch|demonstration|observe)\b/.test(query) ||
      /\b(learn|class|workshop|myself)\b/.test(query)
    );
  if (
    slug ===
    "copenhagen-take-the-four-storey-slide-through-copenhagens-architecture-centre"
  )
    return !/\b(danish design|design museum|furniture)\b/.test(query);
  return true;
}
// Curated, fully indoor activities. No claim about the journey to the venue.
const indoors = new Set([
  "tokyo-origami-kaikan-mini",
  "tokyo-hear-an-afternoon-jazz-set-in-shinjuku",
  "tokyo-kakimori-ink",
  "follow-the-art-beyond-the-room-in-tokyo",
  "lift-a-sheet-of-paper-from-water-in-tokyo",
  "make-an-evening-of-live-jazz-in-aoyama",
  "paint-the-inside-of-a-tokyo-wind-chime",
  "a-bowl-of-attention",
  "kyoto-kanshundo-wagashi",
  "kyoto-take-a-kyoto-reading-break-in-a-former-school",
  "read-lisbons-ceremonial-coaches-from-the-wheels-up",
  "visit-the-lisbon-rooms-where-fernando-pessoa-wrote-as-several-people",
  "london-lee-valley-track-cycling-taster",
  "london-f1-arcade-first-simulator-race",
  "london-ronnie-scotts-main-club",
  "give-londons-lunch-hour-to-live-chamber-music",
  "london-cafe-oto-open-ears",
  "trace-the-glass-wall-around-brnos-onyx-living-room",
  "brno-read-the-arches-in-the-water-tanks",
  "brno-find-the-sky-inside-the-dome",
  "san-francisco-watch-the-wheels-pulling-san-franciscos-cable-cars",
  "lift-a-pattern-from-the-water",
]);
for (const slug of indoors)
  activityVocabulary[slug] = (
    (activityVocabulary[slug] || "") + " indoor"
  ).trim();

export function searchTerms(search: string) {
  const words =
    normalizeSearch(search)
      .replace(
        /\b(?:in the rain|rainy day|on a rainy day|indoors)\b/g,
        "indoor",
      )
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
      .replace(/\bnyc\b/g, "new york city")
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
  ["museum", "museums"],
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
  const d = input.match(
    /\b(?:(under|less than|up to|within)\s+)?(?:(1|one|an|2|two)\s*(?:hours?|hrs?|h)|(30|45|60|90|120)\s*(?:mins?|minutes?))\b/i,
  );
  return {
    time: d
      ? d[3] ||
        (/^(2|two)$/i.test(d[2])
          ? d[1] || /\bin\s*$/i.test(input.slice(0, d.index))
            ? "120"
            : "two-hours"
          : "hour")
      : undefined,
    strict: /^(under|less than)$/i.test(d?.[1] ?? ""),
    text: d ? input.replace(d[0], " ").trim() : input,
  };
}
export const sensitiveRequest =
  /\b(?:wheelchair|step[- ]free|accessible|vegan|gluten|allergy|children|child|kids|free|tonight|tomorrow|today|open now|without booking)\b/i;

// Both search surfaces offer a destination correction, never an automatic redirect.
export function citySpellingMatch(word: string, name: string): boolean {
  if (
    !/^[\p{L}]{2,32}(?: [\p{L}]{2,32}){0,3}$/u.test(word) ||
    word.length < 4 ||
    sensitiveRequest.test(word)
  )
    return false;
  const candidate = normalizeSearch(name);
  const parts = word.split(" ");
  const target = candidate.split(" ");
  if (parts.length !== target.length) return false;
  if (parts.length > 1) {
    const changed = parts.flatMap((part, i) => (part === target[i] ? [] : [i]));
    return (
      changed.length === 1 &&
      citySpellingMatch(parts[changed[0]], target[changed[0]])
    );
  }
  if (candidate === word || Math.abs(candidate.length - word.length) > 1)
    return false;
  let i = 0;
  while (candidate[i] === word[i]) i++;
  return (
    candidate.slice(i + 1) === word.slice(i) ||
    candidate.slice(i) === word.slice(i + 1) ||
    candidate.slice(i + 1) === word.slice(i + 1) ||
    (candidate[i] === word[i + 1] &&
      candidate[i + 1] === word[i] &&
      candidate.slice(i + 2) === word.slice(i + 2))
  );
}
