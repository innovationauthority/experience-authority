import type { PublicExperience } from "./catalog";
import { guideImage } from "./media";
const records: Omit<
  PublicExperience,
  "id" | "status" | "demo" | "image" | "imageAlt"
>[] = [
  {
    slug: "jaipur-watch-a-jaipur-printer-register-the-next-block",
    field: "make",
    title: "Watch a Jaipur printer register the next block",
    place: "Jaipur, Anokhi Museum of Hand Printing",
    summary:
      "A repeat pattern starts with a decision about where to land the next block.",
    kernel:
      "Watch the carver remove the wood that will never touch cloth. At the printing table, follow one edge as the block lifts and comes down again.",
    rootedness:
      "In Amber the museum brings the tools and the printed textiles into the same haveli.",
    shift: "A gap of a few millimetres can travel the full length of a cloth.",
    humanReturn: "Which marks let the printer find the join?",
    responsibility:
      "Observe first. Handling tools or printing requires an invitation.",
    evidence:
      "Anokhi Museum of Hand Printing · Museum hours and weekly closures. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 60 minutes for this visit.",
    participation: "Watch a maker at work.",
    access:
      "Check demonstration hours separately from museum admission. Avoid the Friday lunch break and Monday closure.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.anokhimuseum.com/demonstration/",
      sources: [
        {
          title: "Anokhi Museum of Hand Printing · Jaipur",
          url: "https://www.anokhimuseum.com/demonstration/",
          note: "Check demonstration hours separately from museum admission. Avoid the Friday lunch break and Monday closure.",
        },
        {
          title: "anokhimuseum.com · Anokhi Museum of Hand Printing",
          url: "https://www.anokhimuseum.com/opening-times/",
          note: "Museum hours and weekly closures.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "India",
    countrySlug: "india",
    regionSlug: "jaipur",
  },
  {
    slug: "basel-cross-the-rhine-by-current-alone",
    field: "move",
    title: "Cross the Rhine by current alone in Basel",
    place: "Basel, Münsterfähre Leu",
    summary: "The boat moves sideways. The river does most of the work.",
    kernel:
      "Stand above the landing below the cathedral and watch a complete crossing. Once aboard, look up at the cable and back at the angle of the hull.",
    rootedness:
      "Basel’s reaction ferries turn the force of the Rhine into a short connection between its banks.",
    shift:
      "The boat changes direction without turning the river into a headwind.",
    humanReturn: "Look at the wake on the return run.",
    responsibility:
      "Water levels and weather can stop service. Check the steps on both banks.",
    evidence:
      "Münsterfähre Leu · The cable and current behind Basel’s ferries. The second reference is from basel.com. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 20 minutes for this visit.",
    participation: "Passenger journey.",
    access:
      "Check the Leu timetable and fare before descending to the Münster landing.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.leu-faehri.ch/",
      sources: [
        {
          title: "Münsterfähre Leu · Basel",
          url: "https://www.leu-faehri.ch/",
          note: "Check the Leu timetable and fare before descending to the Münster landing.",
        },
        {
          title: "basel.com · Münsterfähre Leu",
          url: "https://www.basel.com/en/visit-basel/experience-basel/ferries",
          note: "The cable and current behind Basel’s ferries.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Switzerland",
    countrySlug: "switzerland",
    regionSlug: "basel",
  },
  {
    slug: "bogota-finish-a-spoonful-of-bogota-ajiaco-with-capers-and-cream",
    field: "taste",
    title: "Finish a spoonful of Bogotá ajiaco with capers and cream",
    place: "Bogotá, La Puerta Falsa",
    summary: "The last spoonful can taste quite different from the first.",
    kernel:
      "Try the broth before touching the sides. Add a little cream to one spoon and a caper to the next, then taste the potato again.",
    rootedness:
      "In Bogotá’s ajiaco, potatoes that break down give the soup body alongside pieces that hold their shape.",
    shift: "A small bowl of sides gives each diner a different finish.",
    humanReturn: "Which addition brings the herbs forward?",
    responsibility:
      "Check chicken stock, dairy and accompaniments directly. Availability varies.",
    evidence:
      "La Puerta Falsa · A diner’s account of the soup and its accompaniments. The second reference is from willflyforfood.net. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 45 minutes for this visit.",
    participation: "Order from the menu.",
    access:
      "Look for La Puerta Falsa in La Candelaria and ask whether ajiaco is being served before joining the queue.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl:
        "https://visitbogota.co/es/que-hacer-en-bogota/gastronomia/restaurantes/la-puerta-falsa",
      sources: [
        {
          title: "La Puerta Falsa · Bogotá",
          url: "https://visitbogota.co/es/que-hacer-en-bogota/gastronomia/restaurantes/la-puerta-falsa",
          note: "Look for La Puerta Falsa in La Candelaria and ask whether ajiaco is being served before joining the queue.",
        },
        {
          title: "willflyforfood.net · La Puerta Falsa",
          url: "https://www.willflyforfood.net/bogota-restaurants/",
          note: "A diner’s account of the soup and its accompaniments.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Colombia",
    countrySlug: "colombia",
    regionSlug: "bogota",
  },
  {
    slug: "taichung-read-a-tidal-flat-from-the-gaomei-boardwalk",
    field: "nature",
    title: "Read a tidal flat from the Gaomei boardwalk",
    place: "Taichung, Gaomei Wetlands",
    summary: "The most useful measure of distance here is the waterline.",
    kernel:
      "Choose a post beside the boardwalk and note the wet mark. On the way back, look for the same post and compare the exposed mud around it.",
    rootedness:
      "At the mouth of the Dajia River, the tide changes how much of Gaomei is visible from shore.",
    shift: "The tide redraws the walk while you are on it.",
    humanReturn: "Watch for movement in the mud before looking out to sea.",
    responsibility:
      "Closures override tide predictions. Stay on open public paths and leave the flats undisturbed.",
    evidence:
      "Gaomei Wetlands · Wetland geography and public access. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 60 minutes for this visit.",
    participation: "Independent nature walk.",
    access:
      "Check the boardwalk opening window against local tides on the day. Start from the shore entrance.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://travel.taichung.gov.tw/en/attractions/intro/1653",
      sources: [
        {
          title: "Gaomei Wetlands · Taichung",
          url: "https://travel.taichung.gov.tw/en/attractions/intro/1653",
          note: "Check the boardwalk opening window against local tides on the day. Start from the shore entrance.",
        },
        {
          title: "travel.taichung.gov.tw · Gaomei Wetlands",
          url: "https://travel.taichung.gov.tw/en/Attractions/Intro/886",
          note: "Wetland geography and public access.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Taiwan",
    countrySlug: "taiwan",
    regionSlug: "taichung",
  },
  {
    slug: "seattle-hear-a-jazz-set-from-a-table-in-belltown",
    field: "gather",
    title: "Hear a jazz set from a table in Belltown",
    place: "Seattle, Dimitriou’s Jazz Alley",
    summary: "A table close to a jazz stage changes what you can follow.",
    kernel:
      "Pick one player keeping time. When the solo moves elsewhere, keep listening to the first musician for a few bars.",
    rootedness:
      "Jazz Alley brings touring ensembles into a seated supper club in Seattle’s Belltown.",
    shift: "A solo is also a conversation with the musicians behind it.",
    humanReturn: "Watch who signals the ending.",
    responsibility:
      "The archive photograph shows an earlier performance. Follow the evening’s recording policy.",
    evidence:
      "Dimitriou’s Jazz Alley · Club information and performance arrangements. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Use the running time of the session you book or attend.",
    participation: "Attend a performance.",
    access:
      "Choose a set on the club calendar and confirm seating, doors, age rules and dinner arrangements before booking.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.jazzalley.com/www-home/calendar.jsp?np=true",
      sources: [
        {
          title: "Dimitriou’s Jazz Alley · Seattle",
          url: "https://www.jazzalley.com/www-home/calendar.jsp?np=true",
          note: "Choose a set on the club calendar and confirm seating, doors, age rules and dinner arrangements before booking.",
        },
        {
          title: "jazzalley.com · Dimitriou’s Jazz Alley",
          url: "https://www.jazzalley.com/www-home/",
          note: "Club information and performance arrangements.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "seattle",
  },
  {
    slug: "glasgow-stand-beneath-the-tree-ferns-in-glasgows-kibble-palace",
    field: "restore",
    title: "Stand beneath the tree ferns in Glasgow’s Kibble Palace",
    place: "Glasgow, Kibble Palace",
    summary: "Look up twice, first at a frond and then at the roof.",
    kernel:
      "Walk around the curve of the glasshouse. Find a fern crown that lines up with a rib in the dome and move until the two shapes separate.",
    rootedness:
      "Kibble Palace once stood by Loch Long. Its iron and glass now shelter a collection of tree ferns in Glasgow’s West End.",
    shift: "The fern and the glasshouse both spread out to catch light.",
    humanReturn: "Notice how little sky a single fern can leave visible.",
    responsibility: "Stay on the paths and leave unfurling fronds untouched.",
    evidence:
      "Kibble Palace · Garden visitor questions and facilities. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 30 minutes for this visit.",
    participation: "Independent visit.",
    access:
      "Check Kibble Palace hours at Glasgow Botanic Gardens. The grounds and glasshouses keep different hours.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://glasgowbotanicgardens.com/the-gardens/visit/",
      sources: [
        {
          title: "Kibble Palace · Glasgow",
          url: "https://glasgowbotanicgardens.com/the-gardens/visit/",
          note: "Check Kibble Palace hours at Glasgow Botanic Gardens. The grounds and glasshouses keep different hours.",
        },
        {
          title: "glasgowbotanicgardens.com · Kibble Palace",
          url: "https://glasgowbotanicgardens.com/contact/faq/",
          note: "Garden visitor questions and facilities.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "glasgow",
  },
  {
    slug: "melbourne-collect-moving-images-with-acmis-lens",
    field: "learn",
    title: "Collect moving images with ACMI’s Lens",
    place: "Melbourne, ACMI",
    summary: "A small cardboard disc lets you edit a museum visit as you go.",
    kernel:
      "Pick up a Lens and collect two objects from different eras at marked points. Open the saved collection afterwards and follow one suggested connection.",
    rootedness:
      "Melbourne’s ACMI puts games, television and cinema in one history of the moving image.",
    shift: "A small collection of choices becomes a record of your route.",
    humanReturn: "Which two objects would you place beside each other?",
    responsibility:
      "Some displays change. Keep the access code private if you want to keep your collection to yourself.",
    evidence:
      "ACMI · How the Lens works after a visit. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 90 minutes for this visit.",
    participation: "Interactive museum visit.",
    access:
      "Check access to The Story of the Moving Image and ask about collecting with the Lens at entry.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.acmi.net.au/whats-on/story-of-the-moving-image-exhibition/",
      sources: [
        {
          title: "ACMI · Melbourne",
          url: "https://www.acmi.net.au/whats-on/story-of-the-moving-image-exhibition/",
          note: "Check access to The Story of the Moving Image and ask about collecting with the Lens at entry.",
        },
        {
          title: "acmi.net.au · ACMI",
          url: "https://www.acmi.net.au/lens/",
          note: "How the Lens works after a visit.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Australia",
    countrySlug: "australia",
    regionSlug: "melbourne",
  },
  {
    slug: "turin-watch-cinema-from-a-recliner-under-the-mole",
    field: "witness",
    title: "Watch cinema from a recliner under the Mole",
    place: "Turin, Museo Nazionale del Cinema",
    summary:
      "The best way to take in the height of the Mole may be to sit down.",
    kernel:
      "Find an available recliner in the central hall. Watch a film fragment, then let your eyes travel past the screen into the structure above.",
    rootedness:
      "Turin’s cinema museum occupies the tall space inside the Mole Antonelliana. The audience is part of the view from the galleries.",
    shift:
      "The architecture gives the spectators their own place in the picture.",
    humanReturn: "Look back at the audience from a higher level.",
    responsibility:
      "Seats are shared and cannot be assumed available. Check for temporary installations.",
    evidence:
      "Museo Nazionale del Cinema · The Mole and its architectural history. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 90 minutes for this visit.",
    participation: "Independent gallery visit.",
    access:
      "Book museum admission and check central hall access. The panoramic lift has separate ticket options.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.museocinema.it/it/pianifica-una-visita",
      sources: [
        {
          title: "Museo Nazionale del Cinema · Turin",
          url: "https://www.museocinema.it/it/pianifica-una-visita",
          note: "Book museum admission and check central hall access. The panoramic lift has separate ticket options.",
        },
        {
          title: "museocinema.it · Museo Nazionale del Cinema",
          url: "https://www.museocinema.it/it/mole-antonelliana",
          note: "The Mole and its architectural history.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "turin",
  },
  {
    slug: "prague-see-prague-from-the-window-of-vintage-tram-42",
    field: "move",
    title: "See Prague from the window of vintage tram 42",
    place: "Prague, Historic Tram 42",
    summary: "A bend in the track is a good reason to take a window seat.",
    kernel:
      "Board line 42 at a listed stop. Watch the front of the tram turn first and the street slide across the opposite windows.",
    rootedness:
      "Prague runs historic cars on a special sightseeing circuit through the working tram network.",
    shift: "A street on rails has a different rhythm at every turn.",
    humanReturn: "Try the same bend from street level after getting off.",
    responsibility:
      "Vehicles and steps vary. Check boarding access and diversions before departure.",
    evidence:
      "Historic Tram 42 · Transport operator’s historic service details. The second reference is from dpp.cz. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 60 minutes for this visit.",
    participation: "Passenger journey.",
    access:
      "Check the current route and buy the special historic tram ticket. Ordinary city fares do not cover every service.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://prague.eu/en/produkt/tram-ticket/",
      sources: [
        {
          title: "Historic Tram 42 · Prague",
          url: "https://prague.eu/en/produkt/tram-ticket/",
          note: "Check the current route and buy the special historic tram ticket. Ordinary city fares do not cover every service.",
        },
        {
          title: "dpp.cz · Historic Tram 42",
          url: "https://www.dpp.cz/zabava-a-zazitky/historie-dpp/historicka-linka-c-42",
          note: "Transport operator’s historic service details.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Czechia",
    countrySlug: "czechia",
    regionSlug: "prague",
  },
  {
    slug: "ghent-find-the-reflection-in-a-painted-jewel",
    field: "witness",
    title: "Find the reflection in a painted jewel in Ghent",
    place: "Ghent, Saint Bavo’s Cathedral",
    summary: "A fleck of white paint can give a jewel its own light.",
    kernel:
      "Choose a gem on a visible panel of the Ghent Altarpiece. Follow the direction of its highlight and compare it with a fold of cloth nearby.",
    rootedness:
      "The Van Eycks made this work for a chapel in the building that became Saint Bavo’s Cathedral.",
    shift: "A tiny white mark can be enough to suggest a precious stone.",
    humanReturn: "How far back can you still see the glint?",
    responsibility:
      "Read the restoration notices to distinguish originals and reproductions. The image illustrates the composition.",
    evidence:
      "Saint Bavo’s Cathedral · The altarpiece and its restoration. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 60 minutes for this visit.",
    participation: "Independent gallery visit.",
    access:
      "Book the altarpiece visitor route and check its last entry separately from cathedral hours.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.sintbaafskathedraal.be/en/practical/opening-hours/",
      sources: [
        {
          title: "Saint Bavo’s Cathedral · Ghent",
          url: "https://www.sintbaafskathedraal.be/en/practical/opening-hours/",
          note: "Book the altarpiece visitor route and check its last entry separately from cathedral hours.",
        },
        {
          title: "sintbaafskathedraal.be · Saint Bavo’s Cathedral",
          url: "https://www.sintbaafskathedraal.be/en/history/the-ghent-altarpiece/",
          note: "The altarpiece and its restoration.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Belgium",
    countrySlug: "belgium",
    regionSlug: "ghent",
  },
  {
    slug: "naples-find-seven-acts-of-mercy-on-one-naples-street",
    field: "witness",
    title: "Find seven acts of mercy on one Naples street",
    place: "Naples, Pio Monte della Misericordia",
    summary: "One crowded street holds seven acts of mercy.",
    kernel:
      "Start with the lantern and trace the light down to the faces. Follow each outstretched hand until you find the person it helps.",
    rootedness:
      "Caravaggio brought several stories into one Neapolitan street for a charitable institution that still houses the painting.",
    shift: "The separate stories meet in the space of a single gesture.",
    humanReturn: "Which gesture did you miss on the first pass?",
    responsibility:
      "Allow services priority and follow restrictions around the altar.",
    evidence:
      "Pio Monte della Misericordia · Caravaggio’s work for the institution. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 45 minutes for this visit.",
    participation: "Independent gallery visit.",
    access:
      "Check the chapel and gallery timetable at Pio Monte della Misericordia on Via dei Tribunali.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://piomontedellamisericordia.it/",
      sources: [
        {
          title: "Pio Monte della Misericordia · Naples",
          url: "https://piomontedellamisericordia.it/",
          note: "Check the chapel and gallery timetable at Pio Monte della Misericordia on Via dei Tribunali.",
        },
        {
          title: "piomontedellamisericordia.it · Pio Monte della Misericordia",
          url: "https://piomontedellamisericordia.it/caravaggio-2/",
          note: "Caravaggio’s work for the institution.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "naples",
  },
  {
    slug: "kyoto-listen-for-the-koto-before-the-stage-changes-in-gion",
    field: "gather",
    title: "Listen for the koto before the stage changes in Gion",
    place: "Kyoto, Gion Corner",
    summary:
      "The sound changes before you have time to settle into one performance.",
    kernel:
      "Follow the attack and decay of a plucked note in the koto segment. Notice how the next performer uses silence before moving.",
    rootedness:
      "Gion Corner places short introductions to several performing traditions on one Kyoto stage.",
    shift:
      "A short introduction can change what you listen for in a longer work.",
    humanReturn: "Choose one form you would return to hear at full length.",
    responsibility:
      "The seasonal programme can change. The photograph shows a 2014 bunraku demonstration.",
    evidence:
      "Gion Corner · Kyoto’s account of the performing arts programme. The second reference is from kyoto.travel. Availability for a specific visit has not been confirmed.",
    duration: "Use the running time of the session you book or attend.",
    participation: "Attend a performance.",
    access:
      "Read the programme for your date and book the appropriate Gion Corner performance.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.kyoto-gioncorner.com/global/en.html",
      sources: [
        {
          title: "Gion Corner · Kyoto",
          url: "https://www.kyoto-gioncorner.com/global/en.html",
          note: "Read the programme for your date and book the appropriate Gion Corner performance.",
        },
        {
          title: "kyoto.travel · Gion Corner",
          url: "https://kyoto.travel/en/destinations/gion-corner/",
          note: "Kyoto’s account of the performing arts programme.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "kyoto",
  },
  {
    slug: "milan-follow-a-bottle-from-a-milan-factory-to-a-poster",
    field: "learn",
    title: "Follow a bottle from a Milan factory to a poster",
    place: "Milan, Galleria Campari",
    summary:
      "How much of a bottle can you remove before it stops being recognisable?",
    kernel:
      "Look for the same silhouette on a poster and a piece of packaging. Compare what the designer keeps when the glass becomes flat colour.",
    rootedness:
      "The gallery occupies Campari’s former industrial site in Sesto San Giovanni, north of central Milan.",
    shift:
      "A silhouette can carry a brand across several generations of print.",
    humanReturn: "Try identifying a design with the wordmark covered.",
    responsibility:
      "This is a design archive visit. Production access and tastings are outside its scope.",
    evidence:
      "Galleria Campari · Industrial heritage and gallery context in Sesto. The second reference is from italia.it. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 60 minutes for this visit.",
    participation: "Exhibition visit.",
    access:
      "Check the gallery calendar and reserve the advertised visit in a suitable language before travelling to Sesto.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.campari.com/galleria-campari/",
      sources: [
        {
          title: "Galleria Campari · Milan",
          url: "https://www.campari.com/galleria-campari/",
          note: "Check the gallery calendar and reserve the advertised visit in a suitable language before travelling to Sesto.",
        },
        {
          title: "italia.it · Galleria Campari",
          url: "https://www.italia.it/en/lombardy/milan/galleria-campari",
          note: "Industrial heritage and gallery context in Sesto.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "milan",
  },
  {
    slug: "munich-watch-aircraft-restoration-through-a-hangar-window",
    field: "learn",
    title: "Watch aircraft restoration through a hangar window",
    place: "Munich, Flugwerft Schleißheim",
    summary: "A wing in pieces tells you something a finished aircraft hides.",
    kernel:
      "Look through the workshop windows for an exposed frame. Find a complete aircraft nearby and trace the same section under its skin.",
    rootedness:
      "The Schleißheim branch of the Deutsches Museum puts conservation alongside the aviation collection at a historic airfield.",
    shift: "Knowing where to look makes a finished wing almost transparent.",
    humanReturn: "Where would the inspection panel need to be?",
    responsibility:
      "The workshop is viewed through glass. Staff activity and aircraft under repair vary.",
    evidence:
      "Flugwerft Schleißheim · Visibility into the restoration workshop. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 90 minutes for this visit.",
    participation: "Exhibition visit.",
    access:
      "Check Flugwerft Schleißheim opening times and travel to the airfield site outside Munich.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.deutsches-museum.de/flugwerft-schleissheim/besuch",
      sources: [
        {
          title: "Flugwerft Schleißheim · Munich",
          url: "https://www.deutsches-museum.de/flugwerft-schleissheim/besuch",
          note: "Check Flugwerft Schleißheim opening times and travel to the airfield site outside Munich.",
        },
        {
          title: "deutsches-museum.de · Flugwerft Schleißheim",
          url: "https://www.deutsches-museum.de/flugwerft-schleissheim/ausstellung/glaeserne-werkstatt",
          note: "Visibility into the restoration workshop.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "munich",
  },
  {
    slug: "hong-kong-island-steer-a-simulated-ship-into-hong-kong-harbour",
    field: "learn",
    title: "Steer a simulated ship into Hong Kong harbour",
    place: "Hong Kong Island, Hong Kong Maritime Museum",
    summary: "A familiar skyline becomes a set of navigation marks.",
    kernel:
      "Take a turn at the bridge simulator if allocated a place. Choose two buildings in the projected harbour and watch the space between them change as the vessel turns.",
    rootedness:
      "From Hong Kong’s Central waterfront, the museum gives visitors a second view of the harbour from a ship’s bridge.",
    shift: "A small turn at the helm moves an entire skyline.",
    humanReturn: "Compare the projected shore with the one outside.",
    responsibility:
      "A short supervised simulation. Age rules, capacity and equipment availability apply.",
    evidence:
      "Hong Kong Maritime Museum · Current museum visitor notices and hours. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Use the running time of the session you book or attend.",
    participation: "Supervised simulation.",
    access:
      "Check the Saturday simulator listing and museum entry conditions. Ask how places are assigned before buying admission.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.hkmaritimemuseum.org/event-details/sat-sun-ship-bridge-simulator-experience",
      sources: [
        {
          title: "Hong Kong Maritime Museum · Hong Kong Island",
          url: "https://www.hkmaritimemuseum.org/event-details/sat-sun-ship-bridge-simulator-experience",
          note: "Check the Saturday simulator listing and museum entry conditions. Ask how places are assigned before buying admission.",
        },
        {
          title: "hkmaritimemuseum.org · Hong Kong Maritime Museum",
          url: "https://www.hkmaritimemuseum.org/",
          note: "Current museum visitor notices and hours.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Hong Kong",
    countrySlug: "hong-kong",
    regionSlug: "hong-kong-island",
  },
  {
    slug: "paris-watch-a-pendulum-mark-the-turn-of-the-earth",
    field: "learn",
    title: "Watch a pendulum mark the turn of the Earth in Paris",
    place: "Paris, Musée des Arts et Métiers",
    summary: "The floor supplies the evidence of a movement too slow to feel.",
    kernel:
      "Watch several swings against a fixed mark. Stay for the explanation of why the line across the floor appears to change.",
    rootedness:
      "The former church at the Musée des Arts et Métiers gives Foucault’s experiment a long vertical drop in central Paris.",
    shift: "The floor you took as a fixed reference is moving too.",
    humanReturn: "Which part of the experiment are you standing on?",
    responsibility:
      "An admission ticket alone does not guarantee a demonstration.",
    evidence:
      "Musée des Arts et Métiers · Programme of museum demonstrations. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Use the running time of the session you book or attend.",
    participation: "Exhibition visit.",
    access:
      "Choose a listed pendulum demonstration and confirm the language and meeting point with the museum. No EA booking is available.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.arts-et-metiers.net/musee/demonstration-du-pendule-de-foucault",
      sources: [
        {
          title: "Musée des Arts et Métiers · Paris",
          url: "https://www.arts-et-metiers.net/musee/demonstration-du-pendule-de-foucault",
          note: "Choose a listed pendulum demonstration and confirm the language and meeting point with the museum. No EA booking is available.",
        },
        {
          title: "arts-et-metiers.net · Musée des Arts et Métiers",
          url: "https://www.arts-et-metiers.net/musee/visites-et-demonstrations-0",
          note: "Programme of museum demonstrations.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "paris",
  },
  {
    slug: "lyon-see-how-one-lyon-machine-filmed-and-projected-a-scene",
    field: "learn",
    title: "See how one Lyon machine filmed and projected a scene",
    place: "Lyon, Musée Lumière",
    summary: "Imagine carrying a cinema and a camera in the same box.",
    kernel:
      "Follow the path of the film past the lens in the display. Find the mechanism that advances the strip one frame at a time.",
    rootedness:
      "The Lumière family’s Lyon villa tells the story of a device that could record and project moving images.",
    shift:
      "Recording and projection share the problem of moving film one frame at a time.",
    humanReturn: "What would need to change to send light the other way?",
    responsibility:
      "Use the displays to understand the mechanism. Operation of an original is not promised.",
    evidence:
      "Musée Lumière · The institute and its Lyon setting. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 75 minutes for this visit.",
    participation: "Exhibition visit.",
    access:
      "Check Musée Lumière admission in Monplaisir and choose a museum slot rather than a film screening.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.institut-lumiere.org/index.php/musee-lumiere-fr",
      sources: [
        {
          title: "Musée Lumière · Lyon",
          url: "https://www.institut-lumiere.org/index.php/musee-lumiere-fr",
          note: "Check Musée Lumière admission in Monplaisir and choose a museum slot rather than a film screening.",
        },
        {
          title: "institut-lumiere.org · Musée Lumière",
          url: "https://www.institut-lumiere.org/l-institut-lumiere",
          note: "The institute and its Lyon setting.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "lyon",
  },
  {
    slug: "ho-chi-minh-city-read-the-saigon-riverbank-from-a-public-waterbus",
    field: "move",
    title: "Read the Saigon riverbank from a public waterbus",
    place: "Ho Chi Minh City, Saigon Waterbus",
    summary:
      "The best seat for reading this city may be on a scheduled river bus.",
    kernel:
      "Start at Bạch Đằng and choose a downstream or upriver landmark from the timetable map. Follow the change from towers to low river edges between stops.",
    rootedness:
      "The Saigon River connects neighbourhoods whose roads pull travellers away from the bank.",
    shift: "The river has its own sequence of neighbourhoods.",
    humanReturn: "Look for the point where a bridge disappears behind you.",
    responsibility:
      "Use the authorised landing and follow crew instructions. Routes can change.",
    evidence:
      "Saigon Waterbus · Information for the Bạch Đằng landing. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 60 minutes for this visit.",
    participation: "Passenger journey.",
    access:
      "Select a scheduled sailing from Bạch Đằng and check return seats separately before boarding.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://saigonwaterbus.com/dat-ve-truc-tuyen",
      sources: [
        {
          title: "Saigon Waterbus · Ho Chi Minh City",
          url: "https://saigonwaterbus.com/dat-ve-truc-tuyen",
          note: "Select a scheduled sailing from Bạch Đằng and check return seats separately before boarding.",
        },
        {
          title: "saigonwaterbus.com · Saigon Waterbus",
          url: "https://saigonwaterbus.com/ben-tau-bach-dang",
          note: "Information for the Bạch Đằng landing.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Vietnam",
    countrySlug: "vietnam",
    regionSlug: "ho-chi-minh-city",
  },
  {
    slug: "cologne-follow-cocoa-to-the-chocolate-fountain",
    field: "taste",
    title: "Follow cocoa to the chocolate fountain in Cologne",
    place: "Cologne, Schokoladenmuseum Köln",
    summary: "The fountain is the last machine to look at.",
    kernel:
      "Start at the production windows. Follow the material from a moving stream to a shaped piece before looking at the chocolate running back into the fountain.",
    rootedness:
      "Cologne’s riverside chocolate museum places a working demonstration line inside a public exhibition.",
    shift:
      "The shine on a finished piece begins with a very precise change of state.",
    humanReturn: "Where would a change in temperature matter most?",
    responsibility:
      "Production can pause. Check allergens before tasting. Chocolate workshops require separate arrangements.",
    evidence:
      "Schokoladenmuseum Köln · The museum exhibition and chocolate fountain. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 90 minutes for this visit.",
    participation: "Museum admission.",
    access:
      "Book regular museum entry and check when the demonstration equipment operates.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.schokoladenmuseum.de/das-museum/schokoladenfabrik/",
      sources: [
        {
          title: "Schokoladenmuseum Köln · Cologne",
          url: "https://www.schokoladenmuseum.de/das-museum/schokoladenfabrik/",
          note: "Book regular museum entry and check when the demonstration equipment operates.",
        },
        {
          title: "schokoladenmuseum.de · Schokoladenmuseum Köln",
          url: "https://www.schokoladenmuseum.de/das-museum/ausstellung/",
          note: "The museum exhibition and chocolate fountain.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "cologne",
  },
  {
    slug: "kobe-test-a-scent-before-the-descent-from-nunobiki",
    field: "restore",
    title: "Test a scent before the descent from Nunobiki",
    place: "Kobe, Kobe Nunobiki Herb Gardens",
    summary: "A scent can survive the ride back into Kobe.",
    kernel:
      "Choose a fragrance in the museum and try to name it before reading the label. Look for its plant on the garden paths below.",
    rootedness:
      "The ropeway above Shin-Kobe brings a hillside herb garden and a perfume collection within the same visit.",
    shift: "A familiar smell can bring an entire hillside back into focus.",
    humanReturn: "Which scent is easiest to pick out in open air?",
    responsibility:
      "Wind can stop the lift. The garden slopes and flowering varies by season.",
    evidence:
      "Kobe Nunobiki Herb Gardens · Garden facilities and fragrance displays. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 120 minutes for this visit.",
    participation: "Independent visit.",
    access:
      "Check ropeway operation and the garden calendar. Avoid the scheduled 23 January to 12 February 2027 maintenance break.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.kobeherb.com/en/hours-of-operation-and-fares/",
      sources: [
        {
          title: "Kobe Nunobiki Herb Gardens · Kobe",
          url: "https://www.kobeherb.com/en/hours-of-operation-and-fares/",
          note: "Check ropeway operation and the garden calendar. Avoid the scheduled 23 January to 12 February 2027 maintenance break.",
        },
        {
          title: "kobeherb.com · Kobe Nunobiki Herb Gardens",
          url: "https://www.kobeherb.com/en/facilities/",
          note: "Garden facilities and fragrance displays.",
        },
      ],
      reviewBy: "2027-01-19",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "kobe",
  },
  {
    slug: "berlin-sail-from-wannsee-to-kladow-on-the-f10",
    field: "move",
    title: "Sail from Wannsee to Kladow on the F10",
    place: "Berlin, BVG F10, Wannsee to Kladow",
    summary: "A Berlin public transport ticket can take you across open water.",
    kernel:
      "From Wannsee, board the F10 and follow the wooded line of the Havel until Kladow’s landing comes into view.",
    rootedness:
      "The ferry connects two parts of Berlin that sit a long road journey apart.",
    shift: "The lake is part of the city’s street plan.",
    humanReturn: "Find the same crossing on the transit map after landing.",
    responsibility:
      "Check the last boat and current service notices. Bicycle space is limited.",
    evidence:
      "BVG F10, Wannsee to Kladow · BVG’s guide to the lake crossing. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 60 minutes for this visit.",
    participation: "Passenger journey.",
    access:
      "Check the BVG F10 departures and ticket zones. Leave time to reach the pontoon from the station.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.bvg.de/de/verbindungen/linienuebersicht/f10",
      sources: [
        {
          title: "BVG F10, Wannsee to Kladow · Berlin",
          url: "https://www.bvg.de/de/verbindungen/linienuebersicht/f10",
          note: "Check the BVG F10 departures and ticket zones. Leave time to reach the pontoon from the station.",
        },
        {
          title: "bvg.de · BVG F10, Wannsee to Kladow",
          url: "https://www.bvg.de/de/unternehmen/medienportal/pressemitteilungen/20260709-mit-der-bvg-ans-wasser",
          note: "BVG’s guide to the lake crossing.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "berlin",
  },
  {
    slug: "chicago-wait-beside-chicagos-magic-hedge-for-a-change-in-the-canopy",
    field: "nature",
    title: "Wait beside Chicago’s Magic Hedge for a change in the canopy",
    place: "Chicago, Montrose Point Bird Sanctuary",
    summary: "The hedge is worth watching even when it looks empty.",
    kernel:
      "Stay still at a gap along the public path. Look for one branch moving against the wind and let your eyes settle before lifting binoculars.",
    rootedness:
      "At Montrose Point, cover beside Lake Michigan gives migrating birds a place to stop on Chicago’s shoreline.",
    shift: "The smallest patch of cover can matter on a long migration.",
    humanReturn: "Listen for a second bird before moving on.",
    responsibility:
      "Stay outside planted areas. Skip recorded calls and keep nesting locations private.",
    evidence:
      "Montrose Point Bird Sanctuary · Local birders’ account of the Magic Hedge. The second reference is from chicagobirdalliance.org. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 60 minutes for this visit.",
    participation: "Independent nature walk.",
    access:
      "Use the park district’s sanctuary entrance and check local migration notes before choosing a morning.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.chicagoparkdistrict.com/parks-facilities/lincoln-park-montrose-point-bird-sanctuary",
      sources: [
        {
          title: "Montrose Point Bird Sanctuary · Chicago",
          url: "https://www.chicagoparkdistrict.com/parks-facilities/lincoln-park-montrose-point-bird-sanctuary",
          note: "Use the park district’s sanctuary entrance and check local migration notes before choosing a morning.",
        },
        {
          title: "chicagobirdalliance.org · Montrose Point Bird Sanctuary",
          url: "https://chicagobirdalliance.org/chicago-area-birding-hotspots/2019/3/21/montrose-point-bird-sanctuary",
          note: "Local birders’ account of the Magic Hedge.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "chicago",
  },
  {
    slug: "san-francisco-descend-towards-the-serpentine-cliffs-above-marshalls-beach",
    field: "nature",
    title: "Descend towards the serpentine cliffs above Marshall’s Beach",
    place: "San Francisco, Batteries to Bluffs Trail",
    summary: "Green stone and orange steel share the same stretch of coast.",
    kernel:
      "On the Batteries to Bluffs Trail, pause at an open view and follow the brittle lines of the cliffs towards the water.",
    rootedness:
      "Serpentine outcrops interrupt the western edge of San Francisco’s Presidio below the Golden Gate Bridge.",
    shift: "The bridge is only the newest line across this stretch of rock.",
    humanReturn: "Compare the shape of the rock offshore with the cliff face.",
    responsibility:
      "Avoid unstable edges and surf. The walk does not require beach access.",
    evidence:
      "Batteries to Bluffs Trail · Marshall’s Beach and access from the trail. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 90 minutes for this visit.",
    participation: "Independent nature walk.",
    access:
      "Check Presidio trail notices and plan for 470 stairs on the route. Use signed overlooks.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://presidio.gov/explore/attractions/batteries-to-bluffs-trail",
      sources: [
        {
          title: "Batteries to Bluffs Trail · San Francisco",
          url: "https://presidio.gov/explore/attractions/batteries-to-bluffs-trail",
          note: "Check Presidio trail notices and plan for 470 stairs on the route. Use signed overlooks.",
        },
        {
          title: "presidio.gov · Batteries to Bluffs Trail",
          url: "https://presidio.gov/explore/attractions/marshalls-beach",
          note: "Marshall’s Beach and access from the trail.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "san-francisco",
  },
  {
    slug: "hobart-pick-out-the-organ-pipes-above-hobarts-scree",
    field: "nature",
    title: "Pick out the Organ Pipes above Hobart’s scree",
    place: "Hobart, kunanyi · Organ Pipes Track",
    summary: "The skyline above Hobart separates into columns as you approach.",
    kernel:
      "From a signed section of the Organ Pipes Track, look for vertical seams in the dolerite and angular fragments below them.",
    rootedness:
      "The columns on kunanyi formed as molten rock cooled and contracted. Weathering continues to change their outline.",
    shift:
      "A skyline that looks solid from the city resolves into separate pillars.",
    humanReturn: "Find the same outline from Hobart after the walk.",
    responsibility:
      "Mountain weather changes quickly. Stay off scree and turn back in poor visibility.",
    evidence:
      "kunanyi · Organ Pipes Track · Hobart trail description and route options. The second reference is from greaterhobarttrails.com.au. Availability for a specific visit has not been confirmed.",
    duration: "Allow for the full return route and check local cutoffs.",
    participation: "Independent nature walk.",
    access:
      "Use the current park route map to choose an open section suited to your group and allow for the return climb.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://parks.tas.gov.au/things-to-do/60-great-short-walks/organ-pipes",
      sources: [
        {
          title: "kunanyi · Organ Pipes Track · Hobart",
          url: "https://parks.tas.gov.au/things-to-do/60-great-short-walks/organ-pipes",
          note: "Use the current park route map to choose an open section suited to your group and allow for the return climb.",
        },
        {
          title: "greaterhobarttrails.com.au · kunanyi · Organ Pipes Track",
          url: "https://www.greaterhobarttrails.com.au/tracks/organ-pipes-circuit",
          note: "Hobart trail description and route options.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Australia",
    countrySlug: "australia",
    regionSlug: "hobart",
  },
  {
    slug: "rotterdam-pass-under-the-skyline-of-cranes",
    field: "move",
    title: "Follow the cranes along Rotterdam’s working port",
    place: "Rotterdam, Spido · Rotterdam Harbour Tour",
    summary: "A container is a useful ruler for a port.",
    kernel:
      "Choose one stack from the deck and count how many boxes would fit beneath the nearest crane arm. Watch how the scale changes as the boat passes.",
    rootedness:
      "Rotterdam’s working quays extend along the river well beyond the buildings of the city centre.",
    shift: "A working port gives the city a second measure of height.",
    humanReturn: "When does the skyline give way to machinery?",
    responsibility:
      "The working route varies. A particular ship or loading operation cannot be guaranteed.",
    evidence:
      "Spido · Rotterdam Harbour Tour · Sailing calendar and departure windows. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Use the running time of the session you book or attend.",
    participation: "Passenger journey.",
    access:
      "Pick a scheduled harbour tour from the operator’s sailing calendar and confirm the departure pier.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.spido.nl/en/cruises/rotterdam-highlights-harbour-tour",
      sources: [
        {
          title: "Spido · Rotterdam Harbour Tour · Rotterdam",
          url: "https://www.spido.nl/en/cruises/rotterdam-highlights-harbour-tour",
          note: "Pick a scheduled harbour tour from the operator’s sailing calendar and confirm the departure pier.",
        },
        {
          title: "spido.nl · Spido · Rotterdam Harbour Tour",
          url: "https://www.spido.nl/en/sailing-schedule",
          note: "Sailing calendar and departure windows.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "rotterdam",
  },
  {
    slug: "sydney-follow-wendys-garden-down-towards-lavender-bay",
    field: "restore",
    title: "Follow Wendy’s garden down towards Lavender Bay",
    place: "Sydney, Wendy Whiteley’s Secret Garden",
    summary: "From above, the path almost disappears into the garden.",
    kernel:
      "Follow one switchback towards Lavender Bay. Stop at a seat and look for the railway line between the leaves.",
    rootedness:
      "Wendy Whiteley worked a neglected strip of railway land into a garden below the North Sydney streets.",
    shift: "A bend in a narrow path can make a garden feel much larger.",
    humanReturn: "Where does the harbour first reappear?",
    responsibility:
      "Steep steps and narrow paths limit access. Respect quiet corners and private homes.",
    evidence:
      "Wendy Whiteley’s Secret Garden · Public entrances and location. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 40 minutes for this visit.",
    participation: "Independent visit.",
    access:
      "Use the garden’s location map to find a public entrance from the upper streets.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.wendyssecretgarden.org.au/frequently-asked-questions/",
      sources: [
        {
          title: "Wendy Whiteley’s Secret Garden · Sydney",
          url: "https://www.wendyssecretgarden.org.au/frequently-asked-questions/",
          note: "Use the garden’s location map to find a public entrance from the upper streets.",
        },
        {
          title: "wendyssecretgarden.org.au · Wendy Whiteley’s Secret Garden",
          url: "https://www.wendyssecretgarden.org.au/location/",
          note: "Public entrances and location.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Australia",
    countrySlug: "australia",
    regionSlug: "sydney",
  },
  {
    slug: "zurich-trade-a-zurich-swimming-deck-for-a-winter-sauna",
    field: "restore",
    title: "Trade a Zürich swimming deck for a winter sauna",
    place: "Zürich, Seebad Enge",
    summary: "A lakeside bathing deck has a second life in winter.",
    kernel:
      "Notice the distance between the heated rooms and the open deck. Take an unhurried break facing the lake between short rounds.",
    rootedness:
      "At Enge, the same Zürich waterfront changes its admission rules and routine with the season.",
    shift:
      "The same deck offers two different ways to spend a season by the lake.",
    humanReturn: "Listen to the sound of the lake from the resting area.",
    responsibility:
      "Respect changing-room privacy and heat limits. Entering the lake is optional and subject to staff guidance.",
    evidence:
      "Seebad Enge · Seasonal operating information. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 120 minutes for this visit.",
    participation: "Seasonal sauna admission.",
    access:
      "Check the winter sauna timetable, designated sessions and house rules before arrival. Summer swimming operates separately.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.seebadenge.ch/wp/sauna",
      sources: [
        {
          title: "Seebad Enge · Zürich",
          url: "https://www.seebadenge.ch/wp/sauna",
          note: "Check the winter sauna timetable, designated sessions and house rules before arrival. Summer swimming operates separately.",
        },
        {
          title: "seebadenge.ch · Seebad Enge",
          url: "https://www.seebadenge.ch/wp/uber-uns/info",
          note: "Seasonal operating information.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Switzerland",
    countrySlug: "switzerland",
    regionSlug: "zurich",
  },
  {
    slug: "cologne-float-in-thermal-water-by-the-rhine",
    field: "restore",
    title: "Float in thermal water by the Rhine",
    place: "Cologne, Claudius Therme",
    summary: "Choose a stretch of water where you can hear the room.",
    kernel:
      "Start with a comfortable pool and spend a few minutes away from the jets. Compare the sound at the open edge with the enclosed bathing hall.",
    rootedness:
      "Cologne’s thermal baths sit in the Rheinpark on the opposite bank from the cathedral.",
    shift:
      "The quietest place in a bath can be surprisingly close to moving water.",
    humanReturn: "Where does the city become audible again?",
    responsibility:
      "Respect pool guidance, take breaks and keep cameras away from bathers.",
    evidence:
      "Claudius Therme · Thermal bathing spaces and facilities. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 120 minutes for this visit.",
    participation: "Thermal bathing.",
    access:
      "Check thermal bath hours and choose a bathing tariff. Sauna entry and clothing rules differ.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.claudius-therme.de/oeffnungszeiten-preise/",
      sources: [
        {
          title: "Claudius Therme · Cologne",
          url: "https://www.claudius-therme.de/oeffnungszeiten-preise/",
          note: "Check thermal bath hours and choose a bathing tariff. Sauna entry and clothing rules differ.",
        },
        {
          title: "claudius-therme.de · Claudius Therme",
          url: "https://www.claudius-therme.de/thermalbad/",
          note: "Thermal bathing spaces and facilities.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "cologne",
  },
  {
    slug: "tallinn-take-a-virtual-flight-inside-a-tallinn-foundry",
    field: "learn",
    title: "Take a virtual flight inside a Tallinn foundry",
    place: "Tallinn, PROTO Invention Factory",
    summary: "The floor stays still while the horizon tilts.",
    kernel:
      "Choose a flight simulation. Look at the horizon before touching the controls and see how a small correction changes your sense of balance.",
    rootedness:
      "A former foundry in Tallinn’s Noblessner district now houses experiments with imagined machines.",
    shift: "The horizon can persuade your body that the floor is moving.",
    humanReturn: "Look back up at the industrial roof after landing.",
    responsibility:
      "Height and age limits vary. Stop if the simulation causes discomfort.",
    evidence:
      "PROTO Invention Factory · History and concept of the invention factory. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 90 minutes for this visit.",
    participation: "Interactive exhibition.",
    access:
      "Check the exhibition and simulator requirements before admission. Ask staff which flight stations are running.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.prototehas.ee/en/proto-invention-factory/",
      sources: [
        {
          title: "PROTO Invention Factory · Tallinn",
          url: "https://www.prototehas.ee/en/proto-invention-factory/",
          note: "Check the exhibition and simulator requirements before admission. Ask staff which flight stations are running.",
        },
        {
          title: "prototehas.ee · PROTO Invention Factory",
          url: "https://www.prototehas.ee/en/about-proto/",
          note: "History and concept of the invention factory.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Estonia",
    countrySlug: "estonia",
    regionSlug: "tallinn",
  },
  {
    slug: "sarajevo-ride-above-sarajevo-to-the-edge-of-the-trebevic-woods",
    field: "move",
    title: "Ride above Sarajevo to the edge of the Trebević woods",
    place: "Sarajevo, Trebevićka žičara",
    summary: "Watch the roofs of Sarajevo turn into a map.",
    kernel:
      "Take the cable car from the city and pick one bend in the Miljacka. Keep it in view as the houses spread up the slopes.",
    rootedness:
      "The Trebević link takes passengers from dense streets to mountain woodland in a single ride.",
    shift: "A single river bend can hold the whole city together in memory.",
    humanReturn: "How far up the slope can you still trace the river?",
    responsibility:
      "Wind and maintenance affect service. Keep to marked public paths at the top.",
    evidence:
      "Trebevićka žičara · The upper station and mountain setting. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 60 minutes for this visit.",
    participation: "Passenger journey.",
    access:
      "Check the current operating window and last descent before leaving the lower station.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://zicara.ba/en/",
      sources: [
        {
          title: "Trebevićka žičara · Sarajevo",
          url: "https://zicara.ba/en/",
          note: "Check the current operating window and last descent before leaving the lower station.",
        },
        {
          title: "zicara.ba · Trebevićka žičara",
          url: "https://zicara.ba/historija/trebevic",
          note: "The upper station and mountain setting.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Bosnia and Herzegovina",
    countrySlug: "bosnia-and-herzegovina",
    regionSlug: "sarajevo",
  },
  {
    slug: "philadelphia-find-a-door-hinge-that-changes-how-you-see-a-painting",
    field: "witness",
    title: "Find a door hinge that changes how you see a painting",
    place: "Philadelphia, Barnes Foundation",
    summary: "A piece of iron can change how you read a painted line.",
    kernel:
      "Choose a wall with a hinge or a piece of hardware beside a picture. Find the closest echo of its curve inside the frame.",
    rootedness:
      "Albert Barnes arranged paintings, furniture and metalwork into ensembles that still shape how visitors move through the collection.",
    shift: "A modest fitting can give two paintings something in common.",
    humanReturn: "What would disappear if the objects were sorted by date?",
    responsibility:
      "Respect barriers and changing gallery arrangements. Use the objects on view.",
    evidence:
      "Barnes Foundation · How the Barnes collection is arranged. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 90 minutes for this visit.",
    participation: "Independent gallery visit.",
    access:
      "Reserve collection admission on the Parkway and check gallery access before travelling.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://barnesfoundation.org/plan-your-visit",
      sources: [
        {
          title: "Barnes Foundation · Philadelphia",
          url: "https://barnesfoundation.org/plan-your-visit",
          note: "Reserve collection admission on the Parkway and check gallery access before travelling.",
        },
        {
          title: "barnesfoundation.org · Barnes Foundation",
          url: "https://www.barnesfoundation.org/whats-on/collection?token=1i-hjlxvd_ny7",
          note: "How the Barnes collection is arranged.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "philadelphia",
  },
  {
    slug: "doha-look-down-into-dohas-heritage-library",
    field: "learn",
    title: "Look down into Doha’s Heritage Library",
    place: "Doha, Qatar National Library · Heritage Library",
    summary: "Start high enough to see the library as a landscape.",
    kernel:
      "Look across the stepped shelves, then descend towards the sunken Heritage Library and choose a map or manuscript on public display.",
    rootedness:
      "Doha’s national library places fragile historical material below a vast open reading floor.",
    shift: "The building uses levels to separate different kinds of reading.",
    humanReturn: "Notice how the light changes on the descent.",
    responsibility:
      "Research access to original documents is separate. Respect quiet reading spaces.",
    evidence:
      "Qatar National Library · Heritage Library · Heritage collections and conditions of access. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 60 minutes for this visit.",
    participation: "Exhibition visit.",
    access:
      "Check library hours and the separate Heritage Library visitor arrangements. Use the exhibition route.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://qnl.qa/en/library-hours",
      sources: [
        {
          title: "Qatar National Library · Heritage Library · Doha",
          url: "https://qnl.qa/en/library-hours",
          note: "Check library hours and the separate Heritage Library visitor arrangements. Use the exhibition route.",
        },
        {
          title: "qnl.qa · Qatar National Library · Heritage Library",
          url: "https://qnl.qa/en/events/heritage-librarys-permanent-exhibition",
          note: "Heritage collections and conditions of access.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Qatar",
    countrySlug: "qatar",
    regionSlug: "doha",
  },
  {
    slug: "bengaluru-walk-from-old-granite-towards-lalbaghs-glasshouse",
    field: "nature",
    title: "Walk from old granite towards Lalbagh’s glasshouse",
    place: "Bengaluru, Lalbagh Botanical Garden",
    summary: "Walk from exposed stone to an iron frame built for flowers.",
    kernel:
      "Compare the low profile of the rock with the repeated peaks of the glasshouse. Look for the first place the roof appears between trees.",
    rootedness:
      "Lalbagh holds a much older geological landmark inside Bengaluru’s cultivated botanical garden.",
    shift: "Geological time and garden time meet on a very short walk.",
    humanReturn: "Look back at the trees from the glasshouse approach.",
    responsibility:
      "Special flower shows have separate dates and crowds. Keep off restricted rock and planting areas.",
    evidence:
      "Lalbagh Botanical Garden · Bengaluru’s wider garden setting. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 75 minutes for this visit.",
    participation: "Independent nature walk.",
    access:
      "Check Bengaluru garden access and choose an open route between the rock and the glasshouse exterior.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://karnatakatourism.org/en/attractions/lalbagh-botanical-garden/",
      sources: [
        {
          title: "Lalbagh Botanical Garden · Bengaluru",
          url: "https://karnatakatourism.org/en/attractions/lalbagh-botanical-garden/",
          note: "Check Bengaluru garden access and choose an open route between the rock and the glasshouse exterior.",
        },
        {
          title: "karnatakatourism.org · Lalbagh Botanical Garden",
          url: "https://karnatakatourism.org/en/destinations/bengaluru/",
          note: "Bengaluru’s wider garden setting.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "India",
    countrySlug: "india",
    regionSlug: "bengaluru",
  },
  {
    slug: "nashville-taste-the-pepper-oil-on-the-bread-under-nashville-hot-chicken",
    field: "taste",
    title: "Taste the pepper oil on the bread under Nashville hot chicken",
    place: "Nashville, Prince’s Hot Chicken",
    summary: "Save the bread under the chicken for a second taste.",
    kernel:
      "Choose a manageable heat level. Taste a crisp edge first, then try the part of the bread that has soaked up the spiced oil.",
    rootedness:
      "At Prince’s, the slice underneath carries the seasoning of a Nashville hot chicken order into the last bite.",
    shift: "The softest thing on the plate can carry the strongest flavour.",
    humanReturn: "Does the heat arrive sooner on the bread?",
    responsibility:
      "Heat varies. Ask about frying oil, shared equipment and allergens.",
    evidence:
      "Prince’s Hot Chicken · Current restaurant locations. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 45 minutes for this visit.",
    participation: "Order from the menu.",
    access:
      "Select a current Prince’s location and check its menu and service hours before ordering.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://www.princeshotchicken.com/menu",
      sources: [
        {
          title: "Prince’s Hot Chicken · Nashville",
          url: "https://www.princeshotchicken.com/menu",
          note: "Select a current Prince’s location and check its menu and service hours before ordering.",
        },
        {
          title: "princeshotchicken.com · Prince’s Hot Chicken",
          url: "https://www.princeshotchicken.com/locations",
          note: "Current restaurant locations.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "nashville",
  },
  {
    slug: "miami-learn-a-salsa-step-in-little-havana-before-the-band-starts",
    field: "gather",
    title: "Learn a salsa step in Little Havana before the band starts",
    place: "Miami, Ball & Chain",
    summary:
      "The easiest moment to join a dance floor can be before the first full song.",
    kernel:
      "Arrive for a listed beginner lesson. Practise shifting weight in place, then listen for the same count in the live music.",
    rootedness:
      "Calle Ocho puts an introduction to salsa inside a working Little Havana music venue.",
    shift: "The first skill is hearing where to put your weight.",
    humanReturn: "Can you keep the count when the singer comes in?",
    responsibility:
      "Ask before partnering or filming. Lessons and bands vary by night.",
    evidence:
      "Ball & Chain · Salsa session format and entry details. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Use the running time of the session you book or attend.",
    participation: "Social dance lesson.",
    access:
      "Check Ball & Chain’s dated programme for a lesson and music on the same evening. Confirm cover and age rules.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.ballandchainmiami.com/events",
      sources: [
        {
          title: "Ball & Chain · Miami",
          url: "https://www.ballandchainmiami.com/events",
          note: "Check Ball & Chain’s dated programme for a lesson and music on the same evening. Confirm cover and age rules.",
        },
        {
          title: "ballandchainmiami.com · Ball & Chain",
          url: "https://ballandchainmiami.com/salsero-sunday-live-latin-jazz",
          note: "Salsa session format and entry details.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "miami",
  },
  {
    slug: "marrakech-trace-a-silhouette-from-sketch-to-dress",
    field: "witness",
    title: "Trace a silhouette from sketch to dress in Marrakech",
    place: "Marrakech, Musée Yves Saint Laurent Marrakech",
    summary: "A jacket can hold the outline of a drawing.",
    kernel:
      "Look for the strongest line on a sketch or display image. Trace it again on a garment from shoulder to hem.",
    rootedness:
      "The museum near Jardin Majorelle brings the work of Yves Saint Laurent into the Marrakech neighbourhood where he spent part of his life.",
    shift: "The outline of a garment begins well before the fabric is cut.",
    humanReturn: "Which seam gives the garment its shape?",
    responsibility:
      "Objects rotate. Check photography rules and leave space around the cases.",
    evidence:
      "Musée Yves Saint Laurent Marrakech · The museum and its exhibition programme. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 60 minutes for this visit.",
    participation: "Independent gallery visit.",
    access:
      "Select a museum entry time and read the exhibition calendar before booking other nearby sites.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.museeyslmarrakech.com/fr/votre-visite/infos-pratiques/",
      sources: [
        {
          title: "Musée Yves Saint Laurent Marrakech · Marrakech",
          url: "https://www.museeyslmarrakech.com/fr/votre-visite/infos-pratiques/",
          note: "Select a museum entry time and read the exhibition calendar before booking other nearby sites.",
        },
        {
          title: "museeyslmarrakech.com · Musée Yves Saint Laurent Marrakech",
          url: "https://www.museeyslmarrakech.com/fr/",
          note: "The museum and its exhibition programme.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Morocco",
    countrySlug: "morocco",
    regionSlug: "marrakech",
  },
  {
    slug: "glasgow-try-the-banking-on-a-first-glasgow-track-session",
    field: "move",
    title: "Try the banking on a first Glasgow track session",
    place: "Glasgow, Sir Chris Hoy Velodrome",
    summary: "The track looks steepest before you ride it.",
    kernel:
      "Begin with the coach’s introduction to a fixed-wheel bike. Follow the instructed line and move onto the banking only when directed.",
    rootedness:
      "Glasgow’s Sir Chris Hoy Velodrome opens its competition track to newcomers through introductory sessions.",
    shift: "Learning a line changes the way a steep curve looks.",
    humanReturn: "Look at the same curve again from the infield.",
    responsibility:
      "Follow the coach throughout. The photograph shows track racing rather than a lesson.",
    evidence:
      "Sir Chris Hoy Velodrome · Velodrome equipment and entry requirements. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Use the running time of the session you book or attend.",
    participation: "Coached track session.",
    access:
      "Book the correct beginner session for your age. Confirm riding ability, clothing, equipment and arrival time with Glasgow Life.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.glasgowlife.org.uk/sport/venues/glasgow-international-arena/glasgow-international-arena-facilities/sir-chris-hoy-velodrome/velodrome-sessions",
      sources: [
        {
          title: "Sir Chris Hoy Velodrome · Glasgow",
          url: "https://www.glasgowlife.org.uk/sport/venues/glasgow-international-arena/glasgow-international-arena-facilities/sir-chris-hoy-velodrome/velodrome-sessions",
          note: "Book the correct beginner session for your age. Confirm riding ability, clothing, equipment and arrival time with Glasgow Life.",
        },
        {
          title: "glasgowlife.org.uk · Sir Chris Hoy Velodrome",
          url: "https://www.glasgowlife.org.uk/sport/venues/glasgow-international-arena/glasgow-international-arena-facilities/sir-chris-hoy-velodrome/velodrome-faqs",
          note: "Velodrome equipment and entry requirements.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "glasgow",
  },
  {
    slug: "bogota-book-a-morning-walk-above-bogotas-chapinero",
    field: "nature",
    title: "Book a morning walk above Bogotá’s Chapinero",
    place: "Bogotá, Quebrada La Vieja",
    summary:
      "A stream offers a route from Chapinero into Bogotá’s eastern hills.",
    kernel:
      "Begin at the authorised checkpoint. Pause where the sound of the road gives way to running water and look for the change in vegetation.",
    rootedness:
      "Quebrada La Vieja is part of the water landscape above a densely built neighbourhood.",
    shift: "A stream is a useful way to remember which way the city slopes.",
    humanReturn: "How quickly does the traffic return on the way down?",
    responsibility:
      "Altitude, steep ground and rain matter. Respect closures and stay within the booked sector.",
    evidence:
      "Quebrada La Vieja · Trail entry recommendations and meeting points. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow for the full return route and check local cutoffs.",
    participation: "Independent nature walk.",
    access:
      "Check the water authority’s current trail status and reserve the open sector through its official booking service. Confirm the checkpoint, ID rules and return deadline.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://acueducto.com.co/portal/es/web/guest/ambiente/senderos/quebrada-la-vieja",
      sources: [
        {
          title: "Quebrada La Vieja · Bogotá",
          url: "https://acueducto.com.co/portal/es/web/guest/ambiente/senderos/quebrada-la-vieja",
          note: "Check the water authority’s current trail status and reserve the open sector through its official booking service. Confirm the checkpoint, ID rules and return deadline.",
        },
        {
          title: "acueducto.com.co · Quebrada La Vieja",
          url: "https://www.acueducto.com.co/wps/portal/EAB2/Home/ambiente/senderos/quebrada_la_vieja/Recomendaciones%2Bpara%2Bel%2Bingreso%2By%2Bpuntos%2Bde%2Bencuentro%2BOculto/Tenga%2Ben%2BCuenta",
          note: "Trail entry recommendations and meeting points.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Colombia",
    countrySlug: "colombia",
    regionSlug: "bogota",
  },
  {
    slug: "tokyo-hear-an-afternoon-jazz-set-in-shinjuku",
    field: "gather",
    title: "Hear an afternoon jazz set in Shinjuku",
    place: "Tokyo, Shinjuku Pit Inn",
    summary: "In Shinjuku a jazz day can begin well before dinner.",
    kernel:
      "Choose the daytime listing. Listen to the rhythm section through two solos and notice where the pulse changes hands.",
    rootedness:
      "Pit Inn gives afternoon musicians their own bill in a district better known for late nights.",
    shift: "An afternoon set gives the neighbourhood a second listening time.",
    humanReturn: "Which musician sets up the next tune?",
    responsibility:
      "The posters in the lobby photograph are archival. Follow house rules on recording.",
    evidence:
      "Shinjuku Pit Inn · Independent venue profile. The second reference is from jazznode.com. Availability for a specific visit has not been confirmed.",
    duration: "Use the running time of the session you book or attend.",
    participation: "Attend a performance.",
    access:
      "Use the day schedule for doors, charge and booking. Evening shows have separate listings.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://pit-inn.com/schedule-day-e/",
      sources: [
        {
          title: "Shinjuku Pit Inn · Tokyo",
          url: "https://pit-inn.com/schedule-day-e/",
          note: "Use the day schedule for doors, charge and booking. Evening shows have separate listings.",
        },
        {
          title: "jazznode.com · Shinjuku Pit Inn",
          url: "https://jazznode.com/en/venues/jp-tyo-pit-inn",
          note: "Independent venue profile.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "tokyo",
  },
  {
    slug: "cape-town-watch-rondevlei-from-a-reed-lined-hide",
    field: "nature",
    title: "Watch Rondevlei from a reed-lined hide",
    place: "Cape Town, Rondevlei Nature Reserve",
    summary:
      "A narrow opening in a hide turns a lake into a sequence of small scenes.",
    kernel:
      "Settle at an open hide and follow the edge of the reeds. Wait for a ripple to reach still water before moving on.",
    rootedness:
      "Rondevlei is one part of False Bay Nature Reserve on the Cape Flats. The reed edge shelters birds that can vanish from an open view.",
    shift: "A few stems are enough to turn open water into shelter.",
    humanReturn: "What can you hear before you see it?",
    responsibility:
      "Keep voices low and observe from designated areas. Sightings vary.",
    evidence:
      "Rondevlei Nature Reserve · Cape Bird Club’s guide to the hides. The second reference is from capebirdclub.org.za. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 90 minutes for this visit.",
    participation: "Independent nature walk.",
    access:
      "Use the Rondevlei section entrance and confirm current paths, hide access and closing time with the reserve.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.capetown.gov.za/see-all-city-facilities/our-recreational-facilities/nature-reserves/false-bay-nature-reserve/",
      sources: [
        {
          title: "Rondevlei Nature Reserve · Cape Town",
          url: "https://www.capetown.gov.za/see-all-city-facilities/our-recreational-facilities/nature-reserves/false-bay-nature-reserve/",
          note: "Use the Rondevlei section entrance and confirm current paths, hide access and closing time with the reserve.",
        },
        {
          title: "capebirdclub.org.za · Rondevlei Nature Reserve",
          url: "https://www.capebirdclub.org.za/rondevlei-site-guide/",
          note: "Cape Bird Club’s guide to the hides.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "South Africa",
    countrySlug: "south-africa",
    regionSlug: "cape-town",
  },
  {
    slug: "palermo-change-floors-to-read-palermos-triumph-of-death",
    field: "witness",
    title: "Change floors to read Palermo’s Triumph of Death",
    place: "Palermo, Palazzo Abatellis",
    summary: "A single fresco changes character between floors.",
    kernel:
      "Read the scene around the horse from below. If the upper gallery is open, look again from a distance and follow the arc of the figures.",
    rootedness:
      "Palermo’s Triumph of Death moved from Palazzo Sclafani to the regional gallery in Palazzo Abatellis.",
    shift: "Distance makes a single scene out of a crowd.",
    humanReturn: "Which figure holds your eye from above?",
    responsibility:
      "Gallery closures can restrict the second viewpoint. Follow conservation barriers.",
    evidence:
      "Palazzo Abatellis · Regional gallery timetable. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 60 minutes for this visit.",
    participation: "Independent gallery visit.",
    access:
      "Check regional gallery hours and access to both viewing levels before visiting the Kalsa district.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://parchiarcheologici.regione.sicilia.it/musei/abatellis/biglietti/galleria-regionale-di-palazzo-abatellis/",
      sources: [
        {
          title: "Palazzo Abatellis · Palermo",
          url: "https://parchiarcheologici.regione.sicilia.it/musei/abatellis/biglietti/galleria-regionale-di-palazzo-abatellis/",
          note: "Check regional gallery hours and access to both viewing levels before visiting the Kalsa district.",
        },
        {
          title: "parchiarcheologici.regione.sicilia.it · Palazzo Abatellis",
          url: "https://parchiarcheologici.regione.sicilia.it/musei/abatellis/en/orari/",
          note: "Regional gallery timetable.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "palermo",
  },
  {
    slug: "bogota-follow-a-gold-object-from-wax-model-to-offering",
    field: "witness",
    title: "Follow a gold object from wax model to offering in Bogotá",
    place: "Bogotá, Museo del Oro",
    summary:
      "The most useful question about a gold object may be what disappeared in its making.",
    kernel:
      "Find a lost-wax example in the metalworking displays. Follow the process from a model to the space left for molten metal.",
    rootedness:
      "Bogotá’s Museo del Oro places technical decisions beside the different uses of metal across pre-Hispanic Colombia.",
    shift: "A missing model can be as important as the metal that survives.",
    humanReturn: "Which details would have been modelled before casting?",
    responsibility:
      "Read each object’s own origin. Techniques and meanings vary across communities.",
    evidence:
      "Museo del Oro · Bogotá’s museum overview and collection context. The second reference is from visitbogota.co. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 90 minutes for this visit.",
    participation: "Independent gallery visit.",
    access:
      "Check Banco de la República’s Bogotá hours and begin with the metalworking rooms before visiting the offering displays.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.banrepcultural.org/museo-del-oro",
      sources: [
        {
          title: "Museo del Oro · Bogotá",
          url: "https://www.banrepcultural.org/museo-del-oro",
          note: "Check Banco de la República’s Bogotá hours and begin with the metalworking rooms before visiting the offering displays.",
        },
        {
          title: "visitbogota.co · Museo del Oro",
          url: "https://visitbogota.co/es/que-hacer-en-bogota/cultura-entretenimiento-y-vida-nocturna/museo-del-oro",
          note: "Bogotá’s museum overview and collection context.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Colombia",
    countrySlug: "colombia",
    regionSlug: "bogota",
  },
  {
    slug: "auckland-read-aotearoa-art-with-a-gallery-guide",
    field: "witness",
    title: "Read Aotearoa art with a gallery guide in Auckland",
    place: "Auckland, Auckland Art Gallery Toi o Tāmaki",
    summary:
      "Let a gallery guide choose the first work you spend time with in Auckland.",
    kernel:
      "Ask what the title tells a local viewer. Stay after the tour and revisit the work with its place names in mind.",
    rootedness:
      "At Toi o Tāmaki a walk through the collection can bring different accounts of Aotearoa into the same room.",
    shift: "A place name can change how you see the space behind a figure.",
    humanReturn: "What did the spoken introduction add to the label?",
    responsibility:
      "Follow guidance for culturally sensitive works. Tour routes change.",
    evidence:
      "Auckland Art Gallery Toi o Tāmaki · Gallery admission and visitor arrangements. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Use the running time of the session you book or attend.",
    participation: "Guided visit.",
    access:
      "Check public tour times, subject, language and meeting point with Auckland Art Gallery. Confirm any admission charge.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.aucklandartgallery.com/visit/tours-and-group-visits",
      sources: [
        {
          title: "Auckland Art Gallery Toi o Tāmaki · Auckland",
          url: "https://www.aucklandartgallery.com/visit/tours-and-group-visits",
          note: "Check public tour times, subject, language and meeting point with Auckland Art Gallery. Confirm any admission charge.",
        },
        {
          title: "aucklandartgallery.com · Auckland Art Gallery Toi o Tāmaki",
          url: "https://www.aucklandartgallery.com/visit/plan-your-visit",
          note: "Gallery admission and visitor arrangements.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "New Zealand",
    countrySlug: "new-zealand",
    regionSlug: "auckland",
  },
  {
    slug: "wellington-trace-a-changing-portrait-of-aotearoa-at-te-papa",
    field: "witness",
    title: "Trace a changing portrait of Aotearoa at Te Papa",
    place: "Wellington, Toi Art, Te Papa",
    summary: "A portrait can tell you where to look outside the frame.",
    kernel:
      "Choose two works in Toi Art that bring a person and a place together. Compare what each artist leaves visible behind the subject.",
    rootedness:
      "Te Papa’s art galleries sit in a national museum on Wellington’s waterfront, alongside collections of social and natural history.",
    shift: "Sometimes a portrait quietly includes a landscape.",
    humanReturn: "Which background tells you more about its sitter?",
    responsibility:
      "Displays rotate. Special exhibitions can require a separate ticket.",
    evidence:
      "Toi Art, Te Papa · Te Papa visitor information and admission. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 60 minutes for this visit.",
    participation: "Independent gallery visit.",
    access:
      "Check current Toi Art exhibitions and the museum’s visitor admission rules. Select rooms with portraits or figures.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.tepapa.govt.nz/visit/exhibitions/toi-art",
      sources: [
        {
          title: "Toi Art, Te Papa · Wellington",
          url: "https://www.tepapa.govt.nz/visit/exhibitions/toi-art",
          note: "Check current Toi Art exhibitions and the museum’s visitor admission rules. Select rooms with portraits or figures.",
        },
        {
          title: "tepapa.govt.nz · Toi Art, Te Papa",
          url: "https://www.tepapa.govt.nz/visit/plan-your-visit",
          note: "Te Papa visitor information and admission.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "New Zealand",
    countrySlug: "new-zealand",
    regionSlug: "wellington",
  },
  {
    slug: "yerevan-compare-the-influence-of-oak-in-armenian-brandy",
    field: "taste",
    title: "Compare the influence of oak in Armenian brandy",
    place: "Yerevan, ARARAT Museum",
    summary: "A barrel gives a spirit more than its colour.",
    kernel:
      "On a tasting tour, ask which samples spent different lengths of time in oak. Compare their aromas before the guide names the notes.",
    rootedness:
      "Yerevan’s brandy works bring Armenian grape growing and cellar practice into one visit above the Hrazdan gorge.",
    shift: "Aroma offers a second way to compare time in a barrel.",
    humanReturn: "Which difference remains after the glasses are set down?",
    responsibility:
      "For adults of legal drinking age. Tasting is optional and drivers should abstain.",
    evidence:
      "ARARAT Museum · Factory and production background. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Use the running time of the session you book or attend.",
    participation: "Pre-booked tasting tour.",
    access:
      "Reserve a museum tour with a tasting in your language. Confirm the drinks included and the legal age requirement.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://araratbrandy.com/en/museum/",
      sources: [
        {
          title: "ARARAT Museum · Yerevan",
          url: "https://araratbrandy.com/en/museum/",
          note: "Reserve a museum tour with a tasting in your language. Confirm the drinks included and the legal age requirement.",
        },
        {
          title: "araratbrandy.com · ARARAT Museum",
          url: "https://araratbrandy.com/en/factory/",
          note: "Factory and production background.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Armenia",
    countrySlug: "armenia",
    regionSlug: "yerevan",
  },
  {
    slug: "amsterdam-watch-an-etching-emerge-from-the-press-in-rembrandts-house",
    field: "make",
    title: "Watch an etching emerge from the press in Rembrandt’s house",
    place: "Amsterdam, Rembrandthuis",
    summary: "An etched line changes direction when it leaves the plate.",
    kernel:
      "Watch the demonstrator work ink into a plate and wipe the surface. Choose a mark near the edge and look for it on the lifted sheet.",
    rootedness:
      "In Rembrandt’s Amsterdam house the press makes a familiar image-making process visible at the scale of a worktable.",
    shift: "Printing depends as much on wiping away ink as applying it.",
    humanReturn: "Where did the ink stay after wiping?",
    responsibility:
      "Watch the demonstration. Printing your own sheet requires a separately advertised activity.",
    evidence:
      "Rembrandthuis · Museum activity calendar. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 60 minutes for this visit.",
    participation: "Watch a maker at work.",
    access:
      "Check the daily demonstration schedule and ask at entry which session covers etching.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.rembrandthuis.nl/en/activiteiten/daily-paint-or-etching-demos/",
      sources: [
        {
          title: "Rembrandthuis · Amsterdam",
          url: "https://www.rembrandthuis.nl/en/activiteiten/daily-paint-or-etching-demos/",
          note: "Check the daily demonstration schedule and ask at entry which session covers etching.",
        },
        {
          title: "rembrandthuis.nl · Rembrandthuis",
          url: "https://www.rembrandthuis.nl/nl/activiteiten/",
          note: "Museum activity calendar.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "amsterdam",
  },
  {
    slug: "sao-paulo-listen-for-the-many-voices-of-portuguese-at-estacao-da-luz",
    field: "witness",
    title: "Listen for the many voices of Portuguese at Estação da Luz",
    place: "São Paulo, Museu da Língua Portuguesa",
    summary: "Listen for a word you recognise in a voice you have never heard.",
    kernel:
      "Choose a short recording and attend to the rhythm before the vocabulary. Compare the same sounds in a second voice.",
    rootedness:
      "The Portuguese language museum occupies Estação da Luz, a point of arrival for generations of São Paulo residents.",
    shift: "An accent can carry the sound of a place across an ocean.",
    humanReturn: "Which voice stays with you on the station concourse?",
    responsibility:
      "Much of the experience depends on spoken Portuguese. Workshops run separately.",
    evidence:
      "Museu da Língua Portuguesa · The museum’s subject and permanent spaces. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 90 minutes for this visit.",
    participation: "Independent gallery visit.",
    access:
      "Reserve general admission and check the main exhibition hours and available language support.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.museudalinguaportuguesa.org.br/visite/horarios-e-ingressos/",
      sources: [
        {
          title: "Museu da Língua Portuguesa · São Paulo",
          url: "https://www.museudalinguaportuguesa.org.br/visite/horarios-e-ingressos/",
          note: "Reserve general admission and check the main exhibition hours and available language support.",
        },
        {
          title: "museudalinguaportuguesa.org.br · Museu da Língua Portuguesa",
          url: "https://www.museudalinguaportuguesa.org.br/mlp/o-museu/",
          note: "The museum’s subject and permanent spaces.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Brazil",
    countrySlug: "brazil",
    regionSlug: "sao-paulo",
  },
  {
    slug: "mexico-city-watch-couples-hold-a-pause-in-a-mexico-city-danzon",
    field: "gather",
    title: "Watch couples hold a pause in a Mexico City danzón",
    place: "Mexico City, Salón Los Ángeles",
    summary: "A pause is part of the dance at Salón Los Ángeles.",
    kernel:
      "Watch one couple from the edge of the floor. Look for the moment they stop travelling and wait for the next musical phrase.",
    rootedness:
      "In Mexico City’s Guerrero district, the salón gives danzón a regular social setting beyond a stage performance.",
    shift: "A shared pause can be the most precise step in the room.",
    humanReturn: "Who moves first when the music turns?",
    responsibility:
      "Keep the floor clear. Ask before joining a partner or taking a photograph.",
    evidence:
      "Salón Los Ángeles · City guide to the dance hall and its history. The second reference is from mexicocity.cdmx.gob.mx. Availability for a specific visit has not been confirmed.",
    duration: "Use the running time of the session you book or attend.",
    participation: "Attend a performance.",
    access:
      "Check the hall’s calendar specifically for danzón, admission and start time. Other nights feature different music.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://salonlosangeles.mx/horarios/",
      sources: [
        {
          title: "Salón Los Ángeles · Mexico City",
          url: "https://salonlosangeles.mx/horarios/",
          note: "Check the hall’s calendar specifically for danzón, admission and start time. Other nights feature different music.",
        },
        {
          title: "mexicocity.cdmx.gob.mx · Salón Los Ángeles",
          url: "https://mexicocity.cdmx.gob.mx/venues/salon-los-angeles/",
          note: "City guide to the dance hall and its history.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Mexico",
    countrySlug: "mexico",
    regionSlug: "mexico-city",
  },
  {
    slug: "melbourne-listen-for-a-single-instrument-in-a-melbourne-timber-hall",
    field: "gather",
    title: "Listen for a single instrument in a Melbourne timber hall",
    place: "Melbourne, Elisabeth Murdoch Hall",
    summary: "One unamplified note can draw the outline of a room.",
    kernel:
      "Choose a chamber performance and listen for the tail of a quiet note. Look at the timber surfaces around the stage during the break.",
    rootedness:
      "Elisabeth Murdoch Hall is the timber-lined auditorium inside Melbourne Recital Centre in Southbank.",
    shift: "A room keeps playing for a moment after the hands stop.",
    humanReturn: "How long does the last chord hang in the room?",
    responsibility:
      "The centre has multiple spaces. Amplification depends on the programme.",
    evidence:
      "Elisabeth Murdoch Hall · The centre’s different performance spaces. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Use the running time of the session you book or attend.",
    participation: "Attend a performance.",
    access:
      "Select a concert explicitly listed in Elisabeth Murdoch Hall. Confirm seating, duration and late-entry rules.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.melbournerecital.com.au/whats-on",
      sources: [
        {
          title: "Elisabeth Murdoch Hall · Melbourne",
          url: "https://www.melbournerecital.com.au/whats-on",
          note: "Select a concert explicitly listed in Elisabeth Murdoch Hall. Confirm seating, duration and late-entry rules.",
        },
        {
          title: "melbournerecital.com.au · Elisabeth Murdoch Hall",
          url: "https://www.melbournerecital.com.au/visit-us/explore-the-venue",
          note: "The centre’s different performance spaces.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Australia",
    countrySlug: "australia",
    regionSlug: "melbourne",
  },
  {
    slug: "osaka-see-osakas-sky-rebuilt-above-nakanoshima",
    field: "learn",
    title: "See Osaka’s sky rebuilt above Nakanoshima",
    place: "Osaka, Osaka Science Museum",
    summary: "The city lights can disappear in the middle of the afternoon.",
    kernel:
      "Take a seat under the dome and use the projected horizon to orient yourself. Follow a star from the edge of the screen towards its centre.",
    rootedness:
      "On Nakanoshima the science museum gives a dense river island a second sky.",
    shift: "A projected horizon can make a familiar direction feel new.",
    humanReturn: "Which direction would you face to find that star outside?",
    responsibility:
      "Programmes vary and the auditorium darkens. Check entry cutoffs before arrival.",
    evidence:
      "Osaka Science Museum · Osaka visitor information for the science museum. The second reference is from osaka-info.jp. Availability for a specific visit has not been confirmed.",
    duration: "Use the running time of the session you book or attend.",
    participation: "Planetarium screening.",
    access:
      "Choose a planetarium session and confirm language, age guidance and ticket requirements separately from exhibits.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.sci-museum.jp/planetarium/",
      sources: [
        {
          title: "Osaka Science Museum · Osaka",
          url: "https://www.sci-museum.jp/planetarium/",
          note: "Choose a planetarium session and confirm language, age guidance and ticket requirements separately from exhibits.",
        },
        {
          title: "osaka-info.jp · Osaka Science Museum",
          url: "https://osaka-info.jp/en/spot/osaka-science-museum/",
          note: "Osaka visitor information for the science museum.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "osaka",
  },
  {
    slug: "zurich-follow-a-ramp-from-enamel-panels-to-the-roof",
    field: "learn",
    title: "Follow a ramp from enamel panels to the roof in Zürich",
    place: "Zürich, Pavillon Le Corbusier",
    summary: "A ramp gives you a moving view of a building made in pieces.",
    kernel:
      "Look at a junction between metal and enamel at ground level. Follow the ramp and find the same structural rhythm beneath the roof.",
    rootedness:
      "Le Corbusier’s lakeside pavilion in Zürich assembles prefabricated elements under an independent canopy.",
    shift:
      "A roof can shade a building without following the shape of its walls.",
    humanReturn: "Where does the roof seem to float free?",
    responsibility:
      "The pavilion is closed in winter. Weather can limit upper-level access.",
    evidence:
      "Pavillon Le Corbusier · Published pavilion season and building context. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 60 minutes for this visit.",
    participation: "Exhibition visit.",
    access:
      "Plan for the announced season from 30 April to 28 November 2027. Check opening days and roof access before booking.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://pavillon-le-corbusier.ch/en/visit",
      sources: [
        {
          title: "Pavillon Le Corbusier · Zürich",
          url: "https://pavillon-le-corbusier.ch/en/visit",
          note: "Plan for the announced season from 30 April to 28 November 2027. Check opening days and roof access before booking.",
        },
        {
          title: "pavillon-le-corbusier.ch · Pavillon Le Corbusier",
          url: "https://pavillon-le-corbusier.ch/en",
          note: "Published pavilion season and building context.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Switzerland",
    countrySlug: "switzerland",
    regionSlug: "zurich",
  },
  {
    slug: "lausanne-trace-a-material-through-a-swiss-design-display",
    field: "learn",
    title: "Trace a material through a Swiss design display in Lausanne",
    place: "Lausanne, mudac",
    summary: "Try reading a design exhibition one material at a time.",
    kernel:
      "Pick a material in the current display and find two ways of joining it to something else. Look for seams before reading the labels.",
    rootedness:
      "Lausanne’s mudac brings everyday objects into the Plateforme 10 arts district beside the station.",
    shift:
      "A small fastening can reveal how long an object was intended to last.",
    humanReturn: "Which join would make repair easier?",
    responsibility:
      "The collection catalogue extends beyond objects currently on view.",
    evidence:
      "mudac · Collection scope beyond the current exhibition. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 75 minutes for this visit.",
    participation: "Exhibition visit.",
    access:
      "Check mudac’s practical information and current exhibition dates. Choose a display that suits the comparison.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://mudac.ch/en/practical-information/",
      sources: [
        {
          title: "mudac · Lausanne",
          url: "https://mudac.ch/en/practical-information/",
          note: "Check mudac’s practical information and current exhibition dates. Choose a display that suits the comparison.",
        },
        {
          title: "mudac.ch · mudac",
          url: "https://mudac.ch/collection/?=https%3A%2F%2Fmudac.ch%2Farticle%2Fdesign-design%2F",
          note: "Collection scope beyond the current exhibition.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Switzerland",
    countrySlug: "switzerland",
    regionSlug: "lausanne",
  },
  {
    slug: "stockholm-watch-hot-glass-take-shape-at-skansen",
    field: "make",
    title: "Watch hot glass take shape at Skansen",
    place: "Stockholm, Stockholms Glasbruk, Skansen",
    summary: "Watch for the moment a glowing shape starts to sag.",
    kernel:
      "Follow the rhythm of turning and reheating from the visitor area. Notice when a second pair of hands enters the process.",
    rootedness:
      "At Skansen, Stockholm’s glassworks keeps a hot workshop within a museum of buildings and trades.",
    shift: "Keeping glass still in one shape takes constant movement.",
    humanReturn: "Which movement keeps the glass centred?",
    responsibility:
      "Public viewing depends on production. Stay behind barriers and never handle tools without instruction.",
    evidence:
      "Stockholms Glasbruk, Skansen · Glassworks opening and public viewing arrangements. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 45 minutes for this visit.",
    participation: "Watch a maker at work.",
    access:
      "Confirm working hours for Stockholms Glasbruk and Skansen admission. Request a separate quote in advance for a practical session.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.skansen.se/en/corporate-services/experiences-tours-and-hands-on-aktivities/try-glass-blowing/",
      sources: [
        {
          title: "Stockholms Glasbruk, Skansen · Stockholm",
          url: "https://www.skansen.se/en/corporate-services/experiences-tours-and-hands-on-aktivities/try-glass-blowing/",
          note: "Confirm working hours for Stockholms Glasbruk and Skansen admission. Request a separate quote in advance for a practical session.",
        },
        {
          title: "skansen.se · Stockholms Glasbruk, Skansen",
          url: "https://www.skansen.se/en/plan-your-visit/shops/stockholms-glassworks/",
          note: "Glassworks opening and public viewing arrangements.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Sweden",
    countrySlug: "sweden",
    regionSlug: "stockholm",
  },
  {
    slug: "toronto-read-a-toronto-shoe-display-from-the-sole-up",
    field: "learn",
    title: "Read a Toronto shoe display from the sole up",
    place: "Toronto, Bata Shoe Museum",
    summary: "A worn sole is a small record of a journey.",
    kernel:
      "Begin with footwear made for two different surfaces. Look at the join between sole and upper before reading where each pair was made.",
    rootedness:
      "Toronto’s Bata Shoe Museum uses footwear to tell histories of climate, work and social life in All About Shoes.",
    shift: "A shoe is also a record of the surface it was built for.",
    humanReturn: "Which shoe tells you most about the ground beneath it?",
    responsibility:
      "Handle only materials explicitly offered for touching. Individual objects rotate.",
    evidence:
      "Bata Shoe Museum · All About Shoes exhibition overview. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 60 minutes for this visit.",
    participation: "Exhibition visit.",
    access:
      "Check exhibition availability and general entry hours. Start in All About Shoes.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://batashoemuseum.ca/visit-us/",
      sources: [
        {
          title: "Bata Shoe Museum · Toronto",
          url: "https://batashoemuseum.ca/visit-us/",
          note: "Check exhibition availability and general entry hours. Start in All About Shoes.",
        },
        {
          title: "batashoemuseum.ca · Bata Shoe Museum",
          url: "https://batashoemuseum.ca/allaboutshoes/",
          note: "All About Shoes exhibition overview.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Canada",
    countrySlug: "canada",
    regionSlug: "toronto",
  },
  {
    slug: "philadelphia-trace-a-philadelphia-mosaic-from-alley-to-garden",
    field: "witness",
    title: "Trace a Philadelphia mosaic from alley to garden",
    place: "Philadelphia, Philadelphia’s Magic Gardens",
    summary: "A fragment of mirror can pull a whole street into a wall.",
    kernel:
      "From the public entrance, follow a band of tile into the garden. Move a step sideways and see what replaces your reflection.",
    rootedness:
      "Philadelphia’s Magic Gardens extends Isaiah Zagar’s mosaic work through an interior and an outdoor site on South Street.",
    shift: "A fragment of the street moves with you through the garden.",
    humanReturn: "Where does the wall become a view of the street?",
    responsibility:
      "Uneven surfaces and tight passages require care. Keep clear of neighbours’ property.",
    evidence:
      "Philadelphia’s Magic Gardens · Opening times and admission arrangements. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 45 minutes for this visit.",
    participation: "Independent gallery visit.",
    access:
      "Reserve timed general admission and check weather and accessible routes before visiting.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.phillymagicgardens.org/hours-and-admission/general-admission-tickets/",
      sources: [
        {
          title: "Philadelphia’s Magic Gardens · Philadelphia",
          url: "https://www.phillymagicgardens.org/hours-and-admission/general-admission-tickets/",
          note: "Reserve timed general admission and check weather and accessible routes before visiting.",
        },
        {
          title: "phillymagicgardens.org · Philadelphia’s Magic Gardens",
          url: "https://www.phillymagicgardens.org/hours-and-admission/",
          note: "Opening times and admission arrangements.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "philadelphia",
  },
  {
    slug: "gothenburg-hear-an-opera-by-the-water",
    field: "gather",
    title: "Hear an opera by the water in Gothenburg",
    place: "Gothenburg, GöteborgsOperan",
    summary: "The harbour is still in view a few minutes before the overture.",
    kernel:
      "Approach the opera house along the water. Once seated, pick out the first instrument that answers a singer.",
    rootedness:
      "GöteborgsOperan faces the working river that shaped Gothenburg. Its main stage turns the waterfront into an evening destination.",
    shift: "The river gives the walk out of the auditorium its own acoustics.",
    humanReturn: "Which sound from the score can you recall on the quay?",
    responsibility:
      "The Magic Flute is a dated example through 21 January 2027. No backstage visit is included.",
    evidence:
      "GöteborgsOperan · The opera house performance calendar. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Use the running time of the session you book or attend.",
    participation: "Attend a performance.",
    access:
      "Choose a Main Stage opera in the current calendar. Check performance language, surtitles and running time before booking.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.opera.se/en/what-s-on/season-2026-2027/die-zauberflote/",
      sources: [
        {
          title: "GöteborgsOperan · Gothenburg",
          url: "https://www.opera.se/en/what-s-on/season-2026-2027/die-zauberflote/",
          note: "Choose a Main Stage opera in the current calendar. Check performance language, surtitles and running time before booking.",
        },
        {
          title: "opera.se · GöteborgsOperan",
          url: "https://www.opera.se/en/what-s-on/calendar/",
          note: "The opera house performance calendar.",
        },
      ],
      reviewBy: "2027-01-19",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Sweden",
    countrySlug: "sweden",
    regionSlug: "gothenburg",
  },
  {
    slug: "bucharest-read-a-regional-house-through-the-shade-of-its-porch",
    field: "witness",
    title: "Read a regional house through the shade of its porch in Bucharest",
    place: "Bucharest, Muzeul Național al Satului",
    summary: "Look at the space between the front door and the weather.",
    kernel:
      "Compare two porches on the outdoor route. Note the depth of shade, the height of the step and the direction the entrance faces.",
    rootedness:
      "Bucharest’s Village Museum gathers buildings from different parts of Romania beside Herăstrău Lake.",
    shift: "The edge of a house can be a room in its own right.",
    humanReturn: "Which porch would work best in heavy rain?",
    responsibility:
      "Use the public paths. Some interiors remain closed even when the grounds are open.",
    evidence:
      "Muzeul Național al Satului · Buildings and areas of the outdoor collection. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 90 minutes for this visit.",
    participation: "Independent gallery visit.",
    access:
      "Check the open-air museum calendar and ask which regional buildings are accessible that day.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://muzeul-satului.ro/acces-muzeu/program-muzeu/",
      sources: [
        {
          title: "Muzeul Național al Satului · Bucharest",
          url: "https://muzeul-satului.ro/acces-muzeu/program-muzeu/",
          note: "Check the open-air museum calendar and ask which regional buildings are accessible that day.",
        },
        {
          title: "muzeul-satului.ro · Muzeul Național al Satului",
          url: "https://muzeul-satului.ro/ce-pot-vedea/",
          note: "Buildings and areas of the outdoor collection.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Romania",
    countrySlug: "romania",
    regionSlug: "bucharest",
  },
  {
    slug: "dubai-cross-dubai-creek-on-a-shared-wooden-abra",
    field: "move",
    title: "Cross Dubai Creek on a shared wooden abra",
    place: "Dubai, Dubai Creek",
    summary:
      "The crossing is short enough to follow one shopfront until it becomes a thin line.",
    kernel:
      "Join the queue at a public abra station. Watch the bow turn into the creek and the opposite bank slide into view.",
    rootedness:
      "Shared wooden abras connect the old commercial shores of Bur Dubai and Deira alongside newer marine services.",
    shift:
      "The shortest route through an old trading district still runs over water.",
    humanReturn: "Which bank seems busier from midstream?",
    responsibility:
      "Board when directed and remain seated. Private charters have different fares.",
    evidence:
      "Dubai Creek · Traditional abra service and fares. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 20 minutes for this visit.",
    participation: "Passenger journey.",
    access:
      "Use the RTA map to select a traditional motorised abra crossing. Confirm fare and destination at the landing.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://rta.ae/wps/portal/rta/ae/public-transport/marine/about-marine",
      sources: [
        {
          title: "Dubai Creek · Dubai",
          url: "https://rta.ae/wps/portal/rta/ae/public-transport/marine/about-marine",
          note: "Use the RTA map to select a traditional motorised abra crossing. Confirm fare and destination at the landing.",
        },
        {
          title: "rta.ae · Dubai Creek",
          url: "https://rta.ae/wps/portal/rta/ae/home/promotion/dubai-creek-abra",
          note: "Traditional abra service and fares.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United Arab Emirates",
    countrySlug: "united-arab-emirates",
    regionSlug: "dubai",
  },
  {
    slug: "sapporo-compare-a-historic-sapporo-recipe-with-a-modern-pour",
    field: "taste",
    title: "Compare a historic Sapporo recipe with a modern pour",
    place: "Sapporo, Sapporo Beer Museum",
    summary: "Two pours give a brewing timeline a flavour.",
    kernel:
      "Read the early brewing displays before the tasting. Compare the aroma and finish of the historical reconstruction with the modern beer if both are offered.",
    rootedness:
      "Sapporo’s museum traces the place of beer in Hokkaido’s industrial development.",
    shift: "A recipe gives the history of a brewery a second form of evidence.",
    humanReturn: "Which difference would you notice without seeing the labels?",
    responsibility:
      "Alcohol is restricted to people aged 20 or older in Japan. Drivers should choose a non-alcoholic option.",
    evidence:
      "Sapporo Beer Museum · Black Label tour reservation conditions. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Use the running time of the session you book or attend.",
    participation: "Pre-booked tasting tour.",
    access:
      "Check the Black Label tour reservation calendar for the two pours and language. Standard museum admission excludes the tasting.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.sapporobeer.jp/english/brewery/s_museum/",
      sources: [
        {
          title: "Sapporo Beer Museum · Sapporo",
          url: "https://www.sapporobeer.jp/english/brewery/s_museum/",
          note: "Check the Black Label tour reservation calendar for the two pours and language. Standard museum admission excludes the tasting.",
        },
        {
          title: "sapporobeer.jp · Sapporo Beer Museum",
          url: "https://www.sapporobeer.jp/brewery/s_museum/reservation02/",
          note: "Black Label tour reservation conditions.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "sapporo",
  },
  {
    slug: "vancouver-cross-false-creek-on-a-small-passenger-ferry",
    field: "move",
    title: "Cross False Creek on a small passenger ferry",
    place: "Vancouver, False Creek Ferries",
    summary:
      "Vancouver’s towers seem to change neighbours on a short ferry ride.",
    kernel:
      "Pick a pair of towers above False Creek. Watch the gap between them close as the boat crosses towards Granville Island.",
    rootedness:
      "The small passenger ferries connect docks around a former industrial inlet with a winding shoreline.",
    shift: "The inlet turns two distant streets into neighbours.",
    humanReturn: "Trace the longer walking route from the dock.",
    responsibility:
      "Dock gradients vary with tides. Ask about mobility aids and bicycle capacity before travelling.",
    evidence:
      "False Creek Ferries · Ferry ticket types and fares. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 30 minutes for this visit.",
    participation: "Passenger journey.",
    access:
      "Check False Creek Ferries’ stop map, current tickets and final departure. Confirm the correct operator at the pier.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://granvilleislandferries.bc.ca/plan-your-trip/",
      sources: [
        {
          title: "False Creek Ferries · Vancouver",
          url: "https://granvilleislandferries.bc.ca/plan-your-trip/",
          note: "Check False Creek Ferries’ stop map, current tickets and final departure. Confirm the correct operator at the pier.",
        },
        {
          title: "granvilleislandferries.bc.ca · False Creek Ferries",
          url: "https://granvilleislandferries.bc.ca/tickets/",
          note: "Ferry ticket types and fares.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Canada",
    countrySlug: "canada",
    regionSlug: "vancouver",
  },
  {
    slug: "taipei-watch-the-river-meet-a-reed-bed-at-guandu",
    field: "nature",
    title: "Watch the river meet a reed bed at Guandu",
    place: "Taipei, Guandu Nature Park",
    summary: "A line of reeds can divide two very different kinds of water.",
    kernel:
      "Begin at an open observation point and compare still pools with channels nearer the river. Wait for a bird to cross the boundary.",
    rootedness:
      "Guandu lies near the meeting of two rivers on the edge of Taipei, where tidal water and freshwater habitats sit close together.",
    shift: "A reed bed can draw a boundary without stopping the flow.",
    humanReturn: "Which patch of water shows the wind first?",
    responsibility:
      "Do not enter habitat management areas or use recorded calls. Bird numbers change with the tide.",
    evidence:
      "Guandu Nature Park · The park’s wetland setting. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 90 minutes for this visit.",
    participation: "Independent nature walk.",
    access:
      "Check the park’s admission times and open observation areas. Bring binoculars if available.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://gd-park.org.tw/en/guide/432",
      sources: [
        {
          title: "Guandu Nature Park · Taipei",
          url: "https://gd-park.org.tw/en/guide/432",
          note: "Check the park’s admission times and open observation areas. Bring binoculars if available.",
        },
        {
          title: "gd-park.org.tw · Guandu Nature Park",
          url: "https://gd-park.org.tw/en/introduction",
          note: "The park’s wetland setting.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Taiwan",
    countrySlug: "taiwan",
    regionSlug: "taipei",
  },
  {
    slug: "wellington-follow-the-cool-gullies-of-wellington-botanic-garden",
    field: "restore",
    title: "Follow the cool gullies of Wellington Botanic Garden",
    place: "Wellington, Wellington Botanic Garden ki Paekākā",
    summary: "A few turns can put a hillside between you and the city.",
    kernel:
      "Follow a signed descent through the botanic garden. Stop in a shaded gully and compare the air with the open slope above.",
    rootedness:
      "Wellington’s hills give the garden a succession of small climates between the cable car and the city.",
    shift: "A sheltered hollow has its own version of Wellington weather.",
    humanReturn: "Where do you first hear running water?",
    responsibility:
      "Some routes are steep or stepped. Choose a suitable path before descending.",
    evidence:
      "Wellington Botanic Garden ki Paekākā · Garden route map and entrances. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 60 minutes for this visit.",
    participation: "Independent visit.",
    access:
      "Use the garden map to choose an open downhill path and confirm the exit for your return into town.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://wellingtongardens.nz/our-gardens/wellington-botanic-garden-ki-paekaka",
      sources: [
        {
          title: "Wellington Botanic Garden ki Paekākā · Wellington",
          url: "https://wellingtongardens.nz/our-gardens/wellington-botanic-garden-ki-paekaka",
          note: "Use the garden map to choose an open downhill path and confirm the exit for your return into town.",
        },
        {
          title: "wellingtongardens.nz · Wellington Botanic Garden ki Paekākā",
          url: "https://wellingtongardens.nz/assets/botanic-garden-map-brochure-WEB.pdf#page=3",
          note: "Garden route map and entrances.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "New Zealand",
    countrySlug: "new-zealand",
    regionSlug: "wellington",
  },
  {
    slug: "edinburgh-follow-edinburghs-rock-garden-to-the-water",
    field: "nature",
    title: "Follow Edinburgh’s rock garden to the water",
    place: "Edinburgh, Royal Botanic Garden Edinburgh",
    summary:
      "A rock garden makes a small climb feel like a change of latitude.",
    kernel:
      "Follow a path between planted outcrops and compare low cushions of foliage with the taller planting near water.",
    rootedness:
      "Edinburgh’s botanic garden grows plants from different mountain regions within walking distance of its pond.",
    shift: "A crevice between stones can hold a miniature growing season.",
    humanReturn: "Which plants shelter on the shaded side of a stone?",
    responsibility:
      "Works can alter paths. Stay off the beds and expect seasonal changes in colour.",
    evidence:
      "Royal Botanic Garden Edinburgh · Current garden access and closures. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 60 minutes for this visit.",
    participation: "Independent nature walk.",
    access:
      "Check the garden’s current closure map and choose an open route through the rock garden and towards the pond.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.rbge.org.uk/edinburgh/",
      sources: [
        {
          title: "Royal Botanic Garden Edinburgh · Edinburgh",
          url: "https://www.rbge.org.uk/edinburgh/",
          note: "Check the garden’s current closure map and choose an open route through the rock garden and towards the pond.",
        },
        {
          title: "rbge.org.uk · Royal Botanic Garden Edinburgh",
          url: "https://www.rbge.org.uk/visit/royal-botanic-garden-edinburgh/during-your-visit/",
          note: "Current garden access and closures.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "edinburgh",
  },
  {
    slug: "munich-walk-from-alpine-beds-to-the-munich-glasshouses",
    field: "restore",
    title: "Walk from alpine beds to the Munich glasshouses",
    place: "Munich, Botanischer Garten München-Nymphenburg",
    summary:
      "A door can mark a more dramatic change of climate than a long walk.",
    kernel:
      "Compare leaves on the outdoor route with those just inside an open glasshouse. Notice the size and surface of each.",
    rootedness:
      "Munich’s Nymphenburg garden brings outdoor collections and heated growing environments together west of the city centre.",
    shift: "A change of air is written into the shape of a leaf.",
    humanReturn: "Which leaf would shed water fastest?",
    responsibility:
      "Seasonal restrictions affect alpine beds. Expect humidity and wet floors indoors.",
    evidence:
      "Botanischer Garten München-Nymphenburg · The garden’s glasshouse collections. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 75 minutes for this visit.",
    participation: "Independent visit.",
    access:
      "Check grounds and glasshouse hours separately and choose the open houses before setting out.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://botmuc.snsb.de/oeffnungszeiten-und-tickets/",
      sources: [
        {
          title: "Botanischer Garten München-Nymphenburg · Munich",
          url: "https://botmuc.snsb.de/oeffnungszeiten-und-tickets/",
          note: "Check grounds and glasshouse hours separately and choose the open houses before setting out.",
        },
        {
          title: "botmuc.snsb.de · Botanischer Garten München-Nymphenburg",
          url: "https://botmuc.snsb.de/gewaechshaeuser/",
          note: "The garden’s glasshouse collections.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "munich",
  },
  {
    slug: "dubai-look-for-feeding-waders-from-dubais-flamingo-hide",
    field: "nature",
    title: "Look for feeding waders from Dubai’s Flamingo Hide",
    place: "Dubai, Ras Al Khor Wildlife Sanctuary",
    summary:
      "The most revealing part of a flamingo can be the end of its bill.",
    kernel:
      "From the hide, follow one bird feeding with its head down. Compare the movement of its feet with the sweep of the bill.",
    rootedness:
      "Ras Al Khor brings tidal feeding grounds close to the built edge of Dubai Creek.",
    shift:
      "A still-looking flock contains dozens of different feeding rhythms.",
    humanReturn: "How much of the flock is feeding at once?",
    responsibility:
      "Respect viewing limits and stay inside authorised areas. Feeding activity and sightings vary.",
    evidence:
      "Ras Al Khor Wildlife Sanctuary · Sanctuary viewing rules and access. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 60 minutes for this visit.",
    participation: "Birdwatching from a hide.",
    access:
      "Use Dubai Municipality’s booking page and confirm the Flamingo Hide is open. Leave the Mangrove Hide out of the route.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.dm.gov.ae/dubai-protected-areas/book-a-visit/",
      sources: [
        {
          title: "Ras Al Khor Wildlife Sanctuary · Dubai",
          url: "https://www.dm.gov.ae/dubai-protected-areas/book-a-visit/",
          note: "Use Dubai Municipality’s booking page and confirm the Flamingo Hide is open. Leave the Mangrove Hide out of the route.",
        },
        {
          title: "dm.gov.ae · Ras Al Khor Wildlife Sanctuary",
          url: "https://www.dm.gov.ae/dubai-protected-areas/plan-your-visit/",
          note: "Sanctuary viewing rules and access.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United Arab Emirates",
    countrySlug: "united-arab-emirates",
    regionSlug: "dubai",
  },
  {
    slug: "portland-pause-over-tea-in-a-portland-chinese-courtyard",
    field: "restore",
    title: "Pause over tea in a Portland Chinese courtyard",
    place: "Portland, Lan Su Chinese Garden",
    summary: "Tea gives you a reason to watch one courtyard for longer.",
    kernel:
      "Choose a seat looking towards the water. Follow a roof edge to its reflection and wait for the surface to move.",
    rootedness:
      "Lan Su brings the enclosed garden tradition of Suzhou to a city block in Portland’s Old Town.",
    shift: "A moving reflection gives a small garden another dimension.",
    humanReturn: "Which part of the garden appears twice?",
    responsibility:
      "Tea costs extra. A particular table or a rainy afternoon cannot be reserved.",
    evidence:
      "Lan Su Chinese Garden · Garden entry and visitor questions. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 75 minutes for this visit.",
    participation: "Garden visit with optional tea.",
    access:
      "Check Yun Shui Teahouse service times and garden entry separately. Allow for a wait at busy times.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://lansugarden.org/shop-dine/yun-shui-teahouse/",
      sources: [
        {
          title: "Lan Su Chinese Garden · Portland",
          url: "https://lansugarden.org/shop-dine/yun-shui-teahouse/",
          note: "Check Yun Shui Teahouse service times and garden entry separately. Allow for a wait at busy times.",
        },
        {
          title: "lansugarden.org · Lan Su Chinese Garden",
          url: "https://lansugarden.org/visit/faq/",
          note: "Garden entry and visitor questions.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "portland",
  },
  {
    slug: "berlin-spend-lunch-in-the-berlin-philharmonie-foyer",
    field: "gather",
    title: "Spend lunch in the Berlin Philharmonie foyer",
    place: "Berlin, Philharmonie Berlin",
    summary:
      "A foyer built for arrivals becomes the concert room at lunchtime.",
    kernel:
      "Arrive early enough to find a permitted listening spot. Notice how the players organise themselves in the open space before the first note.",
    rootedness:
      "Berlin’s Philharmonie brings chamber music into the circulation space outside the main auditorium on selected Wednesdays.",
    shift:
      "A room meant for passing through can hold an audience perfectly still.",
    humanReturn: "Where would you usually walk through this room?",
    responsibility:
      "Places cannot be reserved. Leave stairs and circulation routes clear.",
    evidence:
      "Philharmonie Berlin · Lunch concert capacity and admission rules. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Use the running time of the session you book or attend.",
    participation: "Attend a performance.",
    access:
      "Check the Wednesday lunch schedule. The 20 January 2027 listing is one example. Arrive early for free entry subject to capacity.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.berliner-philharmoniker.de/en/concert/calendar/57093/",
      sources: [
        {
          title: "Philharmonie Berlin · Berlin",
          url: "https://www.berliner-philharmoniker.de/en/concert/calendar/57093/",
          note: "Check the Wednesday lunch schedule. The 20 January 2027 listing is one example. Arrive early for free entry subject to capacity.",
        },
        {
          title: "berliner-philharmoniker.de · Philharmonie Berlin",
          url: "https://www.berliner-philharmoniker.de/konzerte/lunchkonzerte/",
          note: "Lunch concert capacity and admission rules.",
        },
      ],
      reviewBy: "2027-01-19",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "berlin",
  },
  {
    slug: "dresden-walk-through-the-dresden-opera-foyers-on-a-guided-visit",
    field: "witness",
    title: "Walk through the Dresden opera foyers on a guided visit",
    place: "Dresden, Semperoper",
    summary: "The approach to a seat can be a performance in itself.",
    kernel:
      "Follow the guide up the stairs and look back at the landing. Find the point where a ceiling painting first comes into full view.",
    rootedness:
      "The Semperoper gives Dresden’s public square an elaborate interior sequence of stairs, foyers and doors.",
    shift: "The stairs reveal the theatre in a carefully timed sequence.",
    humanReturn: "Which surface looked like stone from a distance?",
    responsibility:
      "Rehearsals can change the route. A tour ticket does not admit you to a performance.",
    evidence:
      "Semperoper · Opera house visitor hours. The second reference is from semperoper.de. Availability for a specific visit has not been confirmed.",
    duration: "Use the running time of the session you book or attend.",
    participation: "Guided visit.",
    access:
      "Reserve an English tour through the Semperoper visitor service. Check the meeting point on your confirmation.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.semperoper-erleben.de/guided-tour-in-english-2026?date=2026-01-16",
      sources: [
        {
          title: "Semperoper · Dresden",
          url: "https://www.semperoper-erleben.de/guided-tour-in-english-2026?date=2026-01-16",
          note: "Reserve an English tour through the Semperoper visitor service. Check the meeting point on your confirmation.",
        },
        {
          title: "semperoper.de · Semperoper",
          url: "https://www.semperoper.de/ihr-besuch/oeffnungszeiten-anfahrt.html",
          note: "Opera house visitor hours.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "dresden",
  },
  {
    slug: "dresden-read-dresdens-glass-factory-after-the-last-car",
    field: "learn",
    title: "Read Dresden’s glass factory after the last car",
    place: "Dresden, Gläserne Manufaktur",
    summary:
      "A factory can keep the shape of a production line after the last car leaves.",
    kernel:
      "Follow the basic tour and look for the path a body would have taken through the hall. Ask which parts of the floor have changed use.",
    rootedness:
      "Dresden’s glass factory made industrial work visible from the edge of the city’s Großer Garten.",
    shift:
      "An empty production space still shows how work once moved through it.",
    humanReturn: "Which surfaces were intended for visitors to see?",
    responsibility:
      "The photograph records the factory interior. Vehicle assembly is no longer the attraction.",
    evidence:
      "Gläserne Manufaktur · Opening calendar and holiday closure. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Use the running time of the session you book or attend.",
    participation: "Guided visit.",
    access:
      "Book the Dresden Basic Tour and check visitor hours at the Gläserne Manufaktur. Confirm language at checkout. The visitor centre lists a closure from 24 December 2026 to 15 January 2027.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.glaesernemanufaktur.de/de/besuchserlebnis/fuehrungen-erlebnisse-im-ueberblick/basic-tour.html",
      sources: [
        {
          title: "Gläserne Manufaktur · Dresden",
          url: "https://www.glaesernemanufaktur.de/de/besuchserlebnis/fuehrungen-erlebnisse-im-ueberblick/basic-tour.html",
          note: "Book the Dresden Basic Tour and check visitor hours at the Gläserne Manufaktur. Confirm language at checkout. The visitor centre lists a closure from 24 December 2026 to 15 January 2027.",
        },
        {
          title: "glaesernemanufaktur.de · Gläserne Manufaktur",
          url: "https://www.glaesernemanufaktur.de/en/visit/your-visit/opening.html",
          note: "Opening calendar and holiday closure.",
        },
      ],
      reviewBy: "2027-01-19",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "dresden",
  },
  {
    slug: "gothenburg-climb-through-the-levels-of-an-indoor-rainforest",
    field: "nature",
    title: "Climb through the levels of an indoor rainforest in Gothenburg",
    place: "Gothenburg, Universeum",
    summary: "The same tree looks different from the height of its leaves.",
    kernel:
      "Take the public route between rainforest levels. Choose a trunk near the lower path and look for the branches it supports from higher up.",
    rootedness:
      "Universeum builds a vertical habitat inside Gothenburg where visitors can compare shade, heat and foliage at different heights.",
    shift: "The canopy is another level of the habitat beneath it.",
    humanReturn: "Where does the ground disappear from view?",
    responsibility:
      "Expect heat and humidity. Keep away from animals and never count on a particular sighting.",
    evidence:
      "Universeum · Daily opening hours for Universeum. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 90 minutes for this visit.",
    participation: "Independent nature walk.",
    access:
      "Check Universeum opening times and rainforest route access before booking admission.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.universeum.se/en/whats-happening/exhibitions/rainforest",
      sources: [
        {
          title: "Universeum · Gothenburg",
          url: "https://www.universeum.se/en/whats-happening/exhibitions/rainforest",
          note: "Check Universeum opening times and rainforest route access before booking admission.",
        },
        {
          title: "universeum.se · Universeum",
          url: "https://www.universeum.se/en/visit/opening-hours",
          note: "Daily opening hours for Universeum.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Sweden",
    countrySlug: "sweden",
    regionSlug: "gothenburg",
  },
  {
    slug: "vilnius-read-the-staircase-as-part-of-a-vilnius-exhibition",
    field: "learn",
    title: "Read the staircase as part of a Vilnius exhibition",
    place: "Vilnius, MO Museum",
    summary: "A staircase can choreograph an exhibition before you see a work.",
    kernel:
      "Look up the spiral from the entrance and follow its curve to the next public level. Look down to see how the foyer has changed shape.",
    rootedness:
      "The MO Museum’s angular exterior in Vilnius gives way to a dark curved staircase linking its public spaces.",
    shift: "A turn in the stairs can frame a room as neatly as a doorway.",
    humanReturn:
      "Where does the building first direct your gaze towards the art?",
    responsibility:
      "Stay within open galleries and use the lift route where needed.",
    evidence:
      "MO Museum · Architectural design of MO Museum. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 60 minutes for this visit.",
    participation: "Exhibition visit.",
    access:
      "Check current exhibitions and access during installation periods before choosing a ticket.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://mo.lt/en/for-your-visit/",
      sources: [
        {
          title: "MO Museum · Vilnius",
          url: "https://mo.lt/en/for-your-visit/",
          note: "Check current exhibitions and access during installation periods before choosing a ticket.",
        },
        {
          title: "mo.lt · MO Museum",
          url: "https://mo.lt/ekskursijos/architektura/",
          note: "Architectural design of MO Museum.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Lithuania",
    countrySlug: "lithuania",
    regionSlug: "vilnius",
  },
  {
    slug: "baltimore-look-for-the-change-from-brick-to-mosaic-at-baltimores-visionary-museum",
    field: "witness",
    title:
      "Look for the change from brick to mosaic at Baltimore’s visionary museum",
    place: "Baltimore, American Visionary Art Museum",
    summary:
      "Watch what happens when brick gives way to pieces of reflected sky.",
    kernel:
      "Walk the public approach and look for changes in the scale of the surfaces. Move sideways beside a mirrored section and follow a single patch of colour.",
    rootedness:
      "Baltimore’s American Visionary Art Museum gives its exterior much of the material variety found in work by self-taught artists inside.",
    shift: "The street becomes part of a mirrored surface for an instant.",
    humanReturn:
      "Which detail can you still see from the other side of the street?",
    responsibility:
      "Leave mosaics untouched and check which buildings are open. Installations can change.",
    evidence:
      "American Visionary Art Museum · Public museum campus and sculpture setting. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 75 minutes for this visit.",
    participation: "Independent gallery visit.",
    access:
      "Check campus hours and museum admission. Start outside before entering the galleries.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.avam.org/visit",
      sources: [
        {
          title: "American Visionary Art Museum · Baltimore",
          url: "https://www.avam.org/visit",
          note: "Check campus hours and museum admission. Start outside before entering the galleries.",
        },
        {
          title: "avam.org · American Visionary Art Museum",
          url: "https://www.avam.org/art/leroy-e.-hoffberger-shining-youth%2Fshining-walls-mosaics",
          note: "Public museum campus and sculpture setting.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "baltimore",
  },
  {
    slug: "baltimore-step-between-the-decks-of-uss-constellation",
    field: "move",
    title: "Step between the decks of USS Constellation",
    place: "Baltimore, Historic Ships, USS Constellation",
    summary: "A few steps below deck can change your sense of a ship’s size.",
    kernel:
      "Compare the open span above with the headroom below. Follow the line of a mast through the accessible decks.",
    rootedness:
      "USS Constellation sits in Baltimore’s Inner Harbor, where a sailing warship can be read against the buildings on shore.",
    shift: "The deck above your head suddenly has a weight of its own.",
    humanReturn: "Which jobs would have required the most room?",
    responsibility:
      "The ship remains moored. Steep ladders, low beams and closed decks can limit access.",
    evidence:
      "Historic Ships, USS Constellation · Visitor arrangements for the historic fleet. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 60 minutes for this visit.",
    participation: "Moored ship visit.",
    access:
      "Check Historic Ships’ daily vessel list before buying admission and confirm the Constellation boarding point.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://historicships.org/visit/tickets",
      sources: [
        {
          title: "Historic Ships, USS Constellation · Baltimore",
          url: "https://historicships.org/visit/tickets",
          note: "Check Historic Ships’ daily vessel list before buying admission and confirm the Constellation boarding point.",
        },
        {
          title: "historicships.org · Historic Ships, USS Constellation",
          url: "https://historicships.org/visit",
          note: "Visitor arrangements for the historic fleet.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "baltimore",
  },
  {
    slug: "baltimore-see-baltimores-inner-harbour-from-a-water-taxi",
    field: "move",
    title: "See Baltimore’s inner harbour from a water taxi",
    place: "Baltimore, Baltimore Water Taxi",
    summary:
      "The water cuts straight across several bends in Baltimore’s street grid.",
    kernel:
      "Choose two active landings and trace the shore between them before boarding. Look back for the rooflines hidden behind the first row of piers.",
    rootedness:
      "Baltimore’s former working waterfront makes more sense from the harbour that connected its wharves.",
    shift: "The water gives the harbour a different street plan.",
    humanReturn: "How many corners did the boat save you?",
    responsibility:
      "The free commuter service has a different network. Weather may suspend crossings.",
    evidence:
      "Baltimore Water Taxi · Operating routes and seasonal service. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 30 minutes for this visit.",
    participation: "Passenger journey.",
    access:
      "Check the seasonal Water Taxi route, fare and return sailing. Choose an operating day before travelling.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.baltimorewatertaxi.com/faq",
      sources: [
        {
          title: "Baltimore Water Taxi · Baltimore",
          url: "https://www.baltimorewatertaxi.com/faq",
          note: "Check the seasonal Water Taxi route, fare and return sailing. Choose an operating day before travelling.",
        },
        {
          title: "baltimorewatertaxi.com · Baltimore Water Taxi",
          url: "https://www.baltimorewatertaxi.com/water-taxi",
          note: "Operating routes and seasonal service.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "baltimore",
  },
  {
    slug: "guadalajara-hear-the-jalisco-orchestra-from-the-horseshoe-of-the-degollado",
    field: "gather",
    title: "Hear the Jalisco orchestra from the horseshoe of the Degollado",
    place: "Guadalajara, Teatro Degollado",
    summary: "Look round the horseshoe before the orchestra tunes.",
    kernel:
      "Find the curved tiers and listen as the players settle on a shared pitch. Follow one woodwind voice into the first movement.",
    rootedness:
      "Teatro Degollado places the Jalisco orchestra in a historic theatre facing Guadalajara’s central plazas.",
    shift: "The shape of the room brings the audience into view of itself.",
    humanReturn: "Which section sounds closest from your seat?",
    responsibility:
      "Other dates use different venues. Observe late seating and recording rules.",
    evidence:
      "Teatro Degollado · Orchestra listings and programme changes. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Use the running time of the session you book or attend.",
    participation: "Attend a performance.",
    access:
      "Select a concert naming Teatro Degollado in the orchestra calendar. Confirm tickets, time and entrance on the event page.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://ofj.com.mx/teatro-degollado/",
      sources: [
        {
          title: "Teatro Degollado · Guadalajara",
          url: "https://ofj.com.mx/teatro-degollado/",
          note: "Select a concert naming Teatro Degollado in the orchestra calendar. Confirm tickets, time and entrance on the event page.",
        },
        {
          title: "ofj.com.mx · Teatro Degollado",
          url: "https://www.ofj.com.mx/",
          note: "Orchestra listings and programme changes.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Mexico",
    countrySlug: "mexico",
    regionSlug: "guadalajara",
  },
  {
    slug: "recife-follow-a-dutch-view-of-pernambuco-back-to-recife",
    field: "witness",
    title: "Follow a Dutch view of Pernambuco back to Recife",
    place: "Recife, Instituto Ricardo Brennand",
    summary:
      "A painted coastline can reveal what its maker wanted a distant audience to see.",
    kernel:
      "Look for a view of Dutch-period Pernambuco in the collection. Follow the water inland and notice which buildings the artist makes prominent.",
    rootedness:
      "In Recife the Brennand collection brings European representations of colonial Brazil back to the landscape they depict.",
    shift: "A landscape painting has a point of view in more than one sense.",
    humanReturn:
      "Whose work made that landscape possible but remains hard to see?",
    responsibility:
      "Individual paintings rotate. Read the labels for their dates and colonial context.",
    evidence:
      "Instituto Ricardo Brennand · Institute visit arrangements. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 90 minutes for this visit.",
    participation: "Independent gallery visit.",
    access:
      "Check current gallery hours and ask about the Dutch Brazil displays before travelling to Várzea.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://institutoricardobrennand.org.br/index.php/horarioseingressos",
      sources: [
        {
          title: "Instituto Ricardo Brennand · Recife",
          url: "https://institutoricardobrennand.org.br/index.php/horarioseingressos",
          note: "Check current gallery hours and ask about the Dutch Brazil displays before travelling to Várzea.",
        },
        {
          title: "institutoricardobrennand.org.br · Instituto Ricardo Brennand",
          url: "https://institutoricardobrennand.org.br/index.php/agendevisita",
          note: "Institute visit arrangements.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Brazil",
    countrySlug: "brazil",
    regionSlug: "recife",
  },
  {
    slug: "belo-horizonte-follow-the-curve-of-a-former-dance-hall-on-pampulha",
    field: "learn",
    title: "Follow the curve of a former dance hall on Pampulha",
    place: "Belo Horizonte, Casa do Baile",
    summary: "Follow a roofline that bends like the edge of a lake.",
    kernel:
      "Walk the public approach to the former dance hall. Keep the outer edge of the canopy in view and watch the columns appear to change spacing.",
    rootedness:
      "Oscar Niemeyer’s Casa do Baile was built for leisure on Pampulha and now presents architecture and design.",
    shift: "A curved roof can lead a walk without a single sign.",
    humanReturn: "At what point does the roof frame the water most clearly?",
    responsibility:
      "The building is a cultural venue today. Earlier exhibitions illustrate the space and may have closed.",
    evidence:
      "Casa do Baile · Municipal account of an earlier architecture exhibition. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 45 minutes for this visit.",
    participation: "Exhibition visit.",
    access:
      "Check municipal opening notices for the island and exhibition spaces before setting out.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://prefeitura.pbh.gov.br/fundacao-municipal-de-cultura/museus/casadobaile",
      sources: [
        {
          title: "Casa do Baile · Belo Horizonte",
          url: "https://prefeitura.pbh.gov.br/fundacao-municipal-de-cultura/museus/casadobaile",
          note: "Check municipal opening notices for the island and exhibition spaces before setting out.",
        },
        {
          title: "prefeitura.pbh.gov.br · Casa do Baile",
          url: "https://prefeitura.pbh.gov.br/noticias/ocio-fabril-nova-exposicao-do-projeto-arte-contemporanea-do-map-discute-paisagem-e",
          note: "Municipal account of an earlier architecture exhibition.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Brazil",
    countrySlug: "brazil",
    regionSlug: "belo-horizonte",
  },
  {
    slug: "dubai-ride-a-short-section-of-the-al-qudra-cycle-track",
    field: "move",
    title: "Ride a short section of the Al Qudra cycle track",
    place: "Dubai, Al Qudra Cycle Track",
    summary: "A small rise in the desert can hide the track ahead.",
    kernel:
      "Choose a short signed section within your riding ability. Notice how the direction of the wind changes your effort on the way back.",
    rootedness:
      "Al Qudra takes Dubai’s cycle network into open desert where shade and services become scarce.",
    shift: "A tailwind on the way out is part of the distance home.",
    humanReturn: "Which direction felt longer at the same pace?",
    responsibility:
      "Avoid heat, poor visibility and unsupported long loops. Wear a helmet and follow posted riding rules.",
    evidence:
      "Al Qudra Cycle Track · Access and activities around Al Qudra. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow for the full return route and check local cutoffs.",
    participation: "Independent cycle ride.",
    access:
      "Check the route map and arrange equipment, water and a suitable turnaround before departure. Choose a cool daylight window.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.visitdubai.com/en/places-to-visit/al-qudra-cycling-track",
      sources: [
        {
          title: "Al Qudra Cycle Track · Dubai",
          url: "https://www.visitdubai.com/en/places-to-visit/al-qudra-cycling-track",
          note: "Check the route map and arrange equipment, water and a suitable turnaround before departure. Choose a cool daylight window.",
        },
        {
          title: "visitdubai.com · Al Qudra Cycle Track",
          url: "https://www.visitdubai.com/en/articles/what-to-do-in-al-marmoom-desert",
          note: "Access and activities around Al Qudra.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United Arab Emirates",
    countrySlug: "united-arab-emirates",
    regionSlug: "dubai",
  },
  {
    slug: "mumbai-hear-live-music-behind-a-restored-mumbai-proscenium",
    field: "gather",
    title: "Hear live music behind a restored Mumbai proscenium",
    place: "Mumbai, Royal Opera House",
    summary: "The stage has a frame worth studying before the lights dim.",
    kernel:
      "Trace the ornament above the opening and follow it into the balconies. When the musicians begin, listen for a sound that reaches beyond that frame.",
    rootedness:
      "Mumbai’s restored Royal Opera House hosts music in a building whose name still identifies the surrounding district.",
    shift: "The edge of the stage changes how you see the room around it.",
    humanReturn: "What changes when the auditorium lights return?",
    responsibility:
      "Events change. The photograph shows the auditorium at an earlier performance.",
    evidence:
      "Royal Opera House · Example of a programmed performance in the auditorium. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Use the running time of the session you book or attend.",
    participation: "Attend a performance.",
    access:
      "Choose a live music listing on the opera house calendar and verify seating, start time and age limits with the ticket page.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.royaloperahouse.in/upcoming-shows/",
      sources: [
        {
          title: "Royal Opera House · Mumbai",
          url: "https://www.royaloperahouse.in/upcoming-shows/",
          note: "Choose a live music listing on the opera house calendar and verify seating, start time and age limits with the ticket page.",
        },
        {
          title: "royaloperahouse.in · Royal Opera House",
          url: "https://www.royaloperahouse.in/upcoming-shows/candlelighttributetoarijitsingh-686",
          note: "Example of a programmed performance in the auditorium.",
        },
      ],
      reviewBy: "2027-01-19",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "India",
    countrySlug: "india",
    regionSlug: "mumbai",
  },
  {
    slug: "yokohama-design-a-cup-and-choose-the-soup-inside-it",
    field: "make",
    title: "Design a cup and choose the soup inside it in Yokohama",
    place: "Yokohama, CUPNOODLES Museum Yokohama",
    summary: "Your first decision is what belongs on the outside of lunch.",
    kernel:
      "Draw a label on the cup before selecting a soup and toppings. Watch how the noodle cake and cup come together on the line.",
    rootedness:
      "In Yokohama the museum turns the packaging and production of instant noodles into a small assembly exercise.",
    shift: "Packaging makes a promise before a single ingredient goes in.",
    humanReturn: "Would someone guess the flavour from your drawing?",
    responsibility:
      "Ask about allergens and shared equipment before choosing ingredients. Follow storage instructions.",
    evidence:
      "CUPNOODLES Museum Yokohama · Museum access and visitor arrangements. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 60 minutes for this visit.",
    participation: "Design and assemble a cup.",
    access:
      "Check museum admission and availability for My CUPNOODLES Factory. Secure the separate activity slot on the terms listed for your day.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.cupnoodles-museum.jp/en/yokohama/attractions/mc-factory/",
      sources: [
        {
          title: "CUPNOODLES Museum Yokohama · Yokohama",
          url: "https://www.cupnoodles-museum.jp/en/yokohama/attractions/mc-factory/",
          note: "Check museum admission and availability for My CUPNOODLES Factory. Secure the separate activity slot on the terms listed for your day.",
        },
        {
          title: "cupnoodles-museum.jp · CUPNOODLES Museum Yokohama",
          url: "https://www.cupnoodles-museum.jp/en/yokohama/",
          note: "Museum access and visitor arrangements.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "yokohama",
  },
  {
    slug: "sapporo-walk-around-noguchis-glass-pyramid",
    field: "move",
    title: "Walk around Noguchi’s glass pyramid in Sapporo",
    place: "Sapporo, Moerenuma Park",
    summary: "The glass pyramid changes shape when you walk around it.",
    kernel:
      "Choose an open path around Hidamari. Pause when a triangular face becomes a narrow line and another volume appears behind it.",
    rootedness:
      "Isamu Noguchi treated Sapporo’s Moerenuma Park as one sculpture, with buildings and landforms changing in relation to each other.",
    shift: "The simplest outline in the park hides several shapes.",
    humanReturn: "From which side does the pyramid look least like a pyramid?",
    responsibility:
      "Winter arrangements apply through 28 April 2027. Snow can restrict paths and cycle hire is seasonal.",
    evidence:
      "Moerenuma Park · Structure of the Glass Pyramid. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 60 minutes for this visit.",
    participation: "Independent park walk.",
    access:
      "Check winter entrances and Glass Pyramid hours before travel. Use the marked walking routes available that day.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://moerenumapark.jp/20261025-3/",
      sources: [
        {
          title: "Moerenuma Park · Sapporo",
          url: "https://moerenumapark.jp/20261025-3/",
          note: "Check winter entrances and Glass Pyramid hours before travel. Use the marked walking routes available that day.",
        },
        {
          title: "moerenumapark.jp · Moerenuma Park",
          url: "https://moerenumapark.jp/pyramid/",
          note: "Structure of the Glass Pyramid.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "sapporo",
  },
  {
    slug: "tainan-hear-drums-inside-a-former-tainan-sugar-mill",
    field: "gather",
    title: "Hear drums inside a former Tainan sugar mill",
    place: "Tainan, Ten Drum Cultural Village",
    summary: "A drum strike lasts longer than the movement that produces it.",
    kernel:
      "During a scheduled performance, listen for the gap between the last strike and the room falling quiet. Look at the old industrial structure on the public route afterwards.",
    rootedness:
      "Ten Drum repurposes a former sugar works in Tainan for percussion and performance.",
    shift: "The space between strikes lets you hear the size of the building.",
    humanReturn: "Which sound carried furthest into the room?",
    responsibility:
      "A performance ticket does not guarantee a lesson. Consider sound levels and keep to visitor areas.",
    evidence:
      "Ten Drum Cultural Village · Cultural park information. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Use the running time of the session you book or attend.",
    participation: "Attend a performance.",
    access:
      "Check the park schedule for a drumming performance and confirm whether your ticket covers the chosen time.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://tendrum.com.tw/TpActivityAboutShowTimeInfo/zt/16",
      sources: [
        {
          title: "Ten Drum Cultural Village · Tainan",
          url: "https://tendrum.com.tw/TpActivityAboutShowTimeInfo/zt/16",
          note: "Check the park schedule for a drumming performance and confirm whether your ticket covers the chosen time.",
        },
        {
          title: "tendrum.com.tw · Ten Drum Cultural Village",
          url: "https://tendrum.com.tw/teachRecruitInfo/2",
          note: "Cultural park information.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Taiwan",
    countrySlug: "taiwan",
    regionSlug: "tainan",
  },
  {
    slug: "jakarta-follow-a-contemporary-exhibition-at-jakartas-macan",
    field: "witness",
    title: "Follow a contemporary exhibition at Jakarta’s MACAN",
    place: "Jakarta, Museum MACAN",
    summary: "Choose a work you can return to before you leave the exhibition.",
    kernel:
      "Read the artist’s place and date after your first look. Walk the rest of the room and return to see what the neighbouring works have changed.",
    rootedness:
      "Museum MACAN brings Indonesian and international contemporary practice into the same exhibition programme in West Jakarta.",
    shift:
      "A neighbouring work can alter what you remember about the first one.",
    humanReturn: "What detail became easier to read the second time?",
    responsibility:
      "Installation periods can close galleries. The photograph documents a previous display.",
    evidence:
      "Museum MACAN · Ticket types and entry arrangements. Both pages are from the same site. Availability for a specific visit has not been confirmed.",
    duration: "Allow about 90 minutes for this visit.",
    participation: "Independent gallery visit.",
    access:
      "Check the exhibition calendar and ticket window before travelling. Choose a show that includes the artists you want to see.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.museummacan.org/visit?lang=en&locale=en",
      sources: [
        {
          title: "Museum MACAN · Jakarta",
          url: "https://www.museummacan.org/visit?lang=en&locale=en",
          note: "Check the exhibition calendar and ticket window before travelling. Choose a show that includes the artists you want to see.",
        },
        {
          title: "museummacan.org · Museum MACAN",
          url: "https://www.museummacan.org/tickets/?lang=en",
          note: "Ticket types and entry arrangements.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Indonesia",
    countrySlug: "indonesia",
    regionSlug: "jakarta",
  },
];
export const guideBatch83: PublicExperience[] = records.map((guide) => ({
  ...guide,
  id: guide.slug,
  status: "public_guide",
  demo: false,
  ...guideImage(guide.slug),
}));
