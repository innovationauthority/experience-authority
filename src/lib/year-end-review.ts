import type { GuideReview, PublicExperience } from "./catalog";
// Scope: public routes and programmes. A check does not imply a bookable date.
const deadlines: Record<string, string[]> = {
  "2027-02-07": [
    "brighton-take-the-little-electric-railway-along-brighton-beach",
    "hakone-see-the-steam-vents-from-above-the-hakone-valley",
    "dresden-climb-the-elbe-slope-beneath-a-suspended-carriage",
    "brighton-swim-along-the-curve-of-saltdeans-seaside-lido",
    "prato-find-the-join-between-two-generations-of-pratos-art-museum",
    "phoenix-wait-for-a-landing-in-a-phoenix-butterfly-pavilion",
    "des-moines-follow-food-science-into-an-old-library",
    "brno-find-the-sky-inside-kravi-hora",
    "johannesburg-buy-in-season-at-victoria-yards",
    "brasilia-compare-the-two-houses-under-the-domes",
    "cambridge-move-the-cursor-on-an-old-screen",
    "memphis-hear-the-band-take-up-a-phrase-on-beale",
    "accra-taste-waakye-before-mixing-the-sides",
    "kamakura-cross-the-spur-behind-the-great-buddha",
    "las-vegas-find-green-at-red-spring",
    "samarkand-order-plov-before-the-pot-empties",
    "sao-lourenco-go-by-steam-into-the-mantiqueira",
    "barbados-ask-what-is-on-the-grill-at-oistins",
    "bologna-read-how-a-musical-instrument-was-made",
    "quebec-city-read-the-river-in-two-museum-rooms",
    "fukuoka-eat-ramen-at-an-akasaka-yatai",
    "trace-the-old-path-of-iron-at-carrie-blast-furnaces",
    "stoke-gladstone-try-the-potters-wheel",
    "change-light-and-sound-in-medellins-sala-abierta",
    "look-for-wetland-birds-beside-buenos-airess-lago-lugano",
    "rotterdam-depot-boijmans-art-storage",
    "oslo-bla-frank-znort-sunday",
    "teshima-art-museum-water",
    "bogota-tropicario-glasshouses",
    "stuttgart-porsche-factory-walk",
    "queenstown-luge-gravity-track",
    "seoul-seongsu-vinyl-listening",
    "copenhagen-tivoli-garden-play",
    "istanbul-nardis-jazz",
    "read-stone-light-and-water-in-vals",
    "hear-hanoi-answer-in-jazz",
    "make-a-brussels-chocolate-with-your-own-balance-of-flavours",
    "make-a-brussels-pause-out-of-a-portion-of-frites",
    "listen-to-flamenco-in-sevilles-torres-macarena-pena",
    "learn-to-look-at-rock-art-in-johannesburg",
    "read-melbourne-from-a-city-circle-tram",
    "hear-a-pipe-organ-inside-a-tokyo-buddhist-temple",
    "paddle-below-waterlands-low-bridges",
    "watch-a-story-travel-through-a-gesture",
    "let-the-room-introduce-mindelo",
    "the-fish-behind-the-islands",
  ],
  "2027-02-21": [
    "oaxaca-follow-naturally-dyed-thread-to-a-loom",
    "noto-follow-the-coast-to-the-vendicari-tonnara",
    "george-town-find-materials-at-hin-bus-depot",
    "fez-follow-the-water-into-jnan-sbil",
    "apia-follow-the-forest-path-up-mount-vaea",
    "stuttgart-follow-the-vine-rows-up-from-uhlbach",
    "brumadinho-count-the-ridges-from-serra-da-moeda",
    "ubud-pound-a-paste-before-the-meal",
    "mumbai-taste-the-tart-berries-in-a-parsi-pulao",
    "ashanti-stamp-an-adinkra-print-at-ntonso",
    "lofoten-follow-a-harbour-built-between-islands",
    "molinos-read-the-thick-walls-at-san-pedro",
    "turn-an-oaxacan-market-basket-into-lunch",
    "lima-pantanos-de-villa-laguna-mayor",
    "panama-city-metropolitan-park-cedro",
    "cognac-hennessy-cellars",
    "kyoto-biovortex-athletics-forest",
    "tokyo-origami-kaikan-mini",
    "bangkok-clay-circle-wheel",
    "hanoi-bat-trang-old-quarter-clay",
    "singapore-altitudex-first-flight",
    "follow-the-art-beyond-the-room-in-tokyo",
    "paint-the-inside-of-a-tokyo-wind-chime",
    "weave-a-small-line-through-bukchons-craft-day",
    "find-a-victorian-painters-world-behind-a-london-door",
    "meet-portos-trees-at-canopy-height",
    "read-mexico-citys-volcanic-stone-at-anahuacalli",
    "cycle-the-runway-that-became-a-berlin-park",
    "give-molten-glass-your-first-breath",
    "read-care-in-sant-paus-courtyards",
    "meet-baths-warm-water-under-open-sky",
    "read-a-wall-of-words-before-they-print",
    "hear-seoul-change-tempo-on-a-saturday",
    "make-the-bagel-before-new-york-serves-it",
    "follow-the-agave-into-the-still",
    "read-the-desert-at-ground-level",
  ],
  "2027-02-26": ["ride-a-moving-piece-of-nantes-shipyard-imagination"],
};
const bySlug = new Map(
  Object.entries(deadlines).flatMap(([date, slugs]) =>
    slugs.map((slug) => [slug, date] as const),
  ),
);
const changes: Record<
  string,
  Partial<
    Pick<GuideReview, "sources" | "accessUrl"> &
      Pick<PublicExperience, "access" | "duration">
  >
