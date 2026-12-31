import {
  browseInterests,
  matchesInterest,
  type PublicExperience,
} from "./catalog";
import type { EditorialPathway } from "./editorial-pathways";
import { guideMediaFor } from "./media";
import { recentGuideReleases } from "./releases";
import { collectionOpening } from "./collection-opening";

import { homeCovers, datedCovers } from "./home-covers";

export const heroGuideRotations = homeCovers.map(
  ({ slug, related }) => [slug, ...related.map((item) => item.slug)] as const,
);
export const heroLeadPositions: Record<string, string> = Object.fromEntries(
  homeCovers.map(({ slug, position }) => [slug, position]),
);

const compassOpeningGuideSlugs = [
  "follow-the-art-beyond-the-room-in-tokyo",
  "let-light-change-the-room-in-miami",
  "compare-buildings-on-foot-at-the-vitra-campus",
  "follow-the-landscape-through-a-menu-in-tokyo",
  "play-a-familiar-game-with-a-giant-controller-in-uji",
  "make-an-evening-of-live-jazz-in-aoyama",

  "meet-the-island-through-the-uga",
  "stay-until-the-desert-loses-its-colour",
  "follow-the-colour-back-to-the-wool",
  "let-the-room-introduce-mindelo",
  "stay-where-the-town-knows-your-host",
  "build-hudut-from-the-coconut-outward",
  "meet-the-largest-fish-on-its-terms",
  "raise-a-room-from-a-circle",
  "coil-the-lowcountry-one-stitch-at-a-time",
  "walk-where-terere-is-everyday-language",
  "pick-the-leaf-before-the-cup",
  "let-the-drum-recover-its-history",
  "hear-the-wooden-racket-crack",
  "enter-sevdah-through-the-room-that-remembers-it",
  "move-the-stone-that-holds-the-water",
  "let-the-clay-keep-the-fingerprints",
  "hear-the-drum-after-sunset",
  "taste-what-time-does-to-port",
  "ask-the-market-where-london-came-from",
  "read-monument-valley-beyond-the-scenic-drive",
  "a-bowl-of-attention",
  "venice-through-an-oar",
  "follow-the-agave-into-the-still",
  "the-fish-behind-the-islands",
  "kimchi-before-the-jar",
  "follow-balis-water-before-the-rice",
  "marble-steam-istanbul",
  "a-morning-at-the-hawker-table",
  "read-the-desert-at-ground-level",
  "stay-for-the-session",
  "play-the-wall-in-biarritz",
  "before-the-chocolate-bar",
  "a-city-in-the-water",
  "leave-room-for-devotion",
  "paint-the-pattern-you-noticed",
] as const;

// Use the same UTC date as Today and the publication gate. No client-side
// rotation or visitor storage can replace a story while someone reads it.
const firstCover = Date.UTC(2026, 11, 17);
export function homeHeroRotationIndex(date: Date | string = new Date()) {
  const ms = typeof date === "string" ? Date.parse(date) : date.getTime();
  const day = Math.floor((ms - firstCover) / 86400000);
  const length = heroGuideRotations.length;
  return Number.isFinite(day) ? ((day % length) + length) % length : 0;
}

/** Resolve only complete hand-composed editions so an expired guide cannot leave a gap. */
export function resolveHomeHeroEditions(items: PublicExperience[]) {
  const bySlug = new Map(items.map((item) => [item.slug, item]));
  return heroGuideRotations.flatMap((edition) => {
    const guides = edition
      .flatMap((slug) => bySlug.get(slug) ?? [])
      .filter(coverEligible);
    return guides.length === 3 ? [guides] : [];
  });
}

function coverEligible(item: PublicExperience) {
  return (
    item.image && guideMediaFor(item.id)?.rightsBasis === "documented_license"
  );
}

/** Keep a scheduled cover even if one of its companion guides expires.
 * Only reviewed photographs may lead while a curated cover is available. */
export function selectHomeHero(
  items: PublicExperience[],
  date: Date | string = new Date(),
) {
  const bySlug = new Map(
    items.filter(coverEligible).map((item) => [item.slug, item]),
  );
  const offset = homeHeroRotationIndex(date);
  const editions = [
    ...heroGuideRotations.slice(offset),
    ...heroGuideRotations.slice(0, offset),
  ];
  // Protect the next week’s scheduled leads when today's is already in Today.
  const scheduled = editions.find(([slug]) => bySlug.has(slug));
  const leadEdition =
    scheduled !== editions[0]
      ? (editions.slice(8).find(([slug]) => bySlug.has(slug)) ?? scheduled)
      : scheduled;
  const selected: PublicExperience[] = [];
  const interest = (item: PublicExperience) =>
    browseInterests.find((group) => matchesInterest(item, group))?.slug ??
    item.field;
  const consider = (item: PublicExperience | undefined) => {
    if (
      item &&
      selected.length < 3 &&
      !selected.some(
        (other) =>
          other.image === item.image ||
          other.field === item.field ||
          interest(other) === interest(item) ||
          other.countrySlug === item.countrySlug,
      )
    )
      selected.push(item);
  };
  const day =
    typeof date === "string"
      ? date.slice(0, 10)
      : date.toISOString().slice(0, 10);
  const special = datedCovers.find((cover) => cover.date === day);
  if (special) consider(bySlug.get(special.slug));
  if (leadEdition)
    for (const slug of leadEdition.slice(selected.length))
      consider(bySlug.get(slug));
  for (const row of editions) {
    if (selected.length === 3) break;
    for (const slug of row.slice(1)) consider(bySlug.get(slug));
  }
  for (const item of bySlug.values()) {
    if (selected.length === 3) break;
    consider(item);
  }
  return selected;
}

