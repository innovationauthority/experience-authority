"use client";
import { releaseLead } from "@/lib/release-lead";
import { readCard, type CardRow } from "@/lib/card-wire";

import Link from "next/link";
import { useState, useMemo } from "react";
import {
  browseInterests as interests,
  interestForSlug,
  matchesInterest,
  areaOptions,
} from "@/lib/catalog";
import {
  areaKey,
  savedAreas,
  withinPublicationWeek,
  type DiscoveryChoice,
} from "@/lib/discovery-choices";
import { usePassport } from "./passport-provider";
import type { CardExperience } from "@/lib/catalog-projections";
import { ExperienceCardView } from "./experience-card";
import { ProgressiveGrid } from "./progressive-grid";

type ReleaseItem = CardExperience & { date: string };
const allReleases = {
  period: "",
  interest: "",
  country: "",
  region: "",
  personal: false,
};
const releaseDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function NewGuideBrowser({
  rows,
  releaseCount,
  allPlaces,
  today,
  reviewedPlaces = [],
}: {
  releaseCount: number;
  rows: (readonly [CardRow, string])[];
  allPlaces: Pick<DiscoveryChoice, "id" | "countrySlug" | "regionSlug">[];
  today: string;
  reviewedPlaces?: {
    id: string;
    title: string;
    slug: string;
    countrySlug: string;
    regionSlug: string;
  }[];
}) {
  const first = useMemo<ReleaseItem[]>(
    () => rows.map(([row, date]) => ({ ...readCard(row), date })),
    [rows],
  );
  const [archive, setArchive] = useState<ReleaseItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const items = useMemo(() => first.concat(archive), [first, archive]);
  const complete =
    archive.length > 0 ||
    new Set(first.map((i) => i.date)).size >= releaseCount;
  async function loadArchive() {
    if (complete || loading) return;
    setLoading(true);
    setFailed(false);
    try {
      const response = await fetch("/api/release-archive", {
        credentials: "omit",
        cache: "no-store",
      });
      if (!response.ok) throw Error();
      const payload = await response.json();
      if (
        payload.today !== today ||
        payload.latest !== first[0]?.date ||
        payload.count !== releaseCount ||
        !payload.rows?.length
      )
        throw Error();
      setArchive(
        payload.rows.map(([row, date]: readonly [CardRow, string]) => ({
          ...readCard(row),
          date,
        })),
      );
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }
  const { data, ready } = usePassport();
  const [editionCount, setEditionCount] = useState(1);
  const [filters, setFilters] = useState(allReleases);
  const { period, interest, country, region, personal } = filters;
  const saved = Object.keys(data.saved);
  const areas = savedAreas([...first, ...allPlaces], saved);
  const weekCount = items.filter((item) =>
    withinPublicationWeek(item.date, today),
  ).length;
  const inSavedPlaces = items.filter(
    (item) =>
      withinPublicationWeek(item.date, today) &&
      areas.has(areaKey(item) || "") &&
      !saved.includes(item.id),
  );
  const savedPlaceReviews = reviewedPlaces
    .filter((item) => areas.has(areaKey(item) || ""))
    .slice(0, 3);
  const selectedInterest = interestForSlug(interest);
  const visible = items.filter(
    (item) =>
      (!period || withinPublicationWeek(item.date, today)) &&
      (!selectedInterest || matchesInterest(item, selectedInterest)) &&
      (!country || item.countrySlug === country) &&
      (!region || item.regionSlug === region) &&
      (!personal ||
        (areas.has(areaKey(item) || "") && !saved.includes(item.id))),
  );
  const dates = [...new Set(visible.map((item) => item.date))];
  const countries = [
    ...new Map(items.map((item) => [item.countrySlug, item.country])).entries(),
  ].sort((a, b) => a[1].localeCompare(b[1]));
  const cityOptions = areaOptions(items, country);
  const hasFilters = Boolean(period || interest || country || region);
  const countLabel = `${visible.length} ${visible.length === 1 ? "matching guide" : "matching guides"} in the archive`;
  function change(next: typeof allReleases) {
    setFilters(next);
    setEditionCount(1);
  }

  return (
    <div className="new-guide-browser">
      {ready && areas.size > 0 && (
        <aside id="saved-places" className="saved-place-updates">
          <h2>In your saved places</h2>
          {savedPlaceReviews.length ? (
            <ul>
              {savedPlaceReviews.map((item) => (
                <li key={item.id}>
                  <Link href={`/experiences/${item.slug}`}>
                    {item.title} · Sources checked →
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            !inSavedPlaces.length && (
              <p>
                No recent updates here.{" "}
                <Link href="/today">See today’s discovery →</Link>
              </p>
            )
          )}
        </aside>
      )}
      <div className="new-guide-tools">
        {weekCount > 0 && (
          <div className="new-guide-summary">
            <p>
              <strong>{weekCount}</strong>{" "}
              {weekCount === 1 ? "new guide" : "new guides"} in the past 7 days
            </p>
          </div>
        )}
        <details
          className="new-filter-disclosure"
          onToggle={(e) => {
            if (e.currentTarget.open) void loadArchive();
          }}
        >
          <summary>
            Filter by date, interest or place
            {hasFilters ? " · filters active" : ""}
          </summary>
          {complete ? (
            <div className="local-planning-filters new-guide-filters">
              <label>
                Published
                <select
                  value={period}
                  onChange={(event) =>
                    change({ ...filters, period: event.target.value })
                  }
                >
                  <option value="">All publication dates</option>
                  <option value="week">Past 7 days</option>
                </select>
              </label>
              <label>
                What interests you
                <select
                  value={interest}
                  onChange={(event) =>
                    change({ ...filters, interest: event.target.value })
                  }
                >
                  <option value="">All interests</option>
                  {interests
                    .filter((entry) =>
                      items.some((item) => matchesInterest(item, entry)),
                    )
                    .map((entry) => (
                      <option value={entry.slug} key={entry.slug}>
                        {entry.name}
                      </option>
                    ))}
                </select>
              </label>
              <label>
                Country or territory
                <select
                  value={country}
                  onChange={(event) =>
                    change({
                      ...filters,
                      country: event.target.value,
                      region: "",
                    })
                  }
                >
                  <option value="">Anywhere</option>
                  {countries.map(([slug, name]) => (
                    <option value={slug} key={slug}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>
              {cityOptions.length > 0 && (
                <label>
                  City or area
                  <select
                    value={region ? `${country}|${region}` : ""}
                    onChange={(event) => {
                      const [selectedCountry, selectedRegion = ""] =
                        event.target.value.split("|");
                      change({
                        ...filters,
                        country: selectedCountry || country,
                        region: selectedRegion,
                      });
                    }}
                  >
                    <option value="">
                      {country ? "Every area here" : "Anywhere"}
                    </option>
                    {cityOptions.map(({ key, label }) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>
          ) : (
            <p role="status">
              {failed
                ? "Filters unavailable. Refresh to try again."
                : "Loading all editions…"}
            </p>
          )}
        </details>
        {ready && areas.size > 0 && (
          <div className="new-personal">
            <button
              type="button"
              className="button button-outline"
              aria-pressed={personal}
              onClick={() =>
                change({
                  ...allReleases,
                  personal: !personal,
                  period: personal ? "" : "week",
                })
              }
            >
              {personal
                ? "Show all places again"
                : `New in my saved places (${inSavedPlaces.length})`}
            </button>
            <p>
              See unsaved guides from the same cities or areas. Private in this
              browser.
            </p>
          </div>
        )}
      </div>
      <div className={hasFilters ? "new-filter-result" : "sr-only"}>
        <p className="destination-result" role="status" aria-atomic="true">
          {hasFilters ? countLabel : ""}
        </p>
        {hasFilters && visible.length > 0 && (
          <button
            className="reset-link"
            type="button"
            onClick={() => change(allReleases)}
          >
            Clear filters
          </button>
        )}
      </div>
      {!visible.length && (
        <div className="finder-empty">
          <h2>
            {personal
              ? "Nothing new for these saved places yet."
              : "No new guide fits this combination yet."}
          </h2>
          <p>Try another city or area, or widen the publication dates.</p>
          <button
            type="button"
            className="button button-dark"
            onClick={() => change(allReleases)}
          >
            See all published guides
          </button>
        </div>
      )}
      {dates.slice(0, editionCount).map((date) => {
        const group = visible.filter((item) => item.date === date);
        const label = releaseDate.format(new Date(date));
        return (
          <section className="release-section" key={date}>
            <div className="section-heading">
              <div>
                <p className="eyebrow">
                  {!hasFilters && date === items[0]?.date
                    ? "Latest edition"
                    : `${group.length} ${group.length === 1 ? "guide" : "guides"}`}
                </p>
                <h2>
                  <time dateTime={date}>{label}</time>
                </h2>
              </div>
            </div>
            {!hasFilters &&
              date === items[0]?.date &&
              releaseLead.slugs.every((slug, i) => group[i]?.slug === slug) && (
                <p className="release-lede">
                  <strong>Three to start with.</strong> {releaseLead.line}
                </p>
              )}
            <ProgressiveGrid
              key={`${date}:${period}:${interest}:${country}:${region}:${personal}`}
              heading={`Guides published ${label}`}
              initialCount={6}
              step={6}
              surface={`new-guides-${date}`}
            >
              {group.map((item, position) => (
                <ExperienceCardView
                  key={item.id}
                  item={item}
                  eager={date === dates[0] && position < 3}
                />
              ))}
            </ProgressiveGrid>
          </section>
        );
      })}
      {failed && (
        <p role="alert">
          The archive could not load. <a href="/new">Refresh this page</a> to
          try again.
        </p>
      )}
      {editionCount >= dates.length && !complete && !personal && (
        <button
          className="button button-outline"
          type="button"
          disabled={loading}
          onClick={async () => {
            await loadArchive();
            setEditionCount(dates.length + 1);
          }}
        >
          {loading
            ? "Loading editions…"
            : "Show earlier edition (" +
              (releaseCount - dates.length) +
              " remaining)"}
        </button>
      )}
      {editionCount < dates.length && (
        <button
          className="button button-outline"
          type="button"
          onClick={() => setEditionCount(editionCount + 1)}
        >
          Show earlier edition (
          {(complete || personal ? dates.length : releaseCount) - editionCount}{" "}
          remaining)
        </button>
      )}
    </div>
  );
}
