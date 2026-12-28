import type { GuideReview, PublicExperience } from "./catalog";

// Desk reviews on 27 December. Event limits and winter closures override standard intervals.
const windows: Record<string, string[]> = {
  "2026-12-31": ["follow-a-cartoon-into-an-aubusson-tapestry"],
  "2027-01-03": ["bath-herschel-garden-uranus"],
  "2027-01-10": [
    "follow-video-art-into-the-room-in-amsterdam",
    "hong-kong-mplus-everyday-design",
  ],
  "2027-01-11": ["naoshima-chichu-daylight"],
  "2027-01-14": ["let-the-ballad-move-the-circle"],
  "2027-01-21": ["hear-the-drum-after-sunset"],
  "2027-01-25": ["ride-the-avenue-when-the-cars-step-aside"],
  "2027-01-27": ["yokohama-meet-lucy-the-pipe-organ-on-yokohamas-waterfront"],
  "2027-01-31": [
    "dresden-climb-the-elbe-slope-beneath-a-suspended-carriage",
    "prato-find-the-join-between-two-generations-of-pratos-art-museum",
    "hakone-see-the-steam-vents-from-above-the-hakone-valley",
    "brighton-swim-along-the-curve-of-saltdeans-seaside-lido",
    "brighton-take-the-little-electric-railway-along-brighton-beach",
    "phoenix-wait-for-a-landing-in-a-phoenix-butterfly-pavilion",
    "oslo-bla-frank-znort-sunday",
    "trace-the-old-path-of-iron-at-carrie-blast-furnaces",
    "learn-to-look-at-rock-art-in-johannesburg",
    "change-light-and-sound-in-medellins-sala-abierta",
    "bologna-read-how-a-musical-instrument-was-made",
    "quebec-city-read-the-river-in-two-museum-rooms",
    "stuttgart-porsche-factory-walk",
    "watch-a-story-travel-through-a-gesture",
    "teshima-art-museum-water",
    "bogota-tropicario-glasshouses",
    "brasilia-compare-the-two-houses-under-the-domes",
    "des-moines-follow-food-science-into-an-old-library",
    "stoke-gladstone-try-the-potters-wheel",
  ],
  "2027-02-07": [
    "kanazawa-look-for-the-ropes-holding-kanazawas-pines-above-the-snow",
    "copenhagen-trace-the-curve-of-copenhagens-palm-house",
    "palermo-walk-around-the-tree-that-grew-its-own-columns",
    "auckland-hear-a-hall-change-colour-with-one-organ-stop",
    "shanghai-let-a-rockery-interrupt-the-city-in-shanghais-yu-garden",
    "london-look-for-the-theatre-inside-the-barbicans-glass-garden",
    "stockholm-pause-by-the-japanese-pond-at-stockholms-bergius-garden",
    "brentwood-bay-slow-down-beside-the-pools-in-a-former-quarry-garden",
    "reykjavik-spend-a-quiet-hour-by-reykjaviks-garden-pond",
    "tin-shui-wai-take-a-seat-in-a-bird-hide-on-hong-kongs-wetland-edge",
    "bordeaux-wait-for-bordeauxs-square-to-disappear-into-mist",
    "krakow-walk-the-spiral-of-krakows-hand-built-mound",
    "london-watch-birds-on-a-working-london-water-supply",
    "osaka-watch-three-puppeteers-share-a-single-gesture",
    "gothenburg-hear-an-opera-by-the-water",
    "mumbai-hear-live-music-behind-a-restored-mumbai-proscenium",
    "dresden-read-dresdens-glass-factory-after-the-last-car",
    "berlin-spend-lunch-in-the-berlin-philharmonie-foyer",
    "meet-the-bay-on-its-working-hours",
    "brasilia-clube-do-choro-live",
    "hear-sydneys-opera-house-at-a-more-intimate-scale",
    "let-the-caller-start-the-dance",
    "follow-ajloun-olive-oil-to-the-soap-house-in-orjan",
    "read-a-little-of-helsinki-from-oodis-top-floor",
    "move-the-stone-that-holds-the-water",
    "step-into-the-dance",
    "borrow-a-bicycle-for-seouls-river-level-view",
    "take-fukuokas-exterior-tube-slide-beside-the-baseball-dome",
    "give-londons-lunch-hour-to-live-chamber-music",
    "carve-a-name-into-stone-in-insadong",
    "fit-a-silver-thread-into-portos-filigree",
    "let-krakows-next-hour-begin-with-a-trumpet",
    "let-wax-hold-a-line-in-kuala-lumpur",
    "listen-inside-helsinkis-rock-cut-concert-room",
    "paddle-bilbaos-river-through-the-former-industrial-city",
    "slow-a-singapore-afternoon-beside-the-chinese-garden",
    "follow-lambic-from-the-brewery-to-the-glass",
    "look-at-the-shape-before-the-label-in-antwerp",
    "ride-san-francisco-at-the-grip-operators-pace",
    "grasse-look-for-fragonard-in-the-cathedral",
    "fukuoka-follow-a-silk-thread-on-a-hakata-loom",
    "learn-the-step-before-joining-the-floor",
    "give-lisbon-an-hour-beside-the-gulbenkian-lake",
    "unfold-the-pattern-you-kept-out-of-the-dye-in-kyoto",
    "read-a-century-of-car-design-in-turin",
    "read-the-room-before-the-painting-in-madrid",
    "saint-nazaire-airbus-atlantic-fuselage",
    "climb-into-santa-teresa-on-rios-yellow-bonde",
    "follow-a-museum-guide-beyond-cape-towns-silo-atrium",
    "build-hudut-from-the-coconut-outward",
    "read-naples-below-the-street",
    "read-lake-lucerne-from-a-working-passenger-boat",
    "montevideo-teatro-solis-guided-tour",
    "montevideo-rambla-sur-playa-ramirez",
    "follow-the-hands-conducting-buenos-aires",
    "conaripe-hear-the-hosts-tell-pucuras-story",
    "listen-for-the-conversation-inside-flamenco",
    "cross-the-river-under-bizkaias-suspended-bridge",
  ],
  "2027-02-10": [
    "stay-until-the-desert-loses-its-colour",
    "give-a-viennese-coffeehouse-an-unhurried-hour",
    "the-vineyard-at-the-table",
    "bologna-mercato-delle-erbe-from-stall-to-lunch",
    "read-a-paris-bouillon-through-an-ordinary-meal",
    "find-the-sauce-inside-portos-francesinha",
    "break-the-crust-of-an-athens-loukouma",
    "leave-the-spoon-beside-a-turin-bicerin",
    "read-a-copenhagen-lunch-one-open-sandwich-at-a-time",
    "make-room-for-munichs-breakfast-before-noon",
    "bangkok-jay-fai-crab-omelette-wok",
    "montevideo-mercado-del-puerto-parrilla",
    "tampere-kauppahalli-warm-mustamakkara",
  ],
  "2027-02-25": [
    "meissen-find-the-palace-rooms-that-became-a-porcelain-factory-in-meissen",
    "lausanne-cross-a-library-floor-that-rises-like-a-hill",
    "marrakech-find-a-students-view-of-the-courtyard",
    "salford-follow-a-tudor-kitchen-out-to-a-knot-garden-at-ordsall-hall",
    "washington-dc-watch-sheets-of-us-currency-pass-through-the-presses",
    "bengaluru-work-out-how-a-zipper-moves-in-bengalurus-engine-hall",
    "kobe-test-a-scent-before-the-descent-from-nunobiki",
    "hear-the-arena-answer-back",
    "see-lunch-built-from-fire-stone-and-leaves",
    "follow-amsterdams-winter-ice-loop",
    "let-budapest-slow-to-the-pool",
    "matsuyama-botchan-train-to-dogo",
    "walk-dubrovnik-between-rooftops-and-sea",
    "read-a-bologna-lecture-room-carved-in-wood",
    "bettys-bay-watch-the-penguins-own-the-shore",
    "let-budapest-appear-between-the-trees",
    "follow-water-through-murin-ans-borrowed-landscape",
    "step-inside-the-subways-new-york-used-to-ride",
    "look-closely-at-the-telescopes-that-changed-the-view",
    "swim-through-viennas-everyday-architecture",
    "take-an-oslo-city-ticket-to-an-island-walk",
    "aswan-follow-the-shade-across-botanical-island",
    "look-up-at-a-scientific-dataset-in-norrkoping",
    "clare-read-the-burren-between-the-cracks",
    "cross-to-wards-island-and-let-toronto-recede",
    "girona-follow-water-through-the-hortes",
    "go-behind-the-scenes-in-gatesheads-former-flour-mill",
    "beppu-takegawara-hot-sand-bath",
    "montevideo-torres-garcia-museum",
    "bizerte-read-the-reeds-from-ichkeul-trail",
    "biarritz-watch-the-coast-change-from-the-light",
  ],
};
const deadlines = new Map(
  Object.entries(windows).flatMap(([date, slugs]) =>
    slugs.map((slug) => [slug, date] as const),
  ),
);
const revisions: Record<
  string,
  Partial<
    Pick<GuideReview, "sources" | "accessUrl"> &
      Pick<PublicExperience, "access" | "evidence">
  >
