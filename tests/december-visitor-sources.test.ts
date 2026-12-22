import test from "node:test";
import assert from "node:assert/strict";
import { winterReviews } from "../src/lib/guide-renewals-2026-12-22";
import { publicGuides } from "../src/lib/public-guides";

test("December visitor links have distinct sources and avoid the invalid hotel certificate", () => {
  for (const [slug, entry] of Object.entries(winterReviews)) {
    const review = entry.guideReview!;
    const urls = review.sources.map((s) => s.url);
    assert.ok(urls.includes(review.accessUrl), slug);
    assert.equal(new Set(urls).size, urls.length, slug);
    assert.ok(urls.every((url) => !url.includes("vcct2603.avnam.net")), slug);
  }
});

test("current visitor guidance supersedes historical closures and unconfirmed lunch hours", () => {
  const rio = publicGuides.find((g) => g.id === "rio-santa-teresa-bonde")!;
  assert.doesNotMatch(rio.summary + rio.responsibility, /21 October 2026/);
  assert.match(rio.access, /Carioca/);
  const molinos = publicGuides.find((g) => g.slug === "molinos-try-a-saltena-pastry-from-an-earthen-oven")!;
  assert.doesNotMatch(molinos.access, /12:30/);
  assert.equal(new URL(molinos.guideReview!.accessUrl).hostname, "linktr.ee");
});
