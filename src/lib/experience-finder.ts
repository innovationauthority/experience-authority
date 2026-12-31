import {
  discoveryTerms,
  interestForSlug,
  matchesInterest,
  normalizeSearch,
  regionDisplayName,
  type Field,
} from "./catalog";

import {
  discoveryProfiles,
  timeFits as profileTimes,
} from "./discovery-profiles";
import {
  searchTerms,
  activityVocabulary,
  servesIntent,
  termMatches,
  tokens,
  searchDuration,
  citySpellingMatch,
} from "./normalize-search";
import { fitsHour, fitsTwoHours, withinSearchTime } from "./visit-time";

export const timeFits = [
  { value: "hour", label: "About an hour or less" },
  { value: "two-hours", label: "One to two hours" },
  ...profileTimes,
] as const;
export function matchesTime(slug: string, value?: string) {
  if (!value) return true;
  if (value === "two-hours") return fitsTwoHours(slug);
  return value === "hour"
    ? fitsHour(slug)
    : discoveryProfiles[slug]?.time === value;
}
export { discoveryProfiles, participationModes } from "./discovery-profiles";
export type { DiscoveryProfile } from "./discovery-profiles";

export type FinderItem = {
  slug: string;
  title: string;
  summary: string;
  place: string;
  country: string;
  countrySlug: string;
  regionSlug?: string;
  field: Field;
};
export type FinderQuery = {
  q?: string;
  interest?: string;
  place?: string;
  region?: string;
  field?: string;
  mode?: string;
  time?: string;
  view?: string;
  surprise?: string;
  shown?: string;
};
export const finderPageSize = 9;
export function finderLimit(value?: string) {
  const count = Number(value);
  return Number.isInteger(count) &&
    count >= finderPageSize &&
    count <= 2000 &&
    count % finderPageSize === 0
    ? count
    : finderPageSize;
}

// Only suggest an explicit change of scope. Never silently drop other terms.
export function nearbySearchArea(items: FinderItem[], query: FinderQuery) {
  const terms = searchTerms(query.q ?? "");
  if (terms.length < 2) return;
  // Reserve the entire place name before considering a nested name (York).
  const phrase = (" " + terms.join(" ") + " ").replace(
    /\bnew york\b(?! city\b)/g,
    "new york city",
  );
  const newYork = phrase.includes(" new york city ");
  const candidates = new Map<
    string,
    { name: string; place: string; region: string }
  >();
  for (const item of items) {
    if (
      !item.regionSlug ||
      (query.place && query.place !== item.countrySlug) ||
      (query.region && query.region !== item.regionSlug)
    )
      continue;
    const name = regionDisplayName(
      item.countrySlug,
      item.regionSlug,
      item.place,
    );
    const token = searchTerms(name).join(" ");
    if (newYork && token === "york") continue;
    if (
      token.length >= 3 &&
      phrase.includes(" " + token + " ") &&
      token !== terms.join(" ")
    )
      candidates.set(item.countrySlug + "/" + item.regionSlug, {
        name,
        place: item.countrySlug,
        region: item.regionSlug,
      });
  }
  if (candidates.size === 1) return candidates.values().next().value;
}

// Only offer a correction. Never silently change a destination or remove a qualifier.
export function suggestedCity(items: FinderItem[], query: FinderQuery) {
  const word = normalizeSearch(query.q ?? "").trim();
  if (!word || word.length > 80) return;
  const names = new Set<string>();
  for (const item of items) {
    if (
      !item.regionSlug ||
      (query.place && query.place !== item.countrySlug) ||
      (query.region && query.region !== item.regionSlug)
    )
      continue;
    const name = regionDisplayName(
      item.countrySlug,
      item.regionSlug,
      item.place,
    );
    if (citySpellingMatch(word, name)) names.add(name);
  }
  if (names.size === 1) return [...names][0];
}

// Split only exact two-part searches. Free text and qualifiers stay intact.
export function topicAndArea(items: FinderItem[], query: FinderQuery) {
  const words = searchTerms(query.q ?? "");
  if (words.length < 2) return;
  const topics = [
    "food",
    "eat",
    "culinary",
    "gastronomy",
    "design",
    "nature",
    "outdoors",
    "wellbeing",
  ];
  const topic = words.find((word) => topics.includes(word));
  if (!topic) return;
  const area = nearbySearchArea(items, query);
  if (!area) return;
  const place = searchTerms(area.name).join(" ");
  const phrase = words.join(" ");
  if (phrase !== topic + " " + place && phrase !== place + " " + topic) return;
  return { topic, name: area.name };
}

