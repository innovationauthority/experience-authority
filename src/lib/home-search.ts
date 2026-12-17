import { normalizeSearch } from "./normalize-search";

export type SearchEntry = {
  slug: string;
  title: string;
  place: string;
  country: string;
  field: string;
  keywords: string;
  area?: string;
  href?: string;
};
type Suggestion = Pick<SearchEntry, "slug" | "title" | "place" | "country"> & {
  destination?: string;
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
      text:
        identity + " " + normalizeSearch([item.area, item.keywords].join(" ")),
    };
  });
  return { areas, guides };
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
  const allWords = needle.split(/\s+/).map(word);
  const phrase = word(needle);
  const matches = index.guides
    .flatMap(({ item, identity, text }) => {
      const full = allWords.every((re) => re.test(text));
      if (!full && !text.includes(needle)) return [];
      return [
        {
          item,
          score:
            identity === needle
              ? 50
              : phrase.test(identity)
                ? 30
                : full
                  ? 20
                  : 5,
        },
      ];
    })
    .sort((a, b) => b.score - a.score);
  const places = [...index.areas]
    .filter(([, area]) => [...area.terms].some((term) => term.includes(needle)))
    .sort(
      ([, a], [, b]) =>
        Number(normalizeSearch(b.name) === needle) -
        Number(normalizeSearch(a.name) === needle),
    )
    .slice(0, 2)
    .map(([href, area]) => ({
      slug: href,
      place: area.name,
      country: area.country,
      destination: href,
      title: `${area.count} ${area.count === 1 ? "experience" : "experiences"} in ${area.country}`,
    }));
  return [
    ...places,
    ...matches
      .filter((m) => m.score >= 20 || matches[0].score < 20)
      .map((m) => m.item),
  ].slice(0, 5);
}
