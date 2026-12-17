"use client";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ChevronDown, Plus } from "lucide-react";
import type { CardExperience } from "@/lib/catalog-projections";
import { ImageCredit, Photo } from "./editorial-ui";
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
>;
export type HomeBrowseGroup = {
  slug: string;
  name: string;
  href: string;
  items: FrontCard[];
};

function Pick({ item, from }: { item: FrontCard; from: string }) {
  const href =
    "/experiences/" + item.slug + "?from=" + encodeURIComponent(from);
  return (
    <article className="front-card">
      <figure className="front-visual">
        <Link
          href={href}
          className="front-photo"
          aria-label={`Explore ${item.title}`}
        >
          {item.image && (
            <Photo
              src={item.image}
              alt=""
              sizes="(max-width:740px) 36vw, 31vw"
            />
          )}
        </Link>
        {item.media && <ImageCredit media={item.media} />}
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
          <Link href={href}>{item.title}</Link>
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
  const group =
    groups.find((entry) => entry.slug === params.get("interest")) ?? groups[0];
  if (!group) return null;
  const requested = Number(params.get("shown"));
  const limit = requested === 6 || requested === 9 ? requested : 3;
  function browseHref(slug: string, count: number) {
    const next = new URLSearchParams();
    if (slug !== "edit") next.set("interest", slug);
    if (count > 3) next.set("shown", String(count));
    return "/" + (next.size ? "?" + next : "") + "#find-experiences";
  }
  function update(slug: string, count: number) {
    window.history.replaceState(null, "", browseHref(slug, count));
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
          <span aria-hidden="true">{group.name}</span>
          <ChevronDown size={16} aria-hidden="true" />
          <select
            id="home-interest"
            aria-label="Choose an interest"
            aria-controls="home-browse-results"
            value={group.slug}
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
      <div className="sr-only" role="status">
        {group.name}, showing {visible.length} experiences
      </div>
      <div id="home-browse-results" className="front-grid">
        {visible.map((item) => (
          <Pick
            key={item.id}
            item={item}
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
                document.getElementById("home-interest")?.focus();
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
