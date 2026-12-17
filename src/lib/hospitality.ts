import type { PublicExperience } from "./catalog";
import { resolveCityChapters } from "./city-chapters";
import { cityChoices } from "./city-choices";
import { guideMediaFor } from "./media";
import { canPublishGuide } from "./publication";

/** This on-site sample may show only these two reviewed photographs.
 * Nothing here grants any partner permission to republish the media. */
const covers = {
  market: {
    slug: "bologna-mercato-delle-erbe-from-stall-to-lunch",
    source:
      "https://commons.wikimedia.org/wiki/File:Mercato_dall%27interno.JPG",
    licence: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  music: {
    slug: "bologna-read-how-a-musical-instrument-was-made",
    source: "https://commons.wikimedia.org/wiki/File:Museomusicabosala1.jpg",
    licence: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
};

export function bolognaSample(
  items: PublicExperience[],
  today = new Date().toISOString().slice(0, 10),
) {
  const local = items.filter(
    (item) =>
      item.countrySlug === "italy" &&
      item.regionSlug === "bologna" &&
      canPublishGuide(item, today),
  );
  const chapter = resolveCityChapters(local, today).find(
    (c) => c.slug === "bologna",
  );
  if (!chapter || !cityChoices(chapter)) return;
  function cover(key: keyof typeof covers) {
    const expected = covers[key];
    const item = local.find((g) => g.slug === expected.slug);
    const media = item && guideMediaFor(item.id);
    if (
      !item ||
      !media ||
      media.rightsBasis !== "documented_license" ||
      media.sourceUrl !== expected.source ||
      media.licenseUrl !== expected.licence
    )
      return;
    return { item, media };
  }
  const music = cover("music");
  const market = cover("market");
  return music && market ? { chapter, music, market } : undefined;
}
