import { DiscoveryPair } from "@/components/discovery-pair";
import { companion } from "@/lib/discovery-pairs";
import Link from "next/link";
import { RevealList } from "@/components/reveal-list";
import { DailyGuideLink } from "@/components/daily-guide-link";
import { notFound } from "next/navigation";
import {
  Photo,
  ImageCredit,
  ExperienceCard,
  SectionHeading,
  PageIntro,
} from "@/components/editorial";
import { ExperienceActions } from "@/components/passport-provider";
import { ShareButton } from "@/components/share-button";
import { CityChapterSection } from "@/components/city-chapter";
import { getExperiences } from "@/lib/data";
import { availableDiscoveries, editionDate } from "@/lib/daily-discovery";
import { resolveCityChapters } from "@/lib/city-chapters";
import { connectedExperiences } from "@/lib/catalog";
import { guideMediaFor } from "@/lib/media";
import { pageMetadata, SITE_ORIGIN, canonicalUrl } from "@/lib/seo";

type Props = { searchParams: Promise<{ date?: string | string[] }> };
export async function generateMetadata({ searchParams }: Props) {
  const { date } = await searchParams;
  const editions = availableDiscoveries(getExperiences());
  const edition =
    date === undefined
      ? editions.at(-1)
      : editions.find((edition) => edition.date === date);
  const metadata = pageMetadata(
    "Daily discovery",
    "One experience, a different way to see it and a practical next step. Explore EA's dated editorial discoveries and keep the ideas worth travelling for.",
    "/today",
    Boolean(date),
  );
  if (!edition?.item.image) return metadata;
  return {
    ...metadata,
    title: "Daily discovery",
    description: `Today's discovery in ${edition.item.place}: ${edition.item.summary}`,
    openGraph: {
      ...metadata.openGraph,
      title: edition.title,
      description: `Today's discovery in ${edition.item.place}: ${edition.item.summary}`,
      images: [
        { url: canonicalUrl(edition.item.image), alt: edition.item.imageAlt },
      ],
    },
    twitter: {
      ...metadata.twitter,
      title: edition.title,
      description: `Today's discovery in ${edition.item.place}: ${edition.item.summary}`,
      images: [canonicalUrl(edition.item.image)],
    },
  };
}

export default async function Today({ searchParams }: Props) {
  const { date } = await searchParams;
  const items = getExperiences();
  const today = new Date().toISOString().slice(0, 10);
  const editions = availableDiscoveries(items, today);
  const current =
    date === undefined
      ? editions.at(-1)
      : editions.find((edition) => edition.date === date);
  if (!current) notFound();
  const { item } = current;
  const media = guideMediaFor(item.id)!;
  const chapter = resolveCityChapters(items).find((chapter) =>
    chapter.stops.some((stop) => stop.slug === item.slug),
  );
  const duo = companion(item, items);
  const related = chapter || duo ? [] : connectedExperiences(item, items, 3);
  const previous = editions
    .filter((edition) => edition.date !== current.date)
    .reverse();
  return (
    <div className="wrap page-section daily-page">
      <PageIntro
        eyebrow={`${current.date === today ? "Daily discovery" : "From the discovery archive"} / ${editionDate(current.date)}`}
        title={current.title}
      >
        {current.planningNote && (
          <p className="daily-advisory">{current.planningNote}</p>
        )}
        <nav className="edition-nav" aria-label="Daily discoveries">
          {editions[editions.indexOf(current) - 1] && (
            <Link
              href={
                "/today?date=" + editions[editions.indexOf(current) - 1].date
              }
            >
              ← Previous day
            </Link>
          )}
          {current !== editions.at(-1) && (
            <Link href="/today">Latest discovery</Link>
          )}
          {previous.length > 0 && <a href="#past-days">Past days ↓</a>}
        </nav>
      </PageIntro>
      <article className="daily-feature">
        <div className="daily-photo">
          <DailyGuideLink
            className="daily-photo-link"
            guideSlug={item.slug}
            entry="photograph"
            aria-label={`Read ${item.title}`}
          >
            <Photo src={item.image!} alt={item.imageAlt} priority />
          </DailyGuideLink>
          <ImageCredit media={media} />
        </div>
        <div className="daily-story">
          <p className="eyebrow">
            {item.place} / {item.country}
          </p>
          <p className="daily-angle">{current.angle}</p>
          <div className="daily-notice">
            <h2>One thing to notice</h2>
            <p>{current.notice}</p>
          </div>
          <DailyGuideLink
            className="button button-dark daily-guide-action"
            guideSlug={item.slug}
            entry="guide_link"
          >
            Read the guide ↗
          </DailyGuideLink>
          <ExperienceActions item={item} />
        </div>
      </article>
      <div className="daily-question">
        <p className="eyebrow">A question to take with you</p>
        <h2>{current.question}</h2>
        <ShareButton
          title={current.title}
          text={`${current.question} An EA discovery for ${editionDate(current.date)}.`}
          url={`${SITE_ORIGIN}/today?date=${current.date}`}
          label="Send to someone curious"
        />
      </div>
      {duo && <DiscoveryPair pair={duo.pair} exclude={item.id} />}
      {chapter && !duo && (
        <CityChapterSection chapter={chapter} excludePhotoSlug={item.slug} />
      )}
      {related.length > 0 && (
        <section className="section">
          <SectionHeading
            eyebrow="Follow the curiosity"
            title="Where the idea leads next."
          />
          <div className="experience-grid">
            {related.map(({ item, label, href }) => (
              <div key={item.id}>
                <Link className="connection-label" href={href}>
                  {label} <span aria-hidden="true">↗</span>
                </Link>
                <ExperienceCard item={item} />
              </div>
            ))}
          </div>
        </section>
      )}
      <section
        id="past-days"
        className="discovery-archive"
        aria-labelledby="archive-title"
      >
        <SectionHeading
          eyebrow="Keep the thread"
          title="The discoveries so far."
          href="/new"
          link="See newly published guides"
        />
        <p id="archive-title" className="section-note">
          Explore earlier discoveries and share the ones you want to keep.
        </p>
        {previous.length ? (
          <RevealList
            className="archive-links"
            label="Show earlier discoveries"
          >
            {previous.map((edition) => {
              const archiveMedia = guideMediaFor(edition.item.id)!;
              const href = `/today?date=${edition.date}`;
              return (
                <article className="archive-card" key={edition.date}>
                  <div className="archive-card-image">
                    <Link href={href} tabIndex={-1} aria-hidden="true">
                      <Photo
                        src={archiveMedia.src}
                        alt=""
                        sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
                      />
                    </Link>
                    <ImageCredit preview media={archiveMedia} />
                  </div>
                  <Link className="archive-card-copy" href={href}>
                    <time dateTime={edition.date}>
                      {editionDate(edition.date)}
                    </time>
                    <h3>{edition.title}</h3>
                    <span>{edition.item.place} ↗</span>
                  </Link>
                </article>
              );
            })}
          </RevealList>
        ) : (
          <p className="section-note">
            This is the first edition. The archive will grow as the next dated
            discoveries appear.
          </p>
        )}
        {current.date !== editions.at(-1)?.date && (
          <Link href="/today" className="text-link">
            Back to the latest discovery ↗
          </Link>
        )}
      </section>
    </div>
  );
}
