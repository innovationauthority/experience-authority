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
    additionalSources?: string[];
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
    assert.ok(
      publicGuides.some(
        (entry) =>
          entry.slug === g.slug &&
          entry.id === g.id &&
          entry.image === g.image &&
          canPublishGuide(entry, "2026-12-27"),
      ) && discoveryProfiles[g.slug],
      g.slug,
    );
    assert.ok(
      browseInterests.some(
        (a) => a.name === x.category && matchesInterest(g, a),
      ),
      x.category,
    );
    assert.deepEqual(
      g.guideReview?.sources.map((s) => s.url),
      [x.primary, x.secondary, ...(x.additionalSources ?? [])],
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
import {
  discoveryPairs,
  dailyPair,
  companion,
} from "../src/lib/discovery-pairs";
import { sharedTripFragment } from "../src/lib/trip";
test("Editorial pairs need both guides, work in either direction and share no notes", () => {
  const pairs = discoveryPairs(publicGuides);
  assert.equal(pairs.length, 106);
  assert.equal(
    new Set(pairs.flatMap((p) => p.stops.map((x) => x.slug))).size,
    pairs.length * 2,
  );

  for (const { stops, tip, secondDay } of pairs) {
    assert.ok(tip.trim().length > 30);
    assert.ok(secondDay === 1 || secondDay === 2);
    const [a, b] = stops;
    assert.notEqual(a.id, b.id);
    assert.notEqual(a.image, b.image);
    assert.equal(companion(a, [a, { ...b, image: a.image }]), undefined);
    assert.equal(a.regionSlug, b.regionSlug);
    assert.equal(companion(a, stops)?.item.id, b.id);
    assert.equal(companion(b, stops)?.item.id, a.id);
    assert.equal(companion(a, [a]), undefined);
    assert.equal(
      sharedTripFragment(
        stops.map(({ id }, index) => ({
          id,
          day: index ? secondDay : 1,
          note: "private",
        })),
      ),
      "1:" + a.id + "," + secondDay + ":" + b.id,
    );
  }
});
test("Two evening performances in Yogyakarta are offered on different days", () => {
  const p = discoveryPairs(publicGuides).find((x) => x.city === "Yogyakarta");
  assert.equal(p?.secondDay, 2);
});

test("No automatic pairing by proximity, inactive guides never fill an editorial slot", () => {
  const pairs = discoveryPairs(publicGuides);
  const [a, b] = pairs[0].stops;
  assert.equal(
    companion(a, [a, { ...b, slug: "other-local-guide" }]),
    undefined,
  );
  assert.equal(
    companion(a, [a, { ...b, regionSlug: "other-area" }]),
    undefined,
  );
  assert.equal(companion(a, [a, { ...b, status: "paused" }]), undefined);
  assert.equal(companion(a, [a, { ...b, image: "" }]), undefined);
  assert.equal(
    dailyPair(publicGuides, "2026-12-27", () => false),
    undefined,
  );
  const p = dailyPair(publicGuides, "2026-12-27")!;
  const next = dailyPair(publicGuides, "2026-12-28")!;
  assert.notEqual(p.line, next.line);
  assert.equal(
    dailyPair(publicGuides, "2026-12-27", (g) => g.id !== p.stops[0].id)?.line,
    next.line,
  );
});

test("Pair order and practical notes reflect the visits", () => {
  const pairs = discoveryPairs(publicGuides);
  const miami = pairs.find((p) => p.city === "Miami")!;
  assert.match(miami.stops[0].title, /cafecito/);
  assert.match(miami.stops[1].title, /salsa/);
  const hanoi = pairs.find((p) => p.line.includes("Bát Tràng"))!;
  assert.match(hanoi.line, /Old Quarter/);
  assert.match(hanoi.tip, /Hàng Gai/);
  assert.ok(!pairs.some((p) => p.city === "Nantes"));
  for (const [i, pair] of pairs.entries()) {
    assert.notEqual(pair.city, pairs[(i + 1) % pairs.length].city);
  }
});
