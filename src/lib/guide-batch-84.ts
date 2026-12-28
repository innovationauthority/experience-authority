import type { PublicExperience } from "./catalog";
import { guideImage } from "./media";
const records: Omit<
  PublicExperience,
  "id" | "status" | "demo" | "image" | "imageAlt"
>[] = [
  {
    slug: "san-francisco-watch-the-wheels-pulling-san-franciscos-cable-cars",
    field: "learn",
    title: "Watch the wheels pulling San Francisco’s cable cars",
    place: "San Francisco, San Francisco Cable Car Museum",
    summary: "One building pulls a city uphill.",
    kernel:
      "Watch the winding wheels from the public deck, then go downstairs to see the cable enter from under the street.",
    rootedness:
      "The grip operator on the street connects a car to a moving cable that leads back to Washington and Mason.",
    shift: "One building pulls a city uphill.",
    humanReturn:
      "Watch the winding wheels from the public deck, then go downstairs to see the cable enter from under the street.",
    responsibility:
      "Use the observation deck and the downstairs viewing area. Leave the machinery to the crew.",
    evidence:
      "Both references are published by cablecarmuseum.org. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Visit the public displays.",
    access:
      "Check museum hours and cable car service separately. The public route overlooks working machinery. Visitors stay off the operating floor. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.cablecarmuseum.org/info.html",
      sources: [
        {
          title: "San Francisco Cable Car Museum · San Francisco",
          url: "https://www.cablecarmuseum.org/info.html",
          note: "Check museum hours and cable car service separately. The public route overlooks working machinery. Visitors stay off the operating floor.",
        },
        {
          title: "cablecarmuseum.org · San Francisco Cable Car Museum",
          url: "https://www.cablecarmuseum.org/museum.html",
          note: "San Francisco Cable Car Museum · About the San Francisco Cable Car Museum (cablecarmuseum.org)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "san-francisco",
  },
  {
    slug: "hanoi-finish-hanois-turmeric-fish-with-dill-at-the-table",
    field: "taste",
    title: "Finish Hanoi’s turmeric fish with dill at the table",
    place: "Hanoi, Chả Cá Thăng Long, 6B Đường Thành",
    summary: "A handful of dill changes dinner in seconds.",
    kernel:
      "The pan arrives hot. Follow the staff’s lead when adding herbs and try the fish before and after the dill wilts.",
    rootedness:
      "In Hanoi’s chả cá tradition the final cooking happens within reach of the people eating.",
    shift: "A handful of dill changes dinner in seconds.",
    humanReturn: "The pan arrives hot.",
    responsibility:
      "Confirm ingredients, allergens and shared equipment with staff before taking part.",
    evidence:
      "Public information from visithanoi.hanoi.gov.vn and guide.michelin.com. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Order at the venue.",
    access:
      "Check service at 6B Đường Thành. Confirm fish, peanut and shrimp paste ingredients. No EA booking is required or offered.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl:
        "https://visithanoi.hanoi.gov.vn/kham-pha/mon-ngon/cha-ca-la-vong-tinh-hoa-am-thuc-dat-kinh-ky",
      sources: [
        {
          title: "Chả Cá Thăng Long, 6B Đường Thành · Hanoi",
          url: "https://visithanoi.hanoi.gov.vn/kham-pha/mon-ngon/cha-ca-la-vong-tinh-hoa-am-thuc-dat-kinh-ky",
          note: "Check service at 6B Đường Thành. Confirm fish, peanut and shrimp paste ingredients.",
        },
        {
          title: "guide.michelin.com · Chả Cá Thăng Long, 6B Đường Thành",
          url: "https://guide.michelin.com/en/ha-noi/ha-noi_2974158/restaurant/cha-ca-thang-long",
          note: "Chả Cá Thăng Long, 6B Đường Thành · Chả Cá Thăng Long (6B Duong Thanh Street) – Hanoi - a MICHELIN Guide Restaurant (guide.michelin.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Vietnam",
    countrySlug: "vietnam",
    regionSlug: "hanoi",
  },
  {
    slug: "fukuoka-climb-a-hillside-built-into-a-fukuoka-office-block",
    field: "nature",
    title: "Climb a hillside built into a Fukuoka office block",
    place: "Fukuoka, Acros Fukuoka",
    summary: "From the park it looks like a hill with windows.",
    kernel:
      "Turn back every few terraces and see when the planted slope starts to blend into the park.",
    rootedness:
      "ACROS gives central Fukuoka a succession of planted terraces above working offices.",
    shift: "From the park it looks like a hill with windows.",
    humanReturn:
      "Turn back every few terraces and see when the planted slope starts to blend into the park.",
    responsibility:
      "Stay on the open paths and leave plants and wildlife undisturbed.",
    evidence:
      "Public information from acros.or.jp and gofukuoka.jp. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent nature walk.",
    access:
      "Use the Step Garden entrances. Check weather closures and separate summit hours. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.acros.or.jp/english/floor/stepgarden.html",
      sources: [
        {
          title: "Acros Fukuoka · Fukuoka",
          url: "https://www.acros.or.jp/english/floor/stepgarden.html",
          note: "Use the Step Garden entrances. Check weather closures and separate summit hours.",
        },
        {
          title: "gofukuoka.jp · Acros Fukuoka",
          url: "https://www.gofukuoka.jp/en/articles/detail/6cae1f39-9bfd-45b5-bf36-05657c7f17b5",
          note: "Acros Fukuoka · Fukuoka at Night Is Even More Beautiful from Above: Four Night-View Spots | Search | FUKUOKA CITY Official Tourist Guide (gofukuoka.jp)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "fukuoka",
  },
  {
    slug: "antwerp-watch-loose-letters-become-a-printed-page",
    field: "make",
    title: "Watch loose letters become a printed page in Antwerp",
    place: "Antwerp, Museum Plantin-Moretus",
    summary: "A printer has to read in reverse.",
    kernel:
      "Find the letters in their case, then watch a replica press put a page on paper. Look for the point when the backwards type becomes readable.",
    rootedness:
      "The cases at Plantin-Moretus recall a publishing house where type could be dismantled and used for the next book.",
    shift: "A printer has to read in reverse.",
    humanReturn:
      "Find the letters in their case, then watch a replica press put a page on paper.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Both references are published by museumplantinmoretus.be. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Observe the work from the visitor area.",
    access:
      "Individual visitors can watch a demonstration without booking when volunteers are present. Check the programme. A hands-on workshop is a separate booking. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.museumplantinmoretus.be/en/plan-your-visit/groups/workshops/printing-demonstrations",
      sources: [
        {
          title: "Museum Plantin-Moretus · Antwerp",
          url: "https://www.museumplantinmoretus.be/en/plan-your-visit/groups/workshops/printing-demonstrations",
          note: "Individual visitors can watch a demonstration without booking when volunteers are present. Check the programme. A hands-on workshop is a separate booking.",
        },
        {
          title: "museumplantinmoretus.be · Museum Plantin-Moretus",
          url: "https://www.museumplantinmoretus.be/en/seeing-doing/museum/printing-workshop",
          note: "Museum Plantin-Moretus · The printing workshop | Museum Plantin-Moretus (museumplantinmoretus.be)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Belgium",
    countrySlug: "belgium",
    regionSlug: "antwerp",
  },
  {
    slug: "yogyakarta-follow-the-ramayana-through-dance-at-prambanan",
    field: "gather",
    title: "Follow the Ramayana through dance at Prambanan",
    place: "Yogyakarta, Prambanan",
    summary: "A familiar epic moves to a Javanese rhythm.",
    kernel:
      "Listen for a change in the percussion just before a character changes direction.",
    rootedness:
      "At Prambanan the line of a dancer’s wrist can carry a conversation across a stage.",
    shift: "A familiar epic moves to a Javanese rhythm.",
    humanReturn:
      "Listen for a change in the percussion just before a character changes direction.",
    responsibility:
      "Check entry and recording rules for the performance you choose.",
    evidence:
      "Public information from injourneydestination.id and ticket.borobudurpark.com. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Attend a performance.",
    access:
      "Choose the performance by name and date. Indoor and open-air seasons have different settings. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://injourneydestination.id/en/Ramayana-Ballet/",
      sources: [
        {
          title: "Prambanan · Yogyakarta",
          url: "https://injourneydestination.id/en/Ramayana-Ballet/",
          note: "Choose the performance by name and date. Indoor and open-air seasons have different settings.",
        },
        {
          title: "ticket.borobudurpark.com · Prambanan",
          url: "https://ticket.borobudurpark.com/en/ramayana-ballet-prambanan/",
          note: "Prambanan · Ramayana Ballet Prambanan | OFFICIAL TICKET - Borobudur, Prambanan, Ramayana Ballet (ticket.borobudurpark.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Indonesia",
    countrySlug: "indonesia",
    regionSlug: "yogyakarta",
  },
  {
    slug: "sydney-step-below-the-street-into-sydneys-former-reservoir",
    field: "restore",
    title: "Step below the street into Sydney’s former reservoir",
    place: "Sydney, Paddington Reservoir Gardens",
    summary: "A reservoir has become a garden below pavement level.",
    kernel:
      "Find where old brick vaults end and the garden begins. The reservoir’s columns set the rhythm of the paths.",
    rootedness:
      "Sydney’s former water infrastructure provides the shade and enclosure of a courtyard.",
    shift: "A reservoir has become a garden below pavement level.",
    humanReturn: "Find where old brick vaults end and the garden begins.",
    responsibility:
      "Share the space quietly and check access before taking photographs.",
    evidence:
      "Public information from cityofsydney.nsw.gov.au and nsw.gov.au. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Use daylight hours for the lower garden and check lift service. Follow current visitor restrictions. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.cityofsydney.nsw.gov.au/parks/paddington-reservoir-gardens",
      sources: [
        {
          title: "Paddington Reservoir Gardens · Sydney",
          url: "https://www.cityofsydney.nsw.gov.au/parks/paddington-reservoir-gardens",
          note: "Use daylight hours for the lower garden and check lift service. Follow current visitor restrictions.",
        },
        {
          title: "nsw.gov.au · Paddington Reservoir Gardens",
          url: "https://www.nsw.gov.au/visiting-and-exploring-nsw/locations-and-attractions/paddington-reservoir-and-gardens",
          note: "Paddington Reservoir Gardens · Paddington Reservoir and Gardens | NSW Government (nsw.gov.au)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Australia",
    countrySlug: "australia",
    regionSlug: "sydney",
  },
  {
    slug: "lima-walk-between-the-pots-in-limas-open-storerooms",
    field: "witness",
    title: "Walk between the pots in Lima’s open storerooms",
    place: "Lima, Museo Larco",
    summary:
      "What would a museum look like if you could see the things left off display?",
    kernel:
      "Pick one face among 30,000 pieces of pottery. Follow it along the shelves until a small variation makes you look twice.",
    rootedness:
      "In Lima the sequence of vessels in storage makes repetition as revealing as a single masterpiece.",
    shift:
      "What would a museum look like if you could see the things left off display?",
    humanReturn: "Pick one face among 30,000 pieces of pottery.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Both references are published by museolarco.org. Check availability directly for your date.",
    duration: "EA suggests about 90 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "The storage rooms are open to museum visitors. Check admission and opening times. Browse from the aisles and leave the objects on the shelves. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.museolarco.org/en/",
      sources: [
        {
          title: "Museo Larco · Lima",
          url: "https://www.museolarco.org/en/",
          note: "The storage rooms are open to museum visitors. Check admission and opening times. Browse from the aisles and leave the objects on the shelves.",
        },
        {
          title: "museolarco.org · Museo Larco",
          url: "https://www.museolarco.org/en/exhibition/visible-storage/",
          note: "Museo Larco · Visible Storage – Museo Larco (museolarco.org)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Peru",
    countrySlug: "peru",
    regionSlug: "lima",
  },
  {
    slug: "falkirk-go-up-a-canal-without-climbing-a-staircase-of-locks",
    field: "move",
    title: "Go up a canal without climbing a staircase of locks",
    place: "Falkirk, Falkirk Wheel",
    summary: "The boat stays afloat all the way up.",
    kernel:
      "Keep the waterline in sight as the boat swings through the air in a level trough.",
    rootedness:
      "This rotating connection between Scottish canals makes a change of water level feel like a turn on a wheel.",
    shift: "The boat stays afloat all the way up.",
    humanReturn:
      "Keep the waterline in sight as the boat swings through the air in a level trough.",
    responsibility:
      "Check the last return and any changes to service before boarding.",
    evidence:
      "Public information from scottishcanals.co.uk and visitfalkirk.com. Check availability directly for your date.",
    duration:
      "The boat trip takes about an hour. Add check-in time and allow separately for any walk.",
    participation: "Passenger journey.",
    access:
      "The visitor centre closes from 25 to 28 December 2026 and again from 1 January until March 2027. Check the live sailing calendar before travelling. In daylight, follow the signs towards Rough Castle Roman fort and look for the defensive ditch in the grass. The fort is free year-round. Check path conditions separately.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.scottishcanals.co.uk/visit/canals/visit-the-forth-clyde-canal/attractions/the-falkirk-wheel",
      sources: [
        {
          title: "Falkirk Wheel · Falkirk",
          url: "https://www.scottishcanals.co.uk/visit/canals/visit-the-forth-clyde-canal/attractions/the-falkirk-wheel",
          note: "Reserve a Falkirk Wheel boat trip. Check which route runs that day.",
        },
        {
          title: "visitfalkirk.com · Falkirk Wheel",
          url: "https://visitfalkirk.com/businessdirectory/the-falkirk-wheel/",
          note: "Falkirk Wheel · The Falkirk Wheel - Visit Falkirk (visitfalkirk.com)",
        },
        {
          title: "Historic Scotland · Rough Castle",
          url: "https://www.historicenvironment.scot/visit/all/antonine-wall-rough-castle/plan-your-visit/",
          note: "Year-round access and site information.",
        },
        {
          title: "Countryfile · The Wheel and the Antonine Wall",
          url: "https://www.countryfile.com/go-outdoors/walks/falkirk-wheel-scotland",
          note: "Signed paths to the fort and the woodland route.",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "falkirk",
  },
  {
    slug: "waterford-watch-the-first-cut-change-a-waterford-crystal-blank",
    field: "make",
    title: "Watch the first cut change a Waterford crystal blank",
    place: "Waterford, Waterford Crystal",
    summary: "The moment the wheel touches glass is the one to catch.",
    kernel:
      "A single cut changes how a clear surface returns light. Compare it with the finished facets.",
    rootedness:
      "Waterford’s cut crystal depends on the angle of a series of small decisions made by hand.",
    shift: "The moment the wheel touches glass is the one to catch.",
    humanReturn: "A single cut changes how a clear surface returns light.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "The factory publishes its own timetable. The Medieval Museum is a separate visit with its own admission.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Observe the work from the visitor area.",
    access:
      "Factory tours resume on 4 January 2027 and run on weekdays in January. Choose a timed tour and confirm which processes are running. Afterwards, walk from The Mall into the Viking Triangle to the Medieval Museum. Compare the flash of cut crystal with the gold thread in the vestments. Check museum hours and admission separately.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.houseofwaterford.com/content/opening-hours",
      sources: [
        {
          title: "House of Waterford · Opening hours",
          url: "https://www.houseofwaterford.com/content/opening-hours",
          note: "Factory tours and retail hours differ. Tours resume on 4 January 2027.",
        },
        {
          title: "discoverireland.ie · Waterford Crystal",
          url: "https://www.discoverireland.ie/waterford/house-of-waterford",
          note: "Waterford Crystal · Visit House of Waterford with Discover Ireland (discoverireland.ie)",
        },
        {
          title: "House of Waterford · Timed tour",
          url: "https://www.houseofwaterford.com/content/timed-tour-ticket",
          note: "The guided visit takes around 50 minutes.",
        },
        {
          title: "Waterford Treasures · Medieval Museum",
          url: "https://waterfordtreasures.com/museum/medieval-museum/",
          note: "Opening times and the cloth-of-gold vestments.",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Ireland",
    countrySlug: "ireland",
    regionSlug: "waterford",
  },
  {
    slug: "milwaukee-watch-milwaukees-museum-fold-its-wings",
    field: "learn",
    title: "Watch Milwaukee’s museum fold its wings",
    place: "Milwaukee, Milwaukee Art Museum",
    summary: "A museum can tell the time with its shadow.",
    kernel:
      "Keep one end of the sunshade aligned with the roof to catch its first movement.",
    rootedness:
      "On Milwaukee’s lakefront the movable screen above the pavilion changes the outline of the whole building.",
    shift: "A museum can tell the time with its shadow.",
    humanReturn:
      "Keep one end of the sunshade aligned with the roof to catch its first movement.",
    responsibility:
      "Keep walkways clear while watching and follow closures on site.",
    evidence:
      "Public information from mam.org and visitmilwaukee.org. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Self-guided walk.",
    access:
      "Use the museum’s movement schedule and weather notice. Choose a public exterior viewpoint. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://mam.org/visit/burke-brise-soleil/",
      sources: [
        {
          title: "Milwaukee Art Museum · Milwaukee",
          url: "https://mam.org/visit/burke-brise-soleil/",
          note: "Use the museum’s movement schedule and weather notice. Choose a public exterior viewpoint.",
        },
        {
          title: "visitmilwaukee.org · Milwaukee Art Museum",
          url: "https://www.visitmilwaukee.org/things-to-do/attractions/milwaukee-art-museum/",
          note: "Milwaukee Art Museum · Milwaukee Art Museum | Exhibits, Architecture & Art Menu toggle icon Twitter Twitter (visitmilwaukee.org)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "milwaukee",
  },
  {
    slug: "amsterdam-hear-the-story-of-tuschinski-before-the-screen-lights-up",
    field: "witness",
    title: "Hear the story of Tuschinski before the screen lights up",
    place: "Amsterdam, Tuschinski Theatre",
    summary: "Amsterdam’s cinema starts in the foyer.",
    kernel:
      "Look from the auditorium towards the light fittings. Listen to the account of the cinema’s founder while tracing the decoration around the room.",
    rootedness:
      "The theatre’s exuberant interiors were part of the evening people bought with a ticket.",
    shift: "Amsterdam’s cinema starts in the foyer.",
    humanReturn: "Look from the auditorium towards the light fittings.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Public information from pathe.nl and europeanfilmacademy.org. Check availability directly for your date.",
    duration: "45 minutes for the audio tour.",
    participation: "Audio tour.",
    access:
      "Book the cinema’s 45-minute audio visit in Dutch, English or French. A screening costs extra. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.pathe.nl/nl/films/audiotour-tuschinski-41553",
      sources: [
        {
          title: "Tuschinski Theatre · Amsterdam",
          url: "https://www.pathe.nl/nl/films/audiotour-tuschinski-41553",
          note: "Book the cinema’s 45-minute audio visit in Dutch, English or French. A screening costs extra.",
        },
        {
          title: "europeanfilmacademy.org · Tuschinski Theatre",
          url: "https://www.europeanfilmacademy.org/activity/royal-theatre-tuschinski-amsterdam-netherlands/",
          note: "Tuschinski Theatre · Royal Theatre Tuschinski (Amsterdam, Netherlands) - European Film Academy (europeanfilmacademy.org)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "amsterdam",
  },
  {
    slug: "oslo-compare-the-seafood-counter-with-a-bowl-of-soup",
    field: "taste",
    title: "Compare the seafood counter with a bowl of soup in Oslo",
    place: "Oslo, Vulkanfisk at Mathallen",
    summary: "Lunch makes the market easier to read.",
    kernel:
      "Look at the fish on ice before asking what went into the broth that day. The hall is pictured.",
    rootedness:
      "At Mathallen in Oslo the fish counter and the kitchen share a roof in a former industrial district.",
    shift: "Lunch makes the market easier to read.",
    humanReturn:
      "Look at the fish on ice before asking what went into the broth that day.",
    responsibility:
      "Confirm ingredients, allergens and shared equipment with staff before taking part.",
    evidence:
      "Public information from vulkanfisk.no and mathallenoslo.no. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Order at the venue.",
    access:
      "Check the current Vulkanfisk menu at Mathallen and ask about shellfish and dairy. No EA booking is required or offered.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://www.vulkanfisk.no/en/blog/fiskesuppe-i-oslo",
      sources: [
        {
          title: "Vulkanfisk at Mathallen · Oslo",
          url: "https://www.vulkanfisk.no/en/blog/fiskesuppe-i-oslo",
          note: "Check the current Vulkanfisk menu at Mathallen and ask about shellfish and dairy.",
        },
        {
          title: "mathallenoslo.no · Vulkanfisk at Mathallen",
          url: "https://www.mathallenoslo.no/en/butikk/vulkanfisk-sjomatbar/",
          note: "Vulkanfisk at Mathallen · Vulkanfisk Seafood Bar - Mathallen Oslo (mathallenoslo.no)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Norway",
    countrySlug: "norway",
    regionSlug: "oslo",
  },
  {
    slug: "siem-reap-look-for-a-carved-lotus-in-the-bed-of-a-forest-river",
    field: "nature",
    title: "Look for a carved lotus in the bed of a forest river",
    place: "Siem Reap, Kbal Spean",
    summary: "Water passes over a carved riverbed.",
    kernel:
      "Water is part of the sacred carving’s meaning. Observe from the marked route. Visibility varies with flow. No stepping on the carvings.",
    rootedness:
      "Above Angkor the forest stream itself forms part of a landscape of sacred images.",
    shift: "Water passes over a carved riverbed.",
    humanReturn: "Water is part of the sacred carving’s meaning.",
    responsibility:
      "Stay on the open paths and leave plants and wildlife undisturbed.",
    evidence:
      "Public information from apsaraauthority.gov.kh and lonelyplanet.com. Check availability directly for your date.",
    duration:
      "Allow time for the return journey and check the last access time.",
    participation: "Independent nature walk.",
    access:
      "Confirm park ticket, trail opening and last access. Allow for an steep walk out and back and slippery conditions. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://apsaraauthority.gov.kh/2021/08/05/kbal-spean/",
      sources: [
        {
          title: "Kbal Spean · Siem Reap",
          url: "https://apsaraauthority.gov.kh/2021/08/05/kbal-spean/",
          note: "Confirm park ticket, trail opening and last access. Allow for an steep walk out and back and slippery conditions.",
        },
        {
          title: "lonelyplanet.com · Kbal Spean",
          url: "https://www.lonelyplanet.com/points-of-interest/kbal-spean/500622",
          note: "Kbal Spean · Kbal Spean | Cambodia | Attractions - Lonely Planet (lonelyplanet.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Cambodia",
    countrySlug: "cambodia",
    regionSlug: "siem-reap",
  },
  {
    slug: "singapore-follow-a-melody-across-a-chinese-orchestra",
    field: "gather",
    title: "Follow a melody across a Chinese orchestra in Singapore",
    place: "Singapore, Singapore Chinese Orchestra",
    summary: "One tune can have several voices.",
    kernel:
      "Listen for a change of instrument family as a tune moves around the room. No specific soloist is promised.",
    rootedness:
      "Singapore’s Chinese orchestra brings bowed strings, plucked instruments and winds into the same conversation.",
    shift: "One tune can have several voices.",
    humanReturn:
      "Listen for a change of instrument family as a tune moves around the room.",
    responsibility:
      "Check entry and recording rules for the performance you choose.",
    evidence:
      "Both references are published by sco.com.sg. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Attend a performance.",
    access:
      "Select a public ticketed date at Singapore Conference Hall. Verify ages, language and late seating for that performance. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://sco.com.sg/",
      sources: [
        {
          title: "Singapore Chinese Orchestra · Singapore",
          url: "https://sco.com.sg/",
          note: "Select a public ticketed date at Singapore Conference Hall. Verify ages, language and late seating for that performance.",
        },
        {
          title: "sco.com.sg · Singapore Chinese Orchestra",
          url: "https://sco.com.sg/about-us/about-the-orchestra/",
          note: "Singapore Chinese Orchestra · About The Orchestra - Singapore Chinese Orchestra (sco.com.sg)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Singapore",
    countrySlug: "singapore",
    regionSlug: "singapore",
  },
  {
    slug: "genoa-ride-sideways-before-the-lift-goes-up",
    field: "move",
    title: "Ride sideways before the lift goes up in Genoa",
    place: "Genoa, Ascensore Castello d'Albertis-Montegalletto",
    summary: "An ordinary lift would miss the hillside.",
    kernel:
      "The cabin travels horizontally before rising towards Castello d’Albertis. Feel for the handover between systems.",
    rootedness:
      "In Genoa the journey from Via Balbi to the castle begins inside the slope before it turns upwards.",
    shift: "An ordinary lift would miss the hillside.",
    humanReturn:
      "The cabin travels horizontally before rising towards Castello d’Albertis.",
    responsibility:
      "Follow the operator’s access rules and check service changes before setting out.",
    evidence:
      "Public information from amt.genova.it and metrogenova.com. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Passenger journey.",
    access:
      "Enter at Via Balbi and check AMT service before boarding. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.amt.genova.it/amt/trasporto-multimodale/ascensori/ascensore-montegalletto/",
      sources: [
        {
          title: "Ascensore Castello d'Albertis-Montegalletto · Genoa",
          url: "https://www.amt.genova.it/amt/trasporto-multimodale/ascensori/ascensore-montegalletto/",
          note: "Enter at Via Balbi and check AMT service before boarding.",
        },
        {
          title:
            "metrogenova.com · Ascensore Castello d'Albertis-Montegalletto",
          url: "https://www.metrogenova.com/montegalletto.asp",
          note: "Ascensore Castello d'Albertis-Montegalletto · Ascensore Montegalletto (metrogenova.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "genoa",
  },
  {
    slug: "brussels-take-the-little-boat-to-a-table-in-the-bois-de-la-cambre",
    field: "restore",
    title: "Take the little boat to a table in the Bois de la Cambre",
    place: "Brussels, Bois de la Cambre",
    summary: "The first course is a crossing.",
    kernel:
      "The crossing turns a park lake into a short journey to an island. The shuttle is distinct from hiring a pedal boat.",
    rootedness:
      "A little ferry makes a restaurant in a Brussels park feel a lake away from the city.",
    shift: "The first course is a crossing.",
    humanReturn:
      "The crossing turns a park lake into a short journey to an island.",
    responsibility:
      "Share the space quietly and check access before taking photographs.",
    evidence:
      "Public information from chaletrobinson.be and chalet-robinson.be. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Boat crossing and restaurant visit.",
    access:
      "Confirm the return boat fare, service and restaurant booking separately. Use the signed landing. No EA booking is required or offered.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://chaletrobinson.be/en/contact-access/",
      sources: [
        {
          title: "Bois de la Cambre · Brussels",
          url: "https://chaletrobinson.be/en/contact-access/",
          note: "Confirm the return boat fare, service and restaurant booking separately. Use the signed landing.",
        },
        {
          title: "chalet-robinson.be · Bois de la Cambre",
          url: "https://chalet-robinson.be/",
          note: "Bois de la Cambre · Restaurant Chalet Robinson - Accueil (chalet-robinson.be)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Belgium",
    countrySlug: "belgium",
    regionSlug: "brussels",
  },
  {
    slug: "lausanne-cross-a-library-floor-that-rises-like-a-hill",
    field: "learn",
    title: "Cross a library floor that rises like a hill in Lausanne",
    place: "Lausanne, Rolex Learning Center",
    summary: "A library floor becomes a landscape.",
    kernel:
      "SANAA turns a change of level into a way of separating activities without a wall. A guided visit has separate conditions.",
    rootedness:
      "At EPFL in Lausanne the slopes divide places to work without a conventional corridor between them.",
    shift: "A library floor becomes a landscape.",
    humanReturn:
      "SANAA turns a change of level into a way of separating activities without a wall.",
    responsibility:
      "Stay within the visitor areas and leave working equipment to staff.",
    evidence:
      "Both references are published by epfl.ch. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Visit the public displays.",
    access:
      "Check EPFL public hours including holiday changes. Follow public paths and respect quiet study areas. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.epfl.ch/campus/visitors/buildings/rolex-learning-center/",
      sources: [
        {
          title: "Rolex Learning Center · Lausanne",
          url: "https://www.epfl.ch/campus/visitors/buildings/rolex-learning-center/",
          note: "Check EPFL public hours including holiday changes. Follow public paths and respect quiet study areas.",
        },
        {
          title: "epfl.ch · Rolex Learning Center",
          url: "https://www.epfl.ch/campus/visitors/buildings/rolex-learning-center/building/",
          note: "Rolex Learning Center · Building ‒ Visit EPFL ‐ EPFL (epfl.ch)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Switzerland",
    countrySlug: "switzerland",
    regionSlug: "lausanne",
  },
  {
    slug: "gaziantep-follow-a-roman-floor-uphill-from-the-euphrates",
    field: "witness",
    title: "Follow a Roman floor uphill from the Euphrates",
    place: "Gaziantep, Zeugma Mosaic Museum",
    summary: "The floor of a house can survive the house.",
    kernel:
      "Follow the galleries upwards in the order of the original elevations. Notice how a border marks the edge of a room long after its walls have gone.",
    rootedness:
      "Gaziantep’s mosaics preserve details of life beside the Euphrates at the scale of a room.",
    shift: "The floor of a house can survive the house.",
    humanReturn:
      "Follow the galleries upwards in the order of the original elevations.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Public information from muze.gov.tr and gaziantep.ktb.gov.tr. Check availability directly for your date.",
    duration: "EA suggests about 90 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Use museum ticketing and last entry. Walk the visitor galleries. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.muze.gov.tr/muze-detay?DistId=GZN&SectionId=GZN01",
      sources: [
        {
          title: "Zeugma Mosaic Museum · Gaziantep",
          url: "https://www.muze.gov.tr/muze-detay?DistId=GZN&SectionId=GZN01",
          note: "Use museum ticketing and last entry. Walk the visitor galleries.",
        },
        {
          title: "gaziantep.ktb.gov.tr · Zeugma Mosaic Museum",
          url: "https://gaziantep.ktb.gov.tr/EN-200730/zeugma-mosaic-museum.html",
          note: "Zeugma Mosaic Museum · Zeugma Mosaic Museum (gaziantep.ktb.gov.tr)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Türkiye",
    countrySlug: "turkiye",
    regionSlug: "gaziantep",
  },
  {
    slug: "stoke-on-trent-follow-a-cup-through-a-working-pottery-in-middleport",
    field: "make",
    title: "Follow a cup through a working pottery in Middleport",
    place: "Stoke On Trent, Middleport Pottery",
    summary: "A cup passes through more hands than its shape suggests.",
    kernel:
      "Follow the sequence from clay to cup. The earlier Stoke guide is hands-on throwing elsewhere. No particular worker or transfer process is guaranteed.",
    rootedness:
      "Middleport keeps Staffordshire’s division of pottery work legible across a single factory.",
    shift: "A cup passes through more hands than its shape suggests.",
    humanReturn: "Follow the sequence from clay to cup.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Public information from re-form.org and shop.beyonk.com. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Guided visit.",
    access:
      "Reserve the guided factory visit. Minimum age eight. Arrive ten minutes early. Check production days. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://re-form.org/heritage-buildings/middleport-pottery/explore/",
      sources: [
        {
          title: "Middleport Pottery · Stoke On Trent",
          url: "https://re-form.org/heritage-buildings/middleport-pottery/explore/",
          note: "Reserve the guided factory visit. Minimum age eight. Arrive ten minutes early. Check production days.",
        },
        {
          title: "shop.beyonk.com · Middleport Pottery",
          url: "https://shop.beyonk.com/i8sri3gp/experiences/c1z3gxz6?group=experiences",
          note: "Middleport Pottery · Middleport Pottery Factory Tours (shop.beyonk.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "stoke-on-trent",
  },
  {
    slug: "cleveland-find-the-family-bratwurst-counter-under-clevelands-market-vault",
    field: "taste",
    title: "Find the family bratwurst counter under Cleveland’s market vault",
    place: "Cleveland, West Side Market",
    summary: "Look past the market vault to the family names.",
    kernel:
      "Find Frank’s at G-3 and ask what is available that day. Look up from the counter to see how the stalls fit under the great roof.",
    rootedness:
      "Sausage counters carry Cleveland’s Central European food traditions into an ordinary shopping day.",
    shift: "Look past the market vault to the family names.",
    humanReturn: "Find Frank’s at G-3 and ask what is available that day.",
    responsibility:
      "Ask about ingredients and allergens before ordering. Allow the counter staff space to work.",
    evidence:
      "Public information from westsidemarket.org and thisiscleveland.com. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Order at the venue.",
    access:
      "Confirm market day and stall G-3. Frank’s lists cash. Verify availability and ingredients directly. No EA booking is required or offered.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://westsidemarket.org/portfolio-items/franks-bratwurst/",
      sources: [
        {
          title: "West Side Market · Cleveland",
          url: "https://westsidemarket.org/portfolio-items/franks-bratwurst/",
          note: "Confirm market day and stall G-3. Frank’s lists cash. Verify availability and ingredients directly.",
        },
        {
          title: "thisiscleveland.com · West Side Market",
          url: "https://www.thisiscleveland.com/things-to-do/major-attractions/west-side-market",
          note: "West Side Market · West Side Market | Things to Do in Cleveland OH (thisiscleveland.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "cleveland",
  },
  {
    slug: "prizren-climb-from-shadervan-square-to-the-walls-above-prizren",
    field: "nature",
    title: "Climb from Shadervan Square to the walls above Prizren",
    place: "Prizren, Prizren Fortress",
    summary: "Start beside the fountain and finish above the roofs.",
    kernel:
      "Compare the river crossing below with the line of the walls. Stay clear of conservation areas. Visit in daylight.",
    rootedness:
      "The climb out of Prizren’s centre reveals how the river gathers its streets together.",
    shift: "Start beside the fountain and finish above the roofs.",
    humanReturn: "Compare the river crossing below with the line of the walls.",
    responsibility:
      "Stay on the open paths and leave plants and wildlife undisturbed.",
    evidence:
      "Both references are published by prizrenfortress.com. Check availability directly for your date.",
    duration:
      "Allow time for the return journey and check the last access time.",
    participation: "Self-guided walk.",
    access:
      "Use a marked footpath and check archaeological park access. Uneven ground and steps limit mobility. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://prizrenfortress.com/visitor-information/",
      sources: [
        {
          title: "Prizren Fortress · Prizren",
          url: "https://prizrenfortress.com/visitor-information/",
          note: "Use a marked footpath and check archaeological park access. Uneven ground and steps limit mobility.",
        },
        {
          title: "prizrenfortress.com · Prizren Fortress",
          url: "https://prizrenfortress.com/tickets/",
          note: "Prizren Fortress · Tickets – Prizren Fortress (prizrenfortress.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Kosovo",
    countrySlug: "kosovo",
    regionSlug: "prizren",
  },
  {
    slug: "oslo-go-behind-the-public-foyer-of-oslos-opera-house",
    field: "gather",
    title: "Go behind the public foyer of Oslo’s opera house",
    place: "Oslo, Oslo Opera House",
    summary: "The sloping roof is the public face of a working theatre.",
    kernel:
      "Follow the move from oak-lined public areas towards working spaces. Production schedules decide the route. No stage or rehearsal guarantee.",
    rootedness:
      "In Oslo a tour can reveal how much space a production needs beyond the auditorium.",
    shift: "The sloping roof is the public face of a working theatre.",
    humanReturn:
      "Follow the move from oak-lined public areas towards working spaces.",
    responsibility:
      "Check entry and recording rules for the performance you choose.",
    evidence:
      "Both references are published by operaen.no. Check availability directly for your date.",
    duration: "50 minutes for the guided tour.",
    participation: "Guided visit.",
    access:
      "Book a 50-minute public tour. Check language and ticket releases for the week. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.operaen.no/en/your-visit-at-oslo-operahouse/guided-tours/",
      sources: [
        {
          title: "Oslo Opera House · Oslo",
          url: "https://www.operaen.no/en/your-visit-at-oslo-operahouse/guided-tours/",
          note: "Book a 50-minute public tour. Check language and ticket releases for the week.",
        },
        {
          title: "operaen.no · Oslo Opera House",
          url: "https://www.operaen.no/en/booking/guidedtours",
          note: "Oslo Opera House · Guided tours Desktop HD Copy 94 Obos logo (operaen.no)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Norway",
    countrySlug: "norway",
    regionSlug: "oslo",
  },
  {
    slug: "jakarta-trace-indonesias-islands-from-a-cable-car",
    field: "move",
    title: "Trace Indonesia’s islands from a cable car in Jakarta",
    place: "Jakarta, Taman Mini Indonesia Indah",
    summary: "Look down for a geography lesson drawn in water.",
    kernel:
      "Follow the miniature islands across the water. Compare the view from the car with the regional houses you can enter on land.",
    rootedness:
      "Jakarta’s Taman Mini translates an archipelago into a landscape small enough to cross in minutes.",
    shift: "Look down for a geography lesson drawn in water.",
    humanReturn: "Follow the miniature islands across the water.",
    responsibility:
      "Follow the operator’s access rules and check service changes before setting out.",
    evidence:
      "Public information from tamanmini.com and indonesia.travel. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Passenger journey.",
    access:
      "Check the cable car service and fare separately from park admission. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://tamanmini.com/taman_jelajah_indonesia/en/",
      sources: [
        {
          title: "Taman Mini Indonesia Indah · Jakarta",
          url: "https://tamanmini.com/taman_jelajah_indonesia/en/",
          note: "Check the cable car service and fare separately from park admission.",
        },
        {
          title: "indonesia.travel · Taman Mini Indonesia Indah",
          url: "https://www.indonesia.travel/id/id/destination/java/jakarta/dki-jakarta---taman-mini-indonesia-indah",
          note: "Taman Mini Indonesia Indah · Taman Mini, the Prime Showcase of Indonesia’s Rich Cultural and Natural Diversity (indonesia.travel)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Indonesia",
    countrySlug: "indonesia",
    regionSlug: "jakarta",
  },
  {
    slug: "hannover-walk-the-symmetry-of-hanovers-great-garden",
    field: "restore",
    title: "Walk the symmetry of Hanover’s Great Garden",
    place: "Hannover, Herrenhausen Gardens",
    summary: "A garden changes when you stop following its centre line.",
    kernel:
      "Follow the main axis and then leave it for a side garden. Turn back to see how much of the original view is still visible.",
    rootedness:
      "The formal geometry at Herrenhausen makes even a small detour visible.",
    shift: "A garden changes when you stop following its centre line.",
    humanReturn: "Follow the main axis and then leave it for a side garden.",
    responsibility:
      "Share the space quietly and check access before taking photographs.",
    evidence:
      "Public information from visit-hannover.com and hannover.de. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Check garden admission and the separate water feature calendar. The fountain can be off. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.visit-hannover.com/en/view/content/430155/full/1/448666",
      sources: [
        {
          title: "Herrenhausen Gardens · Hannover",
          url: "https://www.visit-hannover.com/en/view/content/430155/full/1/448666",
          note: "Check garden admission and the separate water feature calendar. The fountain can be off.",
        },
        {
          title: "hannover.de · Herrenhausen Gardens",
          url: "https://www.hannover.de/Media/visit-hannover/Facetten/Haltestellen/Herrenh%C3%A4user-puutarha",
          note: "Herrenhausen Gardens · Royal Gardens of Herrenhausen - Hannover.de (hannover.de)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "hannover",
  },
  {
    slug: "abu-dhabi-find-the-older-fort-inside-abu-dhabis-palace-walls",
    field: "learn",
    title: "Find the older fort inside Abu Dhabi’s palace walls",
    place: "Abu Dhabi, Qasr al-Hosn",
    summary: "A city of towers once looked to a much smaller one.",
    kernel:
      "Compare the inner fort with the later palace against today’s skyline. No artisan demonstration is attached to this visit.",
    rootedness:
      "Abu Dhabi’s fort grew in stages around a protected source of fresh water.",
    shift: "A city of towers once looked to a much smaller one.",
    humanReturn:
      "Compare the inner fort with the later palace against today’s skyline.",
    responsibility:
      "Stay within the visitor areas and leave working equipment to staff.",
    evidence:
      "Public information from qasralhosn.ae and visitabudhabi.ae. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Visit the public displays.",
    access:
      "Use Al Hosn admission and follow the current visitor route. Check room restrictions. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://qasralhosn.ae/en/plan-your-visit",
      sources: [
        {
          title: "Qasr al-Hosn · Abu Dhabi",
          url: "https://qasralhosn.ae/en/plan-your-visit",
          note: "Use Al Hosn admission and follow the current visitor route. Check room restrictions.",
        },
        {
          title: "visitabudhabi.ae · Qasr al-Hosn",
          url: "https://visitabudhabi.ae/en/things-to-do/culture/heritage/qasr-al-hosn",
          note: "Qasr al-Hosn · Qasr Al Hosn | Landmarks | Experience Abu Dhabi (visitabudhabi.ae)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Arab Emirates",
    countrySlug: "united-arab-emirates",
    regionSlug: "abu-dhabi",
  },
  {
    slug: "yerevan-go-up-inside-yerevans-cascade-and-walk-down-outside",
    field: "witness",
    title: "Go up inside Yerevan’s Cascade and walk down outside",
    place: "Yerevan, Yerevan Cascade",
    summary: "The same hill gives you two journeys.",
    kernel:
      "The enclosed ascent conceals the skyline that the outdoor terraces give back. Check escalator service and weather.",
    rootedness:
      "Yerevan’s Cascade sets an interior ascent behind a monumental outdoor staircase.",
    shift: "The same hill gives you two journeys.",
    humanReturn:
      "The enclosed ascent conceals the skyline that the outdoor terraces give back.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Public information from cca.am and visityerevan.am. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Self-guided walk.",
    access:
      "Check Escalator Gallery times separately from exhibition hours. A stepped descent is optional. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://cca.am/The-Cascade-Complex",
      sources: [
        {
          title: "Yerevan Cascade · Yerevan",
          url: "https://cca.am/The-Cascade-Complex",
          note: "Check Escalator Gallery times separately from exhibition hours. A stepped descent is optional.",
        },
        {
          title: "visityerevan.am · Yerevan Cascade",
          url: "https://www.visityerevan.am/places/details/51/en/",
          note: "Yerevan Cascade · Visit Yerevan (visityerevan.am)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Armenia",
    countrySlug: "armenia",
    regionSlug: "yerevan",
  },
  {
    slug: "aarhus-watch-a-cooper-make-a-curve-from-straight-staves",
    field: "make",
    title: "Watch a cooper make a curve from straight staves in Aarhus",
    place: "Aarhus, Den Gamle By",
    summary: "A barrel holds its shape without square corners.",
    kernel:
      "Look at the changing width of a stave before the hoop pulls the vessel together.",
    rootedness:
      "The cooper’s trade in Aarhus shows how wood once made liquids portable.",
    shift: "A barrel holds its shape without square corners.",
    humanReturn:
      "Look at the changing width of a stave before the hoop pulls the vessel together.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Public information from dengamleby.dk and visitaarhus.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Observe the work from the visitor area.",
    access:
      "Match a visit to Den Gamle By with a published cooper demonstration. Confirm language on site. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.dengamleby.dk/planlaeg-besog/udforsk-byen/handvaerkere/bodker/",
      sources: [
        {
          title: "Den Gamle By · Aarhus",
          url: "https://www.dengamleby.dk/planlaeg-besog/udforsk-byen/handvaerkere/bodker/",
          note: "Match a visit to Den Gamle By with a published cooper demonstration. Confirm language on site.",
        },
        {
          title: "visitaarhus.com · Den Gamle By",
          url: "https://www.visitaarhus.com/aarhus-region/plan-your-trip/den-gamle-by-the-old-town-museum-gdk631880",
          note: "Den Gamle By · Den Gamle By in Aarhus | VisitAarhus (visitaarhus.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Denmark",
    countrySlug: "denmark",
    regionSlug: "aarhus",
  },
  {
    slug: "cork-have-lunch-above-corks-english-market",
    field: "taste",
    title: "Have lunch above Cork’s English Market",
    place: "Cork, English Market",
    summary: "The shortest route from shopping to lunch is upstairs.",
    kernel:
      "Look down from the gallery after ordering. The relationship between counter and kitchen is the reason to stop.",
    rootedness:
      "Farmgate’s gallery keeps Cork’s market traders in sight while you eat.",
    shift: "The shortest route from shopping to lunch is upstairs.",
    humanReturn: "Look down from the gallery after ordering.",
    responsibility:
      "Ask about ingredients and allergens before ordering. Allow the counter staff space to work.",
    evidence:
      "Public information from farmgatecork.ie and discoverireland.ie. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Order at the venue.",
    access:
      "Check Farmgate’s current lunch menu and market days. Ask which ingredients came upstairs that morning. No EA booking is required or offered.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://www.farmgatecork.ie/menu/",
      sources: [
        {
          title: "English Market · Cork",
          url: "https://www.farmgatecork.ie/menu/",
          note: "Check Farmgate’s current lunch menu and market days. Ask which ingredients came upstairs that morning.",
        },
        {
          title: "discoverireland.ie · English Market",
          url: "https://www.discoverireland.ie/cork/farmgate",
          note: "English Market · Visit Farmgate with Discover Ireland (discoverireland.ie)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Ireland",
    countrySlug: "ireland",
    regionSlug: "cork",
  },
  {
    slug: "salford-find-the-canal-steps-where-worsley-passengers-boarded",
    field: "nature",
    title: "Find the canal steps where Worsley passengers boarded",
    place: "Salford, Bridgewater Canal",
    summary: "A staircase ending at water once made perfect sense.",
    kernel:
      "The packet steps make the canal legible as a passenger route. Look towards Packet House. The nearby RHS garden is a separate visit.",
    rootedness:
      "Worsley’s canal carried people through a landscape organised around the movement of coal.",
    shift: "A staircase ending at water once made perfect sense.",
    humanReturn:
      "The packet steps make the canal legible as a passenger route.",
    responsibility:
      "Stay on the open paths and leave plants and wildlife undisturbed.",
    evidence:
      "Public information from bridgewatercanal.co.uk and visitsalford.info. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent nature walk.",
    access:
      "Public towpath. Check local diversions and use designated paths beside the water. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://bridgewatercanal.co.uk/things-to-do/walking/",
      sources: [
        {
          title: "Bridgewater Canal · Salford",
          url: "https://bridgewatercanal.co.uk/things-to-do/walking/",
          note: "Public towpath. Check local diversions and use designated paths beside the water.",
        },
        {
          title: "visitsalford.info · Bridgewater Canal",
          url: "https://www.visitsalford.info/what-to-see-and-do/worsley/",
          note: "Bridgewater Canal · Worsley | Visit Salford (visitsalford.info)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "salford",
  },
  {
    slug: "san-francisco-listen-for-the-handover-between-two-soloists-at-sfjazz",
    field: "gather",
    title: "Listen for the handover between two soloists at SFJAZZ",
    place: "San Francisco, SFJAZZ Center",
    summary: "Catch the instant a solo becomes an invitation.",
    kernel:
      "Listen for a phrase that survives the change of player. Can you hear the same rhythm underneath a different sequence of notes?",
    rootedness:
      "The purpose-built jazz centre in Hayes Valley puts improvisation at the centre of a San Francisco night.",
    shift: "Catch the instant a solo becomes an invitation.",
    humanReturn: "Listen for a phrase that survives the change of player.",
    responsibility:
      "Check entry and recording rules for the performance you choose.",
    evidence:
      "Both references are published by sfjazz.org. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Attend a performance.",
    access:
      "Choose a ticketed ensemble at the SFJAZZ Center from the 2026–27 season. Confirm the room and age policy. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.sfjazz.org/tickets/packages/2026-27-season-take-5-packages/",
      sources: [
        {
          title: "SFJAZZ Center · San Francisco",
          url: "https://www.sfjazz.org/tickets/packages/2026-27-season-take-5-packages/",
          note: "Choose a ticketed ensemble at the SFJAZZ Center from the 2026–27 season. Confirm the room and age policy.",
        },
        {
          title: "sfjazz.org · SFJAZZ Center",
          url: "https://www.sfjazz.org/visit/first-timer-guide/",
          note: "SFJAZZ Center · First Timer Guide (sfjazz.org)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "san-francisco",
  },
  {
    slug: "budapest-listen-for-the-rack-on-budapests-climb-into-the-buda-hills",
    field: "move",
    title: "Listen for the rack on Budapest’s climb into the Buda hills",
    place: "Budapest, Budapest Cog-wheel Railway",
    summary: "A third rail supplies the grip.",
    kernel:
      "Follow the toothed centre rail from the platform. This is separate from the Children’s Railway.",
    rootedness:
      "Budapest’s cog railway climbs the Buda slopes with a toothed rack between the running rails.",
    shift: "A third rail supplies the grip.",
    humanReturn: "Follow the toothed centre rail from the platform.",
    responsibility:
      "Follow the operator’s access rules and check service changes before setting out.",
    evidence:
      "Public information from bkk.hu and bkv.hu. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Passenger journey.",
    access:
      "Check BKK for line 60 and replacement buses. Ride only on a rail operating day. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://bkk.hu/en/visiting-budapest/special-transport-services/",
      sources: [
        {
          title: "Budapest Cog-wheel Railway · Budapest",
          url: "https://bkk.hu/en/visiting-budapest/special-transport-services/",
          note: "Check BKK for line 60 and replacement buses. Ride only on a rail operating day.",
        },
        {
          title: "bkv.hu · Budapest Cog-wheel Railway",
          url: "https://bkv.hu/en/content/special_services_en",
          note: "Budapest Cog-wheel Railway · BKV (bkv.hu)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Hungary",
    countrySlug: "hungary",
    regionSlug: "budapest",
  },
  {
    slug: "zurich-climb-through-the-steel-frame-of-zurichs-vertical-garden",
    field: "restore",
    title: "Climb through the steel frame of Zürich’s vertical garden",
    place: "Zürich, MFO-Park",
    summary: "The walls grow their own shade.",
    kernel:
      "The dimensions of a former machine works survive in a planted steel hall. Leaf cover changes with the season.",
    rootedness:
      "Zürich’s former industrial district has a public garden held upright by a building-sized trellis.",
    shift: "The walls grow their own shade.",
    humanReturn:
      "The dimensions of a former machine works survive in a planted steel hall.",
    responsibility:
      "Share the space quietly and check access before taking photographs.",
    evidence:
      "Public information from zuerich.com and baslerhofmann.ch. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Use the public park and only open stairways. Stay at ground level if surfaces are wet or upper access is restricted. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.zuerich.com/en/visit/nature/mfo-park",
      sources: [
        {
          title: "MFO-Park · Zürich",
          url: "https://www.zuerich.com/en/visit/nature/mfo-park",
          note: "Use the public park and only open stairways. Stay at ground level if surfaces are wet or upper access is restricted.",
        },
        {
          title: "baslerhofmann.ch · MFO-Park",
          url: "https://www.baslerhofmann.ch/en/reference/mfo-park-zurich-oerlikon-steel-structure-greening",
          note: "MFO-Park · MFO Park Zurich Oerlikon: Steel structure greening (baslerhofmann.ch)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Switzerland",
    countrySlug: "switzerland",
    regionSlug: "zurich",
  },
  {
    slug: "bengaluru-work-out-how-a-zipper-moves-in-bengalurus-engine-hall",
    field: "learn",
    title: "Work out how a zipper moves in Bengaluru’s Engine Hall",
    place: "Bengaluru, Visvesvaraya Industrial and Technological Museum",
    summary: "A fastener on your jacket belongs in an engine hall.",
    kernel:
      "Start with the model of the zipper. Compare the work done by a small wedge with the movement of parts in the larger machines nearby.",
    rootedness:
      "Bengaluru’s exhibits use familiar movements to explain how machines turn one force into another.",
    shift: "A fastener on your jacket belongs in an engine hall.",
    humanReturn: "Start with the model of the zipper.",
    responsibility:
      "Stay within the visitor areas and leave working equipment to staff.",
    evidence:
      "Public information from vismuseum.gov.in and mail.vismuseum.gov.in. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Public visitor activities.",
    access:
      "Check museum holidays. Use the interactive displays as directed by staff. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.vismuseum.gov.in/vitm/",
      sources: [
        {
          title: "Visvesvaraya Industrial and Technological Museum · Bengaluru",
          url: "https://www.vismuseum.gov.in/vitm/",
          note: "Check museum holidays. Use the interactive displays as directed by staff.",
        },
        {
          title:
            "mail.vismuseum.gov.in · Visvesvaraya Industrial and Technological Museum",
          url: "https://mail.vismuseum.gov.in/engine-hall.php",
          note: "Visvesvaraya Industrial and Technological Museum · Engine Hall (mail.vismuseum.gov.in)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "India",
    countrySlug: "india",
    regionSlug: "bengaluru",
  },
  {
    slug: "siem-reap-compare-two-hand-gestures-in-siem-reaps-buddhist-sculpture-galleries",
    field: "witness",
    title:
      "Compare two hand gestures in Siem Reap’s Buddhist sculpture galleries",
    place: "Siem Reap, Angkor National Museum",
    summary: "A hand can change the meaning of an entire figure.",
    kernel:
      "Look at the palms before reading the labels. Compare two figures and find the small change in finger position that distinguishes them.",
    rootedness:
      "Siem Reap’s collection lets you compare the vocabulary of gestures across Khmer sculpture.",
    shift: "A hand can change the meaning of an entire figure.",
    humanReturn: "Look at the palms before reading the labels.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Public information from angkornationalmuseum.com and lonelyplanet.com. Check availability directly for your date.",
    duration: "EA suggests about 90 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Use public museum hours for the season and follow gallery photography rules. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://angkornationalmuseum.com/",
      sources: [
        {
          title: "Angkor National Museum · Siem Reap",
          url: "https://angkornationalmuseum.com/",
          note: "Use public museum hours for the season and follow gallery photography rules.",
        },
        {
          title: "lonelyplanet.com · Angkor National Museum",
          url: "https://www.lonelyplanet.com/points-of-interest/angkor-national-museum/1059834",
          note: "Angkor National Museum · Angkor National Museum | Siem Reap, Cambodia | Attractions - Lonely Planet (lonelyplanet.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Cambodia",
    countrySlug: "cambodia",
    regionSlug: "siem-reap",
  },
  {
    slug: "zaandam-see-a-wooden-shoe-copied-from-a-turning-model",
    field: "make",
    title: "See a wooden shoe copied from a turning model in Zaandam",
    place: "Zaandam, Zaanse Schans",
    summary: "Watch two pieces of wood rotate together.",
    kernel:
      "Watch the wooden pattern and the blank together. A paired movement turns one shape into another.",
    rootedness:
      "The copying machine at Zaanse Schans transfers the shape of one shoe to the next.",
    shift: "Watch two pieces of wood rotate together.",
    humanReturn: "Watch the wooden pattern and the blank together.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Public information from woodenshoes.nl and zaans.nl. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Observe the work from the visitor area.",
    access:
      "Check demonstration hours and current site access. Visitors observe the cutting equipment. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.woodenshoes.nl/",
      sources: [
        {
          title: "Zaanse Schans · Zaandam",
          url: "https://www.woodenshoes.nl/",
          note: "Check demonstration hours and current site access. Visitors observe the cutting equipment.",
        },
        {
          title: "zaans.nl · Zaanse Schans",
          url: "https://www.zaans.nl/en/locations/1912762339/clog-factory-de-zaanse-schans",
          note: "Zaanse Schans · Klompenmakerij De Zaanse Schans | Zaans.nl (zaans.nl)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "zaandam",
  },
  {
    slug: "ghent-break-through-the-shell-of-a-fresh-ghent-cuberdon",
    field: "taste",
    title: "Break through the shell of a fresh Ghent cuberdon",
    place: "Ghent, Cuberdon",
    summary: "Ghent’s purple cone has two textures.",
    kernel:
      "The centre slowly crystallises. Texture explains why the purple cone travels less well than chocolate.",
    rootedness:
      "The centre of a fresh cuberdon remains soft beneath a thin sugar shell.",
    shift: "Ghent’s purple cone has two textures.",
    humanReturn: "The centre slowly crystallises.",
    responsibility:
      "Ask about ingredients and allergens before ordering. Allow the counter staff space to work.",
    evidence:
      "Public information from temmermanconfiserie.com and visit.gent.be. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Order at the venue.",
    access:
      "Check the confectioner’s shop hours and availability. The image shows a street cart, not a specific shop. No EA booking is required or offered.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://www.temmermanconfiserie.com/en/our-shops/",
      sources: [
        {
          title: "Cuberdon · Ghent",
          url: "https://www.temmermanconfiserie.com/en/our-shops/",
          note: "Check the confectioner’s shop hours and availability. The image shows a street cart, not a specific shop.",
        },
        {
          title: "visit.gent.be · Cuberdon",
          url: "https://visit.gent.be/en/cuberdons?context=tourist",
          note: "Cuberdon · Cuberdons | Visit Gent (visit.gent.be)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Belgium",
    countrySlug: "belgium",
    regionSlug: "ghent",
  },
  {
    slug: "kanazawa-look-for-the-ropes-holding-kanazawas-pines-above-the-snow",
    field: "nature",
    title: "Look for the ropes holding Kanazawa’s pines above the snow",
    place: "Kanazawa, Kenroku-en",
    summary: "Winter draws lines in the air above Kanazawa.",
    kernel:
      "Follow the ropes from a single support out to the branches. Look at how the weight of wet snow would reach the ground.",
    rootedness:
      "Ropes spread the weight of snow across the branches of carefully trained pines.",
    shift: "Winter draws lines in the air above Kanazawa.",
    humanReturn: "Follow the ropes from a single support out to the branches.",
    responsibility:
      "Stay on the open paths and leave plants and wildlife undisturbed.",
    evidence:
      "Both references are published by visitkanazawa.jp. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent nature walk.",
    access:
      "Visit in winter and check the garden calendar. Installation usually ends by mid-December. Snow and installation work depend on the date. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://visitkanazawa.jp/en/spot/detail_10106.html",
      sources: [
        {
          title: "Kenroku-en · Kanazawa",
          url: "https://visitkanazawa.jp/en/spot/detail_10106.html",
          note: "Visit in winter and check the garden calendar. Installation usually ends by mid-December. Snow and installation work depend on the date.",
        },
        {
          title: "visitkanazawa.jp · Kenroku-en",
          url: "https://visitkanazawa.jp/en/spot/detail_50425.html",
          note: "Kenroku-en · Yukitsuri Installation at Kenrokuen Garden｜Explore｜VISIT KANAZAWA, JAPAN - Official Travel Guide (visitkanazawa.jp)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "kanazawa",
  },
  {
    slug: "auckland-hear-a-hall-change-colour-with-one-organ-stop",
    field: "gather",
    title: "Hear a hall change colour with one organ stop in Auckland",
    place: "Auckland, Auckland Town Hall",
    summary: "The pipes are part of the architecture.",
    kernel:
      "Choose the Great Hall and hear how one instrument can change the weight of the room.",
    rootedness:
      "In Auckland’s Great Hall a change of register can seem to change the size of the room.",
    shift: "The pipes are part of the architecture.",
    humanReturn:
      "Choose the Great Hall and hear how one instrument can change the weight of the room.",
    responsibility:
      "Check entry and recording rules for the performance you choose.",
    evidence:
      "Public information from aucklandtownhallorgan.nz and aucklandlive.co.nz. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Attend a performance.",
    access:
      "The organ calendar lists 2027 dates starting in May. Confirm admission for that recital. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://aucklandtownhallorgan.nz/whats-on",
      sources: [
        {
          title: "Auckland Town Hall · Auckland",
          url: "https://aucklandtownhallorgan.nz/whats-on",
          note: "The organ calendar lists 2027 dates starting in May. Confirm admission for that recital.",
        },
        {
          title: "aucklandlive.co.nz · Auckland Town Hall",
          url: "https://www.aucklandlive.co.nz/venue/auckland-town-hall",
          note: "Auckland Town Hall · Auckland Town Hall | Hōro ā-Tāone o Tāmaki Makaurau | Auckland Live Menu Bell Auckland Live Bell Search Left Arrow Chevron Chevron Close Chevron Close Chevron Calender Add Calender (aucklandlive.co.nz)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "New Zealand",
    countrySlug: "new-zealand",
    regionSlug: "auckland",
  },
  {
    slug: "hamburg-walk-under-the-elbe-between-the-old-lift-shafts",
    field: "move",
    title: "Walk under the Elbe between the old lift shafts",
    place: "Hamburg, Old Elbe Tunnel",
    summary: "The harbour continues above your head.",
    kernel:
      "Look for the reliefs in the tiled passage. The ships arriving at the Landungsbrücken pass overhead.",
    rootedness:
      "Hamburg’s old pedestrian passage preserves the scale of a working crossing built to reach the docks.",
    shift: "The harbour continues above your head.",
    humanReturn: "Look for the reliefs in the tiled passage.",
    responsibility:
      "Follow the operator’s access rules and check service changes before setting out.",
    evidence:
      "Public information from hamburg-port-authority.de and hamburg.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Self-guided walk.",
    access:
      "Check the port authority’s operating notices and lift availability. Stick to pedestrian space. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.hamburg-port-authority.de/en/road-network/information-st-pauli-elbtunnel/",
      sources: [
        {
          title: "Old Elbe Tunnel · Hamburg",
          url: "https://www.hamburg-port-authority.de/en/road-network/information-st-pauli-elbtunnel/",
          note: "Check the port authority’s operating notices and lift availability. Stick to pedestrian space.",
        },
        {
          title: "hamburg.com · Old Elbe Tunnel",
          url: "https://www.hamburg.com/visitors/sights/architecture/old-elbe-tunnel-19380",
          note: "Old Elbe Tunnel · Old Elbe Tunnel - Hamburg's must-see Attraction (hamburg.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "hamburg",
  },
  {
    slug: "london-look-for-the-theatre-inside-the-barbicans-glass-garden",
    field: "restore",
    title: "Look for the theatre inside the Barbican’s glass garden",
    place: "London, Barbican Conservatory",
    summary: "The Barbican’s tropical garden has a theatre at its core.",
    kernel:
      "Find how tropical planting fits around the theatre’s fly tower. A performance ticket does not confer garden access.",
    rootedness:
      "Planting softens the concrete mass of the stage tower in the City of London.",
    shift: "The Barbican’s tropical garden has a theatre at its core.",
    humanReturn:
      "Find how tropical planting fits around the theatre’s fly tower.",
    responsibility:
      "Share the space quietly and check access before taking photographs.",
    evidence:
      "Both references are published by barbican.org.uk. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Independent visit.",
    access:
      "Reserve a free ticket for a public opening. Check the calendar before travelling as dates are released in batches. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.barbican.org.uk/whats-on/2026/event/visit-the-conservatory",
      sources: [
        {
          title: "Barbican Conservatory · London",
          url: "https://www.barbican.org.uk/whats-on/2026/event/visit-the-conservatory",
          note: "Reserve a free ticket for a public opening. Check the calendar before travelling as dates are released in batches.",
        },
        {
          title: "barbican.org.uk · Barbican Conservatory",
          url: "https://www.barbican.org.uk/whats-on/tours-public-spaces",
          note: "Barbican Conservatory · What's on – Tours & public spaces | Barbican (barbican.org.uk)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "london",
  },
  {
    slug: "abu-dhabi-follow-the-shifting-patches-of-daylight-under-the-louvre-abu-dhabi-dome",
    field: "learn",
    title:
      "Follow the shifting patches of daylight under the Louvre Abu Dhabi dome",
    place: "Abu Dhabi, Louvre Abu Dhabi",
    summary: "Watch the floor as carefully as the art.",
    kernel:
      "Look at a single white wall as filtered light moves across it. The roof draws on palm shade. The effect depends on sunlight.",
    rootedness:
      "Abu Dhabi’s waterfront museum filters the sun through layers of patterned metal above its passages.",
    shift: "Watch the floor as carefully as the art.",
    humanReturn:
      "Look at a single white wall as filtered light moves across it.",
    responsibility:
      "Stay within the visitor areas and leave working equipment to staff.",
    evidence:
      "Public information from visitabudhabi.ae and louvreabudhabi.ae. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Visit the public displays.",
    access:
      "Use museum hours and ticketing. Confirm outdoor access and allow for heat. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://visitabudhabi.ae/things-to-do/culture/museums-and-art/louvre-abu-dhabi",
      sources: [
        {
          title: "Louvre Abu Dhabi · Abu Dhabi",
          url: "https://visitabudhabi.ae/things-to-do/culture/museums-and-art/louvre-abu-dhabi",
          note: "Use museum hours and ticketing. Confirm outdoor access and allow for heat.",
        },
        {
          title: "louvreabudhabi.ae · Louvre Abu Dhabi",
          url: "https://www.louvreabudhabi.ae/en/about-us/architecture",
          note: "Louvre Abu Dhabi · Abu Dhabi Architecture | Louvre Abu Dhabi (louvreabudhabi.ae)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Arab Emirates",
    countrySlug: "united-arab-emirates",
    regionSlug: "abu-dhabi",
  },
  {
    slug: "cognac-look-for-a-royal-residence-inside-cognacs-cellars",
    field: "witness",
    title: "Look for a royal residence inside Cognac’s cellars",
    place: "Cognac, Château de Cognac",
    summary: "A château can make a good cellar.",
    kernel:
      "Trace the change from the birthplace of François I to a cognac house. Keep alcohol optional and separate from any other estate visit.",
    rootedness:
      "In Cognac stone walls beside the Charente now shelter a different kind of inheritance.",
    shift: "A château can make a good cellar.",
    humanReturn:
      "Trace the change from the birthplace of François I to a cognac house.",
    responsibility:
      "Alcohol is optional and subject to local age restrictions. Arrange a safe journey home.",
    evidence:
      "Public information from chateaudecognac.com and destination-cognac.com. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Book the advertised visit.",
    access:
      "Check the château’s current historical tour, language, age terms and included rooms before booking. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.chateaudecognac.com/plan-your-visit/",
      sources: [
        {
          title: "Château de Cognac · Cognac",
          url: "https://www.chateaudecognac.com/plan-your-visit/",
          note: "Check the château’s current historical tour, language, age terms and included rooms before booking.",
        },
        {
          title: "destination-cognac.com · Château de Cognac",
          url: "https://www.destination-cognac.com/en/visits-heritage/chateau-de-cognac-baron-otard-and-dusse-cognacs/",
          note: "Château de Cognac · Château de Cognac - BARON OTARD AND D'USSÉ COGNACS in Cognac - Cognac Tourism (destination-cognac.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "cognac",
  },
  {
    slug: "naples-find-a-present-day-neapolitan-in-a-traditional-crib-scene",
    field: "make",
    title: "Find a present-day Neapolitan in a traditional crib scene",
    place: "Naples, Via San Gregorio Armeno",
    summary: "Look for this year among the shepherds.",
    kernel:
      "Look among the small trades and figures for a face from this year. Workshop access is separate.",
    rootedness:
      "Naples’ nativity makers bring the news and familiar faces into an old street of miniature scenes.",
    shift: "Look for this year among the shepherds.",
    humanReturn:
      "Look among the small trades and figures for a face from this year.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Public information from italia.it and arteferrigno.it. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Explore the craft displays.",
    access:
      "Walk San Gregorio Armeno during shop hours. Ask before photographing artisans or displays. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.italia.it/it/campania/napoli/san-gregorio-armeno",
      sources: [
        {
          title: "Via San Gregorio Armeno · Naples",
          url: "https://www.italia.it/it/campania/napoli/san-gregorio-armeno",
          note: "Walk San Gregorio Armeno during shop hours. Ask before photographing artisans or displays.",
        },
        {
          title: "arteferrigno.it · Via San Gregorio Armeno",
          url: "https://arteferrigno.it/pages/chi-siamo-1",
          note: "Via San Gregorio Armeno · Chi siamo – Ferrigno1836    American Express Apple Pay Bancontact Google Pay iDEAL Wero Klarna Maestro Mastercard MobilePay PayPal Satispay Shop Pay Union Pay Visa (arteferrigno.it)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "naples",
  },
  {
    slug: "new-orleans-try-chicory-coffee-alongside-a-hot-beignet",
    field: "taste",
    title: "Try chicory coffee alongside a hot beignet in New Orleans",
    place: "New Orleans, Café du Monde",
    summary: "The sugar lands everywhere.",
    kernel:
      "Taste the coffee before and after a bite of beignet. Watch the sugar disappear into the hot dough where you have torn it.",
    rootedness:
      "In the French Market a hot square of fried dough makes a useful foil for the bitter edge of chicory.",
    shift: "The sugar lands everywhere.",
    humanReturn: "Taste the coffee before and after a bite of beignet.",
    responsibility:
      "Ask about ingredients and allergens before ordering. Allow the counter staff space to work.",
    evidence:
      "Both references are published by shop.cafedumonde.com. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Order at the venue.",
    access:
      "Use current French Market hours for 800 Decatur Street. Check ingredients and payment on the day. No EA booking is required or offered.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://shop.cafedumonde.com/locations/",
      sources: [
        {
          title: "Café du Monde · New Orleans",
          url: "https://shop.cafedumonde.com/locations/",
          note: "Use current French Market hours for 800 Decatur Street. Check ingredients and payment on the day.",
        },
        {
          title: "shop.cafedumonde.com · Café du Monde",
          url: "https://shop.cafedumonde.com/history/",
          note: "Café du Monde · About Cafe Du Monde • Cafe Du Monde New Orleans (shop.cafedumonde.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "new-orleans",
  },
  {
    slug: "krakow-walk-the-spiral-of-krakows-hand-built-mound",
    field: "nature",
    title: "Walk the spiral of Kraków’s hand-built mound",
    place: "Kraków, Kościuszko Mound",
    summary: "A city built a monument one load of earth at a time.",
    kernel:
      "Follow one curve at a time to see the city repeatedly from a changing height. The point is the earthwork as a collective memorial.",
    rootedness:
      "Kraków’s mound gives the climb and the act of commemoration the same shape.",
    shift: "A city built a monument one load of earth at a time.",
    humanReturn:
      "Follow one curve at a time to see the city repeatedly from a changing height.",
    responsibility:
      "Stay on the open paths and leave plants and wildlife undisturbed.",
    evidence:
      "Public information from kopieckosciuszki.pl and visitmalopolska.pl. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Self-guided walk.",
    access:
      "Check daily admission and final entry before heading up. The incline and winter surface can limit access. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://kopieckosciuszki.pl/en/opening-hours/",
      sources: [
        {
          title: "Kościuszko Mound · Kraków",
          url: "https://kopieckosciuszki.pl/en/opening-hours/",
          note: "Check daily admission and final entry before heading up. The incline and winter surface can limit access.",
        },
        {
          title: "visitmalopolska.pl · Kościuszko Mound",
          url: "https://visitmalopolska.pl/en_GB/obiekt/-/poi/krakow-kopiec-kosciuszki",
          note: "Kościuszko Mound · Kościuszko Mound in Kraków - Obiekt - VisitMalopolska (visitmalopolska.pl)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Poland",
    countrySlug: "poland",
    regionSlug: "krakow",
  },
  {
    slug: "budapest-hear-a-short-performance-inside-budapests-opera-house",
    field: "gather",
    title: "Hear a short performance inside Budapest’s opera house",
    place: "Budapest, Hungarian State Opera House",
    summary: "A few minutes of singing can explain a room.",
    kernel:
      "Compare the sound of one voice close by with the distance to the upper boxes.",
    rootedness:
      "Budapest’s opera tour puts a human voice against the scale of its gilded auditorium.",
    shift: "A few minutes of singing can explain a room.",
    humanReturn:
      "Compare the sound of one voice close by with the distance to the upper boxes.",
    responsibility:
      "Check entry and recording rules for the performance you choose.",
    evidence:
      "Public information from opera.hu and jegy.opera.hu. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Guided visit.",
    access:
      "Choose an OperaTour language and time. Check the music segment and any rehearsal exclusions. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.opera.hu/en/about-us/guided-tours/operatour-8211-guided-tours-at-the-restored-opera-house/",
      sources: [
        {
          title: "Hungarian State Opera House · Budapest",
          url: "https://www.opera.hu/en/about-us/guided-tours/operatour-8211-guided-tours-at-the-restored-opera-house/",
          note: "Choose an OperaTour language and time. Check the music segment and any rehearsal exclusions.",
        },
        {
          title: "jegy.opera.hu · Hungarian State Opera House",
          url: "https://jegy.opera.hu/program/operatour-magyarhun-i-133143?lang=en",
          note: "Hungarian State Opera House · Opera | Buy tickets (jegy.opera.hu)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Hungary",
    countrySlug: "hungary",
    regionSlug: "budapest",
  },
  {
    slug: "bergen-follow-bergens-rooftops-into-the-woods-on-flibanen",
    field: "move",
    title: "Follow Bergen’s rooftops into the woods on Fløibanen",
    place: "Bergen, Fløibanen",
    summary: "Bergen’s city transport runs straight into walking country.",
    kernel:
      "Look for the point on the ascent where the harbour finally comes into view as a single shape.",
    rootedness:
      "The funicular makes the hillside above the harbour part of an ordinary afternoon.",
    shift: "Bergen’s city transport runs straight into walking country.",
    humanReturn:
      "Look for the point on the ascent where the harbour finally comes into view as a single shape.",
    responsibility:
      "Follow the operator’s access rules and check service changes before setting out.",
    evidence:
      "Public information from floyen.no and en.visitbergen.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Passenger journey.",
    access:
      "Check the operating calendar and pick a return trip if the descent on foot is unsuitable. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.floyen.no/en/floibanen/prices-and-ticket-types",
      sources: [
        {
          title: "Fløibanen · Bergen",
          url: "https://www.floyen.no/en/floibanen/prices-and-ticket-types",
          note: "Check the operating calendar and pick a return trip if the descent on foot is unsuitable.",
        },
        {
          title: "en.visitbergen.com · Fløibanen",
          url: "https://en.visitbergen.com/things-to-do/floibanen-funicular-p822813",
          note: "Fløibanen · Fløibanen funicular - visitBergen.com (en.visitbergen.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Norway",
    countrySlug: "norway",
    regionSlug: "bergen",
  },
  {
    slug: "seoul-take-a-quiet-pine-walk-between-royal-burial-mounds",
    field: "restore",
    title: "Take a quiet pine walk between royal burial mounds in Seoul",
    place: "Seoul, Seonjeongneung",
    summary: "Gangnam has a different pace among the pines.",
    kernel:
      "Listen for the traffic falling away inside a protected landscape surrounded by Gangnam.",
    rootedness:
      "The open ground around these royal tombs still separates places of ceremony from the street.",
    shift: "Gangnam has a different pace among the pines.",
    humanReturn:
      "Listen for the traffic falling away inside a protected landscape surrounded by Gangnam.",
    responsibility:
      "Share the space quietly and check access before taking photographs.",
    evidence:
      "Public information from english.visitseoul.net and world.seoul.go.kr. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Check the heritage site calendar. Stay on authorised paths and respect ritual closures. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://english.visitseoul.net/attractions/Seonjeongneung-Tomb/ENP001414",
      sources: [
        {
          title: "Seonjeongneung · Seoul",
          url: "https://english.visitseoul.net/attractions/Seonjeongneung-Tomb/ENP001414",
          note: "Check the heritage site calendar. Stay on authorised paths and respect ritual closures.",
        },
        {
          title: "world.seoul.go.kr · Seonjeongneung",
          url: "https://world.seoul.go.kr/seoul-seonjeongneung-royal-tomb/",
          note: "Seonjeongneung · Seoul: Seonjeongneung Royal Tomb - Seoul (world.seoul.go.kr)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "South Korea",
    countrySlug: "south-korea",
    regionSlug: "seoul",
  },
  {
    slug: "meissen-find-the-palace-rooms-that-became-a-porcelain-factory-in-meissen",
    field: "learn",
    title: "Find the palace rooms that became a porcelain factory in Meissen",
    place: "Meißen, Albrechtsburg",
    summary: "Porcelain once needed a palace.",
    kernel:
      "A courtly building became a manufacturing site. Look at the vaults as evidence of its earlier purpose. No current production here.",
    rootedness:
      "Meissen’s early factory occupied rooms intended for a court high above the Elbe.",
    shift: "Porcelain once needed a palace.",
    humanReturn: "A courtly building became a manufacturing site.",
    responsibility:
      "Stay within the visitor areas and leave working equipment to staff.",
    evidence:
      "Public information from visit-dresden-elbland.de and porzellan-museum.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Visit the public displays.",
    access:
      "Use public castle entry and check holiday exceptions. The modern porcelain works has separate admission. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.visit-dresden-elbland.de/en/poi/albrechtsburg-meissen/",
      sources: [
        {
          title: "Albrechtsburg · Meißen",
          url: "https://www.visit-dresden-elbland.de/en/poi/albrechtsburg-meissen/",
          note: "Use public castle entry and check holiday exceptions. The modern porcelain works has separate admission.",
        },
        {
          title: "porzellan-museum.com · Albrechtsburg",
          url: "https://www.porzellan-museum.com/en/porcelain-foundation/translate-to-english-schulmaterial/translate-to-english-produktionsstaetten/",
          note: "Albrechtsburg · Production sites - Porcelain Foundation - Meissen Porcelain Museum (porzellan-museum.com)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "meissen",
  },
  {
    slug: "ho-chi-minh-city-follow-coloured-light-around-a-saigon-museum-courtyard",
    field: "witness",
    title: "Follow coloured light around a Saigon museum courtyard",
    place: "Ho Chi Minh City, Ho Chi Minh City Museum of Fine Arts",
    summary: "A window can colour the whole walk.",
    kernel:
      "Use the courtyard, tiles and stained glass to read a former residence. Light varies. The old lift is an architectural detail only.",
    rootedness:
      "The former Saigon residence that houses the fine arts museum wraps its galleries around a courtyard.",
    shift: "A window can colour the whole walk.",
    humanReturn:
      "Use the courtyard, tiles and stained glass to read a former residence.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Public information from hello.hochiminhcity.gov.vn and vietnamairlines.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "City information flags conflicting Monday hours. Choose another day and confirm the opening before travelling. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://hello.hochiminhcity.gov.vn/en/discover/bao-tang-my-thuat-tp-hcm",
      sources: [
        {
          title: "Ho Chi Minh City Museum of Fine Arts · Ho Chi Minh City",
          url: "https://hello.hochiminhcity.gov.vn/en/discover/bao-tang-my-thuat-tp-hcm",
          note: "City information flags conflicting Monday hours. Choose another day and confirm the opening before travelling.",
        },
        {
          title: "vietnamairlines.com · Ho Chi Minh City Museum of Fine Arts",
          url: "https://www.vietnamairlines.com/sa/en/plan-book/travel/travel-guide/ho-chi-minh-city-museum-of-fine-arts",
          note: "Ho Chi Minh City Museum of Fine Arts · Vietnam Airlines | Ho Chi Minh City Museum of Fine Arts - Guide for Art Enthusiasts (vietnamairlines.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Vietnam",
    countrySlug: "vietnam",
    regionSlug: "ho-chi-minh-city",
  },
  {
    slug: "ironbridge-read-a-working-street-through-the-shop-windows-of-blists-hill",
    field: "make",
    title: "Read a working street through the shop windows of Blists Hill",
    place: "Ironbridge, Blists Hill Victorian Town",
    summary: "A purchase once involved a chain of local trades.",
    kernel:
      "Compare the tools visible in two neighbouring workshops in this reconstructed industrial town.",
    rootedness:
      "The reconstructed town at Ironbridge puts workshops close enough to follow the work from door to door.",
    shift: "A purchase once involved a chain of local trades.",
    humanReturn:
      "Compare the tools visible in two neighbouring workshops in this reconstructed industrial town.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Both references are published by nationaltrust.org.uk. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Explore the craft displays.",
    access:
      "Check individual admission and the daily list of open trades. No group programme is included. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.nationaltrust.org.uk/visit/shropshire-staffordshire/ironbridge-gorge/planning-your-visit",
      sources: [
        {
          title: "Blists Hill Victorian Town · Ironbridge",
          url: "https://www.nationaltrust.org.uk/visit/shropshire-staffordshire/ironbridge-gorge/planning-your-visit",
          note: "Check individual admission and the daily list of open trades. No group programme is included.",
        },
        {
          title: "nationaltrust.org.uk · Blists Hill Victorian Town",
          url: "https://www.nationaltrust.org.uk/visit/shropshire-staffordshire/ironbridge-gorge/group-visits-to-ironbridge-gorge",
          note: "Blists Hill Victorian Town · Group visits to Ironbridge | Shropshire | National Trust (nationaltrust.org.uk)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "ironbridge",
  },
  {
    slug: "amsterdam-take-the-first-sip-of-genever-without-lifting-the-glass",
    field: "taste",
    title: "Take the first sip of genever without lifting the glass",
    place: "Amsterdam, Wynand Fockink",
    summary: "A glass filled to the rim changes how you greet the bar.",
    kernel:
      "Watch how a brimful glass changes the first sip in an Amsterdam proeflokaal. Follow the host’s lead.",
    rootedness:
      "Amsterdam’s genever ritual begins with a careful lean towards the counter.",
    shift: "A glass filled to the rim changes how you greet the bar.",
    humanReturn:
      "Watch how a brimful glass changes the first sip in an Amsterdam proeflokaal.",
    responsibility:
      "Alcohol is optional and subject to local age restrictions. Arrange a safe journey home.",
    evidence:
      "Public information from wynand-fockink.nl and iamsterdam.com. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Order at the venue.",
    access:
      "Adults only. Check tasting room hours and separate bookings for guided sessions. No EA booking is required or offered.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://wynand-fockink.nl/pages/our-location",
      sources: [
        {
          title: "Wynand Fockink · Amsterdam",
          url: "https://wynand-fockink.nl/pages/our-location",
          note: "Adults only. Check tasting room hours and separate bookings for guided sessions.",
        },
        {
          title: "iamsterdam.com · Wynand Fockink",
          url: "https://www.iamsterdam.com/en/whats-on/calendar/attractions-and-sights/attractions/proeflokaal-wynand-fockink",
          note: "Wynand Fockink · Proeflokaal Wynand Fockink | I amsterdam (iamsterdam.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "amsterdam",
  },
  {
    slug: "palermo-walk-around-the-tree-that-grew-its-own-columns",
    field: "nature",
    title: "Walk around the tree that grew its own columns in Palermo",
    place: "Palermo, Orto botanico di Palermo",
    summary: "One tree looks like a grove.",
    kernel:
      "The giant fig’s aerial roots reach the ground and become supports. Look for where one tree begins.",
    rootedness:
      "In Palermo’s university garden the giant fig has built itself a second structure beneath its canopy.",
    shift: "One tree looks like a grove.",
    humanReturn:
      "The giant fig’s aerial roots reach the ground and become supports.",
    responsibility:
      "Stay on the open paths and leave plants and wildlife undisturbed.",
    evidence:
      "Public information from ortobotanico.unipa.it and ortobotanico.palermo.it. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent nature walk.",
    access:
      "Use university garden tickets. Keep off the roots and check seasonal closing time. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://ortobotanico.unipa.it/it/visite",
      sources: [
        {
          title: "Orto botanico di Palermo · Palermo",
          url: "https://ortobotanico.unipa.it/it/visite",
          note: "Use university garden tickets. Keep off the roots and check seasonal closing time.",
        },
        {
          title: "ortobotanico.palermo.it · Orto botanico di Palermo",
          url: "https://www.ortobotanico.palermo.it/storia-delle-collezioni/",
          note: "Orto botanico di Palermo · Storia dell'Orto Botanico di Palermo e delle collezioni (ortobotanico.palermo.it)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "palermo",
  },
  {
    slug: "osaka-watch-three-puppeteers-share-a-single-gesture",
    field: "gather",
    title: "Watch three puppeteers share a single gesture in Osaka",
    place: "Osaka, National Bunraku Theatre",
    summary: "It takes a small company to make one puppet hesitate.",
    kernel:
      "Keep one puppet in sight and watch how hands, head and feet appear to decide together.",
    rootedness:
      "Osaka’s bunraku stage lets the audience see the people responsible for the illusion.",
    shift: "It takes a small company to make one puppet hesitate.",
    humanReturn:
      "Keep one puppet in sight and watch how hands, head and feet appear to decide together.",
    responsibility:
      "Check entry and recording rules for the performance you choose.",
    evidence:
      "Both references are published by ntj.jac.go.jp. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Attend a performance.",
    access:
      "Check the Osaka National Bunraku Theatre calendar, running time and language support. The January 2027 programme is one example. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.ntj.jac.go.jp/en/bunraku/",
      sources: [
        {
          title: "National Bunraku Theatre · Osaka",
          url: "https://www.ntj.jac.go.jp/en/bunraku/",
          note: "Check the Osaka National Bunraku Theatre calendar, running time and language support. The January 2027 programme is one example.",
        },
        {
          title: "ntj.jac.go.jp · National Bunraku Theatre",
          url: "https://www.ntj.jac.go.jp/schedule/bunraku/2026/2027bunraku01/?lan=e",
          note: "National Bunraku Theatre · New Year Bunraku performance 2027 | Japan Arts Council (ntj.jac.go.jp)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "osaka",
  },
  {
    slug: "los-angeles-ride-a-city-block-up-bunker-hill",
    field: "move",
    title: "Ride a city block up Bunker Hill",
    place: "Los Angeles, Angels Flight",
    summary: "Two orange cars make a short street feel almost vertical.",
    kernel:
      "Start opposite Grand Central Market. The steep grade explains why such a short railway has a job to do.",
    rootedness:
      "Angels Flight connects the market side of downtown Los Angeles with the top of Bunker Hill.",
    shift: "Two orange cars make a short street feel almost vertical.",
    humanReturn: "Start opposite Grand Central Market.",
    responsibility:
      "Follow the operator’s access rules and check service changes before setting out.",
    evidence:
      "Public information from angelsflight.org and discoverlosangeles.com. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Passenger journey.",
    access:
      "Check Angels Flight service before setting out. Follow the lower entrance on Hill Street and pay per ride. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.angelsflight.org/",
      sources: [
        {
          title: "Angels Flight · Los Angeles",
          url: "https://www.angelsflight.org/",
          note: "Check Angels Flight service before setting out. Follow the lower entrance on Hill Street and pay per ride.",
        },
        {
          title: "discoverlosangeles.com · Angels Flight",
          url: "https://www.discoverlosangeles.com/visit/angels-flight-the-story-of-an-la-icon",
          note: "Angels Flight · Angels Flight: The Story of an L.A. Icon | Discover Los Angeles (discoverlosangeles.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "los-angeles",
  },
  {
    slug: "shanghai-let-a-rockery-interrupt-the-city-in-shanghais-yu-garden",
    field: "restore",
    title: "Let a rockery interrupt the city in Shanghai’s Yu Garden",
    place: "Shanghai, Yu Garden",
    summary: "A wall can make a garden seem larger.",
    kernel:
      "Trace how a small change of level reveals and conceals the next pool.",
    rootedness:
      "The openings at Yu Garden reveal Shanghai’s old landscape design a little at a time.",
    shift: "A wall can make a garden seem larger.",
    humanReturn:
      "Trace how a small change of level reveals and conceals the next pool.",
    responsibility:
      "Share the space quietly and check access before taking photographs.",
    evidence:
      "Public information from english.shanghai.gov.cn and travelchinaguide.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Use the garden entrance beyond the shopping streets. Check holiday crowd limits. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://english.shanghai.gov.cn/en-ScenicSpots/20231205/dc76893b94c248d195eaf7f4d44c6597.html",
      sources: [
        {
          title: "Yu Garden · Shanghai",
          url: "https://english.shanghai.gov.cn/en-ScenicSpots/20231205/dc76893b94c248d195eaf7f4d44c6597.html",
          note: "Use the garden entrance beyond the shopping streets. Check holiday crowd limits.",
        },
        {
          title: "travelchinaguide.com · Yu Garden",
          url: "https://www.travelchinaguide.com/attraction/shanghai/yuyuan_garden.htm",
          note: "Yu Garden · Yu Garden, Shanghai Yuyuan Garden Opening Hours, Ticket (travelchinaguide.com)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "China",
    countrySlug: "china",
    regionSlug: "shanghai",
  },
  {
    slug: "porto-follow-the-current-from-massarelos-power-station-to-a-porto-tram",
    field: "learn",
    title: "Follow the current from Massarelos power station to a Porto tram",
    place: "Porto, Porto Tram Museum",
    summary: "Electric transport once started in a riverside power station.",
    kernel:
      "The engine room explains how the tram network was powered. The museum ticket does not imply a heritage ride.",
    rootedness:
      "The trams at Massarelos bring Porto’s street network back to its source.",
    shift: "Electric transport once started in a riverside power station.",
    humanReturn: "The engine room explains how the tram network was powered.",
    responsibility:
      "Stay within the visitor areas and leave working equipment to staff.",
    evidence:
      "Both references are published by museudocarroelectrico.pt. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Visit the public displays.",
    access:
      "Use museum admission and check the last entrance. Boarding a vehicle depends on display rules. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.museudocarroelectrico.pt/en/visitar/",
      sources: [
        {
          title: "Porto Tram Museum · Porto",
          url: "https://www.museudocarroelectrico.pt/en/visitar/",
          note: "Use museum admission and check the last entrance. Boarding a vehicle depends on display rules.",
        },
        {
          title: "museudocarroelectrico.pt · Porto Tram Museum",
          url: "https://www.museudocarroelectrico.pt/en/o-museu/",
          note: "Porto Tram Museum · The Museum – Tramcar Museum (museudocarroelectrico.pt)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Portugal",
    countrySlug: "portugal",
    regionSlug: "porto",
  },
  {
    slug: "istanbul-find-two-different-ways-of-turning-medusa-into-a-column-base",
    field: "witness",
    title: "Find two different ways of turning Medusa into a column base",
    place: "Istanbul, Basilica Cistern",
    summary: "Look low for the most arresting faces in Istanbul’s cistern.",
    kernel:
      "One head lies on its side and one is inverted. Separate visible orientation from speculation about why.",
    rootedness:
      "Earlier stonework found a second purpose supporting a city’s water supply.",
    shift: "Look low for the most arresting faces in Istanbul’s cistern.",
    humanReturn: "One head lies on its side and one is inverted.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Both references are published by yerebatansarnici.gov.tr. Check availability directly for your date.",
    duration: "EA suggests about 90 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Choose the appropriate ticket session and follow the raised public walkway. Check entry conditions. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://yerebatansarnici.gov.tr/en/",
      sources: [
        {
          title: "Basilica Cistern · Istanbul",
          url: "https://yerebatansarnici.gov.tr/en/",
          note: "Choose the appropriate ticket session and follow the raised public walkway. Check entry conditions.",
        },
        {
          title: "yerebatansarnici.gov.tr · Basilica Cistern",
          url: "https://yerebatansarnici.gov.tr/en/about-us/",
          note: "Basilica Cistern · About the Cistern | Basilica Cistern (yerebatansarnici.gov.tr)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Türkiye",
    countrySlug: "turkiye",
    regionSlug: "istanbul",
  },
  {
    slug: "ghent-follow-a-stolen-idea-through-ghents-spinning-machinery",
    field: "make",
    title: "Follow a stolen idea through Ghent’s spinning machinery",
    place: "Ghent, Industriemuseum Gent",
    summary: "A spinning machine carries a story of industrial espionage.",
    kernel:
      "Look for the Mule Jenny. Follow the museum’s account of how British spinning technology travelled to Ghent.",
    rootedness:
      "Ghent’s cotton mills grew around technology brought across the Channel from Britain.",
    shift: "A spinning machine carries a story of industrial espionage.",
    humanReturn: "Look for the Mule Jenny.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Public information from industriemuseum.be and visit.gent.be. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Explore the craft displays.",
    access:
      "Visit the museum’s machinery display. Scheduled demonstrations and group bookings are separate. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.industriemuseum.be/en/museum",
      sources: [
        {
          title: "Industriemuseum Gent · Ghent",
          url: "https://www.industriemuseum.be/en/museum",
          note: "Visit the museum’s machinery display. Scheduled demonstrations and group bookings are separate.",
        },
        {
          title: "visit.gent.be · Industriemuseum Gent",
          url: "https://visit.gent.be/en/see-do/museum-industry",
          note: "Industriemuseum Gent · Museum of Industry | Visit Gent (visit.gent.be)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Belgium",
    countrySlug: "belgium",
    regionSlug: "ghent",
  },
  {
    slug: "madrid-listen-for-the-crackle-of-madrids-roast-suckling-pig",
    field: "taste",
    title: "Listen for the crackle of Madrid’s roast suckling pig",
    place: "Madrid, Sobrino de Botín",
    summary: "The sound arrives before the flavour.",
    kernel:
      "Compare the thin crisp skin with the meat beneath it. The wood-fired oven gives the cut its contrast.",
    rootedness:
      "A thin layer of crisp skin is one measure of a wood-fired roast at Madrid’s Botín.",
    shift: "The sound arrives before the flavour.",
    humanReturn: "Compare the thin crisp skin with the meat beneath it.",
    responsibility:
      "Ask about ingredients and allergens before ordering. Allow the counter staff space to work.",
    evidence:
      "Public information from botin.es and livingmadrid.com. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Order at the venue.",
    access:
      "Reserve a table at Botín and check current menu and portions. No kitchen access. No EA booking is required or offered.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://botin.es/menu-botin/",
      sources: [
        {
          title: "Sobrino de Botín · Madrid",
          url: "https://botin.es/menu-botin/",
          note: "Reserve a table at Botín and check current menu and portions. No kitchen access.",
        },
        {
          title: "livingmadrid.com · Sobrino de Botín",
          url: "https://www.livingmadrid.com/restaurante-sobrino-de-botin/",
          note: "Sobrino de Botín · Restaurante Sobrino de Botín - Living Madrid (livingmadrid.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Spain",
    countrySlug: "spain",
    regionSlug: "madrid",
  },
  {
    slug: "potsdam-follow-the-indoor-waterfall-through-potsdams-tropical-hall",
    field: "nature",
    title: "Follow the indoor waterfall through Potsdam’s tropical hall",
    place: "Potsdam, Biosphäre Potsdam",
    summary: "A tropical walk fits inside a Potsdam building.",
    kernel:
      "Contrast the sound of falling water with the canopy overhead. This is a designed indoor habitat.",
    rootedness:
      "The canopy and the ground below it offer two different ways to see the same plants.",
    shift: "A tropical walk fits inside a Potsdam building.",
    humanReturn:
      "Contrast the sound of falling water with the canopy overhead.",
    responsibility:
      "Stay on the open paths and leave plants and wildlife undisturbed.",
    evidence:
      "Public information from biosphaere-potsdam.de and potsdam.de. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent nature walk.",
    access:
      "Check the date-specific opening calendar and ticket availability. Allow for warmth and humidity. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.biosphaere-potsdam.de/dein-besuch/oeffnungszeiten",
      sources: [
        {
          title: "Biosphäre Potsdam · Potsdam",
          url: "https://www.biosphaere-potsdam.de/dein-besuch/oeffnungszeiten",
          note: "Check the date-specific opening calendar and ticket availability. Allow for warmth and humidity.",
        },
        {
          title: "potsdam.de · Biosphäre Potsdam",
          url: "https://www.potsdam.de/en/biosphaere-potsdam",
          note: "Biosphäre Potsdam · Biosphäre Potsdam | Landeshauptstadt Potsdam Previous Next (potsdam.de)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "potsdam",
  },
  {
    slug: "wellington-hear-a-wellington-orchestra-from-a-seat-beside-the-stage",
    field: "gather",
    title: "Hear a Wellington orchestra from a seat beside the stage",
    place: "Wellington, Michael Fowler Centre",
    summary:
      "Wellington’s waterfront concert hall draws the audience around the players.",
    kernel:
      "The audience wraps around the musicians. Compare the conductor’s gesture with the strings’ response.",
    rootedness:
      "A seat to the side can turn an orchestral passage into a conversation you can see.",
    shift:
      "Wellington’s waterfront concert hall draws the audience around the players.",
    humanReturn: "The audience wraps around the musicians.",
    responsibility:
      "Check entry and recording rules for the performance you choose.",
    evidence:
      "Public information from nzso.co.nz and wellingtonnz.com. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Attend a performance.",
    access:
      "Use the NZSO seating plan and check the concert is at Michael Fowler Centre. Side seats vary. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.nzso.co.nz/plan-your-visit/venues/michael-fowler-centre",
      sources: [
        {
          title: "Michael Fowler Centre · Wellington",
          url: "https://www.nzso.co.nz/plan-your-visit/venues/michael-fowler-centre",
          note: "Use the NZSO seating plan and check the concert is at Michael Fowler Centre. Side seats vary.",
        },
        {
          title: "wellingtonnz.com · Michael Fowler Centre",
          url: "https://www.wellingtonnz.com/venues-wellington/our-venues/michael-fowler-centre",
          note: "Michael Fowler Centre · Michael Fowler Centre, Wellington – Venues Wellington WellingtonNZ Venues Wellington Facebook Logo Instagram Logo TikTok Logo LinkedIn Logo YouTube Logo (wellingtonnz.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "New Zealand",
    countrySlug: "new-zealand",
    regionSlug: "wellington",
  },
  {
    slug: "brighton-take-the-little-electric-railway-along-brighton-beach",
    field: "move",
    title: "Take the little electric railway along Brighton beach",
    place: "Brighton, Volks Electric Railway",
    summary: "The rails run between the city and the shingle.",
    kernel:
      "Choose a seat looking inland and watch the arches of the promenade pass at walking height.",
    rootedness:
      "Volk’s railway gives Brighton a second promenade just above beach level.",
    shift: "The rails run between the city and the shingle.",
    humanReturn:
      "Choose a seat looking inland and watch the arches of the promenade pass at walking height.",
    responsibility:
      "Follow the operator’s access rules and check service changes before setting out.",
    evidence:
      "Public information from volksrailway.org.uk and visitbrighton.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Passenger journey.",
    access:
      "Seasonal railway. Recheck the 2027 reopening notice and weather before travelling. Do not list as running in winter. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://volksrailway.org.uk/faqs/",
      sources: [
        {
          title: "Volks Electric Railway · Brighton",
          url: "https://volksrailway.org.uk/faqs/",
          note: "Seasonal railway. Recheck the 2027 reopening notice and weather before travelling. Do not list as running in winter.",
        },
        {
          title: "visitbrighton.com · Volks Electric Railway",
          url: "https://www.visitbrighton.com/things-to-do/volks-electric-railway-p60963",
          note: "Volks Electric Railway · Volk's Electric Railway - Visit Brighton (visitbrighton.com)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "brighton",
  },
  {
    slug: "rome-let-the-orange-trees-frame-the-last-steps-to-an-aventine-view",
    field: "restore",
    title: "Let the orange trees frame the last steps to an Aventine view",
    place: "Rome, Orange Garden, Rome",
    summary: "A line of trees frames the dome across the river.",
    kernel:
      "Walk the straight approach and notice when the distant dome appears to change scale.",
    rootedness:
      "Rome’s Aventine offers a shaded approach to a view that otherwise fills the horizon.",
    shift: "A line of trees frames the dome across the river.",
    humanReturn:
      "Walk the straight approach and notice when the distant dome appears to change scale.",
    responsibility:
      "Share the space quietly and check access before taking photographs.",
    evidence:
      "Public information from comune.roma.it and turismoroma.it. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Check municipal garden hours. Use the main path to the terrace in daylight. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.comune.roma.it/web/it/scheda-servizi.page?contentId=INF75539",
      sources: [
        {
          title: "Orange Garden, Rome · Rome",
          url: "https://www.comune.roma.it/web/it/scheda-servizi.page?contentId=INF75539",
          note: "Check municipal garden hours. Use the main path to the terrace in daylight.",
        },
        {
          title: "turismoroma.it · Orange Garden, Rome",
          url: "https://www.turismoroma.it/it/node/1925",
          note: "Orange Garden, Rome · Parco Savello o Giardino degli Aranci | Turismo Roma Salario - Trieste Flaminio - Villa Borghese Pigneto - San Lorenzo San Giovanni Termini - Piazza della Repubblica - Via Veneto E (turismoroma.it)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "rome",
  },
  {
    slug: "vienna-look-up-through-otto-wagners-former-banking-hall",
    field: "learn",
    title: "Look up through Otto Wagner’s former banking hall in Vienna",
    place: "Vienna, Austrian Postal Savings Bank",
    summary: "A bank once used daylight to make its business visible.",
    kernel:
      "Find how glass brings daylight into the old counter hall. Look down to see where light can pass through the floor as well.",
    rootedness:
      "Metal fittings and translucent surfaces give Vienna’s old savings hall its unusual lightness.",
    shift: "A bank once used daylight to make its business visible.",
    humanReturn: "Find how glass brings daylight into the old counter hall.",
    responsibility:
      "Stay within the visitor areas and leave working equipment to staff.",
    evidence:
      "Public information from wien.info and austrialiving.at. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Visit the public displays.",
    access:
      "Verify current AIL exhibition and café hours before travelling. Limit the visit to public areas. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.wien.info/en/art-culture/art-nouveau/post-savings-bank-355552",
      sources: [
        {
          title: "Austrian Postal Savings Bank · Vienna",
          url: "https://www.wien.info/en/art-culture/art-nouveau/post-savings-bank-355552",
          note: "Verify current AIL exhibition and café hours before travelling. Limit the visit to public areas.",
        },
        {
          title: "austrialiving.at · Austrian Postal Savings Bank",
          url: "https://austrialiving.at/en/news/wien-postsparkasse-otto-wagner/",
          note: "Austrian Postal Savings Bank · Post Office Savings Bank Vienna by Otto Wagner (austrialiving.at)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Austria",
    countrySlug: "austria",
    regionSlug: "vienna",
  },
  {
    slug: "paris-follow-monets-horizon-around-two-oval-rooms",
    field: "witness",
    title: "Follow Monet’s horizon around two oval rooms in Paris",
    place: "Paris, Musée de l'Orangerie",
    summary: "There is no single best place to stand.",
    kernel:
      "Walk the curve of the Water Lilies rooms. The change of direction is part of the composition.",
    rootedness:
      "The oval rooms in the Tuileries let Monet’s water lilies slip into the edge of your vision.",
    shift: "There is no single best place to stand.",
    humanReturn: "Walk the curve of the Water Lilies rooms.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Both references are published by musee-orangerie.fr. Check availability directly for your date.",
    duration: "EA suggests about 90 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Check Orangerie reservations, timed entry and closures. Respect quiet viewing and other visitors. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.musee-orangerie.fr/en/visit-orangerie",
      sources: [
        {
          title: "Musée de l'Orangerie · Paris",
          url: "https://www.musee-orangerie.fr/en/visit-orangerie",
          note: "Check Orangerie reservations, timed entry and closures. Respect quiet viewing and other visitors.",
        },
        {
          title: "musee-orangerie.fr · Musée de l'Orangerie",
          url: "https://www.musee-orangerie.fr/en/node/255",
          note: "Musée de l'Orangerie · Les Nymphéas de Claude Monet | Musée de l'Orangerie (musee-orangerie.fr)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "paris",
  },
  {
    slug: "kyoto-weave-a-small-strip-of-nishijin-cloth",
    field: "make",
    title: "Weave a small strip of Nishijin cloth in Kyoto",
    place: "Kyoto, Nishijin Textile Center",
    summary: "Kyoto’s Nishijin district makes pattern a matter of sequence.",
    kernel:
      "Follow one crossing of the threads. This lesson builds a textile, distinct from the city’s dyeing workshops.",
    rootedness:
      "A short turn at a loom reveals how many choices fit into a narrow band of cloth.",
    shift: "Kyoto’s Nishijin district makes pattern a matter of sequence.",
    humanReturn: "Follow one crossing of the threads.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Both references are published by nishijin.or.jp. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Participate in a supervised session.",
    access:
      "Request the handweaving experience and await confirmation. Check available language and group conditions. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://nishijin.or.jp/eng/reservation1/",
      sources: [
        {
          title: "Nishijin Textile Center · Kyoto",
          url: "https://nishijin.or.jp/eng/reservation1/",
          note: "Request the handweaving experience and await confirmation. Check available language and group conditions.",
        },
        {
          title: "nishijin.or.jp · Nishijin Textile Center",
          url: "https://nishijin.or.jp/eng/nishijin_textile_center1/",
          note: "Nishijin Textile Center · Nishijin Textile Center - Nishijin Textile Industry Association (nishijin.or.jp)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "kyoto",
  },
  {
    slug: "lisbon-taste-a-belem-tart-while-its-pastry-still-flakes",
    field: "taste",
    title: "Taste a Belém tart while its pastry still flakes",
    place: "Lisbon, Pastéis de Belém",
    summary: "The first bite leaves a scatter of flakes.",
    kernel:
      "Try a bite before adding cinnamon. Pair the pastry counter with the separate Lisbon baking lesson.",
    rootedness:
      "The bakery beside Lisbon’s Jerónimos monastery keeps a neighbourhood pastry tied to its place of origin.",
    shift: "The first bite leaves a scatter of flakes.",
    humanReturn: "Try a bite before adding cinnamon.",
    responsibility:
      "Ask about ingredients and allergens before ordering. Allow the counter staff space to work.",
    evidence:
      "Public information from pasteisdebelem.pt and lojascomhistoria.pt. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Order at the venue.",
    access:
      "Use the original bakery’s opening hours. Ask for the freshest batch and check allergens. No EA booking is required or offered.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://pasteisdebelem.pt/contactos/",
      sources: [
        {
          title: "Pastéis de Belém · Lisbon",
          url: "https://pasteisdebelem.pt/contactos/",
          note: "Use the original bakery’s opening hours. Ask for the freshest batch and check allergens.",
        },
        {
          title: "lojascomhistoria.pt · Pastéis de Belém",
          url: "https://www.lojascomhistoria.pt/shops/pasteis-de-belem?lang=en",
          note: "Pastéis de Belém · Pastéis de Belém - Lojas Com História (lojascomhistoria.pt)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Portugal",
    countrySlug: "portugal",
    regionSlug: "lisbon",
  },
  {
    slug: "philadelphia-walk-forbidden-drive-to-philadelphias-covered-bridge",
    field: "nature",
    title: "Walk Forbidden Drive to Philadelphia’s covered bridge",
    place: "Philadelphia, Wissahickon Valley Park",
    summary: "A road once closed to motor traffic became a way into the woods.",
    kernel:
      "Follow a former working valley through the rock cuts to Thomas Mill Road. Keep to the marked path.",
    rootedness:
      "The creek still sets the pace through this part of Philadelphia.",
    shift: "A road once closed to motor traffic became a way into the woods.",
    humanReturn:
      "Follow a former working valley through the rock cuts to Thomas Mill Road.",
    responsibility:
      "Stay on the open paths and leave plants and wildlife undisturbed.",
    evidence:
      "Public information from phila.gov and tclf.org. Check availability directly for your date.",
    duration:
      "Allow time for the return journey and check the last access time.",
    participation: "Independent nature walk.",
    access:
      "Use the parks department route and check trail conditions after high water. Share the path with other users. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.phila.gov/2018-10-22-top-fall-hikes-in-wissahickon-valley-park/",
      sources: [
        {
          title: "Wissahickon Valley Park · Philadelphia",
          url: "https://www.phila.gov/2018-10-22-top-fall-hikes-in-wissahickon-valley-park/",
          note: "Use the parks department route and check trail conditions after high water. Share the path with other users.",
        },
        {
          title: "tclf.org · Wissahickon Valley Park",
          url: "https://www.tclf.org/landscapes/wissahickon-valley-park-trail",
          note: "Wissahickon Valley Park · Wissahickon Valley Park Trail | TCLF (tclf.org)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "philadelphia",
  },
  {
    slug: "bergen-hear-bergens-orchestra-in-a-hall-shaped-for-the-city",
    field: "gather",
    title: "Hear Bergen’s orchestra in a hall shaped for the city",
    place: "Bergen, Grieg Hall",
    summary: "Bergen’s musical life has a landmark named for Edvard Grieg.",
    kernel:
      "Notice when a line played quietly at the back becomes the part the whole orchestra follows.",
    rootedness: "Listen for the quiet line underneath a big orchestral sound.",
    shift: "Bergen’s musical life has a landmark named for Edvard Grieg.",
    humanReturn:
      "Notice when a line played quietly at the back becomes the part the whole orchestra follows.",
    responsibility:
      "Check entry and recording rules for the performance you choose.",
    evidence:
      "Public information from grieghallen.no and en.visitbergen.com. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Attend a performance.",
    access:
      "Choose a dated Bergen Philharmonic performance and confirm Grieghallen as the venue. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.grieghallen.no/en/your-visit/practical-information",
      sources: [
        {
          title: "Grieg Hall · Bergen",
          url: "https://www.grieghallen.no/en/your-visit/practical-information",
          note: "Choose a dated Bergen Philharmonic performance and confirm Grieghallen as the venue.",
        },
        {
          title: "en.visitbergen.com · Grieg Hall",
          url: "https://en.visitbergen.com/whats-on/bergen-philharmonic-orchestra-p7148123",
          note: "Grieg Hall · Bergen Philharmonic Orchestra - Concert hall/theatre - visitBergen.com (en.visitbergen.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Norway",
    countrySlug: "norway",
    regionSlug: "bergen",
  },
  {
    slug: "wuppertal-follow-the-wupper-from-a-train-hanging-over-the-river",
    field: "move",
    title: "Follow the Wupper from a train hanging over the river",
    place: "Wuppertal, Wuppertal Schwebebahn",
    summary: "A river doubles as a railway corridor.",
    kernel:
      "Take a window beside the river. Each bend explains why the rails run above the carriage.",
    rootedness:
      "Wuppertal’s suspended trains follow the strip of space left between buildings in a narrow valley.",
    shift: "A river doubles as a railway corridor.",
    humanReturn: "Take a window beside the river.",
    responsibility:
      "Follow the operator’s access rules and check service changes before setting out.",
    evidence:
      "Public information from schwebebahn.de and bergisch-mal-drei.de. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Passenger journey.",
    access:
      "Start at Oberbarmen on the regular service. Verify diversions and local fares. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://schwebebahn.de/en/stationen/oberbarmen-bahnhof",
      sources: [
        {
          title: "Wuppertal Schwebebahn · Wuppertal",
          url: "https://schwebebahn.de/en/stationen/oberbarmen-bahnhof",
          note: "Start at Oberbarmen on the regular service. Verify diversions and local fares.",
        },
        {
          title: "bergisch-mal-drei.de · Wuppertal Schwebebahn",
          url: "https://www.bergisch-mal-drei.de/en/cities-culture/places-of-interest/suspension-railway",
          note: "Wuppertal Schwebebahn · Wuppertal suspension railway | Die Bergischen Drei (bergisch-mal-drei.de)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "wuppertal",
  },
  {
    slug: "kowloon-find-the-surviving-office-inside-kowloon-walled-city-park",
    field: "restore",
    title: "Find the surviving office inside Kowloon Walled City Park",
    place: "Kowloon, Kowloon Walled City Park",
    summary:
      "An administrative building remains where a dense city once stood.",
    kernel:
      "The garden’s quiet layout conceals an earlier street pattern. Find the surviving building before reading the plans.",
    rootedness:
      "The gaps around it in today’s park make the old settlement hard to imagine.",
    shift: "An administrative building remains where a dense city once stood.",
    humanReturn:
      "The garden’s quiet layout conceals an earlier street pattern.",
    responsibility:
      "Share the space quietly and check access before taking photographs.",
    evidence:
      "Public information from gohk.gov.hk and fpf.ccidahk.gov.hk. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Use public paths. Confirm park access and Yamen exhibition hours separately. The government location record documents the building, not opening times. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.gohk.gov.hk/en/spots/spot_detail.php?spot=Kowloon+Walled+City+Park",
      sources: [
        {
          title: "Kowloon Walled City Park · Kowloon",
          url: "https://www.gohk.gov.hk/en/spots/spot_detail.php?spot=Kowloon+Walled+City+Park",
          note: "Use public paths. Confirm park access and Yamen exhibition hours separately. The government location record documents the building, not opening times.",
        },
        {
          title: "fpf.ccidahk.gov.hk · Kowloon Walled City Park",
          url: "https://fpf.ccidahk.gov.hk/en/location/detail.php?id=11",
          note: "Kowloon Walled City Park · Film Promotion and Facilitation Section - Location Library (fpf.ccidahk.gov.hk)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Hong Kong",
    countrySlug: "hong-kong",
    regionSlug: "kowloon",
  },
  {
    slug: "doha-frame-dohas-skyline-twice-at-the-museum-of-islamic-art",
    field: "learn",
    title: "Frame Doha’s skyline twice at the Museum of Islamic Art",
    place: "Doha, Museum of Islamic Art, Doha",
    summary: "The skyline across the bay becomes part of the collection.",
    kernel:
      "Compare the atrium’s framing of the bay with the arcade outside. The evening photograph is not a promise of after-hours entry.",
    rootedness:
      "Doha’s waterfront museum frames the city at different scales as you approach the glass.",
    shift: "The skyline across the bay becomes part of the collection.",
    humanReturn:
      "Compare the atrium’s framing of the bay with the arcade outside.",
    responsibility:
      "Stay within the visitor areas and leave working equipment to staff.",
    evidence:
      "Both references are published by mia.org.qa. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Visit the public displays.",
    access:
      "Use the museum’s visitor timetable, admission and dress guidance. Check courtyard access. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://mia.org.qa/en/visit/",
      sources: [
        {
          title: "Museum of Islamic Art, Doha · Doha",
          url: "https://mia.org.qa/en/visit/",
          note: "Use the museum’s visitor timetable, admission and dress guidance. Check courtyard access.",
        },
        {
          title: "mia.org.qa · Museum of Islamic Art, Doha",
          url: "https://mia.org.qa/en/about-us/architecture/",
          note: "Museum of Islamic Art, Doha · Museum of Islamic Art Architecture - Museum of Islamic Art (mia.org.qa)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Qatar",
    countrySlug: "qatar",
    regionSlug: "doha",
  },
  {
    slug: "salford-follow-a-tudor-kitchen-out-to-a-knot-garden-at-ordsall-hall",
    field: "witness",
    title: "Follow a Tudor kitchen out to a knot garden at Ordsall Hall",
    place: "Salford, Ordsall Hall",
    summary: "Start with the problem of feeding a large household.",
    kernel:
      "Compare the kitchen with the shapes of the recreated garden. No cooking demonstration or original planting is implied.",
    rootedness:
      "The hall and garden preserve traces of the estate that preceded industrial Salford.",
    shift: "Start with the problem of feeding a large household.",
    humanReturn: "Compare the kitchen with the shapes of the recreated garden.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Both references are published by ordsallhall.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Check the Hall’s free visiting days, bank holidays and seasonal closures. Gardens follow hall access. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://ordsallhall.com/planning-your-visit/",
      sources: [
        {
          title: "Ordsall Hall · Salford",
          url: "https://ordsallhall.com/planning-your-visit/",
          note: "Check the Hall’s free visiting days, bank holidays and seasonal closures. Gardens follow hall access.",
        },
        {
          title: "ordsallhall.com · Ordsall Hall",
          url: "https://ordsallhall.com/explore/gardens/",
          note: "Ordsall Hall · The Gardens - Ordsall Hall (ordsallhall.com)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "salford",
  },
  {
    slug: "ottawa-follow-the-making-of-a-collectors-coin",
    field: "make",
    title: "Follow the making of a collector’s coin in Ottawa",
    place: "Ottawa, Royal Canadian Mint",
    summary: "Some coins are designed to spend their lives in a case.",
    kernel:
      "Look for the difference between a polished field and a raised design under changing light.",
    rootedness:
      "The Ottawa branch of the Mint specialises in the detail collectors look for.",
    shift: "Some coins are designed to spend their lives in a case.",
    humanReturn:
      "Look for the difference between a polished field and a raised design under changing light.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Public information from mint.ca and ottawatourism.ca. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Guided visit.",
    access:
      "Reserve a Mint tour in English or French. Check security and production-day limits. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.mint.ca/en/visit-the-mint/ottawa-mint",
      sources: [
        {
          title: "Royal Canadian Mint · Ottawa",
          url: "https://www.mint.ca/en/visit-the-mint/ottawa-mint",
          note: "Reserve a Mint tour in English or French. Check security and production-day limits.",
        },
        {
          title: "ottawatourism.ca · Royal Canadian Mint",
          url: "https://ottawatourism.ca/en/ottawa-insider/dont-miss-these-unique-museum-like-experiences-in-ottawa",
          note: "Royal Canadian Mint · Don’t miss these unique museum-like experiences in Ottawa | Ottawa Tourism (ottawatourism.ca)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Canada",
    countrySlug: "canada",
    regionSlug: "ottawa",
  },
  {
    slug: "rome-order-an-espresso-on-the-square-of-santeustachio",
    field: "taste",
    title: "Order an espresso on the square of Sant’Eustachio",
    place: "Rome, Caffè Sant'Eustachio",
    summary: "Rome’s coffee break can be shorter than the queue.",
    kernel:
      "Look for the stag on the square and compare it with the café’s emblem while the crema settles.",
    rootedness:
      "At Sant’Eustachio the counter brings a whole square’s worth of people briefly shoulder to shoulder.",
    shift: "Rome’s coffee break can be shorter than the queue.",
    humanReturn:
      "Look for the stag on the square and compare it with the café’s emblem while the crema settles.",
    responsibility:
      "Ask about ingredients and allergens before ordering. Allow the counter staff space to work.",
    evidence:
      "Public information from caffesanteustachio.com and italia.it. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Order at the venue.",
    access:
      "Confirm counter service and ask how the coffee is sweetened before ordering. No EA booking is required or offered.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://caffesanteustachio.com/contatta-caffe-santeustachio/",
      sources: [
        {
          title: "Caffè Sant'Eustachio · Rome",
          url: "https://caffesanteustachio.com/contatta-caffe-santeustachio/",
          note: "Confirm counter service and ask how the coffee is sweetened before ordering.",
        },
        {
          title: "italia.it · Caffè Sant'Eustachio",
          url: "https://www.italia.it/en/lazio/rome/caffe-sant-eustachio",
          note: "Caffè Sant'Eustachio · Caffe Sant'Eustachio - Italia.it (italia.it)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "rome",
  },
  {
    slug: "hakone-see-the-steam-vents-from-above-the-hakone-valley",
    field: "nature",
    title: "See the steam vents from above the Hakone valley",
    place: "Hakone, Hakone Ropeway",
    summary: "Below the ropeway the hillside changes colour.",
    kernel:
      "Notice how quickly the trees give way to bare mineral ground on the approach to Ōwakudani.",
    rootedness:
      "Hakone’s volcanic activity comes into focus where steam rises through the rock.",
    shift: "Below the ropeway the hillside changes colour.",
    humanReturn:
      "Notice how quickly the trees give way to bare mineral ground on the approach to Ōwakudani.",
    responsibility:
      "Check the last return and any changes to service before boarding.",
    evidence:
      "Public information from hakonenavi.jp and odakyu-global.com. Check availability directly for your date.",
    duration:
      "Allow time for the return journey and check the last access time.",
    participation: "Passenger journey.",
    access:
      "Check winter section closures, replacement buses and volcanic gas restrictions before planning a crossing. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.hakonenavi.jp/international/en/transportation/hakone-ropeway",
      sources: [
        {
          title: "Hakone Ropeway · Hakone",
          url: "https://www.hakonenavi.jp/international/en/transportation/hakone-ropeway",
          note: "Check winter section closures, replacement buses and volcanic gas restrictions before planning a crossing.",
        },
        {
          title: "odakyu-global.com · Hakone Ropeway",
          url: "https://odakyu-global.com/blog/12961/",
          note: "Hakone Ropeway · Hakone Ropeway Closed? Why Winter Is Still the Best Time to See Mount Fuji - Odakyu Railway｜Hop on the Odakyu Line and experience the best of Japan! odakyu Language (odakyu-global.com)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "hakone",
  },
  {
    slug: "copenhagen-take-a-seat-around-the-orchestra",
    field: "gather",
    title: "Take a seat around the orchestra in Copenhagen",
    place: "Copenhagen, DR Koncerthuset",
    summary: "The people opposite may be watching you listen.",
    kernel:
      "Watch a musical cue travel from one side of the orchestra to the other across the terraces.",
    rootedness:
      "Copenhagen’s concert hall gathers its audience in blocks around a central stage.",
    shift: "The people opposite may be watching you listen.",
    humanReturn:
      "Watch a musical cue travel from one side of the orchestra to the other across the terraces.",
    responsibility:
      "Check entry and recording rules for the performance you choose.",
    evidence:
      "Public information from drkoncerthuset.dk and visitcopenhagen.com. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Attend a performance.",
    access:
      "Choose an event in Koncertsalen and check the seating plan. Other studios have different layouts. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.drkoncerthuset.dk/kalender/",
      sources: [
        {
          title: "DR Koncerthuset · Copenhagen",
          url: "https://www.drkoncerthuset.dk/kalender/",
          note: "Choose an event in Koncertsalen and check the seating plan. Other studios have different layouts.",
        },
        {
          title: "visitcopenhagen.com · DR Koncerthuset",
          url: "https://www.visitcopenhagen.com/copenhagen/planning/dr-koncerthuset-gdk412702",
          note: "DR Koncerthuset · DR Koncerthuset | Activities | VisitCopenhagen (visitcopenhagen.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Denmark",
    countrySlug: "denmark",
    regionSlug: "copenhagen",
  },
  {
    slug: "philadelphia-compare-sleeping-spaces-aboard-philadelphias-olympia",
    field: "move",
    title: "Compare sleeping spaces aboard Philadelphia’s Olympia",
    place: "Philadelphia, Independence Seaport Museum",
    summary: "Rank determined how much of a ship a sailor could call his own.",
    kernel:
      "Read rank through floor space and privacy along the ordinary route. Keep the focus on everyday life aboard.",
    rootedness:
      "Philadelphia’s preserved Olympia makes that distinction measurable in sleeping space.",
    shift: "Rank determined how much of a ship a sailor could call his own.",
    humanReturn:
      "Read rank through floor space and privacy along the ordinary route.",
    responsibility:
      "Follow the operator’s access rules and check service changes before setting out.",
    evidence:
      "Both references are published by phillyseaport.org. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Guided visit.",
    access:
      "Use museum ship access. Check steep ladders and closures. Below-deck engineering spaces require special access. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.phillyseaport.org/cruiser-olympia/",
      sources: [
        {
          title: "Independence Seaport Museum · Philadelphia",
          url: "https://www.phillyseaport.org/cruiser-olympia/",
          note: "Use museum ship access. Check steep ladders and closures. Below-deck engineering spaces require special access.",
        },
        {
          title: "phillyseaport.org · Independence Seaport Museum",
          url: "https://www.phillyseaport.org/historic-ships-faqs/",
          note: "Independence Seaport Museum · Historic Ships FAQs – Independence Seaport Museum (phillyseaport.org)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "philadelphia",
  },
  {
    slug: "geneva-take-a-geneva-lakeside-pause-in-the-winter-garden",
    field: "restore",
    title: "Take a Geneva lakeside pause in the winter garden",
    place: "Geneva, Conservatory and Botanical Garden of the City of Geneva",
    summary: "The lake is close but the climate changes behind glass.",
    kernel:
      "Find a seat near the glass and follow the ironwork to the point where it disappears into leaves.",
    rootedness:
      "Geneva’s botanical collections offer shelter as well as a lesson in how a glasshouse works.",
    shift: "The lake is close but the climate changes behind glass.",
    humanReturn:
      "Find a seat near the glass and follow the ironwork to the point where it disappears into leaves.",
    responsibility:
      "Share the space quietly and check access before taking photographs.",
    evidence:
      "Public information from geneve.com and museesdegeneve.ch. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Check glasshouse hours separately from the outdoor gates. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.geneve.com/en/attractions/detail/geneva-botanic-garden",
      sources: [
        {
          title:
            "Conservatory and Botanical Garden of the City of Geneva · Geneva",
          url: "https://www.geneve.com/en/attractions/detail/geneva-botanic-garden",
          note: "Check glasshouse hours separately from the outdoor gates.",
        },
        {
          title:
            "museesdegeneve.ch · Conservatory and Botanical Garden of the City of Geneva",
          url: "https://museesdegeneve.ch/en/musee/conservatoire-et-jardin-botaniques-de-geneve/",
          note: "Conservatory and Botanical Garden of the City of Geneva · Geneva Botanic Garden - Musées de Genève (museesdegeneve.ch)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Switzerland",
    countrySlug: "switzerland",
    regionSlug: "geneva",
  },
  {
    slug: "melbourne-look-out-over-melbourne-from-the-exhibition-dome",
    field: "learn",
    title: "Look out over Melbourne from the exhibition dome",
    place: "Melbourne, Royal Exhibition Building",
    summary: "Melbourne once invited the world into this exhibition hall.",
    kernel:
      "Compare the street-level dome with the view down to Carlton Gardens from the tour. Standalone admission is different.",
    rootedness:
      "The elevated view puts the surviving building back into the plan of Carlton Gardens.",
    shift: "Melbourne once invited the world into this exhibition hall.",
    humanReturn:
      "Compare the street-level dome with the view down to Carlton Gardens from the tour.",
    responsibility:
      "Stay within the visitor areas and leave working equipment to staff.",
    evidence:
      "Public information from museumsvictoria.com.au and whatson.melbourne.vic.gov.au. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Guided visit.",
    access:
      "Reserve a guided date. The upper promenade requires about 20 steps with further stairs around it. Lower levels have lift access. Check weather conditions. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://museumsvictoria.com.au/melbournemuseum/whats-on/royal-exhibition-building-dome-promenade/",
      sources: [
        {
          title: "Royal Exhibition Building · Melbourne",
          url: "https://museumsvictoria.com.au/melbournemuseum/whats-on/royal-exhibition-building-dome-promenade/",
          note: "Reserve a guided date. The upper promenade requires about 20 steps with further stairs around it. Lower levels have lift access. Check weather conditions.",
        },
        {
          title: "whatson.melbourne.vic.gov.au · Royal Exhibition Building",
          url: "https://whatson.melbourne.vic.gov.au/things-to-do/royal-exhibition-building-dome-promenade",
          note: "Royal Exhibition Building · Royal Exhibition Building Dome Promenade - What's On Melbourne (whatson.melbourne.vic.gov.au)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Australia",
    countrySlug: "australia",
    regionSlug: "melbourne",
  },
  {
    slug: "oslo-compare-two-polar-ships-on-the-same-oslo-waterfront",
    field: "witness",
    title: "Compare two polar ships on the same Oslo waterfront",
    place: "Oslo, Fram Museum",
    summary: "Two ships suggest two responses to polar ice.",
    kernel:
      "Compare the scale of Gjøa with Fram before looking at how each crew lived below deck.",
    rootedness:
      "Oslo’s Bygdøy waterfront lets you compare the dimensions before imagining a winter aboard.",
    shift: "Two ships suggest two responses to polar ice.",
    humanReturn:
      "Compare the scale of Gjøa with Fram before looking at how each crew lived below deck.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Both references are published by frammuseum.no. Check availability directly for your date.",
    duration: "EA suggests about 90 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Use the Fram Museum visitor route and ask staff about step-free access to Gjøa. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://frammuseum.no/en/plan-your-visit/",
      sources: [
        {
          title: "Fram Museum · Oslo",
          url: "https://frammuseum.no/en/plan-your-visit/",
          note: "Use the Fram Museum visitor route and ask staff about step-free access to Gjøa.",
        },
        {
          title: "frammuseum.no · Fram Museum",
          url: "https://frammuseum.no/en/exhibitions/fram-2/",
          note: "Fram Museum · Fram - FRAM (frammuseum.no)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Norway",
    countrySlug: "norway",
    regionSlug: "oslo",
  },
  {
    slug: "cologne-follow-a-citrus-scent-back-to-the-original-cologne-workshop",
    field: "make",
    title: "Follow a citrus scent back to the original Cologne workshop",
    place: "Cologne, Fragrance Museum",
    summary: "A city gave its name to a fragrance.",
    kernel:
      "Connect the smell of a southern orchard with the city whose name travelled on the bottle.",
    rootedness:
      "The Farina house ties the word cologne to a particular address and a mixture of citrus notes.",
    shift: "A city gave its name to a fragrance.",
    humanReturn:
      "Connect the smell of a southern orchard with the city whose name travelled on the bottle.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Both references are published by farina.org. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Guided visit.",
    access:
      "Entry is by guided tour. Book a language and time and check fragrance sensitivities. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://farina.org/fragrance-museum/tickets/",
      sources: [
        {
          title: "Fragrance Museum · Cologne",
          url: "https://farina.org/fragrance-museum/tickets/",
          note: "Entry is by guided tour. Book a language and time and check fragrance sensitivities.",
        },
        {
          title: "farina.org · Fragrance Museum",
          url: "https://farina.org/fragrance-museum/",
          note: "Fragrance Museum · Farina Fragrance Museum Cologne - Farina Fragrance Museum and Atelier (farina.org)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "cologne",
  },
  {
    slug: "madeira-taste-what-warmth-does-to-madeira-in-a-funchal-wine-lodge",
    field: "taste",
    title: "Taste what warmth does to Madeira in a Funchal wine lodge",
    place: "Funchal, Madeira, Blandy’s Wine Lodge",
    summary: "Heat is part of the recipe here.",
    kernel:
      "Ask where in the lodge the wine matured. Follow the relationship between the roof, heat and time.",
    rootedness:
      "Funchal’s wine lofts make the effect of warm storage on Madeira something you can investigate by taste.",
    shift: "Heat is part of the recipe here.",
    humanReturn: "Ask where in the lodge the wine matured.",
    responsibility:
      "Alcohol is optional and subject to local age restrictions. Arrange a safe journey home.",
    evidence:
      "Public information from visitmadeira.com and madeiralovers.com. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Book the advertised visit.",
    access:
      "Reserve a guided visit and verify the included samples, language and age requirements. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.visitmadeira.com/en/what-to-do/culture-passionates/heritage/museums/madeira-wine-company-museum/",
      sources: [
        {
          title: "Blandy’s Wine Lodge · Funchal, Madeira",
          url: "https://www.visitmadeira.com/en/what-to-do/culture-passionates/heritage/museums/madeira-wine-company-museum/",
          note: "Reserve a guided visit and verify the included samples, language and age requirements.",
        },
        {
          title: "madeiralovers.com · Blandy’s Wine Lodge",
          url: "https://madeiralovers.com/en/visit-blandys-wine-lodge-funchal/",
          note: "Blandy’s Wine Lodge · Blandy's Wine Lodge (Funchal): visit + photos (madeiralovers.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Portugal",
    countrySlug: "portugal",
    regionSlug: "madeira",
  },
  {
    slug: "penang-watch-the-hillside-close-around-the-train-on-penang-hill",
    field: "nature",
    title: "Watch the hillside close around the train on Penang Hill",
    place: "Penang, Penang Hill Railway",
    summary: "A short railway carries you through several layers of green.",
    kernel:
      "Follow the shift from gardens to dense canopy before the view opens over the island.",
    rootedness:
      "On Penang Hill the change in vegetation is as telling as the view over George Town.",
    shift: "A short railway carries you through several layers of green.",
    humanReturn:
      "Follow the shift from gardens to dense canopy before the view opens over the island.",
    responsibility:
      "Check the last return and any changes to service before boarding.",
    evidence:
      "Both references are published by penanghill.gov.my. Check availability directly for your date.",
    duration:
      "Allow time for the return journey and check the last access time.",
    participation: "Passenger journey.",
    access:
      "Use the railway timetable and maintenance calendar. Leave time for the return queue. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.penanghill.gov.my/index.php/en/tickets",
      sources: [
        {
          title: "Penang Hill Railway · Penang",
          url: "https://www.penanghill.gov.my/index.php/en/tickets",
          note: "Use the railway timetable and maintenance calendar. Leave time for the return queue.",
        },
        {
          title: "penanghill.gov.my · Penang Hill Railway",
          url: "https://penanghill.gov.my/index.php/en/faq",
          note: "Penang Hill Railway · FAQ (penanghill.gov.my)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Malaysia",
    countrySlug: "malaysia",
    regionSlug: "penang",
  },
  {
    slug: "manchester-hear-a-manchester-band-at-close-range-on-swan-street",
    field: "gather",
    title: "Hear a Manchester band at close range on Swan Street",
    place: "Manchester, Band on the Wall",
    summary: "A Manchester venue takes its name from an elevated stage.",
    kernel:
      "Start where you can see the musicians give each other cues across the stage.",
    rootedness:
      "Today the distance between a band and its audience is still the interesting measurement.",
    shift: "A Manchester venue takes its name from an elevated stage.",
    humanReturn:
      "Start where you can see the musicians give each other cues across the stage.",
    responsibility:
      "Check entry and recording rules for the performance you choose.",
    evidence:
      "Public information from bandonthewall.org and visitmanchester.com. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Attend a performance.",
    access:
      "Choose a listed live set and check room, age policy, access and door time. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://bandonthewall.org/visit/",
      sources: [
        {
          title: "Band on the Wall · Manchester",
          url: "https://bandonthewall.org/visit/",
          note: "Choose a listed live set and check room, age policy, access and door time.",
        },
        {
          title: "visitmanchester.com · Band on the Wall",
          url: "https://www.visitmanchester.com/listing/band-on-the-wall/32746101/",
          note: "Band on the Wall · Band on the Wall (visitmanchester.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "manchester",
  },
  {
    slug: "kobe-ride-from-kobe-towards-the-ridge-on-the-rokko-cable",
    field: "move",
    title: "Ride from Kobe towards the ridge on the Rokkō Cable",
    place: "Kobe, Rokkō Cable Line",
    summary: "Kobe runs out of flat ground quickly.",
    kernel:
      "Look down the track at the passing point to see how two cars share a single mountain line.",
    rootedness:
      "The Rokkō line turns the steep boundary between city and mountain into a short rail journey.",
    shift: "Kobe runs out of flat ground quickly.",
    humanReturn:
      "Look down the track at the passing point to see how two cars share a single mountain line.",
    responsibility:
      "Follow the operator’s access rules and check service changes before setting out.",
    evidence:
      "Both references are published by rokkocable.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Passenger journey.",
    access:
      "Check service notices and transport to the lower station. The upper stop is not the summit. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.rokkocable.com/en/information/",
      sources: [
        {
          title: "Rokkō Cable Line · Kobe",
          url: "https://www.rokkocable.com/en/information/",
          note: "Check service notices and transport to the lower station. The upper stop is not the summit.",
        },
        {
          title: "rokkocable.com · Rokkō Cable Line",
          url: "https://www.rokkocable.com/en/",
          note: "Rokkō Cable Line · Kobe Rokko Railway Co., Ltd. | Rokko Cable and Rokko Sanjo Bus website. We also introduce tourist information and event information for Mt. Rokko. (rokkocable.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "kobe",
  },
  {
    slug: "florence-walk-beneath-florences-hanging-wisteria-at-villa-bardini",
    field: "restore",
    title: "Walk beneath Florence’s hanging wisteria at Villa Bardini",
    place: "Florence, Giardino Bardini",
    summary: "Florence’s terraces have a second ceiling in spring.",
    kernel:
      "Look down the pergola towards the city. Even out of flower, its structure directs the view.",
    rootedness: "Wisteria follows the line of a garden walk above the Arno.",
    shift: "Florence’s terraces have a second ceiling in spring.",
    humanReturn: "Look down the pergola towards the city.",
    responsibility:
      "Share the space quietly and check access before taking photographs.",
    evidence:
      "Public information from villabardini.it and portalegiovani.comune.fi.it. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Check the garden ticket and flowering bulletin. The tunnel blooms for a short spring window and the slope is steep. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.villabardini.it/en/organize-your-visit/",
      sources: [
        {
          title: "Giardino Bardini · Florence",
          url: "https://www.villabardini.it/en/organize-your-visit/",
          note: "Check the garden ticket and flowering bulletin. The tunnel blooms for a short spring window and the slope is steep.",
        },
        {
          title: "portalegiovani.comune.fi.it · Giardino Bardini",
          url: "https://portalegiovani.comune.fi.it/urlnews/webzine/54191.html",
          note: "Giardino Bardini · La fioritura del glicine nella pergola del Giardino Bardini di Firenze (portalegiovani.comune.fi.it)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "florence",
  },
  {
    slug: "washington-dc-look-into-the-library-of-congress-from-the-visitors-gallery",
    field: "learn",
    title: "Look into the Library of Congress from the visitors’ gallery",
    place: "Washington, DC, Library of Congress",
    summary: "A reading room can look like a theatre from above.",
    kernel:
      "Use the geometry of the desks to read the room from above. Reader privileges and floor access are separate.",
    rootedness:
      "Washington’s visitor gallery puts the arrangement of desks and the central service point in a single frame.",
    shift: "A reading room can look like a theatre from above.",
    humanReturn: "Use the geometry of the desks to read the room from above.",
    responsibility:
      "Stay within the visitor areas and leave working equipment to staff.",
    evidence:
      "Both references are published by loc.gov. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Visit the public displays.",
    access:
      "Check the Library’s timed entry process and availability of the second-floor overlook. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.loc.gov/visit",
      sources: [
        {
          title: "Library of Congress · Washington, DC",
          url: "https://www.loc.gov/visit",
          note: "Check the Library’s timed entry process and availability of the second-floor overlook.",
        },
        {
          title: "loc.gov · Library of Congress",
          url: "https://www.loc.gov/visit/paths/",
          note: "Library of Congress · Quick Look Guide | Visiting the Library | Library of Congress (loc.gov)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "washington-dc",
  },
  {
    slug: "hague-find-where-the-real-sand-ends-in-a-painted-seaside-town",
    field: "witness",
    title: "Find where the real sand ends in a painted seaside town",
    place: "The Hague, Panorama Mesdag",
    summary: "An entire seaside town fits inside a cylinder.",
    kernel:
      "Follow a line in the foreground towards the painted beach until the join disappears.",
    rootedness:
      "Mesdag’s panorama preserves a view of Scheveningen from before the modern skyline arrived.",
    shift: "An entire seaside town fits inside a cylinder.",
    humanReturn:
      "Follow a line in the foreground towards the painted beach until the join disappears.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Both references are published by panorama-mesdag.nl. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Use the museum viewing platform. Check stair access and last entry in The Hague. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://panorama-mesdag.nl/en/visit/",
      sources: [
        {
          title: "Panorama Mesdag · The Hague",
          url: "https://panorama-mesdag.nl/en/visit/",
          note: "Use the museum viewing platform. Check stair access and last entry in The Hague.",
        },
        {
          title: "panorama-mesdag.nl · Panorama Mesdag",
          url: "https://panorama-mesdag.nl/en/see-and-do/exhibitions/panorama-of-scheveningen/",
          note: "Panorama Mesdag · Panorama of Scheveningen - The Hague Menu (panorama-mesdag.nl)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "hague",
  },
  {
    slug: "paris-build-a-scent-from-measured-notes-in-a-paris-perfume-museum",
    field: "make",
    title: "Build a scent from measured notes in a Paris perfume museum",
    place: "Paris, Musée du Parfum",
    summary: "A drop too much can change the whole composition.",
    kernel:
      "Smell each component in isolation, then return to the combination and try to find it again.",
    rootedness:
      "In Paris a measured perfume workshop gives the nose a task that memory alone struggles to manage.",
    shift: "A drop too much can change the whole composition.",
    humanReturn:
      "Smell each component in isolation, then return to the combination and try to find it again.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Both references are published by culture.fragonard.com. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Participate in a supervised session.",
    access:
      "Reserve the apprentice workshop in the desired language. Ordinary museum admission does not include it. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://culture.fragonard.com/mpp/preparez-votre-visite/",
      sources: [
        {
          title: "Musée du Parfum · Paris",
          url: "https://culture.fragonard.com/mpp/preparez-votre-visite/",
          note: "Reserve the apprentice workshop in the desired language. Ordinary museum admission does not include it.",
        },
        {
          title: "culture.fragonard.com · Musée du Parfum",
          url: "https://culture.fragonard.com/mpp/le-musee/",
          note: "Musée du Parfum · Le Musée du Parfum Paris - Visite gratuite et guidée (culture.fragonard.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "paris",
  },
  {
    slug: "montreal-catch-a-warm-bagel-on-montreals-saint-viateur",
    field: "taste",
    title: "Catch a warm bagel on Montréal’s Saint-Viateur",
    place: "Montréal, St-Viateur Bagel",
    summary: "The bagel comes out of the oven already dressed.",
    kernel:
      "Compare the dark underside with the sesame crust before adding a filling.",
    rootedness:
      "In Mile End the sesame coating and the heat of the bread are reason enough to start eating on the pavement.",
    shift: "The bagel comes out of the oven already dressed.",
    humanReturn:
      "Compare the dark underside with the sesame crust before adding a filling.",
    responsibility:
      "Ask about ingredients and allergens before ordering. Allow the counter staff space to work.",
    evidence:
      "Public information from stviateurbagel.com and mtl.org. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Order at the venue.",
    access:
      "Choose the original Mile End shop and check payment options. No bakery tour is included. No EA booking is required or offered.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://stviateurbagel.com/pages/locations",
      sources: [
        {
          title: "St-Viateur Bagel · Montréal",
          url: "https://stviateurbagel.com/pages/locations",
          note: "Choose the original Mile End shop and check payment options. No bakery tour is included.",
        },
        {
          title: "mtl.org · St-Viateur Bagel",
          url: "https://www.mtl.org/en/what-to-do/shopping/st-viateur-bagel",
          note: "St-Viateur Bagel · St-Viateur Bagel & Café (Mont-Royal) | Tourisme Montréal  Logo Tourisme Montréal Logo Tourisme Montréal Logo Tourisme Montréal Logo Tourisme Montréal (mtl.org)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Canada",
    countrySlug: "canada",
    regionSlug: "montreal",
  },
  {
    slug: "cape-town-let-the-rotating-floor-reveal-cape-town-below",
    field: "nature",
    title: "Let the rotating floor reveal Cape Town below",
    place: "Cape Town, Table Mountain Aerial Cableway",
    summary: "The view moves while your feet stay still.",
    kernel:
      "Stay in one spot as the city, mountain wall and Atlantic take turns at the window.",
    rootedness:
      "Cape Town’s cableway turns the cabin floor on the climb from the city to the plateau.",
    shift: "The view moves while your feet stay still.",
    humanReturn:
      "Stay in one spot as the city, mountain wall and Atlantic take turns at the window.",
    responsibility:
      "Check the last return and any changes to service before boarding.",
    evidence:
      "Public information from tablemountain.net and capetown.travel. Check availability directly for your date.",
    duration:
      "Allow time for the return journey and check the last access time.",
    participation: "Passenger journey.",
    access:
      "Check wind closures, return service and visibility before leaving for the lower station. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.tablemountain.net/plan-your-visit/buy-tickets",
      sources: [
        {
          title: "Table Mountain Aerial Cableway · Cape Town",
          url: "https://www.tablemountain.net/plan-your-visit/buy-tickets",
          note: "Check wind closures, return service and visibility before leaving for the lower station.",
        },
        {
          title: "capetown.travel · Table Mountain Aerial Cableway",
          url: "https://www.capetown.travel/how-to-spend-the-day-on-table-mountain/",
          note: "Table Mountain Aerial Cableway · How to Spend the Day on Table Mountain | Cape Town Tourism (capetown.travel)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "South Africa",
    countrySlug: "south-africa",
    regionSlug: "cape-town",
  },
  {
    slug: "aarhus-catch-a-free-performance-in-aarhuss-glass-foyer",
    field: "gather",
    title: "Catch a free performance in Aarhus’s glass foyer",
    place: "Aarhus, Musikhuset Aarhus",
    summary: "The foyer sometimes gets its own programme.",
    kernel:
      "Listen for the instant people walking through the building become an audience.",
    rootedness:
      "In Aarhus a public performance can begin in the space usually reserved for the interval.",
    shift: "The foyer sometimes gets its own programme.",
    humanReturn:
      "Listen for the instant people walking through the building become an audience.",
    responsibility:
      "Check entry and recording rules for the performance you choose.",
    evidence:
      "Public information from musikhuset.dk and visitaarhus.com. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Attend a performance.",
    access:
      "Look for a current free foyer event. Check whether a seat or ticket is required. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.musikhuset.dk/om-os/foyeren",
      sources: [
        {
          title: "Musikhuset Aarhus · Aarhus",
          url: "https://www.musikhuset.dk/om-os/foyeren",
          note: "Look for a current free foyer event. Check whether a seat or ticket is required.",
        },
        {
          title: "visitaarhus.com · Musikhuset Aarhus",
          url: "https://www.visitaarhus.com/aarhus-region/plan-your-trip/free-events-in-the-concert-hall-aarhus-gdk1140168",
          note: "Musikhuset Aarhus · Free events in the Concert Hall Aarhus | VisitAarhus (visitaarhus.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Denmark",
    countrySlug: "denmark",
    regionSlug: "aarhus",
  },
  {
    slug: "dresden-climb-the-elbe-slope-beneath-a-suspended-carriage",
    field: "move",
    title: "Climb the Elbe slope beneath a suspended carriage",
    place: "Dresden, Dresden Suspension Railway",
    summary: "Most hillside railways put their tracks under the car.",
    kernel:
      "Compare the hanging car with the neighbouring funicular. These are separate lines.",
    rootedness:
      "Above the Elbe in Dresden the weight hangs from a structure overhead.",
    shift: "Most hillside railways put their tracks under the car.",
    humanReturn: "Compare the hanging car with the neighbouring funicular.",
    responsibility:
      "Follow the operator’s access rules and check service changes before setting out.",
    evidence:
      "Public information from vvo-online.de and dresden.vvo-online.de. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Passenger journey.",
    access:
      "Use the Loschwitz schedule and check inspection gaps including late February 2027. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.vvo-online.de/en/timetable/timetable-book/lines?line=Schwebebahn",
      sources: [
        {
          title: "Dresden Suspension Railway · Dresden",
          url: "https://www.vvo-online.de/en/timetable/timetable-book/lines?line=Schwebebahn",
          note: "Use the Loschwitz schedule and check inspection gaps including late February 2027.",
        },
        {
          title: "dresden.vvo-online.de · Dresden Suspension Railway",
          url: "https://dresden.vvo-online.de/de/freizeit/historische-fahrzeuge/schwebebahn-198.cshtml",
          note: "Dresden Suspension Railway · Schwebebahn | VVO-Navigator - Ihr Mobilitätsportal für Dresden und die Region (dresden.vvo-online.de)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "dresden",
  },
  {
    slug: "brighton-swim-along-the-curve-of-saltdeans-seaside-lido",
    field: "restore",
    title: "Swim along the curve of Saltdean’s seaside lido",
    place: "Brighton, Saltdean Lido",
    summary: "A curve in the building follows a curve in the coast.",
    kernel:
      "Look back from the pool towards the low swept frontage. The building echoes a ship above the coast.",
    rootedness:
      "Saltdean puts an outdoor swim beside a piece of English seaside modernism.",
    shift: "A curve in the building follows a curve in the coast.",
    humanReturn: "Look back from the pool towards the low swept frontage.",
    responsibility:
      "Use the lane that suits your pace and observe pool rules. Keep cameras away from swimmers.",
    evidence:
      "Public information from saltdeanlido.co.uk and visitbrighton.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Public swim.",
    access:
      "Use the current seasonal session list. Check water temperature, ability requirements and weather before booking. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.saltdeanlido.co.uk/swim",
      sources: [
        {
          title: "Saltdean Lido · Brighton",
          url: "https://www.saltdeanlido.co.uk/swim",
          note: "Use the current seasonal session list. Check water temperature, ability requirements and weather before booking.",
        },
        {
          title: "visitbrighton.com · Saltdean Lido",
          url: "https://www.visitbrighton.com/things-to-do/saltdean-lido-p936421",
          note: "Saltdean Lido · Saltdean Lido - Visit Brighton (visitbrighton.com)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "brighton",
  },
  {
    slug: "brussels-ride-the-escalator-between-two-atoms",
    field: "learn",
    title: "Ride the escalator between two atoms in Brussels",
    place: "Brussels, Atomium",
    summary: "The most revealing part of the Atomium is between the spheres.",
    kernel:
      "From inside a connecting tube, work out which sphere you will enter next.",
    rootedness:
      "A model of iron built for the Brussels world fair becomes a route through space.",
    shift: "The most revealing part of the Atomium is between the spheres.",
    humanReturn:
      "From inside a connecting tube, work out which sphere you will enter next.",
    responsibility:
      "Stay within the visitor areas and leave working equipment to staff.",
    evidence:
      "Public information from atomium.be and access-i.be. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Visit the public displays.",
    access:
      "Read the full stair count before booking. Lift access alone does not cover the circuit. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://atomium.be/atomium-tour_and_rules",
      sources: [
        {
          title: "Atomium · Brussels",
          url: "https://atomium.be/atomium-tour_and_rules",
          note: "Read the full stair count before booking. Lift access alone does not cover the circuit.",
        },
        {
          title: "access-i.be · Atomium",
          url: "https://access-i.be/en/i-am-looking-for/atomium/",
          note: "Atomium · Atomium - Access-i (access-i.be)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Belgium",
    countrySlug: "belgium",
    regionSlug: "brussels",
  },
  {
    slug: "alexandria-look-across-the-terraces-of-alexandrias-reading-room",
    field: "witness",
    title: "Look across the terraces of Alexandria’s reading room",
    place: "Alexandria, Bibliotheca Alexandrina",
    summary: "The great reading room steps down towards the Mediterranean.",
    kernel: "Follow daylight from the roof down the stepped reading floors.",
    rootedness:
      "Alexandria’s modern library makes the distribution of daylight part of the architecture.",
    shift: "The great reading room steps down towards the Mediterranean.",
    humanReturn:
      "Follow daylight from the roof down the stepped reading floors.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Both references are published by bibalex.org. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Use visitor admission and follow age, tour and photography rules. Keep readers out of photographs. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.bibalex.org/en/Page/visits?Keywords=",
      sources: [
        {
          title: "Bibliotheca Alexandrina · Alexandria",
          url: "https://www.bibalex.org/en/Page/visits?Keywords=",
          note: "Use visitor admission and follow age, tour and photography rules. Keep readers out of photographs.",
        },
        {
          title: "bibalex.org · Bibliotheca Alexandrina",
          url: "https://www.bibalex.org/en/Page/Guidelines",
          note: "Bibliotheca Alexandrina · Guidelines - Bibliotheca Alexandrina (bibalex.org)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Egypt",
    countrySlug: "egypt",
    regionSlug: "alexandria",
  },
  {
    slug: "seattle-change-one-part-of-a-track-in-seattles-sound-lab",
    field: "make",
    title: "Change one part of a track in Seattle’s Sound Lab",
    place: "Seattle, Museum of Pop Culture",
    summary: "A song is easier to take apart with the controls in your hands.",
    kernel:
      "Hold the beat steady and change one part of the arrangement to hear what carries the tune.",
    rootedness:
      "Seattle’s Sound Lab gives a listener a brief turn on the production side of popular music.",
    shift: "A song is easier to take apart with the controls in your hands.",
    humanReturn:
      "Hold the beat steady and change one part of the arrangement to hear what carries the tune.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Public information from mopop.org and visitseattle.org. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Try the equipment in Sound Lab.",
    access:
      "Confirm Sound Lab access and which rooms are running with museum entry. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.mopop.org/exhibitions/sound-lab",
      sources: [
        {
          title: "Museum of Pop Culture · Seattle",
          url: "https://www.mopop.org/exhibitions/sound-lab",
          note: "Confirm Sound Lab access and which rooms are running with museum entry.",
        },
        {
          title: "visitseattle.org · Museum of Pop Culture",
          url: "https://visitseattle.org/members/museum-of-pop-culture-mopop-mp/about%3Ablank/",
          note: "Museum of Pop Culture · Museum of Pop Culture (MOPOP) - Visit Seattle (visitseattle.org)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "seattle",
  },
  {
    slug: "venice-take-a-chocolate-break-in-a-painted-room-on-piazza-san-marco",
    field: "taste",
    title: "Take a chocolate break in a painted room on Piazza San Marco",
    place: "Venice, Caffè Florian",
    summary: "A cup of chocolate buys time to look around.",
    kernel:
      "Choose a seat for the painted walls and mirrors. The photograph shows the Chinese Room.",
    rootedness:
      "The rooms of Florian bring the painted decoration of Venice down to the scale of a café table.",
    shift: "A cup of chocolate buys time to look around.",
    humanReturn: "Choose a seat for the painted walls and mirrors.",
    responsibility:
      "Ask about ingredients and allergens before ordering. Allow the counter staff space to work.",
    evidence:
      "Both references are published by caffeflorian.com. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Order at the venue.",
    access:
      "Check the current indoor menu, seating charges and any music supplement. Specific rooms vary. No EA booking is required or offered.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://caffeflorian.com/en/contacts/",
      sources: [
        {
          title: "Caffè Florian · Venice",
          url: "https://caffeflorian.com/en/contacts/",
          note: "Check the current indoor menu, seating charges and any music supplement. Specific rooms vary.",
        },
        {
          title: "caffeflorian.com · Caffè Florian",
          url: "https://caffeflorian.com/menu/",
          note: "Caffè Florian · Menù Caffè Florian, specialità della tradizione veneziana (caffeflorian.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "venice",
  },
  {
    slug: "dublin-read-the-tide-from-dublins-island-of-sand",
    field: "nature",
    title: "Read the tide from Dublin’s island of sand",
    place: "Dublin, North Bull Island",
    summary: "Dublin’s shoreline changes twice a day.",
    kernel:
      "Compare the broad beach facing the sea with the sheltered salt marsh behind it.",
    rootedness:
      "The sand on the outer beach and the sheltered feeding grounds behind it belong to the same island.",
    shift: "Dublin’s shoreline changes twice a day.",
    humanReturn:
      "Compare the broad beach facing the sea with the sheltered salt marsh behind it.",
    responsibility:
      "Stay on the open paths and leave plants and wildlife undisturbed.",
    evidence:
      "Public information from npws.ie and visitdublin.com. Check availability directly for your date.",
    duration:
      "Allow time for the return journey and check the last access time.",
    participation: "Independent nature walk.",
    access:
      "Use the designated paths and beach access. Keep clear of nesting areas, dunes and roosting birds. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.npws.ie/nature-reserves/dublin",
      sources: [
        {
          title: "North Bull Island · Dublin",
          url: "https://www.npws.ie/nature-reserves/dublin",
          note: "Use the designated paths and beach access. Keep clear of nesting areas, dunes and roosting birds.",
        },
        {
          title: "visitdublin.com · North Bull Island",
          url: "https://www.visitdublin.com//bull-island",
          note: "North Bull Island · Bull Island (visitdublin.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Ireland",
    countrySlug: "ireland",
    regionSlug: "dublin",
  },
  {
    slug: "utrecht-choose-a-utrecht-concert-by-the-room-it-plays-in",
    field: "gather",
    title: "Choose a Utrecht concert by the room it plays in",
    place: "Utrecht, TivoliVredenburg",
    summary: "A building can act like a music festival.",
    kernel:
      "Compare the audience layout of the Grote Zaal with a smaller room before booking.",
    rootedness:
      "Utrecht’s concert complex puts halls with very different relationships between player and audience under one roof.",
    shift: "A building can act like a music festival.",
    humanReturn:
      "Compare the audience layout of the Grote Zaal with a smaller room before booking.",
    responsibility:
      "Check entry and recording rules for the performance you choose.",
    evidence:
      "Public information from tivolivredenburg.nl and uitagendautrecht.nl. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Attend a performance.",
    access:
      "Check the room listed for each event at TivoliVredenburg. A single ticket does not open every hall. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.tivolivredenburg.nl/",
      sources: [
        {
          title: "TivoliVredenburg · Utrecht",
          url: "https://www.tivolivredenburg.nl/",
          note: "Check the room listed for each event at TivoliVredenburg. A single ticket does not open every hall.",
        },
        {
          title: "uitagendautrecht.nl · TivoliVredenburg",
          url: "https://www.uitagendautrecht.nl/en/location/491/tivolivredenburg",
          note: "TivoliVredenburg · TivoliVredenburg – UITagenda Utrecht Cultural Calendar TivoliVredenburg – UITagenda Utrecht Cultural Calendar (uitagendautrecht.nl)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "utrecht",
  },
  {
    slug: "melbourne-look-for-the-person-who-brakes-melbournes-wooden-coaster",
    field: "move",
    title: "Look for the person who brakes Melbourne’s wooden coaster",
    place: "Melbourne, Luna Park Melbourne",
    summary: "Look for the standing passenger with a job to do.",
    kernel:
      "Watch the crew on the train through a bend before deciding whether to ride.",
    rootedness:
      "At St Kilda a human brake operator travels with the train on the Scenic Railway.",
    shift: "Look for the standing passenger with a job to do.",
    humanReturn:
      "Watch the crew on the train through a bend before deciding whether to ride.",
    responsibility:
      "Follow the operator’s access rules and check service changes before setting out.",
    evidence:
      "Both references are published by lunapark.com.au. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Public visitor activities.",
    access:
      "Check the Scenic Railway ride list, weather and rider limits. Watching from the park also requires admission. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://lunapark.com.au/rides-and-attractions/all-rides/the-great-scenic-railway/",
      sources: [
        {
          title: "Luna Park Melbourne · Melbourne",
          url: "https://lunapark.com.au/rides-and-attractions/all-rides/the-great-scenic-railway/",
          note: "Check the Scenic Railway ride list, weather and rider limits. Watching from the park also requires admission.",
        },
        {
          title: "lunapark.com.au · Luna Park Melbourne",
          url: "https://lunapark.com.au/",
          note: "Luna Park Melbourne · Luna Park Melbourne | Rides, Tickets & Events in St Kilda (lunapark.com.au)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Australia",
    countrySlug: "australia",
    regionSlug: "melbourne",
  },
  {
    slug: "stockholm-pause-by-the-japanese-pond-at-stockholms-bergius-garden",
    field: "restore",
    title: "Pause by the Japanese pond at Stockholm’s Bergius garden",
    place: "Stockholm, Bergianska trädgården",
    summary: "A bridge draws a second line in the pond.",
    kernel:
      "Cross the bridge slowly and look back at the way its arc changes in the water.",
    rootedness:
      "Stockholm’s Bergius garden has small places to pause outside its celebrated glasshouses.",
    shift: "A bridge draws a second line in the pond.",
    humanReturn:
      "Cross the bridge slowly and look back at the way its arc changes in the water.",
    responsibility:
      "Share the space quietly and check access before taking photographs.",
    evidence:
      "Both references are published by su.se. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Check outdoor access. Victoria House has its own seasonal admission and is optional. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.su.se/english/divisions/bergius-botanic-garden/visit-us/visitor-information",
      sources: [
        {
          title: "Bergianska trädgården · Stockholm",
          url: "https://www.su.se/english/divisions/bergius-botanic-garden/visit-us/visitor-information",
          note: "Check outdoor access. Victoria House has its own seasonal admission and is optional.",
        },
        {
          title: "su.se · Bergianska trädgården",
          url: "https://www.su.se/english/divisions/bergius-botanic-garden/garden-and-greenhouses/victoria-house",
          note: "Bergianska trädgården · Victoria House (su.se)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Sweden",
    countrySlug: "sweden",
    regionSlug: "stockholm",
  },
  {
    slug: "bordeaux-catch-a-bordeaux-street-lifting-into-the-air",
    field: "learn",
    title: "Catch a Bordeaux street lifting into the air",
    place: "Bordeaux, Pont Jacques Chaban-Delmas",
    summary: "Even a road can have a sailing schedule.",
    kernel:
      "Pick a fixed window on one tower and watch the entire roadway rise past it.",
    rootedness:
      "Bordeaux lifts a section of its river crossing to let tall ships reach the city.",
    shift: "Even a road can have a sailing schedule.",
    humanReturn:
      "Pick a fixed window on one tower and watch the entire roadway rise past it.",
    responsibility:
      "Keep walkways clear while watching and follow closures on site.",
    evidence:
      "Public information from sedeplacer.bordeaux-metropole.fr and bordeaux-tourisme.com. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Self-guided walk.",
    access:
      "Use the published bridge openings. Watch from the open quay and allow for ship delays. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://sedeplacer.bordeaux-metropole.fr/en-bateau/escales-sur-garonne",
      sources: [
        {
          title: "Pont Jacques Chaban-Delmas · Bordeaux",
          url: "https://sedeplacer.bordeaux-metropole.fr/en-bateau/escales-sur-garonne",
          note: "Use the published bridge openings. Watch from the open quay and allow for ship delays.",
        },
        {
          title: "bordeaux-tourisme.com · Pont Jacques Chaban-Delmas",
          url: "https://www.bordeaux-tourisme.com/patrimoine-culturel/pont-jacques-chaban-delmas.html",
          note: "Pont Jacques Chaban-Delmas · Pont Jacques Chaban Delmas | Bordeaux Tourisme & Congrès Destination durable Rechercher Menu (bordeaux-tourisme.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "bordeaux",
  },
  {
    slug: "birmingham-enter-four-periods-of-birmingham-life-through-one-courtyard",
    field: "witness",
    title: "Enter four periods of Birmingham life through one courtyard",
    place: "Birmingham, Birmingham Back to Backs",
    summary: "The same small yard opens onto several different decades.",
    kernel:
      "Court 15 lets visitors compare domestic life over time in back-to-back houses. Stay on the guided route.",
    rootedness:
      "Birmingham’s surviving back-to-backs show how families fitted work and domestic life into adjoining rooms.",
    shift: "The same small yard opens onto several different decades.",
    humanReturn:
      "Court 15 lets visitors compare domestic life over time in back-to-back houses.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Both references are published by nationaltrust.org.uk. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Guided visit.",
    access:
      "National Trust access is by guided tour. Book ahead and check the steep stairs and alternative routes. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.nationaltrust.org.uk/visit/birmingham-west-midlands/birmingham-back-to-backs/booking-your-visit-to-birmingham-back-to-backs?dfaid=1&gclsrc=aw.ds",
      sources: [
        {
          title: "Birmingham Back to Backs · Birmingham",
          url: "https://www.nationaltrust.org.uk/visit/birmingham-west-midlands/birmingham-back-to-backs/booking-your-visit-to-birmingham-back-to-backs?dfaid=1&gclsrc=aw.ds",
          note: "National Trust access is by guided tour. Book ahead and check the steep stairs and alternative routes.",
        },
        {
          title: "nationaltrust.org.uk · Birmingham Back to Backs",
          url: "https://www.nationaltrust.org.uk/visit/birmingham-west-midlands/birmingham-back-to-backs",
          note: "Birmingham Back to Backs · Birmingham Back to Backs | West Midlands | National Trust (nationaltrust.org.uk)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "birmingham",
  },
  {
    slug: "muscat-trace-a-perfume-through-a-working-factory-outside-muscat",
    field: "make",
    title: "Trace a perfume through a working factory outside Muscat",
    place: "Muscat, Amouage",
    summary: "How much of a perfume can you recognise before it is blended?",
    kernel:
      "Pick out a raw material before smelling the finished fragrance and see if it remains recognisable.",
    rootedness:
      "At Amouage near Muscat the fragrant materials of Oman meet the routines of a modern factory.",
    shift: "How much of a perfume can you recognise before it is blended?",
    humanReturn:
      "Pick out a raw material before smelling the finished fragrance and see if it remains recognisable.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Public information from amouage.com and omantravelhub.com. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Guided visit.",
    access:
      "Check the visitor centre’s tour times, reservations and factory activity before travelling. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://amouage.com/en-eu/pages/our-visitors-centre",
      sources: [
        {
          title: "Amouage · Muscat",
          url: "https://amouage.com/en-eu/pages/our-visitors-centre",
          note: "Check the visitor centre’s tour times, reservations and factory activity before travelling.",
        },
        {
          title: "omantravelhub.com · Amouage",
          url: "https://www.omantravelhub.com/tour-operators-in-oman/amouage-visitors-centre",
          note: "Amouage · Amouage Visitor’s Centre , Oman Travel Hub (omantravelhub.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Oman",
    countrySlug: "oman",
    regionSlug: "muscat",
  },
  {
    slug: "hamburg-taste-coffee-in-hamburgs-old-warehouse-district",
    field: "taste",
    title: "Taste coffee in Hamburg’s old warehouse district",
    place: "Hamburg, Speicherstadtmuseum",
    summary: "Try to put a name to an aroma before you see the packet.",
    kernel:
      "Compare two cups before asking how the coffee was traded and stored a few streets from the docks.",
    rootedness:
      "Hamburg’s warehouse district connects a tasting table with the port that handled the beans.",
    shift: "Try to put a name to an aroma before you see the packet.",
    humanReturn:
      "Compare two cups before asking how the coffee was traded and stored a few streets from the docks.",
    responsibility:
      "Ask about ingredients and allergens before ordering. Allow the counter staff space to work.",
    evidence:
      "Both references are published by speicherstadtmuseum.de. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Book the advertised visit.",
    access:
      "Reserve a dated tasting at the Speicherstadtmuseum. Confirm language and session length. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.speicherstadtmuseum.de/veranstaltungen/kaffee-verkostungen.html",
      sources: [
        {
          title: "Speicherstadtmuseum · Hamburg",
          url: "https://www.speicherstadtmuseum.de/veranstaltungen/kaffee-verkostungen.html",
          note: "Reserve a dated tasting at the Speicherstadtmuseum. Confirm language and session length.",
        },
        {
          title: "speicherstadtmuseum.de · Speicherstadtmuseum",
          url: "https://www.speicherstadtmuseum.de/gruppenfuehrungen/verkostungen.html",
          note: "Speicherstadtmuseum · Verkostungen - Speicherstadtmuseum (speicherstadtmuseum.de)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "hamburg",
  },
  {
    slug: "brussels-walk-a-beech-avenue-at-the-edge-of-brussels",
    field: "nature",
    title: "Walk a beech avenue at the edge of Brussels",
    place: "Brussels, Sonian Forest",
    summary: "A forest can have the proportions of a boulevard.",
    kernel:
      "Listen for the change in footfall as the broad drive narrows beneath the trees.",
    rootedness:
      "The long avenues south of Brussels make a striking introduction to the height of the beeches.",
    shift: "A forest can have the proportions of a boulevard.",
    humanReturn:
      "Listen for the change in footfall as the broad drive narrows beneath the trees.",
    responsibility:
      "Stay on the open paths and leave plants and wildlife undisturbed.",
    evidence:
      "Both references are published by sonianforest.be. Check availability directly for your date.",
    duration:
      "Allow time for the return journey and check the last access time.",
    participation: "Independent nature walk.",
    access:
      "Choose an official forest gateway and marked loop. Check storm and trail notices. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.sonianforest.be/practical/gateways/",
      sources: [
        {
          title: "Sonian Forest · Brussels",
          url: "https://www.sonianforest.be/practical/gateways/",
          note: "Choose an official forest gateway and marked loop. Check storm and trail notices.",
        },
        {
          title: "sonianforest.be · Sonian Forest",
          url: "https://www.sonianforest.be/discover-experience/visit/",
          note: "Sonian Forest · Visit – Sonianforest (sonianforest.be)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Belgium",
    countrySlug: "belgium",
    regionSlug: "brussels",
  },
  {
    slug: "los-angeles-listen-beneath-the-splayed-organ-pipes-of-disney-hall",
    field: "gather",
    title: "Listen beneath the splayed organ pipes of Disney Hall",
    place: "Los Angeles, Walt Disney Concert Hall",
    summary: "The organ looks almost as unruly as the building outside.",
    kernel:
      "The pipes look almost improvised. Compare their angles with the timber surrounding the players.",
    rootedness:
      "At Disney Hall in Los Angeles a forest of angled pipes gives the stage a second skyline.",
    shift: "The organ looks almost as unruly as the building outside.",
    humanReturn: "The pipes look almost improvised.",
    responsibility:
      "Check entry and recording rules for the performance you choose.",
    evidence:
      "Public information from laphil.com and discoverlosangeles.com. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Attend a performance.",
    access:
      "Choose an LA Phil performance at this address. An organ programme needs a specific listing. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.laphil.com/visit/visit-faqs",
      sources: [
        {
          title: "Walt Disney Concert Hall · Los Angeles",
          url: "https://www.laphil.com/visit/visit-faqs",
          note: "Choose an LA Phil performance at this address. An organ programme needs a specific listing.",
        },
        {
          title: "discoverlosangeles.com · Walt Disney Concert Hall",
          url: "https://www.discoverlosangeles.com/visit/the-top-10-must-sees-hidden-gems-of-walt-disney-concert-hall",
          note: "Walt Disney Concert Hall · The Top 10 Must Sees & Hidden Gems of Walt Disney Concert Hall | Discover Los Angeles (discoverlosangeles.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "los-angeles",
  },
  {
    slug: "christchurch-read-christchurch-from-a-heritage-tram-window",
    field: "move",
    title: "Read Christchurch from a heritage tram window",
    place: "Christchurch, Christchurch Tramway",
    summary: "Let a tram driver choose your next walk.",
    kernel:
      "Use the driver’s commentary to choose a stretch to retrace on foot.",
    rootedness:
      "The central loop offers a changing account of the streets Christchurch has rebuilt and those it kept.",
    shift: "Let a tram driver choose your next walk.",
    humanReturn:
      "Use the driver’s commentary to choose a stretch to retrace on foot.",
    responsibility:
      "Follow the operator’s access rules and check service changes before setting out.",
    evidence:
      "Public information from christchurchnz.com and christchurchattractions.nz. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Passenger journey.",
    access:
      "Check the loop, boarding stops and final departure. The dinner tram is a separate booking. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.christchurchnz.com/visit/things-to-do/listing/christchurch-tramway-4339219",
      sources: [
        {
          title: "Christchurch Tramway · Christchurch",
          url: "https://www.christchurchnz.com/visit/things-to-do/listing/christchurch-tramway-4339219",
          note: "Check the loop, boarding stops and final departure. The dinner tram is a separate booking.",
        },
        {
          title: "christchurchattractions.nz · Christchurch Tramway",
          url: "https://www.christchurchattractions.nz/christchurch-tram/",
          note: "Christchurch Tramway · Christchurch Tram – Official Tickets & Visitor Information (christchurchattractions.nz)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "New Zealand",
    countrySlug: "new-zealand",
    regionSlug: "christchurch",
  },
  {
    slug: "reykjavik-spend-a-quiet-hour-by-reykjaviks-garden-pond",
    field: "restore",
    title: "Spend a quiet hour by Reykjavík’s garden pond",
    place: "Reykjavík, Reykjavík Botanic Garden",
    summary: "A garden near the Arctic Circle makes shelter visible.",
    kernel:
      "Walk from the water to the labelled collections and see which plants cope with an exposed site.",
    rootedness:
      "At Reykjavík’s botanical garden each stand of trees changes what can grow beside it.",
    shift: "A garden near the Arctic Circle makes shelter visible.",
    humanReturn:
      "Walk from the water to the labelled collections and see which plants cope with an exposed site.",
    responsibility:
      "Share the space quietly and check access before taking photographs.",
    evidence:
      "Public information from reykjavik.is and visitreykjavik.is. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Use the garden’s seasonal opening times. Check footing in winter. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.reykjavik.is/en/botanical-garden",
      sources: [
        {
          title: "Reykjavík Botanic Garden · Reykjavík",
          url: "https://www.reykjavik.is/en/botanical-garden",
          note: "Use the garden’s seasonal opening times. Check footing in winter.",
        },
        {
          title: "visitreykjavik.is · Reykjavík Botanic Garden",
          url: "https://visitreykjavik.is/service/reykjavik-botanical-garden",
          note: "Reykjavík Botanic Garden · Reykjavik Botanical Garden | Visit Reykjavík (visitreykjavik.is)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Iceland",
    countrySlug: "iceland",
    regionSlug: "reykjavik",
  },
  {
    slug: "prato-find-the-join-between-two-generations-of-pratos-art-museum",
    field: "learn",
    title: "Find the join between two generations of Prato’s art museum",
    place: "Prato, Centro per l'arte contemporanea Luigi Pecci",
    summary: "A curved shell meets an earlier museum.",
    kernel:
      "Compare Gamberini’s original building with Nio’s extension. The photographed facade is a landmark, not a wayfinding instruction.",
    rootedness:
      "Prato’s centre for contemporary art makes the difference between two architectural ambitions visible from the street.",
    shift: "A curved shell meets an earlier museum.",
    humanReturn: "Compare Gamberini’s original building with Nio’s extension.",
    responsibility:
      "Stay within the visitor areas and leave working equipment to staff.",
    evidence:
      "Both references are published by centropecci.it. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Visit the public displays.",
    access:
      "Read the temporary entrance notice first. Front platform works have moved entry to the bistro. Check holiday hours. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://centropecci.it/en/plan-your-visit/",
      sources: [
        {
          title: "Centro per l'arte contemporanea Luigi Pecci · Prato",
          url: "https://centropecci.it/en/plan-your-visit/",
          note: "Read the temporary entrance notice first. Front platform works have moved entry to the bistro. Check holiday hours.",
        },
        {
          title: "centropecci.it · Centro per l'arte contemporanea Luigi Pecci",
          url: "https://www.centropecci.it/en/about/architecture/",
          note: "Centro per l'arte contemporanea Luigi Pecci · Architecture (centropecci.it)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "prato",
  },
  {
    slug: "casablanca-trace-the-join-between-wood-and-plaster",
    field: "witness",
    title: "Trace the join between wood and plaster in Casablanca",
    place: "Casablanca, Hassan II Mosque",
    summary: "Look for the point where a pattern changes material.",
    kernel:
      "Pick a motif at eye level and find its echo in a different material overhead.",
    rootedness:
      "The guided route inside Casablanca’s waterfront mosque brings different Moroccan crafts together in one field of view.",
    shift: "Look for the point where a pattern changes material.",
    humanReturn:
      "Pick a motif at eye level and find its echo in a different material overhead.",
    responsibility:
      "Respect worship, local dress and photography rules. Services take priority over visitors.",
    evidence:
      "Both references are published by fmh2.ma. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Guided visit.",
    access:
      "Use the foundation’s scheduled guided visits. Check prayer times, dress requirements and language. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.fmh2.ma/en/node/564",
      sources: [
        {
          title: "Hassan II Mosque · Casablanca",
          url: "https://www.fmh2.ma/en/node/564",
          note: "Use the foundation’s scheduled guided visits. Check prayer times, dress requirements and language.",
        },
        {
          title: "fmh2.ma · Hassan II Mosque",
          url: "https://www.fmh2.ma/en/node",
          note: "Hassan II Mosque · La Fondation de la Mosquée Hassan II de Casablanca | - Mosquée Hassan 2 (fmh2.ma)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Morocco",
    countrySlug: "morocco",
    regionSlug: "casablanca",
  },
  {
    slug: "lyon-watch-a-pattern-rise-thread-by-thread-in-croix-rousse",
    field: "make",
    title: "Watch a pattern rise thread by thread in Croix-Rousse",
    place: "Lyon, Maison des Canuts",
    summary: "A design becomes a set of instructions.",
    kernel:
      "Follow a lifted row on a Jacquard loom before looking at the silk design it makes possible.",
    rootedness:
      "On the hill of Croix-Rousse a loom makes the relationship between silk weaving and mechanical memory visible.",
    shift: "A design becomes a set of instructions.",
    humanReturn:
      "Follow a lifted row on a Jacquard loom before looking at the silk design it makes possible.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Public information from maisondescanuts.fr and visiterlyon.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Observe the work from the visitor area.",
    access:
      "Choose the Lyon visit that includes a weaving demonstration. Check tour language and dates. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://maisondescanuts.fr/infos-utiles/",
      sources: [
        {
          title: "Maison des Canuts · Lyon",
          url: "https://maisondescanuts.fr/infos-utiles/",
          note: "Choose the Lyon visit that includes a weaving demonstration. Check tour language and dates.",
        },
        {
          title: "visiterlyon.com · Maison des Canuts",
          url: "https://www.visiterlyon.com/qui-sommes-nous/venez-nous-voir/nos-autres-points-d-accueil/maison-des-canuts",
          note: "Maison des Canuts · Maison des Canuts - Office du tourisme de Lyon x (visiterlyon.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "lyon",
  },
  {
    slug: "buenos-aires-share-a-thick-slice-of-onion-pizza",
    field: "taste",
    title: "Share a thick slice of onion pizza in Buenos Aires",
    place: "Buenos Aires, El Cuartito",
    summary: "The onion deserves a slice of its own.",
    kernel:
      "Look at the ratio of onion to dough and compare it with a plain mozzarella slice.",
    rootedness:
      "In Buenos Aires a thick base can carry a layer of softened onions almost as deep as the bread.",
    shift: "The onion deserves a slice of its own.",
    humanReturn:
      "Look at the ratio of onion to dough and compare it with a plain mozzarella slice.",
    responsibility:
      "Ask about ingredients and allergens before ordering. Allow the counter staff space to work.",
    evidence:
      "Public information from elcuartito.com.ar and turismo.buenosaires.gob.ar. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Order at the venue.",
    access:
      "Use the Talcahuano location and check which varieties are sold by the slice. No EA booking is required or offered.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://elcuartito.com.ar/",
      sources: [
        {
          title: "El Cuartito · Buenos Aires",
          url: "https://elcuartito.com.ar/",
          note: "Use the Talcahuano location and check which varieties are sold by the slice.",
        },
        {
          title: "turismo.buenosaires.gob.ar · El Cuartito",
          url: "https://turismo.buenosaires.gob.ar/es/otros-establecimientos/el-cuartito",
          note: "El Cuartito · El Cuartito | Sitio oficial de turismo de la Ciudad de Buenos Aires (turismo.buenosaires.gob.ar)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Argentina",
    countrySlug: "argentina",
    regionSlug: "buenos-aires",
  },
  {
    slug: "london-watch-birds-on-a-working-london-water-supply",
    field: "nature",
    title: "Watch birds on a working London water supply",
    place: "London, Walthamstow Wetlands",
    summary: "Drinking water and bird habitat share the same banks.",
    kernel:
      "Look at the same reservoir from the hide and the embankment. The birds use the edges differently.",
    rootedness:
      "A walk in the Lea Valley reveals how much of London’s water infrastructure is alive.",
    shift: "Drinking water and bird habitat share the same banks.",
    humanReturn: "Look at the same reservoir from the hide and the embankment.",
    responsibility:
      "Stay on the open paths and leave plants and wildlife undisturbed.",
    evidence:
      "Public information from wildlondon.org.uk and thameswater.co.uk. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent nature walk.",
    access:
      "Check signed routes, seasonal closures and closing time. Bring binoculars and keep to open paths. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.wildlondon.org.uk/nature-reserves/walthamstow-wetlands",
      sources: [
        {
          title: "Walthamstow Wetlands · London",
          url: "https://www.wildlondon.org.uk/nature-reserves/walthamstow-wetlands",
          note: "Check signed routes, seasonal closures and closing time. Bring binoculars and keep to open paths.",
        },
        {
          title: "thameswater.co.uk · Walthamstow Wetlands",
          url: "https://www.thameswater.co.uk/about-us/community/days-out/walthamstow-wetlands",
          note: "Walthamstow Wetlands · Walthamstow Wetlands | Responsibility | Thames Water (thameswater.co.uk)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "london",
  },
  {
    slug: "sapporo-hear-an-orchestra-in-the-middle-of-sapporos-nakajima-park",
    field: "gather",
    title: "Hear an orchestra in the middle of Sapporo’s Nakajima Park",
    place: "Sapporo, Sapporo Concert Hall Kitara",
    summary: "The approach begins among trees.",
    kernel:
      "Walk in from the park and listen for the moment the musicians finish tuning together.",
    rootedness:
      "Sapporo’s concert hall sits inside Nakajima Park, a place where a walk can lead directly to an orchestral evening.",
    shift: "The approach begins among trees.",
    humanReturn:
      "Walk in from the park and listen for the moment the musicians finish tuning together.",
    responsibility:
      "Check entry and recording rules for the performance you choose.",
    evidence:
      "Public information from kitara-sapporo.or.jp and sso.or.jp. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Attend a performance.",
    access:
      "Select a dated concert at Kitara and confirm the hall, seating and age policy. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://kitara-sapporo.or.jp/en/event/index.html",
      sources: [
        {
          title: "Sapporo Concert Hall Kitara · Sapporo",
          url: "https://kitara-sapporo.or.jp/en/event/index.html",
          note: "Select a dated concert at Kitara and confirm the hall, seating and age policy.",
        },
        {
          title: "sso.or.jp · Sapporo Concert Hall Kitara",
          url: "https://www.sso.or.jp/concerts/2026-2027/en.php",
          note: "Sapporo Concert Hall Kitara · 2026-2027 | Sapporo Symphony Orchestra (sso.or.jp)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "sapporo",
  },
  {
    slug: "wolfsburg-watch-a-column-of-fire-turn",
    field: "move",
    title: "Watch a column of fire turn in Wolfsburg",
    place: "Wolfsburg, Phaeno Science Center",
    summary: "The air is the part of the experiment you cannot see.",
    kernel:
      "Watch the air surrounding the flame. Its spin draws a narrow funnel out of a broad fire.",
    rootedness:
      "Inside Wolfsburg’s science centre a spinning column makes its movement visible in flame.",
    shift: "The air is the part of the experiment you cannot see.",
    humanReturn: "Watch the air surrounding the flame.",
    responsibility:
      "Follow the operator’s access rules and check service changes before setting out.",
    evidence:
      "Public information from phaeno.de and reiseland-niedersachsen.de. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Public visitor activities.",
    access:
      "Check the current science floor demonstration schedule before buying entry. Staff control the flame. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.phaeno.de/en/good-to-know/tickets-prices/",
      sources: [
        {
          title: "Phaeno Science Center · Wolfsburg",
          url: "https://www.phaeno.de/en/good-to-know/tickets-prices/",
          note: "Check the current science floor demonstration schedule before buying entry. Staff control the flame.",
        },
        {
          title: "reiseland-niedersachsen.de · Phaeno Science Center",
          url: "https://www.reiseland-niedersachsen.de/erleben-entdecken/familien-erlebnis/ausfluege-mit-action/phaeno-wolfsburg",
          note: "Phaeno Science Center · phaeno Wolfsburg (reiseland-niedersachsen.de)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "wolfsburg",
  },
  {
    slug: "warsaw-follow-the-water-around-warsaws-island-palace",
    field: "restore",
    title: "Follow the water around Warsaw’s island palace",
    place: "Warsaw, Łazienki Park",
    summary: "A palace sits where two stretches of water meet.",
    kernel:
      "Move from the formal front to the side where reflections break up the symmetry.",
    rootedness:
      "Warsaw’s royal gardens let you approach the building from a succession of different banks.",
    shift: "A palace sits where two stretches of water meet.",
    humanReturn:
      "Move from the formal front to the side where reflections break up the symmetry.",
    responsibility:
      "Share the space quietly and check access before taking photographs.",
    evidence:
      "Public information from lazienki-krolewskie.pl and go2warsaw.pl. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Use public garden hours. Palace entry is separate and unnecessary for this walk. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.lazienki-krolewskie.pl/en/zwiedzanie/godziny-otwarcia",
      sources: [
        {
          title: "Łazienki Park · Warsaw",
          url: "https://www.lazienki-krolewskie.pl/en/zwiedzanie/godziny-otwarcia",
          note: "Use public garden hours. Palace entry is separate and unnecessary for this walk.",
        },
        {
          title: "go2warsaw.pl · Łazienki Park",
          url: "https://go2warsaw.pl/en/royal-route/",
          note: "Łazienki Park · Royal Route – Go To Warsaw (go2warsaw.pl)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Poland",
    countrySlug: "poland",
    regionSlug: "warsaw",
  },
  {
    slug: "prague-look-down-on-pragues-first-generation-of-cars",
    field: "learn",
    title: "Look down on Prague’s first generation of cars",
    place: "Prague, National Technical Museum (Prague)",
    summary: "Where does a carriage end and a car begin?",
    kernel:
      "Find the carriage features that survived the switch from horses to engines.",
    rootedness:
      "Prague’s transport hall puts the earliest automobiles close enough to their predecessors to see the family resemblance.",
    shift: "Where does a carriage end and a car begin?",
    humanReturn:
      "Find the carriage features that survived the switch from horses to engines.",
    responsibility:
      "Stay within the visitor areas and leave working equipment to staff.",
    evidence:
      "Public information from muzeum-plasy.cz and ntm.cz. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Visit the public displays.",
    access:
      "Check transport hall opening and accessible gallery levels before visiting. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.muzeum-plasy.cz/en/expositions-and-exhibitions/permanent-exhibitions/transportation",
      sources: [
        {
          title: "National Technical Museum (Prague) · Prague",
          url: "https://www.muzeum-plasy.cz/en/expositions-and-exhibitions/permanent-exhibitions/transportation",
          note: "Check transport hall opening and accessible gallery levels before visiting.",
        },
        {
          title: "ntm.cz · National Technical Museum (Prague)",
          url: "https://www.ntm.cz/en/for-visitors/useful-information",
          note: "National Technical Museum (Prague) · Useful information - National Technical Museum (ntm.cz)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Czechia",
    countrySlug: "czechia",
    regionSlug: "prague",
  },
  {
    slug: "antwerp-climb-antwerps-docks-through-a-spiral-of-windows",
    field: "witness",
    title: "Climb Antwerp’s docks through a spiral of windows",
    place: "Antwerp, Museum aan de Stroom",
    summary: "A staircase around a museum doubles as a map.",
    kernel:
      "Find the same dock through successive waves of glass as the route turns around the building.",
    rootedness:
      "Antwerp’s port comes into view a quarter turn at a time through the rippled glass of MAS.",
    shift: "A staircase around a museum doubles as a map.",
    humanReturn:
      "Find the same dock through successive waves of glass as the route turns around the building.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Both references are published by mas.be. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Self-guided walk.",
    access:
      "Use the walking boulevard during opening hours. Weather can close the roof. Galleries have separate terms. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://mas.be/en/page/how-when-get-here",
      sources: [
        {
          title: "Museum aan de Stroom · Antwerp",
          url: "https://mas.be/en/page/how-when-get-here",
          note: "Use the walking boulevard during opening hours. Weather can close the roof. Galleries have separate terms.",
        },
        {
          title: "mas.be · Museum aan de Stroom",
          url: "https://mas.be/nl/pagina/wandelboulevard-en-panorama",
          note: "Museum aan de Stroom · Wandelboulevard en panorama | MAS | Museum aan de Stroom (mas.be)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Belgium",
    countrySlug: "belgium",
    regionSlug: "antwerp",
  },
  {
    slug: "washington-dc-watch-sheets-of-us-currency-pass-through-the-presses",
    field: "make",
    title: "Watch sheets of US currency pass through the presses",
    place: "Washington, DC, Bureau of Engraving and Printing",
    summary: "A banknote starts out in company.",
    kernel:
      "Follow a sheet through the public viewing windows and look for the stage when it becomes separate notes.",
    rootedness:
      "The public route in Washington follows the production of currency at the scale of whole sheets.",
    shift: "A banknote starts out in company.",
    humanReturn:
      "Follow a sheet through the public viewing windows and look for the stage when it becomes separate notes.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Public information from bep.gov and washington.org. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Observe the work from the visitor area.",
    access:
      "Check weekday visitor dates, ticket distribution, holiday shutdowns and security rules. Production can pause. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.bep.gov/visitor-centers/washington-dc-tour-and-visitor-center",
      sources: [
        {
          title: "Bureau of Engraving and Printing · Washington, DC",
          url: "https://www.bep.gov/visitor-centers/washington-dc-tour-and-visitor-center",
          note: "Check weekday visitor dates, ticket distribution, holiday shutdowns and security rules. Production can pause.",
        },
        {
          title: "washington.org · Bureau of Engraving and Printing",
          url: "https://washington.org/visit-dc/guide-bureau-engraving-printing",
          note: "Bureau of Engraving and Printing · Guide to the Bureau of Engraving & Printing in DC | Washington DC (washington.org)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "washington-dc",
  },
  {
    slug: "rio-de-janeiro-take-coffee-between-the-mirrors-of-old-rio",
    field: "taste",
    title: "Take coffee between the mirrors of old Rio",
    place: "Rio de Janeiro, Confeitaria Colombo",
    summary: "Order at street level and look up.",
    kernel:
      "Choose a pastry at the counter and see how many times the ceiling repeats in the mirrors.",
    rootedness:
      "Rio’s historic confectionery uses vast mirrors to multiply the movement of a busy downtown café.",
    shift: "Order at street level and look up.",
    humanReturn:
      "Choose a pastry at the counter and see how many times the ceiling repeats in the mirrors.",
    responsibility:
      "Ask about ingredients and allergens before ordering. Allow the counter staff space to work.",
    evidence:
      "Public information from confeitariacolombo.com.br and riotur.rio. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Order at the venue.",
    access:
      "Use the historic Centro address. Check opening and table service before heading there. No EA booking is required or offered.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://www.confeitariacolombo.com.br/contato/",
      sources: [
        {
          title: "Confeitaria Colombo · Rio de Janeiro",
          url: "https://www.confeitariacolombo.com.br/contato/",
          note: "Use the historic Centro address. Check opening and table service before heading there.",
        },
        {
          title: "riotur.rio · Confeitaria Colombo",
          url: "https://www.riotur.rio/onde-comer/confeitaria-colombo",
          note: "Confeitaria Colombo · Confeitaria Colombo (riotur.rio)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Brazil",
    countrySlug: "brazil",
    regionSlug: "rio-de-janeiro",
  },
  {
    slug: "amsterdam-feel-amsterdams-weather-change-under-glass",
    field: "nature",
    title: "Feel Amsterdam’s weather change under glass",
    place: "Amsterdam, Hortus Botanicus (Amsterdam)",
    summary: "The distance between two climates can be a door.",
    kernel:
      "Look for two leaves from opposite climates and compare how they shed water.",
    rootedness:
      "Amsterdam’s Hortus brings plants from very different rainfall regimes into neighbouring spaces.",
    shift: "The distance between two climates can be a door.",
    humanReturn:
      "Look for two leaves from opposite climates and compare how they shed water.",
    responsibility:
      "Stay on the open paths and leave plants and wildlife undisturbed.",
    evidence:
      "Public information from dehortus.nl and iamsterdam.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent nature walk.",
    access:
      "Check greenhouse openings and admission at the Hortus. Use the ground route if needed. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.dehortus.nl/en/plan-your-visit/",
      sources: [
        {
          title: "Hortus Botanicus (Amsterdam) · Amsterdam",
          url: "https://www.dehortus.nl/en/plan-your-visit/",
          note: "Check greenhouse openings and admission at the Hortus. Use the ground route if needed.",
        },
        {
          title: "iamsterdam.com · Hortus Botanicus (Amsterdam)",
          url: "https://www.iamsterdam.com/en/whats-on/calendar/festivals/events/hortus-winter-evenings",
          note: "Hortus Botanicus (Amsterdam) · Hortus Winter Evenings | I amsterdam (iamsterdam.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "amsterdam",
  },
  {
    slug: "las-pinas-hear-bamboo-pipes-fill-a-church",
    field: "gather",
    title: "Hear bamboo pipes fill a church in Las Piñas",
    place: "Las Piñas, Bamboo Organ",
    summary:
      "Listen for an instrument made partly from the surrounding landscape.",
    kernel:
      "Listen for what changes when the player switches between groups of pipes.",
    rootedness:
      "In Las Piñas bamboo forms much of the pipework of a church organ.",
    shift:
      "Listen for an instrument made partly from the surrounding landscape.",
    humanReturn:
      "Listen for what changes when the player switches between groups of pipes.",
    responsibility:
      "Respect worship, local dress and photography rules. Services take priority over visitors.",
    evidence:
      "Public information from bamboo-organ.com and laspinascity.gov.ph. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Guided listening visit.",
    access:
      "Arrange a public museum tour with a confirmed listening session. Respect worship and check hours. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://bamboo-organ.com/",
      sources: [
        {
          title: "Bamboo Organ · Las Piñas",
          url: "https://bamboo-organ.com/",
          note: "Arrange a public museum tour with a confirmed listening session. Respect worship and check hours.",
        },
        {
          title: "laspinascity.gov.ph · Bamboo Organ",
          url: "https://laspinascity.gov.ph/lifestyle/18/index",
          note: "Bamboo Organ · The City of Las Piñas | Home (laspinascity.gov.ph)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Philippines",
    countrySlug: "philippines",
    regionSlug: "las-pinas",
  },
  {
    slug: "lima-walk-through-a-tunnel-of-water-after-dark",
    field: "move",
    title: "Walk through a tunnel of water after dark in Lima",
    place: "Lima, Circuito Mágico del Agua",
    summary: "The roof of this passage is moving water.",
    kernel:
      "Look back through the jets to see the light draw a passage with no solid walls.",
    rootedness:
      "Lima’s Parque de la Reserva turns the timing of fountains into a game of perspective after sunset.",
    shift: "The roof of this passage is moving water.",
    humanReturn:
      "Look back through the jets to see the light draw a passage with no solid walls.",
    responsibility:
      "Follow the operator’s access rules and check service changes before setting out.",
    evidence:
      "Both references are published by circuitomagicodelagua.pe. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Public visitor activities.",
    access:
      "Check fountain operation, show times and admission separately. Expect wet paving. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://circuitomagicodelagua.pe/",
      sources: [
        {
          title: "Circuito Mágico del Agua · Lima",
          url: "https://circuitomagicodelagua.pe/",
          note: "Check fountain operation, show times and admission separately. Expect wet paving.",
        },
        {
          title: "circuitomagicodelagua.pe · Circuito Mágico del Agua",
          url: "https://circuitomagicodelagua.pe/atracciones/fuente-tunel-de-las-sorpresas/",
          note: "Circuito Mágico del Agua · Fuente Túnel de las Sorpresas – Circuito Mágico del Agua Dr. Luis Castañeda Lossio (circuitomagicodelagua.pe)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Peru",
    countrySlug: "peru",
    regionSlug: "lima",
  },
  {
    slug: "bristol-break-a-bristol-morning-with-a-swim-behind-cliftons-terraces",
    field: "restore",
    title: "Break a Bristol morning with a swim behind Clifton’s terraces",
    place: "Bristol, Clifton Lido",
    summary: "Behind an ordinary Clifton street is an outdoor pool.",
    kernel:
      "From the pool, look up at the gallery that lets the old lido fit inside a residential block.",
    rootedness:
      "Bristol’s restored lido puts a swim inside a tight rectangle of galleries and changing rooms.",
    shift: "Behind an ordinary Clifton street is an outdoor pool.",
    humanReturn:
      "From the pool, look up at the gallery that lets the old lido fit inside a residential block.",
    responsibility:
      "Use the lane that suits your pace and observe pool rules. Keep cameras away from swimmers.",
    evidence:
      "Public information from lidobristol.try.be and lidobristol.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Public swim.",
    access:
      "Book a two-hour guest swim or check the separate adults-only food package. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://lidobristol.try.be/items/6319d76d4730ca9860049cb4/guest-swim",
      sources: [
        {
          title: "Clifton Lido · Bristol",
          url: "https://lidobristol.try.be/items/6319d76d4730ca9860049cb4/guest-swim",
          note: "Book a two-hour guest swim or check the separate adults-only food package.",
        },
        {
          title: "lidobristol.com · Clifton Lido",
          url: "https://www.lidobristol.com/restaurant-and-tapas-bar/food-drink-packages/",
          note: "Clifton Lido · Food & Drink Packages - Bristol Lido (lidobristol.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "bristol",
  },
  {
    slug: "milan-trace-a-milan-villas-route-from-the-pool-to-the-living-rooms",
    field: "learn",
    title: "Trace a Milan villa’s route from the pool to the living rooms",
    place: "Milan, Villa Necchi Campiglio",
    summary:
      "A swimming pool gives the first clue to how this Milan household lived.",
    kernel:
      "Ordinary leisure in an extraordinary plot reveals how the Necchi family used space. The pool is historical, no swimming.",
    rootedness:
      "Villa Necchi’s garden and reception rooms belong to a single domestic design.",
    shift:
      "A swimming pool gives the first clue to how this Milan household lived.",
    humanReturn:
      "Ordinary leisure in an extraordinary plot reveals how the Necchi family used space.",
    responsibility:
      "Stay within the visitor areas and leave working equipment to staff.",
    evidence:
      "Public information from fondoambiente.it and casemuseo.it. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Visit the public displays.",
    access:
      "Check FAI tickets and special closures. Public opening normally runs Wednesday to Sunday. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://fondoambiente.it/villa-necchi-campiglio-eng/",
      sources: [
        {
          title: "Villa Necchi Campiglio · Milan",
          url: "https://fondoambiente.it/villa-necchi-campiglio-eng/",
          note: "Check FAI tickets and special closures. Public opening normally runs Wednesday to Sunday.",
        },
        {
          title: "casemuseo.it · Villa Necchi Campiglio",
          url: "https://www.casemuseo.it/en/project/necchi-campiglio-eng/",
          note: "Villa Necchi Campiglio · Necchi Campiglio - Case Museo di Milano (casemuseo.it)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "milan",
  },
  {
    slug: "marrakech-find-a-students-view-of-the-courtyard",
    field: "witness",
    title: "Find a student’s view of the courtyard in Marrakesh",
    place: "Marrakesh, Ben Youssef Madrasa",
    summary: "The grandest room here is open to the sky.",
    kernel:
      "Compare the courtyard’s reflection at pool level with the view through one narrow opening.",
    rootedness:
      "A former school in Marrakesh sets an elaborate shared courtyard against the small rooms around it.",
    shift: "The grandest room here is open to the sky.",
    humanReturn:
      "Compare the courtyard’s reflection at pool level with the view through one narrow opening.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Both references are published by medersabenyoussef.ma. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Check opening changes during religious holidays and use only rooms open to visitors. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.medersabenyoussef.ma/en/horaires-et-tarifs/",
      sources: [
        {
          title: "Ben Youssef Madrasa · Marrakesh",
          url: "https://www.medersabenyoussef.ma/en/horaires-et-tarifs/",
          note: "Check opening changes during religious holidays and use only rooms open to visitors.",
        },
        {
          title: "medersabenyoussef.ma · Ben Youssef Madrasa",
          url: "https://www.medersabenyoussef.ma/en/",
          note: "Ben Youssef Madrasa · Official website of the Ben Youssef Medersa in Marrakech (medersabenyoussef.ma)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Morocco",
    countrySlug: "morocco",
    regionSlug: "marrakech",
  },
  {
    slug: "singapore-shape-clay-beside-a-dragon-kiln",
    field: "make",
    title: "Shape clay beside a dragon kiln in Singapore",
    place: "Singapore, Thow Kwang Pottery Jungle",
    summary: "A dragon kiln takes its shape from the ground.",
    kernel:
      "Follow the rise of the kiln along the slope and ask where a piece like yours would sit.",
    rootedness:
      "The pottery at Thow Kwang keeps the long climb of a traditional firing chamber visible in western Singapore.",
    shift: "A dragon kiln takes its shape from the ground.",
    humanReturn:
      "Follow the rise of the kiln along the slope and ask where a piece like yours would sit.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Public information from thowkwang.com.sg and potteryjungle.com. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Participate in a supervised session.",
    access:
      "Reserve a public pottery session and check collection dates. A kiln firing is a separate, occasional event. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://thowkwang.com.sg/",
      sources: [
        {
          title: "Thow Kwang Pottery Jungle · Singapore",
          url: "https://thowkwang.com.sg/",
          note: "Reserve a public pottery session and check collection dates. A kiln firing is a separate, occasional event.",
        },
        {
          title: "potteryjungle.com · Thow Kwang Pottery Jungle",
          url: "https://www.potteryjungle.com/",
          note: "Thow Kwang Pottery Jungle · Home | TK Pottery Jungle (potteryjungle.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Singapore",
    countrySlug: "singapore",
    regionSlug: "singapore",
  },
  {
    slug: "brussels-taste-a-brussels-gueuze-at-a-long-cafe-table",
    field: "taste",
    title: "Taste a Brussels gueuze at a long café table",
    place: "Brussels, À la Mort Subite",
    summary: "Sourness belongs at the café table in Brussels.",
    kernel:
      "Start with a small pour and notice how the sourness changes as the bubbles settle.",
    rootedness:
      "A glass of gueuze gives you time to notice both the changing beer and the changing company at the long tables.",
    shift: "Sourness belongs at the café table in Brussels.",
    humanReturn:
      "Start with a small pour and notice how the sourness changes as the bubbles settle.",
    responsibility:
      "Alcohol is optional and subject to local age restrictions. Arrange a safe journey home.",
    evidence:
      "Public information from alamortsubite.com and visit.brussels. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Order at the venue.",
    access:
      "Adults of legal drinking age. Check hours and the current list at the original Brussels café. No EA booking is required or offered.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://alamortsubite.com/en",
      sources: [
        {
          title: "À la Mort Subite · Brussels",
          url: "https://alamortsubite.com/en",
          note: "Adults of legal drinking age. Check hours and the current list at the original Brussels café.",
        },
        {
          title: "visit.brussels · À la Mort Subite",
          url: "https://www.visit.brussels/en/visitors/where-to-eat/beers-in-brussel-must-see-bars-and-restaurants",
          note: "À la Mort Subite · Beers in Brussels: must-see bars and restaurants | Visit Brussels (visit.brussels)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Belgium",
    countrySlug: "belgium",
    regionSlug: "brussels",
  },
  {
    slug: "madeira-see-how-a-steep-madeira-garden-draws-a-pattern",
    field: "nature",
    title: "See how a steep Madeira garden draws a pattern",
    place: "Funchal, Madeira, Madeira Botanical Garden",
    summary: "A slope lets a flower bed work like a drawing.",
    kernel:
      "Look across the planted shapes from above, then approach one edge to recognise the individual leaves.",
    rootedness:
      "In Funchal a garden rising above the city turns a mass of individual plants into repeating bands of colour.",
    shift: "A slope lets a flower bed work like a drawing.",
    humanReturn:
      "Look across the planted shapes from above, then approach one edge to recognise the individual leaves.",
    responsibility:
      "Stay on the open paths and leave plants and wildlife undisturbed.",
    evidence:
      "Public information from ifcn.madeira.gov.pt and visitmadeira.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent nature walk.",
    access:
      "Check the Funchal garden entrance and transport separately. Expect slopes and steps. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://ifcn.madeira.gov.pt/pt/quintas-e-jardins/jardin-botanico-da-madeira-eng-rui-vieira/informacao-ao-visitante.html",
      sources: [
        {
          title: "Madeira Botanical Garden · Funchal, Madeira",
          url: "https://ifcn.madeira.gov.pt/pt/quintas-e-jardins/jardin-botanico-da-madeira-eng-rui-vieira/informacao-ao-visitante.html",
          note: "Check the Funchal garden entrance and transport separately. Expect slopes and steps.",
        },
        {
          title: "visitmadeira.com · Madeira Botanical Garden",
          url: "https://www.visitmadeira.com/en/what-to-do/culture-passionates/gardens/madeira-botanical-garden/",
          note: "Madeira Botanical Garden · Madeira Botanical Garden - Visit Madeira | Madeira Islands Tourism Board official website (visitmadeira.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Portugal",
    countrySlug: "portugal",
    regionSlug: "madeira",
  },
  {
    slug: "nashville-trade-a-concert-seat-for-a-church-pew",
    field: "gather",
    title: "Trade a concert seat for a church pew in Nashville",
    place: "Nashville, Ryman Auditorium",
    summary: "The seats remember the building’s first audience.",
    kernel:
      "Look at the long shared benches before the first song. The room began as a tabernacle.",
    rootedness:
      "Nashville’s Ryman kept its wooden pews when a tabernacle became a stage for popular music.",
    shift: "The seats remember the building’s first audience.",
    humanReturn: "Look at the long shared benches before the first song.",
    responsibility:
      "Check entry and recording rules for the performance you choose.",
    evidence:
      "Both references are published by ryman.com. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Attend a performance.",
    access:
      "Select a ticketed Ryman show and check the seat map for obstructions. Tours are separate. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.ryman.com/plan-your-visit",
      sources: [
        {
          title: "Ryman Auditorium · Nashville",
          url: "https://www.ryman.com/plan-your-visit",
          note: "Select a ticketed Ryman show and check the seat map for obstructions. Tours are separate.",
        },
        {
          title: "ryman.com · Ryman Auditorium",
          url: "https://www.ryman.com/plan-your-visit/know-before-you-go/things-to-do",
          note: "Ryman Auditorium · Things To Do | Ryman Auditorium Ryman Auditorium website logo (ryman.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "nashville",
  },
  {
    slug: "melbourne-follow-a-melbourne-game-from-the-boundary-to-the-stands",
    field: "move",
    title: "Follow a Melbourne game from the boundary to the stands",
    place: "Melbourne, Melbourne Cricket Ground",
    summary: "An oval has to accommodate two very different games.",
    kernel:
      "Compare the distances a cricketer and a footballer need to cover on the same oval.",
    rootedness:
      "Melbourne’s ground changes with the seasons between cricket and Australian rules football.",
    shift: "An oval has to accommodate two very different games.",
    humanReturn:
      "Compare the distances a cricketer and a footballer need to cover on the same oval.",
    responsibility:
      "Stay with the visitor route. Team facilities may be in use and match admission is separate.",
    evidence:
      "Public information from mcg.org.au and whatson.melbourne.vic.gov.au. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Guided visit.",
    access:
      "Choose the MCG tour option, check fixture exclusions and confirm what the museum ticket includes. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.mcg.org.au/australian-sports-museum-mcg-tours/galleries",
      sources: [
        {
          title: "Melbourne Cricket Ground · Melbourne",
          url: "https://www.mcg.org.au/australian-sports-museum-mcg-tours/galleries",
          note: "Choose the MCG tour option, check fixture exclusions and confirm what the museum ticket includes.",
        },
        {
          title: "whatson.melbourne.vic.gov.au · Melbourne Cricket Ground",
          url: "https://whatson.melbourne.vic.gov.au/things-to-do/australian-sports-museum",
          note: "Melbourne Cricket Ground · Australian Sports Museum - What's On Melbourne (whatson.melbourne.vic.gov.au)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Australia",
    countrySlug: "australia",
    regionSlug: "melbourne",
  },
  {
    slug: "dessau-walk-from-a-designed-garden-into-dessaus-floodplain-woods",
    field: "restore",
    title: "Walk from a designed garden into Dessau’s floodplain woods",
    place: "Dessau, Georgium",
    summary: "The edge of the garden is difficult to place.",
    kernel:
      "Look for the transition from English landscape design to the Beckerbruch woodland. See how long you can follow the garden’s sightlines.",
    rootedness:
      "At Dessau the designed landscape gives way to woods shaped by the floodplain.",
    shift: "The edge of the garden is difficult to place.",
    humanReturn:
      "Look for the transition from English landscape design to the Beckerbruch woodland.",
    responsibility:
      "Share the space quietly and check access before taking photographs.",
    evidence:
      "Public information from gartenreich.de and welterbe-gartenreich.de. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Choose the outdoor park route. Check local paths and keep palace admission outside the plan. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.gartenreich.de/en/stately-homes-gardens/georgium",
      sources: [
        {
          title: "Georgium · Dessau",
          url: "https://www.gartenreich.de/en/stately-homes-gardens/georgium",
          note: "Choose the outdoor park route. Check local paths and keep palace admission outside the plan.",
        },
        {
          title: "welterbe-gartenreich.de · Georgium",
          url: "https://www.welterbe-gartenreich.de/en/unesco-world-heritage-site/georgium/",
          note: "Georgium · Georgium Palace and Park | Garden Kingdom Dessau-Wörlitz (welterbe-gartenreich.de)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "dessau",
  },
  {
    slug: "hong-kong-island-ride-hong-kongs-moving-street-in-the-right-direction",
    field: "learn",
    title: "Ride Hong Kong’s moving street in the right direction",
    place: "Hong Kong Island, Central–Mid-Levels escalator",
    summary: "The same machine takes people to work and brings them back.",
    kernel:
      "Count how often a shop entrance becomes level with your feet as the hillside rises.",
    rootedness:
      "Hong Kong’s hillside escalator system changes direction to match the commute.",
    shift: "The same machine takes people to work and brings them back.",
    humanReturn:
      "Count how often a shop entrance becomes level with your feet as the hillside rises.",
    responsibility:
      "Keep walkways clear while watching and follow closures on site.",
    evidence:
      "Public information from td.gov.hk and lonelyplanet.com. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Self-guided walk.",
    access:
      "Check the official downhill and uphill windows. Leave at a cross street and plan the return separately. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.td.gov.hk/en/transport_in_hong_kong/pedestrians/hillside_escalator/",
      sources: [
        {
          title: "Central–Mid-Levels escalator · Hong Kong Island",
          url: "https://www.td.gov.hk/en/transport_in_hong_kong/pedestrians/hillside_escalator/",
          note: "Check the official downhill and uphill windows. Leave at a cross street and plan the return separately.",
        },
        {
          title: "lonelyplanet.com · Central–Mid-Levels escalator",
          url: "https://www.lonelyplanet.com/points-of-interest/central-mid-levels-escalator/1240850",
          note: "Central–Mid-Levels escalator · Central–Mid-Levels Escalator | Hong Kong, China | Attractions - Lonely Planet (lonelyplanet.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Hong Kong",
    countrySlug: "hong-kong",
    regionSlug: "hong-kong-island",
  },
  {
    slug: "salford-find-the-crowd-heading-to-the-match",
    field: "witness",
    title: "Find the crowd heading to the match in Salford",
    place: "Salford, The Lowry",
    summary: "The crowd matters as much as the game.",
    kernel:
      "Compare the directions of figures in Lowry’s crowds with the way visitors approach the building. A particular painting may be out on loan.",
    rootedness:
      "Lowry’s paintings give the walk towards a football ground a place in the industrial landscape of Greater Manchester.",
    shift: "The crowd matters as much as the game.",
    humanReturn:
      "Compare the directions of figures in Lowry’s crowds with the way visitors approach the building.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Both references are published by thelowry.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Check the current Andrew Law Galleries display and opening times. The foyer is pictured. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.thelowry.com/plan-your-visit-to-lowry-18cr",
      sources: [
        {
          title: "The Lowry · Salford",
          url: "https://www.thelowry.com/plan-your-visit-to-lowry-18cr",
          note: "Check the current Andrew Law Galleries display and opening times. The foyer is pictured.",
        },
        {
          title: "thelowry.com · The Lowry",
          url: "https://www.thelowry.com/andrew-law-galleries-5cvn",
          note: "The Lowry · Andrew Law Galleries | Lowry (thelowry.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "salford",
  },
  {
    slug: "yokohama-press-a-sheet-of-ramen-dough",
    field: "make",
    title: "Press a sheet of ramen dough in Yokohama",
    place: "Yokohama, Shin-Yokohama Ramen Museum",
    summary: "A length of bamboo can stand in for a roller.",
    kernel:
      "Feel the sheet change as pressure replaces kneading. Look at its edge before it becomes noodles.",
    rootedness:
      "At Yokohama’s ramen museum a noodle class starts before there is anything to put in the broth.",
    shift: "A length of bamboo can stand in for a roller.",
    humanReturn: "Feel the sheet change as pressure replaces kneading.",
    responsibility:
      "Confirm ingredients, allergens and shared equipment with staff before taking part.",
    evidence:
      "Public information from raumen.co.jp and visitkanagawa.jp. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Participate in a supervised session.",
    access:
      "Reserve the paid noodle class separately from admission. Confirm language, age, allergens and session time. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.raumen.co.jp/makingnoodle_en.html",
      sources: [
        {
          title: "Shin-Yokohama Ramen Museum · Yokohama",
          url: "https://www.raumen.co.jp/makingnoodle_en.html",
          note: "Reserve the paid noodle class separately from admission. Confirm language, age, allergens and session time.",
        },
        {
          title: "visitkanagawa.jp · Shin-Yokohama Ramen Museum",
          url: "https://visitkanagawa.jp/destination/shin-yokohama-ramen-museum/260",
          note: "Shin-Yokohama Ramen Museum · Shin-Yokohama Ramen Museum - Destinations - Visit Kanagawa (visitkanagawa.jp)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "yokohama",
  },
  {
    slug: "salvador-compare-two-black-eyed-pea-preparations",
    field: "taste",
    title: "Compare two black-eyed pea preparations in Salvador",
    place: "Salvador, Acarajé",
    summary: "The same bean can produce two very different snacks.",
    kernel:
      "Try acarajé alongside abará when both are offered. The contrast is between frying and steaming.",
    rootedness:
      "Salvador’s baianas maintain a food tradition with deep connections to Afro-Brazilian religious life.",
    shift: "The same bean can produce two very different snacks.",
    humanReturn: "Try acarajé alongside abará when both are offered.",
    responsibility:
      "Ask about ingredients and allergens before ordering. Allow the counter staff space to work.",
    evidence:
      "Both references are published by salvadordabahia.com. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Watch from the public side and order separately.",
    access:
      "Use a public food stall in Rio Vermelho. Ask about shrimp and respect the vendor’s privacy. No EA booking is required or offered.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl:
        "https://www.salvadordabahia.com/roteiros/role-afro-forca-das-aguas-ancestralidade-ritos-simbolos-memoria-e-gastronomia/",
      sources: [
        {
          title: "Acarajé · Salvador",
          url: "https://www.salvadordabahia.com/roteiros/role-afro-forca-das-aguas-ancestralidade-ritos-simbolos-memoria-e-gastronomia/",
          note: "Use a public food stall in Rio Vermelho. Ask about shrimp and respect the vendor’s privacy.",
        },
        {
          title: "salvadordabahia.com · Acarajé",
          url: "https://www.salvadordabahia.com/capitalafro/experiencias/salvador-capital-afro-rio-vermelho/",
          note: "Acarajé · Salvador Capital Afro - Rio Vermelho - Salvador Capital Afro (salvadordabahia.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Brazil",
    countrySlug: "brazil",
    regionSlug: "salvador",
  },
  {
    slug: "vienna-walk-through-three-climates-under-one-viennese-roof",
    field: "nature",
    title: "Walk through three climates under one Viennese roof",
    place: "Vienna, Palmenhaus Schönbrunn",
    summary: "One iron frame holds three climates.",
    kernel:
      "Notice how the glass shell stays the same while the air and leaf shapes change.",
    rootedness:
      "Schönbrunn’s Palm House turns temperature into a sequence of rooms you can walk through.",
    shift: "One iron frame holds three climates.",
    humanReturn:
      "Notice how the glass shell stays the same while the air and leaf shapes change.",
    responsibility:
      "Stay on the open paths and leave plants and wildlife undisturbed.",
    evidence:
      "Public information from imperialtickets.com and wien.info. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent nature walk.",
    access:
      "Check the Palm House ticket separately from palace admission. Stay on public paths. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.imperialtickets.com/en/austrian-federal-gardens/schoenbrunn-palm-house/136?_locale=en",
      sources: [
        {
          title: "Palmenhaus Schönbrunn · Vienna",
          url: "https://www.imperialtickets.com/en/austrian-federal-gardens/schoenbrunn-palm-house/136?_locale=en",
          note: "Check the Palm House ticket separately from palace admission. Stay on public paths.",
        },
        {
          title: "wien.info · Palmenhaus Schönbrunn",
          url: "https://www.wien.info/en/art-culture/imperial-sights/palm-house-schoenbrunn-354866",
          note: "Palmenhaus Schönbrunn · Palm House in Schönbrunn: Welcome to the jungle! - vienna.info (wien.info)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Austria",
    countrySlug: "austria",
    regionSlug: "vienna",
  },
  {
    slug: "madrid-hear-a-madrid-stage-switch-between-speech-and-song",
    field: "gather",
    title: "Hear a Madrid stage switch between speech and song",
    place: "Madrid, Teatro de la Zarzuela",
    summary: "The spoken line can turn into a tune.",
    kernel:
      "Listen for the moment the orchestra picks up the rhythm of a spoken exchange.",
    rootedness:
      "In Madrid zarzuela gives everyday speech a place beside the singing on a lyric stage.",
    shift: "The spoken line can turn into a tune.",
    humanReturn:
      "Listen for the moment the orchestra picks up the rhythm of a spoken exchange.",
    responsibility:
      "Check entry and recording rules for the performance you choose.",
    evidence:
      "Public information from teatrodelazarzuela.inaem.gob.es and madridcitytourism.com. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Attend a performance.",
    access:
      "Choose a zarzuela on the current programme. Check the venue, language and surtitles before booking. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://teatrodelazarzuela.inaem.gob.es/es/informacion/horario-de-taquillas-y-atencion-telefonica",
      sources: [
        {
          title: "Teatro de la Zarzuela · Madrid",
          url: "https://teatrodelazarzuela.inaem.gob.es/es/informacion/horario-de-taquillas-y-atencion-telefonica",
          note: "Choose a zarzuela on the current programme. Check the venue, language and surtitles before booking.",
        },
        {
          title: "madridcitytourism.com · Teatro de la Zarzuela",
          url: "https://www.madridcitytourism.com/puntos-de-interes/teatro-de-la-zarzuela",
          note: "Teatro de la Zarzuela · Teatro de la Zarzuela | Madrid City Tourism (madridcitytourism.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Spain",
    countrySlug: "spain",
    regionSlug: "madrid",
  },
  {
    slug: "paris-follow-the-corridor-to-the-paris-clay-at-roland-garros",
    field: "move",
    title: "Follow the corridor to the Paris clay at Roland-Garros",
    place: "Paris, Stade Roland Garros",
    summary: "The court feels different when approached from below.",
    kernel:
      "Compare the narrow players’ approach with the width of the court it opens onto.",
    rootedness:
      "A stadium visit in western Paris follows the change of scale between the passageways and the clay.",
    shift: "The court feels different when approached from below.",
    humanReturn:
      "Compare the narrow players’ approach with the width of the court it opens onto.",
    responsibility:
      "Stay with the visitor route. Team facilities may be in use and match admission is separate.",
    evidence:
      "Public information from rolandgarros.com and ticket.parisjetaime.com. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Guided visit.",
    access:
      "Reserve an official tour outside tournament restrictions. Do not expect playing access. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.rolandgarros.com/en-us/page/stadium-tour-roland-garros-philippe-chatrier-court-infos-tickets-prices/",
      sources: [
        {
          title: "Stade Roland Garros · Paris",
          url: "https://www.rolandgarros.com/en-us/page/stadium-tour-roland-garros-philippe-chatrier-court-infos-tickets-prices/",
          note: "Reserve an official tour outside tournament restrictions. Do not expect playing access.",
        },
        {
          title: "ticket.parisjetaime.com · Stade Roland Garros",
          url: "https://ticket.parisjetaime.com/en/other-activities-and-experiences-c11/guided-tour-behind-the-scenes-at-roland-garros-stadium-131",
          note: "Stade Roland Garros · Guided tour behind the scenes at Roland-Garros Stadium - Paris je t'aime (ticket.parisjetaime.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "paris",
  },
  {
    slug: "naples-take-in-naples-one-headland-at-a-time",
    field: "restore",
    title: "Take in Naples one headland at a time",
    place: "Naples, Parco Virgiliano",
    summary: "The bay looks different from the far side of Posillipo.",
    kernel:
      "Change terraces before looking at a map. The islands start to separate as you move.",
    rootedness:
      "Naples’ western headland shifts attention from Vesuvius to the islands and volcanic coastline beyond it.",
    shift: "The bay looks different from the far side of Posillipo.",
    humanReturn: "Change terraces before looking at a map.",
    responsibility:
      "Share the space quietly and check access before taking photographs.",
    evidence:
      "Public information from napoliforme.comune.napoli.it and visitnaples.eu. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Check municipal hours and use the open terraces at Posillipo. Visibility varies. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://napoliforme.comune.napoli.it/en/pois/-/poi/Virgiliano-Park",
      sources: [
        {
          title: "Parco Virgiliano · Naples",
          url: "https://napoliforme.comune.napoli.it/en/pois/-/poi/Virgiliano-Park",
          note: "Check municipal hours and use the open terraces at Posillipo. Visibility varies.",
        },
        {
          title: "visitnaples.eu · Parco Virgiliano",
          url: "https://www.visitnaples.eu/en/neapolitanity/discover-naples/where-see-the-sunset-in-naples",
          note: "Parco Virgiliano · Five spots where enjoying the Sunset in Naples | visitnaples.eu (visitnaples.eu)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "naples",
  },
  {
    slug: "lisbon-follow-the-coal-route-through-lisbons-power-station",
    field: "learn",
    title: "Follow the coal route through Lisbon’s power station",
    place: "Lisbon, MAAT",
    summary: "A power station begins at the water’s edge.",
    kernel:
      "Start at the river and work out why a building full of boilers had to stand right here.",
    rootedness:
      "In Belém the journey of coal from the Tagus helps explain the order of the machinery inside.",
    shift: "A power station begins at the water’s edge.",
    humanReturn:
      "Start at the river and work out why a building full of boilers had to stand right here.",
    responsibility:
      "Stay within the visitor areas and leave working equipment to staff.",
    evidence:
      "Both references are published by maat.pt. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Guided visit.",
    access:
      "Check the MAAT Central tour calendar, booking and language. Follow only the public route. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.maat.pt/en/exhibition/power-station-tour",
      sources: [
        {
          title: "MAAT · Lisbon",
          url: "https://www.maat.pt/en/exhibition/power-station-tour",
          note: "Check the MAAT Central tour calendar, booking and language. Follow only the public route.",
        },
        {
          title: "maat.pt · MAAT",
          url: "https://maat.pt/en/event/electricity-factory",
          note: "MAAT · The Electricity Factory | MAAT (maat.pt)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Portugal",
    countrySlug: "portugal",
    regionSlug: "lisbon",
  },
  {
    slug: "tunis-look-for-a-whole-sea-in-the-bardos-roman-mosaics",
    field: "witness",
    title: "Look for a whole sea in the Bardo’s Roman mosaics",
    place: "Tunis, Bardo National Museum",
    summary: "The sea once came indoors on the floors of Roman houses.",
    kernel:
      "Start with a single fish and step back until the floor reads as one scene.",
    rootedness:
      "The Bardo collection in Tunis preserves marine scenes assembled from thousands of small stones.",
    shift: "The sea once came indoors on the floors of Roman houses.",
    humanReturn:
      "Start with a single fish and step back until the floor reads as one scene.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Public information from patrimoinedetunisie.com.tn and discovertunisia.com. Check availability directly for your date.",
    duration: "EA suggests about 90 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Confirm which galleries are open and use the museum’s current access details. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.patrimoinedetunisie.com.tn/en/museums/the-national-bardo-museum/overview/",
      sources: [
        {
          title: "Bardo National Museum · Tunis",
          url: "https://www.patrimoinedetunisie.com.tn/en/museums/the-national-bardo-museum/overview/",
          note: "Confirm which galleries are open and use the museum’s current access details.",
        },
        {
          title: "discovertunisia.com · Bardo National Museum",
          url: "https://www.discovertunisia.com/en/tunisie-culture/museums",
          note: "Bardo National Museum · Cultural tourism in Tunisia - Tunisian museums - Discover Tunisia (discovertunisia.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Tunisia",
    countrySlug: "tunisia",
    regionSlug: "tunis",
  },
  {
    slug: "minneapolis-look-inside-the-spine-of-a-handmade-book",
    field: "make",
    title: "Look inside the spine of a handmade book in Minneapolis",
    place: "Minneapolis, Minnesota Center for Book Arts",
    summary: "A book can be understood from its edge.",
    kernel:
      "Choose one binding on view and look for the way a thread carries several folded sheets.",
    rootedness:
      "Minneapolis has a centre devoted to the arts behind the pages, from paper to the final binding.",
    shift: "A book can be understood from its edge.",
    humanReturn:
      "Choose one binding on view and look for the way a thread carries several folded sheets.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Both references are published by mnbookarts.org. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Explore the craft displays.",
    access:
      "Use the public gallery at Open Book. Book a listed class separately for studio work. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://mnbookarts.org/visit",
      sources: [
        {
          title: "Minnesota Center for Book Arts · Minneapolis",
          url: "https://mnbookarts.org/visit",
          note: "Use the public gallery at Open Book. Book a listed class separately for studio work.",
        },
        {
          title: "mnbookarts.org · Minnesota Center for Book Arts",
          url: "https://mnbookarts.org/main-gallery",
          note: "Minnesota Center for Book Arts · Main Gallery , Minnesota Center for Book Arts (mnbookarts.org)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "minneapolis",
  },
  {
    slug: "singapore-taste-the-rice-before-the-chicken-at-maxwell",
    field: "taste",
    title: "Taste the rice before the chicken at Maxwell",
    place: "Singapore, Tian Tian Hainanese Chicken Rice",
    summary:
      "The plainest-looking part of chicken rice carries much of the flavour.",
    kernel:
      "Try the rice on its own first. Then add chicken, chilli and a little dressing one at a time.",
    rootedness:
      "A Maxwell lunch gives you the chance to take a Singapore hawker dish apart one spoonful at a time.",
    shift:
      "The plainest-looking part of chicken rice carries much of the flavour.",
    humanReturn: "Try the rice on its own first.",
    responsibility:
      "Ask about ingredients and allergens before ordering. Allow the counter staff space to work.",
    evidence:
      "Public information from tiantianchickenrice.com.sg and guide.michelin.com. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Order at the venue.",
    access:
      "Check the Maxwell stall’s opening days and allow for a queue or early sell-out. No EA booking is required or offered.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://www.tiantianchickenrice.com.sg/pages/outlets",
      sources: [
        {
          title: "Tian Tian Hainanese Chicken Rice · Singapore",
          url: "https://www.tiantianchickenrice.com.sg/pages/outlets",
          note: "Check the Maxwell stall’s opening days and allow for a queue or early sell-out.",
        },
        {
          title: "guide.michelin.com · Tian Tian Hainanese Chicken Rice",
          url: "https://guide.michelin.com/sg/en/singapore-region/singapore/restaurant/tian-tian-hainanese-chicken-rice",
          note: "Tian Tian Hainanese Chicken Rice · Tian Tian Hainanese Chicken Rice – Singapore - a MICHELIN Guide Restaurant (guide.michelin.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Singapore",
    countrySlug: "singapore",
    regionSlug: "singapore",
  },
  {
    slug: "belfast-walk-from-a-glass-palm-house-to-a-sunken-forest",
    field: "nature",
    title: "Walk from a glass palm house to a sunken forest in Belfast",
    place: "Belfast, Botanic Gardens (Belfast)",
    summary: "Two glasshouses take opposite approaches to height.",
    kernel:
      "Notice how one glasshouse climbs into the sky while the other takes you down towards the ferns.",
    rootedness:
      "Belfast’s Palm House rises above the lawn while the Tropical Ravine makes room for plants below it.",
    shift: "Two glasshouses take opposite approaches to height.",
    humanReturn:
      "Notice how one glasshouse climbs into the sky while the other takes you down towards the ferns.",
    responsibility:
      "Stay on the open paths and leave plants and wildlife undisturbed.",
    evidence:
      "Public information from belfastcity.gov.uk and visitbelfast.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent nature walk.",
    access:
      "Check each building’s own hours. The gardens can stay open longer. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.belfastcity.gov.uk/things-to-do/tropical-ravine/visiting-the-tropical-ravine",
      sources: [
        {
          title: "Botanic Gardens (Belfast) · Belfast",
          url: "https://www.belfastcity.gov.uk/things-to-do/tropical-ravine/visiting-the-tropical-ravine",
          note: "Check each building’s own hours. The gardens can stay open longer.",
        },
        {
          title: "visitbelfast.com · Botanic Gardens (Belfast)",
          url: "https://visitbelfast.com/listing/the-tropical-ravine-at-botanic-gardens/97599101/",
          note: "Botanic Gardens (Belfast) · The Tropical Ravine at Botanic Gardens (visitbelfast.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "belfast",
  },
  {
    slug: "utrecht-hear-a-utrecht-clock-play-a-tune-without-a-musician",
    field: "gather",
    title: "Hear a Utrecht clock play a tune without a musician",
    place: "Utrecht, Museum Speelklok",
    summary: "An instrument can store a performance.",
    kernel:
      "Listen for the short mechanical sound before the first note and try to catch it again.",
    rootedness:
      "In a former Utrecht church a guide sets mechanical music in motion for a room full of listeners.",
    shift: "An instrument can store a performance.",
    humanReturn:
      "Listen for the short mechanical sound before the first note and try to catch it again.",
    responsibility:
      "Check entry and recording rules for the performance you choose.",
    evidence:
      "Public information from museumspeelklok.nl and visitutrechtregion.com. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Guided visit.",
    access:
      "Join a scheduled musical tour. Ask which instruments will run and which language is offered. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.museumspeelklok.nl/en/practical-information/",
      sources: [
        {
          title: "Museum Speelklok · Utrecht",
          url: "https://www.museumspeelklok.nl/en/practical-information/",
          note: "Join a scheduled musical tour. Ask which instruments will run and which language is offered.",
        },
        {
          title: "visitutrechtregion.com · Museum Speelklok",
          url: "https://www.visitutrechtregion.com/en/locations/2140531253/museum-music-clock-1",
          note: "Museum Speelklok · Museum Speelklok | Discover Utrecht | Visit Utrecht Region (visitutrechtregion.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "utrecht",
  },
  {
    slug: "nishinomiya-find-the-high-school-teams-at-koshien-stadium",
    field: "move",
    title: "Find the high school teams at Koshien Stadium",
    place: "Nishinomiya, Koshien Stadium",
    summary: "School baseball shares a ground with the professionals.",
    kernel:
      "Look for the school names alongside professional records to understand a second season of baseball.",
    rootedness:
      "At Koshien a school’s name on a scoreboard can carry the hopes of a whole prefecture.",
    shift: "School baseball shares a ground with the professionals.",
    humanReturn:
      "Look for the school names alongside professional records to understand a second season of baseball.",
    responsibility:
      "Stay with the visitor route. Team facilities may be in use and match admission is separate.",
    evidence:
      "Public information from koshien-rekishikan.hanshin.co.jp and hyogo-tourism.jp. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Guided visit.",
    access:
      "Plan for Nishinomiya between Osaka and Kobe. Check museum hours, language and separate stadium tours. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://koshien-rekishikan.hanshin.co.jp/global/en/?globalLink=%2F",
      sources: [
        {
          title: "Koshien Stadium · Nishinomiya",
          url: "https://koshien-rekishikan.hanshin.co.jp/global/en/?globalLink=%2F",
          note: "Plan for Nishinomiya between Osaka and Kobe. Check museum hours, language and separate stadium tours.",
        },
        {
          title: "hyogo-tourism.jp · Koshien Stadium",
          url: "https://www.hyogo-tourism.jp/world/feature/detail_835.html",
          note: "Koshien Stadium · Join the Excitement in JapanDiscover Japan’s Sports and Fan Culture in Hyogo｜Features｜Visit HYOGO - The Official Tourism Website of Hyogo (hyogo-tourism.jp)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "nishinomiya",
  },
  {
    slug: "berlin-swim-in-neukollns-vaulted-municipal-baths",
    field: "restore",
    title: "Swim in Neukölln’s vaulted municipal baths",
    place: "Berlin, Stadtbad Neukölln",
    summary: "A neighbourhood swim takes place under a vaulted roof.",
    kernel:
      "Look down the line of columns from the pool end before taking a length.",
    rootedness:
      "Berlin’s municipal baths at Neukölln give the everyday business of swimming a remarkably formal setting.",
    shift: "A neighbourhood swim takes place under a vaulted roof.",
    humanReturn:
      "Look down the line of columns from the pool end before taking a length.",
    responsibility:
      "Use the lane that suits your pace and observe pool rules. Keep cameras away from swimmers.",
    evidence:
      "Public information from berlinerbaeder.de and visitberlin.de. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Public swim.",
    access:
      "Check which pool is operating and confirm public swim hours. The smaller hall was listed as closed at review. The photograph documents the baths. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.berlinerbaeder.de/baeder/detail/stadtbad-neukoelln",
      sources: [
        {
          title: "Stadtbad Neukölln · Berlin",
          url: "https://www.berlinerbaeder.de/baeder/detail/stadtbad-neukoelln",
          note: "Check which pool is operating and confirm public swim hours. The smaller hall was listed as closed at review. The photograph documents the baths.",
        },
        {
          title: "visitberlin.de · Stadtbad Neukölln",
          url: "https://www.visitberlin.de/de/stadtbad-neukoelln",
          note: "Stadtbad Neukölln · Stadtbad Neukölln | visitBerlin.de visitBerlin.de Berlin Welcome Card Veranstaltungskalender Newsletter Zum Abschnitt springen Zum Abschnitt springen Zum Abschnitt springen Wir ken (visitberlin.de)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "berlin",
  },
  {
    slug: "seoul-cross-seoul-stations-rail-lines-on-a-former-road",
    field: "learn",
    title: "Cross Seoul Station’s rail lines on a former road",
    place: "Seoullo 7017",
    summary: "An elevated road now carries pedestrians across the tracks.",
    kernel:
      "Look for the old bends built for cars and see how a route at walking speed uses them now.",
    rootedness:
      "Seoullo makes the distance between two sides of the station easy to judge from above.",
    shift: "An elevated road now carries pedestrians across the tracks.",
    humanReturn:
      "Look for the old bends built for cars and see how a route at walking speed uses them now.",
    responsibility:
      "Stay within the visitor areas and leave working equipment to staff.",
    evidence:
      "Public information from english.visitseoul.net and english.visitkorea.or.kr. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Self-guided walk.",
    access:
      "Check walkway access, lifts and temporary diversions before choosing an entrance. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://english.visitseoul.net/attractions/Seoullo-7017/ENP023496",
      sources: [
        {
          title: "Seoullo 7017 · Seoul",
          url: "https://english.visitseoul.net/attractions/Seoullo-7017/ENP023496",
          note: "Check walkway access, lifts and temporary diversions before choosing an entrance.",
        },
        {
          title: "english.visitkorea.or.kr · Seoullo 7017",
          url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=351&vcontsId=66333",
          note: "Seoullo 7017 · Seoullo 7017 (서울로 7017)-  VISITKOREA (english.visitkorea.or.kr)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "South Korea",
    countrySlug: "south-korea",
    regionSlug: "seoul",
  },
  {
    slug: "buenos-aires-browse-a-buenos-aires-bookshop-from-the-theatre-boxes",
    field: "witness",
    title: "Browse a Buenos Aires bookshop from the theatre boxes",
    place: "Buenos Aires, El Ateneo Grand Splendid",
    summary: "The audience now faces the books.",
    kernel:
      "Look back towards the stage from the upper shelves and find the curve of the former auditorium.",
    rootedness:
      "An old theatre in Buenos Aires keeps the sweep of the balconies around a floor of bookshelves.",
    shift: "The audience now faces the books.",
    humanReturn:
      "Look back towards the stage from the upper shelves and find the curve of the former auditorium.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Public information from turismo.buenosaires.gob.ar and elpais.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Check store hours and which floors are open. Respect readers and working staff. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://turismo.buenosaires.gob.ar/en/otros-establecimientos/el-ateneo-grand-splendid-bookstore",
      sources: [
        {
          title: "El Ateneo Grand Splendid · Buenos Aires",
          url: "https://turismo.buenosaires.gob.ar/en/otros-establecimientos/el-ateneo-grand-splendid-bookstore",
          note: "Check store hours and which floors are open. Respect readers and working staff.",
        },
        {
          title: "elpais.com · El Ateneo Grand Splendid",
          url: "https://elpais.com/eps/2026-01-17/buenos-aires-ciudad-paraiso-del-libro.html",
          note: "El Ateneo Grand Splendid · Buenos Aires, ciudad paraíso del libro  | EL PAÍS Semanal | EL PAÍS (elpais.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Argentina",
    countrySlug: "argentina",
    regionSlug: "buenos-aires",
  },
  {
    slug: "sevres-follow-porcelain-through-two-working-ateliers-at-sevres",
    field: "make",
    title: "Follow porcelain through two working ateliers at Sèvres",
    place: "Sèvres, Manufacture nationale de Sèvres",
    summary: "A piece of porcelain moves through several professions.",
    kernel:
      "Compare the effort needed to keep a shape identical with the variations that show a maker’s hand.",
    rootedness:
      "At Sèvres a visit to working studios reveals how a single object depends on many specialist hands.",
    shift: "A piece of porcelain moves through several professions.",
    humanReturn:
      "Compare the effort needed to keep a shape identical with the variations that show a maker’s hand.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Both references are published by billetterie.sevresciteceramique.fr. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Guided visit.",
    access:
      "Book the official production visit. Check language, minimum age and security terms. Staff assign the workshops. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://billetterie.sevresciteceramique.fr/detail-activite/les-secrets-de-la-manufacture",
      sources: [
        {
          title: "Manufacture nationale de Sèvres · Sèvres",
          url: "https://billetterie.sevresciteceramique.fr/detail-activite/les-secrets-de-la-manufacture",
          note: "Book the official production visit. Check language, minimum age and security terms. Staff assign the workshops.",
        },
        {
          title:
            "billetterie.sevresciteceramique.fr · Manufacture nationale de Sèvres",
          url: "https://billetterie.sevresciteceramique.fr/",
          note: "Manufacture nationale de Sèvres · Billetterie en ligne - BILLETTERIE (billetterie.sevresciteceramique.fr)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "sevres",
  },
  {
    slug: "copenhagen-trace-the-curve-of-copenhagens-palm-house",
    field: "nature",
    title: "Trace the curve of Copenhagen’s Palm House",
    place: "Copenhagen, University of Copenhagen Botanical Garden",
    summary: "A glass dome has its own indoor horizon.",
    kernel:
      "Look up from the base of a palm before following the spiral of the building around it.",
    rootedness:
      "Copenhagen’s Palm House turns the height of tropical plants into the first thing you notice about the room.",
    shift: "A glass dome has its own indoor horizon.",
    humanReturn:
      "Look up from the base of a palm before following the spiral of the building around it.",
    responsibility:
      "Stay on the open paths and leave plants and wildlife undisturbed.",
    evidence:
      "Public information from snm.dk and visitcopenhagen.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent nature walk.",
    access:
      "Check timed admission and seasonal Butterfly House dates. The garden and glasshouse have separate terms. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://snm.dk/en/udstilling/palm-house",
      sources: [
        {
          title: "University of Copenhagen Botanical Garden · Copenhagen",
          url: "https://snm.dk/en/udstilling/palm-house",
          note: "Check timed admission and seasonal Butterfly House dates. The garden and glasshouse have separate terms.",
        },
        {
          title:
            "visitcopenhagen.com · University of Copenhagen Botanical Garden",
          url: "https://www.visitcopenhagen.com/copenhagen/planning/the-botanical-garden-gdk422317",
          note: "University of Copenhagen Botanical Garden · Botanical Garden | Gardens in Copenhagen (visitcopenhagen.com)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Denmark",
    countrySlug: "denmark",
    regionSlug: "copenhagen",
  },
  {
    slug: "new-york-city-assemble-a-lower-east-side-breakfast-one-layer-at-a-time",
    field: "taste",
    title: "Assemble a Lower East Side breakfast one layer at a time",
    place: "New York City, Russ & Daughters Cafe",
    summary:
      "An appetizing shop’s ingredients become a meal at a nearby table.",
    kernel:
      "Try a piece of smoked fish alone before building a bite with bread and something sharp.",
    rootedness:
      "The Lower East Side café carries a New York tradition of buying fish and dairy together into a sit-down breakfast.",
    shift: "An appetizing shop’s ingredients become a meal at a nearby table.",
    humanReturn:
      "Try a piece of smoked fish alone before building a bite with bread and something sharp.",
    responsibility:
      "Ask about ingredients and allergens before ordering. Allow the counter staff space to work.",
    evidence:
      "Public information from shop.russanddaughters.com and bonappetit.com. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Order at the venue.",
    access:
      "Choose the Orchard Street café for table service. Check the current menu and wait policy. No EA booking is required or offered.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://shop.russanddaughters.com/",
      sources: [
        {
          title: "Russ & Daughters Cafe · New York City",
          url: "https://shop.russanddaughters.com/",
          note: "Choose the Orchard Street café for table service. Check the current menu and wait policy.",
        },
        {
          title: "bonappetit.com · Russ & Daughters Cafe",
          url: "https://www.bonappetit.com/city-guides/new-york/venue/russ-daughters",
          note: "Russ & Daughters Cafe · Russ & Daughters | Bon Appétit Menu Menu bon appétit Search Search Account Chevron Search Menu Search Close Facebook X Pinterest Instagram YouTube (bonappetit.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "new-york-city",
  },
  {
    slug: "rio-de-janeiro-walk-the-players-route-into-rios-maracana",
    field: "move",
    title: "Walk the players’ route into Rio’s Maracanã",
    place: "Rio de Janeiro, Maracanã Stadium",
    summary: "The stadium announces itself all at once.",
    kernel:
      "Look for the moment the whole bowl first becomes visible from the tunnel.",
    rootedness:
      "Rio’s football ground is easiest to grasp from the level where players first see the stands.",
    shift: "The stadium announces itself all at once.",
    humanReturn:
      "Look for the moment the whole bowl first becomes visible from the tunnel.",
    responsibility:
      "Stay with the visitor route. Team facilities may be in use and match admission is separate.",
    evidence:
      "Public information from vivamaracana.com.br and riotur.rio. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Guided visit.",
    access:
      "Choose an official visit and check event-day exclusions. Access to the pitch edge varies. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.vivamaracana.com.br/pt/tour-oficial",
      sources: [
        {
          title: "Maracanã Stadium · Rio de Janeiro",
          url: "https://www.vivamaracana.com.br/pt/tour-oficial",
          note: "Choose an official visit and check event-day exclusions. Access to the pitch edge varies.",
        },
        {
          title: "riotur.rio · Maracanã Stadium",
          url: "https://www.riotur.rio/en/things-to-do/maracanastadium",
          note: "Maracanã Stadium · Maracanã Stadium (riotur.rio)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Brazil",
    countrySlug: "brazil",
    regionSlug: "rio-de-janeiro",
  },
  {
    slug: "glasgow-follow-glasgows-neon-sign-onto-the-barrowland-dance-floor",
    field: "gather",
    title: "Follow Glasgow’s neon sign onto the Barrowland dance floor",
    place: "Glasgow, Barrowland Ballroom",
    summary: "The sign above the door is a Glasgow landmark.",
    kernel: "Listen for the first line the room sings back to the stage.",
    rootedness:
      "Inside the former ballroom the crowd can be as much a part of the sound as the act on stage.",
    shift: "The sign above the door is a Glasgow landmark.",
    humanReturn: "Listen for the first line the room sings back to the stage.",
    responsibility:
      "Check entry and recording rules for the performance you choose.",
    evidence:
      "Public information from livenation.co.uk and ballroom.barrowland.co.uk. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Attend a performance.",
    access:
      "Choose a public gig and check standing arrangements, access and age restrictions. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.livenation.co.uk/barrowland-ballroom-tickets-vdp1633956",
      sources: [
        {
          title: "Barrowland Ballroom · Glasgow",
          url: "https://www.livenation.co.uk/barrowland-ballroom-tickets-vdp1633956",
          note: "Choose a public gig and check standing arrangements, access and age restrictions.",
        },
        {
          title: "ballroom.barrowland.co.uk · Barrowland Ballroom",
          url: "https://ballroom.barrowland.co.uk/blogs/barrowland-contact/barrowland-office",
          note: "Barrowland Ballroom · BARROWLAND OFFICE  – Barrowland Ballroom® (ballroom.barrowland.co.uk)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "glasgow",
  },
  {
    slug: "brentwood-bay-slow-down-beside-the-pools-in-a-former-quarry-garden",
    field: "restore",
    title: "Slow down beside the pools in a former quarry garden",
    place: "Brentwood Bay, Butchart Gardens",
    summary: "A former limestone quarry became a series of garden rooms.",
    kernel:
      "Step from the formal Italian Garden into the deeper landscape and look for the old quarry walls.",
    rootedness:
      "On Vancouver Island the change in ground level tells the story of the industry that came first.",
    shift: "A former limestone quarry became a series of garden rooms.",
    humanReturn:
      "Step from the formal Italian Garden into the deeper landscape and look for the old quarry walls.",
    responsibility:
      "Share the space quietly and check access before taking photographs.",
    evidence:
      "Public information from butchartgardens.com and parks.canada.ca. Check availability directly for your date.",
    duration: "EA suggests about 90 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Check seasonal routes, timed entry and transport to Brentwood Bay. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://butchartgardens.com/garden/sunken-garden/",
      sources: [
        {
          title: "Butchart Gardens · Brentwood Bay",
          url: "https://butchartgardens.com/garden/sunken-garden/",
          note: "Check seasonal routes, timed entry and transport to Brentwood Bay.",
        },
        {
          title: "parks.canada.ca · Butchart Gardens",
          url: "https://parks.canada.ca/culture/designation/lieu-site/jardins-butchart-gardens",
          note: "Butchart Gardens · Butchart Gardens National Historic Site (parks.canada.ca)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Canada",
    countrySlug: "canada",
    regionSlug: "brentwood-bay",
  },
  {
    slug: "dublin-take-the-backstage-route-through-dublins-abbey-theatre",
    field: "witness",
    title: "Take the backstage route through Dublin’s Abbey Theatre",
    place: "Dublin, Abbey Theatre",
    summary: "A Dublin stage has a second life between performances.",
    kernel:
      "Look for the turn where a street outside a theatre becomes a working stage entrance.",
    rootedness:
      "The national theatre’s working routes reveal how many decisions have to be made before the audience arrives.",
    shift: "A Dublin stage has a second life between performances.",
    humanReturn:
      "Look for the turn where a street outside a theatre becomes a working stage entrance.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Public information from abbeytheatre.ie and visitdublin.com. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Guided visit.",
    access:
      "Book a current public theatre tour. Production-specific visits have separate dates and routes. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.abbeytheatre.ie/whats-on/backstage-tours/",
      sources: [
        {
          title: "Abbey Theatre · Dublin",
          url: "https://www.abbeytheatre.ie/whats-on/backstage-tours/",
          note: "Book a current public theatre tour. Production-specific visits have separate dates and routes.",
        },
        {
          title: "visitdublin.com · Abbey Theatre",
          url: "https://www.visitdublin.com//abbey-theatre-tours",
          note: "Abbey Theatre · Abbey Theatre Tours (visitdublin.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Ireland",
    countrySlug: "ireland",
    regionSlug: "dublin",
  },
  {
    slug: "sinsheim-compare-two-rival-supersonic-cabins",
    field: "learn",
    title: "Compare two rival supersonic cabins in Sinsheim",
    place: "Sinsheim, Technik Museum Sinsheim",
    summary: "Two competing ideas of the future sit side by side.",
    kernel:
      "Look first at the nose of each airliner, then at the width of the aisle inside.",
    rootedness:
      "Sinsheim brings a Concorde and a Tu-144 within walking distance of each other.",
    shift: "Two competing ideas of the future sit side by side.",
    humanReturn:
      "Look first at the nose of each airliner, then at the width of the aisle inside.",
    responsibility:
      "Stay within the visitor areas and leave working equipment to staff.",
    evidence:
      "Both references are published by sinsheim.technik-museum.de. Check availability directly for your date.",
    duration: "EA suggests about 90 minutes, excluding queues.",
    participation: "Visit the public displays.",
    access:
      "Check aircraft access with the museum. Raised entrances and steep interiors need mobility. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.sinsheim.technik-museum.de/en/discover/exhibits/concorde-f-bvfb/",
      sources: [
        {
          title: "Technik Museum Sinsheim · Sinsheim",
          url: "https://www.sinsheim.technik-museum.de/en/discover/exhibits/concorde-f-bvfb/",
          note: "Check aircraft access with the museum. Raised entrances and steep interiors need mobility.",
        },
        {
          title: "sinsheim.technik-museum.de · Technik Museum Sinsheim",
          url: "https://www.sinsheim.technik-museum.de/en/discover/exhibitions/aircraft-sinsheim/?cmnstr-settings=1",
          note: "Technik Museum Sinsheim · Aircraft Museum Sinsheim – Technology that inspires (sinsheim.technik-museum.de)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "sinsheim",
  },
  {
    slug: "oslo-find-the-plants-of-a-viking-household",
    field: "nature",
    title: "Find the plants of a Viking household in Oslo",
    place: "Oslo, University Botanical Garden (Oslo)",
    summary: "A plant label can read like an inventory of a household.",
    kernel:
      "Choose a familiar plant and look for a use that has disappeared from the modern kitchen.",
    rootedness:
      "Oslo’s Viking garden connects everyday materials with the plants people knew how to use.",
    shift: "A plant label can read like an inventory of a household.",
    humanReturn:
      "Choose a familiar plant and look for a use that has disappeared from the modern kitchen.",
    responsibility:
      "Stay on the open paths and leave plants and wildlife undisturbed.",
    evidence:
      "Both references are published by nhm.uio.no. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent nature walk.",
    access:
      "Check the outdoor garden calendar. The growing season changes what is visible. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.nhm.uio.no/english/botanical-garden/thematic-gardens/viking-garden/index.html",
      sources: [
        {
          title: "University Botanical Garden (Oslo) · Oslo",
          url: "https://www.nhm.uio.no/english/botanical-garden/thematic-gardens/viking-garden/index.html",
          note: "Check the outdoor garden calendar. The growing season changes what is visible.",
        },
        {
          title: "nhm.uio.no · University Botanical Garden (Oslo)",
          url: "https://www.nhm.uio.no/english/visit/opening-hours-year.html",
          note: "University Botanical Garden (Oslo) · Opening hours throughout the year - Natural History Museum (nhm.uio.no)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Norway",
    countrySlug: "norway",
    regionSlug: "oslo",
  },
  {
    slug: "vienna-watch-vienna-rise-and-fall-through-a-ferris-wheel-window",
    field: "move",
    title: "Watch Vienna rise and fall through a Ferris wheel window",
    place: "Vienna, Wiener Riesenrad",
    summary: "Take the long way up for a view of Vienna.",
    kernel:
      "Keep the straight line of the railway in view as the cabin rises above the trees.",
    rootedness:
      "The cabins of the Prater wheel rise slowly enough to follow the rail lines across the city.",
    shift: "Take the long way up for a view of Vienna.",
    humanReturn:
      "Keep the straight line of the railway in view as the cabin rises above the trees.",
    responsibility:
      "Follow the operator’s access rules and check service changes before setting out.",
    evidence:
      "Public information from wienerriesenrad.com and praterwien.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Passenger journey.",
    access:
      "Check annual maintenance and choose a standard Prater wheel ticket. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://wienerriesenrad.com/oeffnungszeiten/",
      sources: [
        {
          title: "Wiener Riesenrad · Vienna",
          url: "https://wienerriesenrad.com/oeffnungszeiten/",
          note: "Check annual maintenance and choose a standard Prater wheel ticket.",
        },
        {
          title: "praterwien.com · Wiener Riesenrad",
          url: "https://www.praterwien.com/en/attractions/details/vienna-giant-ferris-wheel",
          note: "Wiener Riesenrad · Vienna Giant Ferris Wheel | Prater Wien (praterwien.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Austria",
    countrySlug: "austria",
    regionSlug: "vienna",
  },
  {
    slug: "carson-see-a-printing-press-at-work-in-carson",
    field: "make",
    title: "See a printing press at work in Carson",
    place: "Carson, California, International Printing Museum",
    summary: "Printing comes with a choreography of its own.",
    kernel:
      "Watch the operator line up the paper before the first impression and find the same margin on the next.",
    rootedness:
      "A collection of working machinery in Carson keeps the printer’s movements in the story of the page.",
    shift: "Printing comes with a choreography of its own.",
    humanReturn:
      "Watch the operator line up the paper before the first impression and find the same margin on the next.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Public information from printmuseum.org and discovercarson.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Observe the work from the visitor area.",
    access:
      "Confirm the public opening day and demonstration schedule. Staff decide what visitors can operate. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.printmuseum.org/visit/",
      sources: [
        {
          title: "International Printing Museum · Carson, California",
          url: "https://www.printmuseum.org/visit/",
          note: "Confirm the public opening day and demonstration schedule. Staff decide what visitors can operate.",
        },
        {
          title: "discovercarson.com · International Printing Museum",
          url: "https://www.discovercarson.com/printing-museum",
          note: "International Printing Museum · Explore Carson's Hidden Gems: Visit the International Printing Museum Today (discovercarson.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "carson",
  },
  {
    slug: "yokohama-meet-lucy-the-pipe-organ-on-yokohamas-waterfront",
    field: "gather",
    title: "Meet Lucy, the pipe organ on Yokohama’s waterfront",
    place: "Yokohama, Yokohama Minato Mirai Hall",
    summary: "The largest musician in the hall has a nickname.",
    kernel:
      "Watch the performer’s feet when a low note enters under the melody.",
    rootedness:
      "Yokohama’s waterfront concert hall gives its pipe organ a public programme of its own.",
    shift: "The largest musician in the hall has a nickname.",
    humanReturn:
      "Watch the performer’s feet when a low note enters under the melody.",
    responsibility:
      "Check entry and recording rules for the performance you choose.",
    evidence:
      "Both references are published by yokohama-minatomiraihall.jp. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Attend a performance.",
    access:
      "Choose a dated organ recital at Minato Mirai Hall. Check the Organ 1 Dollar programme for January 2027 or select the next confirmed date. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://yokohama-minatomiraihall.jp/en/concert/archive/recommend/2027/01/4406.html",
      sources: [
        {
          title: "Yokohama Minato Mirai Hall · Yokohama",
          url: "https://yokohama-minatomiraihall.jp/en/concert/archive/recommend/2027/01/4406.html",
          note: "Choose a dated organ recital at Minato Mirai Hall. Check the Organ 1 Dollar programme for January 2027 or select the next confirmed date.",
        },
        {
          title: "yokohama-minatomiraihall.jp · Yokohama Minato Mirai Hall",
          url: "https://yokohama-minatomiraihall.jp/en/information/untitled/index.html",
          note: 'Yokohama Minato Mirai Hall · Pipe Organ ｜ pipeorgan"Lucy" ｜ Facility ｜ YOKOHAMA MINATO MIRAI HALL (yokohama-minatomiraihall.jp)',
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "yokohama",
  },
  {
    slug: "bordeaux-wait-for-bordeauxs-square-to-disappear-into-mist",
    field: "restore",
    title: "Wait for Bordeaux’s square to disappear into mist",
    place: "Bordeaux, Miroir d'eau",
    summary: "A square can disappear without anyone leaving it.",
    kernel:
      "Frame the buildings opposite and keep the same viewpoint as the water changes state.",
    rootedness:
      "On Bordeaux’s waterfront a shallow film of water turns the paving into a second Place de la Bourse.",
    shift: "A square can disappear without anyone leaving it.",
    humanReturn:
      "Frame the buildings opposite and keep the same viewpoint as the water changes state.",
    responsibility:
      "Keep walkways clear while watching and follow closures on site.",
    evidence:
      "Public information from bordeaux-tourisme.com and gironde-tourisme.com. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Self-guided walk.",
    access:
      "Check the seasonal operating dates and maintenance notices. Stay on dry paving for the reflection. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.bordeaux-tourisme.com/sites-monuments/miroir-eau-place-bourse",
      sources: [
        {
          title: "Miroir d'eau · Bordeaux",
          url: "https://www.bordeaux-tourisme.com/sites-monuments/miroir-eau-place-bourse",
          note: "Check the seasonal operating dates and maintenance notices. Stay on dry paving for the reflection.",
        },
        {
          title: "gironde-tourisme.com · Miroir d'eau",
          url: "https://www.gironde-tourisme.com/produits/les-dessous-du-miroir-deau/",
          note: "Miroir d'eau · Les dessous du Miroir d'Eau à - Produits - Gironde Tourisme (gironde-tourisme.com)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "bordeaux",
  },
  {
    slug: "palermo-listen-for-an-echo-inside-palermos-opera-house",
    field: "witness",
    title: "Listen for an echo inside Palermo’s opera house",
    place: "Palermo, Teatro Massimo",
    summary: "A curved wall can send a voice back to its owner.",
    kernel:
      "Look for the curve of the boxes, then ask the guide where a voice can return to its speaker.",
    rootedness:
      "Palermo’s opera house has acoustic surprises beyond the main auditorium.",
    shift: "A curved wall can send a voice back to its owner.",
    humanReturn:
      "Look for the curve of the boxes, then ask the guide where a voice can return to its speaker.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Public information from teatromassimo.it and comune.palermo.it. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Guided visit.",
    access:
      "Book a guided theatre visit and verify which rooms are included around rehearsals. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.teatromassimo.it/en/guided-tours/",
      sources: [
        {
          title: "Teatro Massimo · Palermo",
          url: "https://www.teatromassimo.it/en/guided-tours/",
          note: "Book a guided theatre visit and verify which rooms are included around rehearsals.",
        },
        {
          title: "comune.palermo.it · Teatro Massimo",
          url: "https://www.comune.palermo.it/vivere-il-comune/luoghi/teatro-massimo-vittorio-emanuele-2/",
          note: "Teatro Massimo · Teatro Massimo Vittorio Emanuele – Città di Palermo torna all'inizio del contenuto (comune.palermo.it)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "palermo",
  },
  {
    slug: "gateshead-walk-the-curve-of-gatesheads-tilting-footbridge",
    field: "learn",
    title: "Walk the curve of Gateshead’s tilting footbridge",
    place: "Gateshead, Gateshead Millennium Bridge",
    summary: "A bridge can make way for a boat without splitting in two.",
    kernel:
      "The walkway and arch rotate together. Compare their curves on the crossing. The adjacent gallery is a separate visit.",
    rootedness:
      "The Gateshead crossing moves as a single piece above the Tyne.",
    shift: "A bridge can make way for a boat without splitting in two.",
    humanReturn: "The walkway and arch rotate together.",
    responsibility:
      "Stay within the visitor areas and leave working equipment to staff.",
    evidence:
      "Public information from newcastlegateshead.com and co-curate.ncl.ac.uk. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Self-guided walk.",
    access:
      "Check pedestrian access and announced openings. The deck closes during tilts. Observe from the quay only if one is scheduled. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://newcastlegateshead.com/business-directory/things-to-do/gateshead-millennium-bridge/p3",
      sources: [
        {
          title: "Gateshead Millennium Bridge · Gateshead",
          url: "https://newcastlegateshead.com/business-directory/things-to-do/gateshead-millennium-bridge/p3",
          note: "Check pedestrian access and announced openings. The deck closes during tilts. Observe from the quay only if one is scheduled.",
        },
        {
          title: "co-curate.ncl.ac.uk · Gateshead Millennium Bridge",
          url: "https://co-curate.ncl.ac.uk/gateshead-millennium-bridge/",
          note: "Gateshead Millennium Bridge · Gateshead Millennium Bridge | Co-Curate (co-curate.ncl.ac.uk)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "gateshead",
  },
  {
    slug: "aarhus-follow-a-trail-between-climates",
    field: "nature",
    title: "Follow a trail between climates in Aarhus",
    place: "Aarhus, Aarhus Botanical Gardens",
    summary:
      "Crossing a greenhouse can take you from dry ground to a humid forest.",
    kernel:
      "Follow the water through the displays and notice where it vanishes from sight.",
    rootedness:
      "The Aarhus collections use neighbouring habitats to explain the work water does.",
    shift:
      "Crossing a greenhouse can take you from dry ground to a humid forest.",
    humanReturn:
      "Follow the water through the displays and notice where it vanishes from sight.",
    responsibility:
      "Stay on the open paths and leave plants and wildlife undisturbed.",
    evidence:
      "Public information from sciencemuseerne.dk and visitaarhus.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent nature walk.",
    access:
      "Use the greenhouse visitor calendar and check access to upper levels. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://sciencemuseerne.dk/en/botanical-garden/practical-information",
      sources: [
        {
          title: "Aarhus Botanical Gardens · Aarhus",
          url: "https://sciencemuseerne.dk/en/botanical-garden/practical-information",
          note: "Use the greenhouse visitor calendar and check access to upper levels.",
        },
        {
          title: "visitaarhus.com · Aarhus Botanical Gardens",
          url: "https://www.visitaarhus.com/aarhus-region/plan-your-trip/the-botanical-garden-in-aarhus-gdk653305",
          note: "Aarhus Botanical Gardens · The Botanical Garden in Aarhus | VisitAarhus (visitaarhus.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Denmark",
    countrySlug: "denmark",
    regionSlug: "aarhus",
  },
  {
    slug: "dortmund-face-dortmunds-standing-terrace-in-an-empty-stadium",
    field: "move",
    title: "Face Dortmund’s standing terrace in an empty stadium",
    place: "Dortmund, Westfalenstadion",
    summary:
      "A single bank of spectators gives Dortmund its most recognisable football image.",
    kernel:
      "Find the single continuous slope of the south stand and compare it with the tiers opposite.",
    rootedness:
      "Without the crowd the engineering behind the Yellow Wall becomes easier to see.",
    shift:
      "A single bank of spectators gives Dortmund its most recognisable football image.",
    humanReturn:
      "Find the single continuous slope of the south stand and compare it with the tiers opposite.",
    responsibility:
      "Stay with the visitor route. Team facilities may be in use and match admission is separate.",
    evidence:
      "Both references are published by bvb.de. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Guided visit.",
    access:
      "Book a public tour in a suitable language. Check the match calendar and terrace access. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.bvb.de/de/en/signal-iduna-park/stadium-tours/public.html",
      sources: [
        {
          title: "Westfalenstadion · Dortmund",
          url: "https://www.bvb.de/de/en/signal-iduna-park/stadium-tours/public.html",
          note: "Book a public tour in a suitable language. Check the match calendar and terrace access.",
        },
        {
          title: "bvb.de · Westfalenstadion",
          url: "https://www.bvb.de/de/en/signal-iduna-park/stadium-tours/stadium-walk.html",
          note: "Westfalenstadion · Stadium Tours | Stadium Walk (bvb.de)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "dortmund",
  },
  {
    slug: "los-angeles-choose-how-deeply-to-dip-a-los-angeles-sandwich",
    field: "taste",
    title: "Choose how deeply to dip a Los Angeles sandwich",
    place: "Los Angeles, Philippe's",
    summary: "A sandwich can be ordered by how much juice the bread takes up.",
    kernel:
      "Try the first bite at the wet edge and the second where the crust still cracks.",
    rootedness:
      "The counter at Philippe’s makes that a personal decision in a Los Angeles lunch tradition.",
    shift: "A sandwich can be ordered by how much juice the bread takes up.",
    humanReturn:
      "Try the first bite at the wet edge and the second where the crust still cracks.",
    responsibility:
      "Ask about ingredients and allergens before ordering. Allow the counter staff space to work.",
    evidence:
      "Public information from philippes.com and gayot.com. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Order at the venue.",
    access:
      "Order at the counter at Philippe’s. Confirm meat and bread options before joining a line. No EA booking is required or offered.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://philippes.com/french-dipped-sandwiches/",
      sources: [
        {
          title: "Philippe's · Los Angeles",
          url: "https://philippes.com/french-dipped-sandwiches/",
          note: "Order at the counter at Philippe’s. Confirm meat and bread options before joining a line.",
        },
        {
          title: "gayot.com · Philippe's",
          url: "https://www.gayot.com/restaurants/awards/philippe-original-los-angeles-ca-90012_2la00426.html",
          note: "Philippe's · Philippe The Original Restaurant Los Angeles LA CA Awards | GAYOT (gayot.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "los-angeles",
  },
  {
    slug: "taipei-find-the-old-public-baths-beneath-beitous-tatami-rooms",
    field: "witness",
    title: "Find the old public baths beneath Beitou’s tatami rooms",
    place: "Taipei, Beitou Hot Spring Museum",
    summary: "The baths survive as a museum.",
    kernel:
      "Compare the scale of the bath hall with the upstairs space where people cooled down.",
    rootedness:
      "Beitou’s former public bathhouse gives the hot spring district a history beyond the private soaking rooms of today.",
    shift: "The baths survive as a museum.",
    humanReturn:
      "Compare the scale of the bath hall with the upstairs space where people cooled down.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Public information from hotspringmuseum.taipei and english.culture.gov.taipei. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Check museum hours and shoe rules. This is a visit to a historic bathhouse. Bathing is elsewhere. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://hotspringmuseum.taipei/en/content.aspx?id=33&pid=29",
      sources: [
        {
          title: "Beitou Hot Spring Museum · Taipei",
          url: "https://hotspringmuseum.taipei/en/content.aspx?id=33&pid=29",
          note: "Check museum hours and shoe rules. This is a visit to a historic bathhouse. Bathing is elsewhere.",
        },
        {
          title: "english.culture.gov.taipei · Beitou Hot Spring Museum",
          url: "https://english.culture.gov.taipei/News_Content.aspx?n=1720A1EC75EF55C2&s=0E55C6697FECDF84&sms=9A458AE5B5A5330A",
          note: "Beitou Hot Spring Museum · Department of Cultural Affairs-Arts spaces-Beitou Hot Spring Museum (english.culture.gov.taipei)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Taiwan",
    countrySlug: "taiwan",
    regionSlug: "taipei",
  },
  {
    slug: "tokyo-wait-for-a-stone-arch-to-turn-into-a-circle",
    field: "restore",
    title: "Wait for a stone arch to turn into a circle in Tokyo",
    place: "Tokyo, Koishikawa Kōrakuen",
    summary: "The missing half of the bridge is made of water.",
    kernel:
      "Move until the reflection meets the bridge. A ripple will take the circle apart again.",
    rootedness:
      "At Koishikawa Kōrakuen a reflection completes one of the garden’s most deliberate compositions.",
    shift: "The missing half of the bridge is made of water.",
    humanReturn: "Move until the reflection meets the bridge.",
    responsibility:
      "Share the space quietly and check access before taking photographs.",
    evidence:
      "Public information from tokyo-park.or.jp and gotokyo.org. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Check garden admission and path restrictions. Stay by the pond on the signed route. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.tokyo-park.or.jp/teien/en/koishikawa/outline.html",
      sources: [
        {
          title: "Koishikawa Kōrakuen · Tokyo",
          url: "https://www.tokyo-park.or.jp/teien/en/koishikawa/outline.html",
          note: "Check garden admission and path restrictions. Stay by the pond on the signed route.",
        },
        {
          title: "gotokyo.org · Koishikawa Kōrakuen",
          url: "https://www.gotokyo.org/en/spot/24/",
          note: "Koishikawa Kōrakuen · Koishikawa Korakuen Gardens | The Official Tokyo Travel Guide, GO TOKYO (gotokyo.org)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "tokyo",
  },
  {
    slug: "tin-shui-wai-take-a-seat-in-a-bird-hide-on-hong-kongs-wetland-edge",
    field: "nature",
    title: "Take a seat in a bird hide on Hong Kong’s wetland edge",
    place: "Tin Shui Wai, Hong Kong Wetland Park",
    summary: "A high-rise neighbourhood ends at a wetland.",
    kernel:
      "Watch the waterline for movement before looking up at the towers behind the reeds.",
    rootedness:
      "The hides in Tin Shui Wai make it possible to watch feeding birds without joining them on the mud.",
    shift: "A high-rise neighbourhood ends at a wetland.",
    humanReturn:
      "Watch the waterline for movement before looking up at the towers behind the reeds.",
    responsibility:
      "Stay on the open paths and leave plants and wildlife undisturbed.",
    evidence:
      "Public information from wetlandpark.gov.hk and 1823.gov.hk. Check availability directly for your date.",
    duration:
      "Allow time for the return journey and check the last access time.",
    participation: "Independent nature walk.",
    access:
      "Check park closures, hide openings and seasonal viewing advice. Keep voices low and stay on the path. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://wetlandpark.gov.hk/en/exhibition/bird-hides",
      sources: [
        {
          title: "Hong Kong Wetland Park · Tin Shui Wai",
          url: "https://wetlandpark.gov.hk/en/exhibition/bird-hides",
          note: "Check park closures, hide openings and seasonal viewing advice. Keep voices low and stay on the path.",
        },
        {
          title: "1823.gov.hk · Hong Kong Wetland Park",
          url: "https://www.1823.gov.hk/en/faq/what-are-the-address-opening-hours-and-entrance-fee-of-hong-kong-wetland-park-how-to-buy-a-ticket-of-the-park",
          note: "Hong Kong Wetland Park · What are the address, opening hours and entrance fee of Hong Kong Wetland Park? How to buy a ticket of the Park? - 1823 (1823.gov.hk)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Hong Kong",
    countrySlug: "hong-kong",
    regionSlug: "tin-shui-wai",
  },
  {
    slug: "sheffield-follow-a-sheffield-blade-from-one-little-workshop-to-the-next",
    field: "make",
    title: "Follow a Sheffield blade from one little workshop to the next",
    place: "Sheffield, Kelham Island Museum",
    summary: "A knife could pass through a whole street of specialists.",
    kernel:
      "The small shops divided work between independent specialists. Compare their scale with the converter outside.",
    rootedness:
      "Sheffield’s Little Mesters displays put the small workshop back into the history of steel.",
    shift: "A knife could pass through a whole street of specialists.",
    humanReturn:
      "The small shops divided work between independent specialists.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Both references are published by sheffieldmuseums.org.uk. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Explore the craft displays.",
    access:
      "Visit Little Mesters Street inside Kelham Island Museum. No maker appearance is guaranteed. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://sheffieldmuseums.org.uk/visit-us/kelham-island-museum/plan-your-visit",
      sources: [
        {
          title: "Kelham Island Museum · Sheffield",
          url: "https://sheffieldmuseums.org.uk/visit-us/kelham-island-museum/plan-your-visit",
          note: "Visit Little Mesters Street inside Kelham Island Museum. No maker appearance is guaranteed.",
        },
        {
          title: "sheffieldmuseums.org.uk · Kelham Island Museum",
          url: "https://sheffieldmuseums.org.uk/whats-on/little-mesters-street/?searchCriteria=2026",
          note: "Kelham Island Museum · Little Mesters Street - Sheffield Museums Trust (sheffieldmuseums.org.uk)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "sheffield",
  },
  {
    slug: "dresden-hear-the-organ-settle-into-dresdens-rebuilt-dome",
    field: "gather",
    title: "Hear the organ settle into Dresden’s rebuilt dome",
    place: "Dresden, Frauenkirche, Dresden",
    summary: "A single sustained note reveals the scale of the dome.",
    kernel:
      "Wait for the last chord to fade in the dome before moving towards the door.",
    rootedness:
      "In Dresden the organ still serves a congregation as well as a concert audience.",
    shift: "A single sustained note reveals the scale of the dome.",
    humanReturn:
      "Wait for the last chord to fade in the dome before moving towards the door.",
    responsibility:
      "Respect worship, local dress and photography rules. Services take priority over visitors.",
    evidence:
      "Both references are published by frauenkirche-dresden.de. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Listen during a public devotion.",
    access:
      "Check the Frauenkirche diary for an organ devotion open to visitors. Arrive before the start and observe the service quietly. Concerts have separate terms. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.frauenkirche-dresden.de/fuehrungen",
      sources: [
        {
          title: "Frauenkirche, Dresden · Dresden",
          url: "https://www.frauenkirche-dresden.de/fuehrungen",
          note: "Check the Frauenkirche diary for an organ devotion open to visitors. Arrive before the start and observe the service quietly. Concerts have separate terms.",
        },
        {
          title: "frauenkirche-dresden.de · Frauenkirche, Dresden",
          url: "https://www.frauenkirche-dresden.de/gottesdienst-andacht",
          note: "Frauenkirche, Dresden · Gottesdienst und Andacht in der Frauenkirche Dresden (frauenkirche-dresden.de)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "dresden",
  },
  {
    slug: "bologna-pause-by-bolognas-old-municipal-greenhouses",
    field: "restore",
    title: "Pause by Bologna’s old municipal greenhouses",
    place: "Bologna, Giardini Margherita",
    summary: "The city once grew plants here for its public spaces.",
    kernel:
      "Walk through the trees first and see how a former working nursery has become a neighbourhood meeting place.",
    rootedness:
      "Bologna’s old greenhouses now give people a place to meet in the park.",
    shift: "The city once grew plants here for its public spaces.",
    humanReturn:
      "Walk through the trees first and see how a former working nursery has become a neighbourhood meeting place.",
    responsibility:
      "Share the space quietly and check access before taking photographs.",
    evidence:
      "Public information from leserredeigiardini.it and bolognawelcome.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Approach Le Serre on foot or by bike. Check opening hours and event restrictions. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://leserredeigiardini.it/come-raggiungerci/",
      sources: [
        {
          title: "Giardini Margherita · Bologna",
          url: "https://leserredeigiardini.it/come-raggiungerci/",
          note: "Approach Le Serre on foot or by bike. Check opening hours and event restrictions.",
        },
        {
          title: "bolognawelcome.com · Giardini Margherita",
          url: "https://www.bolognawelcome.com/en/clubs/nightlife-en/serre-dei-giardini-margherita-2",
          note: "Giardini Margherita · Serre dei Giardini Margherita - Bologna Welcome (bolognawelcome.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "bologna",
  },
  {
    slug: "houston-find-the-scars-of-re-entry-on-an-apollo-cabin",
    field: "learn",
    title: "Find the scars of re-entry on an Apollo cabin in Houston",
    place: "Houston, Space Center Houston",
    summary: "The Moon mission ended in a small compartment.",
    kernel:
      "Follow the change in the capsule’s skin from its sides to the heat shield.",
    rootedness:
      "Houston’s Apollo 17 command module brings the size of the crew’s return journey down to human scale.",
    shift: "The Moon mission ended in a small compartment.",
    humanReturn:
      "Follow the change in the capsule’s skin from its sides to the heat shield.",
    responsibility:
      "Stay within the visitor areas and leave working equipment to staff.",
    evidence:
      "Both references are published by spacecenter.org. Check availability directly for your date.",
    duration: "EA suggests about 90 minutes, excluding queues.",
    participation: "Visit the public displays.",
    access:
      "Check Starship Gallery access and current displays. Mission Control requires different arrangements. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://spacecenter.org/exhibits-and-experiences/starship-gallery/apollo-17-command-module/",
      sources: [
        {
          title: "Space Center Houston · Houston",
          url: "https://spacecenter.org/exhibits-and-experiences/starship-gallery/apollo-17-command-module/",
          note: "Check Starship Gallery access and current displays. Mission Control requires different arrangements.",
        },
        {
          title: "spacecenter.org · Space Center Houston",
          url: "https://spacecenter.org/video-history-up-close-apollo-17-spacecraft/",
          note: "Space Center Houston · VIDEO: History Up Close - Apollo 17 spacecraft - Space Center Houston (spacecenter.org)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "houston",
  },
  {
    slug: "london-read-the-slope-of-lords-from-the-stands",
    field: "move",
    title: "Read the slope of Lord’s from the stands",
    place: "London, Lord's Cricket Ground",
    summary: "A level playing field is a figure of speech at Lord’s.",
    kernel:
      "Pick a level line along the stand and use it to see the drop across the field.",
    rootedness:
      "The ground’s famous slope gives London cricket a piece of local geometry.",
    shift: "A level playing field is a figure of speech at Lord’s.",
    humanReturn:
      "Pick a level line along the stand and use it to see the drop across the field.",
    responsibility:
      "Stay with the visitor route. Team facilities may be in use and match admission is separate.",
    evidence:
      "Both references are published by lords.org. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Guided visit.",
    access:
      "Book the official ground tour. Match preparations change the route and entry to rooms. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.lords.org/lords/lord-s-experience/tours/lords-guided-tour",
      sources: [
        {
          title: "Lord's Cricket Ground · London",
          url: "https://www.lords.org/lords/lord-s-experience/tours/lords-guided-tour",
          note: "Book the official ground tour. Match preparations change the route and entry to rooms.",
        },
        {
          title: "lords.org · Lord's Cricket Ground",
          url: "https://www.lords.org/lords/lord-s-experience/tours?Category=Museum&Search=medal&field_name=ObjectName",
          note: "Lord's Cricket Ground · Lord’s Tours & Museum  – Explore the Home of Cricket (lords.org)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "london",
  },
  {
    slug: "berlin-compare-the-spines-and-ribs-in-berlins-cactus-house",
    field: "nature",
    title: "Compare the spines and ribs in Berlin’s cactus house",
    place: "Berlin, Berlin Botanical Garden and Botanical Museum",
    summary: "The shape of a cactus is a record of how it handles drought.",
    kernel:
      "Follow a rib from base to crown and look for the way a second plant stores water differently.",
    rootedness:
      "Berlin’s glasshouses put several answers to the same problem within a few steps.",
    shift: "The shape of a cactus is a record of how it handles drought.",
    humanReturn:
      "Follow a rib from base to crown and look for the way a second plant stores water differently.",
    responsibility:
      "Stay on the open paths and leave plants and wildlife undisturbed.",
    evidence:
      "Public information from bgbm.org and berlin.de. Check availability directly for your date.",
    duration: "EA suggests about 90 minutes, excluding queues.",
    participation: "Independent nature walk.",
    access:
      "Confirm which greenhouses are open on your date and note their earlier closing time. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.bgbm.org/en/visit-us/opening-hours-and-box-office",
      sources: [
        {
          title: "Berlin Botanical Garden and Botanical Museum · Berlin",
          url: "https://www.bgbm.org/en/visit-us/opening-hours-and-box-office",
          note: "Confirm which greenhouses are open on your date and note their earlier closing time.",
        },
        {
          title: "berlin.de · Berlin Botanical Garden and Botanical Museum",
          url: "https://www.berlin.de/en/attractions-and-sights/3561850-3104052-great-tropical-greenhouse.en.html",
          note: "Berlin Botanical Garden and Botanical Museum · Great Tropical Greenhouse – Berlin.de (berlin.de)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "berlin",
  },
  {
    slug: "san-francisco-watch-a-san-francisco-sourdough-loaf-take-shape",
    field: "taste",
    title: "Watch a San Francisco sourdough loaf take shape",
    place: "San Francisco, Boudin Bakery",
    summary: "A loaf offers a view into a working bakery.",
    kernel:
      "Follow one piece of dough until it disappears from the window and compare it with a finished crust.",
    rootedness:
      "On Fisherman’s Wharf a long window lets you follow the hand movements behind San Francisco sourdough.",
    shift: "A loaf offers a view into a working bakery.",
    humanReturn:
      "Follow one piece of dough until it disappears from the window and compare it with a finished crust.",
    responsibility:
      "Ask about ingredients and allergens before ordering. Allow the counter staff space to work.",
    evidence:
      "Both references are published by boudinbakery.com. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Watch from the public side and order separately.",
    access:
      "Use the Fisherman’s Wharf bakery window during working hours. No production-floor access assumed. No EA booking is required or offered.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://boudinbakery.com/boudin-at-the-wharf/",
      sources: [
        {
          title: "Boudin Bakery · San Francisco",
          url: "https://boudinbakery.com/boudin-at-the-wharf/",
          note: "Use the Fisherman’s Wharf bakery window during working hours. No production-floor access assumed.",
        },
        {
          title: "boudinbakery.com · Boudin Bakery",
          url: "https://boudinbakery.com/location/boudin-bakery-bakers-hall/",
          note: "Boudin Bakery · Boudin Bakery, Bakers Hall Fisherman's Wharf - Boudin Bakery Facebook Twitter Instagram LinkedIn Fill 1 Pinterest (boudinbakery.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "san-francisco",
  },
  {
    slug: "kyoto-take-a-kyoto-reading-break-in-a-former-school",
    field: "restore",
    title: "Take a Kyoto reading break in a former school",
    place: "Kyoto, Kyoto International Manga Museum",
    summary: "An old school has become a place to read for pleasure.",
    kernel:
      "Pick a volume for its drawing style and compare how two pages make time pass without dialogue.",
    rootedness:
      "Kyoto’s manga museum keeps much of its collection within reach of an ordinary visitor.",
    shift: "An old school has become a place to read for pleasure.",
    humanReturn:
      "Pick a volume for its drawing style and compare how two pages make time pass without dialogue.",
    responsibility:
      "Share the space quietly and check access before taking photographs.",
    evidence:
      "Public information from kyotomm.jp and japan.travel. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Check library hours, languages and outdoor reading rules. Use the lawn only when open. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://kyotomm.jp/en/faq/",
      sources: [
        {
          title: "Kyoto International Manga Museum · Kyoto",
          url: "https://kyotomm.jp/en/faq/",
          note: "Check library hours, languages and outdoor reading rules. Use the lawn only when open.",
        },
        {
          title: "japan.travel · Kyoto International Manga Museum",
          url: "https://www.japan.travel/en/spot/1167/",
          note: "Kyoto International Manga Museum · Kyoto International Manga Museum | Travel Japan - Japan National Tourism Organization (Official Site) (japan.travel)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "kyoto",
  },
  {
    slug: "newcastle-follow-the-coal-wagons-under-newcastle",
    field: "witness",
    title: "Follow the coal wagons under Newcastle",
    place: "Newcastle upon Tyne, Victoria Tunnel (Newcastle)",
    summary: "Coal and people used this passage for very different reasons.",
    kernel:
      "Look for the change from an industrial passage to a wartime shelter in the same stretch of brick.",
    rootedness:
      "Newcastle’s underground wagon route later sheltered the neighbourhood during air raids.",
    shift: "Coal and people used this passage for very different reasons.",
    humanReturn:
      "Look for the change from an industrial passage to a wartime shelter in the same stretch of brick.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Public information from ouseburntrust.org.uk and newcastlegateshead.com. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Guided visit.",
    access:
      "Book the Ouseburn Trust walk and use its meeting point. Check confined spaces and mobility guidance. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://ouseburntrust.org.uk/events/tunnel-tours/",
      sources: [
        {
          title: "Victoria Tunnel (Newcastle) · Newcastle upon Tyne",
          url: "https://ouseburntrust.org.uk/events/tunnel-tours/",
          note: "Book the Ouseburn Trust walk and use its meeting point. Check confined spaces and mobility guidance.",
        },
        {
          title: "newcastlegateshead.com · Victoria Tunnel (Newcastle)",
          url: "https://newcastlegateshead.com/business-directory/things-to-do/victoria-tunnel",
          note: "Victoria Tunnel (Newcastle) · Victoria Tunnel - Guided Tour in Newcastle upon… | NewcastleGateshead View Your Itinerary Search Facebook Instagram TikTok Newcastle Gateshead Expand menu Expand menu Expand menu E (newcastlegateshead.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "newcastle",
  },
  {
    slug: "san-diego-walk-between-working-studios-in-san-diegos-spanish-village",
    field: "make",
    title: "Walk between working studios in San Diego’s Spanish Village",
    place: "San Diego, Spanish Village Art Center",
    summary: "A courtyard gives several craft studios a common front door.",
    kernel:
      "Choose one material and compare the tools two artists use to give it a finish.",
    rootedness:
      "In Balboa Park a visitor can move between working artists without leaving the village.",
    shift: "A courtyard gives several craft studios a common front door.",
    humanReturn:
      "Choose one material and compare the tools two artists use to give it a finish.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Public information from villageartscenter.org and balboapark.org. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Observe the work from the visitor area.",
    access:
      "Use public studio hours. Individual makers keep their own schedules. Ask before photographing work. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://villageartscenter.org/about-acsv/",
      sources: [
        {
          title: "Spanish Village Art Center · San Diego",
          url: "https://villageartscenter.org/about-acsv/",
          note: "Use public studio hours. Individual makers keep their own schedules. Ask before photographing work.",
        },
        {
          title: "balboapark.org · Spanish Village Art Center",
          url: "https://balboapark.org/arts-culture/village-arts-center/",
          note: "Spanish Village Art Center · Village Arts Center | Balboa Park (balboapark.org)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "san-diego",
  },
  {
    slug: "belfast-step-aboard-the-ship-that-met-titanic-offshore",
    field: "learn",
    title: "Step aboard the ship that met Titanic offshore",
    place: "Belfast, SS Nomadic (1911)",
    summary: "A transatlantic crossing could begin on a much smaller vessel.",
    kernel:
      "Follow the short journey from quay to liner through the way passengers were separated on board.",
    rootedness:
      "Belfast’s surviving tender once carried passengers from Cherbourg to liners anchored offshore.",
    shift: "A transatlantic crossing could begin on a much smaller vessel.",
    humanReturn:
      "Follow the short journey from quay to liner through the way passengers were separated on board.",
    responsibility:
      "Stay within the visitor areas and leave working equipment to staff.",
    evidence:
      "Public information from titanicbelfast.com and visitbelfast.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Visit the public displays.",
    access:
      "Check SS Nomadic admission and last boarding separately from the main Belfast galleries. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.titanicbelfast.com/explore/ss-nomadic/explore-her-history",
      sources: [
        {
          title: "SS Nomadic (1911) · Belfast",
          url: "https://www.titanicbelfast.com/explore/ss-nomadic/explore-her-history",
          note: "Check SS Nomadic admission and last boarding separately from the main Belfast galleries.",
        },
        {
          title: "visitbelfast.com · SS Nomadic (1911)",
          url: "https://visitbelfast.com/listing/ss-nomadic/97554101/",
          note: "SS Nomadic (1911) · SS Nomadic (visitbelfast.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "belfast",
  },
  {
    slug: "seattle-watch-a-seattle-evening-shift-from-the-glass-lobby-to-the-hall",
    field: "gather",
    title: "Watch a Seattle evening shift from the glass lobby to the hall",
    place: "Seattle, Benaroya Hall",
    summary:
      "A concert begins with the sounds of downtown Seattle just outside the glass.",
    kernel:
      "Stand at the edge of the glass public space before listening for the first quiet passage inside.",
    rootedness:
      "The move into Benaroya Hall makes the quiet before the first note especially apparent.",
    shift:
      "A concert begins with the sounds of downtown Seattle just outside the glass.",
    humanReturn:
      "Stand at the edge of the glass public space before listening for the first quiet passage inside.",
    responsibility:
      "Check entry and recording rules for the performance you choose.",
    evidence:
      "Both references are published by seattlesymphony.org. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Attend a performance.",
    access:
      "Choose a Seattle Symphony date at Benaroya Hall. Check the auditorium and late entry policy. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://seattlesymphony.org/get-tickets/ticketing-services/ticket-office/",
      sources: [
        {
          title: "Benaroya Hall · Seattle",
          url: "https://seattlesymphony.org/get-tickets/ticketing-services/ticket-office/",
          note: "Choose a Seattle Symphony date at Benaroya Hall. Check the auditorium and late entry policy.",
        },
        {
          title: "seattlesymphony.org · Benaroya Hall",
          url: "https://seattlesymphony.org/benaroya-hall/guest-services/faq/",
          note: "Benaroya Hall · FAQ (seattlesymphony.org)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "seattle",
  },
  {
    slug: "edinburgh-compare-the-keyboards-in-edinburghs-old-concert-hall",
    field: "witness",
    title: "Compare the keyboards in Edinburgh’s old concert hall",
    place: "Edinburgh, St Cecilia's Hall",
    summary: "A keyboard records the music its maker expected someone to play.",
    kernel:
      "Follow the keys from one end to the other and notice which notes an earlier player could reach.",
    rootedness:
      "Edinburgh’s collection places earlier instruments inside a historic concert venue.",
    shift: "A keyboard records the music its maker expected someone to play.",
    humanReturn:
      "Follow the keys from one end to the other and notice which notes an earlier player could reach.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Public information from stcecilias.ed.ac.uk and ed.ac.uk. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Use museum hours and check the concert diary separately. Instruments on display are not for visitors to play. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.stcecilias.ed.ac.uk/planning-your-visit",
      sources: [
        {
          title: "St Cecilia's Hall · Edinburgh",
          url: "https://www.stcecilias.ed.ac.uk/planning-your-visit",
          note: "Use museum hours and check the concert diary separately. Instruments on display are not for visitors to play.",
        },
        {
          title: "ed.ac.uk · St Cecilia's Hall",
          url: "https://www.ed.ac.uk/visit/museums-galleries/st-cecilias",
          note: "St Cecilia's Hall · St Cecilia’s Hall: Concert Room and Music Museum | Museums and galleries | The University of Edinburgh (ed.ac.uk)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "edinburgh",
  },
  {
    slug: "los-angeles-put-your-eye-to-the-zeiss-telescope-above-los-angeles",
    field: "move",
    title: "Put your eye to the Zeiss telescope above Los Angeles",
    place: "Los Angeles, Griffith Observatory",
    summary: "City lights leave some of the sky within reach.",
    kernel:
      "Let the operator choose the target and compare the view with the point of light outside the dome.",
    rootedness:
      "Griffith Observatory offers Los Angeles a public turn at an instrument usually associated with a private dome.",
    shift: "City lights leave some of the sky within reach.",
    humanReturn:
      "Let the operator choose the target and compare the view with the point of light outside the dome.",
    responsibility:
      "Follow the operator’s access rules and check service changes before setting out.",
    evidence:
      "Both references are published by griffithobservatory.lacity.gov. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Public visitor activities.",
    access:
      "Check observing nights, sky conditions and queue cut-off. No specific object is guaranteed. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://griffithobservatory.lacity.gov/exhibits/telescopes/zeiss-telescopes/",
      sources: [
        {
          title: "Griffith Observatory · Los Angeles",
          url: "https://griffithobservatory.lacity.gov/exhibits/telescopes/zeiss-telescopes/",
          note: "Check observing nights, sky conditions and queue cut-off. No specific object is guaranteed.",
        },
        {
          title: "griffithobservatory.lacity.gov · Griffith Observatory",
          url: "https://griffithobservatory.lacity.gov/exhibits/telescopes/",
          note: "Griffith Observatory · Telescopes - Griffith Observatory - Southern California’s gateway to the cosmos! Instagram Facebook YouTube Livestream City of Los Angeles Department of Recreation and Parks Griffi (griffithobservatory.lacity.gov)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "los-angeles",
  },
  {
    slug: "new-lanark-count-spindles-on-a-cotton-frame-above-the-clyde",
    field: "make",
    title: "Count spindles on a cotton frame above the Clyde",
    place: "New Lanark",
    summary: "An entire village took its rhythm from cotton machinery.",
    kernel:
      "Trace a thread across the frame and look back at the river that powered a whole mill village.",
    rootedness:
      "New Lanark puts the mill buildings and the homes of their workers on the same stretch of river.",
    shift: "An entire village took its rhythm from cotton machinery.",
    humanReturn:
      "Trace a thread across the frame and look back at the river that powered a whole mill village.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Public information from newlanark.digitickets.co.uk and visitlanarkshire.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Explore the craft displays.",
    access:
      "Check the visitor centre ticket and People & Cotton display. Machinery can stand idle. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://newlanark.digitickets.co.uk/event-tickets/39750?catID=16501",
      sources: [
        {
          title: "New Lanark · New Lanark",
          url: "https://newlanark.digitickets.co.uk/event-tickets/39750?catID=16501",
          note: "Check the visitor centre ticket and People & Cotton display. Machinery can stand idle.",
        },
        {
          title: "visitlanarkshire.com · New Lanark",
          url: "https://visitlanarkshire.com/places/new-lanark-world-heritage-site/",
          note: "New Lanark · New Lanark World Heritage Site - VisitLanarkshire search close tags leaf chevron-down heart-o thumb-tack phone twitter facebook globe bars umbrella instagram bank child wechat shar (visitlanarkshire.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "new-lanark",
  },
  {
    slug: "phoenix-wait-for-a-landing-in-a-phoenix-butterfly-pavilion",
    field: "nature",
    title: "Wait for a landing in a Phoenix butterfly pavilion",
    place: "Phoenix, Desert Botanical Garden",
    summary: "A butterfly changes appearance as soon as it lands.",
    kernel:
      "Follow a single butterfly until it settles and folds its wings into a different pattern.",
    rootedness:
      "The seasonal pavilion in Phoenix makes the relationship between desert plants and visiting insects easier to follow.",
    shift: "A butterfly changes appearance as soon as it lands.",
    humanReturn:
      "Follow a single butterfly until it settles and folds its wings into a different pattern.",
    responsibility:
      "Stay on the open paths and leave plants and wildlife undisturbed.",
    evidence:
      "Both references are published by dbg.org. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent nature walk.",
    access:
      "Seasonal pavilion. Confirm dates and garden admission. Keep hands away from the insects. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://dbg.org/visit/explore-the-garden/",
      sources: [
        {
          title: "Desert Botanical Garden · Phoenix",
          url: "https://dbg.org/visit/explore-the-garden/",
          note: "Seasonal pavilion. Confirm dates and garden admission. Keep hands away from the insects.",
        },
        {
          title: "dbg.org · Desert Botanical Garden",
          url: "https://dbg.org/visit/",
          note: "Desert Botanical Garden · Desert Botanical Garden Admission: Tickets, Hours & More | DBG (dbg.org)",
        },
      ],
      reviewBy: "2027-01-15",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "phoenix",
  },
  {
    slug: "washington-dc-order-a-half-smoke-on-washingtons-u-street",
    field: "taste",
    title: "Order a half-smoke on Washington’s U Street",
    place: "Washington, DC, Ben's Chili Bowl",
    summary: "A sausage with a particular snap anchors a Washington lunch.",
    kernel:
      "Taste the snap of the sausage before the chilli covers it and look at the faces on the walls.",
    rootedness:
      "Ben’s on U Street has served the neighbourhood through generations of change.",
    shift: "A sausage with a particular snap anchors a Washington lunch.",
    humanReturn:
      "Taste the snap of the sausage before the chilli covers it and look at the faces on the walls.",
    responsibility:
      "Ask about ingredients and allergens before ordering. Allow the counter staff space to work.",
    evidence:
      "Both references are published by benschilibowl.com. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Order at the venue.",
    access:
      "Check the original location and ask about meat and chilli ingredients. No EA booking is required or offered.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://www.benschilibowl.com/?os=io....",
      sources: [
        {
          title: "Ben's Chili Bowl · Washington, DC",
          url: "https://www.benschilibowl.com/?os=io....",
          note: "Check the original location and ask about meat and chilli ingredients.",
        },
        {
          title: "benschilibowl.com · Ben's Chili Bowl",
          url: "https://www.benschilibowl.com/locations",
          note: "Ben's Chili Bowl · Locations | Visit Today – Find Your Location , Ben's Chili Bowl (benschilibowl.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "washington-dc",
  },
  {
    slug: "birmingham-press-your-own-steel-pen-nib",
    field: "make",
    title: "Press your own steel pen nib in Birmingham",
    place: "Birmingham, Pen Museum",
    summary: "Handwriting once depended on a Birmingham factory floor.",
    kernel:
      "Follow a flat piece of metal through the stages that let it hold a little ink.",
    rootedness:
      "A small sequence of presses turns a metal blank into a tool for making a line.",
    shift: "Handwriting once depended on a Birmingham factory floor.",
    humanReturn:
      "Follow a flat piece of metal through the stages that let it hold a little ink.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Both references are published by penmuseum.org.uk. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Participate in a supervised session.",
    access:
      "Check public opening, machine supervision and participation rules before visiting. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://penmuseum.org.uk/plan-visit/",
      sources: [
        {
          title: "Pen Museum · Birmingham",
          url: "https://penmuseum.org.uk/plan-visit/",
          note: "Check public opening, machine supervision and participation rules before visiting.",
        },
        {
          title: "penmuseum.org.uk · Pen Museum",
          url: "https://penmuseum.org.uk/about-our-museum/",
          note: "Pen Museum · About Us - Pen Museum (penmuseum.org.uk)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "birmingham",
  },
  {
    slug: "portland-follow-portlands-theatre-lights-into-a-symphony-concert",
    field: "gather",
    title: "Follow Portland’s theatre lights into a symphony concert",
    place: "Portland, Arlene Schnitzer Concert Hall",
    summary: "Follow a Portland landmark from the pavement to a concert seat.",
    kernel:
      "Walk under the vertical Portland sign and listen from a room built for a different era of entertainment.",
    rootedness:
      "The old theatre gives the city’s orchestra a home with a past in popular entertainment.",
    shift: "Follow a Portland landmark from the pavement to a concert seat.",
    humanReturn:
      "Walk under the vertical Portland sign and listen from a room built for a different era of entertainment.",
    responsibility:
      "Check entry and recording rules for the performance you choose.",
    evidence:
      "Both references are published by orsymphony.org. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Attend a performance.",
    access:
      "Choose a Schnitzer Hall date on the Oregon Symphony calendar. Allow time for entry. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.orsymphony.org/plan-your-visit",
      sources: [
        {
          title: "Arlene Schnitzer Concert Hall · Portland",
          url: "https://www.orsymphony.org/plan-your-visit",
          note: "Choose a Schnitzer Hall date on the Oregon Symphony calendar. Allow time for entry.",
        },
        {
          title: "orsymphony.org · Arlene Schnitzer Concert Hall",
          url: "https://orsymphony.org/faq",
          note: "Arlene Schnitzer Concert Hall · Frequently Asked Questions | Oregon Symphony Check Cross Ticket Chevron down Chevron left Chevron right Map pin Arrow left Arrow right Plus Minus Donate Music note Text Block Avata (orsymphony.org)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "portland",
  },
  {
    slug: "las-vegas-read-las-vegas-through-the-signs-that-survived-it",
    field: "witness",
    title: "Read Las Vegas through the signs that survived it",
    place: "Las Vegas, Neon Museum",
    summary: "A sign can outlive the hotel it advertised.",
    kernel:
      "Compare a restored sign with an unlit one to see what the metalwork does for the lettering.",
    rootedness:
      "In Las Vegas the lettering of vanished businesses has become a way to walk through the city’s history.",
    shift: "A sign can outlive the hotel it advertised.",
    humanReturn:
      "Compare a restored sign with an unlit one to see what the metalwork does for the lettering.",
    responsibility:
      "Use the public route and check local photography rules before taking pictures.",
    evidence:
      "Both references are published by neonmuseum.org. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Reserve a timed Boneyard visit. Check illumination, heat and camera rules. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://neonmuseum.org/whats-on/365-evening-admission/",
      sources: [
        {
          title: "Neon Museum · Las Vegas",
          url: "https://neonmuseum.org/whats-on/365-evening-admission/",
          note: "Reserve a timed Boneyard visit. Check illumination, heat and camera rules.",
        },
        {
          title: "neonmuseum.org · Neon Museum",
          url: "https://neonmuseum.org/neon-boneyard/",
          note: "Neon Museum · Neon Boneyard - Neon Signs in Las Vegas | The Neon Museum (neonmuseum.org)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "las-vegas",
  },
  {
    slug: "edinburgh-look-down-on-a-tapestry-in-progress",
    field: "make",
    title: "Look down on a tapestry in progress in Edinburgh",
    place: "Edinburgh, Dovecot Studios",
    summary: "A tapestry grows one working edge at a time.",
    kernel:
      "Find the line where loose coloured threads become a single surface.",
    rootedness:
      "In a former Edinburgh swimming pool a balcony once used by spectators now looks down on a weaving studio.",
    shift: "A tapestry grows one working edge at a time.",
    humanReturn:
      "Find the line where loose coloured threads become a single surface.",
    responsibility:
      "Ask before handling tools or photographing anyone at work.",
    evidence:
      "Both references are published by dovecotstudios.com. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Observe the work from the visitor area.",
    access:
      "Use Dovecot’s viewing balcony hours. It can close for events and weavers may be away. No EA booking is required or offered.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://dovecotstudios.com/visit",
      sources: [
        {
          title: "Dovecot Studios · Edinburgh",
          url: "https://dovecotstudios.com/visit",
          note: "Use Dovecot’s viewing balcony hours. It can close for events and weavers may be away.",
        },
        {
          title: "dovecotstudios.com · Dovecot Studios",
          url: "https://www.dovecotstudios.com/",
          note: "Dovecot Studios · Art, Design and Textiles Gallery | Edinburgh (dovecotstudios.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "edinburgh",
  },
  {
    slug: "boston-measure-fenways-outfield-by-eye-from-the-terraces",
    field: "move",
    title: "Measure Fenway’s outfield by eye from the terraces",
    place: "Boston, Fenway Park",
    summary: "Baseball’s outfield takes the shape the city gives it.",
    kernel:
      "Compare the distance to the right-field pole with the height of the wall across the park.",
    rootedness:
      "Boston’s Fenway Park makes the difference between left and right field impossible to miss.",
    shift: "Baseball’s outfield takes the shape the city gives it.",
    humanReturn:
      "Compare the distance to the right-field pole with the height of the wall across the park.",
    responsibility:
      "Stay with the visitor route. Team facilities may be in use and match admission is separate.",
    evidence:
      "Public information from mlb.com and meetboston.com. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Guided visit.",
    access:
      "Choose a public ballpark tour and check game-day changes. Specific sections vary. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.mlb.com/redsox/ballpark/tours",
      sources: [
        {
          title: "Fenway Park · Boston",
          url: "https://www.mlb.com/redsox/ballpark/tours",
          note: "Choose a public ballpark tour and check game-day changes. Specific sections vary.",
        },
        {
          title: "meetboston.com · Fenway Park",
          url: "https://www.meetboston.com/listing/boston-red-sox-fenway-park-tours/11753/?fromMenu=1503",
          note: "Fenway Park · Boston Red Sox Fenway Park Tours (meetboston.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "boston",
  },
  {
    slug: "new-york-city-share-a-coal-oven-pie-on-spring-street-in-manhattan",
    field: "taste",
    title: "Share a coal-oven pie on Spring Street in Manhattan",
    place: "New York City, Lombardi's Pizza",
    summary: "A New York pizza has a geography of its own.",
    kernel:
      "Compare the blistered rim with the softer centre where the tomato sits.",
    rootedness:
      "At Lombardi’s the coal oven leaves different marks on the rim and underneath the pie.",
    shift: "A New York pizza has a geography of its own.",
    humanReturn:
      "Compare the blistered rim with the softer centre where the tomato sits.",
    responsibility:
      "Ask about ingredients and allergens before ordering. Allow the counter staff space to work.",
    evidence:
      "Public information from firstpizza.com and theinfatuation.com. Check availability directly for your date.",
    duration: "EA suggests about 30 minutes, excluding queues.",
    participation: "Order at the venue.",
    access:
      "Check the Little Italy address and whole-pie ordering before planning a table. No EA booking is required or offered.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://www.firstpizza.com/",
      sources: [
        {
          title: "Lombardi's Pizza · New York City",
          url: "https://www.firstpizza.com/",
          note: "Check the Little Italy address and whole-pie ordering before planning a table.",
        },
        {
          title: "theinfatuation.com · Lombardi's Pizza",
          url: "https://www.theinfatuation.com/new-york/reviews/lombardis",
          note: "Lombardi's Pizza · Lombardi's - Review - Nolita - New York - The Infatuation Hamburger Menu Hamburger Menu (theinfatuation.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "new-york-city",
  },
  {
    slug: "morrison-hear-a-concert-between-two-colorado-rock-walls",
    field: "gather",
    title: "Hear a concert between two Colorado rock walls",
    place: "Morrison, Red Rocks Amphitheatre",
    summary:
      "The side walls of this Colorado venue were there long before the stage.",
    kernel:
      "Watch the light leave the rock faces before the stage becomes the brightest part of the valley.",
    rootedness:
      "At Red Rocks the changing daylight becomes part of an evening performance.",
    shift:
      "The side walls of this Colorado venue were there long before the stage.",
    humanReturn:
      "Watch the light leave the rock faces before the stage becomes the brightest part of the valley.",
    responsibility:
      "Check entry and recording rules for the performance you choose.",
    evidence:
      "Both references are published by redrocksonline.com. Check availability directly for your date.",
    duration: "Check the selected session for its running time.",
    participation: "Attend a performance.",
    access:
      "Choose a ticketed performance. Plan the return from Morrison and check weather and stair access. No EA booking is required or offered.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.redrocksonline.com/plan-your-visit/getting-here/",
      sources: [
        {
          title: "Red Rocks Amphitheatre · Morrison",
          url: "https://www.redrocksonline.com/plan-your-visit/getting-here/",
          note: "Choose a ticketed performance. Plan the return from Morrison and check weather and stair access.",
        },
        {
          title: "redrocksonline.com · Red Rocks Amphitheatre",
          url: "https://www.redrocksonline.com/plan-your-visit/faq/",
          note: "Red Rocks Amphitheatre · FAQ (redrocksonline.com)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "morrison",
  },
  {
    slug: "washington-dc-find-a-pocket-garden-across-from-the-us-capitol",
    field: "restore",
    title: "Find a pocket garden across from the US Capitol",
    place: "Washington, DC, United States Botanic Garden",
    summary: "A small public garden has a monumental neighbour.",
    kernel:
      "Watch how the paths turn a single city block into a succession of small rooms.",
    rootedness:
      "Across from the US Capitol the paths at Bartholdi lead past planting combinations on a scale you could try at home.",
    shift: "A small public garden has a monumental neighbour.",
    humanReturn:
      "Watch how the paths turn a single city block into a succession of small rooms.",
    responsibility:
      "Share the space quietly and check access before taking photographs.",
    evidence:
      "Public information from usbg.gov and washington.org. Check availability directly for your date.",
    duration: "EA suggests about 60 minutes, excluding queues.",
    participation: "Independent visit.",
    access:
      "Use the Bartholdi Fountain and Gardens entrance and check outdoor hours separately. No EA booking is required or offered.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.usbg.gov/visit",
      sources: [
        {
          title: "United States Botanic Garden · Washington, DC",
          url: "https://www.usbg.gov/visit",
          note: "Use the Bartholdi Fountain and Gardens entrance and check outdoor hours separately.",
        },
        {
          title: "washington.org · United States Botanic Garden",
          url: "https://washington.org/find-dc-listings/united-states-botanic-garden",
          note: "United States Botanic Garden · United States Botanic Garden | Washington DC (washington.org)",
        },
      ],
      reviewBy: "2027-02-24",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "washington-dc",
  },
];
export const guideBatch84: PublicExperience[] = records.map((guide) => ({
  ...guide,
  id: guide.slug,
  status: "public_guide",
  demo: false,
  ...guideImage(guide.slug),
}));
