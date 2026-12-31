import { currentDiscovery } from "../src/lib/daily-discovery";
import test from "node:test";
import assert from "node:assert/strict";
import { getJournalArchive } from "../src/lib/journal-archive";
import { getJournalArticles, journalArticles } from "../src/lib/journal";
import { publicGuides } from "../src/lib/public-guides";
import { canPublishGuide } from "../src/lib/publication";
import { resolveCityChapters } from "../src/lib/city-chapters";
import { guideReviewHistory } from "../src/lib/guide-review-history";

const date = "2026-12-16";
const on = (day: string) =>
  publicGuides.filter((item) => canPublishGuide(item, day));

test("archive notes keep known URLs useful without republishing expired visit instructions", () => {
  const current = getJournalArticles(on(date), date);
  assert.equal(current.length, 12);
  assert.deepEqual(getJournalArchive(current, date), []);
  assert.deepEqual(getJournalArchive([], "2026-01-01"), []);
  const archive = getJournalArchive([], date);
  assert.deepEqual(
    archive.map((a) => a.slug),
    journalArticles.filter((a) => a.publishedOn <= date).map((a) => a.slug),
  );
  assert.equal(new Set(archive.map((a) => a.excerpt)).size, archive.length);
  for (const note of archive) {
    assert.deepEqual(Object.keys(note).sort(), [
      "excerpt",
      "publishedOn",
      "questions",
      "slug",
      "title",
    ]);
    assert.ok(note.excerpt.length > 160 && note.questions.length >= 3);
    assert.doesNotMatch(JSON.stringify(note), /https?:|\/experiences\/|[—;]/);
  }
  for (const story of current) {
    const remaining = getJournalArticles(
      on(date).filter((item) => item.slug !== story.leadGuide.slug),
      date,
    );
    assert.ok(!remaining.some((item) => item.slug === story.slug));
    const archived = getJournalArchive(remaining, date);
    assert.ok(archived.some((item) => item.slug === story.slug));
    assert.equal(remaining.length + archived.length, 12);
  }
});

test("December checks preserve history, uncover complete days and cannot extend themselves", () => {
  assert.equal(on("2026-12-04").length, 993);
  assert.equal(on("2026-12-12").length, 947);
  const items = on(date);
  // Four earlier checks were cut short after live access could not be verified.
  assert.ok(items.length >= 914);
  for (const slug of [
    "meet-the-largest-fish-on-its-terms",
    "taste-nice-in-a-hot-piece-of-socca",
    "walk-where-terere-is-everyday-language",
    "watch-the-body-tension-the-loom",
  ]) {
    assert.ok(on("2026-12-15").some((item) => item.slug === slug));
    assert.ok(!items.some((item) => item.slug === slug));
  }
  assert.equal(
    currentDiscovery(on("2026-12-18"), "2026-12-18")?.slug,
    "read-prague-through-a-movement",
  );
  assert.ok(resolveCityChapters(items, date).length >= 169);
  for (const guide of items.filter(
    (item) => item.guideReview?.checkedOn === date,
  )) {
    const review = guide.guideReview!;
    const prior = guideReviewHistory[guide.slug];
    assert.ok(prior?.length, guide.slug);
    assert.equal(
      new Set(prior.map((entry) => entry.checkedOn)).size,
      prior.length,
    );
    assert.ok(prior.every((entry) => entry.checkedOn < date));
    const next = new Date(Date.parse(review.reviewBy) + 86400000)
      .toISOString()
      .slice(0, 10);
    assert.equal(canPublishGuide(guide, next), false, guide.slug);
  }
  const tower = items.find((g) => g.slug === "the-weight-of-the-tower")!;
  const review = tower.guideReview!;
  assert.equal(
    review.accessUrl,
    "https://www.barcelona.cat/culturapopular/en/festivals/human-constructions/castells",
  );
  assert.equal(review.sources[0].url, review.accessUrl);
  assert.ok(
    review.sources.some(
      (source) => source.url === "https://castellscat.cat/en/schedule",
    ),
    "Keep the live calendar available without a fixed month",
  );
  assert.equal(canPublishGuide(tower, "2026-12-15"), false);
});
