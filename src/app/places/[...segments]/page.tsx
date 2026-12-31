import { LocalNote } from "@/components/local-note";
import { DiscoveryPair } from "@/components/discovery-pair";
import { dailyPair } from "@/lib/discovery-pairs";
import { DestinationTimeLinks } from "@/components/destination-time-links";
import { cityChoices } from "@/lib/city-choices";
import { resolveCityEdits } from "@/lib/city-edits";
import { CityEdits } from "@/components/city-edits";
import Link from "next/link";
import { cityPhotography } from "@/lib/city-photography";
import { notFound } from "next/navigation";
import {
  EmptyState,
  ExperienceCard,
  PageIntro,
  Photo,
  ImageCredit,
  SectionHeading,
} from "@/components/editorial";
import { demoMode, getExperiences, getTerritories } from "@/lib/data";
import {
  pageMetadata,
  isDiscoverable,
  collectionStructuredData,
} from "@/lib/seo";
import { StructuredData } from "@/components/structured-data";
import { destinationCoverage } from "@/lib/destinations";
import { DestinationBrowser } from "@/components/destination-browser";
import {
  chapterDestinationCount,
  chapterHref,
  cityChapters,
  resolveCityChapters,
} from "@/lib/city-chapters";
import { CityChapterSection } from "@/components/city-chapter";
import { ChapterPreview } from "@/components/chapter-preview";
import { guideMediaFor } from "@/lib/media";
import { toCardExperience } from "@/lib/catalog-projections";
import { orderExperienceDirectory } from "@/lib/home-curation";
type Props = {
  params: Promise<{ segments: string[] }>;
};
export async function generateMetadata({ params }: Props) {
  const segments = (await params).segments;
  const [country, region] = segments;
  const place = getTerritories().find((t) => t.slug === country);
  const selectedRegion = place?.regions.find((entry) => entry.slug === region);
  const area = cityChapters.find(
    (chapter) =>
      chapter.country === country &&
      chapter.slug === region &&
      chapter.regions.length > 1,
  );
  if (!place || segments.length > 2 || (region && !selectedRegion && !area))
    notFound();
  const name = selectedRegion?.name || area?.name;
  return pageMetadata(
    name
      ? `${name}${name === place.name ? " local guide" : `, ${place.name}`}`
      : `${place.name} experiences`,
    name
      ? `Explore locally rooted experiences in ${name}, with categories, original guides, sources and practical details to shape your visit.`
      : place.intro,
    `/places/${segments.join("/")}`,
    !getExperiences().some(
      (item) =>
        item.countrySlug === country &&
        (!region ||
          (area
            ? area.regions.includes(item.regionSlug)
            : item.regionSlug === region)) &&
        isDiscoverable(item),
    ),
  );
}
// These lines only appear when both corresponding itineraries are publishable.
const cityIntroductions: Record<string, string> = {
  Kyoto:
    "Follow a fold through indigo cloth, or watch a whisk turn matcha to foam. Leave time for the river or a quiet garden.",
  Tokyo:
    "Follow an artwork through a gallery, cut a line into glass or take a seat for a live set in Aoyama.",
  Singapore:
    "Start at a hawker table. Then choose between a mountain of plants and a wax drawing in Kampong Gelam.",
  London:
    "Step backstage before the audience arrives, set a line of type by hand or hear a concert on your lunch break.",
  "Porto and Gaia":
    "Choose a pattern to paint, a room to hear music in or a cellar where you can taste what time does to Port.",
  Paris:
    "Find a seat in the oval reading room, a table at a bouillon or a jazz club where the music is close enough to watch.",
};

