import { LocalNote } from "@/components/local-note";
import { companion } from "@/lib/discovery-pairs";
import { ViewTransition } from "react";
import Link from "next/link";
import { visitAccess } from "@/lib/visit-access";
import { guidePhotoSizes } from "@/lib/image-sizing";
import { notFound } from "next/navigation";
import { LockKeyhole } from "lucide-react";
import { ExperienceActions } from "@/components/passport-provider";
import {
  ExperienceCard,
  GuideArt,
  ImageCredit,
  PageIntro,
  Photo,
  SectionHeading,
  StatusBadge,
} from "@/components/editorial";
import {
  getExperience,
  getExperiences,
  getExpiredGuideLocation,
} from "@/lib/data";
import { compassReturnHref, finderUrl } from "@/lib/experience-finder";
import { guideMediaFor } from "@/lib/media";
import { PhotoViewer } from "@/components/photo-viewer";
import { ShareButton } from "@/components/share-button";
import { SaveJourney } from "@/components/save-journey";
import { StructuredData } from "@/components/structured-data";
import {
  browseInterests,
  matchesInterest,
  connectedExperiences,
  regionDisplayName,
} from "@/lib/catalog";
import { resolveCityChapters, chapterHref } from "@/lib/city-chapters";
import { chapterStartingPoints } from "@/lib/chapter-starting-points";
import {
  pageMetadata,
  isDiscoverable,
  canonicalUrl,
  guideStructuredData,
} from "@/lib/seo";
type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ from?: string | string[] }>;
};
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = getExperience(slug);
  if (!item) {
    if (!getExpiredGuideLocation(slug)) notFound();
    return pageMetadata(
      "Guide due for review",
      "This guide’s source check has expired. Find current guides from Experience Authority.",
      `/experiences/${encodeURIComponent(slug)}`,
      true,
    );
  }
  const protectedStory = item.status === "protected_visibility";
  const metadata = pageMetadata(
    protectedStory ? "A protected story" : item.title,
    protectedStory
      ? "Some stories require limited visibility. No location, holder or access details are shared here."
      : item.summary,
    `/experiences/${encodeURIComponent(item.slug)}`,
    !isDiscoverable(item),
  );
  const media = !protectedStory && guideMediaFor(item.id);
  if (!media) return metadata;
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      images: [{ url: canonicalUrl(media.src), alt: media.alt }],
    },
    twitter: {
      ...metadata.twitter,
      card: "summary_large_image" as const,
      images: [{ url: canonicalUrl(media.src), alt: media.alt }],
    },
  };
}
const photoContext: Readonly<Record<string, string>> = {
  "a-bowl-of-attention": "Tea preparation · context photograph",
  "london-lee-valley-track-cycling-taster": "Six Day London · 2016 race",
  "coil-the-lowcountry-one-stitch-at-a-time":
    "Charleston City Market · craft context",
  "hear-the-drum-after-sunset": "Moutya · daytime performance",
  "stay-until-the-desert-loses-its-colour": "Wadi Rum · landscape view",
};

