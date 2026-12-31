import { photoFocus } from "@/lib/photo-focus";
import { imageSource } from "@/lib/image-revisions";
import { DiscoveryPair } from "@/components/discovery-pair";
import { dailyPair, companion } from "@/lib/discovery-pairs";
import { connection } from "next/server";
import { fitsHour } from "@/lib/visit-time";
import Link from "next/link";
import { portraitDestinations, type CityCard } from "@/lib/city-photography";
import { ArrowRight } from "lucide-react";
import { ImageCredit, Photo } from "@/components/editorial";
import {
  HomeBrowse,
  type FrontCard,
  type HomeBrowseGroup,
} from "@/components/home-browse";
import { HomeHero } from "@/components/home-hero";
import { FrontShortcuts, PassportReturn } from "@/components/passport-return";
import {
  browseInterests as interests,
  type PublicExperience,
} from "@/lib/catalog";
import { toCardExperience } from "@/lib/catalog-projections";
import {
  curateHome,
  orderExperienceDirectory,
  selectHomeHero,
} from "@/lib/home-curation";
import { allHomeCovers as homeCovers } from "@/lib/home-covers";
import { guideMediaFor } from "@/lib/media";
import { publishedEditorialPathways as editorialPathways } from "@/lib/editorial-pathways";
import { getExperiences } from "@/lib/data";
import { getJournalArticles } from "@/lib/journal";
import { currentDiscovery } from "@/lib/daily-discovery";
import {
  chapterHref,
  chapterDestinationCount,
  resolveCityChapters,
} from "@/lib/city-chapters";
import {
  selectHomeEdit,
  selectFrontPicks,
  selectHomeDay,
  rotatingCities,
  homeInterestCoverSlugs,
  homeInterestPicks,
} from "@/lib/home-edit";
import { isDiscoverable, pageMetadata, SITE_DESCRIPTION } from "@/lib/seo";

export const metadata = {
  ...pageMetadata(
    "Experience Authority | Experience the world from within.",
    SITE_DESCRIPTION,
    "/",
  ),
  title: {
    absolute: "Experience Authority | Experience the world from within.",
  },
};

function frontCard(item: PublicExperience): FrontCard {
  const { id, slug, title, place, category, media, image, planning } =
    toCardExperience(item);
  return {
    id,
    slug,
    title,
    place: place.split(",")[0],
    category,
    planning,
    media,
    image: image ? imageSource(image) : null,
    focus: image ? photoFocus[image] : undefined,
  };
}

