"use client";
import { useRef, useState, ViewTransition } from "react";
import { getImageProps } from "next/image";
import NextImage from "next/image";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ChevronDown, Plus } from "lucide-react";
import type { CardExperience } from "@/lib/catalog-projections";
import { ImageCredit } from "./photo-credit";
import { ExperienceActions } from "./passport-provider";

export type FrontCard = Pick<
  CardExperience,
  | "id"
  | "slug"
  | "place"
  | "category"
  | "title"
  | "media"
  | "image"
  | "planning"
> & { focus?: string };
export type HomeBrowseGroup = {
  slug: string;
  name: string;
  href: string;
  items: FrontCard[];
};

// These faces and hands sit outside a centre crop on the source frame.
const pickPositions: Readonly<Record<string, string>> = {
  "coil-the-lowcountry-one-stitch-at-a-time": "56% 0%",
  "london-cafe-oto-open-ears": "28% 22%",
  "sainte-suzanne-follow-reunion-vanilla": "50% 28%",
};

function photoSizes() {
  return "(max-width:740px) 40vw, 31vw";
}

// Use the same responsive candidate the card will request. Keep the current
// selection on screen during a cold load, without preloading unused interests.
async function warmPicture(item: FrontCard) {
  if (!item.image) return;
  const { props } = getImageProps({
    src: item.image,
    fill: true,
    alt: "",
    sizes: photoSizes(),
  });
  const image = new Image();
  image.sizes = props.sizes ?? "";
  image.srcset = props.srcSet ?? "";
  image.src = props.src;
  await image.decode();
}

function Pick({
  item,
  from,
  index,
}: {
  item: FrontCard;
  from: string;
  index: number;
}) {
  const anchor = "find-experiences-" + (index + 1);
  const back = from + "-" + (index + 1);
  const href =
    "/experiences/" + item.slug + "?from=" + encodeURIComponent(back);
  function keepPlace() {
    // Stamp only the current history entry. Modified clicks open a new tab
    // and do not invoke onNavigate. The browser Back key and the guide agree.
    window.history.replaceState(window.history.state, "", back);
  }
  return (
    <article className="front-card" id={anchor}>
      <figure className="front-visual">
        <Link
          href={href}
          onNavigate={keepPlace}
          className="front-photo"
          aria-label={`Explore ${item.title}`}
        >
          {item.image && (
            <ViewTransition
              name={"ea-guide-photo-" + item.slug}
              default="none"
              share="ea-guide-photo"
            >
              <NextImage
                fill
                className="editorial-photo"
                src={item.image}
                alt=""
                sizes={photoSizes()}
                style={{
                  objectPosition: pickPositions[item.slug] ?? item.focus,
                }}
              />
            </ViewTransition>
          )}
        </Link>
        {item.media && <ImageCredit preview media={item.media} />}
      </figure>
      <div className="front-caption">
        <div className="front-meta-row">
          <div className="front-meta">
            <strong>{item.place}</strong>
            <span>{item.category}</span>
          </div>
          <ExperienceActions
            compact
            item={{ id: item.id, title: item.title }}
          />
        </div>
        <h3>
          <Link href={href} onNavigate={keepPlace}>
            {item.title}
          </Link>
        </h3>
        {item.planning?.time && (
          <p className="front-card-time">{item.planning.time}</p>
        )}
      </div>
    </article>
  );
}

