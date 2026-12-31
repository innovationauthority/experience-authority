import { releaseLead } from "./release-lead";
import {
  browseInterests,
  matchesInterest,
  type PublicExperience,
} from "./catalog";
import { withinPublicationWeek } from "./discovery-choices";
import { publishedReleases } from "./releases";
import { cardRow } from "./card-wire";
import { toCardExperience } from "./catalog-projections";
const spotlightOrder = [
  ...releaseLead.slugs,
  "watch-rio-build-the-parade-before-carnaval",
  "let-the-delta-decide-the-route",
  "begin-haida-gwaii-with-haida-voices",
  "meet-the-wine-below-the-cellar-floor",
  "roast-the-cup-on-kilimanjaros-slopes",
  "stand-where-the-sound-system-does-the-talking",
  "let-the-lateen-sail-read-lamus-water",
  "climb-without-making-the-mountain-yours",
  "read-nubia-before-the-sail-opens",
];
function orderRelease<
  T extends Parameters<typeof matchesInterest>[0] & { slug: string },
>(guides: T[]) {
  const rank = new Map(spotlightOrder.map((slug, index) => [slug, index]));
  const ordered = [...guides].sort(
    (a, b) =>
      (rank.get(a.slug) ?? Number.MAX_SAFE_INTEGER) -
      (rank.get(b.slug) ?? Number.MAX_SAFE_INTEGER),
  );
  const first: T[] = [];
  const interests = new Set<string>();
  for (const guide of ordered) {
    const interest = browseInterests.find((entry) =>
      matchesInterest(guide, entry),
    )?.slug;
    if (!interest || interests.has(interest)) continue;
    first.push(guide);
    interests.add(interest);
    if (first.length === 3) break;
  }
  return [...first, ...ordered.filter((guide) => !first.includes(guide))];
}

// Keep the first edition and all personal week suggestions available at first paint.
export function releaseRows(
  experiences: PublicExperience[],
  today: string,
  older = false,
) {
  const releases = publishedReleases(experiences, today);
  const subset = releases.filter(
    (r, i) => (i > 0 && !withinPublicationWeek(r.date, today)) === older,
  );
  const rows = subset.flatMap((r) =>
    orderRelease(r.guides).map(
      (g) => [cardRow(toCardExperience(g)), r.date] as const,
    ),
  );
  return { rows, latest: releases[0], count: releases.length };
}
