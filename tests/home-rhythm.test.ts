import test from "node:test";
import assert from "node:assert/strict";
import { catalogueGuides } from "../src/lib/public-guides";
import { canPublishGuide } from "../src/lib/publication";
import { browseInterests } from "../src/lib/catalog";
import { resolveCityChapters } from "../src/lib/city-chapters";
import { homeInterestPicks, selectHomeDay } from "../src/lib/home-edit";
import {
  orderFinderMatches,
  suggestedCity,
} from "../src/lib/experience-finder";

const current = catalogueGuides.filter((g) => canPublishGuide(g, "2026-12-27"));
test("the December rotation remains stable for each day, with distinct interests and no neighbouring repeats", () => {
  const chapters = resolveCityChapters(current, "2026-12-27");
  const days = new Map<string, number>();
  const previous = new Map<string, string[]>();
  for (let n = 0; n < 28; n++) {
    const date = new Date(Date.UTC(2026, 11, 27 + n))
      .toISOString()
      .slice(0, 10);
    const day = selectHomeDay(chapters, date)!;
    assert.ok(day, date);
    assert.equal(day.slug, selectHomeDay(chapters, date)?.slug);
    assert.ok(n - (days.get(day.slug) ?? -14) >= 14, day.slug);
    days.set(day.slug, n);
    for (const interest of browseInterests) {
      const picks = homeInterestPicks(current, interest, date).slice(0, 3);
      assert.equal(new Set(picks.map((x) => x.countrySlug)).size, 3);
      assert.ok(
        picks.filter((x) => previous.get(interest.slug)?.includes(x.slug))
          .length <= 1,
        interest.name,
      );
      previous.set(
        interest.slug,
        picks.map((x) => x.slug),
      );
    }
  }
  assert.ok(days.size >= 20);
});
test("Compass recognises verified visit lengths and keeps corrections optional", () => {
  const find = (q: string) => orderFinderMatches(current, { q });
  const porto = find("Porto");
  assert.ok(
    porto.length >= 10 && porto.every((t) => t.countrySlug === "portugal"),
  );
  assert.ok(
    find("architecture in Brno").some(
      (t) => t.slug === "trace-the-glass-wall-around-brnos-onyx-living-room",
    ),
  );
  assert.deepEqual(
    find("2 hours in Kyoto").map((g) => g.id),
    orderFinderMatches(current, { q: "Kyoto", time: "two-hours" }).map(
      (g) => g.id,
    ),
  );
  assert.equal(find("Kyto").length, 0);
  assert.equal(suggestedCity(current, { q: "Kyto" }), "Kyoto");
  assert.equal(suggestedCity(current, { q: "Kyto with kids" }), undefined);
});
