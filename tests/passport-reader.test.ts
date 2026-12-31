import test from "node:test";
import assert from "node:assert/strict";
import { catalogueReader } from "../src/lib/passport-catalogue-client";

test("public data is shared within a visit, expires at UTC midnight and retries after a failure", async () => {
  let time = Date.parse("2026-12-31T23:59:58Z");
  const calls: string[] = [];
  const reader = catalogueReader(
    async (url, options) => {
      assert.equal(options?.cache, "no-store");
      calls.push(String(url));
      return calls.length === 1
        ? new Response("", { status: 503 })
        : Response.json([
            {
              id: "a",
              photo: { credit: "Author", sourceUrl: "https://example.com" },
            },
          ]);
    },
    () => time,
  );
  await assert.rejects(reader.plan());
  await Promise.all([reader.plan(), reader.plan()]);
  assert.equal((await reader.passport())[0].media?.credit, "Author");
  await reader.plan();
  time += 2000;
  await reader.plan();
  time += 180000;
  await reader.plan();
  assert.deepEqual(
    calls,
    ["plan", "plan", "compact", "plan", "plan"].map(
      (v) => "/api/passport-catalogue?view=" + v,
    ),
  );
});
