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