export default async function Place({ params }: Props) {
  const segments = (await params).segments;
  const [country, region] = segments;
  const place = getTerritories().find((t) => t.slug === country);
  const selectedRegion = place?.regions.find((entry) => entry.slug === region);
  const area = cityChapters.find(
    (chapter) =>
      chapter.country === country &&
      chapter.slug === region &&
      chapter.regions.length > 1,
  );
  if (!place || segments.length > 2 || (region && !selectedRegion && !area))
    notFound();
  const placeName = selectedRegion?.name || area?.name || place.name;
  const orderedExperiences = orderExperienceDirectory(getExperiences());
  const {
    local: items,
    categories,
    elsewhere,
  } = destinationCoverage(orderedExperiences, country, area?.regions || region);
  const chapters = resolveCityChapters(orderedExperiences).filter(
    (chapter) =>
      chapter.country === country &&
      (!region ||
        chapter.regions.includes(region) ||
        chapter.slug === area?.slug),
  );
  const distinctChapterDestinations = new Map(
    chapters
      .slice()
      .reverse()
      .map((chapter) => [chapterHref(chapter).split("#")[0], chapter]),
  );
  const cityCards = region
    ? []
    : [...distinctChapterDestinations.values()]
        .flatMap((chapter) => {
          const media =
            cityPhotography[chapter.slug] ??
            chapter.stops
              .map(({ item }) => guideMediaFor(item.id))
              .find(Boolean);
          return media
            ? [
                {
                  chapter,
                  media,
                  count: chapterDestinationCount(chapter, items),
                },
              ]
            : [];
        })
        .sort((a, b) => b.count - a.count)
        .slice(0, 3);
  const openingChapter = region ? chapters[0] : undefined;
  const timedEdit = openingChapter && cityChoices(openingChapter);
  const featuredDay = openingChapter?.publishedOn ? openingChapter : undefined;
  const duo = region
    ? dailyPair(items, new Date().toISOString().slice(0, 10))
    : undefined;
  const localEdits = region
    ? resolveCityEdits(orderedExperiences).filter(
        (edit) =>
          edit.country === country &&
          (edit.regions.includes(region) || edit.chapter === area?.slug),
      )
    : [];
  // Show the complementary route first. Keep each itinerary in travel order.
  if (duo && localEdits.length > 1) {
    const featured = new Set(duo.stops.map((stop) => stop.slug));
    const overlap = (route: (typeof localEdits)[number]) =>
      route.stops.filter((stop) => featured.has(stop.slug)).length;
    localEdits.sort((a, b) => overlap(a) - overlap(b));
  }
  const cityIntroduction =
    localEdits.length === 2 ? cityIntroductions[localEdits[0].name] : undefined;
  const openingItem =
    openingChapter?.stops.find(({ item }) => guideMediaFor(item.id))?.item ||
    items[0];
  const planRegion =
    region || (place.regions.length === 1 ? place.regions[0].slug : undefined);
  const planForArea =
    !demoMode && planRegion && !chapters.length && items.length > 0;
  // A city portrait links to the destination, never to an unrelated guide.
  const portrait =
    region && openingChapter && openingChapter.slug === region
      ? cityPhotography[region]
      : undefined;
  const openingMedia =
    portrait ??
    ((region || planForArea) && openingItem && guideMediaFor(openingItem.id));
  const cards =
    !portrait &&
    openingMedia &&
    items.length > 1 &&
    items[0].id === openingItem.id
      ? [...items.slice(1), items[0]]
      : items;
  const singleGuide = items.length === 1 ? items[0] : undefined;
  return (
    <div className="wrap page-section destination-page">
      <StructuredData
        data={collectionStructuredData(
          `${placeName} experiences`,
          `/places/${segments.join("/")}`,
          items,
        )}
      />
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/places">Places</Link>
        <span>/</span>
        <Link href={`/places/${place.slug}`}>{place.name}</Link>
        {region && (
          <>
            <span>/</span>
            <span>{placeName}</span>
          </>
        )}
      </nav>
      <div className={openingMedia ? "destination-opening" : undefined}>
        <PageIntro
          eyebrow={
            demoMode
              ? "A research direction"
              : localEdits.length
                ? "Local guides & day plans"
                : "Local guides"
          }
          title={placeName}
        >
          <p>
            {cityIntroduction ??
              (featuredDay
                ? featuredDay.intro.split(/(?<=[.!?])\s+/)[0]
                : localEdits.length
                  ? `Explore ${placeName} through ${items.length === 1 ? "one experience" : items.length + " experiences"}. ${localEdits.length === 1 ? "Start with our suggested route or choose your own stops." : "Choose from " + localEdits.length + " suggested routes or pick your own stops."}`
                  : openingChapter
                    ? openingChapter.intro.split(/(?<=[.!?])\s+/)[0]
                    : planForArea && openingItem
                      ? openingItem.summary
                      : place.intro)}
          </p>
          {items.length > 2 && (
            <nav
              aria-label="Explore this destination"
              className="place-shortcuts"
            >
              <a href="#destination-guides">See all {items.length} guides ↓</a>
              {localEdits.length > 0 && (
                <a href="#city-edit-heading">
                  {localEdits.length === 1
                    ? "See the route"
                    : "Compare " + localEdits.length + " routes"}{" "}
                  ↓
                </a>
              )}
            </nav>
          )}
        </PageIntro>
        {openingMedia && (
          <figure className="destination-opening-photo">
            <Link
              href={
                portrait
                  ? "#destination-guides"
                  : `/experiences/${openingItem.slug}`
              }
              aria-label={
                portrait ? `Explore ${placeName}` : `Read ${openingItem.title}`
              }
            >
              <Photo
                src={openingMedia.src}
                alt={openingMedia.alt}
                position={portrait?.position}
                priority
                sizes="(max-width: 700px) 100vw, 50vw"
              />
            </Link>
            <ImageCredit media={openingMedia} />
          </figure>
        )}
        {!timedEdit && planRegion && (
          <DestinationTimeLinks
            items={items}
            path={`/places/${segments.join("/")}`}
          />
        )}
        {openingChapter &&
          (timedEdit || featuredDay || localEdits.length === 0) && (
            <ChapterPreview chapter={openingChapter} />
          )}
        {planForArea && (
          <section
            className="chapter-preview destination-plan-preview"
            aria-labelledby="destination-plan-title"
          >
            <div className="chapter-preview-heading">
              <div>
                <h2 id="destination-plan-title">Plan your visit</h2>
                {singleGuide ? (
                  <>
                    <p>{singleGuide.participation}</p>
                    <p className="small-note">{singleGuide.duration}</p>
                  </>
                ) : (
                  <p>
                    Pick from the {items.length} local guides and give each its
                    own time in your plan.
                  </p>
                )}
              </div>
              <Link
                className="button button-dark"
                href={{
                  pathname: "/plan",
                  query: { destination: `${country}/${planRegion}` },
                }}
              >
                {singleGuide
                  ? "Plan around this guide"
                  : "Choose guides for your plan"}{" "}
                →
              </Link>
            </div>
            {singleGuide && <LocalNote slug={singleGuide.slug} />}
            <Link
              className="text-link"
              href={
                singleGuide
                  ? `/experiences/${singleGuide.slug}#sources`
                  : "#local-guides"
              }
            >
              {singleGuide
                ? "Read the guide and sources ↗"
                : "Browse all local guides ↓"}
            </Link>
          </section>
        )}
      </div>
      {place.image && (
        <>
          <div className="territory-banner">
            <Photo
              src={place.image}
              alt="Illustrative stock photograph for a research direction, not evidence of a local experience."
              priority
            />
          </div>
          <p className="section-note">
            Illustrative photography. See{" "}
            <Link href="/credits" className="reset-link">
              sources and actual photo locations
            </Link>
            .
          </p>
        </>
      )}
      {cityCards.length > 0 && (
        <section
          className="place-city-starts country-city-starts"
          aria-labelledby="country-city-starts"
        >
          <h2 id="country-city-starts">Start with a city</h2>
          <div className="place-city-grid">
            {cityCards.map(({ chapter, media }) => {
              const href = chapterHref(chapter).split("#")[0];
              return (
                <article key={chapter.slug}>
                  <div>
                    <div className="place-city-photo">
                      <Link href={href} aria-label={`Explore ${chapter.name}`}>
                        <Photo
                          src={media.src}
                          position={cityPhotography[chapter.slug]?.position}
                          alt={media.alt}
                          sizes="(max-width: 600px) 34vw, (max-width: 850px) 48vw, 33vw"
                        />
                      </Link>
                    </div>
                    <div className="country-city-credit">
                      <ImageCredit preview media={media} />
                    </div>
                  </div>
                  <div>
                    <h3>
                      <Link href={href}>{chapter.name} ↗</Link>
                    </h3>
                    <p>{chapter.intro.split(/(?<=[.!?])\s+/)[0]}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
      {!region && place.regions.length > 0 && (
        <details className="guide-link-index" open={cityCards.length === 0}>
          <summary>All cities and regions in {placeName}</summary>
          <nav className="region-links" aria-label="Regions">
            {place.regions.map((entry) => (
              <Link
                key={entry.slug}
                href={`/places/${place.slug}/${entry.slug}`}
              >
                {entry.name} ↗
              </Link>
            ))}
          </nav>
        </details>
      )}
      <div
        className="destination-browse-heading"
        id="destination-guides"
        tabIndex={-1}
      >
        <SectionHeading
          title={
            demoMode ? "Stories taking shape." : `Experiences in ${placeName}`
          }
        />
      </div>
      {items.length ? (
        <DestinationBrowser
          items={cards.map(toCardExperience)}
          seen={[
            ...(openingChapter?.stops.map((stop) => stop.item.slug) ?? []),
            ...localEdits.flatMap((edit) =>
              edit.stops.map((stop) => stop.item.slug),
            ),
            ...(duo?.stops.map((stop) => stop.slug) ?? []),
            ...(!portrait && openingMedia ? [openingItem.slug] : []),
          ]}
          categories={categories}
          basePath={`/places/${segments.join("/")}`}
        />
      ) : (
        <EmptyState>
          <p>No reviewed guides are published here yet.</p>
        </EmptyState>
      )}
      {localEdits.length > 0 && <CityEdits edits={localEdits} />}
      {duo && <DiscoveryPair pair={duo} />}
      {items.length > 6 && (
        <details className="guide-link-index">
          <summary>
            All {items.length} guides in {placeName}
          </summary>
          <ul>
            {[...items]
              .sort((a, b) => a.title.localeCompare(b.title, "en"))
              .map((item) => (
                <li key={item.id}>
                  <Link href={`/experiences/${item.slug}`} prefetch={false}>
                    {item.title}
                  </Link>
                </li>
              ))}
          </ul>
        </details>
      )}
      {items.length > 0 && categories.length < 3 && (
        <p className="destination-coverage-note">
          This is a small selection of the experiences in {placeName}.
        </p>
      )}
      {chapters.length > 0 &&
        (region ? (
          chapters.map((chapter) => (
            <details className="destination-chapter-details" key={chapter.slug}>
              <summary>{chapter.title}</summary>
              <CityChapterSection chapter={chapter} showPhotos={false} />
            </details>
          ))
        ) : (
          <details className="guide-link-index">
            <summary>
              Day plans in {placeName} ({chapters.length})
            </summary>
            <ul>
              {chapters.map((chapter) => (
                <li key={chapter.slug} id={chapter.slug}>
                  <Link prefetch={false} href={"/plan?chapter=" + chapter.slug}>
                    {chapter.name} · {chapter.title} →
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
      {elsewhere.length > 0 && (
        <section className="destination-elsewhere">
          <SectionHeading
            eyebrow="If your journey goes further"
            title={`Elsewhere in ${place.name}.`}
            href={`/places/${country}`}
            link={`All ${place.name} experiences`}
          />
          <p className="section-note">
            Check travel times before combining these places.
          </p>
          <div className="experience-grid">
            {elsewhere.slice(0, 3).map((item) => (
              <ExperienceCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}
      {demoMode && items.length > 0 && chapters.length === 0 && (
        <section className="place-essay" aria-labelledby="place-plan-title">
          <div>
            <p className="eyebrow">Build around one good reason</p>
            <h2 id="place-plan-title">Give {placeName} room.</h2>
            <p>
              Choose the experience that makes you want to be here, then let the
              rest of the day support it. A little space before and after can
              turn an activity into the part of a journey you remember.
            </p>
            <Link className="text-link" href="/passport?view=plan">
              Make a private plan ↗
            </Link>
          </div>
          <ol>
            <li>
              <strong>Find your anchor</strong>
              <p>
                Read what you actually do, how you take part and the time the
                guide asks for. Save the one that fits your curiosity.
              </p>
            </li>
            <li>
              <strong>Let the place set the timing</strong>
              <p>
                Use the official information in the guide to confirm the current
                date, arrival point and reservation. Leave travel time outside
                the experience itself.
              </p>
            </li>
            <li>
              <strong>Keep an unplanned hour</strong>
              <p>
                Add your own meal, stay and transport notes in Passport. Share
                the draft with your companion while there is still room to
                change it.
              </p>
            </li>
          </ol>
        </section>
      )}
    </div>
  );
}
