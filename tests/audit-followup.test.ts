import test from "node:test";
import assert from "node:assert/strict";
import { publicEventParameters } from "../src/lib/analytics";
import { visitAdvisory } from "../src/lib/visit-advisory";
import { resolveHomeSearch, type SearchEntry } from "../src/lib/home-search";
import { visitTimeLabel, withinSearchTime } from "../src/lib/visit-time";
import { catalogueGuides } from "../src/lib/public-guides";
import { canPublishGuide } from "../src/lib/publication";
import { resolveCityChapters } from "../src/lib/city-chapters";
import { winterDays } from "../src/lib/city-days-winter";
import { compassPreview } from "../src/lib/compass-preview";
import { toCardExperience } from "../src/lib/catalog-projections";
import { orderFinderMatches, finderLimit } from "../src/lib/experience-finder";

test("analytics permits only counts and named controls", () => {
  assert.deepEqual(
    publicEventParameters({
      stop_count: 3,
      guide_id: "a",
      passport_stage: "booked",
      entry: "note",
      method: "native",
      query: "sushi",
      visible_count: -1,
    }),
    { stop_count: 3, method: "native" },
  );
});
test("form search resolves one exact place and preserves ambiguous or non-place searches", () => {
  const row: SearchEntry = {
    slug: "one",
    title: "Tea",
    place: "Kyoto",
    area: "Kyoto",
    country: "Japan",
    field: "make",
    keywords: "",
    href: "/places/japan/kyoto",
  };
  assert.equal(resolveHomeSearch([row, row], " Kyoto "), row.href);
  assert.equal(resolveHomeSearch([row], "Japan"), "/places/japan");
  assert.equal(
    resolveHomeSearch([row, { ...row, href: "/places/other/kyoto" }], "Kyoto"),
    "/explore?q=Kyoto",
  );
  assert.equal(
    resolveHomeSearch([row], "tea & cake"),
    "/explore?q=tea+%26+cake",
  );
  assert.equal(
    resolveHomeSearch([{ ...row, href: "//example.org" }], "Kyoto"),
    "/explore?q=Kyoto",
  );
});
test("date-specific advice expires at local midnight without promising reopening", () => {
  for (const [slug, day, token] of [
    [
      "meet-berlin-in-a-cabinet-of-ordinary-things",
      "2027-01-01T23:00:00Z",
      "31 December",
    ],
    [
      "falkirk-go-up-a-canal-without-climbing-a-staircase-of-locks",
      "2027-03-18T00:00:00Z",
      "17 March",
    ],
    [
      "ride-a-moving-piece-of-nantes-shipyard-imagination",
      "2027-02-26T23:00:00Z",
      "26 February",
    ],
  ]) {
    assert.ok(
      visitAdvisory(slug, new Date(Date.parse(day) - 1))?.includes(token),
    );
    assert.ok(!visitAdvisory(slug, new Date(day))?.includes(token));
  }
  assert.match(visitAdvisory("montreal-bota-bota-ferry")!, /18\+/);
  assert.match(
    visitAdvisory("follow-water-through-murin-ans-borrowed-landscape")!,
    /29 to 31 December/,
  );
});
test("strict searches do not count queue time as zero", () => {
  const queue = "sydney-step-below-the-street-into-sydneys-former-reservoir";
  assert.match(visitTimeLabel(queue)!, /queue/);
  assert.equal(withinSearchTime(queue, "two-hours", true), false);
  assert.equal(
    withinSearchTime(
      "amsterdam-hear-the-story-of-tuschinski-before-the-screen-lights-up",
      "hour",
      true,
    ),
    true,
  );
});
const date = "2026-12-31";
const guides = catalogueGuides.filter((g) => canPublishGuide(g, date));
test("each new day has three current local stops and disappears if one is lost", () => {
  for (const day of winterDays) {
    const find = (available: typeof guides) =>
      resolveCityChapters(available, date).find((c) => c.slug === day.slug);
    assert.equal(find(guides)?.stops.length, 3, day.slug);
    assert.equal(
      find(guides.filter((g) => g.slug !== day.stops[0].slug)),
      undefined,
    );
  }
});
test("Compass preview preserves the full index order, result count and options", () => {
  const cards = guides.map(toCardExperience);
  for (const q of ["", "Kyoto", "Japan", "tea", "Sydney"]) {
    const { rows, preview } = compassPreview(cards, { q });
    const all = orderFinderMatches(cards, { q });
    assert.equal(preview?.count, all.length);
    assert.deepEqual(
      rows.map((row) => row[0]),
      all.slice(0, finderLimit(undefined)).map((x) => x.slug),
    );
    assert.ok(
      preview?.options.areas.some((area) => area.key === "south-korea|busan"),
    );
  }
});

test("empty searches carry a real recovery action without shipping the whole catalogue", () => {
  const cards = guides.map(toCardExperience);
  const { rows, preview } = compassPreview(cards, { q: "zzznomatcheszzz" });
  assert.equal(rows.length, 0);
  assert.equal(preview?.empty?.relax, "q");
});
test("expired notices are absent from current guides", () => {
  const copy = guides
    .map((g) => [g.summary, g.kernel, g.access, g.responsibility].join(" "))
    .join(" ");
  assert.doesNotMatch(
    copy,
    /next advertised maintenance closure is 17 November 2026|upcoming jams on 25 October|closed for scheduled maintenance from 9.29 November 2026|closure is announced for 26 to 28 October 2026/,
  );
});
