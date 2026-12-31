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
const visitorUpdates: Record<string, string[]> = {
  "2027-01-11": ["naoshima-chichu-daylight"],
  "2027-01-14": ["let-the-ballad-move-the-circle"],
  "2027-02-11": ["hear-the-drum-after-sunset"],
  "2027-02-13": ["ride-the-avenue-when-the-cars-step-aside"],
  "2027-01-27": ["yokohama-meet-lucy-the-pipe-organ-on-yokohamas-waterfront"],
  "2027-03-02": ["asuncion-follow-the-bay-from-the-costanera"],
  "2027-02-18": ["baku-ride-the-grade-above-the-boulevard"],
  "2027-01-28": ["coil-the-lowcountry-one-stitch-at-a-time"],
  "2027-01-30": ["book-a-short-sulphur-bath-under-tbilisis-brick-domes"],
  "2027-01-31": [
    "montevideo-las-llamadas-candombe-parade",
    "follow-the-landscape-through-a-menu-in-tokyo",
  ],
  "2027-02-07": [
    "take-fukuokas-exterior-tube-slide-beside-the-baseball-dome",
    "give-londons-lunch-hour-to-live-chamber-music",
  ],
  "2027-02-08": ["tbilisi-try-khinkali-with-and-without-herbs"],
  "2027-03-03": ["venice-through-an-oar"],
  "2027-03-04": [
    "vancouver-flyover-awaken-canada",
    "sao-lourenco-order-cheese-bread-with-the-coffee",
  ],
  "2027-03-05": ["a-morning-at-the-hawker-table"],
  "2027-03-06": ["ponikla-look-down-the-staggered-houses-of-curious-lane"],
  "2027-02-24": ["gateshead-walk-the-curve-of-gatesheads-tilting-footbridge"],
  "2027-03-07": [
    "san-francisco-watch-the-wheels-pulling-san-franciscos-cable-cars",
  ],
};
for (const [date, slugs] of Object.entries(visitorUpdates))
  for (const slug of slugs) bySlug.set(slug, date);
const changes: Record<
  string,
  Partial<
    Pick<GuideReview, "sources" | "accessUrl"> &
      Pick<
        PublicExperience,
        "access" | "duration" | "participation" | "evidence"
      >
  >