// A deployment has one public editorial selection per UTC day. Keep only
// the prepared data here. Search, Passport and the response nonce stay request-specific.
function prepareEdition(today: string) {
  const experiences = getExperiences();
  const chapters = resolveCityChapters(experiences);
  const day = selectHomeDay(chapters, today);
  const dayPhoto = day && guideMediaFor(day.photoItem.id);
  const discovery = currentDiscovery(experiences, today);
  const discoveryMedia = discovery && guideMediaFor(discovery.item.id);
  const used = new Set<string>();
  const free = (item: PublicExperience) =>
    Boolean(item.image && !used.has(item.image) && guideMediaFor(item.id));
  const reserve = (item: PublicExperience) => {
    if (item.image) used.add(item.image);
  };
  day?.chapter.stops.forEach((stop) => reserve(stop.item));
  const showDiscovery = discovery && discoveryMedia && free(discovery.item);
  if (showDiscovery) reserve(discovery.item);

  const [lead, ...companions] = selectHomeHero(experiences.filter(free), today);
  const cover = homeCovers.find((row) => row.slug === lead?.slug);
  if (lead) reserve(lead);
  companions.forEach(reserve);
  // Reserve the illustrated companion before choosing the other front-page images.
  const relatedStop = lead && companion(lead, experiences);
  const localPair =
    relatedStop && free(relatedStop.item) ? relatedStop : undefined;
  if (localPair) reserve(localPair.item);
  const duo = dailyPair(experiences, today, free);
  duo?.stops.forEach(reserve);

  const portraits = portraitDestinations(experiences.filter(isDiscoverable));
  const offset =
    Math.floor(Date.parse(today) / 86400000) % Math.max(1, portraits.length);
  const order = [...portraits.slice(offset), ...portraits.slice(0, offset)];
  const cityCards: CityCard[] = [];
  const bySlug = new Map(experiences.map((item) => [item.slug, item]));
  const frontPlaces = new Set(
    [
      lead,
      ...companions,
      day?.photoItem,
      discovery?.item,
      ...(duo?.stops ?? []),
    ].flatMap((item) =>
      item ? [item.countrySlug + "/" + item.regionSlug] : [],
    ),
  );
  function placeIsFree(chapter: CityCard["chapter"]) {
    return chapter.regions.every(
      (region) => !frontPlaces.has(chapter.country + "/" + region),
    );
  }
  function addCity(card: CityCard) {
    cityCards.push(card);
    for (const region of card.chapter.regions)
      frontPlaces.add(card.chapter.country + "/" + region);
  }
  // Show one dedicated city portrait beside photographs from two complete local days.
  for (const city of order) {
    if (placeIsFree(city.chapter)) {
      addCity(city);
      break;
    }
  }
  for (const { chapter, photo } of rotatingCities(chapters, today)) {
    if (cityCards.length === 3) break;
    if (!placeIsFree(chapter) || !free(photo)) continue;
    const media = guideMediaFor(photo.id);
    if (!media) continue;
    reserve(photo);
    addCity({
      chapter,
      media,
      count: chapterDestinationCount(chapter, experiences),
    });
  }
  for (const city of order) {
    if (cityCards.length === 3) break;
    if (placeIsFree(city.chapter)) addCity(city);
  }
  for (const chapter of chapters) {
    if (cityCards.length === 3) break;
    if (!placeIsFree(chapter)) continue;
    const item = chapter.stops.map((stop) => stop.item).find(free);
    const media = item && guideMediaFor(item.id);
    if (!item || !media) continue;
    reserve(item);
    addCity({
      chapter,
      media,
      count: chapterDestinationCount(chapter, experiences),
    });
  }

  // Keep the guide searchable for advance planning, but lead with a nearer outing.
  const inSeason = (item: PublicExperience) =>
    item.slug !== "auckland-hear-a-hall-change-colour-with-one-organ-stop" ||
    today >= "2027-05-01";
  const edit = selectHomeEdit(experiences.filter(inSeason), today, [], used);
  const extraCovers = homeInterestCoverSlugs.flatMap((slug) => {
    const item = bySlug.get(slug);
    return item && free(item) ? [item] : [];
  });
  const picks = selectFrontPicks(
    lead,
    companions,
    [...edit, ...extraCovers].filter(inSeason),
    frontPlaces,
  );
  picks.forEach(reserve);
  const { homePathways } = curateHome(
    experiences.filter((item) => free(item) && !edit.includes(item)),
    editorialPathways,
    lead ? [lead, ...companions] : [],
    today,
    [...used, ...edit.flatMap((item) => item.image ?? [])],
  );
  for (const { item } of homePathways) reserve(item);
  // Rotate a separate reading slot without repeating any of the day's photographs.
  const stories = getJournalArticles(experiences).filter(
    (article) => !used.has(article.media.src),
  );
  const story = stories.length
    ? stories[Math.floor(Date.parse(today) / 86400000) % stories.length]
    : undefined;
  if (story) used.add(story.media.src);
  const pool: PublicExperience[] = [];
  const seen = new Set<string>();
  for (const item of [
    ...extraCovers,
    ...picks,
    ...orderExperienceDirectory(experiences, today),
  ]) {
    if (
      !item.image ||
      !inSeason(item) ||
      seen.has(item.image) ||
      (!picks.includes(item) && !free(item))
    )
      continue;
    pool.push(item);
    seen.add(item.image);
  }
  function card(item: PublicExperience) {
    const prepared = frontCard(item);
    const related = cover?.related.find((entry) => entry.slug === item.slug);
    return related ? { ...prepared, title: related.title } : prepared;
  }
  const groups: HomeBrowseGroup[] = [
    {
      slug: "edit",
      name: "Editor’s picks",
      href: "/explore",
      items: picks.map(card),
    },
    ...interests.map((interest) => ({
      slug: interest.slug,
      name: interest.name,
      href: "/explore?interest=" + interest.slug,
      items: homeInterestPicks(pool, interest, today).map(card),
    })),
  ].filter((group) => group.items.length > 0);

  const sameDay =
    lead &&
    chapters.find((c) => c.stops.some((stop) => stop.item.id === lead.id));
  const localPlan =
    lead?.countrySlug && lead.regionSlug && lead.guideReview
      ? sameDay
        ? "/plan?chapter=" + encodeURIComponent(sameDay.slug)
        : "/plan?destination=" +
          encodeURIComponent(lead.countrySlug + "/" + lead.regionSlug)
      : undefined;
  return {
    lead,
    localPlan,
    localPair,
    discovery,
    groups,
    duo,
    day,
    dayPhoto,
    cityCards,
    story,
    homePathways,
    shortVisits: experiences.some((item) => fitsHour(item.slug)),
  };
}
let edition:
  { date: string; data: ReturnType<typeof prepareEdition> } | undefined;