> = {
  "phoenix-wait-for-a-landing-in-a-phoenix-butterfly-pavilion": {
    access:
      "The pavilion returns in spring. Confirm a dated butterfly opening before buying garden admission for this visit. The garden has its own longer season. Keep hands away from the insects.",
  },
  "follow-a-cartoon-into-an-aubusson-tapestry": {
    access:
      "Ask the Cité which Miyazaki tapestries are on view before travelling. The works rotate and individual pieces go on loan. The museum closes for January. Check the programme again before planning a February visit.",
    evidence:
      "The Cité documents the commissions and rotating display. EA has not confirmed which works are hanging today.",
    sources: [
      {
        title: "Cité internationale de la tapisserie: exhibition calendar",
        url: "https://www.cite-tapisserie.fr/le-musee/expositions",
        note: "Exhibition listings and seasonal closure. Check the current hang directly with the museum.",
      },
      {
        title: "Aubusson: the Miyazaki works",
        url: "https://www.cite-tapisserie.fr/fr/programmation/dark-turquoise/l-imaginaire-de-hayao-miyazaki-en-tapisserie-d-aubusson",
        note: "The museum describes the series, a loan to Angers and the annual January closure.",
      },
      {
        title: "Cité: weaving Miyazaki",
        url: "https://www.cite-tapisserie.fr/le-musee/les-aventures-tissees/l-imaginaire-de-hayao-miyazaki",
        note: "Film stills, weaving workshops and the progress of the six commissions.",
      },
      {
        title: "Cité: visitor information",
        url: "https://www.cite-tapisserie.fr/en/vous-etes/visiteur",
        note: "Winter hours, midday break and weekly closure.",
      },
    ],
  },
  "naoshima-chichu-daylight": {
    evidence:
      "The town publishes separate maintenance dates for each museum. EA has not checked ticket availability in person.",
    access:
      "Chichu closes from 12 January to 19 March 2027 inclusive. Confirm admission before booking a ferry. During the ticketing interruption, Benesse directs new purchases to facility counters and accepts previously issued QR tickets.",
    accessUrl: "https://naoshima.net/en/art/art_museum/",
    sources: [
      {
        url: "https://naoshima.net/en/art/art_museum/",
        title: "Naoshima Tourism Association · Chichu Art Museum",
        note: "Museum setting, permanent works and visitor information.",
      },
      {
        url: "https://naoshima.net/en/wn/wn-7576/",
        title: "Naoshima Tourism Association · winter closures",
        note: "The town lists separate maintenance dates for Chichu and the individual Art House Project sites.",
      },
      {
        url: "https://www.japan-guide.com/e/e5477.html",
        title: "Japan Guide · Chichu",
        note: "Access from the port and admission arrangements. Check ticket availability before sailing.",
      },
    ],
  },
  "let-the-ballad-move-the-circle": {
    access:
      "Visit Faroe Islands lists a family chain dance on 15 January 2027. Check the listing for the time, admission and guidance for visiting families. Adults coming without children should look for an event explicitly open to them. No EA booking or commission.",
  },
  "berlin-spend-lunch-in-the-berlin-philharmonie-foyer": {
    access:
      "Use the Philharmonie lunch calendar to choose a Wednesday at 13:00. Admission depends on space in the foyer. Check programme changes and arrive early.",
    accessUrl: "https://www.berliner-philharmoniker.de/konzerte/lunchkonzerte/",
  },
  "hear-the-drum-after-sunset": {
    access:
      "Ask Creole Travel Services for a confirmed Moutya Night at Cap Lazare. The operator describes alternate Thursdays. The previous tourism listing ended on 24 December 2026. Confirm the performance, dinner and return transport before paying. No EA booking or commission.",
    sources: [
      {
        title: "Creole Travel Services: Moutya Night at Cap Lazare",
        url: "https://www.creoletravelservices.com/activity/moutya-night-experience-at-cap-lazare-nature-reserve/",
        note: "The organiser describes the evening, transport arrangements and alternate Thursday format. Ask for a dated confirmation.",
      },
      {
        title: "UNESCO: Moutya",
        url: "https://ich.unesco.org/en/RL/moutya-01690",
        note: "Cultural and historical context. It does not validate the commercial event.",
      },
    ],
  },
  "trace-the-old-path-of-iron-at-carrie-blast-furnaces": {
    sources: [
      {
        title: "Tours — Rivers of Steel",
        url: "https://riversofsteel.com/experiences/tours/",
        note: "Published visitor information for the access described in this guide.",
      },
      {
        title: "Pittsburgh Labor History Trail: Carrie Furnaces",
        url: "https://pittsburghlaborhistorytrail.org/carrie-furnaces/",
        note: "Provides background, itinerary or practical details for the visit described here.",
      },
      {
        url: "https://riversofsteel.com/event/industrial-tour-carrie-blast-furnaces/2027-06-10/",
        title: "Rivers of Steel · Industrial Tour",
        note: "A published June 2027 tour date. Check availability and any site restrictions for your own visit.",
      },
    ],
  },
  "take-fukuokas-exterior-tube-slide-beside-the-baseball-dome": {
    sources: [
      {
        title: "BOSS E・ZO Fukuoka: Sube-Zo",
        url: "https://e-zofukuoka.com/zekkei-brothers/subezo",
        note: "Current slide, timed entry and rider requirements. The video service is separate.",
      },
      {
        title: "BOSS E・ZO Fukuoka: daily facilities schedule",
        url: "https://e-zofukuoka.com/schedule/",
        note: "Date-specific facility hours and weather notes. Confirm the selected day.",
      },
      {
        title: "Fukuoka city visitor directory entry",
        url: "https://gofukuoka.jp/en/spots/detail/194696",
        note: "Provides background, itinerary or practical details for the visit described here.",
      },
      {
        title: "Fukuoka City Subway | Airport Line map",
        url: "https://subway.city.fukuoka.lg.jp/eng/route/",
        note: "The public transport link between the Hakata, Tojinmachi and Akasaka stops.",
      },
    ],
    accessUrl: "https://e-zofukuoka.com/zekkei-brothers/subezo",
  },
  "watch-a-story-travel-through-a-gesture": {
    access:
      "Check the Royal Grand Palace’s dated Khon notices. Choose an operating weekday and a theatre time. Confirm whether your palace ticket covers the performance or you need separate admission.",
  },
  "give-londons-lunch-hour-to-live-chamber-music": {
    evidence:
      "Wigmore Hall publishes a season programme and a Monday lunchtime series. EA has not checked seat availability or attended a performance.",
    sources: [
      {
        title: "Wigmore Hall · Spring and Summer Preview",
        url: "https://media.wigmore-hall.org.uk/documents/P1_2627_digital_new.pdf#page=116",
        note: "January and February 2027 calendar, including the piano recital on 1 February at 13:00.",
      },
      {
        title: "Wigmore Hall: 2026/27 season announcement",
        url: "https://media.wigmore-hall.org.uk/documents/Wigmore_Hall_-_2026.27_Season_Announcement_Press_Release.pdf",
        note: "Official confirmation of the Monday lunchtime series.",
      },
    ],
    accessUrl:
      "https://media.wigmore-hall.org.uk/documents/P1_2627_digital_new.pdf#page=116",
  },
  "fit-a-silver-thread-into-portos-filigree": {
    sources: [
      {
        title: "House of Filigree: workshop",
        url: "https://houseoffiligree.com/pages/workshop",
        note: "Portuguese workshop page with two-hour sessions, silver wire, materials and the studio address.",
      },
      {
        title: "House of Filigree: museum",
        url: "https://houseoffiligree.com/en/pages/museum",
        note: "Address and the relationship between museum, atelier and introductory workshop.",
      },
    ],
    accessUrl: "https://houseoffiligree.com/pages/workshop",
  },
  "ride-the-avenue-when-the-cars-step-aside": {
    access:
      "Check the city’s route map for your chosen Sunday before hiring a bike. The programme is recurring, but dates and street closures vary. Do not rely on a previous year’s map.",
    accessUrl: "https://redcra.org/ciclovias/muevete-en-bici-cdmx/",
    sources: [
      {
        title: "Ciclovías Recreativas de las Américas: Muévete en Bici",
        url: "https://redcra.org/ciclovias/muevete-en-bici-cdmx/",
        note: "Sunday hours, types of access and links to the city’s route announcements.",
      },
      {
        title: "Mexico City: 2026 Sunday ride calendar",
        url: "https://concursodigital.finanzas.cdmx.gob.mx/storage/oportunidades/BaseAnexo_6420/anexo_tecnico.pdf#page=2",
        note: "The official 2026 calendar distinguishes the December Sunday rides from the night ride.",
      },
    ],
  },
  "teshima-art-museum-water": {
    access:
      "In December, January and February the museum normally closes Tuesday to Thursday. Check holiday exceptions and ticket sales before taking the ferry. From Ieura port, allow about 15 minutes by island bus to Bijutsukan-mae.",
    accessUrl: "https://www.my-kagawa.jp/point/441/",
    sources: [
      {
        url: "https://www.my-kagawa.jp/point/441/",
        title: "Kagawa Tourism Association · Teshima Art Museum",
        note: "Last admission, winter closing days, holiday exceptions and the bus from Ieura port.",
      },
      {
        url: "https://snagjapan.com/guides/teshima-art-museum-tickets/",
        title: "Teshima ticket and ferry notes · Snag Japan",
        note: "Practical context for ticket interruptions and island transport. Confirm your date with the museum.",
      },
    ],
  },
  "des-moines-follow-food-science-into-an-old-library": {
    access:
      "Check the Hall of Laureates calendar for Tuesday Open House on Locust Street. The usual self-guided window is 9:00 to 14:00. Check holiday exceptions and book ahead for groups of ten or more.",
  },
  "conaripe-hear-the-hosts-tell-pucuras-story": {
    evidence:
      "SERNATUR lists the agency and describes the local circuit. The host must confirm dates, group size and the food component directly.",
    sources: [
      {
        title: "SERNATUR: Agencia Fortín Mapuche",
        url: "https://serviciosturisticos.sernatur.cl/14761-agencia-fortin-mapuche",
        note: "SERNATUR’s operator record names the visitor contact and location for Pucura.",
      },
      {
        title: "SERNATUR: Coñaripe to Pucura",
        url: "https://chileestuyo.cl/itinerarios/conecta-con-la-sabiduria-huilliche/",
        note: "Public visitor itinerary describes the family route and food service.",
      },
    ],
  },
  "muharraq-pearling-path-houses": {
    evidence:
      "Bahrain Tourism describes the route and UNESCO identifies the historic buildings. EA has not verified which interiors are open on any given day.",
    access:
      "Check the opening hours of each house with the visitor centre in Muharraq. The street route remains useful when an interior is closed. Water activities require separate arrangements.",
    accessUrl: "https://www.bahrain.com/en/the-pearling-path",
    sources: [
      {
        url: "https://www.bahrain.com/en/the-pearling-path",
        title: "Bahrain Tourism · The Pearling Path",
        note: "Historic houses, meeting rooms and the route through Muharraq.",
      },
      {
        title: "UNESCO, Pearling, Testimony of an Island Economy",
        url: "https://whc.unesco.org/en/list/1364/",
        note: "The component sites and how pearling shaped Muharraq.",
      },
    ],
  },
  "watch-one-wooden-ring-become-a-line-of-toy-animals-in-seiffen": {
    access:
      "Look for Reifendrehen at the Erzgebirgisches Freilichtmuseum. The turning demonstration pauses from noon to 1pm. The winter calendar lists closures on 24, 25 and 31 December 2026 and 1 January 2027. Check your date before travelling.",
    accessUrl:
      "https://seiffen.de/wp-content/uploads/2026/10/seiffen.de-downloads-gaestezeitung-november-dezember-januar-2026-27.pdf#page=4",
    sources: [
      {
        title: "Seiffen: November to January calendar",
        url: "https://seiffen.de/wp-content/uploads/2026/10/seiffen.de-downloads-gaestezeitung-november-dezember-januar-2026-27.pdf#page=4",
        note: "The 2026–27 visitor calendar distinguishes the winter demonstration and museum hours.",
      },
      {
        url: "https://seiffen.de/all-events/?event=88084",
        title: "Seiffen · ring turning at the open-air museum",
        note: "The water-powered workshop and its midday break. Use the calendar for your date.",
      },
    ],
  },
  "naoshima-follow-the-time-displays-inside-kadoya": {
    evidence:
      "The village guide identifies Kadoya and the town publishes the winter closures. The photograph shows the restored exterior. EA has not visited the installation.",
    accessUrl: "https://naoshima.net/en/art/art_honmura/",
    sources: [
      {
        url: "https://naoshima.net/en/art/art_honmura/",
        title: "Naoshima Tourism Association · Honmura",
        note: "The individual art houses and their setting in Honmura.",
      },
      {
        url: "https://www.japan-guide.com/e/e5479.html",
        title: "Japan Guide · Art House Project",
        note: "Kadoya and the other buildings in the village.",
      },
      {
        url: "https://naoshima.net/en/wn/wn-7576/",
        title: "Naoshima Tourism Association · winter closures",
        note: "The town lists separate maintenance dates for Chichu and the individual Art House Project sites.",
      },
    ],
  },
  "make-an-evening-walk-between-kinosakis-public-baths": {
    accessUrl: "https://visitkinosaki.com/plan/visitor-info/faq/",
    sources: [
      {
        title: "FAQ - Visit Kinosaki",
        url: "https://visitkinosaki.com/plan/visitor-info/faq/",
        note: "The visitor office lists the operating days and renovation notice for Satono-yu.",
      },
      {
        url: "https://kinosaki-spa.gr.jp/core/wp-content/uploads/2025/06/kinosaki_pamph_en_2025.pdf",
        title: "Kinosaki Onsen · illustrated town guide",
        note: "Bathhouses and local history. Use the visitor office FAQ for current closures.",
      },
    ],
  },
  "fabriano-paper-sheet": {
    accessUrl: "https://museodellacarta.com/en/index.html",
    sources: [
      {
        title: "Primary hands-on offer",
        url: "https://museodellacarta.com/en/index.html",
        note: "Museum provides current opening, workshop reservations and contacts for language arrangements.",
      },
      {
        title: "Primary separate workshop fee and languages",
        url: "https://www.museodellacarta.com/en/entrance_prices",
        note: "Primary separate workshop fee and languages.",
      },
      {
        title: "Primary booking route",
        url: "https://www.museodellacarta.com/en/prenotazioni/index/",
        note: "Primary booking route.",
      },
    ],
  },
  "follow-the-water-of-the-tamina-gorge-into-bad-ragaz": {
    accessUrl:
      "https://www.grandresort.ch/spa-therme/tamina-therme/oeffnungszeiten-preise",
    sources: [
      {
        url: "https://www.grandresort.ch/spa-therme/tamina-therme/oeffnungszeiten-preise",
        title: "Grand Resort Bad Ragaz · Tamina Therme",
        note: "Public bath opening hours, timed tariffs and minimum age.",
      },
      {
        title: "Swiss tourism official Tamina Therme entry",
        url: "https://www.myswitzerland.com/en-ch/experiences/tamina-therme-bad-ragaz-thermal-baths/",
        note: "Provides background, itinerary or practical details for the visit described here.",
      },
    ],
  },
  "compare-buildings-on-foot-at-the-vitra-campus": {
    accessUrl: "https://www.design-museum.de/en/education/guided-tours.html",
    sources: [
      {
        title: "Vitra Design Museum: guided tours",
        url: "https://www.design-museum.de/en/education/guided-tours.html",
        note: "First-party visitor campus and architecture tour options.",
      },
      {
        url: "https://www.design-museum.de/en/information/calendar.html?desktop=0&no_cache=1",
        title: "Vitra Design Museum · calendar",
        note: "Find a campus tour by date and check the language and meeting point.",
      },
    ],
  },
  "pick-the-leaf-before-the-cup": {
    accessUrl: "https://visitrwanda.com/interests/tea/",
    sources: [
      {
        title: "Visit Rwanda: tea",
        url: "https://visitrwanda.com/interests/tea/",
        note: "Official current access guidance for Gisakura tours, tastings and operator-arranged visits. It is also the photograph source.",
      },
      {
        title: "Visit Rwanda: destination guide",
        url: "https://visitrwanda.com/wp-content/uploads/2024/07/Rwanda-destination-Guide.pdf",
        note: "Official guide describing the Gisakura field experience and introductory tea picking. Exact delivery still requires confirmation.",
      },
      {
        url: "https://visitnyungwe.org/day-visitors",
        title: "Nyungwe · day visitors",
        note: "The Gisakura reception centre can advise on tea visits outside the park.",
      },
    ],
  },
};
// Follow-up checks keep the earlier deadlines even when the access link changed.
const updatedSources = new Set([
  "naoshima-chichu-daylight",
  "ride-the-avenue-when-the-cars-step-aside",
  "teshima-art-museum-water",
  "muharraq-pearling-path-houses",
  "watch-one-wooden-ring-become-a-line-of-toy-animals-in-seiffen",
  "naoshima-follow-the-time-displays-inside-kadoya",
  "make-an-evening-walk-between-kinosakis-public-baths",
  "fabriano-paper-sheet",
  "follow-the-water-of-the-tamina-gorge-into-bad-ragaz",
  "compare-buildings-on-foot-at-the-vitra-campus",
  "pick-the-leaf-before-the-cup",
]);
export function decemberReview(guide: PublicExperience): PublicExperience {
  const reviewBy = deadlines.get(guide.slug);
  const updated = updatedSources.has(guide.slug);
  if (!guide.guideReview || (!reviewBy && !updated)) return guide;
  const { sources, accessUrl, ...copy } = revisions[guide.slug] ?? {};
  return {
    ...guide,
    ...copy,
    guideReview: {
      ...guide.guideReview,
      checkedOn: updated ? "2026-12-28" : "2026-12-27",
      reviewBy: reviewBy ?? guide.guideReview.reviewBy,
      sources: sources ?? guide.guideReview.sources,
      accessUrl: accessUrl ?? guide.guideReview.accessUrl,
    },
  };
}