> = {
  "naoshima-chichu-daylight": {
    access:
      "Chichu closes for maintenance from 12 January through 19 March 2027. Check the museum calendar and secure admission before committing to a ferry. Other Naoshima museums follow different maintenance schedules.",
  },
  "let-the-ballad-move-the-circle": {
    access:
      "The Nordic House in Tórshavn lists a family dance for children and their parents on Friday 15 January 2027. Confirm the start time and language before going. Adults travelling without children should look for a separate beginner session. No EA booking or commission.",
  },
  "ride-the-avenue-when-the-cars-step-aside": {
    evidence:
      "The regular Sunday programme gives you a planning window. Street closures and the precise route depend on the date.",
    access:
      "SEMOVI gives 8am to 2pm on Sundays except the last Sunday of the month. Check the route and any exceptions for your date before hiring a bike. You can also join on foot.",
    sources: [
      {
        title: "Mexico City · SEMOVI · Muévete en Bici",
        url: "https://www.semovi.cdmx.gob.mx/tramites-y-servicios/mi-bici/muevete-en-bici",
        note: "The mobility department gives the usual Sunday window, monthly exception and permitted ways to join.",
      },
      {
        title: "Ciclovías Recreativas de las Américas: Muévete en Bici",
        url: "https://redcra.org/ciclovias/muevete-en-bici-cdmx/",
        note: "Sunday hours, types of access and links to the city’s route announcements.",
      },
    ],
    accessUrl:
      "https://www.semovi.cdmx.gob.mx/tramites-y-servicios/mi-bici/muevete-en-bici",
  },
  "yokohama-meet-lucy-the-pipe-organ-on-yokohamas-waterfront": {
    duration: "Starts at 12.20pm. Check the concert listing for the finish.",
    participation: "Listen to Mitsune Uchida play Lucy in the Main Hall.",
    access:
      "For the 27 January 2027 recital, go to the Main Hall. Doors open at 11.40am for a 12.20pm start. Seating is unreserved. Bring ¥100 or a US one-dollar bill. The hall welcomes preschool children at this performance. No EA booking is required or offered.",
  },
  "baku-ride-the-grade-above-the-boulevard": {
    access:
      "Look for the lower station by Baku Boulevard. Check the interval between services, the midday break and the last descent on the station board before buying a ticket.",
    sources: [
      {
        title: "Azerbaijan Tourism Board · Baku city map",
        url: "https://azerbaijan.travel/storage/pages/13/39c87ec5-f04f-4eab-b358-192c8f4d0a40.pdf#page=1",
        note: "The official map connects Baku Boulevard to Highland Park by funicular. It is a route reference, not a timetable.",
      },
      {
        title: "Inn.az: Baku funicular visitor guide",
        url: "https://inn.az/en/blog/baku-funicular-ticket-prices-opening-hours-and-visitor-guide-for-2026",
        note: "Corroborates station locations and operational access. Confirm the timetable on the day.",
      },
    ],
    accessUrl:
      "https://azerbaijan.travel/storage/pages/13/39c87ec5-f04f-4eab-b358-192c8f4d0a40.pdf#page=1",
  },
  "coil-the-lowcountry-one-stitch-at-a-time": {
    access:
      "Reserve a Thursday at 10am in the Sweetgrass Inn lobby at Wild Dunes Resort, Isle of Palms. The visitor calendar lists the class through 28 January 2027 for ages eight and up. Confirm your place before travelling from Charleston. No EA booking or commission.",
  },
  "montevideo-las-llamadas-candombe-parade": {
    access:
      "Montevideo lists Friday 5 and Saturday 6 February 2027 on Isla de Flores. Choose a night first, then check the city’s Carnival page for spectator entrances, tickets and street closures. A place in the procession is separate from spectator access.",
  },
  "follow-the-landscape-through-a-menu-in-tokyo": {
    access:
      "Use the OMAKASE link on Narisawa’s site for your own party of two or more, all aged 18 or over. The restaurant currently lists reservations through January 2027. It normally opens a new month at 10am on the first business day of the preceding month. Check cancellation terms before booking. No EA reservation or partnership.",
  },
  "take-fukuokas-exterior-tube-slide-beside-the-baseball-dome": {
    access:
      "Read the Sube-Zo entry in the city guide before going to E・ZO. The published limits are ages 10 to 64, at least 130 cm tall and at least 35 kg. Confirm guardian rules, your time slot and any weather suspension with the venue before paying.",
    sources: [
      {
        title: "Fukuoka City · BOSS E・ZO FUKUOKA",
        url: "https://gofukuoka.jp/en/spots/detail/194696",
        note: "The Sube-Zo section identifies the exterior tube slide and gives the age, height and weight limits.",
      },
      {
        title: "Fukuoka City Subway | Airport Line map",
        url: "https://subway.city.fukuoka.lg.jp/eng/route/",
        note: "The public transport link between the Hakata, Tojinmachi and Akasaka stops.",
      },
    ],
    accessUrl: "https://gofukuoka.jp/en/spots/detail/194696",
  },
  "give-londons-lunch-hour-to-live-chamber-music": {
    access:
      "Look for a 1pm lunchtime concert in the Wigmore Hall programme. Confirm the final programme and seat availability with the box office at 36 Wigmore Street before travelling. No EA booking or reservation is included.",
    sources: [
      {
        title: "Wigmore Hall · Spring and summer preview",
        url: "https://media.wigmore-hall.org.uk/documents/P1_2627_ready_to_digital_compressed.pdf#page=116",
        note: "The preview lists dates and start times. Confirm the programme and tickets with the hall.",
      },
      {
        title: "Wigmore Hall: 2026/27 season announcement",
        url: "https://media.wigmore-hall.org.uk/documents/Wigmore_Hall_-_2026.27_Season_Announcement_Press_Release.pdf",
        note: "Official confirmation of the Monday lunchtime series.",
      },
    ],
    accessUrl:
      "https://media.wigmore-hall.org.uk/documents/P1_2627_ready_to_digital_compressed.pdf#page=116",
  },
  "tbilisi-try-khinkali-with-and-without-herbs": {
    sources: [
      {
        title: "Café Daphna: Tbilisi address and hours",
        url: "https://daphna.ge/",
        note: "Restaurant’s public branch and menu information.",
      },
      {
        title: "Café Daphna: live Tbilisi menu",
        url: "https://menu.ps.me/l2azNuLR4EQ",
        note: "Describes the kalakuri and mtiuluri fillings and publishes the image of its kalakuri order.",
      },
    ],
    accessUrl: "https://daphna.ge/",
  },
  "venice-through-an-oar": {
    access:
      "Book the Classic Venetian Rowing Lesson in advance. You try the stroke with the batela still moored, then take turns on the canals. Check the meeting point in your booking. No EA booking or affiliation.",
    sources: [
      {
        title: "Row Venice · Lessons and rates",
        url: "https://rowvenice.org/lessons-rates/",
        note: "The Classic lesson lasts 80 minutes. The organiser distinguishes it from the food stops and Grand Canal outing.",
      },
      {
        title: "Row Venice: association and activity",
        url: "https://rowvenice.org/",
        note: "The organiser’s account of its instructors, traditional craft and teaching activity. It is not independent impact evidence.",
      },
    ],
    accessUrl: "https://rowvenice.org/lessons-rates/",
  },
  "vancouver-flyover-awaken-canada": {
    duration:
      "25 to 30 minutes for the experience. Allow 40 to 60 minutes on site for one film.",
    access:
      "Choose a date that specifically lists Awaken Canada. Riders must be at least 102 cm tall. Read the motion and seating guidance before buying tickets.",
    sources: [
      {
        title: "Official visitor information",
        url: "https://www.experienceflyover.com/vancouver/experience/",
        note: "Flyover’s public Vancouver listing identifies show options and the timed ticket route.",
      },
      {
        title: "Flyover Vancouver · Before your visit",
        url: "https://www.experienceflyover.com/vancouver/plan-your-visit/frequently-asked-questions/",
        note: "The venue distinguishes the ride from the complete experience and the time to allow on site.",
      },
      {
        title: "Flyover Vancouver · Safety and accessibility",
        url: "https://www.experienceflyover.com/vancouver/safety-accessibility/",
        note: "Check rider requirements and accessibility arrangements with the venue.",
      },
    ],
    accessUrl: "https://www.experienceflyover.com/vancouver/experience/",
  },
  "a-morning-at-the-hawker-table": {
    access:
      "Find a centre on the National Environment Agency map and check its cleaning and repair dates. Individual stalls keep their own hours. Check the stall separately if a particular dish brings you here.",
    sources: [
      {
        title: "National Environment Agency · Locations and closures",
        url: "https://www.nea.gov.sg/our-services/hawker-management/announcements",
        note: "Live directory of centres, cleaning closures and renovation notices. Individual stall hours are separate.",
      },
      {
        title: "National Environment Agency: Hawker Culture",
        url: "https://www.nea.gov.sg/our-services/hawker-management/programmes-and-grants/hawker-culture",
        note: "Government context for hawker centres as communal dining spaces and for the 2020 UNESCO inscription. It does not recommend or validate a particular stall.",
      },
      {
        title: "National Heritage Board: Hawker Culture",
        url: "https://www.roots.gov.sg/ich-landing/ich/hawker-culture",
        note: "Public heritage context on the social practice of dining and mingling at Singapore hawker centres. It is not current access evidence for a named venue.",
      },
    ],
    accessUrl:
      "https://www.nea.gov.sg/our-services/hawker-management/announcements",
  },
  "ponikla-look-down-the-staggered-houses-of-curious-lane": {
    sources: [
      {
        title: "krkonose.eu · Zvědavá ulička, Jilemnice",
        url: "https://www.krkonose.eu/zvedava-ulicka",
        note: "Use the public road and keep out of occupied yards.",
      },
      {
        title: "Město Jilemnice · Zvědavá ulička",
        url: "https://www.mestojilemnice.cz/zivot-ve-meste/tipy-na-vylet/podkrkonosske-chalupy/jilemnice-zvedava-ulicka-678cs.html",
        note: "The town describes the timber houses and why each projects beyond its neighbour.",
      },
    ],
    accessUrl: "https://www.krkonose.eu/zvedava-ulicka",
  },
  "gateshead-walk-the-curve-of-gatesheads-tilting-footbridge": {
    sources: [
      {
        title: "Gateshead Millennium Bridge · Gateshead",
        url: "https://newcastlegateshead.com/business-directory/things-to-do/gateshead-millennium-bridge/p3",
        note: "Check pedestrian access and announced openings. The deck closes during tilts. Observe from the quay only if one is scheduled.",
      },
      {
        title: "VolkerStevin · Gateshead Millennium Bridge",
        url: "https://www.volkerstevin.co.uk/en/projects/gateshead-millennium-bridge",
        note: "The construction team explains how the crossing works. Check tilt times separately.",
      },
    ],
    accessUrl:
      "https://newcastlegateshead.com/business-directory/things-to-do/gateshead-millennium-bridge/p3",
  },
  "sao-lourenco-order-cheese-bread-with-the-coffee": {
    sources: [
      {
        title: "São Lourenço visitors bureau: Café da Mara",
        url: "https://saolourencocvb.com.br/perfil/cafe-da-mara-coffee-coffee/",
        note: "Names the café, specialty coffee and pão de queijo.",
      },
      {
        title: "Agência Minas · Dia do Pão de Queijo",
        url: "https://www.agenciaminas.mg.gov.br/noticia/minas-gerais-comemora-o-dia-do-pao-de-queijo-nesta-segunda-feira-178-95991",
        note: "The state news service describes pão de queijo at breakfast and throughout the day. The café sets its own menu.",
      },
    ],
    accessUrl:
      "https://saolourencocvb.com.br/perfil/cafe-da-mara-coffee-coffee/",
  },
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
