import { test } from "node:test";
import assert from "node:assert/strict";
import { planReviews, shiftDay } from "../scripts/review-plan";

const today = "2026-12-31";
const sample = {
  slug: "ordinary",
  due: "2027-02-20",
  checkedOn: today,
  scope: "public_observation" as const,
  uses: [] as string[],
  sourceHosts: 2,
};
test("Full-horizon planning surfaces an edition before its expiry week", () => {
  const inventory = Array.from({ length: 416 }, (_, i) => ({
    ...sample,
    slug: String(i),
  }));
  const plan = planReviews(inventory, today);
  assert.equal(plan.length, 416);
  assert.equal(plan[0].reviewOn, "2027-02-03");
  assert.equal(plan.at(-1)?.reviewOn, "2027-02-15");
  const slots = new Map<string, number>();
  for (const row of plan)
    slots.set(row.reviewOn, (slots.get(row.reviewOn) ?? 0) + 1);
  assert.ok([...slots.values()].every((n) => n <= 32));
  assert.deepEqual(plan, planReviews(inventory.reverse(), today));
  assert.ok(plan.every((r) => r.due === sample.due && !r.capacityConflict));
});
test("A missing day stop, a programme and a single publisher get earlier checks", () => {
  const a = planReviews(
    [
      sample,
      { ...sample, slug: "linked", uses: ["day/lima"] },
      { ...sample, slug: "programme", scope: "public_programme" },
      { ...sample, slug: "same", sourceHosts: 1 },
    ],
    today,
  );
  assert.deepEqual(
    a.map((r) => r.slug),
    ["linked", "programme", "same", "ordinary"],
  );
  assert.deepEqual(
    a.map((r) => r.lead),
    [14, 14, 10, 5],
  );
});
test("Closure and maintenance decisions expire with the reviewed window", () => {
  const g = { ...sample, slug: "naoshima-chichu-daylight", due: "2027-01-11" };
  const fixed = planReviews([g], today)[0];
  assert.equal(fixed.action, "pause");
  assert.equal(fixed.reviewOn, "2027-01-08");
  assert.equal(
    planReviews([{ ...g, due: "2027-05-01" }], today)[0].action,
    "review",
  );
  assert.equal(
    planReviews(
      [
        {
          ...sample,
          slug: "hong-kong-mplus-everyday-design",
          due: "2027-01-10",
        },
      ],
      today,
    )[0].action,
    "close",
  );
});
test("Short review windows expose an impossible workload without extending validity", () => {
  const due = shiftDay(today, 1);
  const items = [sample, { ...sample, slug: "second" }].map((g) => ({
    ...g,
    due,
  }));
  const rows = planReviews(items, today, 1);
  assert.equal(rows[0].capacityConflict, true);
  assert.equal(rows[1].reviewOn, due);
  assert.equal(
    planReviews(items, shiftDay(today, 2), 1).filter((r) => r.needsCatchUp)
      .length,
    2,
  );
  assert.throws(() => planReviews(items, today, 0));
});
