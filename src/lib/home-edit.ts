import {
  browseInterests,
  matchesInterest,
  type PublicExperience,
} from "./catalog";
import type { resolveCityChapters } from "./city-chapters";

/** Photographs chosen for clear subjects at card size. This is an
 * editorial cover pool, not a ranking or a claim that the guides are new. */
export const homeEditSlugs = [
  "follow-the-landscape-through-a-menu-in-tokyo",
  "shape-hot-glass-with-an-artist-in-adelaide",
  "read-chicagos-buildings-from-a-kayak",
  "read-stone-light-and-water-in-vals",
  "watch-a-sports-car-take-shape-in-malvern",
  "istanbul-nardis-jazz",
  "quito-toak-chocolate-art",
  "aarhus-godsbanen-open-ceramics-workshop",
  "singapore-altitudex-first-flight",
] as const;

/** Additional reviewed covers keep the first category rows as considered as
 * the opening edit. Publication gates and normal interest matching still apply. */
export const homeInterestCoverSlugs = [
  "a-bowl-of-attention",
  "echizen-forge-santoku-knife",
  "linz-ars-deep-space",
  "sharjah-rain-room-slow-walk",
  "stay-for-the-session",
  "read-the-veld-with-a-san-guide",
  "copenhagen-tivoli-garden-play",
  "matsuyama-dogo-onsen-honkan",
  "sainte-suzanne-follow-reunion-vanilla",
  "find-the-handmade-work-behind-the-screen-in-wellington",
  "quebec-strom-riverside-baths",
  "humlebaek-louisiana-sculpture-coast",
  "hear-seoul-change-tempo-on-a-saturday",
  "queenstown-luge-gravity-track",
  "compare-buildings-on-foot-at-the-vitra-campus",
  "wales-bounce-below",
  "seoul-seongsu-vinyl-listening",
  "fit-a-silver-thread-into-portos-filigree",
  "follow-the-agave-into-the-still",
  "kobarid-walk-into-the-limestone-room-at-kozjak",
  "kopavogur-sky-lagoon",
  "london-cafe-oto-open-ears",
  "give-a-venetian-mask-a-face-of-your-own",
  "read-hong-kong-island-from-a-ding-ding",
  "new-york-artechouse-twilight-zone",
  "kyoto-biovortex-athletics-forest",
  "naoshima-chichu-daylight",
  "follow-a-car-through-the-factory-in-munich",
  "try-the-ideas-behind-a-particle-accelerator-at-cern",
  "let-a-garden-guide-change-what-you-notice",
  "penang-habitat-langur-way",
  "find-the-plants-behind-everyday-things-in-cornwall",
  "step-from-smoke-sauna-into-the-lake",
  "take-a-sauna-break-inside-a-milan-tram",
  "listen-for-the-conversation-inside-flamenco",
  "give-a-green-mill-jazz-set-your-attention",
  "melbourne-urbnsurf-beginner",
] as const;

/** These short lists should read exactly as labelled. Explore retains the
 * broader cross-interest matches (e.g. a tea tasting with a hands-on part). */
