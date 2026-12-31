import type { CardExperience } from "./catalog-projections";

// Shared server/client representation for large browsable sets. All rows
// remain available during SSR, history navigation and offline filtering.
export function cardRow(c: CardExperience) {
  const conventional = "/images/guides/" + c.slug + ".jpg";
  return [
    c.slug,
    c.id === c.slug ? null : c.id,
    c.title,
    c.summary,
    c.field,
    c.place,
    c.country,
    c.countrySlug,
    c.regionSlug,
    c.status,
    c.image === conventional ? null : c.image,
    c.demo,
    c.category,
    c.planning,
    c.media?.sourceUrl,
    c.media?.credit,
  ] as const;
}
export type CardRow = ReturnType<typeof cardRow>;
export function readCard([
  slug,
  id,
  title,
  summary,
  field,
  place,
  country,
  countrySlug,
  regionSlug,
  status,
  image,
  demo,
  category,
  planning,
  sourceUrl,
  credit,
]: CardRow): CardExperience {
  return {
    slug,
    id: id ?? slug,
    title,
    summary,
    field,
    place,
    country,
    countrySlug,
    regionSlug,
    status,
    image: image === null ? "/images/guides/" + slug + ".jpg" : image,
    demo,
    category,
    planning,
    ...(sourceUrl !== undefined && credit !== undefined
      ? { media: { sourceUrl, credit } }
      : {}),
  };
}
