import {
  browseInterests as interests,
  matchesInterest,
  type PublicExperience,
} from "./catalog";

/** Geographic scope is exact. A shared country is never treated as "nearby". */
export function destinationCoverage(
  items: PublicExperience[],
  country: string,
  region?: string | readonly string[],
) {
  const inRegion = (slug: string) =>
    !region ||
    (typeof region === "string" ? slug === region : region.includes(slug));
  const local = items.filter(
    (item) => item.countrySlug === country && inRegion(item.regionSlug),
  );
  const categories = interests.flatMap((interest) => {
    const count = local.filter((item) =>
      matchesInterest(item, interest),
    ).length;
    return count ? [{ slug: interest.slug, name: interest.name, count }] : [];
  });
  const elsewhere = region
    ? items.filter(
        (item) => item.countrySlug === country && !inRegion(item.regionSlug),
      )
    : [];
  return { local, categories, elsewhere };
}

/** Unsequenced planning choices for one actual destination, never a country-wide plan. */
export function destinationPlanGuides(
  items: PublicExperience[],
  destination: string | string[] | undefined,
) {
  if (typeof destination !== "string") return [];
  const [country, region, extra] = destination.split("/");
  if (!country || !region || extra !== undefined) return [];

  const local = items.filter(
    (item) =>
      item.status === "public_guide" &&
      item.guideReview &&
      item.countrySlug === country &&
      item.regionSlug === region,
  );
  const firstByField = new Map<PublicExperience["field"], PublicExperience>();
  for (const item of local) {
    if (!firstByField.has(item.field)) firstByField.set(item.field, item);
  }
  const distinct = new Set(firstByField.values());
  return [...distinct, ...local.filter((item) => !distinct.has(item))].slice(
    0,
    6,
  );
}
