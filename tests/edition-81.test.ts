import { guideBatch82 } from "../src/lib/guide-batch-82";
import { guideBatch83 } from "../src/lib/guide-batch-83";
import test from "node:test";
import assert from "node:assert/strict";
import { guideBatch81 } from "../src/lib/guide-batch-81";
import { mediaBatch81 } from "../src/lib/media-batch-81";
import { canPublishGuide } from "../src/lib/publication";
import { guideReleases } from "../src/lib/releases";
import { matchesInterest, browseInterests } from "../src/lib/catalog";
import { discoveryProfiles } from "../src/lib/discovery-profiles";

test("December 24 retains the first 54 public guides across all eight interests in one release", () => {
  const releases = guideReleases.filter((r) => r.date === "2026-12-24");
  assert.equal(releases.length, 1);
  assert.equal(guideBatch81.length, 54);
  assert.deepEqual(
    new Set(releases[0].slugs),
    new Set(
      [...guideBatch81, ...guideBatch82, ...guideBatch83].map((g) => g.slug),
    ),
  );
  for (const interest of browseInterests)
    assert.ok(
      guideBatch81.some((g) => matchesInterest(g, interest)),
      interest.name,
    );
  assert.equal(new Set(mediaBatch81.map((m) => m.src)).size, 54);
  for (const g of guideBatch81) {
    assert.ok(canPublishGuide(g, "2026-12-24"), g.slug);
    assert.ok(!canPublishGuide(g, "2026-12-23"));
    assert.ok(!canPublishGuide(g, "2027-02-21"));
    assert.ok(discoveryProfiles[g.slug].keywords.includes(g.country));
    assert.ok(
      g.guideReview &&
        new Set(g.guideReview.sources.map((s) => s.url)).size >= 2,
    );
  }
});
