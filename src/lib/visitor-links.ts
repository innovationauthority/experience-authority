import type { GuideReview, PublicExperience } from "./catalog";

type Source = GuideReview["sources"][number];
// Keep historic source records intact. A moved page alone does not reset review dates.
const destinations: Readonly<
  Record<string, (Partial<Source> & { url: string }) | null>
> = {
  "https://qvm.com.au/tours/": {
    title: "Queen Victoria Market · Ultimate Foodie Tour",
    note: "The market’s guide links to the public tour calendar, group bookings and gift cards. Choose the public tour for a dated place.",
    url: "https://support.qvm.com.au/hc/en-us/articles/10003611610393-Ultimate-Foodie-Tour",
  },
  "https://www.pinangperanakanmansion.com.my/": {
    title: "Tourism Malaysia · Pinang Peranakan Mansion",
    note: "The national visitor guide identifies the house on Church Street and describes its Peranakan collections.",
    url: "https://www.malaysia.travel/explore/pinang-peranakan-mansion",
  },
  "https://museospuebla.puebla.gob.mx/museos/item/11-biblioteca-palafoxiana": {
    title: "Mexico’s cultural information service · Biblioteca Palafoxiana",
    note: "The national museum directory gives the entrance, regular opening hours and collection history.",
    url: "https://sic.cultura.gob.mx/ficha.php?table=museo&table_id=1664",
  },
  "https://museospuebla.puebla.gob.mx/museos": {
    title: "UNESCO · Palafoxiana Library",
    note: "The Memory of the World entry documents the collection and its history in Puebla.",
    url: "https://www.unesco.org/en/memory-world/lac/palafoxiana-library-puebla-1473-1821",
  },
  "https://www.steirereck.org/en/steirereck/tisch": null,
  "https://www.steirereck.org/en/steirereck": {
    title: "Steirereck · Main restaurant",
    note: "The restaurant describes its Stadtpark setting and publishes contact details and a warning about messages requesting card information.",
    url: "https://www.steirereck.at/steirereck.en.html",
  },
  "https://ftp.miamidadearts.org/sites/default/files/files/inline/91-2425-138559_golden_ticket_guide_2026_final_web_v02_0.pdf#page=30":
    null,
  "https://lugares.inah.gob.mx/sites/default/files/zonasf/200_mitla.pdf": {
    title: "INAH · Mitla’s stone mosaics",
    note: "The institute explains how the limestone mosaics form the geometric patterns on the façades.",
    url: "https://inah.gob.mx/foto-del-dia/el-descanso-de-los-muertos-mitla",
  },
  "https://vhdstaging.heritagecouncil.vic.gov.au/places/115518/download-report":
    {
      title: "Melbourne Water · Maroondah Reservoir",
      note: "The water authority identifies the concrete gravity dam, its date and its role in the supply system.",
      url: "https://www.melbournewater.com.au/water-and-environment/water-management/water-storage-reservoirs/Maroondah",
    },
  "https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/san-isidro/bosque-el-olivar":
    {
      title: "San Isidro · Bosque El Olivar",
      note: "The district’s account of the olive grove gives local history and context for its trees.",
      url: "https://www.gob.pe/institucion/munisanisidro-lima/campa%C3%B1as/129508-cuanto-sabes-del-bosque-el-olivar",
    },
  "https://www.termasgeometricas.cl/compra.html": {
    url: "https://www.termasmartini.cl/reserva/",
    title: "Termas Martini · Times and tickets",
    note: "Select an arrival window and check the day’s rates, access road and services before paying.",
  },
  "https://www.termasgeometricas.cl/": {
    url: "https://www.termasmartini.cl/contacto/",
    title: "Termas Martini · Getting there",
    note: "The operator gives directions and contact details for the site outside Coñaripe.",
  },
  "https://www.boijmans.nl/en/depot/about-depot": {
    url: "https://www.boijmans.nl/en/about-us/buildings-of-boijmans/the-depot",
  },
  "https://krakow.pl/instcbi/72182/inst/16423/1803/Hejnal.html": {
    url: "https://www.krakow.pl/1310%2Cartykul%2Chejnal.html",
    title: "City of Kraków · Hejnał",
    note: "The city describes the trumpet call from St Mary’s tower on the hour in four directions.",
  },
  "https://www.stromspa.com/en/products/entry-to-the-thermal-experience-old-quebec-1":
    {
      url: "https://www.stromspa.com/en/products/entry-to-the-thermal-experience-old-quebec",
      title: "Strøm · Old Quebec thermal entry",
      note: "Inclusions and purchase options for thermal access at the Old Quebec site.",
    },
  "https://kazuri.co.ke/pages/our-factory": {
    url: "https://kazuri.co.ke/pages/our-workshop",
  },
  "https://www.toituosm.com/visit/plan-your-visit": {
    url: "https://www.toituosm.com/plan-your-visit",
    title: "Toitū · Plan your visit",
    note: "The museum lists its hours, directions and free general admission. Some exhibitions may carry a charge.",
  },
  "https://www.lisboa.pt/espacos-e-servicos/detalhe/estufa-fria-de-lisboa": {
    url: "https://estufafria.lisboa.pt/explorar/estufa-fria",
    title: "Estufa Fria de Lisboa · The cold greenhouse",
    note: "The garden explains how the unheated section works and where it fits among the three greenhouses.",
  },
  "https://www.taikwun.hk/cn/whats-on/detail/public-tours/31": {
    url: "https://app.taikwun.hk/en/whats-on/detail/public-tours/31",
    title: "Tai Kwun · Public tours",
    note: "Choose Heritage Walk for the 45-minute tour. Check the language and meeting point when reserving.",
  },
  "https://www.lasvioletas.com/confiteria/": {
    url: "https://turismo.buenosaires.gob.ar/es/gastronomico/las-violetas",
    title: "Buenos Aires tourism · Las Violetas",
    note: "The city describes the café’s merienda and lists the Avenida Rivadavia address.",
  },
  "https://www.lasvioletas.com/contacto/": {
    url: "https://linktr.ee/confiterialasvioletas",
    title: "Las Violetas · Menu and contact",
    note: "The café links to its menu and contact options for reservations and orders.",
  },
  "https://crafune.com/en-au/products/cardholder-workshop": {
    url: "https://crafune.com/products/cardholder-workshop",
  },
  "https://thesmithcenter.com/tickets/reynolds-hall/": {
    url: "https://thesmithcenter.com/tickets/seating-charts/",
    title: "The Smith Center · Seating charts",
    note: "Select Reynolds Hall to locate the stage and compare seating levels.",
  },
  "https://www.sarajevonavigator.ba/en/place/1269": {
    url: "https://www.sarajevonavigator.ba/en/places/velike-daire-large-storehouse-hadzimuratovica-daire-1269",
  },
  "https://shop.jamfactory.com.au/collections/short-courses/products/individual-glass-blowing-workshop-2-hours":
    {
      url: "https://shop.jamfactory.com.au/products/individual-glass-blowing-workshop",
      title: "JamFactory · Individual Glass Blowing Workshop",
      note: "The four-hour class page lists dates, clothing rules, age limit and options for collection or postage.",
    },
  "https://www.busan.go.kr/news/storyreport/view?dataNo=59763": {
    url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=187060",
    title: "Korea Tourism Organization · F1963",
    note: "The national visitor guide identifies the former wire factory and its conversion into a cultural space.",
  },
  "https://www.rj.gov.br/bondesdesantateresa/": {
    url: "https://www.fcvbrj.org.br/Noticia/Leia/ramal-silvestre-dos-bondes-de-santa-teresa-passa-a-operar-com-horarios-fixos",
    title: "Rio convention and visitors bureaux · Silvestre branch",
    note: "Local reporting explains the separate timetable for the Silvestre branch. Confirm the day’s departures at the terminal.",
  },
  "https://www.cultura.cdmx.gob.mx/recintos/museos/map": {
    url: "https://mexicocity.cdmx.gob.mx/venues/museum-of-popular-art/",
    title: "Mexico City · Museo de Arte Popular",
    note: "The city’s museum profile gives the location, visiting information and a guide to the collection.",
  },
  "https://www.melbourne.vic.gov.au/swim-melbourne-city-baths": null,
  "https://www.ozuwashi.net/en/reservation/papermaking2/index.php": {
    url: "https://www.ozuwashi.net/en/reservation/papermaking1/index.php",
    title: "Ozu Washi · Reservation form",
    note: "The studio asks for requests at least three days ahead and explains changes and cancellations.",
  },
  "https://www.epal.pt/EPAL/en/menu/water-museum/permanent-collection-and-associated-heritage/%C3%A1guas-livres-aqueduct":
    {
      url: "https://www.epal.pt/EPAL/menu/museu-da-%C3%A1gua/exposi%C3%A7%C3%A3o-permanente-patrim%C3%B3nio-associado/aqueduto-das-%C3%A1guas-livres",
      title: "EPAL · Aqueduto das Águas Livres",
      note: "The water museum describes the historic aqueduct and the crossing over the Alcântara valley.",
    },
  "https://thefrenchpresslafayette.com/downtown/": {
    url: "https://thefrenchpresslafayette.com/locations/",
    title: "The French Press · Locations",
    note: "Use the Downtown listing for the Vermilion Street restaurant. The Ambassador location is a separate branch.",
  },
};
const copy: Readonly<
  Record<
    string,
    Partial<
      Pick<
        PublicExperience,
        | "duration"
        | "access"
        | "responsibility"
        | "evidence"
        | "summary"
        | "rootedness"
      >
    >
  >