export default async function Home() {
  await connection();
  const today = new Date().toISOString().slice(0, 10);
  if (edition?.date !== today)
    edition = { date: today, data: prepareEdition(today) };
  const {
    lead,
    localPlan,
    localPair,
    discovery,
    groups,
    duo,
    day,
    dayPhoto,
    cityCards,
    story,
    homePathways,
    shortVisits,
  } = edition.data;
  return (
    <div className="front-page front-width">
      <HomeHero item={lead} planHref={localPlan} companion={localPair?.item} />
      <FrontShortcuts
        title={discovery?.brief ?? discovery?.title}
        date={discovery?.date}
        today={
          discovery?.date === today
            ? discovery.item.place.split(",")[0]
            : undefined
        }
      />
      <HomeBrowse groups={groups} shortVisits={shortVisits} />
      {duo && <DiscoveryPair pair={duo} />}
      {day && dayPhoto && (
        <section
          className="front-day front-section"
          aria-labelledby="front-day-title"
        >
          <figure className="front-visual">
            <Link
              className="front-photo"
              href={`/plan?chapter=${day.slug}#main`}
              aria-label={`Open a day in ${day.chapter.name}`}
            >
              <Photo
                src={dayPhoto.src}
                alt={dayPhoto.alt}
                sizes="(max-width:740px) 94vw, 48vw"
              />
            </Link>
            <ImageCredit preview media={dayPhoto} />
          </figure>
          <div className="front-day-copy">
            <div className="front-kicker">
              <strong>One day</strong>
              <span>{day.chapter.name}</span>
            </div>
            <h2 id="front-day-title">
              <Link href={`/plan?chapter=${day.slug}#main`}>{day.title}</Link>
            </h2>
            <p>{day.chapter.intro}</p>
            <ol>
              {day.chapter.stops.map((stop, index) => (
                <li key={stop.slug}>
                  <Link href={"/experiences/" + stop.slug}>
                    <span aria-hidden="true">0{index + 1}</span>{" "}
                    {day.labels[index]}
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ol>
            <Link
              className="front-link"
              href={`/plan?chapter=${day.slug}#main`}
            >
              See the plan <ArrowRight size={22} aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}
      {cityCards.length > 0 && (
        <section
          className="front-section front-cities"
          aria-labelledby="front-cities"
        >
          <div className="front-heading">
            <h2 id="front-cities">Explore by city</h2>
            <Link className="front-link" href="/places">
              All destinations <ArrowRight size={19} aria-hidden="true" />
            </Link>
          </div>
          <div className="front-city-grid">
            {cityCards.map(({ chapter, media, count }) => {
              const href = chapterHref(chapter).split("#")[0];
              return (
                <article key={chapter.slug}>
                  <figure className="front-visual">
                    <Link
                      className="front-photo"
                      href={href}
                      aria-label={`Explore ${chapter.name}`}
                    >
                      <Photo
                        src={media.src}
                        position={media.position}
                        alt={media.alt}
                        sizes="(max-width:740px) 40vw, 31vw"
                      />
                    </Link>
                    <ImageCredit preview media={media} />
                  </figure>
                  <div className="front-city-copy">
                    <h3>
                      <Link href={href}>{chapter.name}</Link>
                    </h3>
                    <span>
                      {count} {count === 1 ? "experience" : "experiences"}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
      {story && (
        <section
          className="front-section front-today"
          aria-labelledby="front-reading"
        >
          <figure className="front-visual">
            <Link
              href={"/journal/" + story.slug}
              className="front-photo"
              aria-label={"Read " + story.title}
            >
              <Photo
                src={story.media.src}
                alt={story.media.alt}
                sizes="(max-width:740px) 40vw, 31vw"
              />
            </Link>
            <ImageCredit preview media={story.media} />
          </figure>
          <div>
            <div className="front-kicker">
              <strong>Journal</strong>{" "}
              <span>{story.readingMinutes} min read</span>
            </div>
            <h2 id="front-reading">
              <Link href={"/journal/" + story.slug}>{story.title}</Link>
            </h2>
            <p>{story.summary}</p>
          </div>
          <div className="front-today-actions">
            <Link href={"/journal/" + story.slug} className="front-link">
              Read the story <ArrowRight size={21} aria-hidden="true" />
            </Link>
            <Link href="/journal" className="front-link">
              All stories <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}
      {homePathways.length > 0 && (
        <section
          className="front-section front-collections"
          aria-labelledby="front-collections"
        >
          <div className="front-heading">
            <h2 id="front-collections">Collections</h2>
            <Link className="front-link" href="/collections">
              All collections <ArrowRight size={19} aria-hidden="true" />
            </Link>
          </div>
          <div className="front-grid">
            {homePathways.map(({ pathway, item }) => {
              const media = guideMediaFor(item.id);
              const href = "/collections/" + pathway.slug;
              if (!media) return null;
              return (
                <article className="front-card" key={pathway.slug}>
                  <figure className="front-visual">
                    <Link
                      href={href}
                      className="front-photo"
                      aria-label={`Explore ${pathway.title}`}
                    >
                      <Photo
                        src={media.src}
                        alt={media.alt}
                        sizes="(max-width:740px) 40vw, 31vw"
                      />
                    </Link>
                    <ImageCredit preview media={media} />
                  </figure>
                  <div className="front-caption">
                    <h3>
                      <Link href={href}>{pathway.title}</Link>
                    </h3>
                    <p>{pathway.promise}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
      <PassportReturn />
      <div className="front-notes">
        <span>Independent guides with practical details and sources.</span>{" "}
        <Link href="/method" className="front-link">
          Our method <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
