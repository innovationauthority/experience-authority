import test from "node:test";
import assert from "node:assert/strict";
import { publicGuides, catalogueGuides } from "../src/lib/public-guides";
import { canPublishGuide } from "../src/lib/publication";
import { resolveCityChapters } from "../src/lib/city-chapters";
import { cityChoices } from "../src/lib/city-choices";
import { bolognaSample } from "../src/lib/hospitality";
import { visitAccess } from "../src/lib/visit-access";
import { visitMinutes, fitsHour, visitTimeLabel } from "../src/lib/visit-time";
import {
  matchesFinder,
  finderUrl,
  compassReturnHref,
} from "../src/lib/experience-finder";
import { toCardExperience } from "../src/lib/catalog-projections";

const today = "2026-12-17";
const guides = publicGuides.filter((g) => canPublishGuide(g, today));
const bySlug = new Map(guides.map((g) => [g.slug, g]));

test("card estimates follow the whole visit, not just class, ride or cooking time", () => {
  const current = new Map(
    catalogueGuides
      .filter((g) => canPublishGuide(g, "2026-12-27"))
      .map((g) => [g.slug, g]),
  );
  for (const [slug, [min, max]] of visitMinutes) {
    const guide = current.get(slug) ?? bySlug.get(slug);
    assert.ok(guide, slug);
    const card = toCardExperience(guide);
    assert.ok(min > 0 && max >= min);
    assert.equal(card.planning?.time, visitTimeLabel(slug));
    assert.equal(matchesFinder(card, { time: "hour" }), max <= 60, slug);
    const firstSentence = guide.duration.split(".")[0];
    const expected =
      min !== max
        ? new RegExp(min + "(?: to |–)" + max + " minutes")
        : min === 60
          ? /(?:one|an) hour|60 minutes/i
          : min === 120
            ? /two[- ]hour|120 minutes/i
            : new RegExp(min + " minutes");
    assert.match(firstSentence, expected, slug);
  }
  assert.equal(
    visitTimeLabel("zagreb-esplanade-baked-strukli"),
    "About an hour",
  );
  assert.ok(!fitsHour("build-a-scent-one-decision-at-a-time"));
  assert.ok(!fitsHour("read-a-bologna-lecture-room-carved-in-wood"));
  assert.ok(!fitsHour("bologna-read-how-a-musical-instrument-was-made"));
  assert.ok(!fitsHour("unknown"));
});

test("strict hour search respects city boundaries and keeps its URL on return", () => {
  const query = { time: "hour", place: "italy", region: "bologna" };
  assert.deepEqual(
    guides.filter((g) => matchesFinder(g, query)).map((g) => g.slug),
    ["bologna-mercato-delle-erbe-from-stall-to-lunch"],
  );
  const href = finderUrl(query) + "#compass-results";
  assert.equal(compassReturnHref(href), href);
});

test("individual stops and a full day share the same local publication gate", () => {
  const chapters = resolveCityChapters(guides, today);
  for (const name of ["bologna", "bath", "antwerp", "tampere"]) {
    const chapter = chapters.find((c) => c.slug === name)!;
    const links = cityChoices(chapter)!;
    assert.equal(links.length, 3);
    for (const choice of links.slice(0, 2))
      assert.ok(
        chapter.stops.some((s) => choice.href === "/experiences/" + s.slug),
      );
    assert.equal(links[2].href, "/plan?chapter=" + name);
    assert.equal(
      cityChoices({ ...chapter, stops: chapter.stops.slice(1) }),
      undefined,
    );
  }
  assert.ok(
    !resolveCityChapters(
      guides.filter((g) => canPublishGuide(g, "2027-01-04")),
      "2027-01-04",
    ).some((c) => c.slug === "bath"),
  );
});

test("the guest page requires a complete day and the two documented cover licences", () => {
  const sample = bolognaSample(guides, today)!;
  assert.equal(sample.market.media.licenseName, "CC BY-SA 4.0");
  assert.equal(sample.music.media.licenseName, "CC BY-SA 3.0");
  function after(date: string) {
    return new Date(Date.parse(date) + 86400000).toISOString().slice(0, 10);
  }
  for (const stop of sample.chapter.stops) {
    assert.equal(
      bolognaSample(
        guides.filter((g) => g.slug !== stop.slug),
        today,
      ),
      undefined,
    );
    const item = stop.item;
    const note = visitAccess(item, today);
    assert.ok(note, stop.slug);
    assert.equal(
      visitAccess(
        { ...item, guideReview: { ...item.guideReview!, sources: [] } },
        today,
      ),
      undefined,
    );
    assert.equal(visitAccess(item, "2027-01-25"), undefined);
    assert.equal(
      visitAccess(item, after(item.guideReview!.reviewBy)),
      undefined,
    );
  }
  assert.equal(
    bolognaSample(
      guides,
      after(
        sample.chapter.stops.map((s) => s.item.guideReview!.reviewBy).sort()[0],
      ),
    ),
    undefined,
  );
});

test("winter closures hide the full day only while a required stop is closed", () => {
  for (const [region, start, end, reopen] of [
    ["bath", "2027-01-04", "2027-01-29", "2027-01-30"],
    ["aubusson", "2027-01-01", "2027-01-31", "2027-02-01"],
    ["corning", "2027-01-04", "2027-01-22", "2027-01-23"],
  ]) {
    const open = (date: string) =>
      resolveCityChapters(
        catalogueGuides.filter((g) => canPublishGuide(g, "2026-12-31")),
        date,
      ).some((c) => c.regions.includes(region));
    assert.ok(open("2026-12-31"), region);
    assert.ok(!open(start) && !open(end), region);
    assert.ok(open(reopen), region);
  }
});
