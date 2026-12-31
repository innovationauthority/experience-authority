import { releaseRows } from "@/lib/release-rows";
import Link from "next/link";
import { ExperienceCard, PageIntro } from "@/components/editorial";
import { getExperiences } from "@/lib/data";
import { isDiscoverable, pageMetadata } from "@/lib/seo";
import { NewGuideBrowser } from "@/components/new-guide-browser";
import { editionDate } from "@/lib/daily-discovery";
import { firstVerifiedOn } from "@/lib/guide-review-history";

const reviewSpotlights = new Set([
  "paddle-below-waterlands-low-bridges",
  "lift-a-pattern-from-the-water",
  "watch-a-stage-made-of-water",
]);

export const metadata = pageMetadata(
  "New guides",
  "The latest published Experience Authority guides, grouped by their actual release date. New ways into familiar places, with sources and practical access details.",
  "/new",
);
export default function NewGuides() {
  const experiences = getExperiences();
  const today = new Date().toISOString().slice(0, 10);
  const { rows, latest: lead, count } = releaseRows(experiences, today);
  const listed = new Set(rows.map(([row]) => row[1] ?? row[0]));
  const recentFrom = new Date(Date.parse(today) - 14 * 86_400_000)
    .toISOString()
    .slice(0, 10);
  // Keep the latest edition and the source-review highlights distinct.
  const latest = new Set(lead?.guides.map((guide) => guide.slug));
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
      latest.has(item.slug) ||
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
    <div className="wrap page-section index-edition new-guides-page">
      <PageIntro eyebrow="From the editors" title="New guides">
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
        allPlaces={experiences
          .filter((item) => !listed.has(item.id))
          .map(({ id, countrySlug, regionSlug }) => ({
            id,
            countrySlug,
            regionSlug,
          }))}
        rows={rows}
        releaseCount={count}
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
