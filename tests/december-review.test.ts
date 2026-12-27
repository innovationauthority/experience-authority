import { guideReviewHistory } from "../src/lib/guide-review-history";
import test from "node:test";
import assert from "node:assert/strict";
import { catalogueGuides } from "../src/lib/public-guides";
import { winterReviews } from "../src/lib/guide-renewals-2026-12-22";
import { canPublishGuide } from "../src/lib/publication";
import { matchesFinder } from "../src/lib/experience-finder";
import { cityChoices } from "../src/lib/city-choices";
import { resolveCityChapters } from "../src/lib/city-chapters";
import { sanitizePassport } from "../src/lib/passport";
import { readSharedTrip, sanitizeTrip } from "../src/lib/trip";
import { publishedEditorialPathways } from "../src/lib/editorial-pathways";

const today = "2026-12-22";
const current = catalogueGuides.filter((g) => canPublishGuide(g, today));
const old = "oslo-frank-znort-sunday";
const id = "oslo-bla-frank-znort-sunday";

test("Oslo keeps one Sunday, including saved stages, notes and shared stops", () => {
  assert.deepEqual(
    current
      .filter((g) => matchesFinder(g, { q: "Frank Znort" }))
      .map((g) => g.id),
    [id],
  );
  const afterDark = publishedEditorialPathways.find(
    (p) => p.slug === "stay-out-for-the-real-evening",
  )!;
  assert.equal(
    afterDark.guideSlugs.filter((slug) => slug.includes("znort")).length,
    1,
  );
  assert.deepEqual(
    sanitizePassport(
      { saved: { [old]: "experienced", [id]: "saved" }, compare: [old, id] },
      [id],
    ),
    { saved: { [id]: "experienced" }, compare: [id] },
  );
  assert.equal(readSharedTrip("#2:" + old)[0].id, id);
  const a = { id: old, day: 1, note: "Early set" };
  const b = { id, day: 1, note: "Check ID", stage: "arranged" };
  assert.deepEqual(sanitizeTrip({ entries: [a, b] }).entries, [
    { ...b, note: "Early set\nCheck ID" },
  ]);
  assert.deepEqual(sanitizeTrip({ entries: [a, { ...b, day: 2 }] }).entries, [
    a,
    { ...b, day: 2 },
  ]);
});
test("December reviews are eligible with bounded expiry and direct public sources", () => {
  assert.equal(Object.keys(winterReviews).length, 170);
  for (const [slug, change] of Object.entries(winterReviews)) {
    const item = current.find((g) => g.slug === slug)!;
    assert.ok(item, slug);
    const review = [item.guideReview, ...(guideReviewHistory[slug] ?? [])].find(
      (r) => r?.checkedOn === today,
    )!;
    assert.deepEqual(review, change.guideReview);
    assert.equal(review.checkedOn, today);
    assert.ok(
      !canPublishGuide(
        { ...item, guideReview: review },
        new Date(Date.parse(review.reviewBy) + 86400000)
          .toISOString()
          .slice(0, 10),
      ),
    );
  }
});
test("Miami is an authored three-stop day only while all stops are available", () => {
  const chapter = resolveCityChapters(current, today).find(
    (c) => c.slug === "miami",
  )!;
  assert.equal(cityChoices(chapter)?.[2].href, "/plan?chapter=miami");
  assert.equal(
    cityChoices({ ...chapter, stops: chapter.stops.slice(1) }),
    undefined,
  );
});
test("Compass questions keep a concrete local visitor role", () => {
  for (const [q, slug] of [
    ["London jazz", "london-ronnie-scotts-main-club"],
    ["live jazz Mexico City", "mexico-city-zinco-basement-jazz"],
    ["learn paper marbling in Istanbul", "lift-a-pattern-from-the-water"],
    ["make my own ink in Tokio", "tokyo-kakimori-ink"],
    ["walk the rail corridor Singapore", "singapore-bukit-timah-rail-corridor"],
    ["cycle on a track in London", "london-lee-valley-track-cycling-taster"],
  ])
    assert.ok(
      current.some((g) => g.slug === slug && matchesFinder(g, { q })),
      q,
    );
});
