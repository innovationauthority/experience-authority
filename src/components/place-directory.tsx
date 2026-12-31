"use client";

import Link from "next/link";
import { Children, useState, type ReactNode } from "react";
import { Search } from "lucide-react";
import { normalizeSearch } from "@/lib/catalog";
import { finderUrl } from "@/lib/experience-finder";
export function PlaceDirectory({
  places,
  featured,
  children,
}: {
  places: {
    slug: string;
    name: string;
    regions: { slug: string; name: string }[];
  }[];
  children: ReactNode;
  featured?: ReactNode;
}) {
  const [visibleCount, setVisibleCount] = useState(6);
  const [query, setQuery] = useState("");
  const terms = normalizeSearch(query).trim().split(/\s+/).filter(Boolean);
  const cards = Children.toArray(children);
  const matches = places.flatMap((place, index) => {
    if (!terms.length) return [{ place, index, regions: [] }];
    const country = normalizeSearch(place.name);
    const isCountry = terms.every((term) => country.includes(term));
    const regions = isCountry
      ? []
      : place.regions.filter((region) => {
          const location = country + " " + normalizeSearch(region.name);
          return terms.every((term) => location.includes(term));
        });
    return isCountry || regions.length ? [{ place, index, regions }] : [];
  });
  const cities = matches.flatMap(({ place, regions }) =>
    regions.map((region) => ({ place, region })),
  );
  return (
    <div className="place-directory">
      <div className="place-directory-search" role="search">
        <Search size={21} aria-hidden="true" />
        <label className="sr-only" htmlFor="destination-search">
          Find a city, region or country
        </label>
        <input
          id="destination-search"
          type="search"
          maxLength={100}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setVisibleCount(6);
          }}
          placeholder="City, region or country"
        />
      </div>
      {!terms.length && featured}
      {cities.length > 0 && (
        <nav className="matching-areas" aria-label="Matching cities and areas">
          {cities.slice(0, visibleCount).map(({ place, region }) => (
            <Link
              key={place.slug + "/" + region.slug}
              href={"/places/" + place.slug + "/" + region.slug}
            >
              <span>
                {region.name} <small>{place.name}</small>
              </span>{" "}
              <span aria-hidden="true">→</span>
            </Link>
          ))}
          {cities.length > visibleCount && (
            <button
              className="button button-outline"
              type="button"
              onClick={() => setVisibleCount(visibleCount + 6)}
            >
              More places
            </button>
          )}
        </nav>
      )}
      <p
        className={terms.length ? "sr-only" : "section-note"}
        aria-live="polite"
      >
        {cities.length > 0
          ? cities.length + (cities.length === 1 ? " area in " : " areas in ")
          : null}
        {matches.length}{" "}
        {matches.length === 1
          ? "country or territory"
          : "countries & territories"}
      </p>
      {matches.length ? (
        <>
          <div className="place-card-grid">
            {matches.slice(0, visibleCount).map(({ index }) => cards[index])}
          </div>
          {visibleCount < matches.length && (
            <button
              type="button"
              className="button button-outline"
              onClick={() => setVisibleCount(visibleCount + 6)}
            >
              Show more destinations ({matches.length - visibleCount} remaining)
            </button>
          )}
        </>
      ) : (
        <div className="finder-empty">
          <h2>We have not published a guide here yet.</h2>
          <p>
            Our coverage is growing place by place. Explore another destination
            or follow the experience that interests you.
          </p>
          <button
            type="button"
            className="button button-dark"
            onClick={() => setQuery("")}
          >
            See all destinations
          </button>
          <Link href={finderUrl({ q: query })}>
            Search Compass for “{query}” ↗
          </Link>
        </div>
      )}
    </div>
  );
}
