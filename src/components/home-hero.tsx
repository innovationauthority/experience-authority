import { fitsHour } from "@/lib/visit-time";
import { HomeDayLink } from "./passport-return";
import { HomeDiscovery } from "./home-discovery";
import { HomeHeroMosaic, type HomeHeroStory } from "./home-hero-mosaic";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  browseInterests as interests,
  matchesInterest,
  type PublicExperience,
} from "@/lib/catalog";
import { guideMediaFor, imageCreditText } from "@/lib/media";
import { homeCoverPhotoSizes } from "@/lib/image-sizing";
import { heroLeadPositions } from "@/lib/home-curation";

export function HomeHero({
  items,
  heroEditions,
  initialHeroIndex,
  day,
}: {
  items: PublicExperience[];
  heroEditions: PublicExperience[][];
  initialHeroIndex: number;
  day?: { name: string; slug: string };
}) {
  const mosaicEditions = heroEditions.flatMap((edition) => {
    const stories = edition.flatMap((item) => {
      const media = guideMediaFor(item.id);
      if (!item.image || !media) return [];
      return [
        {
          slug: item.slug,
          title: item.title,
          place: item.place,
          field:
            interests.find((interest) => matchesInterest(item, interest))
              ?.name || item.field,
          image: item.image,
          imageAlt: item.imageAlt,
          coverSizes: homeCoverPhotoSizes(item.image),
          sourceUrl: media.sourceUrl,
          credit: imageCreditText(media),
          leadPosition: heroLeadPositions[item.slug],
        } satisfies HomeHeroStory,
      ];
    });
    return stories.length === 3 ? [stories] : [];
  });
  return (
    <>
      <section className="prototype-hero" aria-labelledby="home-title">
        <div className="prototype-hero-copy">
          <h1 id="home-title">
            <span className="home-title-line">Experience</span>{" "}
            <span className="home-title-line">the world</span>{" "}
            <em>from within.</em>
          </h1>
          <p className="prototype-hero-lead">
            Find a place through its food, art and people. Save the experiences
            that make a day yours.
          </p>
          <HomeDiscovery
            items={items.map(
              ({
                slug,
                title,
                place,
                country,
                field,
                summary,
                countrySlug,
                regionSlug,
              }) => ({
                slug,
                title,
                place,
                country,
                field,
                summary,
                countrySlug,
                regionSlug,
              }),
            )}
          />
          <HomeDayLink day={day} />
        </div>
        <HomeHeroMosaic
          editions={mosaicEditions}
          initialIndex={initialHeroIndex}
        />
      </section>
      <nav
        className="home-cover-links"
        aria-label="Continue from the Experience Authority cover"
      >
        {[
          items.some((item) => fitsHour(item.slug))
            ? ["Have an hour?", "/explore?time=hour"]
            : ["Sources in every guide", "/method"],
          ["Daily discovery", "/today"],
        ].map(([title, href]) => (
          <Link href={href} key={title}>
            <span>{title}</span>
            <ArrowRight aria-hidden="true" size={17} />
          </Link>
        ))}
      </nav>
    </>
  );
}
