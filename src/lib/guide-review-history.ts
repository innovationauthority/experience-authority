import type { GuideReview } from "./catalog";
/** Prior source reviews retained for historical eligibility checks, never a fallback for expired current evidence. */
export const guideReviewHistory: Record<string, GuideReview[]> = {
  "make-a-brussels-pause-out-of-a-portion-of-frites": [
    {
      basis: "public_sources",
      scope: "public_hospitality",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-21",
      reviewBy: "2027-01-18",
      accessUrl: "https://www.maisonantoine.be/index.php",
      sources: [
        {
          title: "Maison Antoine: location and opening",
          url: "https://www.maisonantoine.be/index.php",
          note: "Primary listing for the public Place Jourdan kiosk.",
        },
        {
          title: "Maison Antoine: family history",
          url: "https://maisonantoine.be/index.php/notre-histoire",
          note: "Operator account of the business from 1948. No comparative quality ranking is adopted.",
        },
      ],
    },
  ],
  "meet-lisbons-coast-on-a-surfboard": [
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-07",
      reviewBy: "2026-11-15",
      accessUrl:
        "https://carcavelossurfschool.com/surf-classes/surf-lessons-carcavelos/",
      sources: [
        {
          title: "Carcavelos Surf School: group lesson",
          url: "https://carcavelossurfschool.com/surf-classes/surf-lessons-carcavelos/",
          note: "Exact public group product, 90-minute duration, 12-plus age, equipment and cancellation terms.",
        },
        {
          title: "Carcavelos Surf School: school context",
          url: "https://carcavelossurfschool.com/about-us/",
          note: "Operator's institutional and instructor context, not independent safety assessment.",
        },
      ],
    },
  ],
  "read-care-in-sant-paus-courtyards": [
    {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-27",
      reviewBy: "2026-11-20",
      accessUrl: "https://santpaubarcelona.org/visita/visita-lliure/",
      sources: [
        {
          title: "Sant Pau: self-guided visit",
          url: "https://santpaubarcelona.org/visita/visita-lliure/",
          note: "Official mapped visitor route, duration and ticket access.",
        },
        {
          title: "Sant Pau: prepare your visit",
          url: "https://santpaubarcelona.org/en/prepara-la-teva-visita/",
          note: "Opening, address and current visitor conditions, separate from the route description.",
        },
      ],
    },
  ],
  "let-a-brush-meet-do-paper": [
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-27",
      reviewBy: "2026-11-20",
      accessUrl: "https://www.zoproject.com/service-page/calligraphy",
      sources: [
        {
          title: "Zó Project: Calligraphy",
          url: "https://www.zoproject.com/service-page/calligraphy",
          note: "Direct session length, materials, booking route and location options.",
        },
        {
          title: "Zó Project: about the paper and its makers",
          url: "https://www.zoproject.com/about-us",
          note: "The organisation's description of handmade dó paper and its cultural context.",
        },
      ],
    },
  ],
  "give-molten-glass-your-first-breath": [
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-27",
      reviewBy: "2026-11-20",
      accessUrl: "https://www.pragl.glass/cenik-a-rezervace",
      sources: [
        {
          title: "PRAGL: prices and reservations",
          url: "https://www.pragl.glass/cenik-a-rezervace",
          note: "Direct hot-shop format, duration, price, age guidance and collection terms.",
        },
        {
          title: "Prague City Tourism: PRAGL",
          url: "https://prague.eu/en/objevujte/pragl-prague-glass-experience/",
          note: "City tourism description and exact studio context.",
        },
      ],
    },
  ],
  "follow-the-building-around-the-music": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-27",
      "reviewBy": "2026-11-20",
      "accessUrl": "https://casadamusica.com/en/a-casa/guided-tours/",
      "sources": [
        {
          "title": "Casa da Música: guided tours",
          "url": "https://casadamusica.com/en/a-casa/guided-tours/",
          "note": "Direct duration, price, language and booking description."
        },
        {
          "title": "Casa da Música: open tours",
          "url": "https://casadamusica.com/en/a-casa/open-tours/",
          "note": "Separate open-visit format, preventing a false claim that every visit requires the same guide."
        }
      ]
    }
  ],
  "follow-kyotos-river-gorge-by-slow-train": [
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-21",
      reviewBy: "2026-11-21",
      accessUrl: "https://www.sagano-kanko.co.jp/en/train-info/",
      sources: [
        {
          title: "Sagano Scenic Railway: train information",
          url: "https://www.sagano-kanko.co.jp/en/train-info/",
          note: "Route, running times and date-specific operations.",
        },
        {
          title: "Sagano Scenic Railway: FAQ",
          url: "https://www.sagano-kanko.co.jp/en/faq/",
          note: "Separate one-way tickets, JR Pass exclusion, open car and station/wheelchair constraints.",
        },
      ],
    }
  ],
  "climb-a-buenos-aires-building-written-like-a-poem": [
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-21",
      reviewBy: "2026-11-21",
      accessUrl: "https://palaciobarolotours.com.ar/visitas-guiadas-diurnas/",
      sources: [
        {
          title: "Palacio Barolo Tours: daytime visits",
          url: "https://palaciobarolotours.com.ar/visitas-guiadas-diurnas/",
          note: "Bilingual tour, duration, fourteen elevator floors plus eight stair floors, balcony and weather warnings.",
        },
        {
          title: "Palacio Barolo: official building site",
          url: "https://palaciobarolo.com.ar/?lang=en",
          note: "Building identity and architectural context, separate from live ticket availability.",
        },
      ],
    }
  ],
  "stretch-the-dough-before-tasting-naples": [
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-21",
      reviewBy: "2026-11-21",
      accessUrl:
        "https://www.pizzanapoletana.org/en/pizzaiolo_napoletano_per_un_giorno",
      sources: [
        {
          title: "AVPN: Neapolitan Pizza Maker for one day",
          url: "https://www.pizzanapoletana.org/en/pizzaiolo_napoletano_per_un_giorno",
          note: "Specific amateur class, three-hour sequence, Italian/English, reservation and age-label discrepancy.",
        },
        {
          title: "AVPN: training courses and Naples school",
          url: "https://www.pizzanapoletana.org/en/corsi",
          note: "Distinguishes amateur and professional courses and confirms Via Capodimonte 19a.",
        },
      ],
    }
  ],
  "choose-lisbon-by-the-fish-inside-the-tin": [
    {
      basis: "public_sources",
      scope: "public_hospitality",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-21",
      reviewBy: "2026-11-21",
      accessUrl: "https://www.lojascomhistoria.pt/lojas/conserveira-de-lisboa",
      sources: [
        {
          title: "Lisbon Shops with History: Conserveira de Lisboa",
          url: "https://www.lojascomhistoria.pt/lojas/conserveira-de-lisboa",
          note: "Municipal record for this specific shop, its history, address and published hours. Operator website unavailable at check.",
        },
        {
          title: "ConVida: Conserveira de Lisboa",
          url: "https://convida.pt/lisboa/conserveira-de-lisboa/",
          note: "Independent current city-guide corroboration of the Bacalhoeiros shop, not verification of stock or food quality.",
        },
      ],
    }
  ],
  "give-a-prague-marionette-its-first-movement": [
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-21",
      reviewBy: "2026-11-21",
      accessUrl: "https://www.marionety.com/workshop/",
      sources: [
        {
          title: "Marionety Truhlář: small-marionette workshop",
          url: "https://www.marionety.com/workshop/",
          note: "Publicly indexed specific workshop, prepared components, three-to-four-hour duration and booking lead time. Direct automated request blocked.",
        },
        {
          title: "Prague City Tourism: Truhlář Marionettes",
          url: "https://prague.eu/en/objevujte/truhlar-marionettes/",
          note: "City-tourism corroboration, Boleslavská 11 and appointment-only access.",
        },
      ],
    }
  ],
  "read-melbourne-from-a-city-circle-tram": [
    {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-21",
      reviewBy: "2026-11-21",
      accessUrl: "https://transport.vic.gov.au/route/timetable/15834",
      sources: [
        {
          title: "Transport Victoria: 35 City Circle timetable",
          url: "https://transport.vic.gov.au/route/timetable/15834",
          note: "Current official Route 35 identity, timetable and service checking. Direct automated request blocked.",
        },
        {
          title: "Visit Melbourne: getting around",
          url: "https://www.visitmelbourne.com/Regions/Melbourne/practical-information/Getting-around.aspx",
          note: "Official Victoria tourism description of the free clockwise W-Class service and commentary. Publicly indexed source checked.",
        },
        {
          title: "Visit Victoria: public transport",
          url: "https://www.visitvictoria.com/practical-information/getting-here-and-around/public-transport",
          note: "Official visitor guidance explicitly states that the City Circle tram is not wheelchair accessible.",
        },
      ],
    }
  ],
  "look-out-from-inside-romes-city-wall": [
    {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-21",
      reviewBy: "2026-11-21",
      accessUrl:
        "https://www.museodellemuraroma.it/en/informazioni_pratiche/biglietti",
      sources: [
        {
          title: "Museo delle Mura: admission",
          url: "https://www.museodellemuraroma.it/en/informazioni_pratiche/biglietti",
          note: "Free-entry heading, capacity limits, notices and inconsistent generic group-ticket wording.",
        },
        {
          title: "Museo delle Mura: history",
          url: "https://museodellemuraroma.it/en/il_museo/storia",
          note: "Gate, later adaptations and establishment of the museum, not a promise of an unchanged ancient interior.",
        },
        {
          title: "Museo delle Mura: accessibility",
          url: "https://museodellemuraroma.it/en/node/1000031",
          note: "Stairs, lack of lift and separate arrangements for supported sensory visits.",
        },
      ],
    }
  ],
  "walk-into-lisbons-unheated-garden": [
    {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-21",
      reviewBy: "2026-11-21",
      accessUrl:
        "https://www.lisboa.pt/pontos-de-interesse/detalhe/estufa-fria-de-lisboa",
      sources: [
        {
          title: "Lisbon municipality: Estufa Fria",
          url: "https://www.lisboa.pt/pontos-de-interesse/detalhe/estufa-fria-de-lisboa",
          note: "Municipal identity, location, three named sections and Tuesday-to-Sunday access. Publicly indexed content checked after automated request blocked.",
        },
        {
          title: "Estufa Fria: official presentation leaflet",
          url: "https://estufafria.lisboa.pt/fileadmin/estufa_fria/explorar/FolhetoApresentacao_EstufaFriaLisboa.pdf",
          note: "Seasonal opening pattern, last admission and published holiday closures. Recheck current notices for exceptions.",
        },
      ],
    }
  ],
  "hear-ghent-played-from-above-the-square": [
    {
      basis: "public_sources",
      scope: "public_observation",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-21",
      reviewBy: "2026-11-21",
      accessUrl: "https://visit.gent.be/en/see-do/ghent-belfry",
      sources: [
        {
          title: "Visit Gent: Ghent Belfry",
          url: "https://visit.gent.be/en/see-do/ghent-belfry",
          note: "Current Sunday 11:00–12:00 live carillonneur listing, summer-only Saturday distinction and tower-access limitations.",
        },
        {
          title: "Ghent Historic Houses: the carillon",
          url: "https://historischehuizen.stad.gent/de/belfried/geschich-te-und-geschich-ten/das-carillon",
          note: "Municipal heritage context for the bells and mechanism, not confirmation of an individual future session.",
        },
      ],
    }
  ],
  "compose-a-berlin-scent-by-smelling-before-naming": [
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-21",
      reviewBy: "2026-11-21",
      accessUrl:
        "https://www.frau-tonis-parfum.com/shop/en/Fragrance-Workshop-1-pers-225.html",
      sources: [
        {
          title: "Frau Tonis: one-person fragrance workshop",
          url: "https://www.frau-tonis-parfum.com/shop/en/Fragrance-Workshop-1-pers-225.html",
          note: "Specific approximately one-hour product and fifty-millilitre composition.",
        },
        {
          title: "Frau Tonis: workshop FAQ",
          url: "https://www.frau-tonis-parfum.com/en/faq/",
          note: "House-fragrance combination, voucher-first booking and paid companions.",
        },
        {
          title: "Frau Tonis: appointment request",
          url: "https://www.frau-tonis-parfum.com/shop/termin-buchung/",
          note: "A request needs separate confirmation before the appointment is binding.",
        },
      ],
    }
  ],
  "lift-a-sheet-of-paper-from-a-taipei-rooftop-vat": [
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-21",
      reviewBy: "2026-11-21",
      accessUrl:
        "https://www.suhopaper.org.tw/index.php?route=information/information&information_id=98",
      sources: [
        {
          title: "Suho Paper Museum: making experience",
          url: "https://www.suhopaper.org.tw/index.php?route=information/information&information_id=98",
          note: "Fourth-floor making, forty-minute session, drying time, age, capacity and reservation conditions.",
        },
        {
          title: "Suho Paper Museum: current visitor information",
          url: "https://www.suhopaper.org.tw/index.php?route=information/information&information_id=88",
          note: "Opening days, 20 October to 1 November exhibition changes, companion admission and recording restrictions.",
        },
      ],
    }
  ],
  "walk-from-bondi-to-tamarama-with-time-to-look": [
    {
      basis: "public_sources",
      scope: "public_observation",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-21",
      reviewBy: "2026-11-21",
      accessUrl:
        "https://www.waverley.nsw.gov.au/recreation/parks_and_reserves/hunter_park",
      sources: [
        {
          title: "Waverley Council: Hunter Park",
          url: "https://www.waverley.nsw.gov.au/recreation/parks_and_reserves/hunter_park",
          note: "Official South Bondi location and public coastal-path approach, separate from pool admission.",
        },
        {
          title: "Waverley Council: North Bronte cliff remediation",
          url: "https://haveyoursay.waverley.nsw.gov.au/nth-bronte-cliff-remediation",
          note: "Continuing rockfall-related closures on the longer walk. The suggested outing is deliberately limited to Tamarama.",
        },
      ],
    }
  ],
  "step-off-madrids-timetable-at-chamberi": [
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-21",
      reviewBy: "2026-11-21",
      accessUrl: "https://museosmetromadrid.es/estacion-de-chamberi_0/",
      sources: [
        {
          title: "Museos Metro Madrid: Estación de Chamberí",
          url: "https://museosmetromadrid.es/estacion-de-chamberi_0/",
          note: "History, free reserved guided visit, approximate duration, opening pattern and reduced-mobility statement.",
        },
        {
          title: "Museos Metro Madrid: public heritage spaces",
          url: "https://museosmetromadrid.es/",
          note: "Official reservation route and distinction from the network's other visitable museums.",
        },
      ],
    }
  ],
  "give-kyoto-an-ordinary-bathhouse-evening": [
    {
      basis: "public_sources",
      scope: "public_hospitality",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-21",
      reviewBy: "2026-11-21",
      accessUrl: "https://1010.kyoto/spot/funaokaonsen/",
      sources: [
        {
          title: "Kyoto bathhouse union: Funaoka Onsen, Japanese listing",
          url: "https://1010.kyoto/spot/funaokaonsen/",
          note: "Current Japanese hours and Tuesday closure. Translated listings conflict and should not override confirmation.",
        },
        {
          title: "Kyoto bathhouse union: how to use a sentō",
          url: "https://1010.kyoto/how_to_use/",
          note: "Unclothed shared bathing, washing first, towels outside tubs and optional facility cautions.",
        },
        {
          title: "Kyoto City Tourism: Funaoka Onsen",
          url: "https://ja.kyoto.travel/tourism/single01.php?category_id=2&tourism_id=2483",
          note: "1923 founding and registered cultural-heritage context, not a construction date for every present building or current operating hours.",
        },
      ],
    }
  ],
  "let-a-paris-guinguette-open-the-evening": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-07",
      "reviewBy": "2026-11-10",
      "accessUrl": "https://rosabonheur.fr/lieu/rosa-bonheur-buttes-chaumont/",
      "sources": [
        {
          "title": "Rosa Bonheur: Buttes-Chaumont",
          "url": "https://rosabonheur.fr/lieu/rosa-bonheur-buttes-chaumont/",
          "note": "Specific venue, current opening pattern, no-reservation policy and programme links."
        },
        {
          "title": "Rosa Bonheur: Comme à la Maison",
          "url": "https://rosabonheur.fr/events/event/comme-a-la-maison/",
          "note": "Identifiable public dance gathering. Dates and special-entry conditions can change."
        }
      ]
    },
  ],
  "let-a-bywater-backyard-set-the-evening": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-07",
      "reviewBy": "2026-11-10",
      "accessUrl": "https://www.bacchanalwine.com/music",
      "sources": [
        {
          "title": "Bacchanal: music programme",
          "url": "https://www.bacchanalwine.com/music",
          "note": "Venue's changing music calendar. Confirm the current set before travelling."
        },
        {
          "title": "Bacchanal: visitor FAQ",
          "url": "https://www.bacchanalwine.com/faq",
          "note": "Strict 21-plus entry, accepted ID, first-come seating, weather alternatives and non-alcoholic options."
        }
      ]
    },
  ],
  "stand-inside-the-room-that-holds-back-a-flood": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-07",
      "reviewBy": "2026-11-10",
      "accessUrl": "https://gaikaku.jp/course/",
      "sources": [
        {
          "title": "G-Cans: public course formats",
          "url": "https://gaikaku.jp/course/",
          "note": "Basic 55-minute Underground Temple route, distinct from catwalk and extended courses."
        },
        {
          "title": "G-Cans: individual booking and participation rules",
          "url": "https://gaikaku.jp/information_list/1347/",
          "note": "Booking window, stairs, age, Japanese guiding and operating restrictions."
        }
      ]
    },
  ],
  "follow-the-mustard-seed-through-beaune": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-07",
      "reviewBy": "2026-11-10",
      "accessUrl": "https://www.fallot.com/en/parcours-de-visites/parcours-sensations-fortes/",
      "sources": [
        {
          "title": "Fallot: Sensations Fortes production tour",
          "url": "https://www.fallot.com/en/parcours-de-visites/parcours-sensations-fortes/",
          "note": "Official production route, individual access and languages. Some displayed tariffs are dated 2025."
        },
        {
          "title": "Fallot: visitor routes",
          "url": "https://www.fallot.com/en/parcours-de-visites/",
          "note": "Distinguishes the two formats and describes tasting after the visit."
        },
        {
          "title": "Beaune Tourism: Sensations Fortes",
          "url": "https://www.beaune-tourisme.fr/fr/profiter/patrimoine-et-culture-savoirfaire/la-moutarderie-fallot-sensations-fortes-beaune-fr-3860799/",
          "note": "2026 duration, address and the limited June to September English tour schedule."
        }
      ]
    },
  ],
  "hear-a-nashville-song-with-its-writer-in-the-room": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-14",
      "reviewBy": "2026-11-10",
      "accessUrl": "https://www.countrymusichalloffame.org/experiences/public-programming",
      "sources": [
        {
          "title": "Country Music Hall of Fame: public programmes",
          "url": "https://www.countrymusichalloffame.org/experiences/public-programming",
          "note": "Recurring Songwriter Session role and audience questions. Current closure and traffic notices."
        },
        {
          "title": "Songwriter Session: 17 October 2026",
          "url": "https://www.countrymusichalloffame.org/calendar/songwriter-session-jack-schneider-2",
          "note": "Upcoming dated public session. Museum admission and a separate programme ticket are specified. Lineup is not an evergreen promise."
        },
        {
          "title": "Museum: full programme-pass policy",
          "url": "https://countrymusichalloffame.org/plan-your-visit/museum-policies-faq/full-program-pass-policy",
          "note": "Limited seating and default pass arrangements. Event-specific ticket instructions can supersede them."
        }
      ]
    },
  ],
  "cycle-the-runway-that-became-a-berlin-park": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-14",
      "reviewBy": "2026-11-10",
      "accessUrl": "https://www.tempelhoferfeld.de/en/service-infos/plan-your-visit/",
      "sources": [
        {
          "title": "Tempelhofer Feld: plan your visit",
          "url": "https://www.tempelhoferfeld.de/en/service-infos/plan-your-visit/",
          "note": "Public entrances, free admission, seasonal hours and protected areas."
        },
        {
          "title": "Tempelhofer Feld: sports",
          "url": "https://www.tempelhoferfeld.de/en/discoveries-experiences/sports/",
          "note": "Paved cycling space, slower users' priority and a separately operated rental."
        }
      ]
    },
  ],
  "choose-a-concert-inside-budapests-music-academy": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-17",
      "reviewBy": "2026-11-10",
      "accessUrl": "https://concert.lisztacademy.hu/programs/",
      "sources": [
        {
          "title": "Liszt Academy: current public concert calendar",
          "url": "https://concert.lisztacademy.hu/programs/",
          "note": "October 2026 performances, distinct venues and ticket or sold-out states."
        },
        {
          "title": "Liszt Academy: ticket information",
          "url": "https://concert.lisztacademy.hu/ticket-information",
          "note": "Online purchases, box office, organiser differences and accessible-seat arrangements."
        }
      ]
    },
  ],
  "bind-five-ways-of-holding-a-page": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-17",
      "reviewBy": "2026-11-10",
      "accessUrl": "https://londonbookarts.org/collections/workshops/products/introduction-to-bookbinding-three-day-foundation-02-04-december-2026",
      "sources": [
        {
          "title": "LCBA: December three-day foundation",
          "url": "https://londonbookarts.org/collections/workshops/products/introduction-to-bookbinding-three-day-foundation-02-04-december-2026",
          "note": "Dated beginner course, structures, teaching hours, accessibility and cancellation terms."
        },
        {
          "title": "LCBA: workshop availability",
          "url": "https://londonbookarts.org/collections/workshops",
          "note": "Public collection showed two places on this course, unlike several sold-out November options."
        },
        {
          "title": "LCBA: about the studio",
          "url": "https://londonbookarts.org/pages/about",
          "note": "Artist-run studio and east London print-industry context."
        }
      ]
    },
  ],
  "hear-the-room-you-came-to-see-in-porto": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-11-10",
      "accessUrl": "https://casadamusica.com/agenda/",
      "sources": [
        {
          "title": "Casa da Música: current agenda",
          "url": "https://casadamusica.com/agenda/",
          "note": "Forthcoming concerts, rooms and different public formats checked. Examples include 23 and 24 October, not a fixed evergreen programme."
        },
        {
          "title": "Casa da Música: English programme overview",
          "url": "https://casadamusica.com/en/",
          "note": "Current concerts distinct from architectural visits. No claim of independent performance review."
        }
      ]
    },
  ],
  "let-a-lapa-samba-room-set-the-evening": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-11-10",
      "accessUrl": "https://www.barcariocadagema.com.br/shows",
      "sources": [
        {
          "title": "Carioca da Gema: current show calendar",
          "url": "https://www.barcariocadagema.com.br/shows",
          "note": "Current Portuguese October programmes, distinct from older homepage and English listings. Availability remains date-specific."
        },
        {
          "title": "Riotur: Família Moadir at Carioca da Gema",
          "url": "https://riotur.rio/evento/familia-moadir/",
          "note": "City tourism corroborates the samba venue and Avenida Mem de Sá address. Its undated event description is context, not the current calendar."
        }
      ]
    },
  ],
  "watch-a-sardana-circle-form-outside-barcelonas-cathedral": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-11-08",
      "accessUrl": "https://acfbarcelona.cat/comunicat-ballades-de-sardanes/",
      "sources": [
        {
          "title": "ACFB: 2026 cathedral ballades announcement",
          "url": "https://acfbarcelona.cat/comunicat-ballades-de-sardanes/",
          "note": "Current organiser announcement, free public cycle and closing double ballada on 8 November at 10:45."
        },
        {
          "title": "SomSardana: current federation agenda",
          "url": "https://app.somsardana.cat/",
          "note": "Upcoming 24 October 2026, 17:00, Pla de la Catedral. Other Barcelona locations are not interchangeable."
        }
      ]
    },
  ],
  "give-amsterdam-a-seat-beside-the-jazz-stage": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-11-04",
      "accessUrl": "https://www.bimhuis.nl/en/calendar",
      "sources": [
        {
          "title": "BIMHUIS: live calendar",
          "url": "https://www.bimhuis.nl/en/calendar",
          "note": "Current October and November 2026 concerts, individual ticket routes and the separate café jam."
        },
        {
          "title": "BIMHUIS: frequently asked questions",
          "url": "https://www.bimhuis.nl/en/plan-your-visit/faq/",
          "note": "Cashless payments, event ticketing and café access, with event-specific checks still needed."
        },
        {
          "title": "BIMHUIS: accessibility",
          "url": "https://www.bimhuis.nl/en/plan-your-visit/accessibility/",
          "note": "Official route, seating and assistance arrangements rather than assumed universal access."
        }
      ]
    }
  ],
  "give-lunch-half-an-hour-of-listening": [
  {
    "basis": "public_sources",
    "scope": "public_programme",
    "requiresSpecialPermission": false,
    "checkedOn": "2026-09-25",
    "reviewBy": "2026-10-09",
    "accessUrl": "https://www.concertgebouw.nl/lunchconcerten",
    "sources": [
      {
        "title": "Concertgebouw: lunchtime concerts",
        "url": "https://www.concertgebouw.nl/lunchconcerten",
        "note": "Primary dated programme, performance versus rehearsal, ticket-release dates and duration."
      },
      {
        "title": "Concertgebouw: visitor questions",
        "url": "https://www.concertgebouw.nl/veelgestelde-vragen",
        "note": "Official route to current audience, accessibility, age, recording and ticket-charge policies. Individual event conditions still apply."
      }
    ]
  }
],

  "swim-a-sydney-harbour-length": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-17",
      "reviewBy": "2026-11-01",
      "accessUrl": "https://www.northsydney.nsw.gov.au/directory-record/1523/maccallum-pool",
      "sources": [
        {
          "title": "North Sydney Council: Maccallum Pool",
          "url": "https://www.northsydney.nsw.gov.au/directory-record/1523/maccallum-pool",
          "note": "Rechecked 17 October: currently open, with cleaning closures on 21 to 22 and 29 to 30 October. Gate notices remain authoritative."
        },
        {
          "title": "Destination NSW: Maccallum Pool",
          "url": "https://www.sydney.com/destinations/sydney/sydney-north/mosman/attractions/maccallum-pool",
          "note": "State tourism listing for the exact public pool and Cremorne Point setting."
        }
      ]
    }
  ],
  "make-room-for-a-cape-town-jazz-set": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-17",
      "reviewBy": "2026-11-01",
      "accessUrl": "https://theathletic.co.za/",
      "sources": [
        {
          "title": "Athletic Club & Social: official venue and music contact",
          "url": "https://theathletic.co.za/",
          "note": "Current venue, address, jazz contact and official ticket links. General opening-time blocks conflict."
        },
        {
          "title": "Cape Town Tourism: live jazz venues",
          "url": "https://www.capetown.travel/where-to-see-live-jazz-in-cape-town/",
          "note": "2026 city-tourism account of local jazz context and the venue's programme, with weekly confirmation required."
        },
        {
          "title": "GetOutIn: current Athletic Club event listing",
          "url": "https://www.getoutin.co.za/events/freed-friends-in-capetown",
          "note": "Local listing for 21 October 2026 corroborates current public music activity. Artist, admission and conflicting age shorthand still require direct operator confirmation."
        }
      ]
    }
  ],
  "let-an-archive-film-interrupt-a-dublin-lunchtime": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2026-11-09",
      "accessUrl": "https://ifi.ie/whats-on",
      "sources": [
        {
          "title": "IFI: Archive at Lunchtime",
          "url": "https://ifi.ie/irish-film-directory/archive-at-lunchtime",
          "note": "Standing monthly series and box-office ticket conditions."
        },
        {
          "title": "IFI: current screenings",
          "url": "https://ifi.ie/whats-on",
          "note": "Current screening and ticket calendar. Check your chosen date."
        },
        {
          "title": "IFI: 9 November screenings",
          "url": "https://ifi.ie/whats-on?date=2026-11-09",
          "note": "The 9 November calendar lists the Gallic Games Programme 2 at 12:40."
        },
        {
          "title": "IFI: accessible cinema",
          "url": "https://ifi.ie/about-ifi/accessible-cinema",
          "note": "Venue guidance for accessible cinema and booking."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-10-27",
      "accessUrl": "https://ifi.ie/irish-film-directory/archive-at-lunchtime",
      "sources": [
        {
          "title": "IFI: Archive at Lunchtime",
          "url": "https://ifi.ie/irish-film-directory/archive-at-lunchtime",
          "note": "Standing series, thematic programmes, free box-office tickets and possible online booking charge."
        },
        {
          "title": "IFI: October 2026 Archive at Lunchtime Programme 2",
          "url": "https://ifi.ie/films/archive-at-lunchtime-october-2026-programme-2",
          "note": "Actual 21 and 26 October sessions at different times, with a twenty-six-minute duration. Not a guarantee of next month's programme."
        },
        {
          "title": "IFI: accessible cinema",
          "url": "https://ifi.ie/about-ifi/accessible-cinema",
          "note": "Official access and booking information, distinct from a guarantee that every session has every access format."
        }
      ]
    }
  ],
  "watch-mexicos-regional-dances-share-one-stage": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-10-31",
      "accessUrl": "https://inba.gob.mx/actividad/18495/ballet-folklorico-de-mexico-de-amalia-hernandez",
      "sources": [
        {
          "title": "INBAL: Ballet Folklórico October programme",
          "url": "https://inba.gob.mx/actividad/18495/ballet-folklorico-de-mexico-de-amalia-hernandez",
          "note": "Current Bellas Artes dates including 21, 25 and 28 October, with programme-change notice."
        },
        {
          "title": "Ticketmaster México: dated October performances",
          "url": "https://www.ticketmaster.com.mx/ballet-folklorico-de-mexico-de-amalia-boletos/artist/803500?endDate=2026-10-31&startDate=2026-10-01",
          "note": "Independent ticketing corroboration of the institution's dates and separate venues. No purchase or seat hold."
        },
        {
          "title": "Ballet Folklórico de México: official company",
          "url": "https://balletfolkloricodemexico.com.mx/",
          "note": "Company context only. Its older presentation page is not evidence of a current performance."
        }
      ]
    }
  ],
  "follow-the-hands-conducting-buenos-aires": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-11-03",
      "accessUrl": "https://www.labombadetiempo.com/",
      "sources": [
        {
          "title": "La Bomba de Tiempo: current dates",
          "url": "https://www.labombadetiempo.com/",
          "note": "26 October 2026 Lunes Bomba listed as forthcoming, with adult admission distinguished from overseas dates."
        },
        {
          "title": "La Bomba de Tiempo: Lunes Bomba",
          "url": "https://www.labombadetiempo.com/lunes-bomba/",
          "note": "Venue, seasonal spaces and public ticket route, not a traditional ceremony or musical training."
        },
        {
          "title": "Tickets Konex: La Bomba de Tiempo",
          "url": "https://entradas.cckonex.org/event/la-bomba-de-tiempo-2026",
          "note": "Official event conditions and age restrictions read. Embedded error and anti-abuse messages do not establish a completed booking or remaining seats."
        }
      ]
    }
  ],
  "read-athens-through-a-building-and-its-park": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-17",
      "reviewBy": "2026-10-30",
      "accessUrl": "https://www.ticketservices.gr/event/snfcc-guided-tours/?lang=en",
      "sources": [
        {
          "title": "SNFCC: authorised 2026 guided-tour booking",
          "url": "https://www.ticketservices.gr/event/snfcc-guided-tours/?lang=en",
          "note": "Current paid format, October dates, languages, route, advance booking and space restrictions."
        },
        {
          "title": "SNFCC: official cultural centre",
          "url": "https://www.snfcc.org/",
          "note": "Institutional identity, facilities and current visitor information, not independent sustainability validation."
        }
      ]
    }
  ],
  "hear-the-song-behind-a-familiar-naples-refrain": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-17",
      "reviewBy": "2026-10-31",
      "accessUrl": "https://www.napulitanata.com/it/spettacolo/",
      "sources": [
        {
          "title": "Napulitanata: the concert format",
          "url": "https://www.napulitanata.com/it/spettacolo/",
          "note": "Voice and instruments, repertoire and approximate one-hour format."
        },
        {
          "title": "Napulitanata: current reservations",
          "url": "https://www.napulitanata.com/it/prenotazioni/",
          "note": "Future October 2026 dates, sold-out notices and compulsory public registration and booking."
        }
      ]
    }
  ],
  "ride-new-yorks-island-without-the-traffic": [
    {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-11-04",
      reviewBy: "2026-11-25",
      accessUrl: "https://www.govisland.com/things-to-do/recreation/citi-bike",
      sources: [
        {
          title: "Governors Island: cycling and Citi Bike",
          url: "https://www.govisland.com/things-to-do/recreation/citi-bike",
          note: "The Trust lists car-free paths, docking points and bicycle options.",
        },
        {
          title: "Governors Island: current visitor information",
          url: "https://www.govisland.com/plan-your-visit",
          note: "The Trust lists winter hours, the Manhattan ferry from 10 South Street and a separate route to NYC Ferry information.",
        },
      ],
    },
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-14",
      "reviewBy": "2026-10-31",
      "accessUrl": "https://www.govisland.com/things-to-do/recreation/citi-bike",
      "sources": [
        {
          "title": "Governors Island: cycling and Citi Bike",
          "url": "https://www.govisland.com/things-to-do/recreation/citi-bike",
          "note": "Seven-mile public cycling network, bicycle docks and separately operated rental options."
        },
        {
          "title": "Governors Island: current visitor information",
          "url": "https://www.govisland.com/plan-your-visit",
          "note": "Fall hours, ferry season, accessibility and current Fort Jay and kayak-dock limitations."
        }
      ]
    }
  ],
  "give-dublin-a-glasshouse-paced-morning": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-14",
      "reviewBy": "2026-10-31",
      "accessUrl": "https://heritageireland.ie/visit/places-to-visit/national-botanic-garden/",
      "sources": [
        {
          "title": "Heritage Ireland: National Botanic Gardens",
          "url": "https://heritageireland.ie/visit/places-to-visit/national-botanic-garden/",
          "note": "OPW public access, glasshouses, seasonal hours and visitor restrictions."
        },
        {
          "title": "Heritage Ireland: conservation and research",
          "url": "https://heritageireland.ie/learn/conservation-research/what-we-do/",
          "note": "OPW collection and conservation context, not a guarantee about a particular glasshouse's opening."
        }
      ]
    }
  ],
  "taste-york-before-decorating-the-chocolate": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-07",
      "reviewBy": "2026-10-20",
      "accessUrl": "https://www.yorkschocolatestory.com/whats-on/classic-guided-tour/",
      "sources": [
        {
          "title": "York's Chocolate Story: Classic Guided Tour",
          "url": "https://www.yorkschocolatestory.com/whats-on/classic-guided-tour/",
          "note": "2026 programme, duration, included activity and September to October refurbishment notice."
        },
        {
          "title": "Visit York: York's Chocolate Story",
          "url": "https://visityork.org/business-directory/yorks-chocolate-story",
          "note": "Official city tourism listing and visitor context, not an independent tasting review."
        }
      ]
    }
  ],
  "follow-amsterdams-winter-ice-loop": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-07",
      "reviewBy": "2026-10-18",
      "accessUrl": "https://www.jaapeden.nl/praktische-informatie/openingstijden/",
      "sources": [
        {
          "title": "Jaap Eden: season and public opening times",
          "url": "https://www.jaapeden.nl/praktische-informatie/openingstijden/",
          "note": "2026 to 2027 outdoor season, public-session interruptions and web-shop timetable."
        },
        {
          "title": "Jaap Eden: rink rules",
          "url": "https://www.jaapeden.nl/praktische-informatie/huisregels/",
          "note": "Mandatory gloves, recommended helmet, lane etiquette and direction changes."
        },
        {
          "title": "Jaap Eden: frequently asked questions",
          "url": "https://www.jaapeden.nl/praktische-informatie/veelgesteldevragen/",
          "note": "Rental provider and practical distinctions between public skating and lessons."
        }
      ]
    }
  ],
  "follow-the-forest-water-to-balcoes": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-27",
      "reviewBy": "2026-10-15",
      "accessUrl": "https://www.visitmadeira.com/en/what-to-do/nature-seekers/activities/hiking/pr-11-vereda-dos-balcoes/",
      "sources": [
        {
          "title": "Visit Madeira: PR11 Vereda dos Balcões",
          "url": "https://www.visitmadeira.com/en/what-to-do/nature-seekers/activities/hiking/pr-11-vereda-dos-balcoes/",
          "note": "Official route, distance, current status, difficulty and visitor fee."
        },
        {
          "title": "SIMplifica Madeira",
          "url": "https://simplifica.madeira.gov.pt/",
          "note": "Regional public portal for current trail access and payment rules."
        }
      ]
    }
  ],
  "read-seville-from-paddle-height": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-27",
      "reviewBy": "2026-10-20",
      "accessUrl": "https://kayaksevilla.com/",
      "sources": [
        {
          "title": "Kayak Sevilla: guided city tour",
          "url": "https://kayaksevilla.com/",
          "note": "Current tour types, kayak option, booking sequence, equipment and language statement."
        },
        {
          "title": "Kayak Sevilla: contact and launch",
          "url": "https://kayaksevilla.com/contacto/",
          "note": "Current launch area and direct contact route for confirming the booked duration."
        }
      ]
    }
  ],
  "watch-valencia-settle-water-in-public": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-27",
      "reviewBy": "2026-10-20",
      "accessUrl": "https://tribunaldelasaguas.org/visitas-al-tribunal/",
      "sources": [
        {
          "title": "Tribunal de les Aigües: public visits",
          "url": "https://tribunaldelasaguas.org/visitas-al-tribunal/",
          "note": "Public observation rules, normal time, place and holiday exception."
        },
        {
          "title": "UNESCO: Irrigators' tribunals",
          "url": "https://ich.unesco.org/en/RL/irrigators-tribunals-of-the-spanish-mediterranean-coast-the-council-of-wise-men-of-the-plain-of-murcia-and-the-water-tribunal-of-the-plain-of-valencia-00171",
          "note": "Independent heritage context for the continuing water courts."
        }
      ]
    }
  ],
  "leave-space-for-a-free-concourse-set": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-27",
      "reviewBy": "2026-10-07",
      "accessUrl": "https://www.esplanade.com/whats-on",
      "sources": [
        {
          "title": "Esplanade: What's On",
          "url": "https://www.esplanade.com/whats-on",
          "note": "Changing current calendar and free-performance discovery route."
        },
        {
          "title": "Esplanade: KotoKottoN",
          "url": "https://www.esplanade.com/whats-on/festivals-and-series/crossing-borders/2026/kotokotton",
          "note": "Dated example of free Concourse set, with time and duration. Recheck after the event."
        }
      ]
    }
  ],
  "paddle-below-waterlands-low-bridges": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-25",
      "reviewBy": "2026-10-25",
      "accessUrl": "https://www.wetlandssafari.nl/nl/english/2025-2/",
      "sources": [
        {
          "title": "Wetlands Safari: Fresh Air canoe tour",
          "url": "https://www.wetlandssafari.nl/nl/english/2025-2/",
          "note": "Current two-hour programme, Watergang meeting address, age and departure pattern."
        },
        {
          "title": "Wetlands Safari: questions and requirements",
          "url": "https://www.wetlandssafari.nl/nl/english/tourinformatie/faq/",
          "note": "Fitness, low bridges, weather and the distinction between guided tours and independent hire."
        }
      ]
    }
  ],
  "join-vancouvers-edges-by-bicycle": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-25",
      "reviewBy": "2026-10-25",
      "accessUrl": "https://cyclevancouver.com/bike-tours/the-grand-tour/",
      "sources": [
        {
          "title": "Cycle City: Vancouver Grand Tour",
          "url": "https://cyclevancouver.com/bike-tours/the-grand-tour/",
          "note": "Specific public tour, route, duration, distance, equipment and meeting instructions."
        },
        {
          "title": "Cycle City: visitor questions",
          "url": "https://cyclevancouver.com/about/faqs/",
          "note": "Advance booking, weather, bike fit and distinction between tour and rental addresses."
        }
      ]
    }
  ],
  "see-table-mountain-from-a-kayak": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-25",
      "reviewBy": "2026-10-25",
      "accessUrl": "https://kayakadventures.capetown/cape-town-kayaking",
      "sources": [
        {
          "title": "Kayak Adventures: Cape Town kayaking",
          "url": "https://kayakadventures.capetown/cape-town-kayaking",
          "note": "Cape Town programme, duration, launch and exact meeting instructions."
        },
        {
          "title": "Kayak Adventures: participation questions",
          "url": "https://kayakadventures.capetown/faqs",
          "note": "Age, weight, equipment and weather boundaries. Promotional safety language is not adopted as an EA assessment."
        }
      ]
    }
  ],
  "let-oslos-waterline-set-a-slower-pace": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-25",
      "reviewBy": "2026-10-25",
      "accessUrl": "https://koknorge.no/en/sauna-experiences/shared-sauna/",
      "sources": [
        {
          "title": "KOK: shared sauna",
          "url": "https://koknorge.no/en/sauna-experiences/shared-sauna/",
          "note": "Individual shared-session access, duration, locations and distinction from a cruise."
        },
        {
          "title": "KOK: questions and answers",
          "url": "https://koknorge.no/en/questions-and-answers-2/",
          "note": "Supervision, equipment, changing, weather and conduct conditions. Health claims are not adopted."
        }
      ]
    }
  ],
  "let-the-caller-bring-you-into-the-dance": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-25",
      "reviewBy": "2026-10-25",
      "accessUrl": "https://www.sloansglasgow.co.uk/ceilidh",
      "sources": [
        {
          "title": "Sloans: Friday Night Ceilidh",
          "url": "https://www.sloansglasgow.co.uk/ceilidh",
          "note": "Public Friday format, live band, instruction, minimum age and ticket options."
        },
        {
          "title": "Sloans: ceilidh tickets",
          "url": "https://www.sloansglasgow.co.uk/book-ceilidh-tickets",
          "note": "Current booking route, 8.30pm start, venue address and card-only policy."
        }
      ]
    }
  ],
  "begin-kabuki-with-a-single-act": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-25",
      "reviewBy": "2026-10-09",
      "accessUrl": "https://www.kabukiweb.net/about/ticket/single-act-tickets/",
      "sources": [
        {
          "title": "Kabukiweb: single-act tickets",
          "url": "https://www.kabukiweb.net/about/ticket/single-act-tickets/",
          "note": "Primary explanation of the single-act system and links to current monthly notices."
        },
        {
          "title": "Shochiku: single-act ticket service",
          "url": "https://www.e-tix.jp/shochiku_makumi/en/",
          "note": "Ticket-release timing, dedicated seating, monthly conditions and caption-device limits."
        },
        {
          "title": "Kabukiweb: Kabukiza",
          "url": "https://www.kabukiweb.net/theatres/kabukiza/",
          "note": "Theatre location and programme context, not a guarantee of any particular act."
        }
      ]
    }
  ],
  "shape-a-cup-without-a-wheel": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-24",
      "reviewBy": "2026-10-24",
      "accessUrl": "https://www.puraceramica.pt/en/whats-on.html",
      "sources": [
        {
          "title": "PURACERÂMICA: current workshop calendar",
          "url": "https://www.puraceramica.pt/en/whats-on.html",
          "note": "Live dated handbuilding sessions. Takes precedence over older dates on the course description."
        },
        {
          "title": "PURACERÂMICA: handbuilding",
          "url": "https://www.puraceramica.pt/en/handbuilding-workshop.html",
          "note": "Technique, English, age, duration, group size, included firing and collection delay."
        }
      ]
    }
  ],
  "learn-to-read-the-water-before-standing": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-24",
      "reviewBy": "2026-10-08",
      "accessUrl": "https://manlysurfschool.com/lessons/adult-group-lesson/",
      "sources": [
        {
          "title": "Manly Surf School: adult group lessons",
          "url": "https://manlysurfschool.com/lessons/adult-group-lesson/",
          "note": "Duration, equipment, age boundary, tides and session distinctions."
        },
        {
          "title": "Manly Surf School: current booking notice",
          "url": "https://manlysurfschool.com/",
          "note": "Temporary phone/email booking instruction takes precedence over older embedded online-booking text."
        }
      ]
    }
  ],
  "ride-between-buenos-aires-city-stories": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-24",
      "reviewBy": "2026-10-24",
      "accessUrl": "https://buenosairesbiketours.com/book-now/",
      "sources": [
        {
          "title": "BA Bikes: South Circuit booking",
          "url": "https://buenosairesbiketours.com/book-now/",
          "note": "Current tour, neighbourhood route, departure and duration."
        },
        {
          "title": "BA Bikes: practical questions",
          "url": "https://buenosairesbiketours.com/faqs/",
          "note": "Reservation, language, equipment and weather information. Published meeting addresses conflict, so confirmation is necessary."
        }
      ]
    }
  ],
  "swim-a-london-length-under-open-sky": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-24",
      "reviewBy": "2026-10-24",
      "accessUrl": "https://www.cityoflondon.gov.uk/things-to-do/green-spaces/hampstead-heath/where-to-go-at-hampstead-heath/parliament-hill-lido",
      "sources": [
        {
          "title": "City of London: Parliament Hill Lido",
          "url": "https://www.cityoflondon.gov.uk/things-to-do/green-spaces/hampstead-heath/where-to-go-at-hampstead-heath/parliament-hill-lido",
          "note": "Responsible operator's live session, temperature, safety, payment and access information."
        },
        {
          "title": "Parliament Hill Lido Users' Group",
          "url": "https://parliamenthilllido.org/",
          "note": "Community context. Operator notices take precedence for all practical decisions."
        }
      ]
    }
  ],
  "watch-a-story-travel-through-a-gesture": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-24",
      "reviewBy": "2026-10-24",
      "accessUrl": "https://salachalermkrung.com/?c=news&cid=90&m=detail",
      "sources": [
        {
          "title": "Sala Chalermkrung: visitor performance",
          "url": "https://salachalermkrung.com/?c=news&cid=90&m=detail",
          "note": "Thai and English descriptions, mixed programme, performance times, subtitles and ticket entitlement."
        },
        {
          "title": "The Grand Palace: official visitor programme",
          "url": "https://www.royalgrandpalace.th/en/home",
          "note": "Official connection to the khon performance offer. Confirm validity before relying on inclusion."
        }
      ]
    }
  ],
  "hear-the-band-without-a-screen-between-you": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-24",
      "reviewBy": "2026-10-24",
      "accessUrl": "https://www.preservationhall.com/calendar/",
      "sources": [
        {
          "title": "Preservation Hall: live calendar",
          "url": "https://www.preservationhall.com/calendar/",
          "note": "Current dates, ensembles and direct ticket availability."
        },
        {
          "title": "Preservation Hall: visitor questions",
          "url": "https://www.preservationhall.com/faq/",
          "note": "Duration, current check-in, age, recording and ticket rules."
        }
      ]
    }
  ],
  "give-helsinki-time-between-the-heat": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-23",
      "reviewBy": "2026-10-03",
      "accessUrl": "https://www.loylyhelsinki.fi/en/public-sauna",
      "sources": [
        {
          "title": "Löyly: public sauna",
          "url": "https://www.loylyhelsinki.fi/en/public-sauna",
          "note": "Primary session duration, mixed-sauna swimwear, age accompaniment, equipment and reservation route."
        },
        {
          "title": "Löyly: information",
          "url": "https://www.loylyhelsinki.fi/en/info",
          "note": "Current practical information, including the announced 4 to 7 October closure and 8 October reopening."
        },
        {
          "title": "MyHelsinki: Löyly",
          "url": "https://www.myhelsinki.fi/fi/places/loyly-2/",
          "note": "Official city context for the shoreline sauna and architecture. Not a replacement for current operator notices."
        }
      ]
    }
  ],
  "follow-the-festa-through-the-streets": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-12",
      "reviewBy": "2026-10-04",
      "accessUrl": "https://www.visitmalta.com/en/events-in-malta-and-gozo/",
      "sources": [
        {
          "title": "Visit Malta: events in Malta and Gozo",
          "url": "https://www.visitmalta.com/en/events-in-malta-and-gozo/",
          "note": "Official destination calendar with current public village-feast listings. Each event page and local programme should be rechecked before travel."
        },
        {
          "title": "Archdiocese of Malta: feasts in Malta and Gozo in 2026",
          "url": "https://church.mt/feasts-in-malta-and-gozo-in-2026/",
          "note": "Current dated parish feast calendar for Malta and Gozo, useful for selecting one place and confirming the religious context."
        },
        {
          "title": "UNESCO: Maltese village festa",
          "url": "https://ich.unesco.org/en/RL/maltese-village-festa-an-annual-community-celebration-01871",
          "note": "Cultural context for the annual community practice, preparation, procession, bands, fireworks and food. It is not a live access calendar."
        }
      ]
    }
  ],
  "let-edinburgh-tell-you-a-story-out-loud": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-10-31",
      "accessUrl": "https://www.sisf.org.uk/news-post/newsid/27174-scottish-international-storytelling-festival-2026-tickets-on-sale/",
      "sources": [
        {
          "title": "SISF: 2026 tickets and festival announcement",
          "url": "https://www.sisf.org.uk/news-post/newsid/27174-scottish-international-storytelling-festival-2026-tickets-on-sale/",
          "note": "21 to 31 October 2026 dates and Bird and Beast theme."
        },
        {
          "title": "Scottish Storytelling Centre: current programme",
          "url": "https://www.scottishstorytellingcentre.com/",
          "note": "Current event links including Mossycoat on 23 October."
        },
        {
          "title": "SISF: official ticket programme",
          "url": "https://sisf.online.red61.co.uk/",
          "note": "Event-specific booking, age, language and time information. No ticket reserved."
        },
        {
          "title": "Scottish Storytelling Centre: accessibility",
          "url": "https://www.scottishstorytellingcentre.com/about-us/accessibility/",
          "note": "Lift, hearing support and advance contact for individual arrangements."
        }
      ]
    }
  ],
};

export function firstVerifiedOn(guide: { slug: string; guideReview?: GuideReview }) {
 return [guide.guideReview?.checkedOn, ...(guideReviewHistory[guide.slug] || []).map(review => review.checkedOn)].filter((date): date is string => Boolean(date)).sort()[0];
}
