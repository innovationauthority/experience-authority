import test from "node:test";
import assert from "node:assert/strict";
import { publicGuides } from "../src/lib/public-guides";
import { canPublishGuide } from "../src/lib/publication";
import {
  cityChapters,
  resolveCityChapters,
  chapterHref,
} from "../src/lib/city-chapters";
import {
  dailyDiscoveries,
  publishedDiscoveries,
  availableDiscoveries,
  currentDiscovery,
} from "../src/lib/daily-discovery";
import { publishedReleases, recentGuideReleases } from "../src/lib/releases";
import { addPassportGuides, type PassportData } from "../src/lib/passport";
import { localDayChapters } from "../src/lib/local-day-chapters";

test("Complete local chapters offer real contrasting experiences and planning constraints", () => {
  // Exercise the complete authored catalogue outside the winter closures.
  const resolved = resolveCityChapters(publicGuides, "2027-03-20");
  assert.equal(resolved.length, 303);
  for (const chapter of resolved) {
    assert.ok(chapter.stops.length >= 2);
    assert.equal(
      new Set(chapter.stops.map((stop) => stop.slug)).size,
      chapter.stops.length,
    );
    assert.ok(
      new Set(chapter.stops.map((stop) => stop.item.field)).size >= 2,
      chapter.slug,
    );
    assert.ok(chapter.planning.length > 100);
    assert.ok(chapterHref(chapter).startsWith(`/places/${chapter.country}`));
    assert.ok(
      chapter.stops.every(
        (stop) =>
          stop.item.countrySlug === chapter.country &&
          chapter.regions.includes(stop.item.regionSlug),
      ),
    );
    const missing = chapter.stops[0].slug;
    assert.ok(
      !resolveCityChapters(
        publicGuides.filter((item) => item.slug !== missing),
        "2027-03-20",
      ).some((item) => item.slug === chapter.slug),
    );
  }
  assert.equal(cityChapters.length, resolved.length);
  const everydayMontevideo = resolveCityChapters(
    publicGuides.filter(
      (guide) => guide.slug !== "montevideo-las-llamadas-candombe-parade",
    ),
  ).find((chapter) => chapter.slug === "montevideo");
  assert.deepEqual(
    everydayMontevideo?.stops.map((stop) => stop.item.field),
    ["learn", "taste", "witness", "move"],
  );
});

test("local planning preserves the named venue and visitor role, including Singapore's wetland correction", () => {
  const chapters = resolveCityChapters(publicGuides);
  const singapore = chapters.find((chapter) => chapter.slug === "singapore")!;
  const wetland = singapore.stops.find(
    (stop) => stop.slug === "find-the-citys-wilder-edge",
  )!;
  assert.match(singapore.planning, /Sungei Buloh/);
  assert.match(wetland.why, /independent wetland walk/);
  assert.match(wetland.why, /No guided tour/);
  assert.doesNotMatch(JSON.stringify(singapore), /Mandai/);
  const barcelona = chapters.find((chapter) => chapter.slug === "barcelona")!;
  assert.match(barcelona.planning, /La Mercè/);
  assert.match(barcelona.planning, /later collection/);
  const vienna = chapters.find((chapter) => chapter.slug === "vienna")!;
  assert.match(vienna.planning, /Heiligenstadt/);
  assert.match(vienna.planning, /not a walking itinerary/);
  const krakow = chapters.find((chapter) => chapter.slug === "krakow")!;
  assert.equal(krakow.stops.length, 3);
  assert.match(krakow.planning, /separate bookings/);
  assert.match(krakow.planning, /public spectatorship/);
  const paris = chapters.find((chapter) => chapter.slug === "paris")!;
  assert.equal(paris.stops.length, 7);
  assert.match(paris.planning, /Do not attempt all of them in one day/);
  assert.match(paris.planning, /French delivery/);
  const london = chapters.find((chapter) => chapter.slug === "london")!;
  assert.equal(london.stops.length, 7);
  assert.match(london.planning, /separate bookings/);
  assert.match(london.planning, /do not form a continuous walking route/);
  const rome = chapters.find((chapter) => chapter.slug === "rome")!;
  assert.equal(rome.stops.length, 4);
  assert.match(rome.planning, /Do not force all four into one day/);
  assert.match(rome.planning, /no combined ticket/);
  const newYork = chapters.find((chapter) => chapter.slug === "new-york-city")!;
  assert.equal(newYork.stops.length, 5);
  assert.match(newYork.planning, /separately purchased ferry/);
  assert.match(newYork.planning, /not attempt them as a continuous route/);
});

