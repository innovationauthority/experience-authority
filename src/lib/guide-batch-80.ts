import type { GuideReview, PublicExperience } from "./catalog";
import { guideImage } from "./media";

type LocalGuide = Omit<
  PublicExperience,
  "id" | "status" | "demo" | "image" | "imageAlt" | "guideReview"
> & {
  guideReview: Pick<
    GuideReview,
    "scope" | "accessUrl" | "sources" | "reviewBy"
  >;
};

const records: LocalGuide[] = [
  {
    slug: "oaxaca-follow-a-fret-around-a-mitla-courtyard",
    field: "witness",
    title: "Follow a stone fret around a courtyard at Mitla",
    place: "San Pablo Villa de Mitla, Grupo de las Columnas",
    summary:
      "Choose one geometric band in Mitla and look long enough to see where its stone pieces change direction.",
    kernel:
      "Enter by the INAH visitor route and look for the open courtyards of the Column Group. Follow one stepped fret through a corner before comparing it with the band below. If a guide is available, ask how the small stone pieces fit into the larger wall. Read the workmanship from the designated path.",
    rootedness:
      "Mitla was a major Zapotec centre in Oaxaca’s Central Valleys. Its courtyards and fitted stone mosaics make it possible to see how an abstract pattern was built at the scale of a room.",
    shift:
      "See a geometric design as individual pieces a builder had to place.",
    humanReturn: "Remember one corner where the pattern changes rhythm.",
    responsibility:
      "Follow the open route and any barriers. Do not touch the stonework or assume the tomb chambers will be open. The site has exposed sun and uneven ground.",
    evidence:
      "INAH documents the archaeological site, its decorated building groups and visitor access. Its visitor map identifies the Column Group and open paths. The photo records stonework at the actual site.",
    duration: "60 to 90 minutes on the open public route.",
    participation:
      "Ticketed archaeological visit. An optional guide is separate.",
    access:
      "Use the entrance to Zona Arqueológica de Mitla in San Pablo Villa de Mitla. Confirm the day’s route, closing time and separately managed spaces.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.inah.gob.mx/zonas/zona-arqueologica-de-mitla",
      sources: [
        {
          title: "INAH: Zona Arqueológica de Mitla",
          url: "https://www.inah.gob.mx/zonas/zona-arqueologica-de-mitla",
          note: "Official site description, access route and opening information.",
        },
        {
          title: "INAH: Mitla visitor map",
          url: "https://lugares.inah.gob.mx/sites/default/files/zonasf/200_mitla.pdf",
          note: "Names the groups and gives a plan of the site.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Mexico",
    countrySlug: "mexico",
    regionSlug: "oaxaca",
  },
  {
    slug: "oaxaca-follow-naturally-dyed-thread-to-a-loom",
    field: "make",
    title: "Follow a dyed thread to a loom in Teotitlán del Valle",
    place: "Teotitlán del Valle, Isaac Vásquez Studio",
    summary:
      "Arrange a visit to a working Zapotec weaving studio and follow one colour from its dye material to the point where it enters the cloth.",
    kernel:
      "Book the studio visit and ask what the family is working on. Use one colour to follow the sequence from dye material to a wound length of yarn, then look for it on the loom. If a demonstration is offered, watch how the maker controls the edge of a change in colour.",
    rootedness:
      "Teotitlán del Valle has a living tradition of family-run wool weaving. The Isaac Vásquez studio works with naturally dyed fibres. A studio visit gives those methods a setting and a maker you can ask about the process.",
    shift:
      "Read the colour in a textile as work that began well before it reached the loom.",
    humanReturn:
      "Leave with one material and one kind of decision you can recognise in another piece.",
    responsibility:
      "Arrange access with the studio. Ask about language and photography. Some designs and family workspaces are private. A demonstration does not imply use of a loom.",
    evidence:
      "Isaac Vásquez Studio publishes its public visit format. Oaxaca’s tourism office identifies Teotitlán as a textile-making community. The photograph shows a loom in the village in an earlier documentary image.",
    duration: "Allow about an hour, subject to the booked visit.",
    participation:
      "Booked studio visit and observation of the work the studio has arranged.",
    access:
      "Use the studio’s direct visit form or published contact. Confirm the language, duration and the exact start time before leaving the city.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://isaacvasquezstudio.com/visit-the-workshop",
      sources: [
        {
          title: "Isaac Vásquez Studio: visit the workshop",
          url: "https://isaacvasquezstudio.com/visit-the-workshop",
          note: "First-party visit scope, booking and travel advice.",
        },
        {
          title: "Visit Mexico: Teotitlán del Valle",
          url: "https://visitmexico.com/en/destino/2232/teotitlan-del-valle-oaxaca",
          note: "Regional context for the community’s textile tradition.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Mexico",
    countrySlug: "mexico",
    regionSlug: "oaxaca",
  },
  {
    slug: "st-louis-find-the-hotel-stone-in-a-public-park",
    field: "nature",
    title: "Find the hotel stone around Tower Grove’s fountain pond",
    place: "St Louis, Tower Grove Park",
    summary:
      "Take the public paths to a pond where stone salvaged from a city fire was built into the landscape.",
    kernel:
      "Find Fountain Pond on the park map. Take a slow circuit along the pavement and look at the rough upper edges of the ruins. Compare their place beside the water with the more regular shape of the nearby paths and garden features.",
    rootedness:
      "Tower Grove Park’s account traces the stone to the Lindell Hotel fire of 1867. It was reused as a park feature. A short walk here can turn material left by one St Louis building into part of a landscape a different generation made.",
    shift:
      "Notice when stone is reused to make a place feel older or more open.",
    humanReturn:
      "Look more closely at what an apparently natural piece of a park was built from.",
    responsibility:
      "Keep to the paths, particularly around the pond edge. Check local events and any diversion posted by the park.",
    evidence:
      "Tower Grove Park describes the pond and the reused stones. The City of St Louis publishes the park address and public access. The photograph is a view of the actual pond and ruins.",
    duration: "Allow 35 to 55 minutes from a convenient public entrance.",
    participation: "Self-guided public park walk.",
    access:
      "Use the Fountain Pond pin on the public park map and arrive within city park hours. The south side of the botanical garden is close, but use an open visitor entrance.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.towergroveparkmap.org/fountain-pond-ruins",
      sources: [
        {
          title: "Tower Grove Park: Fountain Pond & Ruins",
          url: "https://www.towergroveparkmap.org/fountain-pond-ruins",
          note: "First-party account of the hotel stone and exact setting.",
        },
        {
          title: "City of St Louis: Tower Grove Park",
          url: "https://www.stlouis-mo.gov/parks/parks/browse-parks/view-park.cfm?parkID=115",
          note: "Municipal park details, address and ordinary public access.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "st-louis",
  },
  {
    slug: "st-louis-take-a-route-through-a-reused-warehouse",
    field: "move",
    title: "Find your own way through the City Museum warehouse",
    place: "St Louis, City Museum",
    summary:
      "Use the former warehouse as a place to explore up close. Pick one level and see how old building materials have been given a new use.",
    kernel:
      "Start with a level you can visit comfortably. At the entrance, ask which parts are open and how to reach a normal way out from the route you choose. Look for an unexpected junction made from reused materials. Choose an optional tunnel or climb only if its size and movement requirements suit everyone with you.",
    rootedness:
      "The City Museum was made in a former St Louis shoe warehouse. Salvaged things give visitors many small decisions about how to move through a building they would otherwise only see from the street.",
    shift:
      "Turn an old industrial building into somewhere you learn by getting your bearings.",
    humanReturn:
      "Remember one material that had a completely different job before it became part of the museum.",
    responsibility:
      "Confirm clothing guidance, child supervision, accessibility and clearance requirements. Outdoor features can close in weather. Leave space for other people and skip tight or elevated routes that do not suit you.",
    evidence:
      "The museum publishes daily access, zones and visitor guidance. Its map describes indoor routes and distinguishes the outdoor MonstroCity. The photograph shows the exterior approach and outdoor structures.",
    duration: "Allow 90 to 150 minutes for a few open levels.",
    participation:
      "Ticketed independent visit. Climbing is optional and route conditions vary.",
    access:
      "Use the official date and hours calendar for the Washington Avenue entrance. Check separately for seasonal rooftop and outdoor access.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://citymuseum.org/plan-your-visit/things-to-know/hours/",
      sources: [
        {
          title: "City Museum: opening hours",
          url: "https://citymuseum.org/plan-your-visit/things-to-know/hours/",
          note: "Current dated visitor hours and distinctions between parts of the site.",
        },
        {
          title: "City Museum: things to find",
          url: "https://citymuseum.org/plan-your-visit/things-to-find/",
          note: "Open areas and kinds of exploration inside and outside.",
        },
        {
          title: "City Museum: visitor FAQ",
          url: "https://citymuseum.org/faq/",
          note: "Access, clothing, supervision and other practical visitor guidance.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "st-louis",
  },
  {
    slug: "noto-find-the-faces-under-the-balconies",
    field: "witness",
    title: "Find the faces underneath Palazzo Nicolaci’s balconies",
    place: "Noto, Via Corrado Nicolaci",
    summary:
      "Stand below the palace and look for the carved faces, paws and wings that seem to bear the weight of the balconies.",
    kernel:
      "Start from Corso Vittorio Emanuele and look up Via Corrado Nicolaci. Pick a balcony and identify what its supporting figure is doing with its body. Walk higher up the street and look back at the change in angle. Consider an interior ticket only after the outside has given you something to look for.",
    rootedness:
      "Built after the 1693 earthquake, Noto’s Baroque centre uses carved stone at the scale of the street. Palazzo Nicolaci’s exaggerated balcony supports make one kind of building work unusually easy to see.",
    shift: "Learn to look under a balcony as carefully as at the façade.",
    humanReturn: "Remember a figure you could spot again from street level.",
    responsibility:
      "Stand to one side on the sloping public street. Take care on polished stone when wet. The separately ticketed palace rooms follow their own calendar.",
    evidence:
      "Italy’s national tourism agency describes the balconies and the palace structure. The city publishes current hours for its site interiors. The photograph shows the actual balcony carvings.",
    duration: "Allow 25 to 45 minutes outside, or longer with a palace ticket.",
    participation:
      "Free public street visit. Interior admission is optional and separately managed.",
    access:
      "Use Via Corrado Nicolaci from the centre of Noto. Check city admissions and seasonal hours if you plan to enter.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.italia.it/it/sicilia/siracusa/palazzo-nicolaci",
      sources: [
        {
          title: "Italia.it: Palazzo Nicolaci",
          url: "https://www.italia.it/it/sicilia/siracusa/palazzo-nicolaci",
          note: "National tourism information on the palace, its stone supports and interior.",
        },
        {
          title: "Comune di Noto: municipal opening schedule",
          url: "https://cloud.municipiumapp.it/s3/4659/allegati/allegati-news/siti-museali.pdf",
          note: "The municipality’s opening schedule and admission categories.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "noto",
  },
  {
    slug: "noto-follow-the-coast-to-the-vendicari-tonnara",
    field: "nature",
    title: "Follow the coast to Vendicari’s old tuna station",
    place: "Noto, Vendicari nature reserve",
    summary:
      "Walk to the chimney and open walls of a former coastal tuna station. Pause where the sea and the reserve’s shallow inland water are both in view.",
    kernel:
      "Choose the signed Vendicari entrance for the tonnara. Follow the open path until you can read the working site from outside. Pick out the chimney, the openings in the walls and the line down towards the sea. Use marked bird hides and paths for a separate pause, if they are open.",
    rootedness:
      "At Vendicari the former tonnara puts coastal fishing and industrial processing back on the same shoreline. The protected wetlands now give the walk a different rhythm depending on weather and time of year.",
    shift:
      "Read a coast through both its former industry and its protected habitat.",
    humanReturn:
      "Leave with a clearer idea of why different kinds of work happen on the same stretch of shore.",
    responsibility:
      "Stay on marked paths and outside closed buildings, dunes and nesting areas. Bring water and leave enough daylight for the return. Wildlife is seasonal and never guaranteed.",
    evidence:
      "Noto’s municipal visitor page identifies the tonnara shore. The local trail guide distinguishes the relevant entrance and actual walking route. The photograph shows the stone walls at the site.",
    duration:
      "Allow 60 to 100 minutes for an out-and-back and time at the shore.",
    participation:
      "Independent walk on the reserve’s public route during posted hours.",
    access:
      "Confirm the correct entrance for the tonnara, current reserve hours and fees before leaving Noto. Use the same entrance for the return and follow closures on site.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://comune.noto.sr.it/it/vivere/756811",
      sources: [
        {
          title: "Comune di Noto: Tonnara di Vendicari shore",
          url: "https://comune.noto.sr.it/it/vivere/756811",
          note: "Municipal listing for the site and its coastal setting.",
        },
        {
          title: "Sentieri Siciliani: reaching the Vendicari tonnara",
          url: "https://www.sentierisiciliani.it/en/nature-reserves/tonnara-di-vendicari",
          note: "Locally specific access point, walking time and practical path guidance.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "noto",
  },
  {
    slug: "dundee-find-the-waterline-in-a-design-museum",
    field: "learn",
    title: "Follow the wall that turns V&A Dundee towards the Tay",
    place: "Dundee, V&A Dundee",
    summary:
      "Begin outside Kengo Kuma’s museum and walk to the river edge. From the public route, work out which parts of the building seem to tilt and which give you a clear line to the Tay.",
    kernel:
      "Compare the wall from the city side and the river side. Then look for the line of panels that runs past the entrance opening. Go into the free public galleries and choose one Scottish design object to compare with the building you just walked around.",
    rootedness:
      "V&A Dundee sits on the city’s riverfront beside the dry dock. Kengo Kuma described the building in relation to Scottish coastal cliffs. The public walk gives that description a physical scale and makes the shift from street to water visible.",
    shift:
      "See a design idea change how you see the ground and river around it.",
    humanReturn:
      "Take one practical question about materials into the design galleries.",
    responsibility:
      "Use public footpaths and check the museum’s current gallery hours and optional tour terms. Follow temporary signs around any waterfront works.",
    evidence:
      "V&A Dundee documents its exhibitions and public architecture tour. VisitDundee places the building on the city’s waterfront. The photograph shows the actual public building beside the Tay.",
    duration: "Allow 60 to 100 minutes for the exterior and one free gallery.",
    participation:
      "Public self-guided architecture visit. Optional tours and temporary exhibitions have separate arrangements.",
    access:
      "Enter from the public waterfront at 1 Riverside Esplanade. Check dates for the Scottish Design Galleries and any optional architecture tour.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.vam.ac.uk/dundee/visit",
      sources: [
        {
          title: "V&A Dundee: Plan a visit",
          url: "https://www.vam.ac.uk/dundee/visit",
          note: "Operating days, public admission, exhibitions and visitor information.",
        },
        {
          title: "V&A Dundee: Architecture Tour",
          url: "https://www.vam.ac.uk/dundee/whatson/events/v-a-dundee-architecture-tour",
          note: "First-party interpretation of the approach and building by Kengo Kuma.",
        },
        {
          title: "V&A Dundee: Scottish Design Galleries",
          url: "https://www.vam.ac.uk/dundee/whatson/exhibitions/scottish-design-galleries",
          note: "Current standing collection and gallery context.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "dundee",
  },
  {
    slug: "dundee-look-for-the-ice-in-discoverys-timbers",
    field: "learn",
    title: "Look for the ice in RRS Discovery’s timbers",
    place: "Dundee, Discovery Point",
    summary:
      "Use the public exhibits and ship route to see how a vessel built in Dundee was designed to cope with ice.",
    kernel:
      "Start with the model or the shipbuilding material in the visitor centre. Look for an answer to a single question: what supports the hull when pressure comes from the side? Continue onto the ship if space and access permit, and compare the open timbers with what you saw in the model.",
    rootedness:
      "RRS Discovery was built in Dundee for Antarctic exploration. The museum keeps a working shipbuilding story beside the ship itself. The timber bracing is a physical way to make that history understandable.",
    shift:
      "Read a ship as a set of decisions about the conditions it would meet.",
    humanReturn:
      "Remember one connection that turns a hull into something more than an outline.",
    responsibility:
      "The ship can have steps, low headroom and uneven or wet surfaces. Follow limits on the route and do not enter conservation areas. Use the indoor galleries if deck access is reduced.",
    evidence:
      "Dundee Heritage Trust describes the visitor offer and ongoing conservation. VisitDundee corroborates the ship’s significance and location. The photograph shows part of the actual wooden bracing aboard Discovery.",
    duration: "Allow 75 to 120 minutes depending on open sections.",
    participation:
      "Ticketed museum and available ship route. Mast climbs and other special experiences are separate.",
    access:
      "Use the first-party ticket page for Discovery Point. Confirm access to the ship and lower deck on the day, especially during conservation works.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.dundeeheritagetrust.co.uk/attraction/discovery-point/",
      sources: [
        {
          title: "Dundee Heritage Trust: Discovery Point",
          url: "https://www.dundeeheritagetrust.co.uk/attraction/discovery-point/",
          note: "Current access, ticket route and detail on the ship and exhibits.",
        },
        {
          title: "Dundee Heritage Trust: Discovery repairs",
          url: "https://www.dundeeheritagetrust.co.uk/rrs-discovery-conservation/",
          note: "Evidence that access can change during active maintenance.",
        },
        {
          title: "VisitDundee: RRS Discovery",
          url: "https://visitdundee.com/things-to-do/rrs-discovery",
          note: "Local visitor information for Discovery Point.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "dundee",
  },
  {
    slug: "mainz-shop-the-morning-market-in-season",
    field: "taste",
    title: "Ask what came into season at Mainz’s weekly market",
    place: "Mainz, Mainzer Wochenmarkt",
    summary:
      "Choose one ingredient from the market and ask what the grower would do with it at home.",
    kernel:
      "Use the city’s current map of the market, then compare what is being sold at two independent stalls. If there is a queue behind you, buy first and ask a brief question about where the ingredient came from or how long it has been in season. Use what you learn to choose an easy lunch nearby.",
    rootedness:
      "The city’s weekly market is a public food market around the cathedral for much of the year. Its location can change during the Christmas market. The routine purchase gives a better sense of the place than trying to collect a list of regional dishes.",
    shift: "Use the vendor’s season as a way to make a local choice.",
    humanReturn:
      "Remember one ingredient you might look for on a return visit.",
    responsibility:
      "Keep busy aisles clear and ask before photographing people. Buy what you can eat or use. Check temporary locations and changes around holiday dates.",
    evidence:
      "Mainz publishes normal market hours and the separate Advent location for 2026. The archival photograph records the actual market at the cathedral and is not a map to the temporary stalls.",
    duration: "Allow 35 to 60 minutes during public market hours.",
    participation: "Independent walk-up purchase at a public market.",
    access:
      "The city normally lists Tuesday, Friday and Saturday from 07:00 to 14:00. Check the current location first, especially during Advent.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://www.mainz.de/mainzer-wochenmarkt",
      sources: [
        {
          title: "Mainz: Mainzer Wochenmarkt",
          url: "https://www.mainz.de/mainzer-wochenmarkt",
          note: "City market location, standard days and visitor information.",
        },
        {
          title: "Mainz: Advent market relocation in 2026",
          url: "https://www.mainz.de/pressemeldungen/Mainz/2026/november/verlegung-des-wochenmarktes-in-der-adventszeit",
          note: "Current seasonal update for the temporary market locations.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "mainz",
  },
  {
    slug: "mainz-find-a-roman-sanctuary-below-a-shopping-street",
    field: "witness",
    title: "Find a Roman sanctuary below a Mainz shopping street",
    place: "Mainz, Taberna Archaeologica",
    summary:
      "Leave an ordinary shopping passage and go downstairs to see an excavated Roman sanctuary preserved near the place it was found.",
    kernel:
      "Take the signed entrance to the Taberna Archaeologica and start with the walls left in the ground. Look over the remains from the public path and use a display or volunteer guide to connect a small excavated object with the way the sanctuary was used.",
    rootedness:
      "The sanctuary to Isis and Mater Magna was found during development in central Mainz. Its public display under the shopping passage makes the difference between the Roman and present-day floor levels unusually immediate.",
    shift: "See two uses of the same piece of ground in a single short visit.",
    humanReturn:
      "Remember an ordinary architectural detail that gave away a much older site.",
    responsibility:
      "Confirm entrance and lift access if stairs are an issue. Ask the staff about photography and stay on the marked route.",
    evidence:
      "The municipality documents public hours and exact location. The local association explains the excavation, remains and current visitor operation. The photograph depicts the actual archaeological display.",
    duration: "Allow 40 to 65 minutes.",
    participation:
      "Independent archaeological display visit. Staff or volunteer interpretation depends on availability.",
    access:
      "Use the signed entrance beneath Römerpassage. The city usually lists Monday to Saturday with last entry at 17:45. Check current hours.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.mainz.de/vv/oe/Isis-und-Mater-Magna-Heiligtum",
      sources: [
        {
          title: "Mainz: Isis and Mater Magna sanctuary",
          url: "https://www.mainz.de/vv/oe/Isis-und-Mater-Magna-Heiligtum",
          note: "Municipal hours, visitor access and location.",
        },
        {
          title: "Initiative Römisches Mainz: the sanctuary",
          url: "https://www.roemisches-mainz.de/isis-und-mater-magna-heiligtum.html",
          note: "Local managing association information about the excavated site.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "mainz",
  },
  {
    slug: "gaia-start-with-the-fishing-gear-in-afurada",
    field: "witness",
    title: "Start with the fishing gear at Afurada’s heritage centre",
    place: "Vila Nova de Gaia, São Pedro da Afurada",
    summary:
      "Use one object in Afurada’s heritage centre to make sense of the working riverfront outside.",
    kernel:
      "Start at the Centro Interpretativo do Património da Afurada and look for the objects used to work the river. Ask what one net, tool or boat fitting would have done. Then walk the public part of the waterfront and compare the scale of the equipment with the place it was once used.",
    rootedness:
      "The centre documents Afurada’s fishing community and its work on the Douro. Its display can give ordinary riverfront details, from gear to drying and working areas, a history without making today’s workers part of an attraction.",
    shift:
      "Walk beside a working shore with a more specific idea of what people did there.",
    humanReturn:
      "Leave with one occupation that helps you read the village from the water’s edge.",
    responsibility:
      "Use the public centre and promenade. Do not enter work areas or photograph people at close range without asking.",
    evidence:
      "Gaia’s public visitor service documents the centre and its permanent Afurada exhibition. The metropolitan cultural directory corroborates the site. The photographer records boats and fishing nets beside Afurada.",
    duration:
      "Allow 60 to 80 minutes for the exhibition and a short public walk.",
    participation: "Independent visit and public waterfront walk.",
    access:
      "Check municipal opening hours before travelling to Rua António dos Santos. Make time for the change in hours at lunch and use an open public route back to the river.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://parquebiologico.pt/centro-interpretativo-do-patrimonio-da-afurada/",
      sources: [
        {
          title: "Parque Biológico de Gaia: Afurada centre",
          url: "https://parquebiologico.pt/centro-interpretativo-do-patrimonio-da-afurada/",
          note: "Municipal operating information and details on the centre.",
        },
        {
          title: "iPorto: Afurada heritage centre",
          url: "https://iporto.amp.pt/en/equipamentos/afuradas-heritage-interpretation-centre/",
          note: "Metropolitan listing, address and local heritage context.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Portugal",
    countrySlug: "portugal",
    regionSlug: "vila-nova-de-gaia",
  },
  {
    slug: "gaia-find-the-slope-from-a-cable-car",
    field: "move",
    title: "Find the shape of Gaia’s slope from the cable car",
    place: "Vila Nova de Gaia, Teleférico de Gaia",
    summary:
      "Ride from the cellar-level quayside towards Jardim do Morro. Look across the Douro, then turn back to see how much height one short ride gains.",
    kernel:
      "Use the lower station near the quay and ride up if wind and operating conditions allow. On the way, compare the city’s two banks from the same window. Walk from the upper station to an open public part of the Jardim do Morro and take one last look back at the route.",
    rootedness:
      "Gaia’s waterfront cellars sit below the high approaches to the Dom Luís I Bridge. The cable car makes the steepness visible and gives a short, practical way to climb between the two.",
    shift:
      "Get your bearings through the relation between the river, the bridges and the slope.",
    humanReturn: "Find your earlier waterfront stop from above.",
    responsibility:
      "Check wind, operating hours and crowding. Keep to open paths at the top and use the current guidance at the station.",
    evidence:
      "The cable car operator publishes seasonal hours and public ticket information. The local visitor guide documents the river and upper station. The image shows the actual Gaia cable car.",
    duration:
      "Allow 35 to 55 minutes including boarding and the public viewpoint.",
    participation:
      "Public ticketed cable car and independent visit to the nearby public viewpoint.",
    access:
      "Buy a ticket through the operator or at a public station. Check the latest service time and whether your plan calls for a single or return ride.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://gaiacablecar.com/pt/precos-horarios/",
      sources: [
        {
          title: "Teleférico de Gaia: fares and hours",
          url: "https://gaiacablecar.com/pt/precos-horarios/",
          note: "First-party service hours, fares and conditions.",
        },
        {
          title: "Vila Nova de Gaia: city visitor guide",
          url: "https://www.cm-gaia.pt/fotos/editor2/turismo/brochuras_2023/conhecer_gaia_23_uk_web.pdf",
          note: "Municipal context and map for the waterfront, Jardim do Morro and visitor transport.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Portugal",
    countrySlug: "portugal",
    regionSlug: "vila-nova-de-gaia",
  },
  {
    slug: "bandung-read-gedung-sate-through-its-model",
    field: "learn",
    title: "Read Gedung Sate through the museum’s building model",
    place: "Bandung, Museum Gedung Sate",
    summary:
      "Enter the public museum and follow one part of Gedung Sate’s construction from a display back to the building itself.",
    kernel:
      "Start in the museum galleries, where the provincial administration presents the building and its history. Choose a detail you can find both in the display and from the public approach outside. Ask whether there is an accessible guide or a short explanation in the language you use.",
    rootedness:
      "Gedung Sate was built in the early twentieth century and now serves the government of West Java. The museum makes the building’s construction and use public within a specific visitor route.",
    shift: "Connect the scale of a model with a public building still in use.",
    humanReturn:
      "Find a detail you can recognise in the façade after learning what it was for.",
    responsibility:
      "Stay in the public museum and approach. State offices are separate. Check the rules for IDs, bags, photography, language and group visits.",
    evidence:
      "Indonesia Travel describes the building and publishes practical information for the public museum. The photograph shows the actual building from its public approach.",
    duration: "Allow 60 to 75 minutes.",
    participation:
      "Ticketed public museum visit. Multimedia availability and interpretation can vary.",
    access:
      "Visit at Jalan Diponegoro 22. The government’s standard published hours are Tuesday through Sunday from 09:30 to 16:00, with holidays subject to closure. Check ticket arrangements before arriving.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.indonesia.travel/gb/en/travel-ideas/heritage/gedung-sate",
      sources: [
        {
          title: "Indonesia Travel: visiting Museum Gedung Sate",
          url: "https://www.indonesia.travel/gb/en/travel-ideas/heritage/gedung-sate",
          note: "Visitor entrance, usual opening hours and museum admission.",
        },
        {
          title: "Jabarprov: Gedung Sate visitor service",
          url: "https://www.indonesia.travel/id/id/travel-ideas/heritage/gedung-sate",
          note: "Provincial visitor listing and location.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Indonesia",
    countrySlug: "indonesia",
    regionSlug: "bandung",
  },
  {
    slug: "bandung-try-batagor-with-the-sauce-on-the-side",
    field: "taste",
    title: "Try Bandung batagor with the peanut sauce on the side",
    place: "Bandung, Jalan Veteran",
    summary:
      "Order a small plate of batagor at a Bandung counter and compare the edge of a freshly fried piece with the bite after the peanut sauce.",
    kernel:
      "Use a public food counter such as Batagor Kingsley on Jalan Veteran. Choose a portion of the fried tofu and fish-dumpling preparation, ask for the sauce separately if possible, and taste one piece first. Ask what filling is used that day and whether a citrus side is available.",
    rootedness:
      "Batagor is associated with Bandung and turns fish paste, tofu or wrappers and frying into an everyday city snack. The peanut dressing changes the texture with every bite.",
    shift:
      "Understand the snack through the contrast made by its preparation and sauce.",
    humanReturn:
      "Remember the difference between the crunchy edge and the softer filling.",
    responsibility:
      "Ask about peanuts, fish and shared-fryer allergens before ordering. Restaurants may change their opening and recipes. Leave room for regulars in a busy queue.",
    evidence:
      "Indonesia’s tourism ministry identifies batagor with Bandung and describes its main ingredients. The same ministry lists a public counter on Jalan Veteran. The photo depicts batagor as a preparation, separate from the named restaurant.",
    duration: "Allow 30 to 55 minutes, depending on the queue.",
    participation: "Walk-up order at a public food counter.",
    access:
      "Find an open Bandung batagor counter, such as Kingsley on Jalan Veteran. Confirm current hours and payment at the counter.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl:
        "https://www.indonesia.travel/gb/en/travel-ideas/culture/oleh-oleh-khas-bandung-yang-tetap-eksis-di-masa-pandemi",
      sources: [
        {
          title: "Indonesia Travel: Bandung’s food specialties",
          url: "https://www.indonesia.travel/gb/en/travel-ideas/culture/oleh-oleh-khas-bandung-yang-tetap-eksis-di-masa-pandemi",
          note: "National tourism context for the local snack and ingredients.",
        },
        {
          title: "Indonesia Travel: Bandung’s named food counters",
          url: "https://www.indonesia.travel/uae/ar/travel-ideas/culture/oleh-oleh-khas-bandung-yang-tetap-eksis-di-masa-pandemi",
          note: "City visitor context for Sundanese food and named venues.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Indonesia",
    countrySlug: "indonesia",
    regionSlug: "bandung",
  },
  {
    slug: "kuopio-read-the-shoreline-from-puijo",
    field: "nature",
    title: "Read Kuopio’s shoreline from Puijo Tower",
    place: "Kuopio, Puijo Tower",
    summary:
      "Ride to a public view above Kuopio and follow the way Lake Kallavesi sets the shape of the city.",
    kernel:
      "Start at Puijo Tower and pick one part of the view where the city streets reach the water. Move to a second side and compare how much lake you can see there. With clear visibility and enough daylight, follow a short open forest path from the hilltop as a separate stop.",
    rootedness:
      "Puijo is a wooded hill on the city’s edge. Its tower makes Kuopio’s relationship with Kallavesi visible in one sweep. The view and the forest set the scale of the lake region without needing a boat.",
    shift:
      "Understand why this inland city has so many different relationships with the same body of water.",
    humanReturn:
      "Match a place you can see from the tower with somewhere you passed at street level.",
    responsibility:
      "Check visibility, current hours, lifts and icy paths. Use the indoor viewpoint if outdoor access is limited and leave time for the return transfer.",
    evidence:
      "Puijo Peak publishes the tower’s public access and seasonal opening times. The Finnish outdoor site corroborates the local viewpoint and trails. The photograph was taken from the tower.",
    duration:
      "Allow 45 to 70 minutes for the tower and an optional short path.",
    participation:
      "Public ticketed viewpoint. A separate public forest walk is optional.",
    access:
      "Use the main entrance at Puijontie 135 and check the exact day’s times. Plan a ride or walking route back into town before the streets or trails become dark.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.puijopeak.fi/en/puijo-tower/",
      sources: [
        {
          title: "Puijo Peak: Puijo Tower",
          url: "https://www.puijopeak.fi/en/puijo-tower/",
          note: "First-party operating hours, tower admission and viewing information.",
        },
        {
          title: "Retkikohteet: Puijo and the Puijo Tower",
          url: "https://retkikohteet.fi/en/destinations/puijo/",
          note: "Finnish outdoor guide to the site, visibility and nearby trails.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Finland",
    countrySlug: "finland",
    regionSlug: "kuopio",
  },
  {
    slug: "kuopio-cut-into-a-kalakukko-crust",
    field: "taste",
    title: "Cut into a kalakukko rye crust in Kuopio",
    place: "Kuopio, Hanna Partanen bakery",
    summary:
      "Buy a small portion of the Savonian fish pie and see how a dense rye shell turns several ingredients into one portable meal.",
    kernel:
      "Use the bakery’s public shop on Kasarmikatu and ask what size or portion is available. Cut through the rye crust and notice what happens where the inner edge meets the filling. Ask which fish was used and how the shop suggests serving it.",
    rootedness:
      "Kalakukko is a Savonian loaf traditionally baked with fish inside a rye crust. Hanna Partanen’s bakery has made it in Kuopio for generations. Its public shop is a small stop where a regional preparation makes sense as lunch.",
    shift: "See how a crust can carry and flavour its filling.",
    humanReturn:
      "Remember which fish you tried and the way the cut held together.",
    responsibility:
      "Ask about fish, pork, rye and portion sizes. Whole pies may need an order on some days. Do not rely on the market stall unless the bakery confirms it is operating.",
    evidence:
      "The bakery explains its public shop and products. Kuopio’s visitor guide identifies the bakery and contextualises the city’s best-known pie. The photo shows an individual serving of the same Savonian preparation.",
    duration: "Allow 25 to 45 minutes for the purchase and first tasting.",
    participation: "Public bakery purchase at the counter.",
    access:
      "Use the bakery’s official address and hours for Kasarmikatu. Ask when small sizes are available and whether to order ahead.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://hannapartanen.com/",
      sources: [
        {
          title: "Hanna Partanen: bakery and products",
          url: "https://hannapartanen.com/",
          note: "First-party shop details and kalakukko products.",
        },
        {
          title: "I Love Kuopio: Hanna Partanen",
          url: "https://www.ilovekuopio.fi/fi/alueet/hanna-partanen",
          note: "Destination listing and background to the Kuopio bakery.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Finland",
    countrySlug: "finland",
    regionSlug: "kuopio",
  },
  {
    slug: "norrkoping-follow-the-water-between-the-mills",
    field: "move",
    title: "Follow the Motala ström between Norrköping’s mills",
    place: "Norrköping, Industrilandskapet",
    summary:
      "Walk a working river between old industrial buildings and look for the drops in level that made the city’s mills possible.",
    kernel:
      "Start on a public path beside the Motala ström. Use the city’s Industrilandskapet map to look back from an open bridge. Pick the end of one millrace, then try to place the adjacent building in relation to the higher water. A short circuit works even if one of the bridges is closed.",
    rootedness:
      "The former textile district used the falls and channels of the Motala ström for power. Many of its buildings and crossings survive as everyday city routes, reused for public institutions and work.",
    shift:
      "Look at the flow of water and movement of people as part of the same urban story.",
    humanReturn:
      "Point to one place where the river makes the layout of the district clear.",
    responsibility:
      "Use open pedestrian routes. The museum reports the Holmbron replacement through part of winter and spring 2027. Follow current signed alternatives and keep away from river edges.",
    evidence:
      "Visit Norrköping maps the industrial landscape. Arbetets museum publishes the Holmbron closure and visitor route. The photograph documents the river district in March 2026.",
    duration: "Allow 40 to 65 minutes depending on open bridges.",
    participation:
      "Self-guided public walk, with no building admission required.",
    access:
      "Use the Industrilandskapet visitor map and check open river crossings before leaving the main route.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://visit.norrkoping.se/download/18.25b3fb9819dd7732d23292b/1778679442411/sve-Industrilandskapet_folder_2026_online.pdf",
      sources: [
        {
          title: "Visit Norrköping: Industrilandskapet map",
          url: "https://visit.norrkoping.se/download/18.25b3fb9819dd7732d23292b/1778679442411/sve-Industrilandskapet_folder_2026_online.pdf",
          note: "Municipal route map and the arrangement of the mills and river crossings.",
        },
        {
          title: "Arbetets museum: visitor routes",
          url: "https://www.arbetetsmuseum.se/praktisk-information/information-in-english/",
          note: "Current access, including the Holmbron bridge replacement.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Sweden",
    countrySlug: "sweden",
    regionSlug: "norrkoping",
  },
  {
    slug: "norrkoping-find-an-ordinary-object-in-a-museum-of-work",
    field: "witness",
    title: "Find one ordinary thing in Norrköping’s Museum of Work",
    place: "Norrköping, Arbetets museum",
    summary:
      "Use one everyday tool, image or recorded voice to read what working life felt like in an otherwise monumental industrial district.",
    kernel:
      "Enter the public Museum of Work and choose one exhibition or floor. Look for an ordinary detail whose meaning changed when you read the story beside it. From an open exit or window, go back to the scale of mills and water and see where that one person’s story fits.",
    rootedness:
      "Arbetets museum occupies the former Strykjärnet factory on Laxholmen. It collects and presents stories of work and everyday life. The institution and building give different views of the same industrial city.",
    shift:
      "See the mill district at a human scale before returning to its large buildings.",
    humanReturn:
      "Carry one remembered voice or routine into the rest of the day.",
    responsibility:
      "Check exhibition dates, access and language. Follow museum photography guidance. Plan around the Holmbron closure.",
    evidence:
      "The museum publishes its mission, rotating exhibitions and public opening. Svenskt Kulturarv independently identifies its focus and location. The photograph documents the actual museum in the industrial district.",
    duration: "Allow 60 to 85 minutes for one or two exhibitions.",
    participation:
      "Independent museum visit. Check programme dates for named exhibitions.",
    access:
      "Go to the public entrance at Laxholmen. The museum usually lists 10:00 to 17:00 daily, with posted exceptions and a temporary change to one nearby bridge.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.arbetetsmuseum.se/praktisk-information/information-in-english/",
      sources: [
        {
          title: "Arbetets museum: planning your visit",
          url: "https://www.arbetetsmuseum.se/praktisk-information/information-in-english/",
          note: "Opening, access, bridge works and the museum’s collections focus.",
        },
        {
          title: "Svenskt Kulturarv: Arbetets museum",
          url: "https://www.svensktkulturarv.se/oestergoetland/arbetets-museum/",
          note: "Cultural heritage listing, the site and rotating exhibitions.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Sweden",
    countrySlug: "sweden",
    regionSlug: "norrkoping",
  },
  {
    slug: "pinglin-see-how-a-tea-roller-works",
    field: "learn",
    title: "Read a tea roller before tasting the tea in Pinglin",
    place: "Pinglin, Pinglin Tea Museum",
    summary:
      "Choose one of the tea-making tools on display and work out what it does to a leaf before asking what that change does to the finished drink.",
    kernel:
      "Go to the exhibition hall and look for tools used to shape or process leaves. Choose a tool and look closely enough to explain how its moving parts would have touched the leaf. If a museum guide is available, ask where that action falls in the process for a local tea such as Wenshan Baozhong.",
    rootedness:
      "The municipal museum puts the technology of making tea beside the regional setting that shaped it. Its tools offer a bridge between a farm visit and a cup served in town.",
    shift:
      "Understand a single part of tea production through the shape of the tool.",
    humanReturn:
      "Take a question about rolling or drying to a producer later in the day.",
    responsibility:
      "Check the exhibition and any restrictions on photography. A guided tour is normally in Chinese. Use current information for experience slots and separate tickets.",
    evidence:
      "The municipal museum publishes opening, admission and its guidance arrangements. New Taipei’s tourism pages place the museum in Pinglin’s tea district. The image documents a museum tea-rolling tool.",
    duration: "Allow 50 to 80 minutes for one exhibition.",
    participation:
      "Independent ticketed museum visit. Optional tours and activities have separate arrangements.",
    access:
      "Use the main entrance on Shuisongqikeng. The museum closes on the first Monday of the month, or the next day after certain holidays. Check the current listing.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.tea.ntpc.gov.tw/tea_en/xmdoc/cont?xsmsid=0G274529331597499543",
      sources: [
        {
          title: "Pinglin Tea Museum: admission and hours",
          url: "https://www.tea.ntpc.gov.tw/tea_en/xmdoc/cont?xsmsid=0G274529331597499543",
          note: "Operating hours, gallery admission and public guided tour information.",
        },
        {
          title: "New Taipei City Travel: Pinglin district",
          url: "https://newtaipei.travel/en/regional/sightseeing/30",
          note: "Official information linking the museum, local producers and the tea district.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Taiwan",
    countrySlug: "taiwan",
    regionSlug: "pinglin",
  },
  {
    slug: "pinglin-watch-a-current-from-the-fern-walk",
    field: "nature",
    title: "Watch the river from Pinglin’s Fishwatching Fern Walk",
    place: "Pinglin, Beishi River",
    summary:
      "Follow the public short loop beside the Beishi River and stop where shadows, current and rock make different places for fish to hold.",
    kernel:
      "Start at the public suspension bridge. Follow the signed Beishi River loop and stop on a viewing section that leaves room for people passing. Watch how the water moves before trying to identify any fish. Continue only on sections open to pedestrians.",
    rootedness:
      "Pinglin is in a protected watershed. The municipality links the walk to fish passages, local protection and the tea gardens along the valley. You can read the working water landscape without entering the stream or a farm.",
    shift: "See a river as several habitats in the span of a short walk.",
    humanReturn: "Keep a picture of the faster and slower water side by side.",
    responsibility:
      "Stay outside the stream and do not fish or feed wildlife. Give way on shared paths. Check weather and water levels after heavy rain.",
    evidence:
      "New Taipei publishes the Beishi River loop and distinguishes it from the longer shared paths. Taiwan’s tourism open data identifies the riverside route. The photograph shows the Beishi River in Pinglin.",
    duration: "Allow 40 to 65 minutes for the short loop with time to watch.",
    participation: "Self-guided nature walk from public paths.",
    access:
      "Start at Pinglin Suspension Bridge and follow the loop signs on the Beishi side. Check on-the-day conditions and turn back at any posted closure.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://newtaipei.travel/en/attractions/detail/112335",
      sources: [
        {
          title: "New Taipei City Travel: Fishwatching Fern Walk",
          url: "https://newtaipei.travel/en/attractions/detail/112335",
          note: "Detailed public route and access rules for the two river walks.",
        },
        {
          title: "Taiwan Tourism Administration: Beishi riverside route",
          url: "https://media.taiwan.net.tw/zh-tw/portal/travel/details/attraction_382000000a_402220",
          note: "Corroborates the route, location and riverside setting.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Taiwan",
    countrySlug: "taiwan",
    regionSlug: "pinglin",
  },
  {
    slug: "des-moines-decide-where-the-capitol-dome-begins",
    field: "learn",
    title: "See where Iowa’s Capitol dome begins from inside",
    place: "Des Moines, Iowa State Capitol",
    summary:
      "Take the public Capitol tour and follow the line of the interior galleries upwards to work out where the dome begins.",
    kernel:
      "Use the public entrance and security screening. Once inside, look up from the base of the rotunda before following the open tour route. Notice which parts of the building look ceremonial and which are still places people use for state work. Ask the tour staff which rooms are open today.",
    rootedness:
      "The Iowa Capitol places working legislative rooms around a nineteenth-century public interior. The rotunda gives those functions a centre that is legible even on a short tour.",
    shift: "Read the building as a working civic space with a dramatic centre.",
    humanReturn:
      "Compare the view from the ground with how the dome looked from downtown.",
    responsibility:
      "Allow time for security and follow restrictions on bags, photography and room access. Legislative business can change the route. An optional climb is separate from the ground-level visit.",
    evidence:
      "The Iowa Legislature publishes ordinary public tours and group procedures. Its preservation publication describes the building and rotunda. The image shows the actual public interior.",
    duration: "Allow 45 to 75 minutes including security.",
    participation:
      "Public Capitol tour, with the specific route subject to government business.",
    access:
      "Use the official small-group tour guidance and the published visitor entrance on your day. Confirm the last tour and any holiday change.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.legis.iowa.gov/resources/tourCapitol",
      sources: [
        {
          title: "Iowa Legislature: Capitol tours and resources",
          url: "https://www.legis.iowa.gov/resources/tourCapitol",
          note: "First-party public tour process and security guidance.",
        },
        {
          title: "Iowa Legislature: preserving Iowa’s Capitol",
          url: "https://www.legis.iowa.gov/docs/publications/SD/1521956.pdf",
          note: "Legislative publication on the building and its preservation.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "des-moines",
  },
  {
    slug: "des-moines-follow-food-science-into-an-old-library",
    field: "witness",
    title: "Follow a food-science story inside the old Des Moines library",
    place: "Des Moines, World Food Prize Hall of Laureates",
    summary:
      "Start with one exhibit about a plant, worker or award recipient in the former library and follow the practical food problem it describes.",
    kernel:
      "Choose a Tuesday public opening and ask which gallery is available. Look for an unfamiliar example of work on crops, nutrition or hunger. Read it long enough to understand the specific problem and the limits of the solution. Then look back at the building and pick one detail that still feels like a public library.",
    rootedness:
      "The World Food Prize uses the former central library to tell stories connected to agricultural science and food security. Its Iowa setting gives one local angle to efforts carried out in different places and communities.",
    shift: "Read a familiar subject through a person and a specific problem.",
    humanReturn:
      "Leave with one agricultural idea you want to understand better.",
    responsibility:
      "Confirm public access before travelling. Tours and special events have different dates. Ask about photography and which displays are presently open.",
    evidence:
      "The building’s operator publishes Tuesday public visiting and the tour format. Its materials document the former library. Iowa’s Legislature corroborates the restoration and public purpose. The photograph shows the actual building.",
    duration: "Allow 50 to 75 minutes.",
    participation:
      "Free public access on the announced day. A guided tour may require an arrangement.",
    access:
      "Start at the Hall of Laureates on Locust Street. The operator currently lists a Tuesday self-guided window and separate guided options. Confirm the arrangements for the exact date.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.halloflaureates.org/en/tour/public_tours/",
      sources: [
        {
          title: "World Food Prize Hall of Laureates: public visits",
          url: "https://www.halloflaureates.org/en/tour/public_tours/",
          note: "Current opening pattern and public-tour arrangements.",
        },
        {
          title: "Hall of Laureates: the building and public programme",
          url: "https://www.halloflaureates.org/",
          note: "Documents the former library, the restoration and public information.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "des-moines",
  },
  {
    slug: "vila-franca-read-the-islet-from-the-hillside-steps",
    field: "nature",
    title: "Read the islet from the hillside steps above Vila Franca",
    place: "São Miguel, Nossa Senhora da Paz",
    summary:
      "Go up to a public hillside viewpoint and set the offshore volcanic ring in relation to the streets and fields of Vila Franca do Campo.",
    kernel:
      "Start at the public viewpoint by the approach to Nossa Senhora da Paz. If the stairway is open and dry, use a few landings to compare how much of the bay you can see before and after the climb. Follow the shape of the offshore islet and the line where the town’s fields give way to the sea.",
    rootedness:
      "The chapel and its stairway are set on the hill above Vila Franca do Campo. The municipal viewpoint puts the town and the protected volcanic islet into the same view. The stairway was built with landings associated with the rosary.",
    shift: "See the bay and the town as separate shapes that share a shore.",
    humanReturn:
      "Pick a point on the waterfront you can find again from below.",
    responsibility:
      "Use the public approach and open landings only. Skip wet or exposed stairs in poor weather. The chapel interior has separate access and etiquette.",
    evidence:
      "The municipality documents the chapel, its stairs and the viewpoint. The Azores Nature Parks describe the protected islet. The photograph shows the approach to the actual chapel from the lower stair.",
    duration:
      "Allow 35 to 55 minutes at the viewpoint, plus the trip up and down.",
    participation:
      "Public outdoor viewpoint. Chapel interior access is separate.",
    access:
      "Use the public road to the Nossa Senhora da Paz viewpoint. Check for access works, low cloud or high winds. Allow a separate ride back to the waterfront.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://cmvfc.pt/conhecer/zonas-de-lazer-e-miradouros/",
      sources: [
        {
          title: "Vila Franca do Campo: viewpoints",
          url: "https://cmvfc.pt/conhecer/zonas-de-lazer-e-miradouros/",
          note: "Municipal description and location of the public hillside viewpoint.",
        },
        {
          title: "Vila Franca do Campo: monuments",
          url: "https://cmvfc.pt/conhecer/monumentos/",
          note: "History and context of the chapel and staircase.",
        },
        {
          title: "Azores Nature Parks: Ilhéu de Vila Franca do Campo",
          url: "https://parquesnaturais.azores.gov.pt/en/parques/9/areasprotegidas/110",
          note: "Official destination context for the islet and separate maritime access.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Portugal",
    countrySlug: "portugal",
    regionSlug: "vila-franca-do-campo",
  },
  {
    slug: "vila-franca-follow-the-shelter-from-corpo-santo",
    field: "move",
    title: "Follow the sheltered side of Vila Franca’s harbour",
    place: "Vila Franca do Campo, Corpo Santo and Marina da Vila",
    summary:
      "Walk the public shore between the town beach and marina and compare their protection from the Atlantic with the open horizon beyond.",
    kernel:
      "Start near the street access to Corpo Santo beach and look out to sea from the paved public approach. Follow public streets towards the marina. Find an open viewpoint and compare the old relationship between the town, small boats and shore with the line of the present breakwater.",
    rootedness:
      "Vila Franca do Campo’s south coast has spaces for both a town beach and a working port. Corpo Santo sits near the old settlement. A short public walk shows how those nearby uses of the same coastline take different forms.",
    shift:
      "Notice where a working harbour is kept separate from places to pause at the sea.",
    humanReturn:
      "Remember from close up a curve of shore you saw earlier from the hill.",
    responsibility:
      "Keep to the public promenade and streets. Pontoon access, harbour operations and boat trips are separate. Avoid exposed rocks, wet steps and closed quays.",
    evidence:
      "Vila Franca do Campo publishes access information for Corpo Santo and describes the town marina. The photograph shows the actual port and offshore islet.",
    duration:
      "Allow 35 to 65 minutes depending on which public waterfront sections are open.",
    participation:
      "Self-guided public waterfront walk, with no boat or swimming required.",
    access:
      "Use public streets between the Corpo Santo approach and Marina da Vila. Check sea conditions and choose the inland street if waves reach the promenade.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://cmvfc.pt/conhecer/zonas-balneares/",
      sources: [
        {
          title: "Vila Franca do Campo: Praia do Corpo Santo",
          url: "https://cmvfc.pt/conhecer/zonas-balneares/",
          note: "National listing of the town beach and its position.",
        },
        {
          title: "Vila Franca do Campo: Marina da Vila",
          url: "https://cmvfc.pt/viver/equipamentos/marina-da-vila/",
          note: "Municipal marina information and the coastal setting.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Portugal",
    countrySlug: "portugal",
    regionSlug: "vila-franca-do-campo",
  },
  {
    slug: "torshavn-follow-the-harbour-edge-through-tinganes",
    field: "move",
    title: "Follow the old harbour lanes through Tinganes and Reyn",
    place: "Tórshavn, Tinganes and á Reyni",
    summary:
      "Walk the small public lanes where timber houses, stone bases and grass roofs meet Tórshavn’s two harbours.",
    kernel:
      "Start on the public harbour route and take one open lane into á Reyni. Look at where the street turns to give shelter, then use an open view of the harbour to get your bearings. Walk back along a different public lane if conditions are dry and you can do so without crossing private steps.",
    rootedness:
      "The old town contains lived-in houses and working public buildings. Its short lanes connect the peninsular setting of Tinganes with the meetings, boats and trades of the harbour.",
    shift:
      "Understand the city’s street scale before looking at it from a wider distance.",
    humanReturn:
      "Remember one turn where the lane shut out the wind or opened up a harbour view.",
    responsibility:
      "Keep to public lanes and respect residential doors and windows. Wet steps can be slippery, and strong winds can make the exposed tip uncomfortable.",
    evidence:
      "Visit Faroe Islands maps a public city walk and identifies á Reyni as the old town. The photograph records an actual residential lane.",
    duration: "Allow 35 to 65 minutes at a quiet pace.",
    participation:
      "Independent public walk on the streets. Buildings and offices are separate.",
    access:
      "Follow the current public walking map from the harbour, turning back at closed paths and keeping space for residents.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://visitfaroeislands.fo/en/whatson/places/place/old-town-in-torshavn-a-reyni?lang=en",
      sources: [
        {
          title: "Visit Faroe Islands: Old Town in Tórshavn",
          url: "https://visitfaroeislands.fo/en/whatson/places/place/old-town-in-torshavn-a-reyni?lang=en",
          note: "Official harbour and historic neighbourhood context.",
        },
        {
          title: "Visit Faroe Islands: Tórshavn city walk",
          url: "https://visitfaroeislands.com/en/whatson/hiking/hike/torshavn-city-walk?lang=en",
          note: "Public walking guide and city orientation.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Faroe Islands",
    countrySlug: "faroe-islands",
    regionSlug: "torshavn",
  },
  {
    slug: "torshavn-follow-a-mark-in-the-national-museum",
    field: "witness",
    title: "Follow a carved mark in the Faroe Islands National Museum",
    place: "Tórshavn and Hoyvík, Tjóðsavnið",
    summary:
      "Choose one small carved object in the permanent collection and use its shape and date to get closer to the islands’ history.",
    kernel:
      "Begin at the Brekkutún exhibition. Ask which early archaeological objects are currently visible. Compare an early incised object with the later carving on the Kirkjubøur benches if both are on display. Read the label for the connection to the place where each was made or found.",
    rootedness:
      "Tjóðsavnið brings archaeology, everyday objects and the islands’ natural history together. The carved benches preserved from Kirkjubøur make it possible to connect this room with a real place and a later chapter of island life.",
    shift:
      "Read the past through a physical object you can compare with others in the room.",
    humanReturn:
      "Leave with one name of a Faroese site and one detail you can picture again.",
    responsibility:
      "Check rules for photographing objects. The permanent museum, open-air site and former whaling station have different addresses and seasonal hours. Use the Brekkutún exhibition for this route.",
    evidence:
      "Tjóðsavnið publishes its permanent collection and seasonal opening. Visit Tórshavn corroborates the collection’s connection to Kirkjubøur. The photo documents the museum’s Kirkjubøur runestone.",
    duration: "Allow 60 to 85 minutes for the permanent collection.",
    participation:
      "Independent ticketed museum visit. A guided tour is separate.",
    access:
      "Use Brekkutún 6. The published winter schedule is Thursday through Sunday, 13:00 to 17:00. Check current hours and the separate holiday calendar.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.tjodsavnid.fo/en/plan-your-visit",
      sources: [
        {
          title: "Tjóðsavnið: plan your visit",
          url: "https://www.tjodsavnid.fo/en/plan-your-visit",
          note: "Seasonal hours, admission and exact permanent-exhibition address.",
        },
        {
          title: "Tjóðsavnið: permanent collection",
          url: "https://www.tjodsavnid.fo/en/english",
          note: "Official list of archaeology and the carved Kirkjubøur benches.",
        },
        {
          title: "Visit Tórshavn: museums",
          url: "https://www.visittorshavn.fo/museums/",
          note: "Local context for the National Museum’s carved collection.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Faroe Islands",
    countrySlug: "faroe-islands",
    regionSlug: "torshavn",
  },
  {
    slug: "torshavn-find-a-faroese-record-in-tutl",
    field: "gather",
    title: "Ask for one Faroese record at the TUTL music shop",
    place: "Tórshavn, TUTL",
    summary:
      "Ask the shop for one Faroese recording in a genre you know and one that takes you somewhere you would not have looked.",
    kernel:
      "Use the public music shop on Niels Finsens gøta. Look at the label’s own releases and ask which musician from the islands the staff would start with. Choose a record or listen later through an official release. If a live appearance is on the shop’s programme, give it its own time and check the details.",
    rootedness:
      "TUTL is a Faroe Islands record label and distributor whose catalogue links different generations and genres of local music. A shop visit can make a first choice more personal than a general playlist.",
    shift:
      "Hear the islands through a musician and a release somebody can name.",
    humanReturn: "Leave with one artist to follow beyond the day.",
    responsibility:
      "Give staff room to serve other visitors. Ask before recording or photographing a performance. A store visit does not imply a show, a listening station or access to artists.",
    evidence:
      "Visit Faroe Islands lists the public TUTL store and describes its work. The label and its Économusée material describe the local record shop. The photograph documents Niels Finsens gøta, the pedestrian street where the shop is based.",
    duration: "Allow 25 to 45 minutes for a shop visit.",
    participation:
      "Independent record-shop visit. Any public performance is a separate programme.",
    access:
      "Find TUTL at 9 Niels Finsens gøta. Check the shop’s current hours before relying on a late-afternoon stop.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://visitfaroeislands.com/en/whatson/places/place/tutl-faroese-label-and-music-store0",
      sources: [
        {
          title: "Visit Faroe Islands: TUTL Faroese label and music store",
          url: "https://visitfaroeislands.com/en/whatson/places/place/tutl-faroese-label-and-music-store0",
          note: "Public shop listing, address and the distinction between ordinary visits and dated performances.",
        },
        {
          title: "TUTL Records: shop hours and contact",
          url: "https://www.tutlrecords.com/contact/",
          note: "The label’s current shop hours and exact address.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Faroe Islands",
    countrySlug: "faroe-islands",
    regionSlug: "torshavn",
  },
];

export const guideBatch80: PublicExperience[] = records.map(
  ({ guideReview, ...guide }) => ({
    ...guide,
    id: guide.slug,
    status: "public_guide",
    demo: false,
    ...guideImage(guide.slug),
    guideReview: {
      ...guideReview,
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-04",
    },
  }),
);
