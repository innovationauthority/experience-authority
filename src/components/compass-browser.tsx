"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Search, LayoutGrid, List, ArrowRight, X } from "lucide-react";
import {
  areaOptions,
  browseInterests as interests,
  matchesInterest,
} from "@/lib/catalog";
import {
  matchesFinder,
  finderUrl,
  readFinderQuery,
  timeFits,
  participationModes,
  type FinderQuery,
} from "@/lib/experience-finder";
import { trackEaEvent } from "@/lib/analytics";
import { SurpriseDiscovery, type SurpriseDetails } from "./surprise-discovery";
import type { CardExperience } from "@/lib/catalog-projections";
import { ExperienceCardView } from "./experience-card";

const starterDirections: { label: string; next: FinderQuery }[] = [
  {
    label: "Make something with my hands",
    next: { mode: "hands-on" },
  },
  {
    label: "Eat with a story behind it",
    next: { interest: "eat-drink" },
  },
  {
    label: "Move through a city differently",
    next: { interest: "move-water" },
  },
  {
    label: "Give the day more room",
    next: { mode: "slow-down" },
  },
];

const resultsPageSize = 18;

export function CompassBrowser({
  items,
  initialQuery,
}: {
  items: CardExperience[];
  initialQuery: FinderQuery;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [surpriseDetails, setSurpriseDetails] =
    useState<Record<string, SurpriseDetails>>();
  const [surpriseError, setSurpriseError] = useState(false);
  const [surpriseAttempt, setSurpriseAttempt] = useState(0);
  const surprise = query.surprise === "1";
  useEffect(() => {
    if (!surprise || surpriseDetails) return;
    const controller = new AbortController();
    fetch("/api/discovery-details", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Discovery details unavailable");
        return response.json();
      })
      .then(setSurpriseDetails)
      .catch(() => {
        if (!controller.signal.aborted) setSurpriseError(true);
      });
    return () => controller.abort();
  }, [surprise, surpriseDetails, surpriseAttempt]);
  const [hydrated, setHydrated] = useState(false);
  const [visibleCount, setVisibleCount] = useState(resultsPageSize);
  const hasMounted = useRef(false);
  const interestNav = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = interestNav.current;
    const active = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !active) return;
    const bounds = nav.getBoundingClientRect();
    const target = active.getBoundingClientRect();
    if (target.left < bounds.left || target.right > bounds.right) {
      nav.scrollLeft +=
        target.left - bounds.left - (nav.clientWidth - target.width) / 2;
    }
  }, [query.interest]);
  useEffect(() => {
    setHydrated(true);
  }, []);
  useEffect(() => {
    // State already begins with this value. Skipping the first effect prevents a
    // late hydration pass from overwriting text entered immediately after load.
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    setQuery(initialQuery);
  }, [initialQuery]);
  useEffect(() => {
    const restore = () => {
      const params = new URLSearchParams(window.location.search);
      setQuery(readFinderQuery((key) => params.get(key)));
    };
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);
  const matches = useMemo(
    () =>
      items
        .map((item, index) => ({ item, index }))
        .filter(({ item }) => matchesFinder(item, query)),
    [items, query],
  );
  const visibleMatches = matches.slice(0, visibleCount);
  const surpriseMatches = surprise
    ? matches.flatMap(({ item, index }) => {
        const details = surpriseDetails?.[item.id];
        return details ? [{ item, index, details }] : [];
      })
    : [];
  useEffect(() => {
    setVisibleCount(resultsPageSize);
  }, [
    query.q,
    query.interest,
    query.place,
    query.region,
    query.field,
    query.mode,
    query.time,
  ]);
  const places = [
    ...new Map(items.map((item) => [item.countrySlug, item.country])).entries(),
  ].sort((a, b) => a[1].localeCompare(b[1]));
  const areas = useMemo(
    () => areaOptions(items, query.place),
    [items, query.place],
  );
  const returnTo = finderUrl(query) + "#compass-results";
  const activeInterests = interests.filter((interest) =>
    items.some((item) => matchesInterest(item, interest)),
  );
  const hasFilters = [
    query.q,
    query.interest,
    query.place,
    query.region,
    query.field,
    query.mode,
    query.time,
  ].some(Boolean);
  const advancedFilterCount = [
    query.place,
    query.region,
    query.mode,
    query.time,
  ].filter(Boolean).length;
  function change(next: FinderQuery, replace = false) {
    setQuery(next);
    // Keep typed text out of the back stack while preserving deliberate filter changes.
    if (replace) window.history.replaceState(null, "", finderUrl(next));
    else window.history.pushState(null, "", finderUrl(next));
  }
  return (
    <div className="compass-browser">
      <form
        action="/explore"
        method="get"
        className="finder-form"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          trackEaEvent("compass_search");
          document.getElementById("compass-results")?.focus();
        }}
      >
        <div className="search-bar">
          <Search size={21} aria-hidden="true" />
          <label className="sr-only" htmlFor="selection-search">
            Search experiences
          </label>
          <input
            id="selection-search"
            name="q"
            type="search"
            value={query.q || ""}
            maxLength={200}
            placeholder="Search a place, taste or skill"
            onChange={(event) =>
              change({ ...query, q: event.target.value }, true)
            }
          />
          <button type="submit" className="button button-dark">
            Explore <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
        <input type="hidden" name="interest" value={query.interest || ""} />
        <input type="hidden" name="field" value={query.field || ""} />
        <details
          className="finder-more"
          open={advancedFilterCount > 0 || undefined}
        >
          <summary>
            <span>Refine by place, participation or time</span>
            {advancedFilterCount > 0 && (
              <span className="finder-filter-count">
                {advancedFilterCount} active
              </span>
            )}
          </summary>
          <div className="finder-filters">
            <label>
              Country or territory
              <select
                name="place"
                value={query.place || ""}
                onChange={(event) =>
                  change({ ...query, place: event.target.value, region: "" })
                }
              >
                <option value="">Anywhere</option>
                {places.map(([slug, name]) => (
                  <option key={slug} value={slug}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              City or area
              <select
                name="region"
                value={
                  query.place && query.region
                    ? `${query.place}|${query.region}`
                    : ""
                }
                onChange={(event) => {
                  const [place = "", region = ""] =
                    event.target.value.split("|");
                  change({ ...query, place: place || query.place, region });
                }}
              >
                <option value="">
                  {query.place ? "Every area here" : "Anywhere"}
                </option>
                {areas.map(({ key, label }) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              How do you want to be there?
              <select
                name="mode"
                value={query.mode || ""}
                onChange={(event) =>
                  change({ ...query, mode: event.target.value })
                }
              >
                <option value="">Open to anything</option>
                {participationModes.map((mode) => (
                  <option key={mode.value} value={mode.value}>
                    {mode.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Room in your day?
              <select
                name="time"
                value={query.time || ""}
                onChange={(event) =>
                  change({ ...query, time: event.target.value })
                }
              >
                <option value="">Any rhythm</option>
                {timeFits.map((fit) => (
                  <option key={fit.value} value={fit.value}>
                    {fit.label}
                  </option>
                ))}
              </select>
            </label>
            {hasFilters && (
              <a
                className="reset-link finder-reset"
                href="/explore"
                onClick={(event) => {
                  event.preventDefault();
                  change({ view: query.view });
                }}
              >
                <X size={14} /> Clear filters
              </a>
            )}
          </div>
          <p className="finder-helper">
            {hydrated
              ? "Results update as you explore. "
              : "Search to explore. "}
            Time is a planning guide. Check the full visit details before
            booking.
          </p>
          {!hasFilters && (
            <nav
              className="finder-starting-directions"
              aria-label="Suggested ways to begin"
            >
              <p className="eyebrow">Or start with the day you want</p>
              {starterDirections.map((starter) => (
                <a
                  key={starter.label}
                  href={finderUrl(starter.next)}
                  onClick={(event) => {
                    event.preventDefault();
                    change(starter.next);
                  }}
                >
                  {starter.label} <ArrowRight size={15} aria-hidden="true" />
                </a>
              ))}
            </nav>
          )}
        </details>
      </form>
      <label className="compass-interest-select">
        <span className="sr-only">Choose an interest</span>
        <select
          value={query.interest || ""}
          onChange={(event) =>
            change({ ...query, interest: event.target.value, field: "" })
          }
        >
          <option value="">All interests</option>
          {activeInterests.map((interest) => (
            <option key={interest.slug} value={interest.slug}>
              {interest.name}
            </option>
          ))}
        </select>
      </label>
      <nav
        ref={interestNav}
        className="interest-shortcuts"
        aria-label="Explore by interest"
      >
        <a
          href={finderUrl({ ...query, interest: "", field: "" })}
          aria-current={!query.interest ? "page" : undefined}
          onClick={(event) => {
            event.preventDefault();
            change({ ...query, interest: "", field: "" });
          }}
        >
          All experiences
        </a>
        {activeInterests.map((interest) => (
          <a
            key={interest.slug}
            href={finderUrl({ ...query, interest: interest.slug, field: "" })}
            aria-current={query.interest === interest.slug ? "page" : undefined}
            onClick={(event) => {
              event.preventDefault();
              change({ ...query, interest: interest.slug, field: "" });
            }}
          >
            {interest.name}
          </a>
        ))}
      </nav>
      <div className="results-line" id="compass-results" tabIndex={-1}>
        <span aria-live="polite" aria-atomic="true">
          {matches.length} {matches.length === 1 ? "way" : "ways"} in
          {query.q && ` for “${query.q}”`}
        </span>
        <button
          className="discovery-toggle"
          type="button"
          aria-pressed={surprise}
          onClick={() => change({ ...query, surprise: surprise ? "" : "1" })}
        >
          {surprise ? "Back to all matches" : "Surprise me"}{" "}
          <ArrowRight size={16} aria-hidden="true" />
        </button>
        {!surprise && (
          <nav className="view-switch" aria-label="Results view">
            {(["grid", "list"] as const).map((view) => (
              <a
                key={view}
                href={finderUrl({ ...query, view })}
                aria-label={`${view === "grid" ? "Grid" : "List"} view`}
                aria-current={
                  (query.view === "list" ? "list" : "grid") === view
                    ? "page"
                    : undefined
                }
                onClick={(event) => {
                  event.preventDefault();
                  change({ ...query, view });
                }}
              >
                {view === "grid" ? (
                  <LayoutGrid size={15} />
                ) : (
                  <List size={15} />
                )}
                {view === "grid" ? "Grid" : "List"}
              </a>
            ))}
          </nav>
        )}
      </div>
      {surprise ? (
        surpriseDetails ? (
          <SurpriseDiscovery
            key={JSON.stringify({ ...query, view: "" })}
            matches={surpriseMatches}
            returnTo={returnTo}
          />
        ) : surpriseError ? (
          <p role="status">
            Couldn’t load the discoveries.{" "}
            <button
              type="button"
              className="button button-outline"
              onClick={() => {
                setSurpriseError(false);
                setSurpriseAttempt((value) => value + 1);
              }}
            >
              Try again
            </button>
          </p>
        ) : (
          <p role="status">Finding a discovery…</p>
        )
      ) : matches.length ? (
        <div
          className={`experience-grid ${query.view === "list" ? "list-view" : ""}`}
        >
          <h2 className="sr-only">Experiences in this direction</h2>
          {visibleMatches.map(({ item, index }, position) => (
            <ExperienceCardView
              key={item.id}
              item={item}
              index={index}
              eager={position === 0}
              animatePhoto
              returnTo={returnTo}
            />
          ))}
        </div>
      ) : (
        <div className="finder-empty">
          <p className="eyebrow">A little room to change direction</p>
          <h2>No guide fits that combination yet.</h2>
          <p>
            Keep the curiosity. Loosen one detail, or start with a different way
            of spending the day.
          </p>
          <button
            className="button button-dark"
            type="button"
            onClick={() => change({ view: query.view })}
          >
            Show all experiences <ArrowRight size={18} />
          </button>
          <Link href="/collections">Or follow an editorial thread ↗</Link>
        </div>
      )}
      {!surprise && visibleMatches.length < matches.length && (
        <div className="compass-load-more">
          <p>
            Showing {visibleMatches.length} of {matches.length} ways in
          </p>
          <button
            className="button button-outline"
            type="button"
            onClick={() => {
              setVisibleCount((count) => count + resultsPageSize);
              trackEaEvent("compass_show_more", {
                visible_count: Math.min(
                  visibleCount + resultsPageSize,
                  matches.length,
                ),
              });
            }}
          >
            Show more experiences <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
