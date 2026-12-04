import Link from "next/link";
import { ExperienceCard, PageIntro } from "@/components/editorial";
import { getExperiences } from "@/lib/data";
import { publishedReleases } from "@/lib/releases";
import { isDiscoverable, pageMetadata } from "@/lib/seo";
import { toCardExperience } from "@/lib/catalog-projections";
import { NewGuideBrowser } from "@/components/new-guide-browser";
import { editionDate } from "@/lib/daily-discovery";
import { browseInterests, matchesInterest } from "@/lib/catalog";
import { firstVerifiedOn } from "@/lib/guide-review-history";

const spotlightOrder = [
  "watch-rio-build-the-parade-before-carnaval",
  "let-the-delta-decide-the-route",
  "begin-haida-gwaii-with-haida-voices",
  "meet-the-wine-below-the-cellar-floor",
  "roast-the-cup-on-kilimanjaros-slopes",
  "stand-where-the-sound-system-does-the-talking",
  "let-the-lateen-sail-read-lamus-water",
  "climb-without-making-the-mountain-yours",
  "read-nubia-before-the-sail-opens",
];
const reviewSpotlights = new Set([
  "paddle-below-waterlands-low-bridges",
  "lift-a-pattern-from-the-water",
  "watch-a-stage-made-of-water",
]);

function orderRelease<
  T extends Parameters<typeof matchesInterest>[0] & { slug: string },
>(guides: T[]) {
  const rank = new Map(spotlightOrder.map((slug, index) => [slug, index]));
  const ordered = [...guides].sort(
    (a, b) =>
      (rank.get(a.slug) ?? Number.MAX_SAFE_INTEGER) -
      (rank.get(b.slug) ?? Number.MAX_SAFE_INTEGER),
  );
  const first: T[] = [];
  const interests = new Set<string>();
  for (const guide of ordered) {
    const interest = browseInterests.find((entry) =>
      matchesInterest(guide, entry),
    )?.slug;
    if (!interest || interests.has(interest)) continue;
    first.push(guide);
    interests.add(interest);
    if (first.length === 3) break;
  }
  return [...first, ...ordered.filter((guide) => !first.includes(guide))];
}

export const metadata = pageMetadata(
  "New guides",
  "The latest published Experience Authority guides, grouped by their actual release date. New ways into familiar places, with sources and practical access details.",
  "/new",
);
export default function NewGuides() {
  const experiences = getExperiences();
  const today = new Date().toISOString().slice(0, 10);
  const releases = publishedReleases(experiences, today);
  const entries = releases.flatMap((release) =>
    orderRelease(release.guides).map((item) => ({ item, date: release.date })),
  );
  const recentFrom = new Date(Date.parse(today) - 14 * 86_400_000)
    .toISOString()
    .slice(0, 10);
  const recentlyChecked: typeof experiences = [];
  const countries = new Set<string>();
  const fields = new Set<string>();
  const reviewed = experiences
    .filter((item) => item.guideReview && isDiscoverable(item))
    .sort(
      (a, b) =>
        b.guideReview!.checkedOn.localeCompare(a.guideReview!.checkedOn) ||
        Number(reviewSpotlights.has(b.slug)) -
          Number(reviewSpotlights.has(a.slug)),
    );
  for (const item of reviewed) {
    const checkedOn = item.guideReview!.checkedOn;
    if (checkedOn < recentFrom) break;
    if (
      firstVerifiedOn(item) >= checkedOn ||
      countries.has(item.countrySlug) ||
      fields.has(item.field)
    )
      continue;
    recentlyChecked.push(item);
    countries.add(item.countrySlug);
    fields.add(item.field);
    if (recentlyChecked.length === 3) break;
  }
  return (
    <div className="wrap page-section new-guides-page">
      <PageIntro eyebrow="Fresh ways into a place" title="New discoveries.">
        <p>
          Browse the latest edition or explore the archive by place and
          interest.{" "}
          <Link className="text-link" href="/today">
            Daily discovery ↗
          </Link>
          {recentlyChecked.length > 0 && (
            <>
              {" · "}
              <a className="text-link" href="#recently-checked">
                Recently checked ↓
              </a>
            </>
          )}
        </p>
      </PageIntro>
      <NewGuideBrowser
        today={today}
        reviewedPlaces={reviewed
          .filter((item) => {
            const checkedOn = item.guideReview!.checkedOn;
            return checkedOn >= recentFrom && firstVerifiedOn(item) < checkedOn;
          })
          .map(({ id, slug, title, countrySlug, regionSlug }) => ({
            id,
            slug,
            title,
            countrySlug,
            regionSlug,
          }))}
        allPlaces={experiences.map(({ id, countrySlug, regionSlug }) => ({
          id,
          countrySlug,
          regionSlug,
        }))}
        items={entries.map(({ item, date }) => ({
          ...toCardExperience(item),
          date,
        }))}
      />
      <p className="section-note">
        This release log starts with the 12 September 2026 edition. Earlier
        guides remain in Compass. A source check is not counted as a new
        publication.
      </p>
      <Link href="/explore" className="text-link">
        Browse all guides ↗
      </Link>
      {recentlyChecked.length > 0 && (
        <section
          className="section"
          id="recently-checked"
          aria-labelledby="recently-checked-heading"
        >
          <div className="section-heading">
            <h2 id="recently-checked-heading">Recently checked</h2>
          </div>
          <p className="section-note">
            Existing guides with fresh checks on access and practical details.
          </p>
          <div className="experience-grid">
            {recentlyChecked.map((item) => (
              <div key={item.id}>
                <p className="eyebrow">
                  Sources checked{" "}
                  <time dateTime={item.guideReview!.checkedOn}>
                    {editionDate(item.guideReview!.checkedOn)}
                  </time>
                </p>
                <ExperienceCard item={item} />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