export function HomeBrowse({
  groups,
  shortVisits,
}: {
  groups: HomeBrowseGroup[];
  shortVisits: boolean;
}) {
  const params = useSearchParams();
  const request = useRef(0);
  const [pending, setPending] = useState<string>();
  const [unavailable, setUnavailable] = useState<HomeBrowseGroup>();
  const selected = params.get("interest");
  const group = groups.find((entry) => entry.slug === selected) ?? groups[0];
  if (!group) return null;
  const requested = Number(params.get("shown"));
  const limit = requested === 6 || requested === 9 ? requested : 3;
  function browseHref(slug: string, count: number) {
    const next = new URLSearchParams();
    if (slug !== "edit") next.set("interest", slug);
    if (count > 3) next.set("shown", String(count));
    return "/" + (next.size ? "?" + next : "") + "#find-experiences";
  }
  async function update(slug: string, count: number) {
    const current = ++request.current;
    const origin = window.location.href;
    const next = groups.find((entry) => entry.slug === slug);
    if (!next) return;
    setUnavailable(undefined);
    if (slug !== (selected ?? "edit")) {
      setPending(slug);
      const timeout = window.setTimeout(() => {
        if (current !== request.current) return;
        ++request.current;
        setPending(undefined);
        setUnavailable(next);
      }, 8000);
      try {
        await Promise.all(next.items.slice(0, 3).map(warmPicture));
      } catch {
        if (current === request.current) {
          setPending(undefined);
          setUnavailable(next);
        }
        return;
      } finally {
        window.clearTimeout(timeout);
      }
    }
    if (current !== request.current) return;
    setPending(undefined);
    if (window.location.href === origin) {
      window.history.replaceState(null, "", browseHref(slug, count));
    }
  }
  const visible = group.items.slice(0, limit);
  const remaining = group.items.length - visible.length;
  const nextLabel =
    group.slug === "edit"
      ? "All experiences"
      : "All " + group.name.toLowerCase();
  return (
    <section
      className="front-section front-picks"
      id="find-experiences"
      aria-labelledby="where-next"
    >
      <div className="front-heading">
        <h2 id="where-next">Where next?</h2>
        <label className="front-choice">
          <span aria-hidden="true">
            {groups.find((entry) => entry.slug === pending)?.name ??
              (group.slug === "edit" ? "Interests" : group.name)}
          </span>
          <ChevronDown size={16} aria-hidden="true" />
          <select
            id="home-interest"
            aria-label="Choose an interest"
            aria-controls="home-browse-results"
            value={pending ?? group.slug}
            onChange={(e) => update(e.target.value, 3)}
          >
            {groups.map((g) => (
              <option key={g.slug} value={g.slug}>
                {g.name}
              </option>
            ))}
          </select>
        </label>
        <Link href={group.href} className="front-link">
          {nextLabel}
          <ArrowRight size={20} aria-hidden="true" />
        </Link>
      </div>
      <div
        className="front-interests"
        role="group"
        aria-label="Choose an interest"
      >
        {groups.map((option) => (
          <button
            key={option.slug}
            type="button"
            aria-controls="home-browse-results"
            aria-pressed={option.slug === group.slug}
            data-loading={option.slug === pending || undefined}
            onClick={() => update(option.slug, 3)}
          >
            {option.name}
          </button>
        ))}
      </div>
      <div className="sr-only" role="status">
        {pending
          ? "Loading photographs"
          : group.name + ", showing " + visible.length + " experiences"}
      </div>
      {unavailable && (
        <p role="status" className="front-photo-retry">
          These photographs couldn’t load.{" "}
          <Link href={unavailable.href}>
            Browse {unavailable.name.toLowerCase()} in Explore
          </Link>
        </p>
      )}
      <div
        id="home-browse-results"
        className="front-grid"
        aria-busy={!!pending}
      >
        {visible.map((item, index) => (
          <Pick
            key={item.id}
            item={item}
            index={index}
            from={browseHref(group.slug, limit)}
          />
        ))}
      </div>
      <div className="front-browse-foot">
        {remaining > 0 ? (
          <button
            type="button"
            className="front-link"
            aria-controls="home-browse-results"
            onClick={() => update(group.slug, Math.min(9, limit + 3))}
          >
            Show {remaining >= 3 ? "three " : ""}more{" "}
            <Plus size={18} aria-hidden="true" />
          </button>
        ) : (
          limit > 3 && (
            <button
              type="button"
              className="front-link"
              aria-controls="home-browse-results"
              onClick={() => {
                update(group.slug, 3);
                const choice = document.getElementById("home-interest");
                if (choice?.offsetWidth) choice.focus();
                else
                  document
                    .querySelector<HTMLButtonElement>(
                      ".front-interests [aria-pressed=true]",
                    )
                    ?.focus();
              }}
            >
              Show fewer
            </button>
          )
        )}
        <Link href={group.href} className="front-link front-mobile">
          {nextLabel} <ArrowRight size={17} aria-hidden="true" />
        </Link>
        {shortVisits && (
          <Link className="front-link" href="/explore?time=hour">
            Have an hour? <ArrowRight size={17} aria-hidden="true" />
          </Link>
        )}
        <Link href="/new" className="front-link front-desktop">
          New guides <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