/**
 * Give the unfiltered Compass a deliberate opening sequence instead of the
 * implementation order of the guide files. The opening alternates familiar
 * points of reference with less expected discoveries and strong documentary
 * frames. Filtered results keep this order while still including every guide.
 */
export function orderExperienceDirectory(
  items: PublicExperience[],
  today = new Date().toISOString().slice(0, 10),
) {
  const bySlug = new Map(items.map((item) => [item.slug, item]));
  const seen = new Set<string>();
  const opening = compassOpeningGuideSlugs.flatMap((slug) => {
    const item = bySlug.get(slug);
    if (!item || seen.has(item.slug)) return [];
    seen.add(item.slug);
    return [item];
  });

  // A stable daily opening rewards returning without reordering a visitor's
  // results mid-search. Only the reviewed photographic opening rotates.
  const day = Math.floor(Date.parse(`${today}T00:00:00Z`) / 86400000);
  const offset =
    opening.length && Number.isFinite(day)
      ? (((day * 7) % opening.length) + opening.length) % opening.length
      : 0;
  const rotated = [...opening.slice(offset), ...opening.slice(0, offset)];
  return [...rotated, ...items.filter((item) => !seen.has(item.slug))];
}
/** A photograph gets one place on the homepage, even when a guide belongs to several pathways. */
export function curateHome(
  items: PublicExperience[],
  pathways: readonly EditorialPathway[],
  hero: PublicExperience[] = selectHomeHero(items),
  today = new Date().toISOString().slice(0, 10),
  reservedImages: string[] = [],
) {
  const usedImages = new Set<string>(reservedImages);
  const claim = (item: PublicExperience) => {
    const key = item.image || item.id;
    if (usedImages.has(key)) return false;
    usedImages.add(key);
    return true;
  };
  // Keep the curated cover pool separate from other editorial features.
  resolveHomeHeroEditions(items).flat().forEach(claim);
  hero.forEach(claim);
  const familiar = [
    "a-morning-at-the-hawker-table",
    "step-into-the-dance",
    "a-city-in-the-water",
  ].flatMap((slug) => items.find((item) => item.slug === slug) || []);
  const startingPool = [
    ...familiar,
    ...items.filter((item) => !familiar.includes(item)),
  ].filter((item) => !usedImages.has(item.image || item.id));
  const startingPoints: PublicExperience[] = [];
  const startingCountries = new Set<string>();
  for (const item of startingPool) {
    if (startingCountries.has(item.countrySlug)) continue;
    startingPoints.push(item);
    startingCountries.add(item.countrySlug);
    if (startingPoints.length === 3) break;
  }
  // Small or filtered editions can still offer up to three distinct guides.
  for (const item of startingPool) {
    if (startingPoints.length === 3) break;
    if (!startingPoints.includes(item)) startingPoints.push(item);
  }
  // Starting points currently render as text-only destination prompts. Do not
  // reserve their photographs from sections that actually display an image.
  const recent = recentGuideReleases(items, today).filter(
    (item) =>
      ![
        "tampere-kauppahalli-warm-mustamakkara",
        "tampere-vapriikki-play-finnish-games",
      ].includes(item.slug) && !usedImages.has(item.image || item.id),
  );
  const newGuides: PublicExperience[] = [];
  const countries = new Set<string>();
  for (const item of recent) {
    if (
      countries.has(item.countrySlug) ||
      newGuides.some((guide) => guide.field === item.field)
    )
      continue;
    newGuides.push(item);
    countries.add(item.countrySlug);
    if (newGuides.length === 6) break;
  }
  for (const item of recent) {
    if (newGuides.length === 6) break;
    if (!newGuides.includes(item)) newGuides.push(item);
  }
  newGuides.forEach(claim);
  const offset =
    Math.floor(Date.parse(`${today}T00:00:00Z`) / 86400000) %
    Math.max(pathways.length, 1);
  // Turn over the whole trio each morning, retaining the editor’s cover order
  // within each collection and the page-wide photograph exclusions.
  const start = (offset * 3) % Math.max(pathways.length, 1);
  const orderedPathways = [
    ...pathways.slice(start),
    ...pathways.slice(0, start),
  ];
  let pathwayCount = 0;
  const homePathways = orderedPathways
    .flatMap((pathway) => {
      if (pathwayCount === 3) return [];
      const item = collectionOpening(pathway, items).guides.find(
        (entry) =>
          pathway.guideSlugs.includes(entry.slug) &&
          !usedImages.has(entry.image || entry.id),
      );
      if (!item) return [];
      pathwayCount += 1;
      claim(item);
      return [{ pathway, item }];
    })
    .slice(0, 3);
  return { hero, startingPoints, newGuides, homePathways, usedImages };
}