// Reviewed at thumbnail size, one row per primary interest. Interleave
// subjects for the editorial row so consecutive days vary in character.
const additions = [
  [
    "lima-walk-between-the-pots-in-limas-open-storerooms",
    "amsterdam-hear-the-story-of-tuschinski-before-the-screen-lights-up",
    "gaziantep-follow-a-roman-floor-uphill-from-the-euphrates",
    "istanbul-find-two-different-ways-of-turning-medusa-into-a-column-base",
    "paris-follow-monets-horizon-around-two-oval-rooms",
    "oslo-compare-two-polar-ships-on-the-same-oslo-waterfront",
    "alexandria-look-across-the-terraces-of-alexandrias-reading-room",
    "marrakech-find-a-students-view-of-the-courtyard",
    "buenos-aires-browse-a-buenos-aires-bookshop-from-the-theatre-boxes",
    "palermo-listen-for-an-echo-inside-palermos-opera-house",
    "las-vegas-read-las-vegas-through-the-signs-that-survived-it",
    "bogota-follow-a-gold-object-from-wax-model-to-offering",
    "jakarta-follow-a-contemporary-exhibition-at-jakartas-macan",
    "cairo-find-the-two-children-behind-ramesses-ii",
    "kuala-lumpur-compare-mosque-domes-at-eye-level",
  ],
  [
    "san-francisco-watch-the-wheels-pulling-san-franciscos-cable-cars",
    "milwaukee-watch-milwaukees-museum-fold-its-wings",
    "bengaluru-work-out-how-a-zipper-moves-in-bengalurus-engine-hall",
    "abu-dhabi-follow-the-shifting-patches-of-daylight-under-the-louvre-abu-dhabi-dome",
    "doha-frame-dohas-skyline-twice-at-the-museum-of-islamic-art",
    "washington-dc-look-into-the-library-of-congress-from-the-visitors-gallery",
    "brussels-ride-the-escalator-between-two-atoms",
    "bordeaux-catch-a-bordeaux-street-lifting-into-the-air",
    "gateshead-walk-the-curve-of-gatesheads-tilting-footbridge",
    "houston-find-the-scars-of-re-entry-on-an-apollo-cabin",
    "melbourne-collect-moving-images-with-acmis-lens",
    "paris-watch-a-pendulum-mark-the-turn-of-the-earth",
    "cairo-read-the-nile-on-a-marble-column",
  ],
  [
    "new-orleans-try-chicory-coffee-alongside-a-hot-beignet",
    "lisbon-taste-a-belem-tart-while-its-pastry-still-flakes",
    "montreal-catch-a-warm-bagel-on-montreals-saint-viateur",
    "rio-de-janeiro-take-coffee-between-the-mirrors-of-old-rio",
    "salvador-compare-two-black-eyed-pea-preparations",
    "san-francisco-watch-a-san-francisco-sourdough-loaf-take-shape",
    "new-york-city-share-a-coal-oven-pie-on-spring-street-in-manhattan",
    "cape-town-taste-a-cape-wine-twice-with-one-bite-of-chocolate",
  ],
  [
    "antwerp-watch-loose-letters-become-a-printed-page",
    "kyoto-weave-a-small-strip-of-nishijin-cloth",
    "lyon-watch-a-pattern-rise-thread-by-thread-in-croix-rousse",
    "sevres-follow-porcelain-through-two-working-ateliers-at-sevres",
    "carson-see-a-printing-press-at-work-in-carson",
    "jaipur-watch-a-jaipur-printer-register-the-next-block",
    "stockholm-watch-hot-glass-take-shape-at-skansen",
  ],
  [
    "budapest-listen-for-the-rack-on-budapests-climb-into-the-buda-hills",
    "hamburg-walk-under-the-elbe-between-the-old-lift-shafts",
    "los-angeles-ride-a-city-block-up-bunker-hill",
    "wuppertal-follow-the-wupper-from-a-train-hanging-over-the-river",
    "christchurch-read-christchurch-from-a-heritage-tram-window",
    "lima-walk-through-a-tunnel-of-water-after-dark",
    "paris-follow-the-corridor-to-the-paris-clay-at-roland-garros",
    "basel-cross-the-rhine-by-current-alone",
    "sarajevo-ride-above-sarajevo-to-the-edge-of-the-trebevic-woods",
  ],
  [
    "fukuoka-climb-a-hillside-built-into-a-fukuoka-office-block",
    "prizren-climb-from-shadervan-square-to-the-walls-above-prizren",
    "kanazawa-look-for-the-ropes-holding-kanazawas-pines-above-the-snow",
    "krakow-walk-the-spiral-of-krakows-hand-built-mound",
    "palermo-walk-around-the-tree-that-grew-its-own-columns",
    "penang-watch-the-hillside-close-around-the-train-on-penang-hill",
    "cape-town-let-the-rotating-floor-reveal-cape-town-below",
    "brussels-walk-a-beech-avenue-at-the-edge-of-brussels",
    "london-watch-birds-on-a-working-london-water-supply",
    "madeira-see-how-a-steep-madeira-garden-draws-a-pattern",
    "belfast-walk-from-a-glass-palm-house-to-a-sunken-forest",
    "oslo-find-the-plants-of-a-viking-household",
    "phoenix-wait-for-a-landing-in-a-phoenix-butterfly-pavilion",
    "taichung-read-a-tidal-flat-from-the-gaomei-boardwalk",
    "san-francisco-descend-towards-the-serpentine-cliffs-above-marshalls-beach",
    "bogota-book-a-morning-walk-above-bogotas-chapinero",
    "dubai-look-for-feeding-waders-from-dubais-flamingo-hide",
    "miami-cycle-from-the-canal-to-the-shark-valley-tower",
    "adelaide-look-for-the-lines-ice-left-above-hallett-cove",
    "san-francisco-step-from-a-tropical-pool-into-cool-mountain-air",
    "cape-coast-cross-a-gap-in-the-canopy-at-kakum",
    "barcelona-walk-among-tall-cacti-above-barcelonas-port",
    "abu-dhabi-watch-the-tide-between-the-roots-at-jubail",
  ],
  [
    "yogyakarta-follow-the-ramayana-through-dance-at-prambanan",
    "oslo-go-behind-the-public-foyer-of-oslos-opera-house",
    "auckland-hear-a-hall-change-colour-with-one-organ-stop",
    "wellington-hear-a-wellington-orchestra-from-a-seat-beside-the-stage",
    "manchester-hear-a-manchester-band-at-close-range-on-swan-street",
    "los-angeles-listen-beneath-the-splayed-organ-pipes-of-disney-hall",
    "madrid-hear-a-madrid-stage-switch-between-speech-and-song",
    "glasgow-follow-glasgows-neon-sign-onto-the-barrowland-dance-floor",
    "yokohama-meet-lucy-the-pipe-organ-on-yokohamas-waterfront",
    "seattle-hear-a-jazz-set-from-a-table-in-belltown",
    "kyoto-listen-for-the-koto-before-the-stage-changes-in-gion",
    "mexico-city-watch-couples-hold-a-pause-in-a-mexico-city-danzon",
    "mumbai-hear-live-music-behind-a-restored-mumbai-proscenium",
    "muscat-look-for-the-moving-parts-of-muscats-opera-house",
  ],
  [
    "zurich-climb-through-the-steel-frame-of-zurichs-vertical-garden",
    "shanghai-let-a-rockery-interrupt-the-city-in-shanghais-yu-garden",
    "stockholm-pause-by-the-japanese-pond-at-stockholms-bergius-garden",
    "warsaw-follow-the-water-around-warsaws-island-palace",
    "berlin-swim-in-neukollns-vaulted-municipal-baths",
    "bordeaux-wait-for-bordeauxs-square-to-disappear-into-mist",
    "tokyo-wait-for-a-stone-arch-to-turn-into-a-circle",
    "glasgow-stand-beneath-the-tree-ferns-in-glasgows-kibble-palace",
    "zurich-trade-a-zurich-swimming-deck-for-a-winter-sauna",
    "wellington-follow-the-cool-gullies-of-wellington-botanic-garden",
    "sydney-watch-the-swell-from-inside-wylies-baths",
    "taipei-leave-the-last-hour-in-beitou-for-tea",
    "doha-follow-the-shade-through-dohas-oxygen-park",
  ],
];
// Individually reviewed at card size. No new row or repeat image.
const localEdit = [
  "central-walk-the-open-galleries-of-pmq",
  "hokkaido-match-a-market-fish-to-a-rice-bowl",
  "bristol-stand-where-the-waterline-should-be",
  "otways-descend-through-tree-ferns-to-beauchamp-falls",
  "san-martin-tilcajete-read-a-woven-belt-from-its-edges",
  "anzola-dellemilia-compare-two-lamborghini-rooflines-in-santagata",
  "nyungwe-cross-the-forest-canopy-from-uwinka",
  "san-martin-tilcajete-find-a-matte-line-on-black-clay",
  "shanghai-follow-the-huangpu-around-a-miniature-shanghai",
  "bali-compare-a-carved-mask-with-a-shadow-puppet-in-mas",
  "west-curacao-watch-a-wave-break-upwards-at-boka-pistol",
  "lahti-follow-a-broadcast-back-into-a-radio-cabinet",
];
const editorialQueue = Array.from(
  { length: Math.max(...additions.map((r) => r.length)) },
  (_, i) => additions.flatMap((row) => (row[i] ? [row[i]] : [])),
).flat();
const reviewedPhotos = new Map<string, number>(
  [
    [
      "mexico-city-grown-on-water",
      "bangkok-jay-fai-crab-omelette-wok",
      "sainte-suzanne-follow-reunion-vanilla",
      "a-bowl-of-attention",
      "let-nang-loeng-choose-a-bangkok-lunch",
      "taste-the-age-of-a-parmigiano-wheel",
      "montevideo-mercado-del-puerto-parrilla",
      "give-a-viennese-coffeehouse-an-unhurried-hour",
      "fukuoka-eat-ramen-at-an-akasaka-yatai",
      "taste-the-distance-from-pod-to-bar",
      "let-a-tokyo-dinner-take-shape-on-the-griddle",
      "find-hanois-coffee-beneath-the-egg-cream",
      "read-the-cellar-before-tasting-jerez",
      "compare-brussels-and-liege-one-waffle-at-a-time",
      "taste-montreals-smoked-meat-at-the-deli-table",
      "eat-currywurst-beneath-berlins-elevated-railway",
      "learn-what-liquor-means-at-a-london-pie-shop",
    ],
    [
      "sharjah-rain-room-slow-walk",
      "sacred-valley-read-the-rings-at-moray",
      "singapore-artscience-future-world-drawing",
      "step-inside-the-subways-new-york-used-to-ride",
      "tallinn-lennusadam-lembit-submarine",
      "follow-a-museum-guide-beyond-cape-towns-silo-atrium",
      "follow-books-and-sunlight-up-pragues-klementinum",
      "rotterdam-depot-boijmans-art-storage",
      "find-a-church-inside-an-amsterdam-house",
      "find-barcelonas-daylight-inside-a-concert-hall",
      "montevideo-teatro-solis-guided-tour",
      "hear-the-instruments-inside-pariss-music-museum",
      "montreal-aura-notre-dame-light-and-organ",
      "fez-follow-the-wood-around-nejjarine",
      "bath-roman-baths-follow-the-spring",
      "decode-old-paris-through-its-shop-signs",
      "brno-find-the-sky-inside-kravi-hora",
    ],
    [
      "trace-the-glass-wall-around-brnos-onyx-living-room",
      "rio-museu-do-amanha-futures",
      "linz-ars-deep-space",
      "find-the-handmade-work-behind-the-screen-in-wellington",
      "compare-buildings-on-foot-at-the-vitra-campus",
      "follow-a-car-through-the-factory-in-munich",
      "try-the-ideas-behind-a-particle-accelerator-at-cern",
      "watch-a-sports-car-take-shape-in-malvern",
      "jaipur-read-time-in-a-sundials-shadow",
      "read-a-century-of-car-design-in-turin",
      "brno-read-the-arches-in-the-water-tanks",
      "sharjah-follow-the-sky-from-astrolabe-to-dome",
      "george-town-watch-a-house-use-its-open-sky",
    ],
    [
      "kigali-coil-sisal-at-the-nyamirambo-womens-centre",
      "turn-loose-glass-beads-into-a-ponikla-ornament",
      "cut-the-first-piece-of-a-pattern",
      "follow-kente-one-strip-at-a-time",
      "echizen-forge-santoku-knife",
      "fit-a-silver-thread-into-portos-filigree",
      "give-a-venetian-mask-a-face-of-your-own",
      "shape-hot-glass-with-an-artist-in-adelaide",
      "aarhus-godsbanen-open-ceramics-workshop",
      "make-a-brussels-chocolate-with-your-own-balance-of-flavours",
      "colour-before-cloth",
      "oaxaca-follow-naturally-dyed-thread-to-a-loom",
      "corning-shape-glass-at-the-museum",
      "let-a-brush-meet-do-paper",
      "cut-a-line-that-catches-the-light",
    ],
    [
      "copenhagen-tivoli-garden-play",
      "let-the-ferry-redraw-istanbul",
      "walk-from-bondi-to-tamarama-with-time-to-look",
      "let-a-hundred-second-ride-redraw-zurich",
      "matsuyama-botchan-train-to-dogo",
      "queenstown-luge-gravity-track",
      "wales-bounce-below",
      "read-hong-kong-island-from-a-ding-ding",
      "melbourne-urbnsurf-beginner",
      "singapore-altitudex-first-flight",
      "london-lee-valley-track-cycling-taster",
      "ride-san-francisco-at-the-grip-operators-pace",
      "rise-above-wellington-in-a-working-cable-car",
      "walk-dubrovnik-between-rooftops-and-sea",
      "climb-into-santa-teresa-on-rios-yellow-bonde",
      "read-melbourne-from-a-city-circle-tram",
      "make-the-river-part-of-your-rotterdam-route",
    ],
    [
      "port-willunga-trace-the-jetty-to-the-sea",
      "read-the-landscape-one-grain-at-a-time",
      "read-the-veld-with-a-san-guide",
      "kobarid-walk-into-the-limestone-room-at-kozjak",
      "let-a-garden-guide-change-what-you-notice",
      "penang-habitat-langur-way",
      "find-the-plants-behind-everyday-things-in-cornwall",
      "new-plymouth-look-through-te-rewa-rewa",
      "ubud-follow-the-campuhan-ridge-between-the-valleys",
      "sharjah-read-the-waterline-from-a-wasit-hide",
    ],
    [
      "helsinki-allas-harbour-pool",
      "swim-beside-the-atlantic-at-sea-point-pavilion",
      "follow-water-through-murin-ans-borrowed-landscape",
      "give-copenhagen-an-hour-beneath-the-winter-garden-dome",
      "pause-to-read-beneath-mexico-citys-suspended-shelves",
      "follow-singapores-orchids-at-a-slower-pace",
      "quebec-strom-riverside-baths",
      "kopavogur-sky-lagoon",
      "step-from-smoke-sauna-into-the-lake",
      "take-a-sauna-break-inside-a-milan-tram",
      "read-stone-light-and-water-in-vals",
      "find-a-garden-inside-seouls-old-waterworks",
      "swim-in-heated-salt-water-above-dunedins-st-clair-beach",
      "spend-the-night-in-a-temple-town",
      "pause-beneath-rios-towering-library-shelves",
      "melbourne-sense-of-self",
    ],
    [
      "give-a-green-mill-jazz-set-your-attention",
      "hear-paris-through-the-glass-of-sainte-chapelle",
      "london-cafe-oto-open-ears",
      "hear-buenos-aires-from-a-seat-in-the-colon",
      "stay-for-the-session",
      "hear-seoul-change-tempo-on-a-saturday",
      "seoul-seongsu-vinyl-listening",
      "listen-for-the-conversation-inside-flamenco",
      "istanbul-nardis-jazz",
      "follow-the-hands-conducting-buenos-aires",
      "join-viennas-opera-audience-from-a-standing-place",
      "oslo-bla-frank-znort-sunday",
      "let-a-live-show-fill-wiltons-music-hall",
      "watch-a-stage-made-of-water",
    ],
  ]
    .concat(additions, [localEdit])
    .flatMap((row, idx) =>
      row.map((slug, i) => [slug, i + (idx >= 8 ? 32 : 0)] as const),
    ),
);

