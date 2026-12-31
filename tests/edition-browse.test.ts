import test from "node:test";
import assert from "node:assert/strict";
import { catalogueGuides } from "../src/lib/public-guides";
import { canPublishGuide } from "../src/lib/publication";
import { discoveryTerms, regionDisplayName } from "../src/lib/catalog";
import {
  discoveryProfiles,
  orderFinderMatches,
} from "../src/lib/experience-finder";
import { searchIndex, searchSuggestions } from "../src/lib/home-search";
import { fitsHour, fitsTwoHours } from "../src/lib/visit-time";

const guides = catalogueGuides.filter((g) => canPublishGuide(g, "2026-12-31"));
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
test("the header offers one unambiguous city, without replacing an access or time constraint", () => {
  assert.equal(
    searchSuggestions(index, "Kyto")[0]?.destination,
    "/places/japan/kyoto",
  );
  assert.equal(searchSuggestions(index, "Copenhagn")[0]?.correction, true);
  for (const s of [
    "Kyto with kids",
    "Kyto tomorrow",
    "Kyto 2 hours",
    "vegan food in London",
    "open now",
  ])
    assert.equal(searchSuggestions(index, s).length, 0, s);
  const two = searchIndex(
    ["Kyoto", "Kito"].map((area) => ({
      area,
      href: "/places/" + area,
      place: area,
      country: "Example",
      slug: "id",
      title: "test",
      field: "test",
      keywords: "",
    })),
  );
  assert.equal(searchSuggestions(two, "Kyto").length, 0);
});
test("header and Compass agree on subject, place and time, including museum plurals", () => {
  for (const [q, slug] of [
    ["Kyoto matcha", "a-bowl-of-attention"],
    ["London museums", "find-a-victorian-painters-world-behind-a-london-door"],
    ["art in London", "find-a-victorian-painters-world-behind-a-london-door"],
  ]) {
    assert.equal(searchSuggestions(index, q)[0]?.slug, slug, q);
    assert.equal(orderFinderMatches(guides, { q })[0]?.slug, slug, q);
  }
  for (const q of ["coffee in Istanbul", "tea in Istanbul"]) {
    assert.ok(
      !searchSuggestions(index, q).some((g) => g.slug.endsWith("-of-boza")),
    );
    assert.ok(
      !orderFinderMatches(guides, { q }).some((g) =>
        g.slug.endsWith("-of-boza"),
      ),
    );
  }
  assert.ok(fitsHour("a-bowl-of-attention"));
  assert.ok(!fitsHour("shape-a-kyoto-season-in-sweet-paste"));
  assert.ok(fitsTwoHours("shape-a-kyoto-season-in-sweet-paste"));
  assert.ok(!fitsHour("follow-kyotos-river-gorge-by-slow-train"));
});

import { passportRow, restoreCredit } from "../src/lib/passport-wire";
import { toPassportExperience } from "../src/lib/catalog-projections";
test("the lean Passport response round-trips every attributed photo and preserves planning data", () => {
  for (const guide of guides) {
    const row = toPassportExperience(guide);
    assert.deepEqual(restoreCredit(passportRow(row)), row, guide.slug);
    assert.equal(passportRow(row).media, undefined, guide.slug);
  }
  const different = {
    ...toPassportExperience(guides[0]),
    media: { credit: "Other credit", sourceUrl: "https://example.org/other" },
  };
  assert.deepEqual(restoreCredit(passportRow(different)), different);
});
import { cardRow, readCard } from "../src/lib/card-wire";
import { toCardExperience } from "../src/lib/catalog-projections";
test("Compass and the release archive retain all card data including credits", () => {
  for (const g of guides) {
    const card = toCardExperience(g);
    assert.deepEqual(readCard(cardRow(card)), card, g.slug);
  }
});
test("a class is not a restaurant or a demonstration", () => {
  for (const [q, wrong] of [
    [
      "Where should I eat pizza in Naples?",
      "stretch-the-dough-before-tasting-naples",
    ],
    ["Can I see glass being made in Venice?", "draw-a-small-shape-in-flame"],
    [
      "Where can I see Danish design in Copenhagen?",
      "copenhagen-take-the-four-storey-slide-through-copenhagens-architecture-centre",
    ],
  ]) {
    assert.ok(!searchSuggestions(index, q).some((g) => g.slug === wrong), q);
    assert.ok(
      !orderFinderMatches(guides, { q }).some((g) => g.slug === wrong),
      q,
    );
  }
  for (const [q, expected] of [
    ["Naples pizza", "stretch-the-dough-before-tasting-naples"],
    ["lampwork Venice", "draw-a-small-shape-in-flame"],
  ]) {
    assert.equal(orderFinderMatches(guides, { q })[0]?.slug, expected, q);
    assert.equal(searchSuggestions(index, q)[0]?.slug, expected, q);
  }
});
import { releaseRows } from "../src/lib/release-rows";
import { publishedReleases } from "../src/lib/releases";
test("older editions and the first paint partition the catalogue exactly once", () => {
  const date = "2026-12-31";
  const first = releaseRows(guides, date);
  const older = releaseRows(guides, date, true);
  const expected = publishedReleases(guides, date).flatMap((r) =>
    r.guides.map((g) => g.id),
  );
  assert.ok(first.rows.length > 0 && older.rows.length > 0);
  assert.deepEqual(
    [...first.rows, ...older.rows].map(([row]) => readCard(row).id).sort(),
    expected.sort(),
  );
  assert.ok(older.rows.every(([, day]) => day < first.rows.at(-1)![1]));
});
test("under an hour calls for an upper bound below 60 minutes", () => {
  const q = "Tea in Kyoto under 1 hour";
  assert.equal(searchSuggestions(index, q)[0]?.slug, "a-bowl-of-attention");
  assert.equal(
    orderFinderMatches(guides, { q })[0]?.slug,
    "a-bowl-of-attention",
  );
});

test("exact countries and cities take precedence without redirecting an activity query", () => {
  const match = searchSuggestions(index, "Japan")[0];
  assert.equal(match.destination, "/places/japan");
  assert.equal(
    match.title,
    guides.filter((g) => g.countrySlug === "japan").length + " experiences",
  );
  assert.equal(
    searchSuggestions(index, "Kyoto")[0].destination,
    "/places/japan/kyoto",
  );
  assert.equal(searchSuggestions(index, "Kyoto tea")[0].destination, undefined);
});