function ExpiredGuide({
  location,
}: {
  location: NonNullable<ReturnType<typeof getExpiredGuideLocation>>;
}) {
  const countryGuides = getExperiences().filter(
    (item) => item.countrySlug === location.countrySlug && isDiscoverable(item),
  );
  const localGuides = countryGuides.filter(
    (item) => item.regionSlug === location.regionSlug,
  );
  const alternatives = (localGuides.length > 0 ? localGuides : countryGuides)
    .sort(
      (a, b) =>
        Number(b.field === location.field) - Number(a.field === location.field),
    )
    .slice(0, 3);
  const placeName =
    localGuides.length > 0
      ? regionDisplayName(
          location.countrySlug,
          location.regionSlug,
          localGuides[0].place,
        )
      : location.country;
  const browseHref =
    countryGuides.length > 0
      ? finderUrl({
          place: location.countrySlug,
          ...(localGuides.length > 0 && { region: location.regionSlug }),
        })
      : "/explore";
  return (
    <div className="wrap page-section guide-review-pause">
      <PageIntro
        eyebrow="Catalogue update"
        title="This guide is due for a source check."
      >
        <p>
          Access information has expired. You can still plan with currently
          published guides.
        </p>
        <Link className="button button-dark" href={browseHref}>
          {countryGuides.length > 0 ? `Explore ${placeName}` : "Open Compass"}
        </Link>
      </PageIntro>
      {alternatives.length > 0 && (
        <section className="section">
          <SectionHeading title="Current guides" />
          <div className="experience-grid">
            {alternatives.map((item) => (
              <ExperienceCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default async function Experience({ params, searchParams }: Props) {
  const { slug } = await params;
  const item = getExperience(slug);
  if (!item) {
    const location = getExpiredGuideLocation(slug);
    if (!location) notFound();
    return <ExpiredGuide location={location} />;
  }
  const { from } = await searchParams;
  const destinationHref =
    typeof from === "string" &&
    /^\/places\/[a-z0-9-]+(?:\/[a-z0-9-]+)?(?:\?[a-z0-9&=-]+)?#local-guides$/.test(
      from,
    )
      ? from
      : undefined;
  const homeHref =
    typeof from === "string" &&
    /^(?:\/(?:\?interest=[a-z0-9-]+(?:&shown=(?:6|9))?|\?shown=(?:6|9))?#find-experiences(?:-[1-9])?|\/#home-title)$/.test(
      from,
    )
      ? from
      : undefined;
  const compassHref = compassReturnHref(from) || "/explore";
  const accessFact = visitAccess(item);
  const media = guideMediaFor(item.id);
  const interest = browseInterests.find((entry) =>
    matchesInterest(item, entry),
  );
  const duo = companion(item, getExperiences());
  const connections = duo
    ? [
        ...connectedExperiences(item, [duo.item]),
        ...connectedExperiences(
          item,
          getExperiences().filter((other) => other.id !== duo.item.id),
          2,
        ),
      ]
    : connectedExperiences(item, getExperiences());
  const chapter = resolveCityChapters(getExperiences()).find((chapter) =>
    chapter.stops.some((stop) => stop.slug === item.slug),
  );
  const structuredData = guideStructuredData(item);
  const localSection =
    item.regionSlug && connections.every((c) => c.scope === "same_area")
      ? connections[0]
      : undefined;
  return (
    <div className="experience-page">
      {structuredData && <StructuredData data={structuredData} />}
      <div className="detail-toolbar wrap">
        <nav aria-label="Breadcrumb">
          {homeHref ? (
            <Link href={homeHref}>← Back to Home</Link>
          ) : destinationHref ? (
            <a href={destinationHref}>← Back to destination</a>
          ) : (
            <Link href={compassHref}>
              {compassHref === "/explore"
                ? "← Back to Compass"
                : "← Back to results"}
            </Link>
          )}
        </nav>
        <div className="detail-toolbar-actions">
          <ShareButton
            title={`${item.title} | Experience Authority`}
            text={item.summary}
            url={`https://experienceauthority.com/experiences/${item.slug}`}
          />
        </div>
      </div>
      <section
        className="prototype-detail-hero"
        aria-labelledby="experience-title"
      >
        <figure className="prototype-detail-photo">
          {item.image ? (
            <ViewTransition
              name={`ea-guide-photo-${item.slug}`}
              default="none"
              share="ea-guide-photo"
            >
              <Photo
                src={item.image}
                alt={item.imageAlt}
                priority
                className={`photo-${item.id}`}
                sizes={guidePhotoSizes(item.image)}
              />
            </ViewTransition>
          ) : item.status === "public_guide" ? (
            <GuideArt item={item} />
          ) : (
            <div className="protected-art">
              <LockKeyhole size={55} strokeWidth={1} />
              <span>
                {item.status === "protected_visibility"
                  ? "Visibility is not an invitation."
                  : "An experience concept. Not a verified listing."}
              </span>
            </div>
          )}
          {media && <PhotoViewer media={media} />}
          {media && (
            <figcaption className="guide-photo-caption">
              {photoContext[item.slug] && (
                <span className="context-photo-label">
                  {photoContext[item.slug]}
                </span>
              )}
              <ImageCredit media={media} />
            </figcaption>
          )}
        </figure>
        <header className="prototype-detail-copy">
          <div className="prototype-detail-kicker">
            <Link href={`/explore?interest=${interest?.slug || ""}`}>
              {interest?.name || item.field}
            </Link>
            <span aria-hidden="true">/</span>
            <span>{item.countrySlug ? item.country : "Protected story"}</span>
          </div>
          <h1 id="experience-title">{item.title}</h1>
          <p className="prototype-detail-summary">{item.summary}</p>
          {item.guideReview && (
            <div className="detail-start-actions">
              <ExperienceActions item={item} guidePrimary />
            </div>
          )}
          <dl className="prototype-detail-facts">
            <div>
              <dt>Place</dt>
              <dd>
                {item.place}
                {item.countrySlug && `, ${item.country}`}
              </dd>
            </div>
            <div>
              <dt>{accessFact || item.guideReview ? "Entry" : "EA edition"}</dt>
              <dd>
                {accessFact ? (
                  <a
                    href={accessFact.source}
                    className="visit-source"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {accessFact.label} ↗
                    <span className="sr-only">
                      {" "}
                      (opens source in a new tab)
                    </span>
                  </a>
                ) : item.guideReview ? (
                  <a
                    className="visit-source"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={item.guideReview.accessUrl}
                  >
                    Visitor information ↗
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <StatusBadge status={item.status} demo={item.demo} />
                )}
              </dd>
            </div>
            <div className="prototype-detail-time">
              <dt>Time needed</dt>
              <dd>{item.duration}</dd>
            </div>
          </dl>
        </header>
      </section>
      <div className="wrap">
        {item.demo ? (
          <div className="demo-callout">
            <strong>Design preview. Fictional experience.</strong> Status labels
            demonstrate the interface, not real access. Do not plan a visit
            using this page.
          </div>
        ) : item.guideReview ? (
          <aside
            className="guide-disclosure"
            aria-labelledby="guide-provenance"
          >
            <div className="guide-disclosure-intro">
              <span className="guide-disclosure-slash" aria-hidden="true" />
              <div className="guide-disclosure-copy">
                <p id="guide-provenance" className="guide-disclosure-label">
                  About this guide
                </p>
                <p>
                  <strong>Independent public-source guide.</strong> No EA visit,
                  local validation or provider partnership. Checked{" "}
                  <time dateTime={item.guideReview.checkedOn}>
                    {new Intl.DateTimeFormat("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      timeZone: "UTC",
                    }).format(
                      new Date(item.guideReview.checkedOn + "T12:00:00Z"),
                    )}
                  </time>
                  .
                </p>
              </div>
            </div>
            <a href="#sources" className="text-link">
              Sources & scope <span aria-hidden="true">↘</span>
            </a>
          </aside>
        ) : null}
        <nav className="guide-section-nav" aria-label="In this guide">
          <a href="#the-experience">The experience</a>
          <a href="#before-you-go">Before you go</a>
          {item.rootedness !== item.summary && <a href="#why-here">Why here</a>}
          {accessFact &&
            item.guideReview &&
            accessFact.source !== item.guideReview.accessUrl && (
              <a
                className="guide-official text-link"
                href={item.guideReview.accessUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visitor information ↗
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
        </nav>
        <div className="detail-layout">
          <article>
            <section className="story-section" id="the-experience">
              <h2>What to notice</h2>
              <p>{item.kernel}</p>
            </section>
            <section className="story-section" id="before-you-go">
              <h2>Before you go</h2>
              <p>{item.responsibility}</p>
              {item.guideReview && (
                <div className="detail-decision-band" id="practical-fit">
                  <div>
                    <span>How you take part</span>
                    <p>{item.participation}</p>
                  </div>
                  <div>
                    <span>Access and booking</span>
                    <p>{item.access}</p>
                  </div>
                </div>
              )}
            </section>
            <LocalNote slug={item.slug} />
            {duo && (
              <div className="local-pair-save" id="local-pair">
                <div>
                  <p className="eyebrow">
                    Two sides of {duo.pair.city}
                    {duo.pair.secondDay === 2 && " · Two days"}
                  </p>
                  <h2>{duo.line}</h2>
                  <p>{duo.pair.tip}</p>
                  <p>
                    <Link
                      className="text-link"
                      href={`/experiences/${duo.item.slug}`}
                    >
                      {duo.item.title} ↗
                    </Link>
                  </p>
                </div>
                <SaveJourney
                  secondDay={duo.pair.secondDay}
                  ids={duo.pair.stops.map((s) => s.id)}
                />
              </div>
            )}
            {item.rootedness !== item.summary && (
              <section className="story-section" id="why-here">
                <h2>Why here</h2>
                <p>{item.rootedness}</p>
              </section>
            )}
            {item.shift !== item.summary && item.shift !== item.rootedness && (
              <details className="story-section">
                <summary>What might stay with you</summary>
                <p>{item.shift}</p>
                {item.humanReturn !== item.kernel && <p>{item.humanReturn}</p>}
              </details>
            )}

            <section className="story-section">
              <h2>What we know. What we don’t.</h2>
              <p>{item.evidence}</p>
              {item.demo && (
                <p>
                  No local reviewer, holder, source-based assessment or
                  validation date has been assigned. A live entry requires all
                  relevant checks before publication.
                </p>
              )}
            </section>
            {item.guideReview && (
              <section className="story-section source-section" id="sources">
                <h2>Sources and checks</h2>
                <p>
                  Public sources checked{" "}
                  <time dateTime={item.guideReview.checkedOn}>
                    {new Intl.DateTimeFormat("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      timeZone: "UTC",
                    }).format(new Date(item.guideReview.checkedOn))}
                  </time>
                  . This date records a desk check, not a visit. Sources from
                  the same organisation are not independent corroboration.
                </p>
                <ol className="source-list">
                  {item.guideReview.sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {source.title} <span aria-hidden="true">↗</span>
                        <span className="sr-only"> (opens a new tab)</span>
                      </a>
                      {![
                        item.summary,
                        item.rootedness,
                        item.kernel,
                        item.access,
                        item.access + " " + item.responsibility,
                      ].includes(source.note) && <p>{source.note}</p>}
                    </li>
                  ))}
                </ol>
                <div className="correction-inline">
                  <div>
                    <strong>Spotted something we should revisit?</strong>
                    <p>
                      A changed programme, a missing detail or a photo concern
                      helps us keep this guide useful.
                    </p>
                  </div>
                  <Link
                    className="text-link"
                    href={`/corrections?experience=${item.slug}`}
                  >
                    Suggest a correction <span aria-hidden="true">↗</span>
                  </Link>
                </div>
                <p className="small-note">
                  An official public offer is not guaranteed availability.
                  Please recheck before travelling.{" "}
                  <Link href="/method" className="text-link">
                    Our method ↗
                  </Link>
                </p>
              </section>
            )}
          </article>
          <aside className="fact-panel">
            <h2>Plan your visit</h2>
            <p>{item.duration}</p>
            {item.guideReview ? (
              <>
                <a
                  className="button official-access"
                  href={item.guideReview.accessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visitor information <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens a new tab)</span>
                </a>
                <Link
                  className="text-link"
                  href={`/plan?add=${encodeURIComponent(item.id)}`}
                >
                  Open in planner →
                </Link>
              </>
            ) : (
              <p>{item.access}</p>
            )}
          </aside>
        </div>
        <section className="section">
          <SectionHeading
            title={localSection?.label ?? "Where next?"}
            href={localSection?.href ?? "/explore"}
            link={localSection ? "All local guides" : "Explore all"}
          />
          <div className="experience-grid connected-experience-grid">
            {connections.map(({ item: entry, label, href }, index) => (
              <div className="connected-experience" key={entry.id}>
                {!localSection && (
                  <Link className="connection-label" href={href}>
                    {label} <span aria-hidden="true">↗</span>
                  </Link>
                )}
                <ExperienceCard item={entry} index={index} />
                {chapter?.stops.find((stop) => stop.slug === entry.slug)
                  ?.why && (
                  <p className="connection-reason">
                    {chapterStartingPoints(chapter).find(
                      (choice) => choice.slug === entry.slug,
                    )?.note ||
                      chapter.stops.find((stop) => stop.slug === entry.slug)!
                        .why}
                  </p>
                )}
              </div>
            ))}
          </div>
          {chapter && (
            <p className="chapter-jumps">
              <Link
                className="button button-dark"
                href={`/plan?chapter=${chapter.slug}`}
              >
                Choose a starting point for {chapter.name} ↗
              </Link>
              <a className="text-link" href={chapterHref(chapter)}>
                See how to combine {chapter.name} experiences ↗
              </a>
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