const tokenCache = new WeakMap<FinderItem, Set<string>>();
function finderTokens(item: FinderItem) {
  const cached = tokenCache.get(item);
  if (cached) return cached;
  const profile = discoveryProfiles[item.slug];
  const haystack = normalizeSearch(
    [
      item.title,
      item.slug,
      item.regionSlug,
      item.summary,
      item.place,
      item.regionSlug
        ? regionDisplayName(item.countrySlug, item.regionSlug, item.place)
        : "",
      item.country,
      item.field,
      discoveryTerms(item),
      activityVocabulary[item.slug] ?? "",
      ...(profile?.keywords ?? []),
    ].join(" "),
  );
  const index = tokens(haystack);
  tokenCache.set(item, index);
  return index;
}
export function matchesFinder(item: FinderItem, query: FinderQuery) {
  if (
    (query.place && query.place !== item.countrySlug) ||
    (query.region && query.region !== item.regionSlug)
  )
    return false;
  const input = (query.q ?? "").trim();
  if (input && !servesIntent(item.slug, input.toLowerCase())) return false;
  const { time: requested, text: search, strict } = searchDuration(input);
  if (requested && !withinSearchTime(item.slug, requested, strict))
    return false;
  const isNewYorkCityAlias = search.toLowerCase() === "nyc";
  const profile = discoveryProfiles[item.slug];
  const interest = interestForSlug(query.interest);
  const words = search ? searchTerms(search) : [];
  const indexed = words.length ? finderTokens(item) : undefined;
  return (
    (isNewYorkCityAlias
      ? item.regionSlug === "new-york-city"
      : !indexed || words.every((term) => termMatches(indexed, term))) &&
    (!interest || matchesInterest(item, interest)) &&
    (!query.field || item.field === query.field) &&
    (!query.mode ||
      Boolean(profile?.modes.some((mode) => mode === query.mode))) &&
    matchesTime(item.slug, query.time)
  );
}

/** Sort exact locality matches ahead of general keyword matches. */
export function orderFinderMatches<T extends FinderItem>(
  items: T[],
  query: FinderQuery,
) {
  const matches = items.filter((item) => matchesFinder(item, query));
  const needle = normalizeSearch(query.q ?? "").trim();
  if (!needle) return matches;
  const intent = searchTerms(needle);
  const ranked = matches.map((item) => {
    const area = normalizeSearch(
      item.regionSlug
        ? regionDisplayName(item.countrySlug, item.regionSlug, item.place)
        : "",
    );
    const place = normalizeSearch(item.place.split(",")[0]);
    const title = normalizeSearch(item.title);
    const score =
      area === needle || place === needle
        ? 3
        : area.startsWith(needle + " ")
          ? 2
          : title.includes(needle)
            ? 1
            : 0;
    const activity = tokens(activityVocabulary[item.slug] ?? "");
    const specific = intent.some((term) => termMatches(activity, term));
    return { item, score, specific };
  });
  // A named destination wins over unrelated text fragments (Porto vs Porto Novo).
  const local = ranked.some(({ score }) => score === 3);
  return ranked
    .filter(
      ({ score, item }) =>
        !local || score === 3 || normalizeSearch(item.country) === needle,
    )
    .sort(
      (a, b) => b.score - a.score || Number(b.specific) - Number(a.specific),
    )
    .map(({ item }) => item);
}

const finderKeys = [
  "q",
  "interest",
  "place",
  "region",
  "field",
  "mode",
  "time",
  "view",
  "surprise",
  "shown",
] as const satisfies readonly (keyof FinderQuery)[];

export function readFinderQuery(
  read: (key: keyof FinderQuery) => unknown,
): FinderQuery {
  const query: FinderQuery = Object.fromEntries(
    finderKeys.map((key) => {
      const value = read(key);
      return [key, typeof value === "string" ? value.slice(0, 200) : ""];
    }),
  );
  if (query.region?.includes("|")) {
    const [country, region] = query.region.split("|");
    query.place = country;
    query.region = region;
  }
  query.shown = finderLimit(query.shown) > finderPageSize ? query.shown : "";
  return query;
}

export function finderUrl(query: FinderQuery) {
  const params = new URLSearchParams();
  for (const key of finderKeys) {
    const value = query[key]?.trim();
    if (
      value &&
      !(
        key === "view" &&
        value === "grid" &&
        !query.q?.trim() &&
        !query.place &&
        !query.interest &&
        !query.field &&
        !query.mode &&
        !query.time
      )
    )
      params.set(key, value);
  }
  return `/explore${params.size ? `?${params}` : ""}`;
}

export function compassReturnHref(from: unknown) {
  const match =
    typeof from === "string" &&
    /^\/explore(?:\?([^#]*))?#compass-results$/.exec(from);
  if (!match) return undefined;
  const params = new URLSearchParams(match[1]);
  return (
    finderUrl(readFinderQuery((key) => params.get(key))) + "#compass-results"
  );
}
