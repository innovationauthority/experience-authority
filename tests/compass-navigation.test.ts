import test from "node:test";
import assert from "node:assert/strict";
import { canPublishGuide } from "../src/lib/publication";
import { publicGuides } from "../src/lib/public-guides";
import {
  finderLimit,
  finderUrl,
  compassReturnHref,
  matchesFinder,
  readFinderQuery,
} from "../src/lib/experience-finder";

test("Compass shows nine guides at a time and restores previous page sizes", () => {
  for (const shown of [undefined, "-9", "8", "17", "9.5", "2007"]) {
    assert.equal(finderLimit(shown), 9);
  }
  for (const shown of ["9", "18", "27", "36"]) {
    const query = readFinderQuery((key) =>
      key === "shown" ? shown : undefined,
    );
    assert.equal(
      finderUrl(query),
      shown === "9" ? "/explore" : "/explore?shown=" + shown,
    );
  }
});

test("Compass retains filters and loaded cards in a return link", () => {
  const values = new URLSearchParams("q=jazz&place=japan&shown=36&view=list");
  const url =
    finderUrl(readFinderQuery((key) => values.get(key))) + "#compass-results";
  assert.equal(
    compassReturnHref(url),
    "/explore?q=jazz&place=japan&view=list&shown=36#compass-results",
  );
  assert.equal(
    compassReturnHref("https://example.com/explore#compass-results"),
    undefined,
  );
  const city = readFinderQuery((key) =>
    key === "region" ? "japan|kyoto" : undefined,
  );
  assert.equal(finderUrl(city), "/explore?place=japan&region=kyoto");
});

test("questions find relevant guides without discarding access or activity requirements", () => {
  const catalogue = publicGuides.filter((item) =>
    canPublishGuide(item, "2026-12-17"),
  );
  function lookup(q: string) {
    return catalogue
      .filter((item) => matchesFinder(item, { q }))
      .map((item) => item.slug);
  }
  assert.deepEqual(lookup("Where can I hear jazz in Istanbul?"), [
    "istanbul-nardis-jazz",
  ]);
  assert.deepEqual(lookup("play inside digital art in Kyoto"), [
    "kyoto-biovortex-athletics-forest",
  ]);
  assert.deepEqual(lookup("eat ramen in Fukuoka"), [
    "fukuoka-eat-ramen-at-an-akasaka-yatai",
  ]);
  assert.deepEqual(lookup("wheelchair accessible jazz in Istanbul"), []);
  // The documented beginner lesson is on the Lisbon coast at Carcavelos.
  assert.deepEqual(lookup("learn to surf in Lisbon"), [
    "meet-lisbons-coast-on-a-surfboard",
  ]);
  assert.deepEqual(
    lookup("free wheelchair accessible surf lesson in Lisbon"),
    [],
  );
  assert.deepEqual(lookup("flight simulator Singapore"), []);
});