> = {
  "brasilia-compare-the-two-houses-under-the-domes": {
    access:
      "Congress has suspended visits from 21 December 2026 through 7 January 2027. For later dates, reserve a public tour and confirm the language and entrance. The two chambers can change the route when they sit.",
  },
  "asuncion-follow-the-bay-from-the-costanera": {
    access:
      "Start on the public waterfront at Turista Róga. Ask locally which section of the Costanera is open and allow time to retrace your steps if works block the path.",
    sources: [
      {
        title: "Municipalidad de Asunción: Turista Róga and the Costanera",
        url: "https://www.asuncion.gov.py/cultura-turismo/paseo-de-la-guarania-se-erige-en-el-espacio-turista-roga-de-la-costanera-como-un-homenaje-al-creador-de-este-genero-musical-jose-asuncion-flores",
        note: "Identifies the public waterfront starting point.",
      },
      {
        title: "Municipalidad de Asunción: bird guide",
        url: "https://www.asuncion.gov.py/wp-content/uploads/2022/11/Gui%CC%81a-de-Aves.pdf#page=11",
        note: "Describes the bay habitats and the changes associated with the Costanera.",
      },
      {
        title: "Asunción City: Costanera route",
        url: "https://asuncioncity.com/en/place/costanera-de-asuncion/",
        note: "Describes the public promenade and the view across the bay.",
      },
    ],
    accessUrl:
      "https://www.asuncion.gov.py/cultura-turismo/paseo-de-la-guarania-se-erige-en-el-espacio-turista-roga-de-la-costanera-como-un-homenaje-al-creador-de-este-genero-musical-jose-asuncion-flores",
  },
  "book-a-short-sulphur-bath-under-tbilisis-brick-domes": {
    access:
      "Choose a private bath at Chreli Abano. Ask the baths to confirm the hourly rate, room capacity and facilities for your group before paying. Check the entrance time on your confirmation.",
    sources: [
      {
        title: "Chreli Abano room selection",
        url: "https://chreliabano.ge/en",
        note: "Room inventory, times and booking path. Room layouts and quoted prices can differ.",
      },
      {
        title: "Tbilisi sulphur baths, Georgia Travel",
        url: "https://georgia.travel/tbilisi-sulfur-baths",
        note: "Provides background, itinerary or practical details for the visit described here.",
      },
    ],
    accessUrl: "https://chreliabano.ge/en",
  },
  "bangkok-clay-circle-wheel": {
    sources: [
      {
        title: "Official visitor information",
        url: "https://claycirclebkk.com/",
        note: "Studio publishes public pottery lesson formats and booking information.",
      },
      {
        url: "https://claycirclebkk.com/index.php/wheel-throwing/",
        title: "Clay Circle Bangkok · wheel throwing",
        note: "Studio page for wheel sessions and classes.",
      },
    ],
    accessUrl: "https://claycirclebkk.com/",
  },
  "seoul-seongsu-vinyl-listening": {
    access:
      "Find the Seongsu branch on Vinyl’s own page. Check the listening time, cover charge and drink policy at the door before choosing a record.",
    sources: [
      {
        url: "https://vinylclub.co.kr/portfolio/seoung/",
        title: "Vinyl · Seongsu",
        note: "Official branch listing. Confirm time limits on arrival.",
      },
      {
        title: "Vinyl official locations",
        url: "https://vinylclub.co.kr/locations/",
        note: "The operator gives branch-specific public access and location.",
      },
      {
        title: "Vinyl listening format",
        url: "https://vinylclub.co.kr/",
        note: "Operator describes choosing records and using individual turntables and headphones.",
      },
    ],
    accessUrl: "https://vinylclub.co.kr/portfolio/seoung/",
  },
  "hear-a-pipe-organ-inside-a-tokyo-buddhist-temple": {
    access:
      "Check the temple’s organ concert notice before travelling to Tsukiji. The usual pattern is the last Friday of the month. Arrive before the start and follow the hosts’ guidance in the main hall.",
    sources: [
      {
        url: "https://tsukijihongwanji.jp/enjoy/lunchtime-concert/",
        title: "Tsukiji Hongwanji · organ concerts",
        note: "The temple describes the concert series. Confirm the next date on its calendar.",
      },
      {
        url: "https://www.tsukijihongwanji.jp/first/",
        title: "Tsukiji Hongwanji: the main hall and its organ",
        note: "Temple introduction to the instrument and the usual last-Friday concert. Check the calendar for exceptions.",
      },
      {
        title: "Daily Hack: Tsukiji Hongwanji in December",
        url: "https://daily-hack.fieldbeside.com/posts/tsukiji-hongwanji-december-2026/",
        note: "Japanese guide to the temple calendar. Entry details from the November performance may change.",
      },
    ],
    accessUrl: "https://tsukijihongwanji.jp/enjoy/lunchtime-concert/",
  },
  "hear-the-drum-after-sunset": {
    access:
      "Ask Creole Travel Services whether the next Moutya Night at Cap Lazare will go ahead. The listing gives alternate Thursdays and a minimum of 30 participants. Confirm your place, dinner and the return journey before paying. No EA booking or commission.",
    duration: "Three hours for the programme, plus the journey back.",
  },
};
export function yearEndReview(guide: PublicExperience): PublicExperience {
  const reviewBy = bySlug.get(guide.slug),
    change = changes[guide.slug];
  if (!guide.guideReview || (!reviewBy && !change)) return guide;
  const { sources, accessUrl, ...copy } = change ?? {};
  return {
    ...guide,
    ...copy,
    guideReview: {
      ...guide.guideReview,
      ...(reviewBy ? { checkedOn: "2026-12-31", reviewBy } : {}),
      ...(sources && accessUrl ? { sources, accessUrl } : {}),
    },
  };
}
