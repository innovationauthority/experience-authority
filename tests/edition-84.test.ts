import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { guideBatch84 } from "../src/lib/guide-batch-84";
import { mediaBatch84 } from "../src/lib/media-batch-84";
import { canPublishGuide } from "../src/lib/publication";
import { discoveryProfiles } from "../src/lib/discovery-profiles";
import { matchesInterest, browseInterests } from "../src/lib/catalog";
import { publicGuides } from "../src/lib/public-guides";
test("All 200 screened guides retain their sources, interests and image credits", () => {
  const leads = JSON.parse(
    readFileSync("docs/edition-84-screening.json", "utf8"),
  ) as Array<{
    ref: string;
    slug?: string;
    category: string;
    decision: string;
    reason?: string;
    nextCheck?: string;
    photo: string;
    author: string;
    license: string;
    fileHash: string;
    primary: string;
    secondary: string;
    originalSize: number[];
    overlap: string[];
  }>;
  assert.equal(leads.length, 200);
  assert.equal(new Set(leads.map((x) => x.ref)).size, 200);
  const approved = leads.filter((x) => x.decision === "advance");
  assert.equal(approved.length, 200);
  assert.equal(new Set(approved.map((x) => x.fileHash)).size, approved.length);
  assert.deepEqual(
    new Set(approved.map((x) => x.slug)),
    new Set(guideBatch84.map((g) => g.slug)),
  );
  for (const x of leads) {
    if (x.decision === "hold") {
      assert.ok(x.reason && x.nextCheck && !x.slug);
      continue;
    }
    assert.equal(x.decision, "advance");
    assert.ok(!x.overlap.includes(x.slug!));
    const g = guideBatch84.find((g) => g.slug === x.slug),
      m = mediaBatch84.find((m) => m.guideId === x.slug);
    assert.ok(g && m && canPublishGuide(g, "2026-12-27"), x.ref);
    assert.ok(publicGuides.includes(g) && discoveryProfiles[g.slug], g.slug);
    assert.ok(
      browseInterests.some(
        (a) => a.name === x.category && matchesInterest(g, a),
      ),
      x.category,
    );
    assert.deepEqual(
      g.guideReview?.sources.map((s) => s.url),
      [x.primary, x.secondary],
    );
    assert.notEqual(x.primary.split("?")[0], x.secondary.split("?")[0]);
    assert.ok(x.originalSize[0] >= 1200 && x.originalSize[1] > 0);
    assert.deepEqual(
      [m.photographer, m.sourceUrl, m.licenseName],
      [x.author, x.photo, x.license],
    );
    assert.equal(m.rightsBasis, "documented_license");
  }
});
import { discoveryPairs, companion } from "../src/lib/discovery-pairs";
import { sharedTripFragment } from "../src/lib/trip";
test("Editorial pairs need both guides, work in either direction and share no notes", () => {
  const pairs = discoveryPairs(publicGuides);
  assert.equal(pairs.length, 22);
  for (const { stops } of pairs) {
    const [a, b] = stops;
    assert.notEqual(a.id, b.id);
    assert.equal(a.regionSlug, b.regionSlug);
    assert.equal(companion(a, stops)?.item.id, b.id);
    assert.equal(companion(b, stops)?.item.id, a.id);
    assert.equal(companion(a, [a]), undefined);
    assert.equal(
      sharedTripFragment(
        stops.map(({ id }) => ({ id, day: 1, note: "private" })),
      ),
      "1:" + a.id + ",1:" + b.id,
    );
  }
});
test("Two evening performances in Yogyakarta are offered on different days", () => {
  const p = discoveryPairs(publicGuides).find((x) => x.city === "Yogyakarta");
  assert.equal(p?.secondDay, 2);
});
