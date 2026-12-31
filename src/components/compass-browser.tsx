"use client";
import {
  emptyCompass,
  compassOptions,
  type compassPreview,
} from "@/lib/compass-preview";
import { readCard, type CardRow } from "@/lib/card-wire";
import { LocationPicker } from "./location-picker";
import {
  normalizeSearch,
  sensitiveRequest,
  searchDuration,
} from "@/lib/normalize-search";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  LayoutGrid,
  List,
  ArrowRight,
  Plus,
  Minus,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { fields } from "@/lib/catalog";
import {
  topicAndArea,
  orderFinderMatches,
  finderUrl,
  readFinderQuery,
  timeFits,
  participationModes,
  finderLimit,
  finderPageSize as pageSize,
  type FinderQuery,
} from "@/lib/experience-finder";
import { trackEaEvent } from "@/lib/analytics";
import { SurpriseDiscovery, type SurpriseDetails } from "./surprise-discovery";

import { ExperienceCardView } from "./experience-card";

export function CompassBrowser({
  rows,
  preview,
}: ReturnType<typeof compassPreview>) {
  const [all, setAll] = useState<CardRow[]>();
  const [failure, setFailure] = useState(false);
  const [intent, setIntent] = useState(false);
  const partial = !!preview && !all;
  const items = useMemo(
    () => (preview && all ? all : rows).map(readCard),
    [rows, all, preview],
  );
  // Next's router restores these parameters on browser Back and Forward.
  const parameters = useSearchParams();
  const applied = useMemo(
    () => readFinderQuery((key) => parameters.get(key)),
    [parameters],
  );
  // Preview locally. Only submission or a filter change adds a history entry.
  const [draft, setDraft] = useState<string | null>(null);
  const query = useMemo(
    () =>
      draft === null ? applied : { ...applied, q: draft.trim(), shown: "" },
    [applied, draft],
  );
  useEffect(() => {
    const restore = () => setDraft(null);
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);
  const {
    q,
    place,
    region,
    interest,
    field,
    mode,
    time,
    view,
    surprise,
    shown,
  } = query;
  const [ready, setReady] = useState(false);
  const [surpriseDetails, setSurpriseDetails] =
    useState<Record<string, SurpriseDetails>>();
  const [surpriseError, setSurpriseError] = useState(false);
  const [surpriseAttempt, setSurpriseAttempt] = useState(0);
  const [endVisible, setEndVisible] = useState(false);
  const [pastFilters, setPastFilters] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const filterButton = useRef<HTMLElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const pendingFirst = useRef<number | null>(null);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const observer = new IntersectionObserver(([entry]) => {
      setPastFilters(
        !entry.isIntersecting && entry.boundingClientRect.bottom < 0,
      );
    });
    observer.observe(form);
    // Retire the floating control before it can cover consent or footer actions.
    const end = new IntersectionObserver(([entry]) =>
      setEndVisible(entry.boundingClientRect.top < window.innerHeight),
    );
    if (endRef.current) end.observe(endRef.current);
    return () => {
      observer.disconnect();
      end.disconnect();
    };
  }, []);

  useEffect(() => {
    if (surprise !== "1" || surpriseDetails) return;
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

  const pending = partial && finderUrl(query) !== preview.url;
  useEffect(() => {
    if (!partial || (!intent && !pending)) return;
    const controller = new AbortController();
    fetch("/api/compass", { signal: controller.signal, cache: "no-store" })
      .then(async (r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((data: CardRow[]) => {
        if (!controller.signal.aborted) setAll(data);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailure(true);
      });
    return () => controller.abort();
  }, [partial, intent || pending]);
  const { places, areas, interests } = useMemo(
    () => (partial ? preview.options : compassOptions(items)),
    [items, partial, preview],
  );
  const locations = useMemo(
    () => [
      ...places.map(([key, label]) => ({ key, label, name: label })),
      ...areas.map((a) => ({ ...a, name: a.label.split(",")[0] })),
    ],
    [places, areas],
  );
  const exact =
    q && !place && !interest && !field && !mode && !time
      ? locations.filter((x) => normalizeSearch(x.name) === normalizeSearch(q))
      : [];
  const destination = exact.length === 1 ? exact[0] : undefined;
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const media = matchMedia("(max-width: 700px)");
    const sync = () => setPhone(media.matches);
    sync();
    // Keep text entered while the first page of cards was becoming interactive.
    const input = searchInput.current;
    if (input && input.value !== input.defaultValue) setDraft(input.value);
    setReady(true);
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  const listView =
    view === "list" ||
    (!view &&
      phone &&
      Boolean(q || place || interest || field || mode || time));
  const matches = useMemo(
    () => (partial ? items : orderFinderMatches(items, query)),
    [items, query, partial],
  );
  const total = partial ? preview.count : matches.length;
  const empty = partial
    ? preview.empty
    : !matches.length
      ? emptyCompass(items, query)
      : undefined;
  const { nearby, localOptions = [], correction } = empty ?? {};
  const limit = finderLimit(shown);
  const visible = matches.slice(0, limit);
  const parts = useMemo(
    () => (partial ? preview.parts : topicAndArea(items, query)),
    [items, query, partial, preview],
  );
  const active = [
    { key: "q", label: q ? `“${q}”` : "" },
    {
      key: "interest",
      label: interest
        ? (interests.find((option) => option.slug === interest)?.name ??
          interest)
        : "",
    },
    {
      key: "place",
      label:
        place && !region
          ? (places.find(([slug]) => slug === place)?.[1] ?? place)
          : "",
    },
    {
      key: "region",
      label: region
        ? (areas.find((option) => option.key === `${place}|${region}`)?.label ??
          region)
        : "",
    },
    {
      key: "mode",
      label: mode
        ? (participationModes.find((option) => option.value === mode)?.label ??
          mode)
        : "",
    },
    {
      key: "time",
      label: time
        ? (timeFits.find((option) => option.value === time)?.label ?? time)
        : "",
    },
    {
      key: "field",
      label: field
        ? (fields.find((option) => option.slug === field)?.name ?? field)
        : "",
    },
  ].filter(({ label }) => label);
  const moreCount = [mode, time, phone && interest, phone && place].filter(
    Boolean,
  ).length;

  function change(patch: FinderQuery, preserveCount = false) {
    setDraft(null);
    const next = {
      ...query,
      ...(!preserveCount && { shown: "" }),
      ...patch,
    };
    const url = finderUrl(next);
    if (url !== window.location.pathname + window.location.search) {
      window.history.pushState(null, "", url);
    }
  }

  useEffect(() => {
    if (
      pending ||
      pendingFirst.current === null ||
      pendingFirst.current >= limit
    )
      return;
    const firstNewLink = document.querySelectorAll<HTMLAnchorElement>(
      ".compass-results-frame .card-photo-link",
    )[pendingFirst.current];
    pendingFirst.current = null;
    firstNewLink?.focus();
  }, [limit, pending]);

  useEffect(() => {
    try {
      const key = "ea:compass-return";
      const returnState = JSON.parse(sessionStorage.getItem(key) || "null");
      if (returnState?.url !== finderUrl(query)) return;
      const link = Array.from(
        document.querySelectorAll<HTMLAnchorElement>(
          ".compass-results-frame .card-photo-link",
        ),
      ).find((candidate) => candidate.pathname === returnState?.path);
      if (!link) return;
      sessionStorage.removeItem(key);
      requestAnimationFrame(() => link.focus());
    } catch {
      // The URL still restores filters and result count when storage is disabled.
    }
  }, [query]);

  // A single, explicitly named relaxation is offered only on a zero-result search.
  const alternative = empty?.relax
    ? active.find(({ key }) => key === empty.relax)
    : undefined;

  const primaryFilters = (
    <>
      <label>
        <span>Interest</span>
        <select
          disabled={!ready}
          name="interest"
          value={interest}
          onChange={(event) =>
            change({ interest: event.target.value, field: "" })
          }
        >
          <option value="">All interests</option>
          {interests.map((option) => (
            <option key={option.slug} value={option.slug}>
              {option.name}
            </option>
          ))}
        </select>
      </label>
      <LocationPicker
        disabled={!ready}
        options={locations}
        value={region ? place + "|" + region : place || ""}
        choose={(key) => {
          const [country, city] = key.split("|");
          change({ place: country, region: city || "" });
        }}
      />
    </>
  );
  return (
    <div
      className="compass-browser"
      onFocusCapture={() => setIntent(true)}
      onPointerDownCapture={() => setIntent(true)}
    >
      <form
        ref={formRef}
        action="/explore"
        method="get"
        className="compass-finder"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          if (destination) {
            window.location.assign(
              "/places/" + destination.key.replace("|", "/"),
            );
            return;
          }
          change({ q: searchInput.current?.value.trim() ?? "" });
          trackEaEvent("compass_search");
          results.current?.focus({ preventScroll: true });
        }}
      >
        <div className="compass-query">
          <label htmlFor="compass-query-input">Search experiences</label>
          <div className="compass-input">
            <Search size={18} aria-hidden="true" />
            <input
              id="compass-query-input"
              ref={searchInput}
              onChange={(event) => setDraft(event.currentTarget.value)}
              type="search"
              name="q"
              maxLength={200}
              value={draft ?? q ?? ""}
              placeholder="Kyoto or pottery"
            />
            <button
              type="submit"
              className="compass-submit"
              aria-label="Search"
            >
              <ArrowRight size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
        {!phone && primaryFilters}
        {/* The browser can open the disclosure even while the JS bundle loads. */}
        <details className="compass-disclosure" suppressHydrationWarning>
          <summary
            ref={filterButton}
            className="compass-filter-button"
            aria-controls="compass-filters"
          >
            <span>
              <strong>
                {phone ? "Filters" : "More filters"}
                {moreCount > 0 && ` (${moreCount})`}
              </strong>
            </span>
            <Minus className="collapse-icon" size={20} aria-hidden="true" />
            <Plus className="expand-icon" size={20} aria-hidden="true" />
          </summary>
          <div className="compass-extra" id="compass-filters">
            {!ready && (
              <p className="compass-preparing" role="status">
                Loading filters…
              </p>
            )}
            {phone && primaryFilters}
            <label>
              <span>Participation</span>
              <select
                disabled={!ready}
                name="mode"
                value={mode}
                onChange={(event) => change({ mode: event.target.value })}
              >
                <option value="">Any role</option>
                {participationModes.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span>Time to allow</span>
              <select
                disabled={!ready}
                name="time"
                value={time}
                onChange={(event) => change({ time: event.target.value })}
              >
                <option value="">Any length</option>
                {timeFits.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </details>
        {!ready &&
          Object.entries({ place, region, interest, time, mode, view }).map(
            ([name, value]) =>
              value ? (
                <input key={name} type="hidden" name={name} value={value} />
              ) : null,
          )}
        <input type="hidden" name="field" value={field} />
      </form>
      {pastFilters && !endVisible && (
        <button
          className="compass-filters-jump"
          type="button"
          onClick={() => {
            filterButton.current?.focus({ preventScroll: true });
            formRef.current?.scrollIntoView({ block: "start" });
          }}
        >
          <SlidersHorizontal size={17} aria-hidden="true" /> Filters
          {active.length > 0 && ` (${active.length})`}
        </button>
      )}
      {(time === "hour" ||
        time === "two-hours" ||
        searchDuration(query.q ?? "").time) && (
        <p className="visit-time-note">
          Allow extra time for travel and queues. Check opening hours and entry
          in each guide.
        </p>
      )}
      {!pending &&
        matches.length > 0 &&
        /\b(?:in the rain|rainy day|indoors?)\b/i.test(query.q ?? "") && (
          <p className="visit-time-note">
            Indoor activities. Allow for the journey between venues.
          </p>
        )}
      {active.length > 0 && (
        <div className="compass-active" aria-label="Active filters">
          {parts &&
            [parts.name, parts.topic].map((label, i) => (
              <button
                type="button"
                key={label}
                aria-label={`Remove ${label}`}
                onClick={() => {
                  change({ q: i === 0 ? parts.topic : parts.name });
                  results.current?.focus({ preventScroll: true });
                }}
              >
                {label} <X size={14} aria-hidden="true" />
              </button>
            ))}
          {active
            .filter(({ key }) => !parts || key !== "q")
            .map(({ key, label }) => (
              <button
                key={key}
                type="button"
                aria-label={`Remove ${label}`}
                onClick={() => {
                  change({
                    [key]: "",
                    ...(key === "place" && { region: "" }),
                    ...(key === "region" && { place: "" }),
                  });
                  results.current?.focus({ preventScroll: true });
                }}
              >
                {label}
                <X size={14} aria-hidden="true" />
              </button>
            ))}
          {destination && (
            <Link
              className="compass-destination text-link"
              href={"/places/" + destination.key.replace("|", "/")}
            >
              Explore {destination.name} ↗
            </Link>
          )}
          {(active.length > 1 || parts) && (
            <button
              type="button"
              className="compass-clear"
              onClick={() => {
                change({
                  q: "",
                  interest: "",
                  place: "",
                  region: "",
                  mode: "",
                  time: "",
                  field: "",
                });
                results.current?.focus({ preventScroll: true });
              }}
            >
              Clear filters
            </button>
          )}
        </div>
      )}
      <div
        className="compass-results-bar"
        ref={results}
        id="compass-results"
        tabIndex={-1}
      >
        <div>
          <h2 className="sr-only">Experiences</h2>
          <p aria-live="polite" aria-atomic="true">
            {pending
              ? failure
                ? "Search interrupted"
                : "Searching…"
              : total + (total === 1 ? " guide" : " guides")}
          </p>
        </div>
        <div className="compass-display">
          <button
            type="button"
            className="compass-surprise"
            aria-pressed={surprise === "1"}
            onClick={() =>
              change({ surprise: surprise === "1" ? "" : "1" }, true)
            }
          >
            {surprise === "1" ? "All matches" : "Surprise me"}{" "}
            <ArrowRight size={15} aria-hidden="true" />
          </button>
          {surprise !== "1" && (
            <div className="compass-views" aria-label="Results view">
              <button
                type="button"
                aria-label="Grid view"
                aria-pressed={!listView}
                onClick={() => change({ view: "grid" }, true)}
              >
                <LayoutGrid size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="List view"
                aria-pressed={listView}
                onClick={() => change({ view: "list" }, true)}
              >
                <List size={19} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
      {pending ? (
        <div className="finder-empty" role="status">
          {failure ? (
            <a className="button button-dark" href={finderUrl(query)}>
              Reload these results
            </a>
          ) : (
            "Loading the full catalogue…"
          )}
        </div>
      ) : !matches.length ? (
        <div className="finder-empty">
          <h3>
            {nearby && q ? (
              <>No exact match for “{q}” in our guides.</>
            ) : (
              "No guide matches these filters."
            )}
          </h3>
          {sensitiveRequest.test(query.q ?? "") && (
            <p>
              We couldn’t verify every requirement. Check directly with the
              venue.
            </p>
          )}
          {nearby && localOptions.length > 0 && (
            <div className="nearby-options">
              <p>
                Other ideas in {nearby.name}. These keep your location and
                filters, but do not match the full search.
              </p>
              <div className="experience-grid">
                {localOptions.map((item) => (
                  <ExperienceCardView
                    key={item.id}
                    item={item}
                    local
                    returnTo={finderUrl(query) + "#compass-results"}
                  />
                ))}
              </div>
            </div>
          )}
          {correction ? (
            <button
              type="button"
              className="button button-dark"
              onClick={() => change({ q: correction }, true)}
            >
              Search for {correction} instead{" "}
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          ) : nearby ? (
            <Link
              className="button button-dark"
              href={`/places/${nearby.place}/${nearby.region}`}
            >
              Browse all guides in {nearby.name}{" "}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          ) : alternative ? (
            <button
              className="button button-dark"
              type="button"
              onClick={() => {
                change({
                  [alternative.key]: "",
                  ...(alternative.key === "place" && { region: "" }),
                  ...(alternative.key === "region" && { place: "" }),
                });
                results.current?.focus({ preventScroll: true });
              }}
            >
              {active.length === 1 ? (
                "Browse all experiences"
              ) : (
                <>Search without {alternative.label}</>
              )}
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          ) : (
            <p>
              Try a different search, or{" "}
              <Link className="text-link" href="/places">
                start with a destination
              </Link>
              .
            </p>
          )}
        </div>
      ) : surprise === "1" ? (
        surpriseDetails ? (
          <SurpriseDiscovery
            key={finderUrl({ ...query, shown: "", view: "" })}
            matches={matches.flatMap((item, index) => {
              const details = surpriseDetails[item.id];
              return details ? [{ item, index, details }] : [];
            })}
            returnTo={finderUrl(query) + "#compass-results"}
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
      ) : (
        <div
          className="compass-results-frame"
          onClickCapture={(event) => {
            if (
              draft !== null &&
              event.target instanceof Element &&
              event.target.closest("a[href^='/experiences/']")
            )
              window.history.replaceState(null, "", finderUrl(query));
          }}
          onClick={(event) => {
            if (
              event.target instanceof Element &&
              event.target.closest("a.card-photo-link, .card-content h3 a")
            ) {
              const link = event.target.closest<HTMLAnchorElement>("a");
              if (
                link &&
                !event.metaKey &&
                !event.ctrlKey &&
                !event.shiftKey &&
                !event.altKey
              ) {
                try {
                  sessionStorage.setItem(
                    "ea:compass-return",
                    JSON.stringify({
                      path: link.pathname,
                      url: finderUrl(query),
                    }),
                  );
                } catch {
                  // Browsing works without storage.
                }
              }
              trackEaEvent("compass_open_guide");
            }
          }}
        >
          <div className={`experience-grid ${listView ? "list-view" : ""}`}>
            {visible.map((item, position) => (
              <ExperienceCardView
                key={item.id}
                item={item}
                index={position}
                eager={position === 0}
                rowOnPhone={listView}
                animatePhoto
                returnTo={finderUrl(query) + "#compass-results"}
              />
            ))}
          </div>
        </div>
      )}
      {!pending && surprise !== "1" && visible.length < total && (
        <form
          className="compass-load-more"
          action="/explore#compass-results"
          method="get"
          onSubmit={(event) => {
            event.preventDefault();
            pendingFirst.current = visible.length;
            change({ shown: String(limit + pageSize) }, true);
            trackEaEvent("compass_show_more", {
              visible_count: Math.min(limit + pageSize, total),
            });
          }}
        >
          {Object.entries({ ...query, shown: String(limit + pageSize) }).map(
            ([name, value]) =>
              value ? (
                <input key={name} type="hidden" name={name} value={value} />
              ) : null,
          )}
          <p>
            Showing {visible.length} of {total} guides
          </p>
          <button type="submit" className="button button-outline">
            Show more experiences <ArrowRight size={18} aria-hidden="true" />
          </button>
        </form>
      )}
      <div ref={endRef} aria-hidden="true" style={{ height: 1 }} />
    </div>
  );
}