// Start with the same reviewed queue every day. Advance at least two
// photographs and skip unavailable choices without changing category.
export function homeInterestPicks(
  pool: PublicExperience[],
  interest: (typeof browseInterests)[number],
  date?: string,
) {
  const featured: PublicExperience[] = [];
  const countries = new Set<string>();
  const rest: PublicExperience[] = [];
  const matches = pool.filter(
    (item) =>
      browseInterests.find((option) => matchesInterest(item, option))?.slug ===
      interest.slug,
  );
  const reviewed = matches
    .filter((item) => reviewedPhotos.has(item.slug))
    .sort((a, b) => reviewedPhotos.get(a.slug)! - reviewedPhotos.get(b.slug)!);
  const day = date ? dayNumber(date) - dayNumber("2026-12-27") : 0;
  // Alternate disjoint queues, then take the next three within each queue.
  // Removing a reserved photo must not reshuffle the other queue.
  const queue = reviewed.filter(
    (item) => (reviewedPhotos.get(item.slug)! - day) % 2 === 0,
  );
  const step = Math.floor(day / 2) * 4;
  const offset = queue.length
    ? ((step % queue.length) + queue.length) % queue.length
    : 0;
  const order = date
    ? [
        ...queue.slice(offset),
        ...queue.slice(0, offset),
        ...matches.filter((item) => !reviewedPhotos.has(item.slug)),
        ...reviewed.filter((item) => !queue.includes(item)),
      ]
    : matches;
  for (const item of order) {
    if (featured.length < 3 && !countries.has(item.countrySlug)) {
      featured.push(item);
      countries.add(item.countrySlug);
    } else rest.push(item);
    if (featured.length === 3 && rest.length >= 6) break;
  }
  return [...featured, ...rest].slice(0, 9);
}

