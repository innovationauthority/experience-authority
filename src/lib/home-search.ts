import {
  normalizeSearch,
  servesIntent,
  activityVocabulary,
  searchTerms,
  tokens,
  termMatches,
  searchDuration,
  citySpellingMatch,
} from "./normalize-search";

import { withinSearchTime } from "./visit-time";
export type SearchEntry = {
  slug: string;
  title: string;
  place: string;
  country: string;
  field: string;
  keywords: string;
  area?: string;
  countryHref?: string;
  href?: string;
  photo?: { src: string; focus?: string };
};
type Suggestion = Pick<
  SearchEntry,
  "slug" | "title" | "place" | "country" | "photo"
> & {
  destination?: string;
  correction?: boolean;
};

export function searchIndex(entries: SearchEntry[]) {
  const areas = new Map<
    string,
    { name: string; country: string; count: number; terms: Set<string> }
  >();
  const guides = entries.map((item) => {
    if (item.href && item.area) {
      let area = areas.get(item.href);
      if (!area) {
        area = {
          name: item.area,
          country: item.country,
          count: 0,
          terms: new Set([
            normalizeSearch(item.area),
            normalizeSearch(item.country),
          ]),
        };
        areas.set(item.href, area);
      }
      area.count++;
      area.terms.add(normalizeSearch(item.place));
    }
    const identity = normalizeSearch(
      [item.title, item.place, item.country, item.field].join(" "),
    );
    return {
      item,
      identity,
      activity: tokens(activityVocabulary[item.slug] ?? ""),
      words: tokens(
        identity +
          " " +
          normalizeSearch(
            [
              item.slug,
              item.href?.split("/")[3],
              item.area,
              item.keywords,
              activityVocabulary[item.slug],
            ].join(" "),
          ),
      ),
    };
  });
  const countries = new Map<string, { name: string; count: number }>();
  for (const { item } of guides) {
    const href =
      item.countryHref ?? item.href?.split("/").slice(0, 3).join("/");
    if (!href) continue;
    const country = countries.get(href) ?? { name: item.country, count: 0 };
    country.count++;
    countries.set(href, country);
  }
  return { areas, guides, countries };
}

export function searchSuggestions(
  index: ReturnType<typeof searchIndex>,
  query: string,
): Suggestion[] {
  const needle = normalizeSearch(query.trim());
  if (!needle) return [];
  const escape = (value: string) =>
    value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const word = (v: string) =>
    new RegExp(`(^|[^a-z0-9])${escape(v)}([^a-z0-9]|$)`, "i");
  const { time, text, strict } = searchDuration(needle);
  const terms = searchTerms(text);
  if (!terms.length && !time) return [];
  const phrase = word(needle);
  const localScore = (place: string, area?: string) => {
    const name = normalizeSearch(place.split(",")[0]).trim();
    const region = normalizeSearch(area ?? "").trim();
    if (region === needle || name === needle) return 60;
    if (phrase.test(region) || phrase.test(name)) return 40;
    return 0;
  };
  const matches = index.guides
    .flatMap(({ item, identity, words, activity }) => {
      if (!servesIntent(item.slug, needle)) return [];
      if (time && !withinSearchTime(item.slug, time, strict)) return [];
      const full = terms.every((term) => termMatches(words, term));
      if (
        !full &&
        !(
          terms.length === 1 &&
          needle.length >= 3 &&
          identity.split(" ").some((w) => w.startsWith(needle))
        )
      )
        return [];
      return [
        {
          item,
          score:
            localScore(item.place, item.area) +
            (terms.some((term) => termMatches(activity, term)) ? 2 : 0) +
            (identity === needle
              ? 50
              : phrase.test(identity)
                ? 30
                : full
                  ? 20
                  : 5),
        },
      ];
    })
    .sort((a, b) => b.score - a.score);
  const places = [...index.areas]
    .map(([href, area]) => ({
      href,
      area,
      score:
        localScore(area.name) ||
        ([...area.terms].some((term) => phrase.test(term))
          ? 10
          : [...area.terms].some((term) => term.startsWith(needle))
            ? 5
            : 0),
    }))
    .filter(({ score }) => score)
    .sort((a, b) => b.score - a.score || b.area.count - a.area.count)
    .slice(0, 2)
    .map(({ href, area, score }) => ({
      score,
      slug: href,
      place: area.name,
      country: area.country,
      destination: href,
      title: `${area.count} ${area.count === 1 ? "experience" : "experiences"} in ${area.country}`,
    }));
  if (!matches.length && !places.length && !time && terms.length > 0) {
    const alternatives = [...index.areas].filter(([, area]) =>
      citySpellingMatch(needle, area.name),
    );
    if (alternatives.length === 1) {
      const [href, area] = alternatives[0];
      return [
        {
          slug: href,
          place: area.name,
          country: area.country,
          correction: true,
          destination: href,
          title: `${area.count} ${area.count === 1 ? "experience" : "experiences"} in ${area.country}`,
        },
      ];
    }
  }
  const countries = [...index.countries]
    .filter(([, c]) => normalizeSearch(c.name) === needle)
    .map(([href, c]) => ({
      slug: href,
      place: c.name,
      country: c.name,
      destination: href,
      title: c.count + (c.count === 1 ? " experience" : " experiences"),
    }));
  const exactPlaces = places.filter(({ score }) => score >= 40);
  return [
    ...countries,
    ...exactPlaces,

    ...matches
      .filter((m) => m.score >= 20 || matches[0].score < 20)
      .map((m) => m.item),
    ...places.filter(({ score }) => score < 40),
  ].slice(0, 5);
}

// Enter always resolves against the published catalogue, even before suggestions arrive.
export function resolveHomeSearch(entries: SearchEntry[], input: string) {
  const q = input.trim().slice(0, 200);
  if (!q) return "/explore";
  const name = normalizeSearch(q);
  const exact = new Set<string>();
  for (const row of entries) {
    if (row.area && row.href && normalizeSearch(row.area) === name)
      exact.add(row.href);
    const country =
      row.countryHref ?? row.href?.split("/").slice(0, 3).join("/");
    if (country && normalizeSearch(row.country) === name) exact.add(country);
  }
  const [path] = exact;
  if (exact.size === 1 && /^\/places\/[a-z0-9-]+(?:\/[a-z0-9-]+)?$/.test(path))
    return path;
  return "/explore?" + new URLSearchParams({ q }).toString();
}
