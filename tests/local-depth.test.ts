import { guideBatch85 } from "../src/lib/guide-batch-85";
const newGuides = new Set(guideBatch85.map((g) => g.slug));
import test from "node:test";
import assert from "node:assert/strict";
import { catalogueGuides } from "../src/lib/public-guides";
import { canPublishGuide } from "../src/lib/publication";
import { localNotes } from "../src/lib/local-notes";
import { matchesFinder } from "../src/lib/experience-finder";
import { searchIndex, searchSuggestions } from "../src/lib/home-search";

const guides = catalogueGuides.filter((g) => canPublishGuide(g, "2026-12-27"));
test("each single-guide area has its own editorial prompt and independent stops have an attributed source", () => {
  const areas = new Map<string, string[]>();
  for (const g of guides) {
    if (!g.regionSlug) continue;
    const key = g.countrySlug + "/" + g.regionSlug;
    areas.set(key, [...(areas.get(key) ?? []), g.slug]);
  }
  assert.equal([...areas.values()].filter((row) => row.length === 1).length, 0);
  const singles = [...areas.values()]
    .map((row) => row.filter((slug) => !newGuides.has(slug)))
    .filter((row) => row.length === 1)
    .flat();
  assert.equal(singles.length, 120);
  assert.equal(
    new Set(singles.map((slug) => localNotes[slug]?.text)).size,
    120,
  );
  for (const slug of singles) {
    const note = localNotes[slug];
    assert.ok(note?.text.length > 70, slug);
    if (note.href) {
      assert.equal(new URL(note.href).protocol, "https:");
      assert.ok(note.source && note.checkedOn);
    }
  }
});
test("local names survive both search paths without granting unsupported access", () => {
  const index = searchIndex(
    guides.map((g) => ({
      ...g,
      keywords: "",
      href: "/places/" + g.countrySlug + "/" + g.regionSlug,
    })),
  );
  for (const [region, q] of [
    ["cork", "English Market Cork"],
    ["wuppertal", "Wuppertal suspension railway"],
    ["genoa", "Genoa horizontal lift"],
    ["sinsheim", "Sinsheim Concorde"],
    ["west-curacao", "West Curacao tambu"],
    ["bristol", "Bristol swimming"],
    ["deruta", "Deruta ceramic painting"],
  ]) {
    const guide = guides.find(
      (g) =>
        g.regionSlug === region &&
        !newGuides.has(g.slug) &&
        (region !== "genoa" ||
          g.slug === "genoa-ride-sideways-before-the-lift-goes-up"),
    )!;
    assert.ok(guide && matchesFinder(guide, { q }), q);
    assert.equal(searchSuggestions(index, q)[0]?.slug, guide.slug, q);
    for (const prefix of [
      "wheelchair accessible",
      "open tonight",
      "free parking",
    ]) {
      const query = prefix + " " + q;
      assert.ok(!matchesFinder(guide, { q: query }));
      assert.equal(searchSuggestions(index, query).length, 0);
    }
  }
});
