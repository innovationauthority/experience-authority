import test from "node:test";
import assert from "node:assert/strict";
import { catalogueGuides } from "../src/lib/public-guides";
import { canPublishGuide } from "../src/lib/publication";
import {
  browseInterests,
  discoveryTerms,
  regionDisplayName,
} from "../src/lib/catalog";
import {
  orderFinderMatches,
  nearbySearchArea,
  suggestedCity,
  discoveryProfiles,
} from "../src/lib/experience-finder";
import { searchIndex, searchSuggestions } from "../src/lib/home-search";
import { homeInterestPicks } from "../src/lib/home-edit";
import { datedCovers } from "../src/lib/home-covers";
import { selectHomeHero } from "../src/lib/home-curation";
import { guideMediaFor } from "../src/lib/media";
const guides = catalogueGuides.filter((g) => canPublishGuide(g, "2026-12-27"));
const index = searchIndex(
  guides.map((g) => ({
    ...g,
    keywords: [
      g.summary,
      discoveryTerms(g),
      ...(discoveryProfiles[g.slug]?.keywords ?? []),
    ].join(" "),
    area: regionDisplayName(g.countrySlug, g.regionSlug, g.place),
    href: "/places/" + g.countrySlug + "/" + g.regionSlug,
  })),
);
test("Compass and home answer the same questions and retain visitor requirements", () => {
  for (const [q, slug] of [
    [
      "Where can I see modern architecture in Brno?",
      "trace-the-glass-wall-around-brnos-onyx-living-room",
    ],
    [
      "Where can I visit the old waterworks in Seoul?",
      "find-a-garden-inside-seouls-old-waterworks",
    ],
    [
      "How do the cable cars in San Francisco work?",
      "san-francisco-watch-the-wheels-pulling-san-franciscos-cable-cars",
    ],
    [
      "Where can I see a printing press in Antwerp?",
      "antwerp-watch-loose-letters-become-a-printed-page",
    ],
    [
      "Where can I see ceramics in Lima?",
      "lima-walk-between-the-pots-in-limas-open-storerooms",
    ],
  ]) {
    assert.equal(orderFinderMatches(guides, { q })[0]?.slug, slug, q);
    assert.equal(searchSuggestions(index, q)[0]?.slug, slug, q);
  }
  for (const q of [
    "wheelchair accessible cable car museum San Francisco",
    "vegan chicken rice Maxwell",
    "gluten free Lisbon tart",
    "open now Kyoto cord",
    "free parking Lima storage",
    "children under five Wuppertal train",
    "step-free London water birds",
    "without booking Falkirk Wheel",
    "Brno villa tomorrow",
    "Porto wine alcohol free",
    "one hour Lima Larco storage",
  ]) {
    assert.equal(orderFinderMatches(guides, { q }).length, 0, q);
    assert.equal(searchSuggestions(index, q).length, 0, q);
  }
});
test("dated leads are licensed, eligible and replaceable, and nature changes across the month", () => {
  for (const cover of datedCovers) {
    const pool = guides.filter((g) => canPublishGuide(g, cover.date));
    const lead = selectHomeHero(pool, cover.date)[0];
    assert.equal(lead?.slug, cover.slug);
    assert.equal(guideMediaFor(lead.id)?.rightsBasis, "documented_license");
    assert.equal(
      selectHomeHero(
        pool.filter((g) => g.slug !== cover.slug),
        cover.date,
      ).length,
      3,
    );
  }
  const category = browseInterests.find((i) => i.slug === "nature-outdoors")!;
  const rows = Array.from({ length: 28 }, (_, i) =>
    homeInterestPicks(
      guides,
      category,
      new Date(Date.UTC(2026, 11, 27 + i)).toISOString().slice(0, 10),
    )
      .slice(0, 3)
      .map((g) => g.slug),
  );
  for (const gap of [1, 2, 7]) {
    const repeats = rows
      .slice(gap)
      .filter((row, i) => row.some((slug) => rows[i].includes(slug)));
    assert.ok(
      repeats.length <= (gap === 2 ? 6 : 0),
      String(gap) + " days: " + repeats.length,
    );
  }
});

test("local suggestions keep a whole city and the activity in both search surfaces", () => {
  for (const q of ["New York jazz", "New York City pottery", "NYC jazz"]) {
    assert.equal(nearbySearchArea(guides, { q })?.region, "new-york-city");
    assert.equal(
      nearbySearchArea(guides, { q, place: "united-kingdom" }),
      undefined,
    );
  }
  assert.equal(nearbySearchArea(guides, { q: "York jazz" })?.region, "york");
  assert.equal(suggestedCity(guides, { q: "San Fransisco" }), "San Francisco");
  assert.equal(
    searchSuggestions(index, "San Fransisco")[0]?.place,
    "San Francisco",
  );
  assert.equal(
    suggestedCity(guides, { q: "San Fransisco tonight" }),
    undefined,
  );
  for (const q of ["Berlin street food", "street food in Berlin"]) {
    assert.match(orderFinderMatches(guides, { q })[0]?.slug, /currywurst/);
    assert.match(searchSuggestions(index, q)[0]?.slug, /currywurst/);
  }
  assert.equal(
    orderFinderMatches(guides, { q: "vegan Berlin street food" }).length,
    0,
  );
});
