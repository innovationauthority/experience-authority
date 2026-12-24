import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { guideBatch82 } from "../src/lib/guide-batch-82";
import { mediaBatch82 } from "../src/lib/media-batch-82";
import { canPublishGuide } from "../src/lib/publication";
import { discoveryProfiles } from "../src/lib/discovery-profiles";
import { matchesInterest, browseInterests } from "../src/lib/catalog";
import { publicGuides } from "../src/lib/public-guides";
test("Every held lead has a reason and only reviewed photographs enter edition 82", () => {
  const leads = JSON.parse(
    readFileSync("docs/edition-82-screening.json", "utf8"),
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
  assert.equal(leads.length, 96);
  assert.equal(new Set(leads.map((x) => x.ref)).size, 96);
  const approved = leads.filter((x) => x.decision === "advance");
  assert.equal(approved.length, 13);
  assert.equal(new Set(approved.map((x) => x.fileHash)).size, approved.length);
  assert.deepEqual(
    new Set(approved.map((x) => x.slug)),
    new Set(guideBatch82.map((g) => g.slug)),
  );
  for (const x of leads) {
    if (x.decision === "hold") {
      assert.ok(x.reason && x.nextCheck && !x.slug);
      continue;
    }
    assert.equal(x.decision, "advance");
    assert.equal(x.overlap.length, 0);
    const g = guideBatch82.find((g) => g.slug === x.slug),
      m = mediaBatch82.find((m) => m.guideId === x.slug);
    assert.ok(g && m && canPublishGuide(g, "2026-12-24"), x.ref);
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