test("daily editions are authored, distinct, date-gated and do not silently loop", () => {
  assert.equal(
    dailyDiscoveries.filter(({ date }) => date <= "2027-01-18").length,
    128,
  );
  assert.equal(
    new Set(dailyDiscoveries.map((item) => item.slug)).size,
    dailyDiscoveries.length,
  );
  assert.equal(
    new Set(dailyDiscoveries.map((item) => item.date)).size,
    dailyDiscoveries.length,
  );
  assert.equal(availableDiscoveries(publicGuides, "2026-09-12").length, 0);
  assert.equal(availableDiscoveries(publicGuides, "2026-09-13").length, 1);
  assert.equal(availableDiscoveries(publicGuides, "2026-09-20").length, 8);
  assert.equal(
    currentDiscovery(publicGuides, "2026-09-13")?.slug,
    "hear-the-church-before-you-climb",
  );
  assert.equal(
    currentDiscovery(publicGuides, "2027-01-01")?.date,
    "2027-01-01",
  );
  // Check eligibility against the actual public schedule, including replacements.
  assert.deepEqual(
    publishedDiscoveries.map((d) => d.date),
    dailyDiscoveries.map((d) => d.date),
  );
  for (const edition of publishedDiscoveries) {
    assert.ok(edition.angle.length > 180);
    const guide = publicGuides.find((item) => item.slug === edition.slug);
    assert.ok(guide);
    assert.ok(canPublishGuide(guide, edition.date));
  }
  assert.equal(currentDiscovery([], "2026-09-20"), undefined);
  const removed = publicGuides.filter(
    (item) => item.slug !== dailyDiscoveries[0].slug,
  );
  assert.equal(currentDiscovery(removed, "2026-09-13"), undefined);
});

test("release dates are independent from source checks and expire out of the new window", () => {
  assert.equal(publishedReleases(publicGuides, "2026-09-11").length, 0);
  assert.equal(
    publishedReleases(publicGuides, "2026-09-12")[0].guides.length,
    7,
  );
  assert.equal(
    publishedReleases(publicGuides, "2026-09-13")[0].guides.length,
    26,
  );
  assert.equal(
    publishedReleases(publicGuides, "2026-09-14")[0].guides.length,
    19,
  );
  assert.equal(
    publishedReleases(publicGuides, "2026-09-15")[0].guides.length,
    29,
  );
  assert.equal(
    publishedReleases(publicGuides, "2026-09-19")[0].guides.length,
    25,
  );
  assert.equal(recentGuideReleases(publicGuides, "2026-09-15").length, 81);
  assert.equal(recentGuideReleases(publicGuides, "2026-10-20").length, 162);
  assert.equal(recentGuideReleases(publicGuides, "2026-10-24").length, 306);
  assert.equal(recentGuideReleases(publicGuides, "2026-10-25").length, 288);
  assert.equal(recentGuideReleases(publicGuides, "2026-10-26").length, 270);
  assert.equal(recentGuideReleases(publicGuides, "2026-10-27").length, 306);
  assert.equal(recentGuideReleases(publicGuides, "2026-10-28").length, 306);
  assert.equal(recentGuideReleases(publicGuides, "2026-11-08").length, 493);
  assert.equal(recentGuideReleases(publicGuides, "2026-11-15").length, 475);
  assert.equal(publishedReleases([], "2026-09-13").length, 0);
  const changedChecks = publicGuides.map((item) => ({
    ...item,
    guideReview: item.guideReview && {
      ...item.guideReview,
      checkedOn: "2026-10-01",
    },
  }));
  assert.deepEqual(
    publishedReleases(changedChecks, "2026-10-01").map((item) => item.date),
    [
      "2026-09-27",
      "2026-09-25",
      "2026-09-24",
      "2026-09-23",
      "2026-09-19",
      "2026-09-15",
      "2026-09-14",
      "2026-09-13",
      "2026-09-12",
    ],
  );
});