function dayNumber(date: string) {
  const day = Math.floor(Date.parse(`${date}T00:00:00Z`) / 86400000);
  return Number.isFinite(day) ? day : 0;
}

/** Stable while reading, different on another day. Exclusions are applied
 * before selection so a guide cannot reappear through a different image. */
export function selectHomeEdit(
  items: PublicExperience[],
  date: string,
  excludedSlugs: Iterable<string> = [],
  excludedImages: Iterable<string> = [],
) {
  const slugs = new Set(excludedSlugs);
  const images = new Set(excludedImages);
  const bySlug = new Map(items.map((item) => [item.slug, item]));
  const offset = (((dayNumber(date) % 3) + 3) % 3) * 3;
  const day = dayNumber(date) - dayNumber("2026-12-27");
  const start = (day * 5) % editorialQueue.length;
  const fresh =
    day < 0
      ? []
      : [
          ...editorialQueue.slice(start),
          ...editorialQueue.slice(0, start),
        ].slice(0, 5);
  const order = [
    ...(day >= 1 && day % 2 === 1
      ? [localEdit[Math.floor(day / 2) % localEdit.length]]
      : []),
    ...fresh,
    ...homeEditSlugs.slice(offset),
    ...homeEditSlugs.slice(0, offset),
  ];
  const pool = order.flatMap((slug) => {
    const item = bySlug.get(slug);
    return item?.image && !slugs.has(slug) && !images.has(item.image)
      ? [item]
      : [];
  });
  const result: PublicExperience[] = [];
  // Each visible row mixes countries and activities. Never pad with unreviewed photographs.
  while (pool.length) {
    const row: PublicExperience[] = [];
    for (const item of pool) {
      if (
        row.some(
          (other) =>
            other.countrySlug === item.countrySlug ||
            other.field === item.field,
        )
      )
        continue;
      if (result.some((other) => other.image === item.image)) continue;
      row.push(item);
      if (row.length === 3) break;
    }
    if (!row.length) break;
    result.push(...row);
    for (const item of row) pool.splice(pool.indexOf(item), 1);
  }
  return result;
}

