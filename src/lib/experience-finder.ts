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
import { searchTerms, activityVocabulary, variants } from "./normalize-search";
import { fitsHour, fitsTwoHours } from "./visit-time";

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
export function finderLimit(value?: string) {
  const count = Number(value);
  return Number.isInteger(count) &&
    count >= 18 &&
    count <= 2000 &&
    count % 18 === 0
    ? count
    : 18;
}

// Only suggest an explicit change of scope. Never silently drop other terms.
export function nearbySearchArea(items: FinderItem[], query: FinderQuery) {
  const terms = searchTerms(query.q ?? "");
  if (terms.length < 2) return;
  const phrase = " " + terms.join(" ") + " ";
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
  if (!/^[\p{L}]{4,32}$/u.test(word)) return;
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
    const candidate = normalizeSearch(name);
    if (candidate === word || Math.abs(candidate.length - word.length) > 1)
      continue;
    let i = 0;
    while (candidate[i] === word[i]) i++;
    if (
      candidate.slice(i + 1) === word.slice(i) ||
      candidate.slice(i) === word.slice(i + 1) ||
      candidate.slice(i + 1) === word.slice(i + 1) ||
      (candidate[i] === word[i + 1] &&
        candidate[i + 1] === word[i] &&
        candidate.slice(i + 2) === word.slice(i + 2))
    )
      names.add(name);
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

export function matchesFinder(item: FinderItem, query: FinderQuery) {
  const input = (query.q ?? "").trim();
  const duration = input.match(/\b(1|one|an|2|two)\s*(?:hours?|hrs?|h)\b/i);
  const requested =
    duration && (/^(2|two)$/i.test(duration[1]) ? "two-hours" : "hour");
  if (requested && !matchesTime(item.slug, requested)) return false;
  const search = duration ? input.replace(duration[0], " ").trim() : input;
  const isNewYorkCityAlias = search.toLowerCase() === "nyc";
  const profile = discoveryProfiles[item.slug];
  const interest = interestForSlug(query.interest);
  const haystack = normalizeSearch(
    [
      item.title,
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
  const words = searchTerms(search);
  const indexed = new Set(haystack.match(/[\p{L}\p{N}]+/gu) ?? []);
  const terms = words;
  return (
    (isNewYorkCityAlias
      ? item.regionSlug === "new-york-city"
      : terms.every(
          (term) =>
            indexed.has(term) ||
            indexed.has(variants[term]) ||
            indexed.has(term + "s") ||
            (term.length > 4 && haystack.includes(term)),
        )) &&
    (!interest || matchesInterest(item, interest)) &&
    (!query.place || item.countrySlug === query.place) &&
    (!query.region || item.regionSlug === query.region) &&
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
    return { item, score };
  });
  // A named destination wins over unrelated text fragments (Porto vs Porto Novo).
  const local = ranked.some(({ score }) => score === 3);
  return ranked
    .filter(
      ({ score, item }) =>
        !local || score === 3 || normalizeSearch(item.country) === needle,
    )
    .sort((a, b) => b.score - a.score)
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
  query.shown = finderLimit(query.shown) > 18 ? query.shown : "";
  return query;
}

export function finderUrl(query: FinderQuery) {
  const params = new URLSearchParams();
  for (const key of finderKeys) {
    const value = query[key]?.trim();
    if (value && !(key === "view" && value === "grid")) params.set(key, value);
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