test("saving a chapter is atomic, validates IDs and preserves stages, comparison and input", () => {
  const before: PassportData = {
    saved: { first: "experienced", second: "return-to" },
    compare: ["first"],
  };
  const after = addPassportGuides(
    before,
    ["first", "second", "third", "third", "unknown", "__proto__"],
    ["first", "second", "third"],
  );
  assert.deepEqual(after, {
    saved: { first: "experienced", second: "return-to", third: "saved" },
    compare: ["first"],
  });
  assert.deepEqual(before.saved, { first: "experienced", second: "return-to" });
  assert.deepEqual(addPassportGuides(after, ["third"], ["third"]), after);
});

test("Miami and Bologna each gain a full day from two new guides and an existing anchor", () => {
  const chaptersOn = (date: string) =>
    resolveCityChapters(
      publicGuides.filter((guide) => canPublishGuide(guide, date)),
      date,
    );
  const before = chaptersOn("2026-12-03");
  const current = chaptersOn("2026-12-04");
  for (const slug of ["miami", "bologna"]) {
    assert.ok(!before.some((chapter) => chapter.slug === slug), slug);
    const day = current.find((chapter) => chapter.slug === slug);
    assert.ok(day, slug);
    assert.equal(day.stops.length, 3);
    assert.equal(
      day.stops.filter(({ item }) => !canPublishGuide(item, "2026-12-03"))
        .length,
      2,
    );
    assert.ok(day.stops.some(({ item }) => item.field === "taste"));
  }
});

test("Québec City and Fukuoka gain three-stop days with practical access boundaries", () => {
  const date = "2026-12-04";
  const current = publicGuides.filter((guide) => canPublishGuide(guide, date));
  const chapters = resolveCityChapters(current);
  const quebec = chapters.find((chapter) => chapter.slug === "quebec-city");
  const fukuoka = chapters.find((chapter) => chapter.slug === "fukuoka");
  assert.ok(quebec && fukuoka);
  assert.deepEqual(
    quebec.stops.map(({ item }) => item.field),
    ["learn", "move", "restore"],
  );
  assert.deepEqual(
    fukuoka.stops.map(({ item }) => item.field),
    ["witness", "play", "taste"],
  );
  assert.match(quebec.planning, /check the return from Lévis/);
  assert.match(fukuoka.planning, /separately ticketed indoor alternative/);
  assert.match(fukuoka.stops[0].item.participation, /only when offered/);
  assert.match(
    quebec.stops[2].item.access,
    /inaccessible to visitors with reduced mobility/,
  );
  for (const chapter of [quebec, fukuoka]) {
    const sameArea = current.filter(
      (guide) =>
        guide.countrySlug === chapter.country &&
        guide.regionSlug === chapter.slug,
    );
    assert.equal(sameArea.length, 3);
    assert.equal(
      sameArea.filter((guide) => !canPublishGuide(guide, "2026-12-03")).length,
      2,
    );
  }
});

test("the eight new city days appear together and require every reviewed stop", () => {
  const date = "2026-12-04";
  const current = publicGuides.filter((guide) => canPublishGuide(guide, date));
  const before = resolveCityChapters(current, "2026-12-03");
  const after = resolveCityChapters(current, date);
  assert.equal(localDayChapters.length, 8);
  for (const { slug, stops } of localDayChapters) {
    assert.ok(!before.some((chapter) => chapter.slug === slug), slug);
    assert.equal(
      after.find((chapter) => chapter.slug === slug)?.stops.length,
      3,
    );
    const incomplete = current.filter((guide) => guide.slug !== stops[0].slug);
    assert.ok(
      !resolveCityChapters(incomplete, date).some(
        (chapter) => chapter.slug === slug,
      ),
    );
  }
});