> = {
  "taste-melbourne-across-the-market-counter": {
    access:
      "Select the Ultimate Foodie Tour on the market’s help page, then follow the individual booking link. Check that the calendar shows your date before arranging the rest of the morning. Confirm the meeting point and any dietary needs in advance.",
    evidence:
      "Queen Victoria Market describes a two-hour walk with tastings. Its published pages differ on Sunday departures. Use the live booking calendar for the day you want. EA has not taken the tour.",
  },
  "george-town-watch-a-house-use-its-open-sky": {
    access:
      "Find Pinang Peranakan Mansion on Church Street (Lebuh Gereja) in George Town. Check the day’s opening and ask at the entrance about a guided visit in your language. Contact the mansion in advance for groups.",
    evidence:
      "Tourism Malaysia describes the house and its collections. Penang’s visitor map locates the mansion within the historic district. EA has not confirmed today’s tour schedule.",
  },
  "puebla-read-the-room-built-around-books": {
    access:
      "Enter on 5 Oriente. Mexico’s national museum directory lists a 10 am opening from Tuesday to Sunday and an earlier close from Tuesday to Thursday. Check holiday hours and capacity before making a special trip.",
    evidence:
      "Mexico’s cultural information service documents public access. UNESCO describes the collection in its Memory of the World register. The public visit does not confer access to handle books.",
  },
  "vienna-steirereck-seasonal-menu": {
    access:
      "Reserve the main Steirereck restaurant in the Stadtpark. The Meierei has its own bookings. Check holiday opening and dietary needs with the restaurant. If a message asks you to re-enter card details, ignore it and contact the restaurant through its official site.",
    evidence:
      "Steirereck publishes separate reservation information for its restaurants and warns guests about messages requesting card details. EA has not dined here or verified availability.",
  },
  "oaxaca-follow-a-fret-around-a-mitla-courtyard": {
    evidence:
      "INAH documents the archaeological site, the decorated buildings and visitor access. Its account of the limestone mosaics explains how the patterns are made. Check which courtyards are open at the entrance.",
  },
  "yarra-follow-the-waterworks-into-a-garden": {
    evidence:
      "Parks Victoria describes the grounds and visitor walks. Melbourne Water documents the construction and function of the dam. The photograph shows the lower garden in front of the wall.",
  },
  "find-a-slower-lima-between-the-olive-trees": {
    evidence:
      "San Isidro’s municipal pages describe the grove’s location and history. EA has not surveyed the paths or verified the age of individual trees.",
  },
  "conaripe-termas-geometricas": {
    summary:
      "Follow a red boardwalk through a narrow ravine outside Coñaripe. Stop where the steam rises between the ferns, then choose a pool for a longer soak.",
    rootedness:
      "The ravine once known to bathers as Termas Geométricas now operates as Termas Martini. The red walkway follows the stream between steep, planted walls, with pools set into the banks along the way.",
    access:
      "Book an arrival window with Termas Martini. Check the last stretch of gravel road from Coñaripe and arrange your return before setting off. The operator lists a temporary restaurant closure, so confirm food service before relying on it.",
    evidence:
      "Termas Martini publishes the current ticket conditions and directions. The photograph shows the ravine under its former name. EA has not assessed the pools or the road in person.",
  },
  "let-krakows-next-hour-begin-with-a-trumpet": {
    evidence:
      "Kraków’s account of the hourly call and its 2026 report explain the live performance. Listen from the square. The city’s noon broadcast is a separate way to hear it. EA has not attended.",
  },
  "walk-into-lisbons-unheated-garden": {
    evidence:
      "The garden describes the unheated greenhouse and publishes seasonal hours and circulation guidance. EA has not inspected the paths or confirmed which sections will be open on your date.",
  },
  "give-buenos-aires-an-afternoon-at-las-violetas": {
    evidence:
      "The city documents the café’s afternoon service and address. Las Violetas publishes its menu and contact options. EA has not visited or confirmed a table.",
  },
  "shape-hot-glass-with-an-artist-in-adelaide": {
    duration: "Four hours in the studio. Allow one to two weeks for finishing.",
    access:
      "Choose a four-hour session in JamFactory’s calendar. Meet in the atrium at 19 Morphett Street. Check the date carefully before paying as the studio restricts changes. Arrange collection or paid postage if you are leaving Adelaide.",
    responsibility:
      "For ages 18 and up. Wear fully enclosed shoes and natural fibres, tie back long hair and avoid loose clothing. Discuss heat sensitivity and mobility with the studio before booking. A hot forecast can disrupt the class. Follow the artist’s instructions throughout.",
    evidence:
      "JamFactory’s individual workshop listing describes one-to-one teaching for beginners and the annealing and finishing period. EA has not attended the class or confirmed availability for a particular date.",
  },
  "busan-read-the-wire-factory-at-f1963": {
    evidence:
      "Visit Busan and the Korea Tourism Organization describe the former wire factory and its public use. The Busan Tourism Archive credits the exterior photograph. EA has not confirmed individual businesses’ hours.",
  },
  "climb-into-santa-teresa-on-rios-yellow-bonde": {
    evidence:
      "Riotur describes the departure point and route. The regional visitor federation reports on the Silvestre branch. EA has not ridden the line or verified today’s departures, fare or branch availability.",
  },
  "give-melbournes-city-baths-a-few-unhurried-lengths": {
    evidence:
      "The City of Melbourne identifies the Swanston Street baths and describes public swimming in its pool guide. Confirm lane availability with the baths before travelling. EA has not inspected the facilities.",
  },
};

