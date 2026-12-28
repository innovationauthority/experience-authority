import test from "node:test";
import assert from "node:assert/strict";
import { guideBatch85 } from "../src/lib/guide-batch-85";
import { mediaBatch85 } from "../src/lib/media-batch-85";
import { destinationDepthChapters85 } from "../src/lib/destination-depth-chapters-85";
import { catalogueGuides } from "../src/lib/public-guides";
import { guideReleases } from "../src/lib/releases";
import { canPublishGuide } from "../src/lib/publication";
import { discoveryProfiles } from "../src/lib/discovery-profiles";
import { photoFocus } from "../src/lib/photo-focus";

test("Each new local day connects two new guides to one distinct existing guide", () => {
  const fresh = new Set(guideBatch85.map((g) => g.slug));
  const linked = new Set<string>();
  const edition = guideReleases.find((r) => r.date === "2026-12-27");
  assert.ok(edition);
  assert.equal(fresh.size, 240);
  assert.equal(fresh.size, guideBatch85.length);
  assert.equal(fresh.size, destinationDepthChapters85.length * 2);
  assert.equal(new Set(mediaBatch85.map((m) => m.sourceUrl)).size, fresh.size);
  for (const chapter of destinationDepthChapters85) {
    assert.equal(chapter.stops.length, 3);
    assert.equal(
      chapter.stops.filter((stop) => fresh.has(stop.slug)).length,
      2,
    );
    for (const stop of chapter.stops) {
      assert.ok(!linked.has(stop.slug), stop.slug);
      linked.add(stop.slug);
      const guide = catalogueGuides.find((g) => g.slug === stop.slug);
      assert.ok(guide && canPublishGuide(guide, edition.date), stop.slug);
      assert.equal(guide.countrySlug, chapter.country);
      assert.ok(chapter.regions.includes(guide.regionSlug));
      if (!fresh.has(stop.slug)) continue;
      assert.ok(discoveryProfiles[stop.slug]?.modes.length);
      assert.ok(guide.image && photoFocus[guide.image]);
      assert.equal(edition.slugs.filter((s) => s === stop.slug).length, 1);
      const sources = guide.guideReview!.sources;
      assert.ok(new Set(sources.map((s) => s.url)).size >= 2);
    }
  }
  assert.ok([...fresh].every((slug) => linked.has(slug)));
});

import { fitsHour, fitsTwoHours, visitMinutes } from "../src/lib/visit-time";
import { resolveCityChapters } from "../src/lib/city-chapters";
import { matchesFinder } from "../src/lib/experience-finder";

test("Edition 85 previews show named stops and distinguish overnight and split visits", () => {
  for (const day of destinationDepthChapters85) {
    assert.equal(new Set(day.stops.map((s) => s.moment)).size, 3, day.name);
    for (const s of day.stops)
      assert.doesNotMatch(s.moment, /^(First stop|Next|To finish)$/i);
    assert.doesNotMatch(day.pace, /two stops alongside/i);
    assert.notEqual(
      day.intro,
      catalogueGuides.find((g) => g.slug === day.stops[0].slug)?.kernel,
    );
  }
  assert.deepEqual(
    destinationDepthChapters85
      .filter((c) => !c.singleDay)
      .map((c) => c.name)
      .sort(),
    ["Bali", "Nyungwe", "Panauti", "Poitiers area", "Wadi Rum"],
  );
  const route = (name: string) =>
    destinationDepthChapters85.find((c) => c.name === name)!;
  assert.match(route("Nishinomiya").stops[0].moment, /Shrine/);
  assert.match(
    route("South Carolina Lowcountry").stops[0].moment,
    /Sweetgrass/,
  );
  assert.match(route("Alexandria").planning, /library/);
  assert.match(route("Central").pace, /Tsim Sha Tsui/);
  assert.match(route("Central").stops[0].why, /from Tsim Sha Tsui/);
  assert.match(route("Waterford").pace, /2h 40/);
  assert.match(route("Manchester").pace, /after 6 January/);
  assert.match(route("Warsaw").pace, /lower garden/);
  assert.match(route("Yoichi").pace, /10 April/);
});

test("Edition 85 uses full upper time bounds and all three Waterford stops in hour search", () => {
  const fresh = guideBatch85;
  assert.equal(fresh.filter((g) => visitMinutes.has(g.slug)).length, 239);
  for (const g of fresh) {
    assert.notEqual(g.access, g.place + ".", g.slug);
    const max = visitMinutes.get(g.slug)?.[1];
    assert.equal(fitsHour(g.slug), max !== undefined && max <= 60);
    assert.equal(
      fitsTwoHours(g.slug),
      max !== undefined && max > 60 && max <= 120,
    );
  }
  const available = catalogueGuides.filter((g) =>
    canPublishGuide(g, "2026-12-28"),
  );
  const waterford = resolveCityChapters(available, "2026-12-28").find(
    (c) => c.name === "Waterford",
  )!;
  assert.equal(
    waterford.stops.filter((s) =>
      matchesFinder(s.item, {
        place: "ireland",
        region: "waterford",
        time: "hour",
      }),
    ).length,
    3,
  );
  assert.match(
    available.find((g) => g.place === "Cronulla to Bundeena ferry")!
      .guideReview!.accessUrl,
    /transportnsw\.info/,
  );
});

test("Local guide leads and place context remain distinct", () => {
  for (const guide of guideBatch85) {
    assert.notEqual(guide.summary, guide.rootedness, guide.slug);
    assert.notEqual(guide.summary, guide.kernel, guide.slug);
  }
});
