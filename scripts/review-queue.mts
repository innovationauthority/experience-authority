import { catalogueGuides } from "../src/lib/public-guides";
import { canPublishGuide } from "../src/lib/publication";
import { resolveCityChapters } from "../src/lib/city-chapters";
import { publishedDiscoveries } from "../src/lib/daily-discovery";
import { getJournalArticles } from "../src/lib/journal";
import { heroGuideRotations } from "../src/lib/home-curation";
import { homeEditSlugs, homeInterestCoverSlugs } from "../src/lib/home-edit";

// This read-only report never changes eligibility or requests a renewal.
const iso = (date: Date) => date.toISOString().slice(0, 10);
const today = iso(new Date());
const through =
  process.argv[2] ?? iso(new Date(Date.parse(today) + 7 * 86400000));
if (
  !/^\d{4}-\d{2}-\d{2}$/.test(through) ||
  !Number.isFinite(Date.parse(through)) ||
  iso(new Date(through)) !== through ||
  through < today
) {
  throw new Error(
    "Supply an inclusive end date from today onwards (YYYY-MM-DD).",
  );
}
const current = catalogueGuides.filter((g) => canPublishGuide(g, today));
const chapters = resolveCityChapters(current, today);
const articles = getJournalArticles(current);
const covers = new Set<string>([
  ...heroGuideRotations.flat(),
  ...homeEditSlugs,
  ...homeInterestCoverSlugs,
]);
const dates = publishedDiscoveries.filter(
  (d) => d.date >= today && d.date <= through,
);
const bySlug = new Map(catalogueGuides.map((g) => [g.slug, g]));
const gaps = dates.filter((d) => {
  const guide = bySlug.get(d.slug);
  return !guide || !canPublishGuide(guide, d.date);
});
const due = current
  .flatMap((guide) => {
    const review = guide.guideReview;
    if (!review || review.reviewBy > through) return [];
    const slug = guide.slug;
    const uses = [
      ...(covers.has(slug) ? ["home"] : []),
      ...dates.filter((d) => d.slug === slug).map((d) => "today/" + d.date),
      ...articles
        .filter(
          (a) =>
            a.guideSlugs.includes(slug) || a.sourceGuideSlugs.includes(slug),
        )
        .map((a) => "journal/" + a.slug),
      ...chapters
        .filter((c) => c.stops.some((s) => s.slug === slug))
        .map((c) => "day/" + c.slug),
    ];
    const hosts = new Set(
      review.sources.map((s) => new URL(s.url).hostname.replace(/^www\./, "")),
    );
    return [
      {
        slug,
        due: review.reviewBy,
        uses,
        access: review.accessUrl,
        sourceHosts: hosts.size,
      },
    ];
  })
  .sort(
    (a, b) =>
      a.due.localeCompare(b.due) ||
      b.uses.length - a.uses.length ||
      a.sourceHosts - b.sourceHosts ||
      a.slug.localeCompare(b.slug),
  );

// Work backwards from the deadlines so a large edition does not come
// up for review all at once. These are suggestions, never new review dates.
const dayMs = 86400000;
const targetPerDay = 32;
const bufferDays = 3;
const datesByIndex: number[] = [];
const start = Date.parse(today);
for (let i = due.length - 1; i >= 0; --i) {
  const later = datesByIndex[i + targetPerDay];
  datesByIndex[i] = Math.min(
    Date.parse(due[i].due) - bufferDays * dayMs,
    later === undefined ? Infinity : later - dayMs,
  );
}
const queue = due.map((row, i) => ({
  ...row,
  reviewOn: iso(new Date(Math.max(start, datesByIndex[i]))),
  needsCatchUp: datesByIndex[i] < start,
}));
const after = iso(new Date(Date.parse(through) + 86400000));
const retained = current.filter((g) => canPublishGuide(g, after));
const keptDays = new Set(
  resolveCityChapters(retained, after).map((c) => c.slug),
);
const keptStories = new Set(getJournalArticles(retained).map((a) => a.slug));
console.log(
  JSON.stringify(
    {
      asOf: today,
      through,
      current: {
        guides: current.length,
        days: chapters.length,
        stories: articles.length,
      },
      due: due.length,
      projectedLossWithoutChecks: {
        guides: current.length - retained.length,
        days: chapters.filter((c) => !keptDays.has(c.slug)).map((c) => c.slug),
        stories: articles
          .filter((a) => !keptStories.has(a.slug))
          .map((a) => a.slug),
      },
      scheduledWithoutEligibleGuide: gaps.map(({ date, slug }) => ({
        date,
        slug,
      })),
      lastScheduledDate: publishedDiscoveries
        .map((d) => d.date)
        .sort()
        .at(-1),
      reviewPlan: {
        targetPerDay,
        bufferDays,
        catchUp: queue.filter((row) => row.needsCatchUp).length,
      },
      queue,
    },
    null,
    2,
  ),
);
