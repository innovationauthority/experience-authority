import Link from "next/link";
import { ViewTransition } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { photoFocus } from "@/lib/photo-focus";
import { homeCovers } from "@/lib/home-covers";
import { guideMediaFor } from "@/lib/media";
import { imageSource } from "@/lib/image-revisions";
import { homeCoverPhotoSizes } from "@/lib/image-sizing";
import { toCardExperience } from "@/lib/catalog-projections";
import { regionDisplayName, type PublicExperience } from "@/lib/catalog";
import { ImageCredit } from "./editorial";
import { ExperienceActions } from "./passport-provider";

export function HomeHero({
  item,
  planHref,
}: {
  item?: PublicExperience;
  planHref?: string;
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
  const title = cover?.title ?? item.title;
  const href = "/experiences/" + item.slug + "?from=%2F%23home-title";
  const destination = ["/places", item.countrySlug, item.regionSlug]
    .filter(Boolean)
    .join("/");
  const card = toCardExperience(item);
  const area = regionDisplayName(item.countrySlug, item.regionSlug, item.place);
  const time = cover?.time ?? card.planning?.time;
  return (
    <section className="front-cover" aria-labelledby="home-title">
      <div className="front-copy">
        <div className="front-meta-row">
          <div className="front-kicker">
            <strong>{card.category}</strong>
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
          <p>{cover?.description ?? item.summary}</p>
        </div>
        <div className="front-open">
          <Link className="front-link" href={href}>
            Open the guide{" "}
            <ArrowRight size={29} strokeWidth={1.5} aria-hidden="true" />
          </Link>
          {planHref ? (
            <Link className="lead-plan" href={planHref}>
              Plan a day in {area}&nbsp;↗
            </Link>
          ) : (
            time && <span>{time}</span>
          )}
        </div>
      </div>
      <figure className="front-visual">
        <Link
          className="front-photo"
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
              fetchPriority="high"
              loading="eager"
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
