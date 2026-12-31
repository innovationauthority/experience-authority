import { areaOptions, browseInterests, matchesInterest } from "./catalog";
import {
  suggestedCity,
  nearbySearchArea,
  matchesFinder,
  finderLimit,
  finderUrl,
  orderFinderMatches,
  topicAndArea,
  type FinderQuery,
} from "./experience-finder";
import type { CardExperience } from "./catalog-projections";
import { sensitiveRequest } from "./normalize-search";
import { cardRow } from "./card-wire";

export function compassOptions(items: CardExperience[]) {
  return {
    places: [
      ...new Map(items.map((item) => [item.countrySlug, item.country])),
    ].sort((a, b) => a[1].localeCompare(b[1])),
    areas: areaOptions(items),
    interests: browseInterests
      .filter((option) => items.some((item) => matchesInterest(item, option)))
      .map(({ slug, name }) => ({ slug, name })),
  };
}

// Curate the fallback on the complete directory, including on first render.
// Local options are explicitly labelled and never satisfy a sensitive query.
export function emptyCompass(items: CardExperience[], query: FinderQuery) {
  const nearby = nearbySearchArea(items, query);
  const localOptions =
    nearby &&
    (query.interest || query.field || query.mode) &&
    !sensitiveRequest.test(query.q ?? "")
      ? orderFinderMatches(items, {
          ...query,
          q: "",
          place: nearby.place,
          region: nearby.region,
        }).slice(0, 3)
      : [];
  const relax = (
    ["q", "interest", "place", "region", "mode", "time", "field"] as const
  ).find(
    (key) =>
      query[key] &&
      !(key === "place" && query.region) &&
      items.some((item) =>
        matchesFinder(item, {
          ...query,
          [key]: "",
          ...(key === "region" && { place: "" }),
          ...(key === "place" && { region: "" }),
        }),
      ),
  );
  return {
    nearby,
    localOptions,
    relax,
    correction: suggestedCity(items, query),
  };
}

export function compassPreview(items: CardExperience[], query: FinderQuery) {
  const matches = orderFinderMatches(items, query);
  // Random discovery needs the complete pool.
  if (
    query.surprise === "1" ||
    (matches.length === items.length &&
      matches.length <= finderLimit(query.shown))
  )
    return { rows: items.map(cardRow) };
  return {
    rows: matches.slice(0, finderLimit(query.shown)).map(cardRow),
    preview: {
      url: finderUrl(query),
      count: matches.length,
      parts: topicAndArea(items, query),
      empty: matches.length ? undefined : emptyCompass(items, query),
      options: compassOptions(items),
    },
  };
}
