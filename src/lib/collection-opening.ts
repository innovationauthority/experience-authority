import type { PublicExperience } from "./catalog";
import type { EditorialPathway } from "./editorial-pathways";

const coverChoices: Record<string, readonly string[]> = {
  "your-first-way-in": [
    "stay-where-the-town-knows-your-host",
    "look-closer-at-a-mountain-of-plants-in-singapore",
    "find-the-plants-behind-everyday-things-in-cornwall",
  ],
  "where-land-meets-water": [
    "walk-where-the-sea-was",
    "let-the-ferry-redraw-istanbul",
    "venice-through-an-oar",
    "cross-valencias-lagoon-at-the-speed-of-a-boat",
  ],
  "another-way-into-a-familiar-city": [
    "hear-the-arena-answer-back",
    "lift-a-pattern-from-the-water",
  ],
  "before-the-first-sip": [
    "begin-with-rice-not-the-bottle",
    "follow-the-agave-into-the-still",
  ],
  "move-at-the-landscapes-pace": [
    "read-the-veld-with-a-san-guide",
    "otways-fly-treetop-walk",
    "read-the-desert-at-ground-level",
  ],
  "cities-from-the-inside": [
    "hear-seoul-change-tempo-on-a-saturday",
    "look-for-the-life-too-small-to-see",
    "read-naples-below-the-street",
  ],
  "stay-out-for-the-real-evening": [
    "stay-for-the-session",
    "london-cafe-oto-open-ears",
    "oslo-bla-frank-znort-sunday",
    "seoul-myeongdong-nanta",
  ],
  "learn-by-doing": [
    "echizen-forge-santoku-knife",
    "nairobi-kazuri-bead-bar",
    "raise-a-room-from-a-circle",
  ],
  "the-pleasure-of-being-a-beginner": [
    "cut-a-line-that-catches-the-light",
    "take-a-watch-movement-apart-in-geneva",
    "fit-a-silver-thread-into-portos-filigree",
    "paint-a-piece-for-everyday-use-in-copenhagen",
  ],
  "make-room-for-a-slower-day": [
    "hanmer-springs-thermal-rock-pools",
    "oslo-toyenbadet-public-pool",
    "spend-an-hour-between-the-hot-rooms",
  ],
  "what-a-place-tastes-like": [
    "taste-singapore-in-another-form",
    "vienna-steirereck-seasonal-menu",
    "see-lunch-built-from-fire-stone-and-leaves",
    "follow-the-agave-into-the-still",
    "make-your-own-shiraz-blend-in-mclaren-vale",
    "follow-the-landscape-through-a-menu-in-tokyo",
  ],
  "a-place-still-being-invented": [
    "linz-ars-deep-space",
    "follow-the-art-beyond-the-room-in-tokyo",
    "find-the-handmade-work-behind-the-screen-in-wellington",
    "humlebaek-louisiana-sculpture-coast",
    "singapore-artscience-future-world-drawing",
    "bilbao-guggenheim-matter-of-time",
  ],
  "timed-by-place": [
    "the-tide-brings-the-horses",
    "when-the-sky-moves-as-one",
    "follow-amsterdams-winter-ice-loop",
    "the-weight-of-the-tower",
    "walk-where-the-sea-was",
  ],
};

/** Keep the authored membership, but give a large collection a smaller, geographically varied way in. */
export function collectionOpening(
  pathway: EditorialPathway,
  items: PublicExperience[],
) {
  const bySlug = new Map(items.map((item) => [item.slug, item]));
  const orderedSlugs = [
    ...new Set([...(coverChoices[pathway.slug] ?? []), ...pathway.guideSlugs]),
  ];
  const guides = orderedSlugs.flatMap((slug) => {
    const item = bySlug.get(slug);
    return item && item.image && pathway.guideSlugs.includes(slug)
      ? [item]
      : [];
  });
  const opening: PublicExperience[] = [];
  const countries = new Set<string>();
  for (const item of guides) {
    if (countries.has(item.countrySlug)) continue;
    countries.add(item.countrySlug);
    opening.push(item);
    if (opening.length === 6) break;
  }
  for (const item of guides) {
    if (opening.length === 6) break;
    if (!opening.includes(item)) opening.push(item);
  }
  return {
    opening,
    remaining: guides.filter((item) => !opening.includes(item)),
    guides,
  };
}