// The visible interest can span several archive fields. Give each a turn,
// and avoid pairing a workshop with a tasting of the very same ingredient.
export function selectFrontPicks(
  lead: PublicExperience | undefined,
  companions: PublicExperience[],
  edit: PublicExperience[],
  reservedPlaces: ReadonlySet<string>,
) {
  const category = (item: PublicExperience) =>
    browseInterests.find((group) => matchesInterest(item, group))?.slug ??
    item.field;
  const occupied = lead ? [lead, ...companions] : companions;
  const picks = [...companions];
  const countries = new Set(occupied.map((item) => item.countrySlug));
  const images = new Set(occupied.map((item) => item.image));
  const categories = new Set(occupied.map(category));
  const chocolate = (item: PublicExperience) => item.slug.includes("chocolate");
  // Start the second row from the top, so entries sharing a category
  // with the lead still get a chance after the first row is complete.
  for (const limit of [3, 6]) {
    if (limit === 6) categories.clear();
    for (const item of edit) {
      if (picks.length === limit) break;
      if (
        !item.image ||
        images.has(item.image) ||
        countries.has(item.countrySlug) ||
        reservedPlaces.has(item.countrySlug + "/" + item.regionSlug) ||
        (chocolate(item) && picks.some(chocolate))
      )
        continue;
      const interest = category(item);
      if (categories.has(interest)) continue;
      picks.push(item);
      countries.add(item.countrySlug);
      images.add(item.image);
      categories.add(interest);
    }
    if (picks.length < limit) break;
  }
  return picks;
}

