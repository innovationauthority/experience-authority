import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  cityPortraits,
  portraitDestinations,
} from "../src/lib/city-photography";
import { featuredChapterSlugs } from "../src/lib/chapter-starting-points";
import { publicGuides } from "../src/lib/public-guides";
import { chapterHref, resolveCityChapters } from "../src/lib/city-chapters";
import { selectHomeDay } from "../src/lib/home-edit";

test("each featured city has its own local photograph, full credit and matching licence", () => {
  assert.deepEqual(
    new Set(Object.keys(cityPortraits)),
    new Set(featuredChapterSlugs),
  );
  const sources = new Set<string>();
  for (const [slug, photo] of Object.entries(cityPortraits)) {
    assert.equal(photo.src, "/images/cities/" + slug + ".webp");
    assert.equal(
      readFileSync("public" + photo.src).toString("ascii", 8, 12),
      "WEBP",
    );
    assert.ok(photo.alt.length > 30 && photo.photographer && photo.title);
    const original = new URL(photo.sourceUrl);
    assert.equal(original.origin, "https://commons.wikimedia.org");
    assert.match(original.pathname, /^\/wiki\/File:/);
    assert.ok(!sources.has(photo.sourceUrl));
    sources.add(photo.sourceUrl);
    const [, attribution, version] = photo.licenseName.split(" ");
    assert.equal(
      photo.licenseUrl,
      "https://creativecommons.org/licenses/" +
        attribution.toLowerCase() +
        "/" +
        version,
    );
    assert.ok(Number.isFinite(Date.parse(photo.rightsCheckedOn)));
    assert.match(photo.position, /^\d+% \d+%$/);
  }
});

test("city portraits link only to populated destinations and do not resurrect incomplete plans", () => {
  const london = publicGuides
    .filter(
      (item) =>
        item.countrySlug === "united-kingdom" && item.regionSlug === "london",
    )
    .slice(0, 2);
  assert.deepEqual(portraitDestinations([]), []);
  assert.deepEqual(portraitDestinations(london.slice(0, 1)), []);
  const [tile] = portraitDestinations(london);
  assert.equal(tile.count, 2);
  assert.equal(
    chapterHref(tile.chapter).split("#")[0],
    "/places/united-kingdom/london",
  );
  assert.ok(!("stops" in tile.chapter));
  assert.ok(
    !resolveCityChapters(london).some((chapter) => chapter.slug === "london"),
  );
});

test("day photography follows the actual stops and known closure dates", () => {
  const chapters = resolveCityChapters(publicGuides);
  for (const slug of ["bologna", "antwerp"]) {
    const only = chapters.filter((c) => c.slug === slug);
    const visit = selectHomeDay(only, "2026-12-22");
    assert.equal(visit?.slug, slug);
    assert.ok(
      visit?.chapter.stops.some((s) => s.item.id === visit.photoItem.id),
    );
    for (const date of ["2026-12-21", "2026-12-25", "2027-01-01"])
      assert.equal(selectHomeDay(only, date), undefined);
  }
});
