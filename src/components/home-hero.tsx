import { ExperienceMark } from "./experience-mark";
import Link from "next/link";
import { ViewTransition } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { photoFocus } from "@/lib/photo-focus";
import { allHomeCovers as homeCovers } from "@/lib/home-covers";
import { guideMediaFor } from "@/lib/media";
import { imageSource } from "@/lib/image-revisions";
import { homeCoverPhotoSizes } from "@/lib/image-sizing";
import { toCardExperience } from "@/lib/catalog-projections";
import { regionDisplayName, type PublicExperience } from "@/lib/catalog";
import { ImageCredit, Photo } from "./editorial";
import { ExperienceActions } from "./passport-provider";

export function HomeHero({
  item,
  planHref,
  companion,
}: {
  item?: PublicExperience;
  planHref?: string;
  companion?: PublicExperience;
}) {
  const media = item && guideMediaFor(item.id);
  if (!item || !media)
    return (
      <section className="front-empty">
        <h1>Experience the world from within.</h1>
        <Link href="/explore" className="front-link">
          Explore experiences <ArrowRight aria-hidden="true" />
        </Link>
      </section>
    );
  const cover = homeCovers.find((row) => row.slug === item.slug);
  const needsCompanion =
    !companion &&
    (item.slug === "trace-the-glass-wall-around-brnos-onyx-living-room" ||
      item.slug === "ride-san-francisco-at-the-grip-operators-pace");
  const title = needsCompanion ? item.title : (cover?.title ?? item.title);
  const href = "/experiences/" + item.slug + "?from=%2F%23home-title";
  const destination = ["/places", item.countrySlug, item.regionSlug]
    .filter(Boolean)
    .join("/");
  const card = toCardExperience(item);
  const area = regionDisplayName(item.countrySlug, item.regionSlug, item.place);
  const time = cover?.time ?? card.planning?.time;
  const second = companion && guideMediaFor(companion.id);
  return (
    <section className="front-cover cover-story" aria-labelledby="home-title">
      <div className="front-copy">
        <div className="front-meta-row">
          <div className="front-kicker">
            <strong>
              <ExperienceMark />
              {card.category}
            </strong>
            <span>
              <Link href={destination}>{cover?.place ?? item.place}</Link>
            </span>
          </div>
          <ExperienceActions
            compact
            item={{ id: item.id, title: item.title }}
          />
        </div>
        <div className="lead-text">
          <h1
            id="home-title"
            data-length={
              title.length > 34
                ? "long"
                : title.length > 28
                  ? "medium"
                  : "short"
            }
          >
            <Link href={href}>{title}</Link>
          </h1>
          <p>
            {needsCompanion
              ? item.summary
              : (cover?.description ?? item.summary)}
          </p>
        </div>
        <div className="front-open">
          <Link
            tabIndex={-1}
            aria-hidden="true"
            className="front-link"
            href={href}
          >
            Open the guide{" "}
            <ArrowRight size={29} strokeWidth={1.5} aria-hidden="true" />
          </Link>
          {time && <span className="cover-time">{time}</span>}
        </div>
        {companion && second ? (
          <div className="cover-pair">
            <Link
              className="lead-plan"
              href={"/experiences/" + companion.slug + "?from=%2F%23home-title"}
            >
              <span className="cover-thumb">
                <Photo src={second.src} alt="" sizes="72px" />
              </span>
              <span>
                <small>Pair it with</small>
                {companion.title}
              </span>
              <ArrowRight size={19} aria-hidden="true" />
            </Link>
            <ImageCredit preview media={second} />
          </div>
        ) : planHref ? (
          <Link className="lead-plan cover-plan" href={planHref}>
            Plan a day in {area} <ArrowRight size={19} aria-hidden="true" />
          </Link>
        ) : null}
      </div>
      <figure className="front-visual">
        <Link
          className="front-photo"
          tabIndex={-1}
          aria-hidden="true"
          href={href}
          aria-label={`Explore ${item.title}`}
        >
          <ViewTransition
            name={"ea-guide-photo-" + item.slug}
            default="none"
            share="ea-guide-photo"
          >
            <Image
              src={imageSource(media.src)}
              alt={media.alt}
              fill
              preload
              sizes={homeCoverPhotoSizes(media.src)}
              style={{
                objectPosition:
                  cover?.position ?? photoFocus[media.src] ?? "center",
              }}
            />
          </ViewTransition>
        </Link>
        <ImageCredit preview media={media} />
      </figure>
    </section>
  );
}