const dayEdits = [
  {
    slug: "paris-shop-signs-to-bouillon",
    photoSlug: "read-a-paris-bouillon-through-an-ordinary-meal",
    title: "Paris, from street signs to supper.",
    labels: [
      "Carnavalet’s shop signs",
      "The Bourse de Commerce",
      "A bouillon dinner",
    ],
    weekdays: "34560",
  },
  {
    slug: "montreal-deli-to-old-port",
    photoSlug: "montreal-aura-notre-dame-light-and-organ",
    title: "Montréal, from a deli to the organ loft.",
    labels: ["Smoked meat", "A floating spa", "AURA at Notre-Dame"],
    weekdays: "23456",
  },
  {
    slug: "berlin-currywurst-design-and-scent",
    photoSlug: "compose-a-berlin-scent-by-smelling-before-naming",
    title: "Berlin in three senses.",
    labels: ["Currywurst", "Everyday design", "A personal fragrance"],
    weekdays: "456",
  },
  {
    slug: "buenos-aires-palermo-garden-and-malba",
    photoSlug: "follow-shade-through-buenos-aires",
    title: "A day in Palermo, Buenos Aires.",
    labels: ["The botanical garden", "A neighbourhood lunch", "Art at MALBA"],
    weekdays: "34560",
  },
  {
    slug: "rio-de-janeiro-centro-to-santa-teresa",
    photoSlug: "pause-beneath-rios-towering-library-shelves",
    title: "Rio, from the waterfront to the hills.",
    labels: ["Museum of Tomorrow", "The Real Gabinete", "Santa Teresa by tram"],
    weekdays: "2345",
  },
  {
    slug: "vancouver-harbour-in-three-movements",
    photoSlug: "cross-vancouver-by-seabus-and-watch-the-city-change",
    title: "Vancouver across the harbour.",
    labels: [
      "Bloedel Conservatory",
      "A flight on film",
      "SeaBus to the North Shore",
    ],
    weekdays: "0123456",
  },
  {
    slug: "melbourne-market-to-collingwood",
    photoSlug: "melbourne-sense-of-self",
    title: "Melbourne, from market to steam.",
    labels: [
      "Queen Victoria Market",
      "City Circle tram",
      "A Collingwood bathhouse",
    ],
    weekdays: "456",
  },
  {
    slug: "brno",
    photoSlug: "brno-read-the-arches-in-the-water-tanks",
    title: "A day under and above Brno.",
    labels: ["Villa Tugendhat", "Brick reservoirs", "The planetarium"],
    weekdays: "234560",
  },
  {
    slug: "linz",
    photoSlug: "linz-ars-deep-space",
    title: "Linz, from a hilltop to deep space.",
    labels: ["The Pöstlingbergbahn", "Ars Electronica", "Lentos by the Danube"],
    weekdays: "234560",
  },
  {
    slug: "sharjah",
    photoSlug: "sharjah-rain-room-slow-walk",
    title: "Sharjah, between rain and the wetlands.",
    labels: ["A celestial instrument", "Rain Room", "Wasit Wetland Centre"],
    weekdays: "02346",
  },
  {
    slug: "dubrovnik",
    photoSlug: "walk-dubrovnik-between-rooftops-and-sea",
    title: "Dubrovnik inside the walls.",
    labels: ["The city walls", "Rupe granary", "The Maritime Museum"],
    weekdays: "14560",
  },
  {
    slug: "george-town",
    photoSlug: "george-town-watch-a-house-use-its-open-sky",
    title: "George Town, from courtyard to market.",
    labels: ["A merchant’s mansion", "Penang cendol", "Hin market"],
    weekdays: "60",
  },
  {
    slug: "adelaide",
    photoSlug: "shape-hot-glass-with-an-artist-in-adelaide",
    title: "Made in Adelaide.",
    labels: ["Glass at JamFactory", "Market pasta", "The botany museum"],
    weekdays: "245",
  },
  {
    slug: "tampere",
    photoSlug: "tampere-kauppahalli-warm-mustamakkara",
    title: "Tampere, from games to hot stones.",
    labels: ["Finnish games", "Lunch at the market", "Sauna in Pispala"],
    weekdays: "23456",
  },
  {
    slug: "zagreb",
    photoSlug: "zagreb-tesla-demonstration-lab",
    title: "A day in Zagreb, from love to lightning.",
    labels: ["Broken Relationships", "Baked štrukli", "Tesla’s experiments"],
    weekdays: "2345",
  },
  {
    slug: "rotterdam",
    photoSlug: "rotterdam-depot-boijmans-art-storage",
    title: "Rotterdam across the river.",
    labels: ["Art in storage", "A water taxi", "Fenix on the waterfront"],
    weekdays: "234560",
  },
  {
    slug: "quebec-city",
    photoSlug: "quebec-strom-riverside-baths",
    title: "A day in Québec, both sides of the river.",
    labels: ["Lower Town museum", "The ferry to Lévis", "Warm riverside baths"],
  },
  {
    slug: "fukuoka",
    photoSlug: "fukuoka-eat-ramen-at-an-akasaka-yatai",
    title: "A day in Fukuoka, from silk to a bowl of ramen.",
    labels: ["A Hakata loom", "A rooftop slide", "Ramen at a yatai"],
  },
  {
    slug: "miami",
    photoSlug: "let-light-change-the-room-in-miami",
    title: "A day in Miami, from stone to light.",
    labels: [
      "Vizcaya’s stone ship",
      "Lunch on Calle Ocho",
      "Light in Allapattah",
    ],
  },
  {
    slug: "bologna",
    photoSlug: "read-a-bologna-lecture-room-carved-in-wood",
    title: "A day in Bologna, from carved wood to strings.",
    labels: [
      "The anatomical theatre",
      "Lunch at Erbe",
      "A violin maker’s tools",
    ],
  },
  {
    slug: "bath",
    photoSlug: "meet-baths-warm-water-under-open-sky",
    title: "A day in Bath, from stars to steam.",
    labels: ["The Herschels’ garden", "The Roman spring", "A rooftop soak"],
  },
  {
    slug: "antwerp",
    photoSlug: "look-at-the-shape-before-the-label-in-antwerp",
    title: "A day in Antwerp, beyond the shopfronts.",
    labels: ["Passenger stories", "Fashion at MoMu", "The city’s brewery"],
  },
  {
    slug: "matsuyama",
    photoSlug: "matsuyama-dogo-onsen-honkan",
    title: "A day in Matsuyama, from castle gates to hot water.",
    labels: ["Matsuyama Castle", "The Botchan train", "Dōgo Onsen"],
  },
  {
    slug: "tallinn",
    photoSlug: "tallinn-lennusadam-lembit-submarine",
    title: "A day in Tallinn, from marzipan to sauna.",
    labels: [
      "Marzipan in Rotermann",
      "The seaplane hangar",
      "A neighbourhood sauna",
    ],
  },
] as const;

