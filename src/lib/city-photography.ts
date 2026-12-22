import { cityChapters } from "./city-chapters";
import type { PublicExperience } from "./catalog";
import { featuredChapterSlugs } from "./chapter-starting-points";

/** Chapter portraits show the city itself. Never use one to illustrate a specific stop. */
type CityPhotograph = {
  src: string;
  alt: string;
  position: string;
  photographer: string;
  sourceUrl: string;
  title: string;
  licenseName: string;
  licenseUrl: string;
  rightsCheckedOn: string;
};

export const cityPortraits = {
  "porto-and-gaia": {
    src: "/images/cities/porto-and-gaia.webp",
    alt: "Moored boats in silhouette on the Douro at sunset, with Porto’s Ribeira on the far bank.",
    position: "50% 58%",
    photographer: "Joaomartinho63",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Ribeira_-_Entardecer.jpg",
    title: "Ribeira - Entardecer.jpg",
    licenseName: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    rightsCheckedOn: "2026-12-22",
  },
  lisbon: {
    src: "/images/cities/lisbon.webp",
    alt: "A palm rises above Alfama’s terracotta roofs in Lisbon, with São Vicente de Fora in the distance.",
    position: "50% 46%",
    photographer: "Jorge Franganillo",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Lisboa_-_Alfama_%2853866911299%29.jpg",
    title: "Lisboa - Alfama (53866911299).jpg",
    licenseName: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    rightsCheckedOn: "2026-12-22",
  },
  kyoto: {
    src: "/images/cities/kyoto.webp",
    alt: "Light trails pass the illuminated west gate of Yasaka Shrine in Kyoto.",
    position: "30% 47%",
    photographer: "Jason Zhang",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Yasaka-jinja%2C_nishi-r%C5%8Dmon_light_trails.jpg",
    title: "Yasaka-jinja, nishi-rōmon light trails.jpg",
    licenseName: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    rightsCheckedOn: "2026-12-22",
  },
  singapore: {
    src: "/images/cities/singapore.webp",
    alt: "Office towers reflected in Singapore’s Marina Bay at blue hour.",
    position: "50% 50%",
    photographer: "Zexsen Xie",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:20150512_Blue_hour_MBS.jpg",
    title: "20150512 Blue hour MBS.jpg",
    licenseName: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    rightsCheckedOn: "2026-12-22",
  },
  paris: {
    src: "/images/cities/paris.webp",
    alt: "Steps drop between Montmartre houses towards the Paris skyline at sunset.",
    position: "50% 37%",
    photographer: "Renée Kools",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Paris_Montmartre_view_from_rue_du_Chevalier-de-La-Barre_during_sunset_2026-01-03.jpg",
    title:
      "Paris Montmartre view from rue du Chevalier-de-La-Barre during sunset 2026-01-03.jpg",
    licenseName: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    rightsCheckedOn: "2026-12-22",
  },
  london: {
    src: "/images/cities/london.webp",
    alt: "Tower Bridge spans the Thames at dusk with the Shard behind it.",
    position: "71% 50%",
    photographer: "Richard N Horne",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:The_Tower_Bridge%2C_London_in_the_evening.jpg",
    title: "The Tower Bridge, London in the evening.jpg",
    licenseName: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    rightsCheckedOn: "2026-12-22",
  },
} satisfies Record<string, CityPhotograph>;

export const cityPhotography: Readonly<
  Record<string, CityPhotograph | undefined>
> = cityPortraits;

export type CityCard = {
  chapter: { slug: string; name: string; country: string; regions: string[] };
  media: Pick<CityPhotograph, "src" | "alt" | "photographer" | "sourceUrl"> & {
    position?: string;
  };
  count: number;
};

/** A destination can still have public guides when an individual stop in its
 * itinerary is offline. Only return geography, never an incomplete sequence.
 * The caller supplies the currently discoverable catalogue. */
export function portraitDestinations(items: PublicExperience[]): CityCard[] {
  return featuredChapterSlugs.flatMap((slug) => {
    const city = cityChapters.find((entry) => entry.slug === slug);
    const media = cityPhotography[slug];
    if (!city || !media) return [];
    const { name, country, regions } = city;
    const count = items.filter(
      (item) =>
        item.countrySlug === country && regions.includes(item.regionSlug),
    ).length;
    return count >= 2
      ? [{ chapter: { slug, name, country, regions }, media, count }]
      : [];
  });
}
