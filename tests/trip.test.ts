import test from "node:test";
import assert from "node:assert/strict";
import {
  emptyTrip,
  sanitizeTrip,
  tripText,
  sharedTripFragment,
  readSharedTrip,
} from "../src/lib/trip";
import { publicGuides } from "../src/lib/public-guides";

test("trip data is bounded and retains safe local references independently of publication", () => {
  for (const bad of [null, [], true, "bad"])
    assert.deepEqual(sanitizeTrip(bad), emptyTrip);
  const id = publicGuides[0].id;
  const trip = sanitizeTrip({
    name: "x".repeat(300),
    logistics: "y".repeat(4000),
    entries: [
      { id, day: 99, note: "z".repeat(800) },
      { id, day: 2 },
      { id: "private-record", day: 1 },
      { id: "../unsafe", day: 1 },
      { id: "__proto__", day: 1 },
      null,
    ],
  });
  assert.equal(trip.name.length, 80);
  assert.equal(trip.logistics.length, 2000);
  assert.deepEqual(trip.entries, [
    { id, day: 1, note: "z".repeat(600) },
    { id: "private-record", day: 1, note: "" },
  ]);
});
test("sharing excludes private free text unless explicitly included, and retains only public links", () => {
  const trip = {
    name: "PRIVATE NAME",
    logistics: "PRIVATE HOTEL",
    entries: [
      { id: publicGuides[0].id, day: 2, note: "PRIVATE NOTE" },
      { id: publicGuides[1].id, day: 1, note: "" },
    ],
  };
  const publicText = tripText(trip, publicGuides);
  assert.ok(!publicText.includes("PRIVATE"));
  assert.ok(publicText.indexOf("Day 1") < publicText.indexOf("Day 2"));
  assert.ok(publicText.includes("not confirmed reservations"));
  assert.ok(tripText(trip, publicGuides, true).includes("PRIVATE HOTEL"));
});
test("planning status is visitor controlled, allowlisted and private when sharing", () => {
  const id = publicGuides[0].id;
  assert.equal(
    sanitizeTrip({ entries: [{ id, stage: "provider-confirmed" }] }).entries[0]
      .stage,
    undefined,
  );
  const trip = sanitizeTrip({ entries: [{ id, stage: "arranged" }] });
  assert.equal(trip.entries[0].stage, "arranged");
  assert.ok(!tripText(trip, publicGuides).includes("I have arranged this"));
  assert.ok(
    tripText(trip, publicGuides, true).includes("I have arranged this"),
  );
});

test("shared plan links encode only bounded day and guide references", () => {
  const id = publicGuides[0].id;
  const fragment = sharedTripFragment([
    { id, day: 2, note: "PRIVATE", stage: "arranged" },
  ]);
  assert.equal(fragment, `2:${id}`);
  assert.deepEqual(
    readSharedTrip(`#${fragment},1:${id},100:other,1:../private,0:zero`),
    [{ id, day: 2, note: "" }],
  );
  assert.deepEqual(readSharedTrip("x".repeat(17001)), []);
});
