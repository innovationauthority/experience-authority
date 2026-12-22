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
export function homeInterestPicks(
  pool: PublicExperience[],
  interest: (typeof browseInterests)[number],
) {
  const featured: PublicExperience[] = [];
  const countries = new Set<string>();
  const rest: PublicExperience[] = [];
  for (const item of pool) {
    if (
      browseInterests.find((option) => matchesInterest(item, option))?.slug !==
      interest.slug
    )
      continue;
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
  const order = [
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

export function selectHomeDay(
  chapters: ReturnType<typeof resolveCityChapters>,
  date: string,
) {
  const available = dayEdits.flatMap((edit) => {
    if (!canFeatureDay(edit.slug, date)) return [];
    const chapter = chapters.find((entry) => entry.slug === edit.slug);
    const photoItem = chapter?.stops.find(
      (stop) => stop.slug === edit.photoSlug,
    )?.item;
    return chapter && chapter.stops.length === 3 && photoItem?.image
      ? [{ ...edit, chapter, photoItem }]
      : [];
  });
  return available.length
    ? available[
        ((dayNumber(date) % available.length) + available.length) %
          available.length
      ]
    : undefined;
}
