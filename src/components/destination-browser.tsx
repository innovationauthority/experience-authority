"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { interestForSlug, matchesInterest } from "@/lib/catalog";
import {
  discoveryProfiles,
  timeFits,
  matchesTime,
  participationModes,
} from "@/lib/experience-finder";

import type { CardExperience } from "@/lib/catalog-projections";
import { ExperienceCardView } from "./experience-card";
export function DestinationBrowser({
  items,
  seen = [],
  categories,
  basePath,
}: {
  items: CardExperience[];
  seen?: string[];
  categories: { slug: string; name: string; count: number }[];
  basePath: string;
}) {
  const params = useSearchParams();
  const rawInterest = params.get("interest") ?? "";
  const selected = categories.some((category) => category.slug === rawInterest)
    ? rawInterest
    : "";
  const rawTime = params.get("time");
  const time = timeFits.find((fit) => fit.value === rawTime)?.value ?? "";
  const rawMode = params.get("mode");
  const mode =
    participationModes.find((entry) => entry.value === rawMode)?.value ?? "";
  const pageSize = 6;
  const requested = Number(params.get("shown"));
  const limit =
    Number.isSafeInteger(requested) &&
    requested >= pageSize &&
    requested % pageSize === 0 &&
    requested < items.length + pageSize
      ? requested
      : pageSize;
  const pending = useRef<number | null>(null);
  useEffect(() => {
    const index = pending.current;
    pending.current = null;
    if (index !== null && index < limit)
      document
        .querySelectorAll<HTMLAnchorElement>("#local-guides .card-photo-link")
        [index]?.focus();
  }, [limit]);
  function filterHref(
    interest: string,
    time: string,
    mode: string,
    count = pageSize,
  ) {
    const query = new URLSearchParams();
    if (interest) query.set("interest", interest);
    if (time) query.set("time", time);
    if (mode) query.set("mode", mode);
    if (count > pageSize) query.set("shown", String(count));
    return basePath + (query.size ? `?${query}` : "") + "#local-guides";
  }
  function changeFilters(interest: string, time: string, mode: string) {
    const href = filterHref(interest, time, mode);
    if (href !== location.pathname + location.search + location.hash)
      window.history.pushState(null, "", href);
  }
  const interest = interestForSlug(selected);
  const visible = items.filter((item) => {
    const profile = discoveryProfiles[item.slug];
    return (
      (!interest || matchesInterest(item, interest)) &&
      matchesTime(item.slug, time) &&
      (!mode || profile?.modes.some((value) => value === mode))
    );
  });
  if (!interest && !time && !mode && seen.length) {
    const featured = new Set(seen);
    visible.sort(
      (a, b) => Number(featured.has(a.slug)) - Number(featured.has(b.slug)),
    );
  }
  const availableTimes = timeFits.filter(
    (fit) =>
      fit.value === time ||
      items.some((item) => matchesTime(item.slug, fit.value)),
  );
  const availableModes = participationModes.filter((fit) =>
    items.some((item) =>
      discoveryProfiles[item.slug]?.modes.some((value) => value === fit.value),
    ),
  );
  return (
    <div className="destination-browser" id="local-guides">
      {categories.length > 1 && (
        <label className="local-interest">
          Interest
          <select
            value={selected}
            onChange={(e) => changeFilters(e.currentTarget.value, time, mode)}
          >
            <option value="">All experiences ({items.length})</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name} ({c.count})
              </option>
            ))}
          </select>
        </label>
      )}
      <nav
        className="destination-categories"
        aria-label="Experiences here by interest"
      >
        {[
          { slug: "", name: "All experiences", count: items.length },
          ...categories,
        ].map((category) => (
          <a
            key={category.slug}
            href={filterHref(category.slug, time, mode)}
            aria-current={selected === category.slug ? "true" : undefined}
            onClick={(event) => {
              if (
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
              )
                return;
              event.preventDefault();
              changeFilters(category.slug, time, mode);
            }}
          >
            {category.name} <span>{category.count}</span>
          </a>
        ))}
      </nav>
      {(items.length > 1 || time || mode) && (
        <details
          className="destination-refine"
          open={time || mode ? true : undefined}
        >
          <summary>
            Time and participation
            {time || mode ? " · filters active" : ""}
          </summary>
          <div className="local-planning-filters">
            <label>
              Time for an experience
              <select
                value={time}
                onChange={(event) =>
                  changeFilters(selected, event.target.value, mode)
                }
              >
                <option value="">Any amount of time</option>
                {availableTimes.map((fit) => (
                  <option value={fit.value} key={fit.value}>
                    {fit.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              How you take part
              <select
                value={mode}
                onChange={(event) =>
                  changeFilters(selected, time, event.target.value)
                }
              >
                <option value="">Open to anything</option>
                {availableModes.map((fit) => (
                  <option value={fit.value} key={fit.value}>
                    {fit.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </details>
      )}
      {(time === "hour" || time === "two-hours") && (
        <p className="visit-time-note">
          Allow extra time for travel and queues. Check opening hours in each
          guide.
        </p>
      )}
      <p className="destination-result" aria-live="polite" aria-atomic="true">
        {visible.length} {visible.length === 1 ? "experience" : "experiences"}
        {interest ? ` for ${interest.name.toLowerCase()}` : ""}
      </p>
      {visible.length ? (
        <>
          <div className="experience-grid">
            {visible.slice(0, limit).map((item, index) => (
              <ExperienceCardView
                key={item.id}
                item={item}
                index={index}
                local={Boolean(
                  item.regionSlug &&
                  basePath ===
                    "/places/" + item.countrySlug + "/" + item.regionSlug,
                )}
                returnTo={
                  filterHref(selected, time, mode, limit) + "-" + (index + 1)
                }
                rowOnPhone
                anchor={"local-guides-" + (index + 1)}
              />
            ))}
          </div>
          {limit < visible.length && (
            <div className="progressive-grid-more">
              <p>
                Showing {limit} of {visible.length}
              </p>
              <button
                className="button button-outline"
                type="button"
                onClick={() => {
                  pending.current = limit;
                  window.history.replaceState(
                    null,
                    "",
                    filterHref(selected, time, mode, limit + pageSize),
                  );
                }}
              >
                Show more experiences
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="finder-empty">
          <h3>No guides match these filters.</h3>
          <p>Try a different duration or activity.</p>
          <button
            className="button button-outline"
            type="button"
            onClick={() => changeFilters("", "", "")}
          >
            Show all experiences here
          </button>
        </div>
      )}
    </div>
  );
}
