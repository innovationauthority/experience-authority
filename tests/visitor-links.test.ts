import test from "node:test";
import assert from "node:assert/strict";
import { catalogueGuides } from "../src/lib/public-guides";
import { canPublishGuide } from "../src/lib/publication";
import { resolveCityChapters } from "../src/lib/city-chapters";
import { guideReviewHistory } from "../src/lib/guide-review-history";

const date = "2026-12-31";
const active = catalogueGuides.filter((g) => canPublishGuide(g, date));
test("Published guides have distinct sources including their access link", () => {
  for (const g of active) {
    const review = g.guideReview!;
    const urls = new Set(review.sources.map((s) => s.url));
    assert.equal(urls.size, review.sources.length, g.slug);
    assert.ok(urls.size >= 2 && urls.has(review.accessUrl), g.slug);
  }
});

test("The new baths operator and the full afternoon in the glass studio agree with their city plans", () => {
  const days = resolveCityChapters(active, date);
  const chile = active.find((g) => g.slug === "conaripe-termas-geometricas")!;
  const glass = active.find(
    (g) => g.slug === "shape-hot-glass-with-an-artist-in-adelaide",
  )!;
  for (const g of [chile, glass]) {
    assert.equal(g.guideReview!.checkedOn, date);
    assert.ok(
      guideReviewHistory[g.slug].some((r) => r.checkedOn === "2026-12-17"),
    );
  }
  assert.equal(
    chile.guideReview!.accessUrl,
    "https://www.termasmartini.cl/reserva/",
  );
  assert.match(chile.access, /Termas Martini/);
  assert.match(glass.duration, /four hours/i);
  assert.ok(
    glass.guideReview!.sources.some(
      (s) =>
        s.url ===
        "https://shop.jamfactory.com.au/products/individual-glass-blowing-workshop",
    ),
  );
  assert.equal(
    days.find((c) => c.slug === "adelaide")!.stops.at(-1)?.slug,
    glass.slug,
  );
});

test("Restored guides preserve their expired interval and current visitor conditions", () => {
  const returns = [
    "ho-chi-minh-city-ao-show-bamboo",
    "walk-paris-above-its-old-railway",
    "ride-into-budas-hills-on-a-smaller-railway",
    "notice-how-the-aaltos-made-room-for-living",
    "find-napless-railway-story-beside-the-sea",
    "open-a-book-inside-pariss-salle-ovale",
    "stand-inside-the-room-that-holds-back-a-flood",
    "watch-a-small-house-change-shape",
    "begin-kabuki-with-a-single-act",
    "follow-mastiha-back-to-the-tree",
  ];
  for (const slug of returns) {
    const guide = active.find((g) => g.slug === slug);
    assert.ok(guide, slug);
    const previous = guideReviewHistory[slug].at(0)!;
    assert.ok(canPublishGuide(guide, previous.reviewBy), slug);
    assert.equal(canPublishGuide(guide, "2026-12-30"), false, slug);
    assert.doesNotMatch(guide.responsibility, /October 2026/);
  }
  assert.match(active.find((g) => g.slug === returns[7])!.access, /12 January 2027/);
});
