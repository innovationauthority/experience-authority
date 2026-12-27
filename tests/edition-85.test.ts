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
