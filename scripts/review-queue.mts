import { readFileSync } from "node:fs";
import { bufferDays, planReviews, shiftDay, targetPerDay } from "./review-plan";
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
const args = process.argv.slice(2);
const summary = args.includes("--summary");
const through = args.filter((a) => a !== "--summary")[0] ?? shiftDay(today, 90);
const horizon = shiftDay(today, 90);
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
  (d) => d.date >= today && d.date <= (through > horizon ? through : horizon),
);
const bySlug = new Map(catalogueGuides.map((g) => [g.slug, g]));
const gaps = dates.filter((d) => {
  const guide = bySlug.get(d.slug);
  return d.date <= through && (!guide || !canPublishGuide(guide, d.date));
});
// Count consecutive eligible dates. The last scheduled date alone can hide a hole.
const scheduled = new Set(
  dates
    .filter((d) => {
      const item = bySlug.get(d.slug);
      return item && canPublishGuide(item, d.date);
    })
    .map((d) => d.date),
);
let covered = 0;
while (scheduled.has(shiftDay(today, covered))) covered++;
const firstUncovered = shiftDay(today, covered);
const work = current.flatMap((guide) => {
  const review = guide.guideReview;
  if (!review) return [];
  const slug = guide.slug;
  const uses = [
    ...(covers.has(slug) ? ["home"] : []),
    ...dates.filter((d) => d.slug === slug).map((d) => "today/" + d.date),
    ...articles
      .filter(
        (a) => a.guideSlugs.includes(slug) || a.sourceGuideSlugs.includes(slug),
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
      scope: review.scope,
      checkedOn: review.checkedOn,
      sources: review.sources.map((s) => s.url),
      uses,
      access: review.accessUrl,
      sourceHosts: hosts.size,
    },
  ];
});
const plan = planReviews(work, today);
const queue = plan.filter((row) => row.reviewOn <= through);
const due = plan.filter((row) => row.due <= through);
const nextWeek = plan.filter((row) => row.reviewOn <= shiftDay(today, 7));
// Triage applies to one expired review only, never to a later lapse of the same guide.
const triage: Record<
  string,
  {
    expired: string;
    decision: string;
    reason: string;
    action: string;
    proof: string;
  }
> = JSON.parse(
  readFileSync(
    new URL("../docs/archive-review-2026-12-31.json", import.meta.url),
    "utf8",
  ),
);
const archived = catalogueGuides
  .filter(
    (g) =>
      g.guideReview &&
      g.guideReview.reviewBy < today &&
      canPublishGuide(g, g.guideReview.reviewBy),
  )
  .map((g) => {
    const expired = g.guideReview!.reviewBy;
    const previous = triage[g.slug];
    return {
      slug: g.slug,
      expired,
      access: g.guideReview!.accessUrl,
      ...(previous?.expired === expired
        ? previous
        : { decision: "unreviewed" }),
    };
  });
const unreviewed = archived.filter((g) => g.decision === "unreviewed");
const counts = new Map<string, number>();
for (const row of plan) counts.set(row.due, (counts.get(row.due) ?? 0) + 1);
const peaks = [...counts]
  .filter(([, n]) => n > targetPerDay)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([due, count]) => ({
    due,
    count,
    start: plan.find((r) => r.due === due)!.reviewOn,
  }));
if (summary) {
  const count = plan.filter((r) => r.reviewOn <= today).length;
  const message = [
    "EA reviews",
    today,
    current.length + " active",
    archived.length + " archived",
    unreviewed.length + " untriaged expiries",
    count + " to check now",
    nextWeek.length + " through " + shiftDay(today, 7),
    gaps.length + " scheduled gaps",
    "Today coverage through " + shiftDay(firstUncovered, -1),
    ...(covered < 15 ? ["Plan the next Today editions now"] : []),
    "Next review " + (plan[0]?.reviewOn ?? "none"),
    "Run pnpm review:queue",
  ].join(" | ");
  if (unreviewed.length || nextWeek.length || gaps.length || covered < 15)
    console.warn(message);
  else console.log(message);
} else {
  const after = shiftDay(through, 1);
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
          days: chapters
            .filter((c) => !keptDays.has(c.slug))
            .map((c) => c.slug),
          stories: articles
            .filter((a) => !keptStories.has(a.slug))
            .map((a) => a.slug),
        },
        scheduledWithoutEligibleGuide: gaps.map(({ date, slug }) => ({
          date,
          slug,
        })),
        todayCoverage: {
          consecutiveDays: covered,
          firstUncovered,
          needsCommission: covered < 15,
        },
        lastScheduledDate: publishedDiscoveries
          .map((d) => d.date)
          .sort()
          .at(-1),
        reviewPlan: {
          targetPerDay,
          reviewThrough: through,
          capacityConflicts: plan.filter((row) => row.capacityConflict).length,
          workInWindow: queue.length,
          needsReviewNow: plan.filter((row) => row.reviewOn <= today).length,
          upcomingWeek: nextWeek.length,
          bufferDays,
          catchUp: plan.filter((row) => row.needsCatchUp).length,
        },
        peaks,
        untriagedExpiries: unreviewed.map((g) => g.slug),
        archived,
        queue,
      },
      null,
      2,
    ),
  );
}