/** Skip dates when a checked closure makes the published sequence unusable. */
function canFeatureDay(slug: string, date: string) {
  const weekday = new Date(date + "T12:00:00Z").getUTCDay();
  if (
    ["12-25", "01-01"].includes(date.slice(5)) &&
    !["miami", "vancouver-harbour-in-three-movements"].includes(slug)
  )
    return false;
  if (slug === "quebec-city" && date >= "2027-01-25" && date <= "2027-01-29")
    return false;
  if (slug === "bath") {
    return (
      weekday !== 1 &&
      !["2026-12-17", "2026-12-25", "2026-12-26"].includes(date) &&
      !(date >= "2027-01-04" && date <= "2027-01-29")
    );
  }
  if (slug === "fukuoka") {
    return (
      [4, 5, 6].includes(weekday) &&
      !["2026-12-28", "2026-12-29", "2026-12-30", "2026-12-31"].includes(
        date,
      ) &&
      !(date.slice(5) >= "07-01" && date.slice(5) <= "09-30")
    );
  }
  if (slug === "matsuyama") {
    return (
      [0, 6].includes(weekday) &&
      !(date >= "2026-12-30" && date <= "2027-01-03")
    );
  }
  if (slug === "bologna") {
    return (
      weekday > 1 &&
      !["12-24", "12-25", "12-31", "01-01"].includes(date.slice(5))
    );
  }
  if (slug === "antwerp") {
    return (
      weekday !== 1 && !["12-25", "01-01", "01-02"].includes(date.slice(5))
    );
  }
  return true;
}

