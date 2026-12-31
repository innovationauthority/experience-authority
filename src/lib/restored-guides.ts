import type { PublicExperience } from "./catalog";

export const restoredGuides: Readonly<
  Record<string, Partial<PublicExperience>>
> = {
  "ho-chi-minh-city-ao-show-bamboo": {
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-01-31",
      accessUrl: "https://v2.luneproduction.com/ao-show",
      sources: [
        {
          title: "À Ố Show programme and calendar",
          url: "https://v2.luneproduction.com/ao-show",
          note: "Staged work, schedule and venue.",
        },
        {
          title: "Lune Production visitor terms",
          url: "https://v2.luneproduction.com/customer-service/terms-conditions",
          note: "Ticket use, entry and event conditions.",
        },
      ],
    },
    access:
      "On Lune’s calendar choose À Ố Show and Saigon Opera House in Ho Chi Minh City. Match both names on the ticket before paying. Check the age limit and arrival time for your date.",
    duration: "Check the running time for the performance you select",
    evidence:
      "Lune lists the production, venue and booking terms. EA has not seen the performance. The photograph shows the theatre exterior.",
  },
  "walk-paris-above-its-old-railway": {
    guideReview: {
      basis: "public_sources",
      scope: "public_observation",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-02-28",
      accessUrl: "https://www.paris.fr/lieux/coulee-verte-rene-dumont-1772",
      sources: [
        {
          title: "Paris City: Coulée verte René-Dumont",
          url: "https://www.paris.fr/lieux/coulee-verte-rene-dumont-1772",
          note: "Primary map, seasonal hours and current lift notices.",
        },
        {
          title: "Paris City: parks and gardens",
          url: "https://www.paris.fr/pages/espaces-verts-139",
          note: "Municipal access and weather-closure context, not a guarantee that every entrance is open.",
        },
      ],
    },
    access:
      "Start near Bastille for the elevated stretch. Use the city map to choose an exit before the Viaduc des Arts gives way to the garden at Reuilly. Check the lift notices before relying on step-free access. No EA booking or guided tour.",
  },
  "ride-into-budas-hills-on-a-smaller-railway": {
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-01-31",
      accessUrl: "https://gyermekvasut.hu/en/home/",
      sources: [
        {
          title: "Children's Railway: English visitor information",
          url: "https://gyermekvasut.hu/en/home/",
          note: "Route, passenger journey, station access and service guidance.",
        },
        {
          title: "Children's Railway: current timetable",
          url: "https://gyermekvasut.hu/menetrend/",
          note: "Date-specific services take precedence over a generic weekly pattern.",
        },
      ],
    },
    access:
      "Choose a public departure from Széchenyihegy or Hűvösvölgy on the railway’s dated timetable. Check the last service back before getting off for a walk. Arrange travel to and from the hill stations separately.",
    responsibility:
      "School-term Mondays can have no service. Check station works, ticket payment and carriage steps before travel. A steam locomotive is a special departure. Stay in passenger areas and respect the privacy of young railway staff.",
    evidence:
      "The railway describes the line and publishes a date selector for passenger services. EA has not ridden the train. The archive image does not identify the locomotive on your departure.",
  },
  "notice-how-the-aaltos-made-room-for-living": {
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-02-28",
      accessUrl: "https://www.alvaraalto.fi/en/location/the-aalto-house/",
      sources: [
        {
          title: "Alvar Aalto Foundation: the Aalto House",
          url: "https://www.alvaraalto.fi/en/location/the-aalto-house/",
          note: "Current public guided access, one-hour format, visitor cap, stair and photography restrictions.",
        },
        {
          title: "Alvar Aalto Foundation: guided-tour shop",
          url: "https://shop.alvaraalto.fi/en_US/guided-tours",
          note: "Distinct English Aalto House and Studio Aalto products, not a combined admission.",
        },
      ],
    },
    access:
      "Book the Aalto House at Riihitie 20. The foundation also sells tours of Studio Aalto nearby. Check the building, language and time on your ticket. The house closes on 1 and 6 January. No EA booking is included.",
  },
  "find-napless-railway-story-beside-the-sea": {
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-01-31",
      accessUrl:
        "https://www.fondazionefs.it/en/explore-museum/visit-pietrarsa.html",
      sources: [
        {
          title: "Fondazione FS: visit Pietrarsa",
          url: "https://www.fondazionefs.it/en/explore-museum/visit-pietrarsa.html",
          note: "Workshop collection, railway context and transport options.",
        },
        {
          title: "Fondazione FS: current prices and exceptions",
          url: "https://www.fondazionefs.it/en/explore-museum/prices.html",
          note: "Museum admission, extra activities and holiday arrangements through 6 January 2027.",
        },
      ],
    },
    access:
      "Look for Pietrarsa-San Giorgio a Cremano on the stopping pattern of your train. The museum closes on 1 January 2027. Through 6 January, check the Christmas market timetable and ticket conditions before travelling. No heritage train ride or EA booking is included.",
    responsibility:
      "Confirm museum access separately from the seasonal market. Guided visits and the Pietrarsa Express have their own conditions. Check step-free access and temporary closures. Only board exhibits where staff permit it.",
    evidence:
      "Fondazione FS lists the collection, station and seasonal ticket arrangements. EA has not tested the connection or confirmed which locomotives will be on view.",
  },
  "open-a-book-inside-pariss-salle-ovale": {
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-02-28",
      accessUrl:
        "https://salleovale.bnf.fr/fr/salle-ovale-informations-pratiques",
      sources: [
        {
          title: "BnF: Salle Ovale practical information",
          url: "https://salleovale.bnf.fr/fr/salle-ovale-informations-pratiques",
          note: "Public entrances, free reading access, weekly hours and holiday closures.",
        },
        {
          title: "BnF: the Oval Room",
          url: "https://www.bnf.fr/en/oval-room",
          note: "Public collection and distinction from research and museum offers.",
        },
      ],
    },
    responsibility:
      "The room closes on Mondays and most public holidays. Tuesday normally offers the longest reading day, until 20:00. Check the library’s notices and occupancy before travelling. Seats are shared. Ask staff about access and photography. Museum tickets are separate.",
    evidence:
      "BnF distinguishes free use of the Oval Room from research access and museum visits. EA has not measured occupancy. The photograph shows the room in 2022.",
  },
  "stand-inside-the-room-that-holds-back-a-flood": {
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-02-28",
      accessUrl: "https://gaikaku.jp/course/",
      sources: [
        {
          title: "G-Cans: public course formats",
          url: "https://gaikaku.jp/course/",
          note: "Basic 55-minute Underground Temple route, distinct from catwalk and extended courses.",
        },
        {
          title: "G-Cans: individual booking and participation rules",
          url: "https://gaikaku.jp/information_list/1347/",
          note: "Booking window, stairs, age, Japanese guiding and operating restrictions.",
        },
      ],
    },
    access:
      "Choose the 55-minute Underground Temple course on the individual booking calendar. Reservations normally open a month ahead. Allow time to reach the site in Kasukabe and check for flood operations before setting out. No EA booking or transfer is included.",
  },
  "watch-a-small-house-change-shape": {
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-01-31",
      accessUrl: "https://www.soane.org/your-visit",
      sources: [
        {
          title: "Sir John Soane's Museum: your visit",
          url: "https://www.soane.org/your-visit",
          note: "Current free-entry pattern, opening, capacity and visitor rules.",
        },
        {
          title: "Sir John Soane's Museum: Drawing Office",
          url: "https://www.soane.org/drawing-office",
          note: "Separate restricted room and tour context, preventing overstatement of ordinary access.",
        },
      ],
    },
    access:
      "At 13 Lincoln’s Inn Fields, ordinary admission is free. The museum closes for conservation work from 4 through 12 January 2027. Outside that period, check the day’s hours and arrive well before last admission. No EA booking is needed.",
  },
  "begin-kabuki-with-a-single-act": {
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-01-31",
      accessUrl: "https://www.kabukiweb.net/about/ticket/single-act-tickets/",
      sources: [
        {
          title: "Kabukiweb: single-act tickets",
          url: "https://www.kabukiweb.net/about/ticket/single-act-tickets/",
          note: "Shochiku explains how single-act admission differs from a full programme.",
        },
        {
          title: "Shochiku: single-act ticket service",
          url: "https://www.e-tix.jp/shochiku_makumi/en/",
          note: "Authorised single-act ticket service for specific dates and times.",
        },
        {
          title: "Kabukiza Theatre · Current programmes",
          url: "https://www.kabukiweb.net/theatres/kabukiza/",
          note: "Monthly programmes and the single-act notice for the January 2027 season.",
        },
      ],
    },
    access:
      "Open the month’s Kabukiza programme and find the single-act notice. Check the start and finish of your act. Online sales normally open at noon in Japan the day before the performance. Follow the fourth-level entrance directions at the theatre.",
  },
  "follow-mastiha-back-to-the-tree": {
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-02-28",
      accessUrl: "https://www.piop.gr/en/diktuo-mouseion/chios-mastic-museum/",
      sources: [
        {
          title: "Piraeus Bank Group Cultural Foundation: Chios Mastic Museum",
          url: "https://www.piop.gr/en/diktuo-mouseion/chios-mastic-museum/",
          note: "Official current museum scope, location, permanent exhibition, outdoor plant encounter, machinery, access information and visitor-planning route.",
        },
        {
          title: "Visit Greece: Chios Mastic Museum",
          url: "https://www.visitgreece.gr/experiences/culture/museums/the-mastic-museum",
          note: "National visitor source confirming the museum's focus on the cultivation, production and cultural history of Chios mastiha.",
        },
      ],
    },
    access:
      "Choose a day other than Tuesday. The museum normally closes at 17:00 in winter and 18:00 in summer. Check holiday closures and arrange your return from southern Chios before travelling. Admission covers the museum and its exhibits, not a harvest or access to private groves.",
    evidence:
      "The museum foundation and Visit Greece describe the collection and the cultivation of mastiha. EA has not visited the groves. The photograph shows resin on the tree.",
  },
  "give-a-greenwich-village-jazz-set-your-full-attention": {
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-02-28",
      accessUrl: "https://villagevanguard.com/",
      sources: [
        {
          title: "Village Vanguard: current programme",
          url: "https://villagevanguard.com/",
          note: "Working venue and links to the actual artist calendar.",
        },
        {
          title: "Village Vanguard: FAQ",
          url: "https://villagevanguard.com/faq/",
          note: "Ages 15 and up. One drink per person, including soft drinks. Fifteen steps down to the club.",
        },
        {
          title: "Village Vanguard: official artist and ticket calendar",
          url: "https://vv.squadup.com/artists?direct=true",
          note: "Individual artists, dates and ticket availability for each set.",
        },
      ],
    },
    access:
      "Choose an artist and a set at 178 Seventh Avenue South. Book each set separately and arrive when doors open for yours. Seating is first come, first served. No EA booking.",
    evidence:
      "The club lists dated performances and links to ticket sales. Its FAQ covers the drink minimum and the stairs. EA has not attended a set or inspected the venue.",
  },
  "drift-through-melbourne-at-pole-length": {
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-02-28",
      accessUrl: "https://puntingonthelake.com.au/",
      sources: [
        {
          title: "Punting on the Lake: programme and conditions",
          url: "https://puntingonthelake.com.au/",
          note: "Thirty-minute passenger format, landing, seasonal closure and weather policy.",
        },
        {
          title: "City of Melbourne: Punting on the Lake",
          url: "https://whatson.melbourne.vic.gov.au/things-to-do/punting-on-the-lake",
          note: "Official city listing corroborating the actual garden activity and location.",
        },
      ],
    },
    access:
      "Book the 30-minute guided punt on Ornamental Lake. Head for the landing by the Terrace Restaurant inside the Royal Botanic Gardens. Check the forecast and confirm the departure before setting out.",
  },
  "give-one-cup-the-room-it-deserves": {
    guideReview: {
      basis: "public_sources",
      scope: "public_hospitality",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-02-28",
      accessUrl: "https://www.reachingoutvietnam.com/teahouse/the-teahouse/",
      sources: [
        {
          title: "Reaching Out: The Teahouse",
          url: "https://www.reachingoutvietnam.com/teahouse/the-teahouse/",
          note: "Operator description of tea service, quiet convention and setting.",
        },
        {
          title: "Reaching Out: group reservations",
          url: "https://reachingoutvietnam.com/teahouse/group-reservations/",
          note: "Separate arrangements for larger groups, distinct from an ordinary walk-in tea stop.",
        },
      ],
    },
    access:
      "Look for 131 Trần Phú in Hội An. Check opening hours before walking over. For a planned visit, choose the reservation form that matches your party size. The teahouse asks groups to keep to 15 guests at a time.",
  },
  "take-the-window-back-to-the-workbench": {
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-02-28",
      accessUrl: "https://muzeumwitrazu.pl/warsztaty-witrazowe/",
      sources: [
        {
          title: "Stained Glass Museum: stained-glass workshops",
          url: "https://muzeumwitrazu.pl/warsztaty-witrazowe/",
          note: "First-party description of the public two- and three-hour formats, making stages, English availability, protective equipment, take-home object and age 13 threshold.",
        },
        {
          title: "Stained Glass Museum: plan your visit",
          url: "https://muzeumwitrazu.pl/en/plan-your-visit/",
          note: "First-party distinction between individual workshops and guided-only museum admission, with the current booking route and visit conditions.",
        },
      ],
    },
    access:
      "Choose a stained-glass workshop ticket that includes the guided visit. Allow two or three hours according to the format. Confirm the language and group minimum with the museum. A standard tour ticket covers observation only.",
    evidence:
      "The museum describes the two workshop formats, tools, protective equipment and age limit. EA has not taken the class or inspected the studio.",
    responsibility:
      "For ages 13 and up. Ask about stairs, ventilation and any health restrictions before booking. Use the protective equipment and follow the artist’s instructions when cutting glass or soldering. Stay with the guide in working areas.",
  },
};
