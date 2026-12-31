import test from "node:test";
import assert from "node:assert/strict";
import { publicGuides } from "../src/lib/public-guides";
import { matchDay } from "../src/lib/day-guidance";
import { resolveCityChapters, pausedForVisit } from "../src/lib/city-chapters";
import { orderFinderMatches } from "../src/lib/experience-finder";
import { programmeNotes } from "../src/lib/programme-notes";
import { cardPlanning } from "../src/lib/card-planning";
import { withinSearchTime } from "../src/lib/visit-time";

test("An edited itinerary loses the authored timing, including when a stop is missing", () => {
  const mock = {
    ids: ["a", "b", "c"],
    pace: "Allow an afternoon",
    moments: ["Lunch", "Walk", "Dinner"],
  };
  const entries = mock.ids.map((id) => ({ id }));
  assert.equal(matchDay([mock], entries), mock);
  assert.equal(matchDay([mock], entries.slice(1)), undefined);
  assert.equal(matchDay([mock], entries.slice().reverse()), undefined);
});
test("A winter closure suppresses the complete sequence only during the advisory", () => {
  const day = (date: string) =>
    resolveCityChapters(publicGuides, date).some((c) => c.slug === "brasilia");
  assert.ok(!day("2026-12-31") && !day("2027-01-07") && day("2027-01-08"));
  assert.ok(pausedForVisit("naoshima-chichu-daylight", "2027-03-19"));
  assert.ok(!pausedForVisit("naoshima-chichu-daylight", "2027-03-20"));
});
test("Time budgets and indoor searches give relevant results without opening promises", () => {
  const find = (q: string) => orderFinderMatches(publicGuides, { q });
  const results = find("Lisbon in 2 hours");
  assert.ok(
    results.some(
      (item) => item.slug === "give-lisbon-an-hour-beside-the-gulbenkian-lake",
    ),
  );
  assert.ok(results.every((item) => withinSearchTime(item.slug, "120", false)));
  assert.equal(
    withinSearchTime(
      "give-lisbon-an-hour-beside-the-gulbenkian-lake",
      "90",
      true,
    ),
    false,
  );
  assert.ok(
    find("Tokyo in the rain").some(
      (item) => item.slug === "tokyo-origami-kaikan-mini",
    ),
  );
  assert.deepEqual(
    find("Tokyo in the rain").map((t) => t.id),
    find("Tokyo indoors").map((t) => t.id),
  );
});
test("Individual programme tips reach the right cards", () => {
  const index = new Map(publicGuides.map((i) => [i.slug, i]));
  for (const [slug, tip] of Object.entries(programmeNotes)) {
    const guide = index.get(slug);
    assert.ok(guide, slug);
    assert.equal(cardPlanning(guide)?.time, tip);
    assert.doesNotMatch(tip, /available today|open now|[;—]/i);
  }
});