// Sunday first. Keep each slot on its checked weekday, even when another route closes.
const featuredOrder: readonly string[] = [
  "quebec-city",
  "vancouver-harbour-in-three-movements",
  "rio-de-janeiro-centro-to-santa-teresa",
  "paris-shop-signs-to-bouillon",
  "berlin-currywurst-design-and-scent",
  "miami",
  "george-town",
  "sharjah",
  "tallinn",
  "zagreb",
  "brno",
  "fukuoka",
  "buenos-aires-palermo-garden-and-malba",
  "tampere",
  "matsuyama",
  "dubrovnik",
  "bologna",
  "rotterdam",
  "melbourne-market-to-collingwood",
  "adelaide",
  "antwerp",
];
export function rotatingCities(
  chapters: ReturnType<typeof resolveCityChapters>,
  date: string,
) {
  const offset =
    (((dayNumber(date) + 4 * (dayNumber(date) - dayNumber("2026-12-27"))) %
      dayEdits.length) +
      dayEdits.length) %
    dayEdits.length;
  const order = [...dayEdits.slice(offset), ...dayEdits.slice(0, offset)];
  return order.flatMap((edit) => {
    const chapter = chapters.find((c) => c.slug === edit.slug);
    const photo = chapter?.stops.find(
      (stop) => stop.slug === edit.photoSlug,
    )?.item;
    return chapter && photo ? [{ chapter, photo }] : [];
  });
}
export function hasDayPlan(slug: string) {
  return dayEdits.some((edit) => edit.slug === slug);
}
export function selectHomeDay(
  chapters: ReturnType<typeof resolveCityChapters>,
  date: string,
) {
  // Keep the schedule independent of closures. Move to a spare only on the affected day.
  const day = dayNumber(date);
  const bySlug = new Map(chapters.map((c) => [c.slug, c]));
  const first = dayNumber("2026-12-27");
  const plan = featuredOrder;
  const pos = (((day - first) % plan.length) + plan.length) % plan.length;
  const order = [
    plan[pos],
    ...dayEdits.filter((e) => !plan.includes(e.slug)).map((e) => e.slug),
    ...plan.slice(pos + 10),
    ...plan,
  ];
  for (const slug of order) {
    const edit = dayEdits.find((e) => e.slug === slug);
    if (
      !edit ||
      !canFeatureDay(slug, date) ||
      ("weekdays" in edit &&
        !edit.weekdays.includes(
          String(new Date(date + "T12:00:00Z").getUTCDay()),
        ))
    )
      continue;
    const chapter = bySlug.get(slug);
    const photoItem = chapter?.stops.find(
      (stop) => stop.slug === edit.photoSlug,
    )?.item;
    if (chapter && chapter.stops.length === 3 && photoItem?.image)
      return { ...edit, chapter, photoItem };
  }
}
