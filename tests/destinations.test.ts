import test from "node:test";
import assert from "node:assert/strict";
import {
  destinationCoverage,
  destinationPlanGuides,
} from "../src/lib/destinations";
import { interests, matchesInterest } from "../src/lib/catalog";
import { matchesFinder, discoveryProfiles } from "../src/lib/experience-finder";
import { publicGuides } from "../src/lib/public-guides";
import { canPublishGuide } from "../src/lib/publication";

test("destination browsing keeps country and city scopes exact, with honest wider-country options", () => {
  const japan = destinationCoverage(publicGuides, "japan");
  assert.equal(japan.local.length, 130);
  assert.equal(japan.categories.length, 8);
  const kyoto = destinationCoverage(publicGuides, "japan", "kyoto");
  assert.equal(kyoto.local.length, 18);
  assert.equal(kyoto.elsewhere.length, japan.local.length - kyoto.local.length);
  assert.ok(
    kyoto.elsewhere.every(
      (item) => item.countrySlug === "japan" && item.regionSlug !== "kyoto",
    ),
  );
  assert.equal(
    destinationCoverage(publicGuides, "france", "kyoto").local.length,
    0,
  );
  assert.ok(
    matchesFinder(
      kyoto.local.find((item) => item.slug === "a-bowl-of-attention")!,
      {
        place: "japan",
        region: "kyoto",
        interest: "eat-drink",
      },
    ),
  );
  assert.ok(
    !matchesFinder(kyoto.local[0], { place: "japan", region: "koyasan" }),
  );
});
test("visitor interests can overlap without duplicating the source record", () => {
  const cooking = publicGuides.find(
    (item) => item.slug === "cook-beyond-the-postcard",
  )!;
  assert.ok(
    matchesInterest(
      cooking,
      interests.find((item) => item.slug === "eat-drink")!,
    ),
  );
  assert.ok(
    matchesInterest(
      cooking,
      interests.find((item) => item.slug === "make-learn")!,
    ),
  );
  assert.ok(
    !matchesInterest(
      cooking,
      interests.find((item) => item.slug === "move-water")!,
    ),
  );
  assert.equal(
    destinationCoverage(publicGuides, "south-africa").local.length,
    33,
  );
  for (const guide of publicGuides)
    assert.ok(discoveryProfiles[guide.slug], guide.slug);
});

test("unsequenced local planning keeps available guides inside one real destination", () => {
  const current = publicGuides.filter((guide) =>
    canPublishGuide(guide, "2026-12-04"),
  );
  const areas = new Set(
    current.map((guide) => `${guide.countrySlug}/${guide.regionSlug}`),
  );
  for (const area of areas) {
    const choices = destinationPlanGuides(current, area);
    assert.ok(choices.length >= 1 && choices.length <= 6, area);
    assert.ok(
      choices.every(
        (guide) => `${guide.countrySlug}/${guide.regionSlug}` === area,
      ),
      area,
    );
    assert.equal(
      new Set(choices.map((guide) => guide.id)).size,
      choices.length,
    );
  }
  assert.equal(destinationPlanGuides(current, "france/nice").length, 3);
  assert.equal(destinationPlanGuides(current, "japan/kyoto").length, 6);
  for (const invalid of [
    "japan",
    "japan/kyoto/nara",
    "france/kyoto",
    ["japan/kyoto"],
  ]) {
    assert.deepEqual(destinationPlanGuides(current, invalid), []);
  }
});

test("Singapore offers twenty-five guides across visitor interests without inflating its guide count", () => {
  const singapore = destinationCoverage(publicGuides, "singapore", "singapore");
  assert.equal(singapore.local.length, 25);
  assert.equal(singapore.categories.length, 8);
  assert.equal(singapore.elsewhere.length, 0);
  for (const guide of publicGuides) {
    assert.ok(
      interests.some((interest) => matchesInterest(guide, interest)),
      `${guide.slug} needs a visitor-facing category`,
    );
  }
});

test("the new edition deepens familiar routes and opens new countries without geographic leakage", () => {
  assert.equal(destinationCoverage(publicGuides, "mexico").local.length, 30);
  assert.equal(
    destinationCoverage(publicGuides, "united-kingdom").local.length,
    103,
  );
  assert.equal(
    destinationCoverage(publicGuides, "argentina", "salta").local.length,
    2,
  );
  assert.equal(destinationCoverage(publicGuides, "malta").local.length, 1);
  assert.equal(
    destinationCoverage(publicGuides, "qatar", "doha").local.length,
    6,
  );
  assert.ok(
    destinationCoverage(publicGuides, "qatar").local.every(
      (guide) => guide.countrySlug === "qatar",
    ),
  );
  assert.equal(
    destinationCoverage(publicGuides, "turkiye", "istanbul").local.length,
    10,
  );
  assert.equal(
    destinationCoverage(publicGuides, "south-korea").local.length,
    30,
  );
  assert.equal(destinationCoverage(publicGuides, "finland").local.length, 16);
  assert.equal(
    destinationCoverage(publicGuides, "morocco", "fez").local.length,
    3,
  );
  assert.equal(
    destinationCoverage(publicGuides, "uruguay", "montevideo").local.length,
    7,
  );
  assert.equal(
    destinationCoverage(publicGuides, "croatia", "istria").local.length,
    3,
  );
  assert.equal(
    destinationCoverage(publicGuides, "australia", "mossman-gorge").local
      .length,
    1,
  );
  assert.equal(
    destinationCoverage(publicGuides, "portugal", "vila-nova-de-gaia").local
      .length,
    3,
  );
});
