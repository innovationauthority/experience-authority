import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowRight, Clock3, LockKeyhole } from "lucide-react";
import type { CardExperience } from "@/lib/catalog-projections";
import { GuideArt, Photo, ImageCredit, StatusBadge } from "./editorial-ui";
import { ExperienceActions } from "./passport-provider";

export function ExperienceCardView({
  item,
  index = 0,
  returnTo,
  anchor,
  rowOnPhone,
  compact = false,
  eager = false,
  animatePhoto = false,
  local = false,
}: {
  item: CardExperience;
  index?: number;
  returnTo?: string;
  anchor?: string;
  rowOnPhone?: boolean;
  compact?: boolean;
  eager?: boolean;
  animatePhoto?: boolean;
  local?: boolean;
}) {
  const { media, planning } = item;
  const place = item.place.split(",")[0].trim();
  // Within a city, the venue or neighbourhood distinguishes neighbouring guides.
  const site = local ? item.place.split(",")[1]?.trim() : undefined;
  const location =
    site ||
    (item.countrySlug && place !== item.country
      ? [place, item.country].join(", ")
      : place);
  const href =
    `/experiences/${item.slug}` +
    (returnTo ? `?from=${encodeURIComponent(returnTo)}` : "");

  const photo = item.image && (
    <Photo
      src={item.image}
      alt=""
      fetchPriority={eager ? "high" : undefined}
      className={`photo-${item.id}`}
      sizes={
        rowOnPhone
          ? "(max-width:600px) 34vw, (max-width:1000px) 50vw, 33vw"
          : "(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"
      }
    />
  );
  return (
    <article
      id={anchor}
      className={`experience-card${compact ? " experience-card-compact" : ""}`}
    >
      <div className={`card-image ${!item.image ? "card-no-image" : ""}`}>
        <Link
          className="card-photo-link"
          href={href}
          aria-label={`Explore ${item.title}`}
        >
          {item.image ? (
            animatePhoto ? (
              <ViewTransition
                name={`ea-guide-photo-${item.slug}`}
                default="none"
                share="ea-guide-photo"
              >
                {photo}
              </ViewTransition>
            ) : (
              photo
            )
          ) : item.status === "public_guide" ? (
            <GuideArt item={item} />
          ) : (
            <span className="protected-art">
              {item.status === "protected_visibility" ? (
                <LockKeyhole size={36} strokeWidth={1} />
              ) : (
                <span className="art-slash" />
              )}
              <span>
                {item.status === "protected_visibility"
                  ? "A boundary worth respecting."
                  : "A story taking shape."}
              </span>
            </span>
          )}
        </Link>
        {media && <ImageCredit preview media={media} />}
        {item.demo && <span className="image-demo">Illustrative · demo</span>}
      </div>
      <div className="card-content">
        <div className="card-byline">
          <div className="card-meta">
            <span title={item.place}>{location}</span>
            <span>{item.category}</span>
          </div>
          <ExperienceActions item={item} compact />
        </div>
        <h3>
          <Link href={href}>
            {item.title}
            <ArrowRight size={21} aria-hidden="true" />
          </Link>
        </h3>
        <p>{compact ? item.summary.split(/(?<=[.!?])\s/)[0] : item.summary}</p>
        {planning ? (
          <dl className="card-planning" aria-label="Plan your visit">
            {planning.time && (
              <div>
                <dt className="sr-only">Time to allow</dt>
                <dd>
                  <Clock3 size={15} strokeWidth={1.7} aria-hidden="true" />
                  {planning.time}
                </dd>
              </div>
            )}
            {!compact && planning.mode && (
              <div>
                <dt className="sr-only">Your experience</dt>
                <dd>{planning.mode}</dd>
              </div>
            )}
          </dl>
        ) : (
          <div className="card-bottom">
            <StatusBadge status={item.status} demo={item.demo} />
            <span className="card-number">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        )}
      </div>
    </article>
  );
}