export function visitorLinks(guide: PublicExperience): PublicExperience {
  const review = guide.guideReview;
  if (!review) return guide;
  const seen = new Set<string>();
  const sources: Source[] = [];
  let changed = false;
  for (const source of review.sources) {
    const update = destinations[source.url];
    const url = update?.url ?? source.url;
    if (update !== undefined || seen.has(url)) changed = true;
    if (update === null || seen.has(url)) continue;
    seen.add(url);
    sources.push(update ? { ...source, ...update } : source);
  }
  if (!changed) return guide;
  const rechecked = [
    "find-a-slower-lima-between-the-olive-trees",
    "follow-a-material-through-mexicos-popular-arts",
    "give-melbournes-city-baths-a-few-unhurried-lengths",
    "lift-a-sheet-of-paper-from-water-in-tokyo",
    "cross-lisbon-on-the-route-of-its-water",
    "lafayette-break-a-boudin-biscuit-downtown",
    "conaripe-termas-geometricas",
    "shape-hot-glass-with-an-artist-in-adelaide",
  ].includes(guide.slug);
  return {
    ...guide,
    ...copy[guide.slug],
    guideReview: {
      ...review,
      sources,
      accessUrl: destinations[review.accessUrl]?.url ?? review.accessUrl,
      checkedOn: rechecked ? "2026-12-31" : review.checkedOn,
    },
  };
}
