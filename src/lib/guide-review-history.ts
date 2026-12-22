import type { GuideReview } from "./catalog";
/** Prior source reviews retained for historical eligibility checks, never a fallback for expired current evidence. */
export const guideReviewHistory: Record<string, GuideReview[]> = {
  "rotterdam-fenix-migration-warehouse": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.fenix.nl/en/plan-your-visit/",
      "sources": [
        {
          "title": "Fenix: plan your visit",
          "url": "https://www.fenix.nl/en/plan-your-visit/",
          "note": "Hours, tickets, routes, accessibility and Plein’s separate hours."
        },
        {
          "title": "Fenix: visitor questions",
          "url": "https://www.fenix.nl/en/veelgestelde-vragen/",
          "note": "Migration collections, visit duration and visitor guidance."
        },
        {
          "title": "Fenix: the Tornado",
          "url": "https://www.fenix.nl/nl/tornado/",
          "note": "Architectural staircase and views back across the river."
        },
        {
          "title": "Watertaxi Rotterdam: official landings",
          "url": "https://www.watertaxirotterdam.nl/steigerlocaties",
          "note": "The operator lists Fenix / Walhalla as landing 50."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-20"
    },
  ],
  "rotterdam-depot-boijmans-art-storage": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.boijmans.nl/en/visit/depot",
      "sources": [
        {
          "title": "Boijmans: visit the Depot",
          "url": "https://www.boijmans.nl/en/visit/depot",
          "note": "Public opening, tickets and the limited Walk-in sessions."
        },
        {
          "title": "Boijmans: about the Depot",
          "url": "https://www.boijmans.nl/en/depot/about-depot",
          "note": "Architecture, opening history and working collection storage."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-20"
    },
  ],
  "zagreb-tesla-demonstration-lab": [
    {
      "scope": "public_programme",
      "accessUrl": "https://tmnt.hr/nikolatesla",
      "sources": [
        {
          "title": "Nikola Tesla Technical Museum: demonstration laboratory",
          "url": "https://tmnt.hr/nikolatesla",
          "note": "Individual session times, typical experiments, transformer and reconstructions."
        },
        {
          "title": "Nikola Tesla Technical Museum: visit",
          "url": "https://tmnt.hr/en-gb/Visit",
          "note": "Opening, address, public transport and what admission includes."
        },
        {
          "title": "Zagreb Museum Weekend: Nikola Tesla show",
          "url": "https://zg-muv.hr/en/program/nikola-tesla-show/",
          "note": "Documents a September 2026 demonstration and the role of working replicas. Use the museum for current times."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-20"
    },
  ],
  "zagreb-esplanade-baked-strukli": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://lebistro.hr/en/",
      "sources": [
        {
          "title": "Le Bistro: restaurant and reservations",
          "url": "https://lebistro.hr/en/",
          "note": "Address, regular dish and direct reservation route."
        },
        {
          "title": "Hotel Esplanade: à la carte menu",
          "url": "https://www.esplanade.hr/press/download/menus/Esplanade-Zagreb-Hotel-Le-Bistro-a-la-Carte-Menu.pdf",
          "note": "Baked štrukli, menu service and estimated preparation time."
        },
        {
          "title": "Hotel Esplanade: the house method",
          "url": "https://esplanade.hr/esplanade-strukli-days-return-to-le-bistro-the-beloved-winter-gastro-tradition-of-hotel-esplanade-zagreb/",
          "note": "Zagorje origin, 1951 date and preparation. The promotion has ended."
        },
        {
          "title": "Michelin Guide: Le Bistro Esplanade",
          "url": "https://guide.michelin.com/en/zagreb-region/zagreb/restaurant/le-bistro-esplanade",
          "note": "Independent coverage of the restaurant and its long-standing house dish."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-20"
    },
  ],
  "seattle-fishermens-terminal-fish-counter": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://www.portseattle.org/organizations/little-chinooks",
      "sources": [
        {
          "title": "Port of Seattle: Little Chinook’s",
          "url": "https://www.portseattle.org/organizations/little-chinooks",
          "note": "The fish counter’s site listing and direct phone number."
        },
        {
          "title": "Visit Seattle: Chinook’s at Salmon Bay",
          "url": "https://visitseattle.org/members/chinooks-at-salmon-bay/",
          "note": "Local visitor information distinguishes the fish-and-chips counter from the neighbouring restaurant."
        },
        {
          "title": "Port of Seattle: visit Fishermen’s Terminal",
          "url": "https://www.portseattle.org/page/visit-terminal-0",
          "note": "Public access to the working waterfront and the listed food counter."
        },
        {
          "title": "Port of Seattle: home of the North Pacific fishing fleet",
          "url": "https://www.portseattle.org/page/home-north-pacific-fishing-fleet",
          "note": "The terminal’s 1914 opening and continuing commercial moorage."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-20"
    },
  ],
  "seattle-ballard-locks-watch-a-lockage": [
    {
      "scope": "public_observation",
      "accessUrl": "https://www.nws.usace.army.mil/Missions/Civil-Works/Locks-and-Dams/Chittenden-Locks/Fish-Ladder/",
      "sources": [
        {
          "title": "U.S. Army Corps of Engineers: visitor information",
          "url": "https://www.nws.usace.army.mil/Missions/Civil-Works/Locks-and-Dams/Chittenden-Locks/Fish-Ladder/",
          "note": "Grounds hours, entrance, two lock chambers and fish passage."
        },
        {
          "title": "U.S. Army Corps of Engineers: lock operations",
          "url": "https://www.nws.usace.army.mil/Missions/Civil-Works/Locks-and-Dams/Chittenden-Locks/Operations/",
          "note": "Current and projected maintenance windows by chamber."
        },
        {
          "title": "HistoryLink: Lake Washington Ship Canal",
          "url": "https://www.historylink.org/file/1444",
          "note": "Washington history reference for the canal and the connection between the lakes and Puget Sound."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-20"
    },
  ],
  "tallinn-kalma-neighbourhood-sauna": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.kalmasaun.ee/eng-uldsaunad/",
      "sources": [
        {
          "title": "Kalma Saun: public rooms",
          "url": "https://www.kalmasaun.ee/eng-uldsaunad/",
          "note": "Separate sections, equipment, opening, last entry and prices."
        },
        {
          "title": "Kalma Saun: hourly rooms",
          "url": "https://www.kalmasaun.ee/tunnisaunad/",
          "note": "Separately bookable hourly alternatives and contact."
        },
        {
          "title": "Visit Tallinn: Kalma sauna",
          "url": "https://www.visittallinn.ee/eng/visitor/see-do/things-to-do/wellness/178885/2-kalma-sauna-in-tallinn",
          "note": "History, location and public bathhouse context."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-20"
    },
  ],
  "tallinn-lennusadam-lembit-submarine": [
    {
      "scope": "public_admission",
      "accessUrl": "https://meremuuseum.ee/lennusadam/en/visitor-information/opening-times/",
      "sources": [
        {
          "title": "Estonian Maritime Museum: opening hours",
          "url": "https://meremuuseum.ee/lennusadam/en/visitor-information/opening-times/",
          "note": "Seasonal and holiday hours, languages and recommended visit length."
        },
        {
          "title": "Estonian Maritime Museum: introduction",
          "url": "https://meremuuseum.ee/lennusadam/en/introduction-to-the-museum/",
          "note": "Lembit’s origin and the collection in the seaplane hangar."
        },
        {
          "title": "Estonian Maritime Museum: accessibility",
          "url": "https://meremuuseum.ee/lennusadam/en/visitor-information/accessibility/",
          "note": "Visitor entrance, exhibition bridge, lifts and limits at the submarine."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-20"
    },
  ],
  "let-a-san-francisco-garden-change-your-pace": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-19",
      "accessUrl": "https://gggp.org/japanese-tea-garden/",
      "sources": [
        {
          "title": "Gardens of Golden Gate Park: Japanese Tea Garden",
          "url": "https://gggp.org/japanese-tea-garden/",
          "note": "Garden identity, landscape and historical context."
        },
        {
          "title": "Gardens of Golden Gate Park: admission and hours",
          "url": "https://gggp.org/visit/admissions-hours/",
          "note": "Seasonal last entry and Monday/Wednesday/Friday free-hour conditions."
        }
      ]
    },
  ],
  "slow-tokyo-to-the-distance-between-garden-stones": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-19",
      "accessUrl": "https://www.tokyo-park.or.jp/park/kiyosumi/",
      "sources": [
        {
          "title": "Tokyo Metropolitan Park Association: Kiyosumi Garden",
          "url": "https://www.tokyo-park.or.jp/park/kiyosumi/",
          "note": "Paid garden, hours, address, garden history and visitor information."
        },
        {
          "title": "Kiyosumi Garden: 22–23 October path closure",
          "url": "https://www.tokyo-park.or.jp/park/kiyosumi/news/2026/park_info_15.html",
          "note": "Dated restriction around the artificial hill, not a whole-garden closure."
        }
      ]
    },
  ],
  "read-stockholm-through-a-collectors-house": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-19",
      "accessUrl": "https://hallwylskamuseet.se/en/visit-us/visit-at-your-own-pace/",
      "sources": [
        {
          "title": "Hallwyl Museum: visit at your own pace",
          "url": "https://hallwylskamuseet.se/en/visit-us/visit-at-your-own-pace/",
          "note": "Independent first-floor reception-room scope."
        },
        {
          "title": "Hallwyl Museum: accessibility",
          "url": "https://hallwylskamuseet.se/en/visit-us/accessibility/",
          "note": "No lift, stairs, wheelchair and walker exclusion, texts and seating aids."
        },
        {
          "title": "Hallwyl Museum: history of the house",
          "url": "https://hallwylskamuseet.se/en/history-of-the-house/",
          "note": "Institutional history and the collector's house context."
        }
      ]
    },
  ],
  "hear-hamburg-from-a-seat-in-the-elbphilharmonie": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.elbphilharmonie.de/en/whats-on/",
      "sources": [
        {
          "title": "Elbphilharmonie: what's on",
          "url": "https://www.elbphilharmonie.de/en/whats-on/",
          "note": "Dated concerts and distinctions between halls and venues."
        },
        {
          "title": "Elbphilharmonie: plan your visit",
          "url": "https://www.elbphilharmonie.de/en/plan-your-visit",
          "note": "Arrival, concert access and dated transport notices."
        }
      ]
    },
  ],
  "let-a-live-show-fill-wiltons-music-hall": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://wiltons.org.uk/whats-on/",
      "sources": [
        {
          "title": "Wilton's Music Hall: current programme",
          "url": "https://wiltons.org.uk/whats-on/",
          "note": "Dated shows, format and booking status."
        },
        {
          "title": "Wilton's Music Hall: accessibility",
          "url": "https://wiltons.org.uk/visit-us/accessibility/",
          "note": "Ground-floor access, balcony stairs, children and bag rules."
        }
      ]
    },
  ],
  "give-melbournes-city-baths-a-few-unhurried-lengths": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.melbourne.vic.gov.au/swim-melbourne-city-baths",
      "sources": [
        {
          "title": "City of Melbourne: swimming at City Baths",
          "url": "https://www.melbourne.vic.gov.au/swim-melbourne-city-baths",
          "note": "Operator source for current casual swimming arrangements. Check directly before travel."
        },
        {
          "title": "What's On Melbourne: Melbourne City Baths",
          "url": "https://whatson.melbourne.vic.gov.au/things-to-do/melbourne-city-baths",
          "note": "Municipal visitor record, pool, address and building history."
        },
        {
          "title": "What's On Melbourne: the city's pools",
          "url": "https://whatson.melbourne.vic.gov.au/article/melbournes-best-pools",
          "note": "Additional municipal confirmation of casual swimming at City Baths."
        }
      ]
    },
  ],
  "read-a-tree-label-in-istanbuls-living-collection": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://okuldisiogrenme.eba.gov.tr/mekan-detay/ataturk-arboretumu-2712",
      "sources": [
        {
          "title": "Türkiye Ministry of Education: Atatürk Arboretum",
          "url": "https://okuldisiogrenme.eba.gov.tr/mekan-detay/ataturk-arboretumu-2712",
          "note": "Public visitor context and official contact. Confirm current hours and fees directly."
        },
        {
          "title": "General Directorate of Forestry: Atatürk Arboretum",
          "url": "https://www.ogm.gov.tr/tr/haberler/genel-mudurumuz-ataturk-arboretumunda-incelemelerde-bulundu",
          "note": "Institutional context only, not a current timetable."
        }
      ]
    },
  ],
  "borrow-an-hour-not-a-book-in-oslo": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://deichman.no/bibliotekene/bj%C3%B8rvika",
      "sources": [
        {
          "title": "Deichman Bjørvika: branch information",
          "url": "https://deichman.no/bibliotekene/bj%C3%B8rvika",
          "note": "Address, current hours and the six-floor library's uses."
        },
        {
          "title": "Deichman: information in English",
          "url": "https://deichman.no/in-english",
          "note": "Welcome, conduct rules and separate borrowing eligibility."
        }
      ]
    },
  ],
  "follow-a-material-through-mexicos-popular-arts": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.cultura.cdmx.gob.mx/recintos/museos/map",
      "sources": [
        {
          "title": "Mexico City Culture: Museo de Arte Popular",
          "url": "https://www.cultura.cdmx.gob.mx/recintos/museos/map",
          "note": "Municipal museum record, address and regular visiting hours."
        },
        {
          "title": "Mexico City Culture: MAP's twentieth anniversary",
          "url": "https://cultura.cdmx.gob.mx/index.php/comunicacion/nota/080-26",
          "note": "2026 municipal confirmation of museum programming and access."
        }
      ]
    },
  ],
  "read-a-london-house-without-speaking": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://checkout.dennissevershouse.co.uk/events/dennissevershouse/537369",
      "sources": [
        {
          "title": "Dennis Severs' House: Silent Day Visit",
          "url": "https://checkout.dennissevershouse.co.uk/events/dennissevershouse/537369",
          "note": "Named visit, booking and physical and photography restrictions."
        },
        {
          "title": "Dennis Severs' House: official introduction",
          "url": "https://dennissevershouse.co.uk/",
          "note": "The artistic house and different visit formats."
        }
      ]
    },
  ],
  "find-a-solar-system-in-a-franeker-living-room": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.eisinga-planetarium.nl/en/plan-your-visit/",
      "sources": [
        {
          "title": "Eisinga Planetarium: plan your visit",
          "url": "https://www.eisinga-planetarium.nl/en/plan-your-visit/",
          "note": "Pre-booking, seasonal Monday opening and accessible alternatives."
        },
        {
          "title": "Eisinga Planetarium: the planetarium",
          "url": "https://www.eisinga-planetarium.nl/en/the-planetarium/",
          "note": "Ceiling model, mechanism and museum context."
        }
      ]
    },
  ],
  "borrow-a-bicycle-for-seouls-river-level-view": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://hangang.seoul.go.kr/www/contents/758.do",
      "sources": [
        {
          "title": "Seoul Hangang: bicycle rental",
          "url": "https://hangang.seoul.go.kr/www/contents/758.do",
          "note": "September 2026 rental guide, Yeouinaru location, winter hours and rules."
        },
        {
          "title": "Seoul: Hangang parks",
          "url": "https://english.seoul.go.kr/service/amusement/hangang/hangang-parks/",
          "note": "Municipal park context and public facilities."
        }
      ]
    },
  ],
  "cross-hamburgs-working-harbour-on-ferry-62": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://hadag.de/de/linien/62/",
      "sources": [
        {
          "title": "HADAG: route 62",
          "url": "https://hadag.de/de/linien/62/",
          "note": "Route and pier sequence, linked to live journey planning."
        },
        {
          "title": "HADAG: service notices",
          "url": "https://www.hadag.de/de/aktuelles/",
          "note": "Dated changes, weather and temporary diversions."
        }
      ]
    },
  ],
  "watch-bilbao-change-shape-on-the-artxanda-climb": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://funicularartxanda.bilbao.eus/horarios-y-tarifas/",
      "sources": [
        {
          "title": "Artxanda Funicular: hours and fares",
          "url": "https://funicularartxanda.bilbao.eus/horarios-y-tarifas/",
          "note": "Municipal schedule, seasonal hours and service frequency."
        },
        {
          "title": "Artxanda Funicular: official site",
          "url": "https://funicularartxanda.bilbao.eus/",
          "note": "Operator information and notices."
        }
      ]
    },
  ],
  "braid-a-small-kyoto-cord-one-crossing-at-a-time": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://shugakuryoko.kyoto.travel/experience/53/",
      "sources": [
        {
          "title": "Kyoto tourism council: kumihimo experience",
          "url": "https://shugakuryoko.kyoto.travel/experience/53/",
          "note": "Updated July 2026, courses, advance booking and contact details."
        },
        {
          "title": "Kyoto Prefecture Tourism Federation: Adachi",
          "url": "https://www.kyoto-kankou.or.jp/info_search/3487",
          "note": "Venue identity, public visitor offer and contact."
        }
      ]
    },
  ],
  "keep-sevilles-tile-colours-apart-by-hand": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.barroazul.es/en_GB/events",
      "sources": [
        {
          "title": "BarroAzul: dated workshops",
          "url": "https://www.barroazul.es/en_GB/events",
          "note": "Live sessions, language and availability. Verify inconsistent copied titles before booking."
        },
        {
          "title": "BarroAzul: activity descriptions",
          "url": "https://www.barroazul.es/en_GB/descripcion",
          "note": "Cuerda seca, duration, firing delay and current Covadonga address."
        }
      ]
    },
  ],
  "paint-a-small-marzipan-character-in-tallinn": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://kalev.eu/en/how-our-sweets-are-made/",
      "sources": [
        {
          "title": "Kalev: confectionery workshop",
          "url": "https://kalev.eu/en/how-our-sweets-are-made/",
          "note": "Marzipan painting, two-hour format and registration contact."
        },
        {
          "title": "Visit Estonia: Kalev workshop",
          "url": "https://visitestonia.com/en/kalev-confectionery-workshop-marzipan-and-chocolate",
          "note": "Roseni 7, upstairs Rotermann workshop and available activities."
        },
        {
          "title": "Visit Estonia: Café Maiasmokk",
          "url": "https://visitestonia.com/en/cafe-maiasmokk",
          "note": "Separate public display at Pikk 16 when a workshop place is unavailable."
        }
      ]
    },
  ],
  "build-an-osaka-lunch-one-kuromon-counter-at-a-time": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://kuromon.com/en/official-store-map/",
      "sources": [
        {
          "title": "Kuromon Market: official store map",
          "url": "https://kuromon.com/en/official-store-map/",
          "note": "Association directory and the market's public food offer."
        },
        {
          "title": "Osaka Convention and Tourism Bureau: Kuromon",
          "url": "https://osaka-info.jp/en/spot/kuromon-market/",
          "note": "Location and market context."
        }
      ]
    },
  ],
  "dip-a-farton-into-alborayas-horchata": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.horchateria-daniel.es/contacto/",
      "sources": [
        {
          "title": "Daniel: branch contacts",
          "url": "https://www.horchateria-daniel.es/contacto/",
          "note": "Alboraya address and separate Valencia branches."
        },
        {
          "title": "Artisan horchata-makers: Daniel",
          "url": "https://artesanosdelahorchata.com/anfitriones/daniel-2/",
          "note": "Regional trade association context, not an independent food review."
        }
      ]
    },
  ],
  "find-portos-smaller-sandwich-at-the-counter": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.cervejariagazela.pt/",
      "sources": [
        {
          "title": "Gazela: current branches and contacts",
          "url": "https://www.cervejariagazela.pt/",
          "note": "Use this main directory for branch choice, not the older hosted address."
        },
        {
          "title": "Gazela: cachorrinho and public service",
          "url": "https://cervejariagazela.eatbu.com/?lang=pt",
          "note": "Operator-hosted account of its signature snack. Address differs from the main directory."
        }
      ]
    },
  ],
  "hear-buenos-aires-from-a-seat-in-the-colon": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://teatrocolon.org.ar/",
      "sources": [
        {
          "title": "Teatro Colón: current programme",
          "url": "https://teatrocolon.org.ar/",
          "note": "Forthcoming performances and official purchase links, separate from tours."
        },
        {
          "title": "Teatro Colón: box office",
          "url": "https://teatrocolon.org.ar/boleteria/",
          "note": "Ticket enquiries and specific disability-access procedures. Hours require confirmation."
        }
      ]
    },
  ],
  "listen-around-nashvilles-bluegrass-picking-circle": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://stationinn.com/events/",
      "sources": [
        {
          "title": "Station Inn: current events",
          "url": "https://stationinn.com/events/",
          "note": "Upcoming 25 October and 1 November 2026 Bluegrass Jams, distinct from paid shows."
        },
        {
          "title": "Station Inn: visitor FAQ",
          "url": "https://stationinn.com/information/",
          "note": "Free picking-circle format, instruments, minors and stated physical access."
        }
      ]
    },
  ],
  "become-one-note-in-bandungs-angklung-audience": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.angklung-udjo.co.id/",
      "sources": [
        {
          "title": "Saung Angklung Udjo: public programme and FAQ",
          "url": "https://www.angklung-udjo.co.id/",
          "note": "Current regular show, weekend alternatives and group-only weekday sessions."
        },
        {
          "title": "UNESCO: Indonesian angklung",
          "url": "https://ich.unesco.org/en/RL/angklung-00393",
          "note": "Independent explanation of the instrument and collaborative musical practice."
        }
      ]
    },
  ],
  "read-a-few-pages-inside-beitous-wooden-library": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.travel.taipei/en/attraction/details/538",
      "sources": [
        {
          "title": "Taipei Travel: Beitou Library",
          "url": "https://www.travel.taipei/en/attraction/details/538",
          "note": "Official indexed branch description and address. Direct fetch returned 403."
        },
        {
          "title": "Taipei Public Library: branch directory",
          "url": "https://english.tpml.gov.taipei/News_Content.aspx?n=4D5B5A5C2E0042F1&s=5BF9910B9136BF37&sms=AC06B30FE2E0C59F",
          "note": "Institutional branch contact directory for current opening and visitor questions."
        }
      ]
    },
  ],
  "find-a-slower-lima-between-the-olive-trees": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.gob.pe/43159-lugares-para-visitar-en-san-isidro-bosque-el-olivar",
      "sources": [
        {
          "title": "San Isidro: Bosque El Olivar",
          "url": "https://www.gob.pe/43159-lugares-para-visitar-en-san-isidro-bosque-el-olivar",
          "note": "Municipal visitor context for the public grove."
        },
        {
          "title": "PROMPERÚ: El Olivar",
          "url": "https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/san-isidro/bosque-el-olivar",
          "note": "Official tourism account of the grove, paths and historical setting."
        }
      ]
    },
  ],
  "take-one-slow-circuit-of-vancouvers-nitobe-garden": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://botanicalgarden.ubc.ca/nitobe-memorial-garden/",
      "sources": [
        {
          "title": "UBC: Nitobe Memorial Garden",
          "url": "https://botanicalgarden.ubc.ca/nitobe-memorial-garden/",
          "note": "Current autumn and shorter winter hours, cultural context and ticket link."
        },
        {
          "title": "UBC: visitor questions",
          "url": "https://botanicalgarden.ubc.ca/visit/faqs/",
          "note": "Separate Nitobe location and visitor arrangements. TreeWalk rules are not transferred to this garden."
        }
      ]
    },
  ],
  "meet-chile-before-the-map-in-santiago": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://museo.precolombino.cl/planifica-tu-visita-2/horario/",
      "sources": [
        {
          "title": "Museo Precolombino: hours and closures",
          "url": "https://museo.precolombino.cl/planifica-tu-visita-2/horario/",
          "note": "Current Textile and South Andean room closures take precedence over older descriptions."
        },
        {
          "title": "Chile antes de Chile: gallery interpretation",
          "url": "https://www.chileantesdechile.cl/",
          "note": "Museum-owned introduction, regional map and living Indigenous context."
        },
        {
          "title": "Museo Precolombino: current programme",
          "url": "https://museo.precolombino.cl/",
          "note": "Current activity in the Chile antes de Chile gallery."
        }
      ]
    },
  ],
  "put-human-time-beside-nairobis-museum-tools": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://museums.or.ke/nairobi-national-museum/",
      "sources": [
        {
          "title": "NMK: Nairobi National Museum",
          "url": "https://museums.or.ke/nairobi-national-museum/",
          "note": "Permanent galleries, ordinary daytime hours and separate group night visits."
        },
        {
          "title": "National Museums of Kenya: current notices",
          "url": "https://museums.or.ke/",
          "note": "Includes the 2026 admission-rate revision. Older price lists are not used."
        }
      ]
    },
  ],
  "learn-to-look-at-rock-art-in-johannesburg": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.wits.ac.za/origins/plan-your-visit/",
      "sources": [
        {
          "title": "Wits: plan an Origins Centre visit",
          "url": "https://www.wits.ac.za/origins/plan-your-visit/",
          "note": "Public admission, ID, entrances, hours and advance guided tours."
        },
        {
          "title": "Wits: permanent exhibitions",
          "url": "https://www.wits.ac.za/origins/exhibitions/",
          "note": "Permanent rock-art, technology and conservation sections distinguished from dated temporary shows."
        }
      ]
    },
  ],
  "read-hong-kong-island-from-a-ding-ding": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.hktramways.com/en/plan-your-ride/",
      "sources": [
        {
          "title": "Hong Kong Tramways: plan your ride",
          "url": "https://www.hktramways.com/en/plan-your-ride/",
          "note": "Regular route planning and service updates."
        },
        {
          "title": "Hong Kong Tramways: schedules and fares",
          "url": "https://www.hktramways.com/en/schedules-fares/",
          "note": "Destination patterns and payment on exit."
        },
        {
          "title": "Hong Kong Tramways: passenger rules",
          "url": "https://www.hktramways.com/en/notice-to-passengers/",
          "note": "Stairway, window, food and luggage restrictions."
        }
      ]
    },
  ],
  "climb-into-santa-teresa-on-rios-yellow-bonde": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.rj.gov.br/bondesdesantateresa/",
      "sources": [
        {
          "title": "Bondes de Santa Teresa: operator",
          "url": "https://www.rj.gov.br/bondesdesantateresa/",
          "note": "Indexed public-service information. Direct retrieval intermittent, so timetable and fare are not fixed in this guide."
        },
        {
          "title": "Trilhos do Rio: 21 October service suspension",
          "url": "https://trilhosdorio.org/bonde-de-santa-teresa-tera-circulacao-suspensa-em-21-de-outubro-por-motivo-de-obras-da-light/",
          "note": "16 October report relaying CENTRAL's full-day electrical-maintenance closure on 21 October. Reopening is not independently confirmed."
        }
      ]
    },
  ],
  "let-the-manly-ferry-open-sydney-harbour": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://transportnsw.info/routes/details/sydney-ferries-network/f1/090f1",
      "sources": [
        {
          "title": "Transport for NSW: F1 Manly",
          "url": "https://transportnsw.info/routes/details/sydney-ferries-network/f1/090f1",
          "note": "Current route, endpoints, payment and planner."
        },
        {
          "title": "Transport for NSW: ferry services",
          "url": "https://transportnsw.info/routes/ferry",
          "note": "Separates Sydney Ferries from private and fast-ferry services."
        }
      ]
    },
  ],
  "weave-a-small-line-through-bukchons-craft-day": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?reSvc=Y&rsv_svc_id=S240122144020674558",
      "sources": [
        {
          "title": "Seoul: current craft programme and reservations",
          "url": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?reSvc=Y&rsv_svc_id=S240122144020674558",
          "note": "2026–27 programme image names Saturday Jigmulnori weaving, 90 minutes. Fees supersede older tourism summary."
        },
        {
          "title": "Visit Seoul: Bukchon Traditional Crafts Center",
          "url": "https://english.visitseoul.net/attractions/bukchon-traditional-crafts-center/ENP018902",
          "note": "Public centre and address. Older fee range is not used."
        }
      ]
    },
  ],
  "repeat-a-copper-stamp-across-batik-in-ubud": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://widyabatikclass.com/batik-cap-session/",
      "sources": [
        {
          "title": "Widya: Batik Cap session",
          "url": "https://widyabatikclass.com/batik-cap-session/",
          "note": "Copper stamps, wax, dye, duration and excluded transport."
        },
        {
          "title": "Widya: studio and course directory",
          "url": "https://widyabatikclass.com/",
          "note": "Ubud address and distinction from hand-drawn and colouring formats."
        }
      ]
    },
  ],
  "lift-a-sheet-of-paper-from-water-in-tokyo": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.ozuwashi.net/en/workshop.html",
      "sources": [
        {
          "title": "Ozu Washi: public workshop",
          "url": "https://www.ozuwashi.net/en/workshop.html",
          "note": "Official indexed course details, including duration, closures and language limits."
        },
        {
          "title": "Ozu Washi: reservation conditions",
          "url": "https://www.ozuwashi.net/en/reservation/papermaking2/index.php",
          "note": "Advance confirmation, companion and guardian conditions. Direct fetch intermittent."
        },
        {
          "title": "GO TOKYO: Ozu papermaking experience",
          "url": "https://www.gotokyo.org/en/workshop/sd037/index.html",
          "note": "Tokyo's official tourism listing, updated January 2026, corroborates the 45-minute course and four-person capacity. Its photographs are not reused."
        }
      ]
    },
  ],
  "open-the-egg-around-bangkoks-pad-thai": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://thipsamai.com/menu-padthai/?language=th",
      "sources": [
        {
          "title": "Thipsamai: menu and branch contact",
          "url": "https://thipsamai.com/menu-padthai/?language=th",
          "note": "Distinct preparations and explicit Tuesday closure warning in the footer."
        },
        {
          "title": "Time Out Bangkok: Thipsamai",
          "url": "https://www.timeout.com/bangkok/restaurants/thipsamai",
          "note": "Independent historical restaurant context, not current availability."
        }
      ]
    },
  ],
  "taste-montreals-smoked-meat-at-the-deli-table": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://schwartzsdeli.com/index.php",
      "sources": [
        {
          "title": "Schwartz's: restaurant and menu",
          "url": "https://schwartzsdeli.com/index.php",
          "note": "Current public restaurant address and smoked-meat offer."
        },
        {
          "title": "Tourisme Montréal: smoked-meat context",
          "url": "https://www.mtl.org/en/experience/guide-to-montreal-smoked-meat",
          "note": "Explains the dish and competing origin accounts rather than endorsing an invention claim."
        }
      ]
    },
  ],
  "give-madrids-churros-time-in-the-chocolate": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://chocolateriasangines.com/",
      "sources": [
        {
          "title": "San Ginés: main branch and ordering",
          "url": "https://chocolateriasangines.com/",
          "note": "Current address and service instructions. Conflicting older hours are not treated as a guarantee."
        },
        {
          "title": "Madrid Tourism: chocolate and churros",
          "url": "https://blog.esmadrid.com/blog/en/2021/02/04/the-most-traditional-couple-in-madrid/",
          "note": "City context for the pairing, not proof of today's menu."
        }
      ]
    },
  ],
  "hear-sydneys-opera-house-at-a-more-intimate-scale": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.sydneyoperahouse.com/visit/our-venues/utzon-room",
      "sources": [
        {
          "title": "Sydney Opera House: Utzon Room",
          "url": "https://www.sydneyoperahouse.com/visit/our-venues/utzon-room",
          "note": "Specific smaller venue and location context."
        },
        {
          "title": "Sydney Opera House: Australian Guitar Quartet, 1 November 2026",
          "url": "https://www.sydneyoperahouse.com/utzon-music-2026/australian-guitar-quartet",
          "note": "Current 2026 programme and visitor conditions."
        },
        {
          "title": "Sydney Opera House: Quartet X, 7 February 2027",
          "url": "https://www.sydneyoperahouse.com/utzon-music/quartet-x",
          "note": "Published 2027 programme, duration and access route, not a recurring daily show."
        }
      ]
    },
  ],
  "join-viennas-opera-audience-from-a-standing-place": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.wiener-staatsoper.at/en/ticket-info/",
      "sources": [
        {
          "title": "Vienna State Opera: ticket information",
          "url": "https://www.wiener-staatsoper.at/en/ticket-info/",
          "note": "Current standing-ticket category and day-of sales timing. Cardholder concessions are separate."
        },
        {
          "title": "Vienna State Opera: calendar",
          "url": "https://www.wiener-staatsoper.at/en/calendar/",
          "note": "Dated performances and programme-specific details."
        }
      ]
    },
  ],
  "give-londons-lunch-hour-to-live-chamber-music": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://media.wigmore-hall.org.uk/documents/P1_2627_digital_v2.pdf",
      "sources": [
        {
          "title": "Wigmore Hall: 2026/27 autumn programme",
          "url": "https://media.wigmore-hall.org.uk/documents/P1_2627_digital_v2.pdf",
          "note": "Official dated programme, including 2 November 2026 at 13:00. Not live seat availability."
        },
        {
          "title": "Wigmore Hall: 2026/27 season announcement",
          "url": "https://media.wigmore-hall.org.uk/documents/Wigmore_Hall_-_2026.27_Season_Announcement_Press_Release.pdf",
          "note": "Official confirmation of the Monday lunchtime series."
        },
        {
          "title": "YCAT: Samrat Majumder at Wigmore Hall",
          "url": "https://www.ycat.co.uk/event/wigmore-lunchtime-concert-series-samrat-majumder",
          "note": "Promoter confirms a separate 3 November 2026 recital from 13:00 to 14:00."
        }
      ]
    },
  ],
  "give-a-stockholm-day-a-sauna-pause-at-hellasgarden": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://hellasgarden.se/en/aktiviteter/bastu/",
      "sources": [
        {
          "title": "Hellasgården: sauna booking and rules",
          "url": "https://hellasgarden.se/en/aktiviteter/bastu/",
          "note": "90-minute booking, shared-facility rules and explicit 26–28 October maintenance warning."
        },
        {
          "title": "Visit Stockholm: Hellasgården",
          "url": "https://www.visitstockholm.com/o/hellasgarden/",
          "note": "Separate city visitor context and Nacka location, not confirmation of reopening."
        }
      ]
    },
  ],
  "leave-a-little-of-dublin-unplanned-in-iveagh-gardens": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://heritageireland.ie/places-to-visit/the-iveagh-gardens/",
      "sources": [
        {
          "title": "Heritage Ireland: Iveagh Gardens",
          "url": "https://heritageireland.ie/places-to-visit/the-iveagh-gardens/",
          "note": "Managing authority's history, access details and date-specific seasonal gate times."
        },
        {
          "title": "Visit Dublin: Iveagh Gardens",
          "url": "https://www.visitdublin.com/iveagh-gardens",
          "note": "Destination context for the public city-centre garden."
        }
      ]
    },
  ],
  "change-landscapes-without-leaving-albert-kahns-garden": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://albert-kahn.hauts-de-seine.fr/en/visit/useful-information",
      "sources": [
        {
          "title": "Musée Albert-Kahn: useful information",
          "url": "https://albert-kahn.hauts-de-seine.fr/en/visit/useful-information",
          "note": "Seasonal closing times, annual January closure and garden rules."
        },
        {
          "title": "Musée Albert-Kahn: garden collection",
          "url": "https://albert-kahn.hauts-de-seine.fr/les-collections/presentation/jardin",
          "note": "Development of the designed landscape scenes and their context."
        }
      ]
    },
  ],
  "look-for-a-whole-room-in-a-lyon-miniature": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://expositions.museeminiatureetcinema.fr/en/",
      "sources": [
        {
          "title": "Musée Cinéma et Miniature: exhibitions and practical information",
          "url": "https://expositions.museeminiatureetcinema.fr/en/",
          "note": "Miniature collection, current booking, Tuesday closure and visitor restrictions."
        },
        {
          "title": "City of Lyon: Musée Cinéma et Miniature",
          "url": "https://www.lyon.fr/lieu/musees/musee-cinema-et-miniature",
          "note": "Separate municipal confirmation of the collection and address."
        }
      ]
    },
  ],
  "let-an-ordinary-object-tell-its-story-in-zagreb": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://brokenships.com/visit/museum-details/zagreb",
      "sources": [
        {
          "title": "Museum of Broken Relationships: Zagreb visitor details",
          "url": "https://brokenships.com/visit/museum-details/zagreb",
          "note": "Specific location, winter hours and public admission."
        },
        {
          "title": "Museum of Broken Relationships: visit",
          "url": "https://brokenships.com/visit",
          "note": "Distinguishes permanent venues and exhibitions. Donor accounts are museum-presented narratives."
        }
      ]
    },
  ],
  "follow-an-ancient-idea-through-its-gears-in-athens": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://kotsanas.com/athens/",
      "sources": [
        {
          "title": "Kotsanas Museum: Athens",
          "url": "https://kotsanas.com/athens/",
          "note": "Specific Athens premises and public collection context."
        },
        {
          "title": "Kotsanas Museum: visitor information and reconstructed technologies",
          "url": "https://kotsanas.com/",
          "note": "Current opening guidance and explanation of the model-based collection. Historical claims remain attributed to the museum."
        }
      ]
    },
  ],
  "walk-the-ribs-of-singapores-henderson-waves": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.nparks.gov.sg/visit/parks/telok-blangah-hill-park/special-features/henderson-waves",
      "sources": [
        {
          "title": "NParks: Henderson Waves",
          "url": "https://www.nparks.gov.sg/visit/parks/telok-blangah-hill-park/special-features/henderson-waves",
          "note": "Bridge length, connection and structural features."
        },
        {
          "title": "NParks: Telok Blangah Hill Park",
          "url": "https://www.nparks.gov.sg/visit/parks/telok-blangah-hill-park",
          "note": "Current slope-work and lighting notices, park map and no-wheelchair-access statement."
        }
      ]
    },
  ],
  "make-the-river-part-of-your-rotterdam-route": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.watertaxirotterdam.nl/veelgestelde-vragen",
      "sources": [
        {
          "title": "Watertaxi Rotterdam: frequently asked questions",
          "url": "https://www.watertaxirotterdam.nl/veelgestelde-vragen",
          "note": "Current booking, steps, mobility-equipment and weather conditions."
        },
        {
          "title": "Watertaxi Rotterdam: landing locations",
          "url": "https://www.watertaxirotterdam.nl/steigerlocaties",
          "note": "Official stop map for choosing a real point-to-point journey."
        },
        {
          "title": "Rotterdam: travelling in the city",
          "url": "https://www.rotterdam.info/en/visit/good-to-know/travelling-in-rotterdam",
          "note": "Visitor context distinguishing water transport services."
        }
      ]
    },
  ],
  "ride-a-moving-piece-of-nantes-shipyard-imagination": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.lesmachines-nantes.fr/en/discover/the-grand-elephant/",
      "sources": [
        {
          "title": "Les Machines de l'île: Grand Éléphant",
          "url": "https://www.lesmachines-nantes.fr/en/discover/the-grand-elephant/",
          "note": "Mechanical construction, ride duration, stair access and weather dependency."
        },
        {
          "title": "Les Machines de l'île: prices and ticket offices",
          "url": "https://www.lesmachines-nantes.fr/en/practical/prices-ticket-offices/",
          "note": "Specific ride booking and accompanying-adult conditions."
        },
        {
          "title": "Les Machines de l’île: Grand Éléphant maintenance notice",
          "url": "https://www.lesmachines-nantes.fr/maintenance-du-grand-elephant/",
          "note": "The operator identifies the suspension of all passenger rides and the planned reopening window."
        },
        {
          "title": "Nantes Métropole: four months of Grand Éléphant maintenance",
          "url": "https://metropole.nantes.fr/actualites/le-grand-elephant-se-retire-pour-quatre-mois-de-maintenance",
          "note": "The city confirms there are no rides from 2 November 2026 through 26 February 2027."
        }
      ]
    },
  ],
  "follow-a-fibre-into-paper-in-mae-rim": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.poopoopaperpark.com/book-online",
      "sources": [
        {
          "title": "Elephant POOPOOPAPER Park: visits and language options",
          "url": "https://www.poopoopaperpark.com/book-online",
          "note": "Current guided-tour booking options. DIY is not bundled into the basic tour."
        },
        {
          "title": "Elephant POOPOOPAPER Park: process and DIY activities",
          "url": "https://www.poopoopaperpark.com/aboutthepark",
          "note": "Explains the production sequence and explicitly marks DIY and Art Studio as additional cost."
        }
      ]
    },
  ],
  "centre-the-clay-before-carving-it-in-siem-reap": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.khmerceramics.com/shop/pottery-wheel-class-siem-reap/",
      "sources": [
        {
          "title": "Khmer Ceramics: Siem Reap pottery-wheel class",
          "url": "https://www.khmerceramics.com/shop/pottery-wheel-class-siem-reap/",
          "note": "Current 1h45 format, five attempts, next-evening collection and no included transfers."
        },
        {
          "title": "Khmer Ceramics: booking-information hub",
          "url": "https://www.khmerceramics.com/homepage/customers-care/help-center-pottery-classes-activities/booking-information-activities/",
          "note": "Operator enquiry context. Detailed inclusion claims come from the current product page, not unanswered FAQ headings."
        }
      ]
    },
  ],
  "print-ljubljanas-alphabet-one-impression-at-a-time": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.visitljubljana.com/en/visitors/tours-and-trips/print-your-own-poster-in-an-old-print-shop",
      "sources": [
        {
          "title": "Visit Ljubljana: letterpress poster workshop",
          "url": "https://www.visitljubljana.com/en/visitors/tours-and-trips/print-your-own-poster-in-an-old-print-shop",
          "note": "Specific public format, schedule, languages, group size and meeting point."
        },
        {
          "title": "Slovenia Tourism: Ljubljana's creative experiences",
          "url": "https://www.slovenia.info/en/stories/ljubljana-europe-s-best-city-destination-for-creativity-in-2026",
          "note": "National visitor context for the city's contemporary creative workshops."
        }
      ]
    },
  ],
  "begin-an-athens-morning-with-yoghurt-at-stani": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.stani1931.com/en_index.html",
      "sources": [
        {
          "title": "Stani Athens: official dairy-shop site",
          "url": "https://www.stani1931.com/en_index.html",
          "note": "Athens business, milk types and address. Legacy site is not proof of today's stock."
        },
        {
          "title": "This is Athens: Stani",
          "url": "https://www.thisisathens.org/cafes-bakeries/stani",
          "note": "City visitor platform corroborates the specific dairy shop."
        }
      ]
    },
  ],
  "compare-the-two-shells-of-naples-sfogliatella": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://scaturchio.it/prodotti/sfogliatella-riccia/",
      "sources": [
        {
          "title": "Scaturchio: sfogliatella riccia",
          "url": "https://scaturchio.it/prodotti/sfogliatella-riccia/",
          "note": "Operator's description distinguishes the layered casing and filling."
        },
        {
          "title": "Scaturchio: sfogliatella frolla",
          "url": "https://scaturchio.it/prodotti/sfogliatella-frolla/",
          "note": "Specific second preparation for comparison. Both recipe sources are operator-published."
        },
        {
          "title": "Scaturchio: locations and contact",
          "url": "https://scaturchio.it/",
          "note": "Current Piazza San Domenico Maggiore address."
        }
      ]
    },
  ],
  "unwrap-salzburg-one-chocolate-layer-at-a-time": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.original-mozartkugel.com/en/",
      "sources": [
        {
          "title": "Fürst: chocolate and Salzburg locations",
          "url": "https://www.original-mozartkugel.com/en/",
          "note": "Product composition and current business context, not independent validation of historical marketing claims."
        },
        {
          "title": "Salzburg Tourism: Fürst at Alter Markt",
          "url": "https://www.salzburg.info/de/cafe-konditorei-fuerst-alter-markt_az_5001",
          "note": "Official city listing for the specific café."
        }
      ]
    },
  ],
  "listen-to-flamenco-in-sevilles-torres-macarena-pena": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.xn--peaflamencatorresmacarena-9nc.com/programacion/",
      "sources": [
        {
          "title": "Torres Macarena: programme",
          "url": "https://www.xn--peaflamencatorresmacarena-9nc.com/programacion/",
          "note": "Dated performances and explicit door-admission, reserved-chair and room-conduct rules."
        },
        {
          "title": "Torres Macarena: association history",
          "url": "https://www.xn--peaflamencatorresmacarena-9nc.com/nuestra-historia/",
          "note": "Primary account of the peña's origins and its relationship to the present premises."
        }
      ]
    },
  ],
  "listen-inside-helsinkis-rock-cut-concert-room": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://temppeliaukionkirkko.fi/en/index/tapahtumat.html",
      "sources": [
        {
          "title": "Temppeliaukio Church: event calendar",
          "url": "https://temppeliaukionkirkko.fi/en/index/tapahtumat.html",
          "note": "Primary venue route to current music events, services and event-specific information."
        },
        {
          "title": "Temppeliaukio Church: current programme",
          "url": "https://temppeliaukionkirkko.fi/",
          "note": "Venue listings distinguish upcoming concerts and cancellations from ordinary visiting."
        },
        {
          "title": "Kilven Kuoro: Stabat Mater 2026",
          "url": "https://kilvenkuoro.fi/fi/2026/08/27/7756/",
          "note": "Dated organiser evidence of a public concert on 13 November 2026, with its own ticket route. Not a promise of a daily event."
        }
      ]
    },
  ],
  "hear-paris-through-the-glass-of-sainte-chapelle": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.euromusicproductions.fr/calendrierdesconcerts",
      "sources": [
        {
          "title": "Euromusic Productions: concert calendar",
          "url": "https://www.euromusicproductions.fr/calendrierdesconcerts",
          "note": "Primary organiser's route to dated performances and ticket links."
        },
        {
          "title": "Euromusic Productions: music and venues",
          "url": "https://www.euromusicproductions.fr/",
          "note": "Establishes the producer and its Sainte-Chapelle concert series."
        },
        {
          "title": "Theatre in Paris: Sainte-Chapelle concerts",
          "url": "https://www.theatreinparis.com/en/show/sainte-chapelle-concert-series",
          "note": "Current specialist listing distinguishes concert entry and records the November to mid-December 2026 interruption."
        }
      ]
    },
  ],
  "leave-room-for-a-slow-walk-through-ljubljanas-tivoli": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.visitljubljana.com/en/poi/jakopic-promenade",
      "sources": [
        {
          "title": "Ljubljana Tourism: Jakopič Promenade",
          "url": "https://www.visitljubljana.com/en/poi/jakopic-promenade",
          "note": "Official location and context for the promenade and changing outdoor displays."
        },
        {
          "title": "City of Ljubljana: green spaces",
          "url": "https://www.ljubljana.si/sl/ljubljana/zelena",
          "note": "Municipal context for Tivoli and the wider connected landscape. This guide does not prescribe a hill route."
        }
      ]
    },
  ],
  "slow-down-among-mexicos-plants-at-unam": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://ib.unam.mx/ib/jb/",
      "sources": [
        {
          "title": "UNAM Institute of Biology: botanical garden",
          "url": "https://ib.unam.mx/ib/jb/",
          "note": "Primary collection, public opening, free admission and university-holiday closure information."
        },
        {
          "title": "UNAM: reaching the botanical garden",
          "url": "https://ib.unam.mx/ib/jb/como-llegar/",
          "note": "Official campus access and transport directions, with a warning to check bus operating times."
        }
      ]
    },
  ],
  "give-new-york-a-longer-view-at-wave-hill": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.wavehill.org/visit",
      "sources": [
        {
          "title": "Wave Hill: visit",
          "url": "https://www.wavehill.org/visit",
          "note": "Public garden admission, grounds hours, last entry and the Riverdale entrance."
        },
        {
          "title": "Wave Hill: visitor guidelines",
          "url": "https://www.wavehill.org/visitor-guidelines",
          "note": "Specific rules for food, lawns, plants, wildlife and shared garden space."
        },
        {
          "title": "Wave Hill: accessibility",
          "url": "https://www.wavehill.org/visit/accessibility",
          "note": "Route and access information to consult for individual mobility requirements."
        }
      ]
    },
  ],
  "read-palermos-floors-on-the-walls-at-stanze-al-genio": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://stanzealgenio.com/organizza-la-tua-visita/",
      "sources": [
        {
          "title": "Stanze al Genio: organise a visit",
          "url": "https://stanzealgenio.com/organizza-la-tua-visita/",
          "note": "Official public booking and rules, including object handling and photography limits."
        },
        {
          "title": "Stanze al Genio: physical accessibility",
          "url": "https://stanzealgenio.com/accessibilita/",
          "note": "Explicit first-floor stair access without a lift or stairlift."
        },
        {
          "title": "Palermo municipality: Stanze al Genio",
          "url": "https://turismo.comune.palermo.it/palermo-welcome-luogo-dettaglio.php?det=21&id=173&tp=68",
          "note": "Municipal corroboration of the collection, address and guided public format. Its older hours are not adopted."
        }
      ]
    },
  ],
  "follow-a-camera-through-portos-former-prison": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://cpf.pt/visitar/",
      "sources": [
        {
          "title": "Centro Português de Fotografia: visiting",
          "url": "https://cpf.pt/visitar/",
          "note": "Official free-entry conditions, exhibition hours and distinction between individual visits, groups and research access."
        },
        {
          "title": "CPF: António Pedro Vicente collection",
          "url": "https://cpf.pt/nucleo-museologico-antonio-pedro-vicente/",
          "note": "Specific camera collection and former-prison context for the proposed visit."
        }
      ]
    },
  ],
  "look-for-civic-beauty-inside-londons-crossness": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://crossness.org.uk/guided-tours/",
      "sources": [
        {
          "title": "Crossness: guided tours",
          "url": "https://crossness.org.uk/guided-tours/",
          "note": "Current public tour duration, selected dates and explicit absence of a free shuttle on guided-tour days."
        },
        {
          "title": "Crossness: visitor information",
          "url": "https://crossness.org.uk/visit/",
          "note": "Distinguishes Steaming Days and ordinary tours and warns that the RANG railway is under repair."
        },
        {
          "title": "Crossness: accessibility",
          "url": "https://crossness.org.uk/accessibility/",
          "note": "Historic surfaces and stair-only upper-level access, with a route-planning contact."
        }
      ]
    },
  ],
  "make-stockholms-islands-part-of-the-journey": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://sl.se/reseplanering/var-trafik/pendelbatarna",
      "sources": [
        {
          "title": "SL: commuter boats and line 82",
          "url": "https://sl.se/reseplanering/var-trafik/pendelbatarna",
          "note": "Official route, request-stop instructions and current planning route, checked in publicly indexed operator content."
        },
        {
          "title": "SL: ferry accessibility",
          "url": "https://sl.se/reseplanering/tillganglighet/sl-trafikens-tillganglighet/pendelbatarnas-tillganglighet",
          "note": "Specific boarding, ramp and Slussen works information rather than a universal accessibility claim."
        },
        {
          "title": "SL: where to validate a payment card",
          "url": "https://sl.se/biljetter/res-med-betalkort/har-kan-du-blippa-ditt-betalkort",
          "note": "Distinguishes line 82 terminal validation from other ferry services."
        }
      ]
    },
  ],
  "watch-la-concha-open-out-from-monte-igueldo": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.monteigueldo.es/organiza-tu-visita",
      "sources": [
        {
          "title": "Monte Igueldo: plan your visit",
          "url": "https://www.monteigueldo.es/organiza-tu-visita",
          "note": "Official calendar and visitor planning, rather than a third-party timetable."
        },
        {
          "title": "Monte Igueldo: access and ticket FAQs",
          "url": "https://www.monteigueldo.es/faq",
          "note": "Explicit wheelchair, bicycle, grounds-entry and ticket conditions."
        },
        {
          "title": "Basque Government Tourism: Monte Igueldo",
          "url": "https://www.euskadi.eus/gobierno-vasco/-/es/parques-tematicos-atracciones/parque-de-atracciones-del-monte-igueldo/",
          "note": "Regional public tourism context for the funicular and leisure site."
        }
      ]
    },
  ],
  "walk-into-wellingtons-regenerating-valley-at-zealandia": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.visitzealandia.com/",
      "sources": [
        {
          "title": "Zealandia: official visitor entry point",
          "url": "https://www.visitzealandia.com/",
          "note": "Current official opening and links to tickets, map and track notices, checked through its public indexed content."
        },
        {
          "title": "Zealandia: purpose and management",
          "url": "https://www.visitzealandia.com/about/",
          "note": "Official context for the charitable trust and restoration of the former reservoir valley."
        },
        {
          "title": "Zealandia: visitor planning",
          "url": "https://www.visitzealandia.com/visit/",
          "note": "Public route to admission and visitor facilities. Direct automated retrieval is restricted, not treated as successful HTTP access."
        }
      ]
    },
  ],
  "give-an-umbrella-another-life-in-ljubljana": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.visitljubljana.com/en/visitors/tours-and-trips/mend-your-umbrella",
      "sources": [
        {
          "title": "Ljubljana Tourism: Mend Your Umbrella",
          "url": "https://www.visitljubljana.com/en/visitors/tours-and-trips/mend-your-umbrella",
          "note": "Official bookable experience, exact shop, participant limit, duration and languages."
        },
        {
          "title": "Slovenian Tourist Board: Ljubljana's creative experiences",
          "url": "https://www.slovenia.info/en/stories/ljubljana-europe-s-best-city-destination-for-creativity-in-2026",
          "note": "National destination source corroborates this specific craft workshop rather than an invented visitor activity."
        }
      ]
    },
  ],
  "find-a-rabbit-in-a-soft-piece-of-sugar-in-asakusa": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://greatertokyo.jp/see-and-do/872/",
      "sources": [
        {
          "title": "Greater Tokyo: Asakusa Ame-shin",
          "url": "https://greatertokyo.jp/see-and-do/872/",
          "note": "Regional visitor resource identifies the beginner rabbit workshop, Hanakawado address and direct contact. Its linked operator website has a certificate problem."
        },
        {
          "title": "Japan National Tourism Organization: amezaiku in Asakusa",
          "url": "https://www.japan.travel/en/au/news-blog/create-adorable-confectionery-at-an-amezaiku-workshop-in-asakusa/",
          "note": "Official national tourism account corroborates the craft and workshop. Historical prices are not treated as current."
        }
      ]
    },
  ],
  "paint-a-line-in-meissens-blue-before-the-firing": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.erlebniswelt-meissen.com/en/do-it-yourself-bei-meissen-2026.html",
      "sources": [
        {
          "title": "MEISSEN: current DIY session",
          "url": "https://www.erlebniswelt-meissen.com/en/do-it-yourself-bei-meissen-2026.html",
          "note": "Specific public product with recommended age, object choices, duration and post-firing delivery."
        },
        {
          "title": "MEISSEN: visitor programme",
          "url": "https://www.erlebniswelt-meissen.com/en",
          "note": "Current calendar, location and distinction between admission and bookable activities."
        }
      ]
    },
  ],
  "learn-singapores-breakfast-rhythm-with-kaya-and-kopi": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://app.yakun.com/find-us",
      "sources": [
        {
          "title": "Ya Kun: find a Singapore outlet",
          "url": "https://app.yakun.com/find-us",
          "note": "Official route to branch-specific location and opening details."
        },
        {
          "title": "Ya Kun: kaya toast with butter",
          "url": "https://app.yakun.com/kaya-toast-with-butter.html",
          "note": "Current operator product description for the proposed order."
        },
        {
          "title": "Ya Kun: frequently asked questions",
          "url": "https://app.yakun.com/faq",
          "note": "Egg content, certification boundary and the distinction between outlets and menu products."
        }
      ]
    },
  ],
  "build-a-stockholm-lunch-from-the-food-hall-counter": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://en.ostermalmshallen.se/visit-us/",
      "sources": [
        {
          "title": "Östermalms Saluhall: visit",
          "url": "https://en.ostermalmshallen.se/visit-us/",
          "note": "Current hall address, regular hours and holiday exceptions."
        },
        {
          "title": "Östermalms Saluhall: traders and context",
          "url": "https://en.ostermalmshallen.se/",
          "note": "Operator's present food-hall context. Promotional rankings are not adopted."
        },
        {
          "title": "Visit Stockholm: Östermalm district",
          "url": "https://www.visitstockholm.com/see-do/attractions/district-guide-ostermalm/",
          "note": "City destination context for the market hall and neighbourhood."
        }
      ]
    },
  ],
  "taste-istanbuls-winter-in-a-glass-of-boza": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.vefa.com.tr/index.php?dil=en&sayfa=iletisim",
      "sources": [
        {
          "title": "Vefa: shop address and contact",
          "url": "https://www.vefa.com.tr/index.php?dil=en&sayfa=iletisim",
          "note": "Distinguishes the public Istanbul shop from the separate production location."
        },
        {
          "title": "Vefa: family history",
          "url": "https://www.vefa.com.tr/index.php?dil=en&sayfa=tarihce",
          "note": "Operator account of its local history and drink style, not independent adjudication of invention claims."
        },
        {
          "title": "GoTürkiye: Istanbul's winter drinks",
          "url": "https://goturkiye.com/branding/press-releases/the-unique-turkish-flavours-that-warm-up-istanbul-winters-salep-and-boza",
          "note": "National tourism context for the seasonal association of boza."
        }
      ]
    },
  ],
  "listen-to-prague-with-the-czech-philharmonic": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.ceskafilharmonie.cz/en/whats-on/",
      "sources": [
        {
          "title": "Czech Philharmonic: current programme",
          "url": "https://www.ceskafilharmonie.cz/en/whats-on/",
          "note": "Current home and touring events. Venue and city must be checked explicitly."
        },
        {
          "title": "Czech Philharmonic: individual tickets",
          "url": "https://www.ceskafilharmonie.cz/en/individual-concert-tickets/",
          "note": "Official public ticket route and purchase conditions."
        },
        {
          "title": "Czech Philharmonic: practical information",
          "url": "https://www.ceskafilharmonie.cz/en/practical-information/",
          "note": "Visitor and access guidance for attending performances."
        }
      ]
    },
  ],
  "hear-an-orchestra-find-its-shape-in-dublin": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.nch.ie/",
      "sources": [
        {
          "title": "National Concert Hall: current programme",
          "url": "https://www.nch.ie/",
          "note": "Official current events, including the resident orchestral programme."
        },
        {
          "title": "National Concert Hall: booking",
          "url": "https://www.nch.ie/plan-your-visit/book-your-tickets/",
          "note": "Direct ticket and box-office guidance."
        },
        {
          "title": "National Concert Hall: accessibility",
          "url": "https://www.nch.ie/plan-your-visit/accessibility/",
          "note": "Room-specific lift limits, wheelchair seating and assisted-listening arrangements."
        }
      ]
    },
  ],
  "give-a-lisbon-evening-to-a-film-you-did-not-choose-by-algorithm": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.cinemateca.pt/Programacao.aspx",
      "sources": [
        {
          "title": "Cinemateca Portuguesa: programme",
          "url": "https://www.cinemateca.pt/Programacao.aspx",
          "note": "Dated public screenings and programme context. Language and content must be checked session by session."
        },
        {
          "title": "Cinemateca Portuguesa: FAQ",
          "url": "https://www.cinemateca.pt/faqs.aspx",
          "note": "Separates public exhibition from archive services and explicitly prohibits visitor photography inside."
        },
        {
          "title": "Cinemateca Portuguesa: headquarters",
          "url": "https://www.cinemateca.pt/OutrasPaginas/Contactos/Sede.aspx",
          "note": "Official address for the main Lisbon site."
        }
      ]
    },
  ],
  "let-a-garden-change-your-pace-outside-marrakech": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.anima-garden.com/visit/",
      "sources": [
        {
          "title": "ANIMA: visit",
          "url": "https://www.anima-garden.com/visit/",
          "note": "Primary admission, opening and accessibility information."
        },
        {
          "title": "ANIMA: shuttle",
          "url": "https://www.anima-garden.com/shuttle/",
          "note": "Separate advance shuttle reservation and pickup details, subject to availability."
        },
        {
          "title": "Visit Marrakech: ANIMA Garden",
          "url": "https://visitmarrakech.com/en/listing/anima-garden/",
          "note": "Regional destination context and the garden's location outside the city."
        }
      ]
    },
  ],
  "find-a-garden-inside-seouls-old-waterworks": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://english.seoul.go.kr/may-seonyudo-park/",
      "sources": [
        {
          "title": "Seoul Metropolitan Government: Seonyudo Park",
          "url": "https://english.seoul.go.kr/may-seonyudo-park/",
          "note": "Municipal account of the former waterworks and present garden spaces."
        },
        {
          "title": "Seoul Metropolitan Government: visitor rules",
          "url": "https://english.seoul.go.kr/seonyudo-park-at-night/",
          "note": "Published public access context and restrictions on bicycles, rollerblades and scooters. Current notices take precedence."
        }
      ]
    },
  ],
  "pause-beneath-rios-towering-library-shelves": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.realgabinete.com.br/Visite-o-RGPL/Visiting-RGPL",
      "sources": [
        {
          "title": "Real Gabinete: visiting information",
          "url": "https://www.realgabinete.com.br/Visite-o-RGPL/Visiting-RGPL",
          "note": "Primary free-admission and weekday visiting information."
        },
        {
          "title": "Real Gabinete: library and cultural institution",
          "url": "https://www.realgabinete.com.br/",
          "note": "Current institutional context and separate route to reader registration."
        }
      ]
    },
  ],
  "test-an-assumption-at-santiagos-interactive-museum": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://mim.cl/planifica-tu-visita",
      "sources": [
        {
          "title": "MIM: plan your visit",
          "url": "https://mim.cl/planifica-tu-visita",
          "note": "Current visiting hours, services and calmer-session information. Check alerts as well as regular hours."
        },
        {
          "title": "MIM: interactive museum",
          "url": "https://mim.cl/museos/museo-interactivo-mirador",
          "note": "Primary description of the interactive rooms and public educational format."
        },
        {
          "title": "MIM: current notices",
          "url": "https://mim.cl/",
          "note": "Includes a dated 20 October weather closure. Reopening for a particular visit must be confirmed."
        },
        {
          "title": "MIM: official ticket portal",
          "url": "https://portal.mim.cl/comprar-entradas",
          "note": "Direct route to dated ticket availability, not evidence of a reserved place."
        }
      ]
    },
  ],
  "decode-old-paris-through-its-shop-signs": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.carnavalet.paris.fr/visiter/informations-pratiques?page=1",
      "sources": [
        {
          "title": "Musée Carnavalet: practical information",
          "url": "https://www.carnavalet.paris.fr/visiter/informations-pratiques?page=1",
          "note": "Current free permanent-collection access, opening, entry cutoffs and luggage rules."
        },
        {
          "title": "Paris Musées: Carnavalet's hidden histories",
          "url": "https://parismusees.paris.fr/en/node/4645",
          "note": "Official museum-network context for the galleries and the history of their presentation."
        }
      ]
    },
  ],
  "read-barcelonas-shape-from-the-montjuic-cable-car": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.telefericdemontjuic.cat/en",
      "sources": [
        {
          "title": "Telefèric de Montjuïc: official service and tickets",
          "url": "https://www.telefericdemontjuic.cat/en",
          "note": "Primary ticket route, seasonal information and service notices."
        },
        {
          "title": "Telefèric de Montjuïc: route and accessibility",
          "url": "https://www.telefericdemontjuic.cat/en/teleferic-information",
          "note": "Operator description of the 750-metre route and adapted facilities."
        }
      ]
    },
  ],
  "feel-the-scale-of-the-golden-gate-bridge-by-bike": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.goldengate.org/bridge/visiting-the-bridge/bikes-pedestrians/",
      "sources": [
        {
          "title": "Golden Gate Bridge: bicycles and pedestrians",
          "url": "https://www.goldengate.org/bridge/visiting-the-bridge/bikes-pedestrians/",
          "note": "Primary current access rules, sidewalk arrangements and cycling restrictions."
        },
        {
          "title": "National Park Service: bike the Golden Gate Bridge",
          "url": "https://www.nps.gov/thingstodo/bike-the-golden-gate-bridge.htm",
          "note": "Public activity context. The proposed guide does not bundle a Sausalito extension or return ferry."
        }
      ]
    },
  ],
  "cross-vancouver-by-seabus-and-watch-the-city-change": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.translink.ca/schedules-and-maps/seabus.aspx",
      "sources": [
        {
          "title": "TransLink: SeaBus schedules",
          "url": "https://www.translink.ca/schedules-and-maps/seabus.aspx",
          "note": "Primary route, crossing time, first and last sailings and variable frequency."
        },
        {
          "title": "TransLink: trip planner",
          "url": "https://www.translink.ca/trip-planner",
          "note": "Official planning route for live connections and the wider public transport journey."
        }
      ]
    },
  ],
  "draw-a-blue-pottery-pattern-in-jaipur": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://ramgopalbluepottery.in/hands-on/",
      "sources": [
        {
          "title": "Ram Gopal Blue Pottery: hands-on experience",
          "url": "https://ramgopalbluepottery.in/hands-on/",
          "note": "Current public workshop, languages, duration and later finishing arrangements."
        },
        {
          "title": "Development Commissioner for Handicrafts: blue pottery",
          "url": "https://handicrafts.nic.in/crafts/All_Crafts/Craft_Categories/Mud/Terracotta%26Pottery/Blue_pottery/Blue_potterywebpage.html",
          "note": "Government craft documentation of the quartz-based body and production process, not endorsement of a particular workshop."
        }
      ]
    },
  ],
  "make-instant-noodles-from-flour-in-ikeda": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.cupnoodles-museum.jp/en/osaka_ikeda/attractions/cr-factory/",
      "sources": [
        {
          "title": "CUPNOODLES MUSEUM OSAKA IKEDA: Chicken Ramen Factory",
          "url": "https://www.cupnoodles-museum.jp/en/osaka_ikeda/attractions/cr-factory/",
          "note": "Primary workshop process, paired participation, age requirements and reservation route."
        },
        {
          "title": "CUPNOODLES MUSEUM OSAKA IKEDA: FAQ",
          "url": "https://www.cupnoodles-museum.jp/en/osaka_ikeda/guide/faq/",
          "note": "Distinguishes the museum workshop from a production-factory visit and from My CUPNOODLES Factory."
        },
        {
          "title": "CUPNOODLES MUSEUM OSAKA IKEDA: opening",
          "url": "https://www.cupnoodles-museum.jp/en/osaka_ikeda/guide/admission/",
          "note": "Opening calendar and closure rules must be checked for the intended date."
        }
      ]
    },
  ],
  "lift-a-sheet-of-paper-from-water-in-tartu": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://typa.ee/en/typa-centre/workshops/handmade-paper/",
      "sources": [
        {
          "title": "TYPA: Handmade Paper",
          "url": "https://typa.ee/en/typa-centre/workshops/handmade-paper/",
          "note": "Primary workshop description, three A5 sheets, duration, ages and small-group format."
        },
        {
          "title": "Visit Estonia: craft paper at TYPA",
          "url": "https://visitestonia.com/en/craft-paper-workshop-in-typa",
          "note": "National destination listing confirming the public advance-booking offer and Tartu location."
        }
      ]
    },
  ],
  "build-a-seoul-lunch-with-tongin-markets-tokens": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://english.visitseoul.net/shopping/Tongin-Market_/282",
      "sources": [
        {
          "title": "Visit Seoul: Tongin Market",
          "url": "https://english.visitseoul.net/shopping/Tongin-Market_/282",
          "note": "Current official destination listing. Contradictory weekday information is disclosed rather than resolved by assumption."
        },
        {
          "title": "Korea.net: Tongin's lunchbox market",
          "url": "https://www.korea.net/NewsFocus/Society/view?articleId=117922",
          "note": "Historical government publication documenting tokens, trays and participating traders, not current prices or hours."
        }
      ]
    },
  ],
  "compare-baklavas-layers-at-a-karakoy-counter": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.karakoygulluoglu.com/blog/icerik/karakoy-gulluoglu-nereye-gitti",
      "sources": [
        {
          "title": "Karaköy Güllüoğlu: relocation and current address",
          "url": "https://www.karakoygulluoglu.com/blog/icerik/karakoy-gulluoglu-nereye-gitti",
          "note": "Distinguishes Kemankeş Caddesi 67 from the old car-park shop and supplies the source photograph."
        },
        {
          "title": "Karaköy Güllüoğlu: history",
          "url": "https://www.karakoygulluoglu.com/en/about-us",
          "note": "Primary family history. Invention and ranking claims are not treated as independent evidence."
        }
      ]
    },
  ],
  "give-a-green-mill-jazz-set-your-attention": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://greenmilljazz.com/calendar/",
      "sources": [
        {
          "title": "Green Mill: current calendar",
          "url": "https://greenmilljazz.com/calendar/",
          "note": "Primary live programme and event-specific times and charges."
        },
        {
          "title": "Green Mill: FAQs",
          "url": "https://greenmilljazz.com/faqs/",
          "note": "Confirms 21-plus entry, identification, cash-only payment, no reservations and no advance ticket sales."
        }
      ]
    },
  ],
  "learn-the-curve-on-a-fitzroy-bowling-green": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.barefootbowling.com.au/barefoot-bowls",
      "sources": [
        {
          "title": "Fitzroy Victoria: barefoot bowls",
          "url": "https://www.barefootbowling.com.au/barefoot-bowls",
          "note": "Primary two-hour public hire, equipment, demonstration and footwear conditions."
        },
        {
          "title": "Fitzroy Victoria: FAQs",
          "url": "https://www.barefootbowling.com.au/faq",
          "note": "Booking confirmation, weather, accessibility, family supervision and synthetic-green information."
        }
      ]
    },
  ],
  "pause-by-the-loch-in-dr-neils-garden": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.drneilsgarden.co.uk/visit-the-garden",
      "sources": [
        {
          "title": "Dr Neil's Garden: visiting",
          "url": "https://www.drneilsgarden.co.uk/visit-the-garden",
          "note": "Trust information for public opening, free entry and the garden's setting."
        },
        {
          "title": "Dr Neil's Garden: planning your visit",
          "url": "https://www.drneilsgarden.co.uk/planning-your-visit",
          "note": "Primary entrance directions, slopes, steps, visitor rules and current café closure."
        }
      ]
    },
  ],
  "give-chicago-an-hour-under-glass": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://garfieldconservatory.org/visit/",
      "sources": [
        {
          "title": "Garfield Park Conservatory: plan your visit",
          "url": "https://garfieldconservatory.org/visit/",
          "note": "Primary current admission, hours, access and visitor rules."
        },
        {
          "title": "Garfield Park Conservatory: indoor gardens",
          "url": "https://garfieldconservatory.org/gardens/indoor-gardens/",
          "note": "Primary context for the living indoor collection. Room access must be checked for the visit."
        }
      ]
    },
  ],
  "read-valencias-trading-history-in-a-stone-forest": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.valencia.es/es/-/infociudad-la-lonja-y-consulado-del-mar",
      "sources": [
        {
          "title": "Valencia municipality: La Lonja and Consulate of the Sea",
          "url": "https://www.valencia.es/es/-/infociudad-la-lonja-y-consulado-del-mar",
          "note": "Primary public hours, ticket route, architectural context and separate tower arrangements."
        },
        {
          "title": "Visit Valencia: the Silk Exchange",
          "url": "https://www.visitvalencia.com/en/what-to-do-valencia/valencian-culture/monuments-in-valencia/lonja-silk-exchange",
          "note": "Destination authority context for the columned hall and trading complex."
        }
      ]
    },
  ],
  "find-the-stone-inside-a-florentine-picture": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://opificiodellepietredure.cultura.gov.it/museo/biglietti/",
      "sources": [
        {
          "title": "Opificio delle Pietre Dure: museum tickets",
          "url": "https://opificiodellepietredure.cultura.gov.it/museo/biglietti/",
          "note": "Primary hours, public admission and authorised ticket route."
        },
        {
          "title": "Opificio delle Pietre Dure: museum and institution",
          "url": "https://opificiodellepietredure.cultura.gov.it/",
          "note": "Institutional collection context. Museum admission is distinct from conservation-laboratory access."
        }
      ]
    },
  ],
  "watch-edinburgh-appear-on-a-table": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.camera-obscura.co.uk/attractions/the-camera-obscura",
      "sources": [
        {
          "title": "Camera Obscura: the show",
          "url": "https://www.camera-obscura.co.uk/attractions/the-camera-obscura",
          "note": "Primary explanation of the daylight image and recorded poor-weather or after-dark alternative."
        },
        {
          "title": "Camera Obscura: accessibility",
          "url": "https://www.camera-obscura.co.uk/accessibility/",
          "note": "Stair count, absence of lift and practical visitor guidance."
        }
      ]
    },
  ],
  "read-rio-between-two-cable-car-stations": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.bondinho.com.br/pt",
      "sources": [
        {
          "title": "Parque Bondinho: official tickets and visitor information",
          "url": "https://www.bondinho.com.br/pt",
          "note": "Primary public access route for the Sugarloaf cable cars."
        },
        {
          "title": "Parque Bondinho: frequently asked questions",
          "url": "https://bondinho.com.br/perguntas-frequentes",
          "note": "Current ticket categories, weather interruptions and visitor conditions."
        }
      ]
    },
  ],
  "walk-at-canopy-height-in-singapore": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.nparks.gov.sg/visit/parks/central-catchment-nature-reserve/activities/hiking-nature-walk",
      "sources": [
        {
          "title": "NParks: Central Catchment hiking routes",
          "url": "https://www.nparks.gov.sg/visit/parks/central-catchment-nature-reserve/activities/hiking-nature-walk",
          "note": "Primary route, duration, hours, suitability and safety guidance."
        },
        {
          "title": "NParks: Central Catchment Nature Reserve",
          "url": "https://www.nparks.gov.sg/visit/parks/central-catchment-nature-reserve",
          "note": "Official reserve information and current visitor notices."
        }
      ]
    },
  ],
  "cross-the-east-river-above-the-traffic": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.rioc.ny.gov/community/transportation/tram",
      "sources": [
        {
          "title": "RIOC: tram information",
          "url": "https://www.rioc.ny.gov/community/transportation/tram",
          "note": "Current official route, payment, schedule and accessibility information."
        },
        {
          "title": "NYC 311: Roosevelt Island Tram",
          "url": "https://portal.311.nyc.gov/article/?kanumber=KA-01618",
          "note": "City information for the public transport connection."
        }
      ]
    },
  ],
  "set-a-small-mosaic-in-ravenna": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://kokomosaico.com/en/courses/two-hour-mosaic-workshop-ravenna",
      "sources": [
        {
          "title": "Koko Mosaico: two-hour course",
          "url": "https://kokomosaico.com/en/courses/two-hour-mosaic-workshop-ravenna",
          "note": "Primary description of materials, method, duration and approximate project size."
        },
        {
          "title": "Koko Mosaico: current course calendar",
          "url": "https://kokomosaico.com/en/courses/calendar",
          "note": "Short courses are by appointment, distinct from dated intensive courses."
        },
        {
          "title": "Ravenna Città del Mosaico: public short class",
          "url": "https://www.ravennacittadelmosaico.it/en/activity/tour-short-class-of-mosaic-in-ravenna/",
          "note": "Destination listing corroborates visitor access, address and Italian or English teaching. Confirm the booked language."
        }
      ]
    },
  ],
  "make-a-small-bamboo-object-in-hoi-an": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://tabooworkshop.com/",
      "sources": [
        {
          "title": "Taboo Bamboo Workshop: official site",
          "url": "https://tabooworkshop.com/",
          "note": "Primary craft business, Cẩm Thanh location and booking contact."
        },
        {
          "title": "Hội An Creative City: Taboo Bamboo Workshop",
          "url": "https://hoiancreativecity.com/en/taboo-bamboo-workshop-hoi-an",
          "note": "Municipal creative-city account of hands-on visitor participation and documentary workshop photographs."
        }
      ]
    },
  ],
  "arrange-mother-of-pearl-into-a-small-seoul-object": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://hwiho.imweb.me/Class",
      "sources": [
        {
          "title": "HWIHO: one-day and regular classes",
          "url": "https://hwiho.imweb.me/Class",
          "note": "Distinguishes small-object decoration from regular traditional craft teaching."
        },
        {
          "title": "HWIHO: reservations and contact",
          "url": "https://hwiho.imweb.me/Reservation",
          "note": "Primary route to confirm a class, language and fourth-floor access."
        }
      ]
    },
  ],
  "taste-almond-as-granita-in-noto": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.caffesicilia.it/",
      "sources": [
        {
          "title": "Caffè Sicilia: location and café",
          "url": "https://www.caffesicilia.it/",
          "note": "Primary café information and source of the documentary product photograph."
        },
        {
          "title": "Caffè Sicilia: current published menu",
          "url": "https://www.caffesicilia.it/wp-content/uploads/2026/10/31-menu-A5.pdf",
          "note": "Lists almond granita, serving formats, brioche and table-service charge. Availability must be checked on the day."
        }
      ]
    },
  ],
  "learn-what-liquor-means-at-a-london-pie-shop": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.manze.co.uk/",
      "sources": [
        {
          "title": "M. Manze: food and shop history",
          "url": "https://www.manze.co.uk/",
          "note": "Primary descriptions of pie, mash, parsley liquor and the Tower Bridge Road branch."
        },
        {
          "title": "M. Manze: branch opening times",
          "url": "https://www.manze.co.uk/opening-times",
          "note": "Check the specific branch rather than online delivery availability."
        }
      ]
    },
  ],
  "eat-currywurst-beneath-berlins-elevated-railway": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://www.konnopke-imbiss.de/en",
      "sources": [
        {
          "title": "Konnopke's: menu, location and opening",
          "url": "https://www.konnopke-imbiss.de/en",
          "note": "Primary information for the current kiosk and family history."
        },
        {
          "title": "Visit Berlin: Konnopke's",
          "url": "https://www.visitberlin.de/en/konnopke",
          "note": "Destination authority corroboration of the railway setting and public food stop."
        }
      ]
    },
  ],
  "mindelo-read-the-island-by-the-market-counter": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://capeverdeairports.com/pt/mindelo-sao-vicente/",
      "sources": [
        {
          "title": "Cabo Verde Airports: Mindelo",
          "url": "https://capeverdeairports.com/pt/mindelo-sao-vicente/",
          "note": "Destination information identifying the municipal market as a distinct town stop."
        },
        {
          "title": "Mindelo Host: Digital city guide",
          "url": "https://mindelohost.com/en/digital-guide",
          "note": "Local guidance identifying the produce hall and nearby services."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "lafayette-break-a-boudin-biscuit-downtown": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://thefrenchpresslafayette.com/menu/",
      "sources": [
        {
          "title": "The French Press: breakfast menu",
          "url": "https://thefrenchpresslafayette.com/menu/",
          "note": "The current boudin biscuit preparation and venue contacts."
        },
        {
          "title": "The French Press: downtown location",
          "url": "https://thefrenchpresslafayette.com/downtown/",
          "note": "Confirms the downtown address and published hours."
        },
        {
          "title": "Louisiana Endowment for the Humanities: Boudin",
          "url": "https://64parishes.org/entry/boudin",
          "note": "Historical and regional context for rice-filled boudin."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "sao-tome-follow-the-bay-from-the-public-marginal": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.eib.org/attachments/registers/160030937.pdf#page=237",
      "sources": [
        {
          "title": "São Tomé Marginal environmental study",
          "url": "https://www.eib.org/attachments/registers/160030937.pdf#page=237",
          "note": "Describes the public waterfront, old port and historic trade along the bay."
        },
        {
          "title": "IRD Engineering: the Marginal works",
          "url": "https://irdeng.com/2026/03/26/progress-at-the-agua-grande-coastal-protection-and-marginal-road-reconstruction-project/",
          "note": "Identifies the actual works and the road’s current role."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "sao-tome-read-a-defence-from-the-museum-court": [
    {
      "scope": "public_admission",
      "accessUrl": "https://turismo.gov.st/en/northern-sao-tome",
      "sources": [
        {
          "title": "São Tomé and Príncipe Tourism: city and fort",
          "url": "https://turismo.gov.st/en/northern-sao-tome",
          "note": "Official listing for the National Museum and fort."
        },
        {
          "title": "Navetur: city and historical sites",
          "url": "https://navetur.st/index.php/services/excursions/63-sightseeing/302-city-tour-introduction-to-the-colonial-history",
          "note": "Corroborates museum as a public visitor stop on a city tour."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "sao-lourenco-order-cheese-bread-with-the-coffee": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://saolourencocvb.com.br/perfil/cafe-da-mara-coffee-coffee/",
      "sources": [
        {
          "title": "São Lourenço visitors bureau: Café da Mara",
          "url": "https://saolourencocvb.com.br/perfil/cafe-da-mara-coffee-coffee/",
          "note": "Names the café, specialty coffee and pão de queijo."
        },
        {
          "title": "Minas Gerais visitor calendar: Mantiqueira food culture",
          "url": "https://www.minasgerais.com.br/portal/assets/docs/Calendario%20de%20Eventos%20Tur%C3%ADsticos%20de%20MG%202021.pdf#page=101",
          "note": "Regional context for cheese, coffee and pão de queijo. Not used for today’s hours."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "molinos-try-a-saltena-pastry-from-an-earthen-oven": [
    {
      "scope": "public_programme",
      "accessUrl": "https://www.haciendademolinos.com.ar.vcct2603.avnam.net/restaurante",
      "sources": [
        {
          "title": "Hacienda de Molinos: restaurant and hours",
          "url": "https://www.haciendademolinos.com.ar.vcct2603.avnam.net/restaurante",
          "note": "First-party description of the oven, dish and public lunch hours."
        },
        {
          "title": "Visit Argentina: Molinos",
          "url": "https://www.argentina.travel/en/activities/molinos",
          "note": "National visitor context for a day in Molinos and the valley."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "bettys-bay-follow-the-dry-side-of-the-dunes": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.overstrand.gov.za/strategies-plans-and-frameworks/management-plan-for-the-bettys-bay-beach-final-draft/?layout=file#page=44",
      "sources": [
        {
          "title": "Overstrand Municipality: Betty’s Bay Main Beach access plan",
          "url": "https://www.overstrand.gov.za/strategies-plans-and-frameworks/management-plan-for-the-bettys-bay-beach-final-draft/?layout=file#page=44",
          "note": "Identifies public parking, signposted dune access and conservation areas."
        },
        {
          "title": "Betty’s Bay Conservancy: living in the biosphere",
          "url": "https://bettysbayconservancy.co.za/wp-content/uploads/2024/12/BIOSPHERE-LIVING-ON-YOUR-HOLIDAY-IN-BETTYS-BAY-24-12-2024-Final-version.pdf#page=4",
          "note": "Practical guidance for visitors, public areas and wildlife."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "lofoten-see-why-a-church-needed-so-many-seats": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.lofotkatedralen.no/index.php",
      "sources": [
        {
          "title": "Church in Vågan: parish information",
          "url": "https://www.lofotkatedralen.no/index.php",
          "note": "Parish source for the wooden church, address and programme."
        },
        {
          "title": "Visit Lofoten: the Lofoten Cathedral",
          "url": "https://visitlofoten.com/en/lofotkatedralen/",
          "note": "Documents the building and seasonal fishing population. Verify visitor hours with the parish."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "lausanne-follow-the-two-spirals-at-sauvabelin": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.lausanne-tourisme.ch/fr/decouvrir/tour-de-sauvabelin/",
      "sources": [
        {
          "title": "Lausanne Tourisme: Tour de Sauvabelin",
          "url": "https://www.lausanne-tourisme.ch/fr/decouvrir/tour-de-sauvabelin/",
          "note": "Public tower, opening information, timber and ascent."
        },
        {
          "title": "City of Lausanne: park lighting",
          "url": "https://www-vali.lausanne.ch/vie-pratique/energies-et-eau/services-industriels/a-propos-sil/nos-activites/eclairage-public/eclairage-parcs.html",
          "note": "Confirms after-dark lighting limits around Sauvabelin."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "yogyakarta-follow-a-puppet-through-the-lit-screen": [
    {
      "scope": "public_programme",
      "accessUrl": "https://sonobudoyo.jogjaprov.go.id/id/acara",
      "sources": [
        {
          "title": "Sonobudoyo: current programme calendar",
          "url": "https://sonobudoyo.jogjaprov.go.id/id/acara",
          "note": "Dates and types of public performance. Check the listing for the exact date of your visit."
        },
        {
          "title": "Museum Sonobudoyo: pagelaran wayang",
          "url": "https://sonobudoyo.jogjaprov.go.id/id/information",
          "note": "The museum describes the space and its shortened public wayang format."
        },
        {
          "title": "Yogyakarta Culture Department: museum directory",
          "url": "https://wkmdisbuddiy.jogjaprov.go.id/museum",
          "note": "Lists the institution and distinguishes public performances from the museum galleries."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "kamakura-choose-how-the-shirasu-reaches-the-bowl": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://www.ne.jp/asahi/sirasu/kanhama/sirasuya.html",
      "sources": [
        {
          "title": "Shirasuya: Kanhama Suisan",
          "url": "https://www.ne.jp/asahi/sirasu/kanhama/sirasuya.html",
          "note": "Operator information for the fishing company’s port-side restaurant."
        },
        {
          "title": "Kanagawa Prefecture: Shirasuya in Koshigoe",
          "url": "https://www.pref.kanagawa.jp/osirase/0602/feelshonan/gourmet/1344/index.html",
          "note": "Gives location, access from the station, hours and likely alternatives outside shirasu season."
        },
        {
          "title": "Kanagawa Prefecture: Shirasu",
          "url": "https://www.pref.kanagawa.jp/docs/mx7/cnt/f430693/zukan-shirasu.html",
          "note": "Describes the local fish and January 1 to March 10 fishing closure."
        },
        {
          "title": "Enoshima Electric Railway: Koshigoe",
          "url": "https://www.enoden.co.jp/en/train/station/koshigoe/",
          "note": "Public rail stop and connections for the harbour area."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "accra-read-a-courtyard-at-osu-castle": [
    {
      "scope": "public_admission",
      "accessUrl": "https://exploreghanaguide.com/things-to-do/osu-castle-christiansborg",
      "sources": [
        {
          "title": "Explore Ghana Guide: Osu Castle access",
          "url": "https://exploreghanaguide.com/things-to-do/osu-castle-christiansborg",
          "note": "Summarises the museum board’s broader published hours and security-zone limitations."
        },
        {
          "title": "Ghana Tourism Authority: Christiansborg Castle",
          "url": "https://visitghana.com/christiansborg-osu-castle/",
          "note": "Published visiting restrictions and Friday information for the security area."
        },
        {
          "title": "UNESCO World Heritage Centre: Ghana’s forts and castles",
          "url": "https://whc.unesco.org/en/list/34/",
          "note": "Provides the wider historical context of the coastal sites and their connections to trade and enslavement."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "kobarid-walk-into-the-limestone-room-at-kozjak": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.soca-valley.com/en/in-search-of-adventure/nature/2020122809482088/kozjak-waterfalls/",
      "sources": [
        {
          "title": "Soča Valley, Kozjak access and hours",
          "url": "https://www.soca-valley.com/en/in-search-of-adventure/nature/2020122809482088/kozjak-waterfalls/",
          "note": "Managed season, public approach, walking estimate and no-swimming rule."
        },
        {
          "title": "Kobarid Museum historical trail",
          "url": "https://www.kobariski-muzej.si/en/guided-tours/the-kobarid-historical-trail/",
          "note": "Locates the waterfall on a longer local route, which is a separate choice."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "sao-paulo-sunday-matinal-station-concert": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://salasaopaulo.art.br/salasp/pt/programacao-ingressos?Temporadas=Matinais",
      "scope": "public_programme",
      "sources": [
        {
          "title": "Sala São Paulo, Matinais calendar",
          "url": "https://salasaopaulo.art.br/salasp/pt/programacao-ingressos?Temporadas=Matinais",
          "note": "Dates and booking details for morning concerts."
        },
        {
          "title": "Sala São Paulo, ticket information",
          "url": "https://salasaopaulo.com.br/salasp/pt/informacoes-ingressos",
          "note": "Ticket release, box office and arrival rules."
        }
      ]
    },
  ],
  "try-a-herbal-foot-bath-in-seouls-medicine-market-district": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=187821",
      "sources": [
        {
          "title": "Seoul K-Medi Center (서울한방진흥센터)-  VISITKOREA",
          "url": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=187821",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Seoul K-Medi Center",
          "url": "https://kmedi.ddm.go.kr/en/experience/experience1.php",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Seoul K-Medi Center",
          "url": "https://kmedi.ddm.go.kr/en/experience/experience4.php",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "trace-the-old-path-of-iron-at-carrie-blast-furnaces": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://riversofsteel.com/experiences/tours/",
      "sources": [
        {
          "title": "Tours — Rivers of Steel",
          "url": "https://riversofsteel.com/experiences/tours/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Source for Carrie Blast Furnaces",
          "url": "https://pittsburghlaborhistorytrail.org/carrie-furnaces/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "kingston-break-through-the-crust-of-a-patty": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://www.devonhouseja.com/restaurantsandshops/devon-house-bakery-",
      "sources": [
        {
          "title": "Devon House: the bakery",
          "url": "https://www.devonhouseja.com/restaurantsandshops/devon-house-bakery-",
          "note": "First-party listing, courtyard setting and patty service."
        },
        {
          "title": "Jamaica Tourist Board: finding a patty in Jamaica",
          "url": "https://www.jtbonline.org/wp-content/uploads/Visit-Jamaica-Newsletter.pdf#page=6",
          "note": "Bureau context and Devon House Bakery listing."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "yoichi-nikka-coal-fired-stills": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://reserva.be/nikkayoichi/",
      "sources": [
        {
          "title": "Yoichi tour reservation",
          "url": "https://reserva.be/nikkayoichi/",
          "note": "Reservation and operating conditions for the guided visit."
        },
        {
          "title": "Nikka’s distillery facilities",
          "url": "https://www.nikka.com/en/distilleries/yoichi/visit/guide/",
          "note": "Describes the still house, access boundaries and tasting hall."
        },
        {
          "title": "Japan National Tourism Organization distillery guide",
          "url": "https://www.japan.travel/en/spot/1928/",
          "note": "Provides regional context and explains the English audio guide."
        }
      ]
    },
  ],
  "vienna-steirereck-seasonal-menu": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.steirereck.org/en/steirereck/tisch",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://www.steirereck.org/en/steirereck/tisch",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://www.steirereck.org/en/steirereck",
          "note": "Programme or location context for planning this particular experience."
        },
        {
          "title": "Additional visitor information",
          "url": "https://www.wien.info/en/dine-drink/viennese-cuisine/moderne-wiener-kueche-1095386",
          "note": "Additional published details for checking the experience and location."
        }
      ]
    },
  ],
  "turn-a-drawing-into-a-rug-in-singapore": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://tuftclub.com/products/rug-tufting-workshop-25x25cm",
      "sources": [
        {
          "title": "Tuft Club: small rug workshop",
          "url": "https://tuftclub.com/products/rug-tufting-workshop-25x25cm",
          "note": "Current dimensions, duration, instruction, age and finishing timeline."
        },
        {
          "title": "Tuft Club: FAQ",
          "url": "https://tuftclub.com/pages/faq",
          "note": "Studio arrangements and preparation for the workshop."
        }
      ]
    },
  ],
  "tokyo-suntory-hall-concert": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.suntory.com/culture-sports/suntoryhall/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://www.suntory.com/culture-sports/suntoryhall/",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://en.japanphil.or.jp/forvisitor/",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    },
  ],
  "singapore-crafune-cardholder": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://crafune.com/en-au/products/cardholder-workshop",
      "sources": [
        {
          "title": "Haji Lane Cardholder Workshop",
          "url": "https://crafune.com/en-au/products/cardholder-workshop",
          "note": "Identifies the branch, workshop and saddle-stitching technique."
        },
        {
          "title": "Pelago workshop listing",
          "url": "https://www.pelago.com/en/activity/pn351-diy-leathermaking-workshop-crafune-singapore/",
          "note": "Published descriptions of workshop variants and participant roles."
        }
      ]
    },
  ],
  "shimamoto-yamazaki-monozukuri": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.suntory.com/factory/yamazaki/news/detail/how_to_make_a_reservation.html",
      "sources": [
        {
          "title": "Current primary booking notice",
          "url": "https://www.suntory.com/factory/yamazaki/news/detail/how_to_make_a_reservation.html",
          "note": "Current primary booking notice."
        },
        {
          "title": "Primary visitor rules",
          "url": "https://www.suntory.com/factory/qa/",
          "note": "Primary visitor rules."
        },
        {
          "title": "2023 renovation context, not current pricing",
          "url": "https://www.suntory.com/news/article/14475E.html",
          "note": "2023 renovation context, not current pricing."
        }
      ]
    },
  ],
  "nairobi-karura-forest-trails": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://friendsofkarura.org/essential-information/",
      "sources": [
        {
          "title": "Karura essential visitor information",
          "url": "https://friendsofkarura.org/essential-information/",
          "note": "Current gate, payment and entry-time information used ahead of older activity-page timings."
        },
        {
          "title": "Karura forest activities",
          "url": "https://friendsofkarura.org/forest-activities/",
          "note": "Official context for walking routes and permitted forest activities."
        }
      ]
    },
  ],
  "mexico-city-zinco-basement-jazz": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://zincojazz.com/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://zincojazz.com/",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://mexicocity.cdmx.gob.mx/venues/zinco-jazz-club/?lang=en",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    },
  ],
  "meet-the-trees-at-canopy-height-in-kew": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.kew.org/kew-gardens/whats-in-the-gardens/treetop-walkway",
      "sources": [
        {
          "title": "Kew: Treetop Walkway",
          "url": "https://www.kew.org/kew-gardens/whats-in-the-gardens/treetop-walkway",
          "note": "Height, stairs, tree species and access precautions."
        },
        {
          "title": "Kew: opening times",
          "url": "https://www.kew.org/kew-gardens/visit-kew-gardens/opening-and-closing-times",
          "note": "Separate attraction hours and seasonal changes."
        }
      ]
    },
  ],
  "london-ronnie-scotts-main-club": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.ronniescotts.co.uk/visit/plan-your-visit",
      "sources": [
        {
          "title": "Primary access and room rules",
          "url": "https://www.ronniescotts.co.uk/visit/plan-your-visit",
          "note": "Primary access and room rules."
        },
        {
          "title": "Current programme",
          "url": "https://www.ronniescotts.co.uk/",
          "note": "Check the current programme for dates and performance details."
        }
      ]
    },
  ],
  "cape-town-boulders-penguin-boardwalk": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.sanparks.org/parks/table-mountain/what-to-do/attractions/boulders-penguin-colony",
      "sources": [
        {
          "title": "Boulders penguin boardwalk visitor information",
          "url": "https://www.sanparks.org/parks/table-mountain/what-to-do/attractions/boulders-penguin-colony",
          "note": "Published access and activity information for this visitor experience."
        },
        {
          "title": "Boulders penguin boardwalk programme context",
          "url": "https://www.sanparks.org/wp-content/uploads/2024/02/boulders-brochure.pdf",
          "note": "Additional published programme or visitor context."
        }
      ]
    },
  ],
  "buenos-aires-costanera-sur-wetland": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://buenosaires.gob.ar/gcaba_historico/vicejefatura/ambiente/reservasecologicas/reserva-ecologica-costanera-sur",
      "sources": [
        {
          "title": "Costanera Sur reserve access",
          "url": "https://buenosaires.gob.ar/gcaba_historico/vicejefatura/ambiente/reservasecologicas/reserva-ecologica-costanera-sur",
          "note": "Seasonal hours, public gates and wetland context."
        },
        {
          "title": "Buenos Aires city visitor guide",
          "url": "https://turismo.buenosaires.gob.ar/en/article/costanera-sur-ecological-reserve",
          "note": "Documents the reserve’s setting and public walks."
        }
      ]
    },
  ],
  "broc-maison-cailler-chocolate-tasting": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.cailler.ch/en/visit-maison-cailler",
      "sources": [
        {
          "title": "Maison Cailler tickets and directions",
          "url": "https://www.cailler.ch/en/visit-maison-cailler",
          "note": "Operator’s timed ticket information, location and visit format."
        },
        {
          "title": "Musées en Gruyère visitor guide",
          "url": "https://musees-en-gruyere.ch/en/maison-cailler/",
          "note": "Regional visitor information about the chocolate route and tasting."
        }
      ]
    },
  ],
  "asuncion-follow-the-bay-from-the-costanera": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.asuncion.gov.py/cultura-turismo/paseo-de-la-guarania-se-erige-en-el-espacio-turista-roga-de-la-costanera-como-un-homenaje-al-creador-de-este-genero-musical-jose-asuncion-flores",
      "sources": [
        {
          "title": "Municipalidad de Asunción: Turista Róga and the Costanera",
          "url": "https://www.asuncion.gov.py/cultura-turismo/paseo-de-la-guarania-se-erige-en-el-espacio-turista-roga-de-la-costanera-como-un-homenaje-al-creador-de-este-genero-musical-jose-asuncion-flores",
          "note": "Identifies the public waterfront starting point."
        },
        {
          "title": "Municipalidad de Asunción: bird guide",
          "url": "https://www.asuncion.gov.py/wp-content/uploads/2022/11/Gui%CC%81a-de-Aves.pdf#page=11",
          "note": "Describes the bay habitats and the changes associated with the Costanera."
        },
        {
          "title": "Asunción City: Costanera route",
          "url": "https://asuncioncity.com/en/place/costanera-de-asuncion/",
          "note": "Describes the public promenade and the view across the bay."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "asuncion-fit-an-old-house-into-a-changing-city": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.asuncion.gov.py/cultura-turismo/museo-memoria-de-la-ciudad-ofrece-un-recorrido-por-la-historia-en-la-casa-viola-del-centro-cultural-de-la-ciudad-carlos-colombino-manzana-de-la-rivera",
      "sources": [
        {
          "title": "Municipalidad de Asunción: Museo Memoria de la Ciudad",
          "url": "https://www.asuncion.gov.py/cultura-turismo/museo-memoria-de-la-ciudad-ofrece-un-recorrido-por-la-historia-en-la-casa-viola-del-centro-cultural-de-la-ciudad-carlos-colombino-manzana-de-la-rivera",
          "note": "Official collection and public visit information for Casa Viola."
        },
        {
          "title": "Cultura y Turismo de Asunción: Manzana de la Rivera",
          "url": "https://cultura.asuncion.gov.py/manzana",
          "note": "Official guide to the different buildings, including Casa Viola."
        },
        {
          "title": "Ahendu: current Asunción museum hours",
          "url": "https://ahendu.com.py/agenda/museos-y-centros-culturales-asuncion",
          "note": "Recent independent listing of access and hours by building."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "wilderness-touw-canoe": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.sanparks.org/parks/garden-route/what-to-do/activities/water-sports",
      "sources": [
        {
          "title": "Primary canoe-hire and river route",
          "url": "https://www.sanparks.org/parks/garden-route/what-to-do/activities/water-sports",
          "note": "Primary canoe-hire and river route."
        },
        {
          "title": "Primary access point",
          "url": "https://www.sanparks.org/parks/garden-route/camps/wilderness-ebb-and-flow",
          "note": "Primary access point."
        },
        {
          "title": "Current park section brochure",
          "url": "https://www.sanparks.org/wp-content/uploads/2026/01/Garden-Route-National-Park-Wilderness-Section.pdf",
          "note": "Current park section brochure."
        }
      ]
    },
  ],
  "take-a-sauna-break-inside-a-milan-tram": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.qcterme.com/destinations/milano/qc-spa-milano/admissions-prices-milano",
      "sources": [
        {
          "title": "QC Milano: admissions",
          "url": "https://www.qcterme.com/destinations/milano/qc-spa-milano/admissions-prices-milano",
          "note": "Entry products, age restrictions and included items."
        },
        {
          "title": "QC Milano: wellness path",
          "url": "https://www.qcterme.com/destinations/milano/qc-spa-milano/wellness-path-milano",
          "note": "Tram sauna and other current facilities."
        },
        {
          "title": "QC: FAQ",
          "url": "https://www.qcterme.com/faq",
          "note": "Booking, preparation and access-rule links."
        }
      ]
    },
  ],
  "queenstown-luge-gravity-track": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://queenstown.skyline.co.nz/things-to-do/queenstown-luge/",
      "sources": [
        {
          "title": "Queenstown luge and booking conditions",
          "url": "https://queenstown.skyline.co.nz/things-to-do/queenstown-luge/",
          "note": "Current first-ride session rules, advance arrival, same-day use and operation caveats."
        },
        {
          "title": "Luge safety",
          "url": "https://queenstown.skyline.co.nz/things-to-do/queenstown-luge/safety/",
          "note": "Riding controls, briefing, age and height requirements and safe conduct."
        }
      ]
    },
  ],
  "quebec-strom-riverside-baths": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.stromspa.com/en/products/entry-to-the-thermal-experience-old-quebec-1",
      "sources": [
        {
          "title": "Strøm Old Quebec thermal entry",
          "url": "https://www.stromspa.com/en/products/entry-to-the-thermal-experience-old-quebec-1",
          "note": "Location-specific thermal-entry product and current purchase conditions."
        },
        {
          "title": "Strøm planning and visitor rules",
          "url": "https://www.stromspa.com/en/pages/plan-your-visit",
          "note": "Preparation, behaviour and bathing information, without adopting medical or therapeutic claims."
        },
        {
          "title": "Strøm Old Quebec opening hours and mobility access",
          "url": "https://www.stromspa.com/en/pages/contact-us",
          "note": "Location-specific hours, holiday schedule and the operator’s published mobility limitations."
        },
        {
          "title": "Strøm terms of service",
          "url": "https://www.stromspa.com/en/policies/terms-of-service",
          "note": "Standard age threshold, gift-card conditions and online purchase activation delay."
        }
      ]
    },
  ],
  "puebla-read-the-room-built-around-books": [
    {
      "scope": "public_admission",
      "accessUrl": "https://museospuebla.puebla.gob.mx/museos",
      "sources": [
        {
          "title": "Museos Puebla visitor directory",
          "url": "https://museospuebla.puebla.gob.mx/museos",
          "note": "Public hours and access listing for the Biblioteca Palafoxiana."
        },
        {
          "title": "Mexico’s cultural information service",
          "url": "https://sic.cultura.gob.mx/ficha.php?table=museo&table_id=1664",
          "note": "Federal description of the library, address and the collection."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "puebla-compare-moles-in-three-bites": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://www.opentable.com.mx/el-mural-de-los-poblanos?lang=en",
      "sources": [
        {
          "title": "El Mural de los Poblanos reservation listing",
          "url": "https://www.opentable.com.mx/el-mural-de-los-poblanos?lang=en",
          "note": "Carries the restaurant’s menu and live reservation route."
        },
        {
          "title": "Michelin Guide, Mural de los Poblanos",
          "url": "https://guide.michelin.com/mx/es/puebla/heroica-puebla-de-zaragoza_2015740/restaurante/mural-de-los-poblanos",
          "note": "Names the three-mole plate and locates the restaurant near the cathedral."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "oahu-read-hawaiian-hall-across-three-floors": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.bishopmuseum.org/visit/",
      "sources": [
        {
          "title": "Bishop Museum visitor information",
          "url": "https://www.bishopmuseum.org/visit/",
          "note": "Visitor access, hours, location and facilities on the museum campus."
        },
        {
          "title": "Bishop Museum signature galleries",
          "url": "https://www.bishopmuseum.org/exhibits-and-programs/galleries/",
          "note": "Describes Hawaiian Hall by floor, including Kai Ākea, Wao Kanaka and Wao Lani."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "nantes-order-from-an-art-nouveau-brasserie": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://www.lacigale.com/carte-menu-brasserie-nantes/",
      "sources": [
        {
          "title": "La Cigale menus and service",
          "url": "https://www.lacigale.com/carte-menu-brasserie-nantes/",
          "note": "Current menu route, service formats and the address on Place Graslin."
        },
        {
          "title": "Le Monde’s 2026 profile of La Cigale",
          "url": "https://www.lemonde.fr/series-d-ete/article/2026/08/02/a-nantes-une-escouade-de-fourmis-au-service-des-charmes-de-la-brasserie-la-cigale_6737255_3451060.html",
          "note": "Firsthand reporting on the room, producers and the classic fish and beurre blanc example."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "mumbai-taste-the-tart-berries-in-a-parsi-pulao": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://www.zomato.com/mumbai/britannia-co-restaurant-since-1923-fort/order",
      "sources": [
        {
          "title": "Britannia & Co.: menu listing",
          "url": "https://www.zomato.com/mumbai/britannia-co-restaurant-since-1923-fort/order",
          "note": "Actual restaurant address and menu supplied for the listing."
        },
        {
          "title": "FEZANA: community culinary history",
          "url": "https://zoroastrians.net/wp-content/uploads/2012/12/fezana-silver-jubilee-eat-live-pray-a-celebration-of-zarathushti-culture-and-cuisine.pdf#page=32",
          "note": "Documents the connection between the restaurant’s pulao and Iranian zereshk rice."
        },
        {
          "title": "Hindustan Times: sourcing of the berries",
          "url": "https://www.hindustantimes.com/cities/mumbai-news/how-the-berry-pulao-is-being-hit-by-iran-stir-101768503981327.html",
          "note": "Owner describes possible interruptions in availability of the imported berries."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "mumbai-find-the-turn-in-the-oval-facades": [
    {
      "scope": "public_admission",
      "accessUrl": "https://whc.unesco.org/en/list/1480",
      "sources": [
        {
          "title": "UNESCO: Mumbai’s Victorian Gothic and Art Deco ensembles",
          "url": "https://whc.unesco.org/en/list/1480",
          "note": "Identifies the buildings on opposite sides of the Oval."
        },
        {
          "title": "Art Deco Mumbai Trust: Oval walk",
          "url": "https://www.artdecomumbai.com/guided-tours/",
          "note": "Optional public guided walk and route information."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "mindelo-read-the-port-in-the-museum-of-the-sea": [
    {
      "scope": "public_admission",
      "accessUrl": "https://ipc.cv/en/museus/museu-do-mar/",
      "sources": [
        {
          "title": "Instituto do Património Cultural: Museu do Mar",
          "url": "https://ipc.cv/en/museus/museu-do-mar/",
          "note": "First-party museum information, photographs and normal visiting hours."
        },
        {
          "title": "Cabo Verde: Museu do Mar rehabilitation project",
          "url": "https://ugpe.gov.cv/uploads/TDR_Museu_do_MAR_EN_FINAL_763da0bd11.pdf",
          "note": "Public documentation on the building and planned works. Confirm current access with the museum."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "las-vegas-follow-a-quiet-phrase-at-reynolds-hall": [
    {
      "scope": "public_programme",
      "accessUrl": "https://thesmithcenter.com/tickets/las-vegas-philharmonic/",
      "sources": [
        {
          "title": "The Smith Center: Las Vegas Philharmonic",
          "url": "https://thesmithcenter.com/tickets/las-vegas-philharmonic/",
          "note": "Current concert listing and tickets for the resident orchestra."
        },
        {
          "title": "The Smith Center: Reynolds Hall",
          "url": "https://thesmithcenter.com/tickets/reynolds-hall/",
          "note": "Identifies the venue, balconies and stage and provides a view of the auditorium."
        },
        {
          "title": "FOX5 Las Vegas: the Philharmonic in rehearsal and performance",
          "url": "https://www.fox5vegas.com/2026/10/27/las-vegas-philharmonic-announces-holiday-concerts-with-handels-messiah-very-vegas-christmas/",
          "note": "Recent reporting on the orchestra’s public programme in Reynolds Hall."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "kaohsiung-follow-the-port-tracks-across-hamasen": [
    {
      "scope": "public_admission",
      "accessUrl": "https://khh.travel/zh-tw/attractions/detail/206/",
      "sources": [
        {
          "title": "Kaohsiung Travel: Hamasen Railway Cultural Park",
          "url": "https://khh.travel/zh-tw/attractions/detail/206/",
          "note": "Describes the former station and surviving rails, current access and the connection to Pier-2 and KW2."
        },
        {
          "title": "Kaohsiung Travel: the port by light rail",
          "url": "https://khh.travel/en/travel/lightrail-artery/",
          "note": "Locates the platforms and museums along the waterfront route, with practical transport connections."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "george-town-watch-a-house-use-its-open-sky": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.pinangperanakanmansion.com.my/",
      "sources": [
        {
          "title": "Pinang Peranakan Mansion visitor information",
          "url": "https://www.pinangperanakanmansion.com.my/",
          "note": "Public museum, address, ticketing and building details."
        },
        {
          "title": "Penang Tourism, George Town visitor map",
          "url": "https://www.mypenang.gov.my/uploads/downloads/PTM-ENG2026-1.pdf",
          "note": "District layout and official destination context."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "dunedin-find-a-shop-front-on-wheels-at-toitu": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.toituosm.com/visit/plan-your-visit",
      "sources": [
        {
          "title": "Toitū visitor information",
          "url": "https://www.toituosm.com/visit/plan-your-visit",
          "note": "Public entry, opening hours and accessibility."
        },
        {
          "title": "Dunedin visitor information for Toitū",
          "url": "https://www.dunedinnz.com/visit/see-and-do/tours/heritage/toit-otago-settlers-museum",
          "note": "Municipal visitor profile and location for the transport displays."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "conaripe-termas-geometricas": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.termasgeometricas.cl/compra.html",
      "sources": [
        {
          "title": "Termas Geométricas visitor information",
          "url": "https://www.termasgeometricas.cl/compra.html",
          "note": "Published access and activity information for this visitor experience."
        },
        {
          "title": "Termas Geométricas",
          "url": "https://www.termasgeometricas.cl/",
          "note": "Facility photographs and local access information."
        }
      ]
    },
  ],
  "conaripe-hear-the-hosts-tell-pucuras-story": [
    {
      "scope": "public_programme",
      "accessUrl": "https://serviciosturisticos.sernatur.cl/14761-agencia-fortin-mapuche",
      "sources": [
        {
          "title": "SERNATUR: Agencia Fortín Mapuche",
          "url": "https://serviciosturisticos.sernatur.cl/14761-agencia-fortin-mapuche",
          "note": "Official operator listing for Pucura."
        },
        {
          "title": "SERNATUR: Coñaripe to Pucura",
          "url": "https://chileestuyo.cl/itinerarios/conecta-con-la-sabiduria-huilliche/",
          "note": "Public visitor itinerary describes the family route and food service."
        },
        {
          "title": "Memorias del Siglo XX: Angélica Chincolef Huenuman",
          "url": "https://memoriasdelsigloxx.cl/601/articles-124493_archivo.pdf#page=12",
          "note": "First-person public account of the hosts’ work and public guiding."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "conaripe-follow-calafquen-from-the-town-shore": [
    {
      "scope": "public_admission",
      "accessUrl": "https://sietelagos.cl/localidades-y-atractivos/conaripe/",
      "sources": [
        {
          "title": "Panguipulli Sietelagos: Coñaripe",
          "url": "https://sietelagos.cl/localidades-y-atractivos/conaripe/",
          "note": "Municipal visitor guide to the town and the shore."
        },
        {
          "title": "Chilean Ministry of Public Works: Coñaripe waterfront",
          "url": "https://www.mop.gob.cl/archivos/2022/08/Informe_Final_PCI_Infraestructura_Turistica_Conaripe_Panguipulli.pdf#page=6",
          "note": "Public project detail and local community context."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "busan-follow-the-suyeong-waterline-at-naru-park": [
    {
      "scope": "public_observation",
      "accessUrl": "https://www.busan.go.kr/park/parkinfo03",
      "sources": [
        {
          "title": "City of Busan park information",
          "url": "https://www.busan.go.kr/park/parkinfo03",
          "note": "Municipal profile and Suyeong river setting."
        },
        {
          "title": "Haeundae district, APEC Naru Park",
          "url": "https://www.haeundae.go.kr/tour/board/view.do?boardId=BBS_0000103&dataSid=3000153&menuCd=DOM_000000301001000000",
          "note": "Public access near BEXCO and current park identification."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "brumadinho-count-the-ridges-from-serra-da-moeda": [
    {
      "scope": "public_observation",
      "accessUrl": "https://www.minasgerais.com.br/pt/atracoes/brumadinho/topo-do-mundo",
      "sources": [
        {
          "title": "Minas Gerais Tourism: Topo do Mundo",
          "url": "https://www.minasgerais.com.br/pt/atracoes/brumadinho/topo-do-mundo",
          "note": "State tourism listing identifying the viewpoint, public access directions and usual hours."
        },
        {
          "title": "Brumadinho Tourism: visitor map",
          "url": "https://turismobrumadinho.com/wp-content/uploads/2021/12/2021.12.15_mapa.pdf#page=1",
          "note": "Places the lookout in the local network of routes and districts."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "brumadinho-compare-two-minas-bean-dishes-at-lunch": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://www.inhotim.org.br/visite/alimentacao/",
      "sources": [
        {
          "title": "Inhotim: alimentação",
          "url": "https://www.inhotim.org.br/visite/alimentacao/",
          "note": "Portuguese visitor page with accurate lunch hours and the regional buffet format."
        },
        {
          "title": "Comedoria Oiticica: published menu",
          "url": "https://www.inhotim.org.br/wp-content/uploads/2026/07/Cardapio_Comedoria-Oiticica.pdf",
          "note": "Lists the rotating Minas dishes, including tutu, tropeiro, plain beans and couve."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "bizerte-read-the-reeds-from-ichkeul-trail": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.anpe.nat.tn/Fr/parcichkeul_11_186",
      "sources": [
        {
          "title": "Tunisia environment agency: Parc Ichkeul",
          "url": "https://www.anpe.nat.tn/Fr/parcichkeul_11_186",
          "note": "Official park, visitor and authorization details."
        },
        {
          "title": "UNESCO: Ichkeul National Park",
          "url": "https://whc.unesco.org/en/list/8/",
          "note": "Wetland habitat, salinity and migratory waterbird context."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "baku-ride-the-grade-above-the-boulevard": [
    {
      "scope": "public_admission",
      "accessUrl": "https://b04-ep-media-prod.azureedge.net/pickerdocuments/ATB_Baku_City_Broshure_ENG_572681_original.pdf#page=12",
      "sources": [
        {
          "title": "Azerbaijan Tourism Board: Baku city guide",
          "url": "https://b04-ep-media-prod.azureedge.net/pickerdocuments/ATB_Baku_City_Broshure_ENG_572681_original.pdf#page=12",
          "note": "Official city route information on the funicular and public viewpoint."
        },
        {
          "title": "Inn.az: Baku funicular visitor guide",
          "url": "https://inn.az/en/blog/baku-funicular-ticket-prices-opening-hours-and-visitor-guide-for-2026",
          "note": "Corroborates station locations and operational access. Confirm the timetable on the day."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "apia-look-from-the-veranda-into-vailima": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.samoa.travel/plan-book/activities/robert-louis-stevenson-museum-rls-museum/",
      "sources": [
        {
          "title": "Samoa Tourism Authority: Robert Louis Stevenson Museum",
          "url": "https://www.samoa.travel/plan-book/activities/robert-louis-stevenson-museum-rls-museum/",
          "note": "Published hours, admission, contact and house rules for visiting Vailima."
        },
        {
          "title": "Robert Louis Stevenson literary resource: Vailima",
          "url": "https://robert-louis-stevenson.org/109-samoa-museum-western-samoa/",
          "note": "Documents the museum foundation, restoration and opening to the public in 1994."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "apia-follow-the-forest-path-up-mount-vaea": [
    {
      "scope": "public_observation",
      "accessUrl": "https://www.samoa.travel/plan-book/activities/mt-vaea",
      "sources": [
        {
          "title": "Samoa Tourism Authority: Mount Vaea",
          "url": "https://www.samoa.travel/plan-book/activities/mt-vaea",
          "note": "Describes the two public routes, forest path, timing and wet-weather concerns."
        },
        {
          "title": "Samoa Tourism Authority: Vailima National Reserve",
          "url": "https://www.samoa.travel/plan-book/activities/vailima-national-reserve/",
          "note": "Locates the trail in the reserve and identifies the lower botanical garden as a separate visit."
        },
        {
          "title": "Samoa Meteorology Division",
          "url": "https://www.mnre.gov.ws/?page_id=262",
          "note": "Government source for weather warnings and forecast guidance before using the trail."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "adelaide-compare-a-museum-seed-with-a-model": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.botanicgardens.sa.gov.au/visit/adelaide-botanic-garden/museum-of-economic-botany",
      "sources": [
        {
          "title": "Adelaide Botanic Garden: Museum of Economic Botany",
          "url": "https://www.botanicgardens.sa.gov.au/visit/adelaide-botanic-garden/museum-of-economic-botany",
          "note": "Publishes the museum opening hours, free entry and the fruit and fungi model collections."
        },
        {
          "title": "History Trust of South Australia: Museum of Economic Botany",
          "url": "https://sahistoryhub.history.sa.gov.au/places/museum-of-economic-botany/",
          "note": "Places the collection and Schomburgk’s aims in the history of the city’s botanic garden."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "accra-taste-waakye-before-mixing-the-sides": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://bukarestaurant.com/files/buka-food-drinks-menu.pdf#page=1",
      "sources": [
        {
          "title": "Buka: menu",
          "url": "https://bukarestaurant.com/files/buka-food-drinks-menu.pdf#page=1",
          "note": "Lists waakye, protein choices, allergen guidance and a note on later availability."
        },
        {
          "title": "Buka: Osu restaurant",
          "url": "https://bukarestaurant.com/index.php/",
          "note": "Contact and restaurant details for the 10th Street location."
        },
        {
          "title": "UN Tourism: A Tour of African Gastronomy, Ghana",
          "url": "https://webunwto.s3-eu-west-1.amazonaws.com/2021-04/ghana.pdf#page=2",
          "note": "Provides Ghanaian context for waakye and an example of serving it with stew and salad."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "watch-one-wooden-ring-become-a-line-of-toy-animals-in-seiffen": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://seiffen.de/wp-content/uploads/2026/10/seiffen.de-veranstaltungen-im-spielzeugdorf-fuer-november-november-2026-veranstaltungen-spielzeugdorf-seiffen-4.pdf",
      "sources": [
        {
          "title": "Seiffen municipal programme for November 2026",
          "url": "https://seiffen.de/wp-content/uploads/2026/10/seiffen.de-veranstaltungen-im-spielzeugdorf-fuer-november-november-2026-veranstaltungen-spielzeugdorf-seiffen-4.pdf",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Public events calendar, Seiffen",
          "url": "https://seiffen.de/calendar/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "paddle-bilbaos-river-through-the-former-industrial-city": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://bilbaogazte.bilbao.eus/es/servicio/actividades-en-la-ria/",
      "sources": [
        {
          "title": "Bilbao municipal watersports directory",
          "url": "https://bilbaogazte.bilbao.eus/es/servicio/actividades-en-la-ria/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Bilbobentura activity and contact listing",
          "url": "https://aktiba.eus/empresa/bilbobentura/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Guided kayak ticket information",
          "url": "https://ayuda.civitatis.com/es/bilbao/tour-nocturno-kayak-bilbao/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "look-for-wetland-birds-beside-buenos-airess-lago-lugano": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_observation",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://buenosaires.gob.ar/gcaba_historico/vicejefatura/ambiente/reservasecologicas/reserva-ecologica-lago-lugano/la-reserva",
      "sources": [
        {
          "title": "Lago Lugano reserve access and visitor lookouts",
          "url": "https://buenosaires.gob.ar/gcaba_historico/vicejefatura/ambiente/reservasecologicas/reserva-ecologica-lago-lugano/la-reserva",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Buenos Aires notices and opening hours for green spaces",
          "url": "https://buenosaires.gob.ar/gcaba_historico/vicejefatura/ambiente/dias-y-horarios-de-visitas-los-espacios-verdes-de-la-subsecretaria-de",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "lausanne-olympic-park-steps-from-the-lake": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_observation",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.lausanne-tourisme.ch/en/explore/olympic-park/",
      "sources": [
        {
          "title": "Lausanne tourism Olympic Park route, sculptures and hours",
          "url": "https://www.lausanne-tourisme.ch/en/explore/olympic-park/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Olympic Museum and park visitor context",
          "url": "https://www.lausanne-tourisme.ch/en/the-lausanner/articles/visit-olympic-museum/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "wolfsburg-autostadt-car-tower": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.autostadt.de/en/w/tour-und-turm",
      "sources": [
        {
          "title": "Autostadt Tour and Tower",
          "url": "https://www.autostadt.de/en/w/tour-und-turm",
          "note": "Current tour route and published tower restrictions."
        },
        {
          "title": "Autostadt guided tours",
          "url": "https://medienportal.autostadt.de/en/web/guest/explore/guided-tours/guided-tours-for-adults",
          "note": "Distinguishes the tower visit from other operator programmes."
        }
      ]
    },
  ],
  "watch-a-miniature-airport-come-to-life-in-hamburg": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.miniatur-wunderland.com/visiting/extras/faq",
      "sources": [
        {
          "title": "Miniatur Wunderland: visitor FAQ",
          "url": "https://www.miniatur-wunderland.com/visiting/extras/faq",
          "note": "Suggested visit length, tickets and access questions."
        },
        {
          "title": "Miniatur Wunderland: opening hours",
          "url": "https://www.miniatur-wunderland.com/visiting/plan-your-visit/opening-hours",
          "note": "Date-specific opening calendar."
        },
        {
          "title": "Miniatur Wunderland: official site",
          "url": "https://www.miniatur-wunderland.com/",
          "note": "Current layouts and photographic documentation."
        }
      ]
    },
  ],
  "wales-bounce-below": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.zipworld.co.uk/adventures/bounce-below",
      "sources": [
        {
          "title": "Zip World booking terms",
          "url": "https://www.zipworld.co.uk/terms-and-conditions",
          "note": "Operator booking and admission terms."
        },
        {
          "title": "Primary specific activity, restrictions and photograph",
          "url": "https://www.zipworld.co.uk/adventures/bounce-below",
          "note": "Primary specific activity, restrictions and photograph."
        }
      ]
    },
  ],
  "vezac-marqueyssac-boxwood-walk": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.marqueyssac.com/?lang=en",
      "sources": [
        {
          "title": "Marqueyssac visitor information",
          "url": "https://www.marqueyssac.com/?lang=en",
          "note": "Primary description of the gardens, walking routes, visitor options and seasonal opening information."
        },
        {
          "title": "Marqueyssac 2026 visitor leaflet",
          "url": "https://www.marqueyssac.com/wp-content/uploads/2026/02/Depliant-MARQUEYSSAC-2026-2.pdf",
          "note": "Current-year official visitor leaflet, used to distinguish normal admission from seasonal activities."
        }
      ]
    },
  ],
  "venice-olivetti-scarpa": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://fondoambiente.it/luoghi/negozio-olivetti",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://fondoambiente.it/luoghi/negozio-olivetti",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://fondoambiente.it/luoghi/negozio-olivetti/visita",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    },
  ],
  "vancouver-pacific-spirit-forest-trails": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://metrovancouver.org/services/regional-parks/park/pacific-spirit-regional-park",
      "sources": [
        {
          "title": "Metro Vancouver Pacific Spirit Regional Park",
          "url": "https://metrovancouver.org/services/regional-parks/park/pacific-spirit-regional-park",
          "note": "Park visitor information, management and official notices."
        },
        {
          "title": "Pacific Spirit Regional Park trail map",
          "url": "https://metrovancouver.org/services/regional-parks/Documents/pacific-spirit-regional-park-map.pdf",
          "note": "Signed trails and designated uses."
        }
      ]
    },
  ],
  "uster-greifensee-barrel-sauna": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://sauna-am-see.ch/",
      "sources": [
        {
          "title": "Sauna am See Uster",
          "url": "https://sauna-am-see.ch/",
          "note": "2026–27 season, opening times, barrel saunas, equipment and entry rules."
        },
        {
          "title": "Herzkern Uster local visitor guide",
          "url": "https://www.herzkern-uster.ch/sport-fitness/sauna-am-see-uster/",
          "note": "Local context for the Greifensee site and its visitor offer."
        }
      ]
    },
  ],
  "toulouse-cite-espace-scale": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.toulouse-tourisme.com/activite/cite-de-lespace/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://www.toulouse-tourisme.com/activite/cite-de-lespace/",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://metropole.toulouse.fr/annuaire/cite-de-lespace",
          "note": "Programme or location context for planning this particular experience."
        },
        {
          "title": "Additional visitor information",
          "url": "https://www.cite-espace.com/",
          "note": "Additional published details for checking the experience and location."
        }
      ]
    },
  ],
  "toulouse-airbus-a350": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.manatour.fr/airbus/",
      "sources": [
        {
          "title": "Toulouse Tourisme",
          "url": "https://www.toulouse-tourisme.com/en/activite/lets-visit-airbus/",
          "note": "Local tourism listing for the Airbus factory visit."
        },
        {
          "title": "Primary route and booking conditions",
          "url": "https://www.manatour.fr/airbus/",
          "note": "Primary route and booking conditions."
        }
      ]
    },
  ],
  "tokyo-spo-dori-batting-cages": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.tokyo-dome.co.jp/en/spo-dori/?lang=en",
      "sources": [
        {
          "title": "Spo-Dori at Tokyo Dome City",
          "url": "https://www.tokyo-dome.co.jp/en/spo-dori/?lang=en",
          "note": "Indoor facility overview, location and activities."
        },
        {
          "title": "Spo-Dori hours and fees",
          "url": "https://www.tokyo-dome.co.jp/en/spo-dori/information/?lang=en",
          "note": "Operating hours and practical fee information."
        }
      ]
    },
  ],
  "tokyo-origami-kaikan-mini": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://origamikaikan.co.jp/lp/index.php?lpid=87",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://origamikaikan.co.jp/lp/index.php?lpid=87",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://origamikaikan.co.jp/",
          "note": "Programme or location context for planning this particular experience."
        },
        {
          "title": "Additional visitor information",
          "url": "https://www.gotokyo.org/en/spot/619/index.html",
          "note": "Additional published details for checking the experience and location."
        }
      ]
    },
  ],
  "tokyo-mori-mariko-mori-all-that-shines": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.mori.art.museum/en/exhibitions/marikomori/index.html",
      "sources": [
        {
          "title": "Mariko Mori: All That Shines",
          "url": "https://www.mori.art.museum/en/exhibitions/marikomori/index.html",
          "note": "Exhibition content and scheduled dates."
        },
        {
          "title": "Mori Art Museum visitor information",
          "url": "https://art-view.roppongihills.com/en/info/",
          "note": "Entry, access and venue information."
        }
      ]
    },
  ],
  "tokyo-kakimori-ink": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://kakimori.com/en/pages/inkstand-by-kakimori",
      "sources": [
        {
          "title": "Primary format and process",
          "url": "https://kakimori.com/en/pages/inkstand-by-kakimori",
          "note": "Primary format and process."
        },
        {
          "title": "Current primary booking read in browser",
          "url": "https://www.jicoo.com/t/LzFMdIozws2v/e/reserve_inkstand",
          "note": "Current primary booking read in browser."
        }
      ]
    },
  ],
  "tilcajete-paint-wooden-nahual": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.jacoboymariaangeles.com/visita-guiada",
      "sources": [
        {
          "title": "Jacobo y María Ángeles visitor programme",
          "url": "https://www.jacoboymariaangeles.com/visita-guiada",
          "note": "Primary description of the free guided route and the separately advertised painting activity."
        },
        {
          "title": "Taller Jacobo y María Ángeles",
          "url": "https://www.jacoboymariaangeles.com/",
          "note": "Primary studio context and projects, with the makers’ own account of their work."
        }
      ]
    },
  ],
  "teshima-art-museum-water": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://benesse-artsite.jp/en/art/teshima-artmuseum.html",
      "sources": [
        {
          "title": "Teshima Art Museum visitor information",
          "url": "https://benesse-artsite.jp/en/art/teshima-artmuseum.html",
          "note": "Published access and activity information for this visitor experience."
        },
        {
          "title": "Teshima Art Museum programme context",
          "url": "https://benesse-artsite.jp/en/general-information.html",
          "note": "Additional published programme or visitor context."
        }
      ]
    },
  ],
  "take-a-watch-movement-apart-in-geneva": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://initium.swiss/en/produit/3-hour-introductory-workshop-on-watchmaking/",
      "sources": [
        {
          "title": "Initium: three-hour introductory course",
          "url": "https://initium.swiss/en/produit/3-hour-introductory-workshop-on-watchmaking/",
          "note": "Mechanical movement exercise and distinction from take-home-watch courses."
        },
        {
          "title": "Initium: customer FAQ",
          "url": "https://initium.swiss/en/customer-faq/",
          "note": "Location, scheduling, languages and duration."
        },
        {
          "title": "Initium: contact",
          "url": "https://initium.swiss/en/contact/",
          "note": "Geneva workshop contact and confirmation route."
        }
      ]
    },
  ],
  "stockholm-radhuset-underground-boule": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.boulebar.se/sthlm-radhuset",
      "sources": [
        {
          "title": "Boulebar Rådhuset",
          "url": "https://www.boulebar.se/sthlm-radhuset",
          "note": "Branch-specific address, hours, court booking and packages."
        },
        {
          "title": "Boulebar booking",
          "url": "https://ob.boulebar.se/online-booking",
          "note": "Operator’s booking route for the available options."
        }
      ]
    },
  ],
  "stockholm-frantzen-house-menu": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.visitstockholm.se/o/frantzen/",
      "sources": [
        {
          "title": "Visit Stockholm restaurant listing",
          "url": "https://www.visitstockholm.se/o/frantzen/",
          "note": "City visitor authority listing with the current address and link to the restaurant’s reservations."
        },
        {
          "title": "Michelin Guide Stockholm",
          "url": "https://guide.michelin.com/en/stockholm-region/stockholm/restaurant/frantzen",
          "note": "Context on the townhouse and sequence of the meal."
        }
      ]
    },
  ],
  "stockholm-fasching-live-set": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.fasching.se/samling/english/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://www.fasching.se/samling/english/",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://www.fasching.se/en/how-to-buy-tickets/",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    },
  ],
  "singapore-red-dot-compare-design-objects": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://museum.red-dot.sg/pages/visit-the-museum",
      "sources": [
        {
          "title": "Red Dot Design Museum visitor information",
          "url": "https://museum.red-dot.sg/pages/visit-the-museum",
          "note": "Marina Bay address, opening and admission."
        },
        {
          "title": "World of Design visitor FAQ",
          "url": "https://museum.red-dot.sg/pages/world-of-design-faq",
          "note": "Exhibition admission and practical visitor information."
        }
      ]
    },
  ],
  "singapore-bukit-timah-rail-corridor": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://railcorridor.nparks.gov.sg/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://railcorridor.nparks.gov.sg/",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://www.ura.gov.sg/land-planning/shaping-our-city/identity-corridors/rail-corridor/",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    },
  ],
  "seoul-seongsu-vinyl-listening": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://vinylclub.co.kr/locations/",
      "sources": [
        {
          "title": "Vinyl official locations",
          "url": "https://vinylclub.co.kr/locations/",
          "note": "Primary confirmation of the Seongsu branch, distinct from Suwon, Jeju and other locations."
        },
        {
          "title": "NOL: Vinyl Seongsu",
          "url": "https://world.nol.com/en/content/pois/32b9d55d-7c79-49a3-8eba-f5065299593b",
          "note": "Independent place listing describing the individual-turntable listening format and location."
        },
        {
          "title": "Vinyl listening format",
          "url": "https://vinylclub.co.kr/",
          "note": "Operator describes choosing records and using individual turntables and headphones."
        }
      ]
    },
  ],
  "seoul-myeongdong-nanta": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.nanta.co.kr/en/show/reserve.php?id=1",
      "sources": [
        {
          "title": "Myeongdong NANTA visitor information",
          "url": "https://www.nanta.co.kr/en/show/reserve.php?id=1",
          "note": "Published access and activity information for this visitor experience."
        },
        {
          "title": "Myeongdong theatre and show",
          "url": "https://www.nanta.co.kr/en/show/detail.php?id=1",
          "note": "Show and venue details."
        }
      ]
    },
  ],
  "seoul-magok-botanic-park-glasshouse": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=175819",
      "sources": [
        {
          "title": "Korea Tourism Organization Seoul Botanic Park",
          "url": "https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=175819",
          "note": "Greenhouse admission, season and site location."
        },
        {
          "title": "Seoul Botanic Park official English guide",
          "url": "https://botanicpark.seoul.go.kr/front/eng/img/English_Guide%202024.pdf",
          "note": "Park layout and greenhouse zones."
        }
      ]
    },
  ],
  "seoul-lotte-world-indoor-outdoor": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://adventure.lotteworld.com/price/price",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://adventure.lotteworld.com/price/price",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://adventure.lotteworld.com/",
          "note": "Programme or location context for planning this particular experience."
        },
        {
          "title": "Additional visitor information",
          "url": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=111276",
          "note": "Additional published details for checking the experience and location."
        }
      ]
    },
  ],
  "seoul-hikr-kpop-playground": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=31124",
      "sources": [
        {
          "title": "Visit Korea: HiKR Ground",
          "url": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=31124",
          "note": "Primary tourism listing identifies the Seoul building, K-pop floor and public visiting conditions."
        },
        {
          "title": "Visit Korea: inside HiKR Ground",
          "url": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=248208",
          "note": "Additional official context and photographs of the immersive visitor spaces."
        }
      ]
    },
  ],
  "let-a-tasting-menu-change-your-expectations-in-barcelona": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.disfrutarbarcelona.com/",
      "sources": [
        {
          "title": "Disfrutar: menus and reservations",
          "url": "https://www.disfrutarbarcelona.com/",
          "note": "Current Classic and Festival menus and distinction from the Living Table."
        },
        {
          "title": "Michelin: Disfrutar",
          "url": "https://guide.michelin.com/es/es/catalunya/barcelona/restaurante/disfrutar",
          "note": "Independent location and culinary-format corroboration."
        }
      ]
    },
  ],
  "leave-the-city-noise-outside-a-berlin-sauna": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.vabali.de/en/berlin/",
      "sources": [
        {
          "title": "vabali: Berlin",
          "url": "https://www.vabali.de/en/berlin/",
          "note": "Location, bathing facilities and admission route."
        },
        {
          "title": "vabali: FAQ",
          "url": "https://www.vabali.de/en/faq/",
          "note": "Textile-free rules, age, phones, reservations and timed admission."
        }
      ]
    },
  ],
  "echizen-forge-santoku-knife": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://en.takefu-knifevillage.jp/lesson",
      "sources": [
        {
          "title": "Takefu Knife Village lessons",
          "url": "https://en.takefu-knifevillage.jp/lesson",
          "note": "Santoku course stages, adult age threshold, six-hour duration, booking link and interpreter information."
        },
        {
          "title": "Fukui Tourism: Takefu Knife Village",
          "url": "https://www.fuku-e.com/en/attractions/detail_2031.html",
          "note": "Regional tourism confirmation of the working blade-making site and visitor context."
        }
      ]
    },
  ],
  "sao-paulo-sesc-pompeia-evening": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.sescsp.org.br/servicos-sesc-pompeia/",
      "sources": [
        {
          "title": "Sesc Pompeia visitor services",
          "url": "https://www.sescsp.org.br/servicos-sesc-pompeia/",
          "note": "Current public-access rules, physical ticket sales, age and discount conditions, plus travel advice."
        },
        {
          "title": "Sesc Pompeia programme",
          "url": "https://www.sescsp.org.br/unidades/pompeia/ansehen/",
          "note": "Official location-specific programme for selecting a dated event rather than assuming a daily show."
        }
      ]
    },
  ],
  "san-francisco-dandelion-cacao": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.dandelionchocolate.com/pages/16th-street-factory",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://www.dandelionchocolate.com/pages/16th-street-factory",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://www.dandelionchocolate.com/pages/experiences",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    },
  ],
  "salford-rhs-bridgewater": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.rhs.org.uk/gardens/bridgewater/",
      "sources": [
        {
          "title": "Primary visitor offer",
          "url": "https://www.rhs.org.uk/gardens/bridgewater/",
          "note": "Primary visitor offer."
        },
        {
          "title": "Primary areas and photographs",
          "url": "https://www.rhs.org.uk/gardens/bridgewater/garden-highlights",
          "note": "Primary areas and photographs."
        }
      ]
    },
  ],
  "riehen-beyeler-look-again": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.fondationbeyeler.ch/en/visit",
      "sources": [
        {
          "title": "Fondation Beyeler visit",
          "url": "https://www.fondationbeyeler.ch/en/visit",
          "note": "Museum location, admission and practical details."
        },
        {
          "title": "Current exhibitions and collection",
          "url": "https://www.fondationbeyeler.ch/en/exhibitions",
          "note": "Shows rotating collection and temporary exhibitions."
        }
      ]
    },
  ],
  "pringy-gruyere-dairy": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.lamaisondugruyere.ch/useful-information/opening-hours/",
      "sources": [
        {
          "title": "Production and opening times",
          "url": "https://www.lamaisondugruyere.ch/useful-information/opening-hours/",
          "note": "Live morning production windows and exhibition hours."
        },
        {
          "title": "Switzerland Tourism visitor listing",
          "url": "https://www.myswitzerland.com/fr-ch/decouvrir/la-maison-du-gruyere-aop/",
          "note": "Context for the viewing gallery, tasting and visit length."
        }
      ]
    },
  ],
  "poitiers-futuroscope-motion-images": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.futuroscope.com/en/xperiences/futuroscope",
      "sources": [
        {
          "title": "Futuroscope experiences",
          "url": "https://www.futuroscope.com/en/xperiences/futuroscope",
          "note": "Official catalogue establishes the park’s image, motion and ride-based visitor offer."
        },
        {
          "title": "Futuroscope practical FAQ",
          "url": "https://www.futuroscope.com/en/practical-information/faq",
          "note": "Ticket scope, access conditions and practical preparation for the park."
        }
      ]
    },
  ],
  "papenburg-meyer-shipbuilding-view": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://besucherzentrum-meyerwerft.de/",
      "sources": [
        {
          "title": "MEYER WERFT visitor centre",
          "url": "https://besucherzentrum-meyerwerft.de/",
          "note": "Official visitor formats and ticket route for viewing ship construction."
        },
        {
          "title": "Visitor-centre FAQ",
          "url": "https://besucherzentrum-meyerwerft.de/faq/",
          "note": "Differences between self-arrival, guided and Premium bus formats, with access conditions."
        }
      ]
    },
  ],
  "panama-city-metropolitan-park-cedro": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://parquemetropolitano.org/mono-titi/",
      "sources": [
        {
          "title": "Mono Tití trail",
          "url": "https://parquemetropolitano.org/mono-titi/",
          "note": "Trail length, difficulty, timing and lookout information."
        },
        {
          "title": "Metropolitan Natural Park visitor information",
          "url": "https://parquemetropolitano.org/atractivos/",
          "note": "Public trail access and park context."
        }
      ]
    },
  ],
  "panama-biomuseo-panamarama": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://biomuseo.org/permanentes/",
      "sources": [
        {
          "title": "Primary gallery content",
          "url": "https://biomuseo.org/permanentes/",
          "note": "Primary gallery content."
        },
        {
          "title": "Primary access",
          "url": "https://biomuseo.org/",
          "note": "Use this official page to check admission and opening arrangements."
        },
        {
          "title": "Creator documentation and installation photography",
          "url": "https://www.rlmg.com/work/biomuseo",
          "note": "Creator documentation and installation photography."
        }
      ]
    },
  ],
  "paint-a-piece-for-everyday-use-in-copenhagen": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://creative-space.dk/en/pages/indre-by",
      "sources": [
        {
          "title": "Creative Space: Indre By",
          "url": "https://creative-space.dk/en/pages/indre-by",
          "note": "Specific studio address, painting format and collection timing."
        },
        {
          "title": "Creative Space: FAQ",
          "url": "https://creative-space.dk/en/pages/faq",
          "note": "Practical preparation, firing and delivery."
        },
        {
          "title": "Creative Space: English information",
          "url": "https://creative-space.dk/en/pages/english",
          "note": "Visitor explanation and shipping arrangements."
        }
      ]
    },
  ],
  "otways-fly-treetop-walk": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://otwayfly.com.au/",
      "sources": [
        {
          "title": "Otway Fly Treetop Adventures",
          "url": "https://otwayfly.com.au/",
          "note": "Current official site distinguishes the Treetop Walk from zipline activities."
        },
        {
          "title": "Otway Fly planning information",
          "url": "https://otwayfly.com.au/plan-your-day/",
          "note": "Official preparation, opening and practical visitor information."
        }
      ]
    },
  ],
  "otake-simose-movable-galleries": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://simose-museum.jp/en/info/",
      "sources": [
        {
          "title": "Primary mechanism description",
          "url": "https://simose-museum.jp/en/facility/exhibition-rooms/",
          "note": "Primary mechanism description."
        },
        {
          "title": "Primary access",
          "url": "https://simose-museum.jp/en/info/",
          "note": "Use this official page to check admission and opening arrangements."
        },
        {
          "title": "Primary photographs",
          "url": "https://simose-museum.jp/en/",
          "note": "Official photography provides context for the site and layout."
        }
      ]
    },
  ],
  "oslo-toyenbadet-public-pool": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.oslo.kommune.no/natur-kultur-og-fritid/svommehaller-i-oslo/toyenbadet/",
      "sources": [
        {
          "title": "City of Oslo Tøyenbadet",
          "url": "https://www.oslo.kommune.no/natur-kultur-og-fritid/svommehaller-i-oslo/toyenbadet/",
          "note": "Pool types, capacity, rules and current access."
        },
        {
          "title": "City of Oslo opening report",
          "url": "https://aktuelt.oslo.kommune.no/det-nye-toyenbadet-er-apent",
          "note": "Documents the public building and its role in the neighbourhood."
        }
      ]
    },
  ],
  "oslo-ekeberg-woodland": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://ekebergparken.com/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://ekebergparken.com/",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://ekebergparken.com/om-ekebergparken",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    },
  ],
  "osaka-maishima-waste-plant-tour": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://yoyaku.osaka-env-paa.jp/tour/?lang=en",
      "sources": [
        {
          "title": "Maishima Incineration Plant visitor information",
          "url": "https://yoyaku.osaka-env-paa.jp/tour/?lang=en",
          "note": "Published access and activity information for this visitor experience."
        },
        {
          "title": "Maishima Incineration Plant programme context",
          "url": "https://www.kansai.meti.go.jp/english/tvlist/kohyo/e890.html",
          "note": "Additional published programme or visitor context."
        },
        {
          "title": "Maishima Incineration Plant programme context",
          "url": "https://osaka-info.jp/en/spot/maishima-plant/",
          "note": "Additional published programme or visitor context."
        }
      ]
    },
  ],
  "nice-two-shores-from-castle-hill": [
    {
      "scope": "public_observation",
      "accessUrl": "https://www.nice.fr/lieux/parc-de-la-colline-du-chateau/",
      "sources": [
        {
          "title": "Nice public parks: Colline du Château",
          "url": "https://www.nice.fr/lieux/parc-de-la-colline-du-chateau/",
          "note": "Municipal access information and opening hours."
        },
        {
          "title": "Nice Côte d’Azur visitor office",
          "url": "https://www.explorenicecotedazur.com/en/culture/parc-de-la-colline-du-chateau/",
          "note": "The hill’s setting, viewpoints and seasonal entry."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "nice-follow-a-colour-through-the-matisse-collection": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.musee-matisse-nice.org/fr/informations-pratiques/",
      "sources": [
        {
          "title": "Musée Matisse visitor information",
          "url": "https://www.musee-matisse-nice.org/fr/informations-pratiques/",
          "note": "Ticketing, hours, group bookings and step-free approach."
        },
        {
          "title": "Musée Matisse collection route",
          "url": "https://www.musee-matisse-nice.org/fr/exposition/la-collection-2/",
          "note": "Collection scope and visitor route."
        },
        {
          "title": "City of Nice museum profile",
          "url": "https://www.nice.fr/lieux/musee-matisse/",
          "note": "Municipal account of the venue in Cimiez."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "nairobi-kazuri-bead-bar": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://kazuri.co.ke/pages/beading-workshops",
      "sources": [
        {
          "title": "Kazuri Bead Bar visitor information",
          "url": "https://kazuri.co.ke/pages/beading-workshops",
          "note": "Published access and activity information for this visitor experience."
        },
        {
          "title": "Kazuri Bead Bar programme context",
          "url": "https://kazuri.co.ke/pages/our-factory",
          "note": "Additional published programme or visitor context."
        }
      ]
    },
  ],
  "milan-triennale-italian-design": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://triennale.org/eventi/museo-design",
      "sources": [
        {
          "title": "Museo del Design Italiano",
          "url": "https://triennale.org/eventi/museo-design",
          "note": "Documents the museum collection route and current listing."
        },
        {
          "title": "Triennale visitor information",
          "url": "https://triennale.org/visita/organizza-la-tua-visita",
          "note": "Venue, admission and practical options."
        }
      ]
    },
  ],
  "mexico-city-sona-listening": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://sona.mx/en",
      "sources": [
        {
          "title": "Primary current programme",
          "url": "https://sona.mx/en",
          "note": "Primary current programme."
        },
        {
          "title": "Primary listening format",
          "url": "https://sona.mx/en/about",
          "note": "Primary listening format."
        },
        {
          "title": "Independent architecture context and photo leads",
          "url": "https://www.azuremagazine.com/article/sona-listening-room-mexico-city/",
          "note": "Independent architecture context and photo leads."
        }
      ]
    },
  ],
  "melbourne-attica-native-ingredients": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.attica.com.au/reservations",
      "sources": [
        {
          "title": "Attica reservations",
          "url": "https://www.attica.com.au/reservations",
          "note": "Dinner schedule, release window, deposit, dietary notice and approximate duration."
        },
        {
          "title": "Attica",
          "url": "https://www.attica.com.au/",
          "note": "Primary source for the restaurant, Australian ingredients and changing menu imagery."
        }
      ]
    },
  ],
  "medellin-botanical-garden-orquideorama": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.botanicomedellin.org/vivenos/llegar-es-facil/horarios-de-visita/",
      "sources": [
        {
          "title": "Medellín Botanical Garden hours",
          "url": "https://www.botanicomedellin.org/vivenos/llegar-es-facil/horarios-de-visita/",
          "note": "Public access information and visiting times."
        },
        {
          "title": "Visit the botanical garden",
          "url": "https://www.botanicomedellin.org/vivenos/",
          "note": "Public experiences and changes to the visit."
        }
      ]
    },
  ],
  "london-f1-arcade-first-simulator-race": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://f1arcade.com/uk/london",
      "sources": [
        {
          "title": "F1 Arcade London racing",
          "url": "https://f1arcade.com/uk/london",
          "note": "Public London racing formats and location."
        },
        {
          "title": "F1 Arcade London FAQ",
          "url": "https://f1arcade.com/uk/london/faqs",
          "note": "Age, movement, session and booking rules."
        }
      ]
    },
  ],
  "london-cafe-oto-open-ears": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.cafeoto.co.uk/",
      "sources": [
        {
          "title": "Cafe OTO programme",
          "url": "https://www.cafeoto.co.uk/",
          "note": "Current dated public performances and official ticket links."
        },
        {
          "title": "Cafe OTO visitor information",
          "url": "https://www.cafeoto.co.uk/info/",
          "note": "Seating, entry confirmation, access arrangements and under-18 policy."
        }
      ]
    },
  ],
  "locarno-lido-lake-thermal-pool": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.lidolocarno.ch/it/orari-prezzi",
      "sources": [
        {
          "title": "Lido Locarno hours and prices",
          "url": "https://www.lidolocarno.ch/it/orari-prezzi",
          "note": "Current admission and seasonal pool schedules."
        },
        {
          "title": "Lido Locarno pool guide",
          "url": "https://www.lidolocarno.ch/it/centro-balneare",
          "note": "Public pool areas and the thermal pool."
        }
      ]
    },
  ],
  "lima-maido-nikkei-menu": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://maido.pe/?lang=en",
      "sources": [
        {
          "title": "Maido official menu and reservations",
          "url": "https://maido.pe/?lang=en",
          "note": "Current 12-course format, pairing choices, official booking domain and release schedule."
        },
        {
          "title": "PROMPERÚ gastronomic guide",
          "url": "https://www.peru.travel/peru-gourmet-guide/maido",
          "note": "Independent tourism confirmation of chef, address and Nikkei identity. Older hours and prices are not used."
        }
      ]
    },
  ],
  "lima-central-ecosystems-menu": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://centralrestaurante.com.pe/reservations",
      "sources": [
        {
          "title": "Central reservations and tasting menus",
          "url": "https://centralrestaurante.com.pe/reservations",
          "note": "Published dining formats, menu scope and official booking route."
        },
        {
          "title": "Central’s research initiative",
          "url": "https://materiniciativa.com/",
          "note": "Context for the ingredients and landscape research connected to the restaurant."
        }
      ]
    },
  ],
  "laguardia-ysios-vineyard-tasting": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://visits.bodegasysios.com/enoexperiencia/?vinedo-carravacas-cata",
      "sources": [
        {
          "title": "Carravacas vineyard and tasting",
          "url": "https://visits.bodegasysios.com/enoexperiencia/?vinedo-carravacas-cata",
          "note": "Direct official booking entry for the chosen public vineyard walk and tasting."
        },
        {
          "title": "Ysios current experience catalogue",
          "url": "https://visits.bodegasysios.com/enoexperiencia/",
          "note": "Live rendered listing confirms the Carravacas route, two wines, aperitif and 90-minute duration."
        },
        {
          "title": "Basque Country Tourism",
          "url": "https://tourism.euskadi.eus/en/restaurants/rioja-alavesa-winery-ysios/webtur00-content/en/",
          "note": "Public winery listing situates Ysios in Laguardia and documents its wine and architectural context."
        }
      ]
    },
  ],
  "kepong-frim-forest-skywalk": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.frim.gov.my/attractions/nature-activities/forest-skywalk/",
      "sources": [
        {
          "title": "Forest Skywalk operating information",
          "url": "https://www.frim.gov.my/attractions/nature-activities/forest-skywalk/",
          "note": "Current route, opening hours, age limits and group requirements."
        },
        {
          "title": "Skywalk booking site",
          "url": "https://skywalk.frim.gov.my/",
          "note": "FRIM’s public ticketing route."
        }
      ]
    },
  ],
  "karuizawa-tombo-no-yu-forest-bath": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.hoshino-area.jp/en/tombo-no-yu/",
      "sources": [
        {
          "title": "Tombo no Yu visitor information",
          "url": "https://www.hoshino-area.jp/en/tombo-no-yu/",
          "note": "Day use, hours, privacy and bathing rules."
        },
        {
          "title": "Tombo no Yu Japanese facility guide",
          "url": "https://www.hoshino-area.jp/tombo-no-yu/",
          "note": "Japanese operating information and tattoo-cover conditions."
        }
      ]
    },
  ],
  "ilhavo-vista-alegre-porcelain-painting": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://montebelohotels.com/parador-casa-insua/en/experiences/vista-alegre-workshops",
      "sources": [
        {
          "title": "Vista Alegre painting workshops",
          "url": "https://montebelohotels.com/parador-casa-insua/en/experiences/vista-alegre-workshops",
          "note": "Official group page explains registration, materials, firing and collection or shipping."
        },
        {
          "title": "Center of Portugal: Vista Alegre Museum",
          "url": "https://www.centerofportugal.com/entity/vista-alegre-museum",
          "note": "Regional context for the museum and porcelain-making site in Ílhavo."
        }
      ]
    },
  ],
  "humlebaek-louisiana-sculpture-coast": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://louisiana.dk/en/museum/park/",
      "sources": [
        {
          "title": "Louisiana sculpture park",
          "url": "https://louisiana.dk/en/museum/park/",
          "note": "Primary account of the outdoor sculpture collection, landscape and relationship to the coast."
        },
        {
          "title": "Louisiana opening hours",
          "url": "https://louisiana.dk/en/plan-your-visit/opening-hours/",
          "note": "Current museum visiting schedule and holiday exceptions."
        }
      ]
    },
  ],
  "hear-reykjavik-from-inside-harpas-concert-hall": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://en.sinfonia.is/concerts-tickets/",
      "sources": [
        {
          "title": "Iceland Symphony: concerts",
          "url": "https://en.sinfonia.is/concerts-tickets/",
          "note": "Current performances, halls and direct ticket links."
        },
        {
          "title": "Harpa: accessibility",
          "url": "https://www.harpa.is/en/accessibility",
          "note": "Advance wheelchair seating, hearing assistance and access arrangements."
        },
        {
          "title": "Iceland Symphony: press photographs",
          "url": "https://en.sinfonia.is/press/",
          "note": "Documentary orchestra photographs with named photographer."
        }
      ]
    },
  ],
  "hear-nashville-through-a-recording-room": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.countrymusichalloffame.org/experiences/studio-b/tour-studio-b",
      "sources": [
        {
          "title": "Country Music Hall of Fame: tour Studio B",
          "url": "https://www.countrymusichalloffame.org/experiences/studio-b/tour-studio-b",
          "note": "Departure, included transport, advance booking and required museum admission."
        },
        {
          "title": "Country Music Hall of Fame: Historic RCA Studio B",
          "url": "https://www.countrymusichalloffame.org/experiences/studio-b",
          "note": "Studio context and official public visitor offer."
        }
      ]
    },
  ],
  "hanoi-bat-trang-old-quarter-clay": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://authenticbattrang.vn/class.html",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://authenticbattrang.vn/class.html",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://authenticbattrang.vn/",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    },
  ],
  "hanmer-springs-thermal-rock-pools": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://hanmersprings.co.nz/thermal-pools",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://hanmersprings.co.nz/thermal-pools",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://hanmersprings.co.nz/opening-hours",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    },
  ],
  "goyang-motorstudio-car-safety-design": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://motorstudio.hyundai.com/goyang/cotn/at/utzInfo.do?lang=en&strgCd=01",
      "sources": [
        {
          "title": "Hyundai Motorstudio Goyang visitor information",
          "url": "https://motorstudio.hyundai.com/goyang/cotn/at/utzInfo.do?lang=en&strgCd=01",
          "note": "Experiential exhibition operating days, tickets and visit requirements."
        },
        {
          "title": "Korea Tourism Organization Motorstudio listing",
          "url": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=112797",
          "note": "Documents the Goyang visitor centre and exhibition format."
        }
      ]
    },
  ],
  "ghent-design-museum-new-wing": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://designmuseumgent.be/en/visit",
      "sources": [
        {
          "title": "Design Museum Gent visitor information",
          "url": "https://designmuseumgent.be/en/visit",
          "note": "Documents the free spaces and timed collection admission."
        },
        {
          "title": "The new wing",
          "url": "https://designmuseumgent.be/en/de-nieuwe-vleugel",
          "note": "Details the reopening, design team and material approach."
        }
      ]
    },
  ],
  "geneva-bains-des-paquis-sauna": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://aubp.ch/detente-bien-etre/sauna-hammam-et-bain-turc/",
      "sources": [
        {
          "title": "Geneva Tourism visitor context",
          "url": "https://www.geneve.com/en/attractions/detail/paquis-bath-bains-des-paquis",
          "note": "City tourism context for the public lake baths and the winter hammam offer."
        },
        {
          "title": "Bains des Pâquis visitor information",
          "url": "https://aubp.ch/detente-bien-etre/sauna-hammam-et-bain-turc/",
          "note": "Published access and activity information for this visitor experience."
        }
      ]
    },
  ],
  "follow-a-story-around-the-next-bend-at-efteling": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.efteling.com/en/park/attractions/fairytale-forest",
      "sources": [
        {
          "title": "Efteling: Fairytale Forest",
          "url": "https://www.efteling.com/en/park/attractions/fairytale-forest",
          "note": "Public attraction, setting and individual fairytale scenes."
        },
        {
          "title": "Efteling: maintenance calendar",
          "url": "https://www.efteling.com/en/park/information/in-maintenance",
          "note": "Current and upcoming closures."
        },
        {
          "title": "Efteling: ticket information",
          "url": "https://www.efteling.com/en/park/information/ticket-overview",
          "note": "Park admission and booking conditions."
        }
      ]
    },
  ],
  "follow-a-gardener-through-an-edible-landscape-near-paarl": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://babylonstoren.com/visit-our-garden",
      "sources": [
        {
          "title": "Babylonstoren: garden visit",
          "url": "https://babylonstoren.com/visit-our-garden",
          "note": "Daily guided walk, meeting point and garden scope."
        },
        {
          "title": "Babylonstoren: visitor information",
          "url": "https://babylonstoren.com/visitor-information",
          "note": "Entry arrangements and practical conditions."
        },
        {
          "title": "Visit Stellenbosch: garden tours",
          "url": "https://www.visitstellenbosch.org/listing/babylonstoren-garden-tours/",
          "note": "Destination corroboration of the public guided walk."
        }
      ]
    },
  ],
  "fingal-peninsula-bath-house": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.peninsulahotsprings.com/bathe/bath-house",
      "sources": [
        {
          "title": "Peninsula Hot Springs Bath House",
          "url": "https://www.peninsulahotsprings.com/bathe/bath-house",
          "note": "Public booking and the Bath House bathing areas."
        },
        {
          "title": "Peninsula Hot Springs terms",
          "url": "https://www.peninsulahotsprings.com/terms-and-conditions",
          "note": "Entry, guests and booking conditions."
        }
      ]
    },
  ],
  "find-the-handmade-work-behind-the-screen-in-wellington": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.wetaworkshop.com/tours/wellington/experiences/tour",
      "sources": [
        {
          "title": "Wētā: Wellington tour",
          "url": "https://www.wetaworkshop.com/tours/wellington/experiences/tour",
          "note": "Current guided visitor product, duration and booking."
        },
        {
          "title": "WellingtonNZ: Wētā Workshop Experiences",
          "url": "https://www.wellingtonnz.com/visit/see-and-do/weta-workshop-experiences-and-weta-cave",
          "note": "Destination corroboration and creative-industry context."
        }
      ]
    },
  ],
  "fabriano-paper-sheet": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://museodellacarta.com/en/index.html",
      "sources": [
        {
          "title": "Primary hands-on offer",
          "url": "https://museodellacarta.com/en/index.html",
          "note": "Primary hands-on offer."
        },
        {
          "title": "Primary separate workshop fee and languages",
          "url": "https://www.museodellacarta.com/en/entrance_prices",
          "note": "Primary separate workshop fee and languages."
        },
        {
          "title": "Primary booking route",
          "url": "https://www.museodellacarta.com/en/prenotazioni/index/",
          "note": "Primary booking route."
        },
        {
          "title": "Institutional history only, stale practical fields excluded",
          "url": "https://cultura.gov.it/luogo/museo-della-carta-e-della-filigrana-di-fabriano",
          "note": "Institutional history only, stale practical fields excluded."
        }
      ]
    },
  ],
  "doha-national-museum-desert-rose": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://nmoq.org.qa/en/visit/",
      "sources": [
        {
          "title": "National Museum of Qatar visitor information",
          "url": "https://nmoq.org.qa/en/visit/",
          "note": "Current admission, address and opening details."
        },
        {
          "title": "National Museum galleries",
          "url": "https://nmoq.org.qa/en/visit/galleries/",
          "note": "Permanent rooms, themes and notices about unavailable galleries."
        }
      ]
    },
  ],
  "dessau-bauhaus-building-workshop-wing": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://bauhaus-dessau.de/en/visit/guided-tours/",
      "sources": [
        {
          "title": "Bauhaus Dessau guided tours",
          "url": "https://bauhaus-dessau.de/en/visit/guided-tours/",
          "note": "Tour times, languages and seasonal differences."
        },
        {
          "title": "Dessau world heritage visitor information",
          "url": "https://www.visitdessau.com/en/world-heritage/bauhaus/",
          "note": "Individual entry and the location of the separate Bauhaus sites."
        }
      ]
    },
  ],
  "dearborn-ford-rouge-assembly": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.thehenryford.org/visit/venues/ford-rouge-factory-tour",
      "sources": [
        {
          "title": "Ford Rouge Factory Tour",
          "url": "https://www.thehenryford.org/visit/venues/ford-rouge-factory-tour",
          "note": "Current maintenance closure, production limitations, public visitor route and ticket access."
        },
        {
          "title": "Ford Rouge visitor map",
          "url": "https://www.thehenryford.org/visit/plan-your-visit/maps/ford-rouge-factory-tour-map",
          "note": "Official spatial context for the multi-part visit and final-assembly viewing route."
        }
      ]
    },
  ],
  "copenhagen-tivoli-garden-play": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.tivoli.dk/en/plan-your-visit",
      "sources": [
        {
          "title": "Primary calendar and tickets",
          "url": "https://www.tivoli.dk/en/plan-your-visit",
          "note": "Primary calendar and tickets."
        },
        {
          "title": "Primary rules",
          "url": "https://www.tivoli.dk/en/practical-information/faq",
          "note": "Operator rules for admission and participation."
        }
      ]
    },
  ],
  "compare-buildings-on-foot-at-the-vitra-campus": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.design-museum.de/en/education/guided-tours.html",
      "sources": [
        {
          "title": "Vitra Design Museum: guided tours",
          "url": "https://www.design-museum.de/en/education/guided-tours.html",
          "note": "Public architecture tour, language, duration, meeting point and scope."
        },
        {
          "title": "Vitra: architecture tour reservations",
          "url": "https://design-museum.reservix.de/tickets/kalender/reihe/architecture-tours-2h-de-en-fr/514781",
          "note": "Public ticket calendar linked by the museum, with language-specific departures."
        }
      ]
    },
  ],
  "cognac-hennessy-cellars": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://us.hennessy.com/en-int/experiences",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://us.hennessy.com/en-int/experiences",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://www.destination-cognac.com/en/wine-tourism/cognac/visits-to-trading-houses-distilleries-and-vineyards/hennessy/",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    },
  ],
  "cape-town-rollercade-first-laps": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://rollercade.activitar.com/services/11193",
      "sources": [
        {
          "title": "Rollercade venue information",
          "url": "https://rollercade.co.za/",
          "note": "Confirms the Table Bay Mall address, session length and included safety gear."
        },
        {
          "title": "Rollercade visitor information",
          "url": "https://rollercade.activitar.com/services/11193",
          "note": "Published access and activity information for this visitor experience."
        }
      ]
    },
  ],
  "cape-town-gold-djembe-before-dinner": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://goldrestaurant.co.za/",
      "sources": [
        {
          "title": "GOLD Restaurant programme and bookings",
          "url": "https://goldrestaurant.co.za/",
          "note": "Operator publishes optional pre-dinner drumming and dinner formats."
        },
        {
          "title": "GOLD Restaurant venue brochure",
          "url": "https://wetu.com/iBrochure/en/Information/8008_16856/gold_restaurant/Spaces",
          "note": "Destination context for the staged meal and music experience."
        }
      ]
    },
  ],
  "cacheuta-termas-mendoza-spa": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://termascacheuta.com/todos-nuestros-servicios/",
      "sources": [
        {
          "title": "Termas Cacheuta day products",
          "url": "https://termascacheuta.com/todos-nuestros-servicios/",
          "note": "Distinguishes the TermaSpa day products from Parque Termal and hotel packages."
        },
        {
          "title": "Termas Cacheuta operator overview",
          "url": "https://termascacheuta.com/",
          "note": "Published spa and visitor information."
        }
      ]
    },
  ],
  "bundeena-jibbon-headland-boardwalk": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.visitsutherlandshire.com.au/explore/nature-and-outdoors/walking-trails/jibbon-loop-track/",
      "sources": [
        {
          "title": "Sutherland Shire Jibbon walk",
          "url": "https://www.visitsutherlandshire.com.au/explore/nature-and-outdoors/walking-trails/jibbon-loop-track/",
          "note": "Public beach and headland route with cultural interpretation."
        },
        {
          "title": "Royal National Park current visitor information",
          "url": "https://www.nationalparks.nsw.gov.au/visit-a-park/parks/royal-national-park/visitor-info",
          "note": "Official park rules and access to alerts."
        }
      ]
    },
  ],
  "build-test-and-rebuild-in-billund": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://legohouse.com/en-gb/explore/experiences/blue-zone",
      "sources": [
        {
          "title": "LEGO House: Blue Zone",
          "url": "https://legohouse.com/en-gb/explore/experiences/blue-zone",
          "note": "Current Test Driver activity and rules for the bricks."
        },
        {
          "title": "LEGO House: FAQ",
          "url": "https://legohouse.com/en-gb/plan-your-visit/faq",
          "note": "Admission, check-in, access information and visit duration."
        },
        {
          "title": "LEGO House: Experience Zones",
          "url": "https://legohouse.com/en-gb/explore/experiences/the-experience-zones",
          "note": "Four-zone format and different types of creative play."
        }
      ]
    },
  ],
  "budapest-rudas-dome-rooftop": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.rudasfurdo.hu/en/pools-and-saunas",
      "sources": [
        {
          "title": "Rudas pools and saunas",
          "url": "https://www.rudasfurdo.hu/en/pools-and-saunas",
          "note": "Primary descriptions of the Turkish bath, wellness and panorama pool, with age and swimming-cap rules."
        },
        {
          "title": "Rudas current opening schedule",
          "url": "https://www.rudasfurdo.hu/en/opening-hours",
          "note": "Current gender-specific and co-ed time windows, closure notices and final entry conditions."
        }
      ]
    },
  ],
  "brooklyn-royal-palms-shuffleboard": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.royalpalmsbrooklyn.com/faqs",
      "sources": [
        {
          "title": "Royal Palms Shuffleboard visitor information",
          "url": "https://www.royalpalmsbrooklyn.com/faqs",
          "note": "Published access and activity information for this visitor experience."
        },
        {
          "title": "Royal Palms Brooklyn",
          "url": "https://www.royalpalmsbrooklyn.com/",
          "note": "Venue information and calendar."
        }
      ]
    },
  ],
  "bogota-tropicario-glasshouses": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://jbb.gov.co/servicios/tropicario-circuito-de-invernaderos/",
      "sources": [
        {
          "title": "Tropicario at Bogotá Botanical Garden visitor information",
          "url": "https://jbb.gov.co/servicios/tropicario-circuito-de-invernaderos/",
          "note": "Published access and activity information for this visitor experience."
        },
        {
          "title": "Tropicario at Bogotá Botanical Garden programme context",
          "url": "https://jbb.gov.co/category/tropicario/",
          "note": "Additional published programme or visitor context."
        }
      ]
    },
  ],
  "bilbao-guggenheim-matter-of-time": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.guggenheim-bilbao.eus/en/plan-your-visit",
      "sources": [
        {
          "title": "Guggenheim Bilbao visitor information",
          "url": "https://www.guggenheim-bilbao.eus/en/plan-your-visit",
          "note": "Ticketing, hours and practical access."
        },
        {
          "title": "Richard Serra’s The Matter of Time",
          "url": "https://pro.guggenheim-bilbao.eus/en/the-collection/works/the-matter-of-time",
          "note": "Collection record and the role of walking through the installation."
        }
      ]
    },
  ],
  "berlin-liquidrom-underwater-sound": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.liquidrom-berlin.de/en/index.php",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://www.liquidrom-berlin.de/en/index.php",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://www.visitberlin.de/en/liquidrom",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    },
  ],
  "bathe-among-hundertwassers-curves-in-styria": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.blumau.com/en/our-services/thermal-spa-reservation.html",
      "sources": [
        {
          "title": "Rogner Bad Blumau: thermal reservation",
          "url": "https://www.blumau.com/en/our-services/thermal-spa-reservation.html",
          "note": "Day and evening access, confirmation and arrival deadlines."
        },
        {
          "title": "Rogner Bad Blumau: architecture",
          "url": "https://www.blumau.com/en/arrive-and-discover/architecture.html",
          "note": "Hundertwasser’s design and the spatial organisation."
        },
        {
          "title": "Bad Blumau tourism: spa access",
          "url": "https://www.bad-blumau.com/en/betriebe-angebote/thermen/thermenpreise25/",
          "note": "Local destination corroboration and opening information."
        }
      ]
    },
  ],
  "basel-paper-mill-pull-a-sheet": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.baslerpapiermuehle.ch/en/home-2/",
      "sources": [
        {
          "title": "Basler Papiermühle museum",
          "url": "https://www.baslerpapiermuehle.ch/en/home-2/",
          "note": "Historic mill, public opening and activities at integrated workstations."
        },
        {
          "title": "Basler Papiermühle programmes",
          "url": "https://www.baslerpapiermuehle.ch/en/programs-events/",
          "note": "Demonstrations, public activities and separately arranged visits."
        }
      ]
    },
  ],
  "barcelona-port-olimpic-light-sailing": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://agenda500.barcelona.cat/en/detall/activitats-nautiques-al-port-olimpic-passeig-en-veler_99400354408.html",
      "sources": [
        {
          "title": "Barcelona municipal sailing listing",
          "url": "https://agenda500.barcelona.cat/en/detall/activitats-nautiques-al-port-olimpic-passeig-en-veler_99400354408.html",
          "note": "Documents the two-hour instructor-accompanied outing and booking contact."
        },
        {
          "title": "Centre Municipal de Vela",
          "url": "https://www.velabarcelona.com/",
          "note": "Operator information and contact for current departures."
        }
      ]
    },
  ],
  "bangkok-yunomori-sukhumvit-baths": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.yunomorionsen.com/sukhumvit/onsen/",
      "sources": [
        {
          "title": "Yunomori Sukhumvit baths",
          "url": "https://www.yunomorionsen.com/sukhumvit/onsen/",
          "note": "Branch-specific list of baths and facilities. Promotional health claims are not used as evidence."
        },
        {
          "title": "Yunomori branch contacts",
          "url": "https://www.yunomorionsen.com/contact-us/",
          "note": "Official branch identification and contact route for current entry, access and bathing rules."
        }
      ]
    },
  ],
  "bangkok-clay-circle-wheel": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://claycirclebkk.com/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://claycirclebkk.com/",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://claycirclebkk.com/wheel-throwing/",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    },
  ],
  "bali-john-hardy-customisation": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://johnhardy.com/en-sg/pages/visit-us-in-bali",
      "sources": [
        {
          "title": "Primary distinct products, locations and reservations",
          "url": "https://johnhardy.com/en-sg/pages/visit-us-in-bali",
          "note": "Primary distinct products, locations and reservations."
        },
        {
          "title": "Independent discovery/context, not authority for exact current inclusions",
          "url": "https://silverkris.singaporeair.com/guide/indonesia/dps/do-bali/john-hardy-workshop-tour-and-jewellery-masterclasses/",
          "note": "Independent discovery/context, not authority for exact current inclusions."
        }
      ]
    },
  ],
  "amsterdam-rijksmuseum-weekend-drawing-lab": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.rijksmuseum.nl/en/whats-on/families-children/drawing-lab",
      "sources": [
        {
          "title": "Rijksmuseum Drawing Lab",
          "url": "https://www.rijksmuseum.nl/en/whats-on/families-children/drawing-lab",
          "note": "Age, adult supervision, location and weekend walk-in schedule."
        },
        {
          "title": "Rijksmuseum visitor information",
          "url": "https://www.rijksmuseum.nl/en/visit",
          "note": "Museum tickets, visiting hours and access."
        }
      ]
    },
  ],
  "amsterdam-eye-what-is-film": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.eyefilm.nl/en/permanent-exhibition",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://www.eyefilm.nl/en/permanent-exhibition",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://www.eyefilm.nl/en/plan-your-visit",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    },
  ],
  "aarhus-dokk1-public-library-tour": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.aakb.dk/hovedbiblioteket/rundvisning-pa-dokk1",
      "sources": [
        {
          "title": "Aarhus Libraries public tours",
          "url": "https://www.aakb.dk/hovedbiblioteket/rundvisning-pa-dokk1",
          "note": "Individual tours, language, length and meeting point."
        },
        {
          "title": "Dokk1 visitor information",
          "url": "https://www.dokk1.dk/english",
          "note": "Opening and building functions for an independent visit."
        }
      ]
    },
  ],
  "york-follow-mallards-streamlined-outline": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.railwaymuseum.org.uk/visit",
      "sources": [
        {
          "title": "National Railway Museum visit",
          "url": "https://www.railwaymuseum.org.uk/visit",
          "note": "General opening, ticket options, entrances and current closures."
        },
        {
          "title": "National Railway Museum Great Hall",
          "url": "https://www.railwaymuseum.org.uk/whats-on/great-hall",
          "note": "Displays, former engine shed and Mallard listing."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "york-compare-the-two-sides-of-the-city-wall": [
    {
      "scope": "public_observation",
      "accessUrl": "https://www.york.gov.uk/york-city-centre/city-walls/2",
      "sources": [
        {
          "title": "City of York, City Walls access",
          "url": "https://www.york.gov.uk/york-city-centre/city-walls/2",
          "note": "Map, footholds, steps and access conditions."
        },
        {
          "title": "City of York, City Walls gates",
          "url": "https://www.york.gov.uk/york-city-centre/city-walls/3",
          "note": "Daylight operating windows and reasons sections may close."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "yogyakarta-taste-the-sweet-heat-of-gudeg": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://visitingjogja.jogjaprov.go.id/7946/gudeg-yu-djum/",
      "sources": [
        {
          "title": "Yogyakarta Tourism Department: Gudeg Yu Djum",
          "url": "https://visitingjogja.jogjaprov.go.id/7946/gudeg-yu-djum/",
          "note": "Identifies the business, its Wijilan branch and the accompaniments to a full gudeg serving."
        },
        {
          "title": "Indonesia Ministry of Tourism: Sentra Gudeg Wijilan",
          "url": "https://bob.kemenpar.go.id/274772-sentra-gudeg-wijilan-surga-nya-gudeg-di-jogja/",
          "note": "Describes the neighbourhood, cooking of young jackfruit and the role of krecek."
        },
        {
          "title": "Indonesia Language Agency: Jejak Rasa dari Yogyakarta",
          "url": "https://badanbahasa.kemendikdasmen.go.id/resource/doc/files/Jejak_Rasa_dari_Yogyakarta-Agustina_Dwi_Rahayu-Desember.pdf#page=43",
          "note": "Records the Wijilan address and describes the local taste and accompaniments."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "yarra-make-a-chocolate-bar-near-yarra-glen": [
    {
      "scope": "public_programme",
      "accessUrl": "https://www.yvci.com.au/event-type/workshops/",
      "sources": [
        {
          "title": "Yarra Valley Chocolaterie: published workshops",
          "url": "https://www.yvci.com.au/event-type/workshops/",
          "note": "Public workshop formats with actual making and links to the current calendar."
        },
        {
          "title": "Yarra Valley Chocolaterie: public booking calendar",
          "url": "https://yvci.simpletix.com/",
          "note": "Shows specific classes, dates and availability or waitlists."
        },
        {
          "title": "The Chocolateries: summer workshops and eligibility",
          "url": "https://www.yvci.com.au/blog/things-to-do-in-the-yarra-valley-these-school-holidays/",
          "note": "Information for January 2027, including participation age and adult requirements."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "yarra-follow-the-waterworks-into-a-garden": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.parks.vic.gov.au/places-to-see/parks/maroondah-reservoir-park",
      "sources": [
        {
          "title": "Parks Victoria: Maroondah Reservoir Park",
          "url": "https://www.parks.vic.gov.au/places-to-see/parks/maroondah-reservoir-park",
          "note": "Access, maintained grounds, trail options and alerts."
        },
        {
          "title": "Heritage Council of Victoria: Maroondah Reservoir",
          "url": "https://vhdstaging.heritagecouncil.vic.gov.au/places/115518/download-report",
          "note": "The dam’s use and the historic design of the surrounding public grounds."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "xochimilco-open-a-tlapique-at-the-market": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://mexicocity.cdmx.gob.mx/e/delicias-chilangas/xochimilco-manjares-lacustres/",
      "sources": [
        {
          "title": "Mexico City visitor office: Manjares lacustres",
          "url": "https://mexicocity.cdmx.gob.mx/e/delicias-chilangas/xochimilco-manjares-lacustres/",
          "note": "Identifies traditional wrapped tlapique and specifically names Mercado de Xochimilco."
        },
        {
          "title": "Alcaldía Xochimilco: Tradición y sabor",
          "url": "https://www.xochimilco.cdmx.gob.mx/que-comer/",
          "note": "Documents local produce and customary dishes of the lake area."
        },
        {
          "title": "Mexico City visitor office: Mercado de Xochimilco",
          "url": "https://mexicocity.cdmx.gob.mx/venues/mercado-xochimilco/?lang=en",
          "note": "Market address and neighbourhood context."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "xochimilco-find-the-birds-at-the-reed-edge": [
    {
      "scope": "public_admission",
      "accessUrl": "https://proyectos.sedema.cdmx.gob.mx/anp/assets/pages/reglas.php",
      "sources": [
        {
          "title": "Mexico City environment department: protected-area access",
          "url": "https://proyectos.sedema.cdmx.gob.mx/anp/assets/pages/reglas.php",
          "note": "Public access days and rules for the park. Check current notices for precise hours."
        },
        {
          "title": "Mexico City protected-area profile",
          "url": "https://proyectos.sedema.cdmx.gob.mx/anp/assets/pages/ejidosX.php",
          "note": "Describes the wetland environment and places for public walking and bird observation."
        },
        {
          "title": "November 2026 notice: visitor-centre works",
          "url": "https://www.sedema.cdmx.gob.mx/comunicacion/nota/inicia-sedema-trabajos-de-acondicionamiento-del-primer-centro-de-visitantes-en-el-parque-ecologico-de-xochimilco",
          "note": "Announces the temporary closure of the Flor de Chinampa museum while it is converted into a visitor centre."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "xochimilco-ask-what-grows-in-the-shade": [
    {
      "scope": "public_admission",
      "accessUrl": "https://mexicocity.cdmx.gob.mx/venues/cuemanco-plants-and-flowers-market/?lang=en",
      "sources": [
        {
          "title": "Mexico City visitor office: Cuemanco plant and flower market",
          "url": "https://mexicocity.cdmx.gob.mx/venues/cuemanco-plants-and-flowers-market/?lang=en",
          "note": "Records live-plant sales, address, opening hours and the access relationship to the ecological park."
        },
        {
          "title": "Mexico City environment department: Ejidos de Xochimilco",
          "url": "https://proyectos.sedema.cdmx.gob.mx/anp/assets/pages/ejidosX.php",
          "note": "Locates the plant market within the wider protected landscape."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "walk-inside-colour-at-inhotim": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.inhotim.org.br/visite/",
      "sources": [
        {
          "title": "Inhotim: visiting",
          "url": "https://www.inhotim.org.br/visite/",
          "note": "Admission route, transport and visitor services."
        },
        {
          "title": "Inhotim: Magic Square",
          "url": "https://www.inhotim.org.br/item-do-acervo/invencao-da-cor-penetravel-magic-square-5-de-luxe/",
          "note": "Artwork identity, construction and relationship between colour and movement."
        },
        {
          "title": "Inhotim: today",
          "url": "https://www.inhotim.org.br/hoje/",
          "note": "Current opening and maintenance notices."
        }
      ]
    },
  ],
  "vorumaa-read-the-town-in-the-schoolhouse": [
    {
      "scope": "public_admission",
      "accessUrl": "https://vanavorumaamuuseumid.ee/kontaktid/",
      "sources": [
        {
          "title": "Vana-Võromaa Museums: contacts and hours",
          "url": "https://vanavorumaamuuseumid.ee/kontaktid/",
          "note": "Lists the Võrumaa Museum and its seasonal daily hours."
        },
        {
          "title": "Museum Card: Võrumaa Museum",
          "url": "https://muuseumikaart.ee/en/museums/voru-county-museum/",
          "note": "Describes the Tamula, town history and Võro language exhibits."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "vorumaa-follow-the-town-to-the-tamula-bridge": [
    {
      "scope": "public_admission",
      "accessUrl": "https://visitestonia.com/en/lake-tamula-beach-and-the-beach-promenade",
      "sources": [
        {
          "title": "Visit Estonia: Tamula beach promenade",
          "url": "https://visitestonia.com/en/lake-tamula-beach-and-the-beach-promenade",
          "note": "Gives the route length, starting point and bridge."
        },
        {
          "title": "Visit Võru: walking map",
          "url": "https://www.visitvoru.ee/files/jalutuskaik/Voru_linna_jalutuskaik_A3.pdf#page=2",
          "note": "Municipal visitor map of the shore and bridge."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "vila-franca-read-the-islet-from-the-hillside-steps": [
    {
      "scope": "public_admission",
      "accessUrl": "https://cmvfc.pt/conhecer/zonas-de-lazer-e-miradouros/",
      "sources": [
        {
          "title": "Vila Franca do Campo: viewpoints",
          "url": "https://cmvfc.pt/conhecer/zonas-de-lazer-e-miradouros/",
          "note": "Municipal description and location of the public hillside viewpoint."
        },
        {
          "title": "Vila Franca do Campo: monuments",
          "url": "https://cmvfc.pt/conhecer/monumentos/",
          "note": "History and context of the chapel and staircase."
        },
        {
          "title": "Azores Nature Parks: Ilhéu de Vila Franca do Campo",
          "url": "https://parquesnaturais.azores.gov.pt/en/parques/9/areasprotegidas/110",
          "note": "Official destination context for the islet and separate maritime access."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "vila-franca-follow-the-shelter-from-corpo-santo": [
    {
      "scope": "public_admission",
      "accessUrl": "https://cmvfc.pt/conhecer/zonas-balneares/",
      "sources": [
        {
          "title": "Vila Franca do Campo: Praia do Corpo Santo",
          "url": "https://cmvfc.pt/conhecer/zonas-balneares/",
          "note": "National listing of the town beach and its position."
        },
        {
          "title": "Vila Franca do Campo: Marina da Vila",
          "url": "https://cmvfc.pt/viver/equipamentos/marina-da-vila/",
          "note": "Municipal marina information and the coastal setting."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "vancouver-flyover-awaken-canada": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.experienceflyover.com/vancouver/experience/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://www.experienceflyover.com/vancouver/experience/",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://www.experienceflyover.com/vancouver/plan-your-visit/faqs/",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    },
  ],
  "uji-grind-tencha-and-whisk-the-matcha-yourself": [
    {
      "scope": "public_programme",
      "accessUrl": "https://uji-chazuna.kyoto/en/event/",
      "sources": [
        {
          "title": "Chazuna: public experiences",
          "url": "https://uji-chazuna.kyoto/en/event/",
          "note": "Direct public events and booking route, with availability by date."
        },
        {
          "title": "Uji City: hands-on Uji tea experiences",
          "url": "https://www.city.uji.kyoto.jp/site/uji-cha/85199.html",
          "note": "Explains the matcha process at Chazuna, from turning the stone to whisking and tasting."
        },
        {
          "title": "Kansai Tourism Bureau: Chazuna tea experience",
          "url": "https://www.the-kansai-guide.com/en/directory/item/21509/",
          "note": "Distinguishes the workshop from visits that include museum admission and directs readers to reserve with the venue."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "uji-cross-the-river-by-the-small-islands": [
    {
      "scope": "public_observation",
      "accessUrl": "https://www.pref.kyoto.jp/koen-annai/uji.html",
      "sources": [
        {
          "title": "Kyoto Prefecture: Uji Park",
          "url": "https://www.pref.kyoto.jp/koen-annai/uji.html",
          "note": "Official park page naming the islands and the connected public bridges."
        },
        {
          "title": "Ministry of Land, Infrastructure, Transport and Tourism: Uji River",
          "url": "https://www.mlit.go.jp/sogoseisaku/region/infratourism/en/pickup/pdf/Amagase-Eng.pdf#page=3",
          "note": "Explains the riverside setting and the four bridges that let visitors link the banks and islands."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "ubud-pound-a-paste-before-the-meal": [
    {
      "scope": "public_programme",
      "accessUrl": "https://www.paon-bali.com/",
      "sources": [
        {
          "title": "Paon Bali: class and booking information",
          "url": "https://www.paon-bali.com/",
          "note": "Public session details, menu choices and the spice base prepared with the group."
        },
        {
          "title": "Jurnal Kepariwisataan Indonesia: Balinese women in gastronomic tourism",
          "url": "https://ejournal.kemenpar.go.id/index.php/jki/article/download/1861/136/6414#page=7",
          "note": "Research describes teaching about base genep at the Laplapan programme."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "torshavn-follow-the-harbour-edge-through-tinganes": [
    {
      "scope": "public_admission",
      "accessUrl": "https://visitfaroeislands.fo/en/whatson/places/place/old-town-in-torshavn-a-reyni?lang=en",
      "sources": [
        {
          "title": "Visit Faroe Islands: Old Town in Tórshavn",
          "url": "https://visitfaroeislands.fo/en/whatson/places/place/old-town-in-torshavn-a-reyni?lang=en",
          "note": "Official harbour and historic neighbourhood context."
        },
        {
          "title": "Visit Faroe Islands: Tórshavn city walk",
          "url": "https://visitfaroeislands.com/en/whatson/hiking/hike/torshavn-city-walk?lang=en",
          "note": "Public walking guide and city orientation."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "torshavn-follow-a-mark-in-the-national-museum": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.tjodsavnid.fo/en/plan-your-visit",
      "sources": [
        {
          "title": "Tjóðsavnið: plan your visit",
          "url": "https://www.tjodsavnid.fo/en/plan-your-visit",
          "note": "Seasonal hours, admission and exact permanent-exhibition address."
        },
        {
          "title": "Tjóðsavnið: permanent collection",
          "url": "https://www.tjodsavnid.fo/en/english",
          "note": "Official list of archaeology and the carved Kirkjubøur benches."
        },
        {
          "title": "Visit Tórshavn: museums",
          "url": "https://www.visittorshavn.fo/museums/",
          "note": "Local context for the National Museum’s carved collection."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "torshavn-find-a-faroese-record-in-tutl": [
    {
      "scope": "public_admission",
      "accessUrl": "https://visitfaroeislands.com/en/whatson/places/place/tutl-faroese-label-and-music-store0",
      "sources": [
        {
          "title": "Visit Faroe Islands: TUTL Faroese label and music store",
          "url": "https://visitfaroeislands.com/en/whatson/places/place/tutl-faroese-label-and-music-store0",
          "note": "Public shop listing, address and the distinction between ordinary visits and dated performances."
        },
        {
          "title": "TUTL Records: shop hours and contact",
          "url": "https://www.tutlrecords.com/contact/",
          "note": "The label’s current shop hours and exact address."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "toronto-taste-peameal-at-the-south-market": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://www.stlawrencemarket.com/vendors/vendor_detail/56",
      "sources": [
        {
          "title": "St. Lawrence Market vendor directory",
          "url": "https://www.stlawrencemarket.com/vendors/vendor_detail/56",
          "note": "Names the dish and the location on the upper level."
        },
        {
          "title": "St. Lawrence Market opening hours",
          "url": "https://www.stlawrencemarket.com/pages/hours_parking/",
          "note": "Separates South Market and Saturday Farmers Market hours and gives holiday exceptions."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "toronto-great-hall-to-the-concourse": [
    {
      "scope": "public_observation",
      "accessUrl": "https://torontounion.ca/faqs/",
      "sources": [
        {
          "title": "Union Station visitor FAQ",
          "url": "https://torontounion.ca/faqs/",
          "note": "Station hours, public amenities and visitor information."
        },
        {
          "title": "City of Toronto: history of Union Station",
          "url": "https://www.toronto.ca/services-payments/venues-facilities-bookings/booking-city-facilities/union-station/history-of-union-station/",
          "note": "Design, development and historic station context."
        },
        {
          "title": "City of Toronto revitalisation project",
          "url": "https://www.toronto.ca/services-payments/venues-facilities-bookings/booking-city-facilities/union-station/union-station-revitalization-milestones/",
          "note": "Scope of restoration and commuter concourse changes."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "tirana-watch-the-grid-fall-away-on-the-dajti-lift": [
    {
      "scope": "public_admission",
      "accessUrl": "https://dajtiekspres.com/rates-and-opening-hours/",
      "sources": [
        {
          "title": "Dajti Ekspres: tickets and hours",
          "url": "https://dajtiekspres.com/rates-and-opening-hours/",
          "note": "Current ticket rules, weekly closure and seasonal opening times."
        },
        {
          "title": "Dajti Ekspres: plan your visit",
          "url": "https://dajtiekspres.com/",
          "note": "Lower station access and operator announcements."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "tirana-pick-a-morning-bite-at-the-new-bazaar": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://akt.gov.al/en/atraksionet/pazari-i-ri/",
      "sources": [
        {
          "title": "Albanian National Tourism Agency: New Bazaar",
          "url": "https://akt.gov.al/en/atraksionet/pazari-i-ri/",
          "note": "Public visitor setting and connection to Tirana’s market history."
        },
        {
          "title": "Municipality of Tirana: Pazari i Ri",
          "url": "https://tirana.al/artikull/pazari-i-ri",
          "note": "Explains the redevelopment and continued market use."
        },
        {
          "title": "UK travel advice for Albania",
          "url": "https://www.gov.uk/foreign-travel-advice/albania/warnings-and-insurance",
          "note": "Current notice about demonstrations in central Tirana."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "tbilisi-try-khinkali-with-and-without-herbs": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://daphna.ge/",
      "sources": [
        {
          "title": "Café Daphna: Tbilisi address and hours",
          "url": "https://daphna.ge/",
          "note": "Links the separate Tbilisi menu and lists the Atoneli address and daily opening times."
        },
        {
          "title": "Café Daphna: live Tbilisi menu",
          "url": "https://menu.ps.me/l2azNuLR4EQ",
          "note": "Describes the kalakuri and mtiuluri fillings and publishes the image of its kalakuri order."
        },
        {
          "title": "Geo Restaurants: Café Daphna in Tbilisi",
          "url": "https://www.georestaurants.com/en/restaurants/cafe-daphna",
          "note": "Identifies the restaurant’s Georgian food and the role of different khinkali fillings on the menu."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "tbilisi-follow-silk-from-cocoon-to-cloth": [
    {
      "scope": "public_admission",
      "accessUrl": "https://silkmuseum.ge/en/visit",
      "sources": [
        {
          "title": "State Silk Museum visitor information",
          "url": "https://silkmuseum.ge/en/visit",
          "note": "Publishes public admission, visiting hours, the address and directions."
        },
        {
          "title": "State Silk Museum cocoon collection",
          "url": "https://www.silkmuseum.ge/collection/4/abreshumis-parkebi",
          "note": "Describes variation in cocoon size, colour, shape and thread length in the museum’s collections."
        },
        {
          "title": "Georgia Travel: State Silk Museum",
          "url": "https://georgia.travel/state-silk-museum",
          "note": "Documents the sericulture station, the museum’s historical purpose and the setting."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "taste-the-roca-brothers-girona": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://cellercanroca.com/en/reservation-information/",
      "sources": [
        {
          "title": "El Celler: reservations",
          "url": "https://cellercanroca.com/en/reservation-information/",
          "note": "Direct booking, release window and waiting-list process."
        },
        {
          "title": "El Celler: FAQ",
          "url": "https://cellercanroca.com/en/faqs/",
          "note": "Meal duration, dietary requests, party size and closure dates."
        },
        {
          "title": "El Celler: origins",
          "url": "https://cellercanroca.com/en/the-roca-brothers/origenes/",
          "note": "Family restaurant and Girona context."
        }
      ]
    },
  ],
  "tartu-read-a-garment-across-the-urals": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.erm.ee/en/exhibitions/echo-of-the-urals/",
      "sources": [
        {
          "title": "Estonian National Museum, Echo of the Urals",
          "url": "https://www.erm.ee/en/exhibitions/echo-of-the-urals/",
          "note": "Permanent exhibition scope, clothing and household objects, public opening and entrance."
        },
        {
          "title": "Estonian National Museum, visitor information",
          "url": "https://www.erm.ee/en/visit/",
          "note": "Public museum visitor information and current notices."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "tartu-choose-a-pastry-across-from-the-university": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://www.werner.ee/",
      "sources": [
        {
          "title": "Werner Café, current hours and history",
          "url": "https://www.werner.ee/",
          "note": "Named public café, opening hours and confectionery tradition."
        },
        {
          "title": "Visit Tartu, Café Werner",
          "url": "https://visittartu.com/objekt/cafe-werner/",
          "note": "Public location, visitor hours and the café’s place in the city."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "takaoka-follow-three-gates-into-a-courtyard": [
    {
      "scope": "public_admission",
      "accessUrl": "https://visit-toyama-japan.com/en/places-to-go/21009",
      "sources": [
        {
          "title": "Visit Toyama: Zuiryūji Temple",
          "url": "https://visit-toyama-japan.com/en/places-to-go/21009",
          "note": "Current public admission, hours and historical setting."
        },
        {
          "title": "National Treasure Buildings database: Zuiryūji",
          "url": "https://hosp.jp/kokuho/en/s/19.html",
          "note": "Names the gate and two halls connected by covered corridors."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "takaoka-find-the-firebreak-in-a-street-wall": [
    {
      "scope": "public_admission",
      "accessUrl": "https://visit-toyama-japan.com/en/travel-inspiration/takaoka_history",
      "sources": [
        {
          "title": "Visit Toyama: historic Takaoka on foot",
          "url": "https://visit-toyama-japan.com/en/travel-inspiration/takaoka_history",
          "note": "Documents the storehouses, reason for the walls, Sugano residence and station approach."
        },
        {
          "title": "Takaoka city tourism map",
          "url": "https://www.takaoka.or.jp/lsc/upfile/download/0000/0048/48_1_file.pdf#page=3",
          "note": "Locates the district, temple and related visitor sights."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "swakopmund-trace-the-wagon-out-of-the-port": [
    {
      "scope": "public_admission",
      "accessUrl": "https://sciswk.com/public/swakopmund_museum",
      "sources": [
        {
          "title": "Scientific Society Swakopmund: museum hours and visitor information",
          "url": "https://sciswk.com/public/swakopmund_museum",
          "note": "Opening hours, location, accessibility and guided visit arrangements."
        },
        {
          "title": "Museums Association of Namibia: coastal museums",
          "url": "https://www.museums.com.na/museums/coast",
          "note": "Lists the institution and describes its historical and technical collections."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "swakopmund-taste-kabeljou-at-the-jetty": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://www.the-tug.com/",
      "sources": [
        {
          "title": "The Tug: bookings and current operating hours",
          "url": "https://www.the-tug.com/",
          "note": "Direct reservation route, exact address and operating hours."
        },
        {
          "title": "The Tug seafood menu",
          "url": "https://www.the-tug.com/menu/MENU.pdf#page=6",
          "note": "Names kabeljou, the optional coals preparation and conditional availability."
        },
        {
          "title": "Council of Swakopmund: waterfront meeting agenda",
          "url": "https://swakopmun.com/uploads/files/i1n34dkgz7elwh6.pdf#page=67",
          "note": "Separately shows the public coastline between the restaurant and the jetty."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "stuttgart-read-a-curve-between-two-galleries": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.stuttgart.de/en/tourismus/sehenswuerdigkeiten/staatsgalerie",
      "sources": [
        {
          "title": "City of Stuttgart: State Gallery",
          "url": "https://www.stuttgart.de/en/tourismus/sehenswuerdigkeiten/staatsgalerie",
          "note": "Documents the two museum buildings, address, opening hours and links to the museum."
        },
        {
          "title": "Stuttgart Marketing: Architecture in Stuttgart",
          "url": "https://presse.stuttgart-tourist.de/en/kunst-und-kultur/architektur-in-stuttgart",
          "note": "Places the extension in the city’s later architectural history."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "stuttgart-porsche-factory-walk": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.porsche.com/international/aboutporsche/porschemuseum/tours/factorytours/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://www.porsche.com/international/aboutporsche/porschemuseum/tours/factorytours/",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://www.porsche.com/international/aboutporsche/porschemuseum/openinghoursandprices/",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    },
  ],
  "stuttgart-follow-the-vine-rows-up-from-uhlbach": [
    {
      "scope": "public_observation",
      "accessUrl": "https://www.stuttgart-tourist.de/a-weinwanderweg-obertuerkheim-uhlbach-rotenberg-untertuerkheim/1",
      "sources": [
        {
          "title": "Stuttgart Tourism: Weinwanderweg",
          "url": "https://www.stuttgart-tourist.de/a-weinwanderweg-obertuerkheim-uhlbach-rotenberg-untertuerkheim/1",
          "note": "Public route through Uhlbach and Rotenberg."
        },
        {
          "title": "VVS: Stuttgart vineyard walk",
          "url": "https://www.vvs.de/region-entdecken/alle-freizeitziele/detail/stuttgarter-weinwanderung-durch-edle-lagen",
          "note": "Regional transport authority describes the signed trail and public-transport approach."
        },
        {
          "title": "Collegium Wirtemberg: Götzenberg",
          "url": "https://www.collegium-weine.de/Goetzenberg/",
          "note": "Local growers identify the slope and map a public walking route from Uhlbacher Platz."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "st-louis-take-a-route-through-a-reused-warehouse": [
    {
      "scope": "public_admission",
      "accessUrl": "https://citymuseum.org/plan-your-visit/things-to-know/hours/",
      "sources": [
        {
          "title": "City Museum: opening hours",
          "url": "https://citymuseum.org/plan-your-visit/things-to-know/hours/",
          "note": "Current dated visitor hours and distinctions between parts of the site."
        },
        {
          "title": "City Museum: things to find",
          "url": "https://citymuseum.org/plan-your-visit/things-to-find/",
          "note": "Open areas and kinds of exploration inside and outside."
        },
        {
          "title": "City Museum: visitor FAQ",
          "url": "https://citymuseum.org/faq/",
          "note": "Access, clothing, supervision and other practical visitor guidance."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "st-louis-find-the-hotel-stone-in-a-public-park": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.towergroveparkmap.org/fountain-pond-ruins",
      "sources": [
        {
          "title": "Tower Grove Park: Fountain Pond & Ruins",
          "url": "https://www.towergroveparkmap.org/fountain-pond-ruins",
          "note": "First-party account of the hotel stone and exact setting."
        },
        {
          "title": "City of St Louis: Tower Grove Park",
          "url": "https://www.stlouis-mo.gov/parks/parks/browse-parks/view-park.cfm?parkID=115",
          "note": "Municipal park details, address and ordinary public access."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "sinj-see-the-cetina-plain-from-grad": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.visitsinj.hr/hr/sto-vidjeti/znamenitosti/tvrdjava-grad",
      "sources": [
        {
          "title": "Visit Sinj: Tvrđava Grad",
          "url": "https://www.visitsinj.hr/hr/sto-vidjeti/znamenitosti/tvrdjava-grad",
          "note": "Locates the fortress and the public climb along the stations."
        },
        {
          "title": "Split-Dalmatia County Tourist Board: Fortress Grad",
          "url": "https://www.dalmatia.hr/activities/tvrdava-grad/",
          "note": "Regional confirmation of the site and relationship to settlement below it."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "sinj-follow-a-clay-pipe-back-to-grad": [
    {
      "scope": "public_admission",
      "accessUrl": "https://mck-sinj.hr/kontakt/",
      "sources": [
        {
          "title": "Muzej Cetinske krajine: address and opening hours",
          "url": "https://mck-sinj.hr/kontakt/",
          "note": "Public visitor hours and location."
        },
        {
          "title": "Muzej Cetinske krajine: departments and collections",
          "url": "https://mck-sinj.hr/odjeli/",
          "note": "The collection account identifies the clay pipes, dates and excavation site."
        },
        {
          "title": "City of Sinj: public museums",
          "url": "https://www.sinj.hr/gradske-javne-ustanove/",
          "note": "Provides the local museum’s role and public collection context."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "sharjah-read-the-waterline-from-a-wasit-hide": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.moccae.gov.ae/ar/knowledge/ecotourism/wasit-nature-reserve",
      "sources": [
        {
          "title": "UAE Ministry of Climate Change and Environment, Wasit",
          "url": "https://www.moccae.gov.ae/ar/knowledge/ecotourism/wasit-nature-reserve",
          "note": "Official reserve information and visitor contact."
        },
        {
          "title": "Visit Sharjah, Wasit Nature Reserve",
          "url": "https://www.visitsharjah.com/en/activities/nature-and-wildlife/wasit-nature-reserve/",
          "note": "Names the visitor centre, hides and public visit conditions."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "sharjah-rain-room-slow-walk": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://rainroom.sharjahart.org/getTicket.htm",
      "sources": [
        {
          "title": "Rain Room tickets",
          "url": "https://rainroom.sharjahart.org/getTicket.htm",
          "note": "Official timed-ticket route for the permanent Sharjah installation."
        },
        {
          "title": "Rain Room visit conditions",
          "url": "https://rainroom.sharjahart.org/terms.htm",
          "note": "Movement, clothing, footwear and photography conditions for entering the work."
        }
      ]
    },
  ],
  "sharjah-follow-the-sky-from-astrolabe-to-dome": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.sharjahmuseums.ae/en-US/Museums/Sharjah-Museum-of-Islamic-Civilization",
      "sources": [
        {
          "title": "Sharjah Museums Authority, Museum of Islamic Civilisation",
          "url": "https://www.sharjahmuseums.ae/en-US/Museums/Sharjah-Museum-of-Islamic-Civilization",
          "note": "Official gallery information, access, fees and holiday arrangements."
        },
        {
          "title": "Visit Sharjah, Museum of Islamic Civilisation",
          "url": "https://www.visitsharjah.com/en/activities/culture/sharjah-museum-of-islamic-civilization/",
          "note": "Identifies the astrolabes and the ceiling mosaic in the former souq."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "sao-lourenco-go-by-steam-into-the-mantiqueira": [
    {
      "scope": "public_programme",
      "accessUrl": "https://www.tremdasaguas.tur.br/",
      "sources": [
        {
          "title": "ABPF: official Trem das Águas",
          "url": "https://www.tremdasaguas.tur.br/",
          "note": "Operator, journey and departure town."
        },
        {
          "title": "Trem das Águas: visitor information",
          "url": "https://www.tremdasaguas.tur.br/informacoes/",
          "note": "Current departures, reservations, return and practical timing."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "santos-read-a-tool-at-the-port-museum": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.portodesantos.com.br/comunidade-sustentabilidade/comunidade/complexo-cultural/museu/",
      "sources": [
        {
          "title": "Port Authority of Santos museum page",
          "url": "https://www.portodesantos.com.br/comunidade-sustentabilidade/comunidade/complexo-cultural/museu/",
          "note": "Public entry, location and group arrangements."
        },
        {
          "title": "Municipality of Santos profile of the port museum",
          "url": "https://www.santos.sp.gov.br/?q=noticia/maior-porto-da-america-latina-tem-a-historia-preservada-em-museu-em-santos",
          "note": "Guide and examples of displayed port equipment."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "santos-notice-the-forest-beside-the-beach": [
    {
      "scope": "public_admission",
      "accessUrl": "https://turismosantos.com.br/pt-br/content/orquidario",
      "sources": [
        {
          "title": "Santos visitor directory",
          "url": "https://turismosantos.com.br/pt-br/content/orquidario",
          "note": "Park access and practical information."
        },
        {
          "title": "City of Santos, Orquidário",
          "url": "https://www.santos.sp.gov.br/?q=local/orquidario",
          "note": "Municipal listing for the park at José Menino."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "santos-coffee-exchange-cup": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.museudocafe.org.br/visite",
      "sources": [
        {
          "title": "Museu do Café visitor information",
          "url": "https://www.museudocafe.org.br/visite",
          "note": "Admission and visitor arrangements for the coffee exchange."
        },
        {
          "title": "Santos tourism coffee museum café",
          "url": "https://www.turismosantos.com.br/pt-br/content/cafeteria-do-museu-do-caf%C3%A9",
          "note": "City listing for the café, its coffee offer and hours."
        }
      ]
    },
  ],
  "santa-fe-meow-wolf-house": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://meowwolf.com/visit/santa-fe",
      "sources": [
        {
          "title": "Meow Wolf Santa Fe",
          "url": "https://meowwolf.com/visit/santa-fe",
          "note": "Primary location, admission and visitor information for House of Eternal Return."
        },
        {
          "title": "Inside House of Eternal Return",
          "url": "https://meowwolf.com/visit/santa-fe/sneak-peek",
          "note": "Primary visual and narrative context for the Santa Fe installation."
        }
      ]
    },
  ],
  "santa-fe-follow-the-shadow-into-an-adobe-courtyard": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.okeeffemuseum.org/exhibitions/spaces-of-becoming/",
      "sources": [
        {
          "title": "Georgia O’Keeffe Museum: Spaces of Becoming",
          "url": "https://www.okeeffemuseum.org/exhibitions/spaces-of-becoming/",
          "note": "Exhibition dates, illustrated works and focus on Abiquiú."
        },
        {
          "title": "Georgia O’Keeffe Museum: hours and addresses",
          "url": "https://www.okeeffemuseum.org/hours-and-locations/",
          "note": "Separates the gallery, house visit and archive and confirms public admission."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "santa-fe-ask-for-red-and-green-on-one-plate": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://sfshed.com/",
      "sources": [
        {
          "title": "The Shed: current hours and booking",
          "url": "https://sfshed.com/",
          "note": "Current access, meals, queues and booking rules."
        },
        {
          "title": "The Shed: current menus",
          "url": "https://sfshed.com/pages/menu",
          "note": "Current lunch and dinner menus for dish choices."
        },
        {
          "title": "City of Santa Fe: local chile tradition",
          "url": "https://santafenm.gov/media/files/SantaFamColorBook_Final.pdf#page=34",
          "note": "Explains New Mexico’s well-known red-or-green question."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "samarkand-read-the-arc-under-kuhak-hill": [
    {
      "scope": "public_admission",
      "accessUrl": "https://uzbekistan.travel/en/o/ulugbek-observatory/",
      "sources": [
        {
          "title": "Uzbekistan Travel: Ulugh Beg Observatory",
          "url": "https://uzbekistan.travel/en/o/ulugbek-observatory/",
          "note": "Documents the building, instrument and observation programme."
        },
        {
          "title": "Samarkand local visitor directory: observatory",
          "url": "https://sam.uz/en/places/ulugbek-rasadxonasi",
          "note": "Locates the site and gives published admission information."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "samarkand-order-plov-before-the-pot-empties": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://sam.uz/en/restaurants/samarqand-osh-markazi-1",
      "sources": [
        {
          "title": "Samarkand visitor directory: Samarqand Osh Markazi No. 1",
          "url": "https://sam.uz/en/restaurants/samarqand-osh-markazi-1",
          "note": "Confirms address, lunch handling and plov preparation."
        },
        {
          "title": "Safron Uzbekistan: Osh Markazi No. 1",
          "url": "https://www.safron.uz/restaurants/osh-markazi-n-1-plov-centre-samarkand",
          "note": "Confirms Ibn Sino Street and the short lunch service window."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "salzburg-look-from-the-cathedral-loft": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.domquartier.at/en/visit/ticket-prices-hours/",
      "sources": [
        {
          "title": "DomQuartier tickets and hours",
          "url": "https://www.domquartier.at/en/visit/ticket-prices-hours/",
          "note": "Latest published hours, duration and loft closure conditions."
        },
        {
          "title": "DomQuartier route",
          "url": "https://www.domquartier.at/en/tour/",
          "note": "Explains the connection between the state rooms and the cathedral loft."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "salzburg-follow-beer-from-brewhouse-to-bottle": [
    {
      "scope": "public_programme",
      "accessUrl": "https://www.brauwelt.at/brewery-tour/",
      "sources": [
        {
          "title": "Stiegl guided brewery visit",
          "url": "https://www.brauwelt.at/brewery-tour/",
          "note": "Production visit scope and public English departure."
        },
        {
          "title": "Stiegl visit questions",
          "url": "https://www.brauwelt.at/en/faqs/",
          "note": "Booking details, accessibility and operator conditions."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "sacred-valley-follow-brine-into-the-maras-pans": [
    {
      "scope": "public_admission",
      "accessUrl": "https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=1813",
      "sources": [
        {
          "title": "MINCETUR: Salineras de Maras inventory",
          "url": "https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=1813",
          "note": "Identifies the public road route and documents the brine, pans and customary production arrangements."
        },
        {
          "title": "Associated Press: harvesting at Maras",
          "url": "https://apnews.com/article/56bf87bc07e62ecee0f5b64eb4b21e2e",
          "note": "Reports how local salt workers use the pans and how rainfall changes production."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "rotorua-walk-the-museums-story-outside": [
    {
      "scope": "public_programme",
      "accessUrl": "https://rotoruamuseum.co.nz/events/details/guided-tours-of-government-gardens/",
      "sources": [
        {
          "title": "Rotorua Museum Government Gardens tours",
          "url": "https://rotoruamuseum.co.nz/events/details/guided-tours-of-government-gardens/",
          "note": "Publishes schedule, meeting point and the fact the museum is closed."
        },
        {
          "title": "Rotorua Museum, museum project",
          "url": "https://rotoruamuseum.co.nz/museum-project/",
          "note": "Background on the closed bathhouse and redevelopment."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "rotorua-see-which-cuts-come-first-at-te-puia": [
    {
      "scope": "public_programme",
      "accessUrl": "https://www.tepuia.com/experiences/",
      "sources": [
        {
          "title": "Te Puia public experiences",
          "url": "https://www.tepuia.com/experiences/",
          "note": "Separates Te Rā, the guided institute stop and other formats."
        },
        {
          "title": "Tourism New Zealand, Te Rā Guided Experience",
          "url": "https://www.newzealand.com/au/plan/business/te-puia/",
          "note": "Documents ordinary visitor observation of carving and weaving in the institute."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "reunion-watch-niagara-appear-beyond-the-cane": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.tourismenordreunion.re/blog/2026/09/24/la-cascade-niagara",
      "sources": [
        {
          "title": "OTI Nord: Cascade Niagara",
          "url": "https://www.tourismenordreunion.re/blog/2026/09/24/la-cascade-niagara",
          "note": "Recent details on the public approach, parking and links with local stops."
        },
        {
          "title": "OTI Nord: outdoor routes and conditions",
          "url": "https://www.tourismenordreunion.re/a-voir-a-faire/nature-et-randonnees",
          "note": "Distinguishes coastal and river access and warns of sudden high water."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "reunion-follow-the-coast-from-bel-air-light": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.tourismenordreunion.re/a-voir-a-faire/culture-et-musees/le-phare-de-bel-air",
      "sources": [
        {
          "title": "OTI Nord: Le Phare de Bel-Air",
          "url": "https://www.tourismenordreunion.re/a-voir-a-faire/culture-et-musees/le-phare-de-bel-air",
          "note": "Current works, grounds access and visitor office."
        },
        {
          "title": "OTI Nord: Sainte-Suzanne",
          "url": "https://www.tourismenordreunion.re/destination-nord/sainte-suzanne",
          "note": "Connects the lighthouse and coastal path to Le Bocage."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "ravenna-read-classe-from-the-sugar-works": [
    {
      "scope": "public_admission",
      "accessUrl": "https://classisravenna.it/il-museo/",
      "sources": [
        {
          "title": "Classis Ravenna, museum and collections",
          "url": "https://classisravenna.it/il-museo/",
          "note": "Primary museum source on the former factory, historical testimony and exhibitions."
        },
        {
          "title": "Ravenna Tourism, Classis public visit",
          "url": "https://www.turismo.ra.it/cultura-e-storia/musei-biblioteche/museo-classis-ravenna",
          "note": "Current hours, transport from the centre, tickets and access."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "ravenna-follow-the-turn-in-san-vitales-gold": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.ravennapass.com/opening-hours/",
      "sources": [
        {
          "title": "Ravenna Pass, monument hours",
          "url": "https://www.ravennapass.com/opening-hours/",
          "note": "Operator opening hours and rules for the current visitor tickets."
        },
        {
          "title": "Ravenna Tourism, San Vitale",
          "url": "https://www.turismo.ra.it/en/culture-and-history/religious-buildings/basilica-san-vitale/",
          "note": "Basilica context, mosaic subjects and current visit details."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "queenstown-watch-the-earnslaw-engines-turn": [
    {
      "scope": "public_programme",
      "accessUrl": "https://www.realnz.com/en/experiences/day-cruises/tss-earnslaw-lake-cruises/",
      "sources": [
        {
          "title": "RealNZ TSS Earnslaw Lake Cruise",
          "url": "https://www.realnz.com/en/experiences/day-cruises/tss-earnslaw-lake-cruises/",
          "note": "Vessel, departure route, duration and engine viewing."
        },
        {
          "title": "Queenstown to Walter Peak sailing information",
          "url": "https://wharf.tidtabell.me/queenstown-walter-peak-ferry-timetable/",
          "note": "Independent timetable context and differentiation from other vessels."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "queenstown-walk-the-shore-both-ways": [
    {
      "scope": "public_observation",
      "accessUrl": "https://www.qldc.govt.nz/your-council/council-projects/te-kararo-queenstown-gardens",
      "sources": [
        {
          "title": "Queenstown Lakes District Council, Te Kararo",
          "url": "https://www.qldc.govt.nz/your-council/council-projects/te-kararo-queenstown-gardens",
          "note": "Public reserve, current development and changes to planting and access."
        },
        {
          "title": "Department of Conservation, Queenstown walking routes",
          "url": "https://www.doc.govt.nz/globalassets/documents/parks-and-recreation/tracks-and-walks/otago/queenstown-day-walks-bike-trails-brochure.pdf#page=9",
          "note": "Identifies the garden loop and distance."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "quebec-city-read-the-river-in-two-museum-rooms": [
    {
      "scope": "public_admission",
      "accessUrl": "https://mcq.org/en/discover/exhibitions/in-other-words-quebec/",
      "reviewBy": "2027-01-15",
      "sources": [
        {
          "title": "Musée de la civilisation | In Other Words, Québec",
          "url": "https://mcq.org/en/discover/exhibitions/in-other-words-quebec/",
          "note": "The museum lists the pavilions, archaeological objects and January maintenance dates."
        },
        {
          "title": "Musée de la civilisation | Visitor hours and tickets",
          "url": "https://mcq.org/en/visit/schedule-and-rates/",
          "note": "Official winter and holiday hours and admission."
        },
        {
          "title": "Destination Québec cité | Museums in Québec City",
          "url": "https://www.quebec-cite.com/en/what-to-do-quebec-city/museums",
          "note": "The city’s tourism office identifies the permanent exhibition and the museum’s location between Petit-Champlain and the Old Port."
        },
        {
          "title": "Buffet de l’Antiquaire | Old Port address and hours",
          "url": "https://lebuffetdelantiquaire.com/nous-joindre/",
          "note": "The optional lunch stop in the local day plan confirms walk-in seating on rue Saint-Paul."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "quebec-city-cross-the-st-lawrence-to-levis": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.traversiers.com/en/our-ferries/quebec-city-levis-ferry/schedule",
      "reviewBy": "2027-01-15",
      "sources": [
        {
          "title": "Société des traversiers du Québec | Québec–Lévis schedule",
          "url": "https://www.traversiers.com/en/our-ferries/quebec-city-levis-ferry/schedule",
          "note": "Official sailings, notices and no-reservation policy."
        },
        {
          "title": "Société des traversiers du Québec | Passenger fares",
          "url": "https://www.traversiers.com/en/our-ferries/quebec-city-levis-ferry/fares",
          "note": "Foot passenger fares, terminal purchases and companion arrangements."
        },
        {
          "title": "Destination Québec cité | Crossing the Saint Lawrence",
          "url": "https://www.quebec-cite.com/en/what-to-do-quebec-city/quebec-city-levis-ferry",
          "note": "The city’s tourism office documents journey time and the relationship between the terminal, the Lower Town and the viewpoint across the river."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "portland-slow-your-step-in-the-tea-garden": [
    {
      "scope": "public_admission",
      "accessUrl": "https://japanesegarden.org/",
      "sources": [
        {
          "title": "Portland Japanese Garden visitor information",
          "url": "https://japanesegarden.org/",
          "note": "Current entry hours and ticketing links."
        },
        {
          "title": "Portland Japanese Garden tea garden",
          "url": "https://japanesegarden.org/garden-spaces/tea-garden/",
          "note": "The tea garden’s physical setting and relationship to tea ceremony."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "portland-rise-from-the-waterfront-in-a-tram": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.portland.gov/transportation/portland-aerial-tram",
      "sources": [
        {
          "title": "Portland Bureau of Transportation",
          "url": "https://www.portland.gov/transportation/portland-aerial-tram",
          "note": "Public route, normal operating days and hours."
        },
        {
          "title": "Portland Aerial Tram fares",
          "url": "https://www.gobytram.com/fare",
          "note": "Same-day round trip, payment and fare conditions."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "portland-oaks-park-public-roller-skate": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.oakspark.com/roller-skating-rink",
      "sources": [
        {
          "title": "Oaks Park roller rink",
          "url": "https://www.oakspark.com/roller-skating-rink",
          "note": "Public sessions, seasonal hours and rental information."
        },
        {
          "title": "Oaks Park visitor information",
          "url": "https://www.oakspark.com/",
          "note": "Park access and the distinction between rink and amusement park hours."
        }
      ]
    },
  ],
  "play-a-familiar-game-with-a-giant-controller-in-uji": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://museum.nintendo.com/en/guide/index.html",
      "sources": [
        {
          "title": "Nintendo Museum: tickets and visit",
          "url": "https://museum.nintendo.com/en/guide/index.html",
          "note": "Admission system and visitor preparation."
        },
        {
          "title": "Nintendo Museum: exhibits",
          "url": "https://museum.nintendo.com/en/exhibition/index.html",
          "note": "Big Controller, coins and separately charged workshops."
        },
        {
          "title": "Nintendo Museum: arrival process",
          "url": "https://museum.nintendo.com/en/guide/visit-flow/index.html",
          "note": "Reservation-to-entry requirements."
        }
      ]
    },
  ],
  "pittsburgh-watch-the-cable-drive-at-duquesne": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.duquesneincline.org/",
      "sources": [
        {
          "title": "Duquesne Incline operator: public visit",
          "url": "https://www.duquesneincline.org/",
          "note": "Operating hours, cash fare, boarding, access conditions and public machinery view."
        },
        {
          "title": "Pittsburgh History & Landmarks Foundation archive",
          "url": "https://phlf.org/wp-content/uploads/2015/05/167_PHLF_NEWS_2004_09.pdf#page=12",
          "note": "Places the opening of the incline and its later preservation in the history of the city’s hillside transport."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "pittsburgh-follow-iron-into-a-casting-mould": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.heinzhistorycenter.org/whats-on/history-center/exhibits/pittsburgh-tradition-of-innovation/",
      "sources": [
        {
          "title": "Heinz History Center: A Tradition of Innovation",
          "url": "https://www.heinzhistorycenter.org/whats-on/history-center/exhibits/pittsburgh-tradition-of-innovation/",
          "note": "Identifies the scale model and its place in a public exhibition on the region’s industries."
        },
        {
          "title": "Heinz History Center: visitor information",
          "url": "https://www.heinzhistorycenter.org/visit/heinz-history-center/",
          "note": "Gives admission, hours, location and temporary construction notices."
        },
        {
          "title": "Heinz History Center archive: the Strip District",
          "url": "https://www.heinzhistorycenter.org/blog/western-pennsylvania-history-oh-strip-district-where-art-thou/",
          "note": "Documents the old warehouse and industry in the district."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "pinglin-watch-a-current-from-the-fern-walk": [
    {
      "scope": "public_admission",
      "accessUrl": "https://newtaipei.travel/en/attractions/detail/112335",
      "sources": [
        {
          "title": "New Taipei City Travel: Fishwatching Fern Walk",
          "url": "https://newtaipei.travel/en/attractions/detail/112335",
          "note": "Detailed public route and access rules for the two river walks."
        },
        {
          "title": "Taiwan Tourism Administration: Beishi riverside route",
          "url": "https://media.taiwan.net.tw/zh-tw/portal/travel/details/attraction_382000000a_402220",
          "note": "Corroborates the route, location and riverside setting."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "pinglin-see-how-a-tea-roller-works": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.tea.ntpc.gov.tw/tea_en/xmdoc/cont?xsmsid=0G274529331597499543",
      "sources": [
        {
          "title": "Pinglin Tea Museum: admission and hours",
          "url": "https://www.tea.ntpc.gov.tw/tea_en/xmdoc/cont?xsmsid=0G274529331597499543",
          "note": "Operating hours, gallery admission and public guided tour information."
        },
        {
          "title": "New Taipei City Travel: Pinglin district",
          "url": "https://newtaipei.travel/en/regional/sightseeing/30",
          "note": "Official information linking the museum, local producers and the tea district."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "parma-read-the-wood-and-depth-at-farnese": [
    {
      "scope": "public_admission",
      "accessUrl": "https://complessopilotta.it/orari/",
      "sources": [
        {
          "title": "Pilotta: current visiting hours and guaranteed routes",
          "url": "https://complessopilotta.it/orari/",
          "note": "Separates the opening hours and current access of the various rooms."
        },
        {
          "title": "Pilotta: Farnese Theatre",
          "url": "https://complessopilotta.it/en/the-farnese-theatre/",
          "note": "Explains the court’s commission, the original materials and the theatre’s reconstruction."
        },
        {
          "title": "Pilotta: the Theatre Gallery",
          "url": "https://complessopilotta.it/en/the-farnese-theatre/theatre-gallery-the-invention-of-the-theatre/",
          "note": "Describes the theatre in the armoury and related visitor interpretation."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "parma-read-the-boxes-at-teatro-regio": [
    {
      "scope": "public_programme",
      "accessUrl": "https://teatroregioparma.it/en/visit-us/guided-tours/",
      "sources": [
        {
          "title": "Teatro Regio di Parma: guided tours",
          "url": "https://teatroregioparma.it/en/visit-us/guided-tours/",
          "note": "The route, languages, timing, access, prices and rehearsal exceptions."
        },
        {
          "title": "Teatro Regio di Parma: public venue information",
          "url": "https://teatroregioparma.it/vivi-il-regio/il-tuo-evento-al-regio/",
          "note": "The foundation describes the spaces and their historical interiors."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "paris-bourse-rotunda": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.pinaultcollection.com/en/boursedecommerce/practical-info",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://www.pinaultcollection.com/en/boursedecommerce/practical-info",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://www.pinaultcollection.com/en/boursedecommerce/faq",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    },
  ],
  "oaxaca-follow-naturally-dyed-thread-to-a-loom": [
    {
      "scope": "public_programme",
      "accessUrl": "https://isaacvasquezstudio.com/visit-the-workshop",
      "sources": [
        {
          "title": "Isaac Vásquez Studio: visit the workshop",
          "url": "https://isaacvasquezstudio.com/visit-the-workshop",
          "note": "First-party visit scope, booking and travel advice."
        },
        {
          "title": "Visit Mexico: Teotitlán del Valle",
          "url": "https://visitmexico.com/en/destino/2232/teotitlan-del-valle-oaxaca",
          "note": "Regional context for the community’s textile tradition."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "oaxaca-follow-a-fret-around-a-mitla-courtyard": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.inah.gob.mx/zonas/zona-arqueologica-de-mitla",
      "sources": [
        {
          "title": "INAH: Zona Arqueológica de Mitla",
          "url": "https://www.inah.gob.mx/zonas/zona-arqueologica-de-mitla",
          "note": "Official site description, access route and opening information."
        },
        {
          "title": "INAH: Mitla visitor map",
          "url": "https://lugares.inah.gob.mx/sites/default/files/zonasf/200_mitla.pdf",
          "note": "Names the groups and gives a plan of the site."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "oahu-stop-beside-the-stream-at-liliuokalani-garden": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.honolulu.gov/dpr/honolulu-botanical-gardens/liliuokalani-botanical-garden/",
      "sources": [
        {
          "title": "Honolulu Parks and Recreation: Liliʻuokalani Botanical Garden",
          "url": "https://www.honolulu.gov/dpr/honolulu-botanical-gardens/liliuokalani-botanical-garden/",
          "note": "Names the entrance, free admission, last entry and purpose of the native collection."
        },
        {
          "title": "Friends of Honolulu Botanical Gardens: gardens",
          "url": "https://www.friendsofhonolulubotanicalgardens.org/gardens",
          "note": "Independently describes the city gardens, their collections and visit information."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "noto-follow-the-coast-to-the-vendicari-tonnara": [
    {
      "scope": "public_admission",
      "accessUrl": "https://comune.noto.sr.it/it/vivere/756811",
      "sources": [
        {
          "title": "Comune di Noto: Tonnara di Vendicari shore",
          "url": "https://comune.noto.sr.it/it/vivere/756811",
          "note": "Municipal listing for the site and its coastal setting."
        },
        {
          "title": "Sentieri Siciliani: reaching the Vendicari tonnara",
          "url": "https://www.sentierisiciliani.it/en/nature-reserves/tonnara-di-vendicari",
          "note": "Locally specific access point, walking time and practical path guidance."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "noto-find-the-faces-under-the-balconies": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.italia.it/it/sicilia/siracusa/palazzo-nicolaci",
      "sources": [
        {
          "title": "Italia.it: Palazzo Nicolaci",
          "url": "https://www.italia.it/it/sicilia/siracusa/palazzo-nicolaci",
          "note": "National tourism information on the palace, its stone supports and interior."
        },
        {
          "title": "Comune di Noto: municipal opening schedule",
          "url": "https://cloud.municipiumapp.it/s3/4659/allegati/allegati-news/siti-museali.pdf",
          "note": "The municipality’s opening schedule and admission categories."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "norrkoping-follow-the-water-between-the-mills": [
    {
      "scope": "public_admission",
      "accessUrl": "https://visit.norrkoping.se/download/18.25b3fb9819dd7732d23292b/1778679442411/sve-Industrilandskapet_folder_2026_online.pdf",
      "sources": [
        {
          "title": "Visit Norrköping: Industrilandskapet map",
          "url": "https://visit.norrkoping.se/download/18.25b3fb9819dd7732d23292b/1778679442411/sve-Industrilandskapet_folder_2026_online.pdf",
          "note": "Municipal route map and the arrangement of the mills and river crossings."
        },
        {
          "title": "Arbetets museum: visitor routes",
          "url": "https://www.arbetetsmuseum.se/praktisk-information/information-in-english/",
          "note": "Current access, including the Holmbron bridge replacement."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "norrkoping-find-an-ordinary-object-in-a-museum-of-work": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.arbetetsmuseum.se/praktisk-information/information-in-english/",
      "sources": [
        {
          "title": "Arbetets museum: planning your visit",
          "url": "https://www.arbetetsmuseum.se/praktisk-information/information-in-english/",
          "note": "Opening, access, bridge works and the museum’s collections focus."
        },
        {
          "title": "Svenskt Kulturarv: Arbetets museum",
          "url": "https://www.svensktkulturarv.se/oestergoetland/arbetets-museum/",
          "note": "Cultural heritage listing, the site and rotating exhibitions."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "new-plymouth-read-the-rock-at-puke-ariki": [
    {
      "scope": "public_admission",
      "accessUrl": "https://pukeariki.com/museum/exhibitions/current/whakaruaumoko-active-earth",
      "sources": [
        {
          "title": "Puke Ariki current exhibition",
          "url": "https://pukeariki.com/museum/exhibitions/current/whakaruaumoko-active-earth",
          "note": "Describes the touchstone, local accounts, gallery and public hours."
        },
        {
          "title": "Puke Ariki exhibitions",
          "url": "https://pukeariki.com/museum/exhibitions",
          "note": "Current museum galleries and public visitor route."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "new-plymouth-look-through-te-rewa-rewa": [
    {
      "scope": "public_observation",
      "accessUrl": "https://www.taranaki.co.nz/visit/everything-to-see-and-do/walking-and-hiking/listing/te-rewa-rewa-bridge",
      "sources": [
        {
          "title": "Taranaki visitor information for Te Rewa Rewa",
          "url": "https://www.taranaki.co.nz/visit/everything-to-see-and-do/walking-and-hiking/listing/te-rewa-rewa-bridge",
          "note": "Names the Lake Rotomanu approach and the view towards the mountain."
        },
        {
          "title": "New Plymouth Coastal Walkway",
          "url": "https://www.taranaki.co.nz/visit/everything-to-see-and-do/walking-and-hiking/listing/new-plymouth-coastal-walkway",
          "note": "Public route, shared use and Fitzroy approach."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "nassau-see-how-a-carved-passage-changes-the-city": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.bahamas.com/plan-your-trip/things-to-do/the-queens-staircase",
      "sources": [
        {
          "title": "The Bahamas: the Queen’s Staircase",
          "url": "https://www.bahamas.com/plan-your-trip/things-to-do/the-queens-staircase",
          "note": "Confirms location, limestone and the labour behind it."
        },
        {
          "title": "Nassau and Paradise Island: restoration",
          "url": "https://www.nassauparadiseisland.com/press-media/nassau-paradise-island-promotion-board-announces-restoration-of-iconic-destination",
          "note": "Documents the staircase restoration and its ongoing maintenance arrangements."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "nassau-pick-a-bahamian-artist-and-go-back": [
    {
      "scope": "public_admission",
      "accessUrl": "https://nagb.org.bs/admission/",
      "sources": [
        {
          "title": "National Art Gallery of The Bahamas: plan your visit",
          "url": "https://nagb.org.bs/admission/",
          "note": "Visitor information, location and access to Villa Doyle."
        },
        {
          "title": "National Art Gallery of The Bahamas: visitor FAQ",
          "url": "https://nagb.org.bs/faqs/",
          "note": "Photography rules, gallery spaces and other practical information."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "naoshima-follow-the-time-displays-inside-kadoya": [
    {
      "scope": "public_admission",
      "accessUrl": "https://benesse-artsite.jp/en/art/arthouse.html",
      "sources": [
        {
          "title": "Benesse Art Site Naoshima: Art House Project and Kadoya",
          "url": "https://benesse-artsite.jp/en/art/arthouse.html",
          "note": "Benesse distinguishes the art houses and sends visitors to separate ticket and opening notices."
        },
        {
          "title": "Benesse Art Site Naoshima: a Honmura starting itinerary",
          "url": "https://www.benesse-artsite.jp/en/plan/detail/05.html",
          "note": "Places Kadoya in the Honmura visitor sequence."
        },
        {
          "title": "Benesse Art Site Naoshima: annual maintenance dates",
          "url": "https://benesse-artsite.jp/en/news/20260630-3559.html",
          "note": "January closure dates for most Art House sites, including the standard Kadoya schedule."
        }
      ],
      "reviewBy": "2027-01-11",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    },
    {
      "scope": "public_admission",
      "accessUrl": "https://benesse-artsite.jp/en/art/arthouse.html",
      "sources": [
        {
          "title": "Benesse Art Site Naoshima: Art House Project and Kadoya",
          "url": "https://benesse-artsite.jp/en/art/arthouse.html",
          "note": "Official description of the house, the installation and the public ticket options."
        },
        {
          "title": "Benesse Art Site Naoshima: a Honmura starting itinerary",
          "url": "https://www.benesse-artsite.jp/en/plan/detail/05.html",
          "note": "Places Kadoya in the Honmura visitor sequence."
        },
        {
          "title": "Benesse Art Site Naoshima: annual maintenance dates",
          "url": "https://benesse-artsite.jp/en/news/20260630-3559.html",
          "note": "January closure dates for most Art House sites, including the standard Kadoya schedule."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "nantes-watch-a-press-pull-an-image-into-paper": [
    {
      "scope": "public_programme",
      "accessUrl": "https://musee-imprimerie.com/",
      "sources": [
        {
          "title": "Musée de l’Imprimerie public hours",
          "url": "https://musee-imprimerie.com/",
          "note": "Publishes normal opening days, the 14:30 demonstration and booking terms."
        },
        {
          "title": "Musée-atelier guided visits",
          "url": "https://musee-imprimerie.com/musee/visites/",
          "note": "Explains which working printing methods the guided visit can cover."
        },
        {
          "title": "Nantes Métropole reporting on the working collection",
          "url": "https://metropole.nantes.fr/actualites/les-tresors-caches-du-musee-de-l-imprimerie-de-nantes",
          "note": "Documents how the workshop keeps its presses and Linotype equipment operational."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "nantes-trace-a-biscuit-back-to-a-metal-mould": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.chateaunantes.fr/en/practical-information/opening-times-and-access/",
      "sources": [
        {
          "title": "Musée d’Histoire de Nantes visitor information",
          "url": "https://www.chateaunantes.fr/en/practical-information/opening-times-and-access/",
          "note": "The museum publishes entry hours separately from courtyard hours, along with access information."
        },
        {
          "title": "Musée d’Histoire de Nantes: industrial history",
          "url": "https://www.chateaunantes.fr/le-musee/decouvrir-le-musee/",
          "note": "Identifies the LU and BN biscuit makers within the public museum’s industrial collections."
        },
        {
          "title": "Académie de Nantes: learning from the LU collection",
          "url": "https://pedagogie.ac-nantes.fr/medias/fichier/corpus-lu-vf-sg_1611927739598-pdf#page=3",
          "note": "Explains the Petit-Beurre cutter as a historical manufacturing object, separate from the current display schedule."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "nagoya-watch-a-loom-at-toyotas-old-mill": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.tcmit.org/english/",
      "sources": [
        {
          "title": "Toyota Commemorative Museum",
          "url": "https://www.tcmit.org/english/",
          "note": "Admission, location and published demonstration timetable."
        },
        {
          "title": "Textile Machinery Pavilion",
          "url": "https://www.tcmit.org/english/research/textile",
          "note": "Original mill structure and the sequence of spinning and weaving machinery."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "nagoya-eat-hitsumabushi-three-ways": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://www.houraiken.com/sp/english/access.html",
      "sources": [
        {
          "title": "Atsuta Horaiken branch information",
          "url": "https://www.houraiken.com/sp/english/access.html",
          "note": "Separates Jinguten from the main restaurant and lists entry windows and closing days."
        },
        {
          "title": "Atsuta Horaiken, hitsumabushi",
          "url": "https://www.houraiken.com/sp/english/",
          "note": "Restaurant’s description of its Nagoya speciality and ways to serve it."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "nacka-follow-the-yellow-marks-around-kalltorpssjon": [
    {
      "scope": "public_admission",
      "accessUrl": "https://hellasgarden.se/en/aktiviteter/vandring/",
      "sources": [
        {
          "title": "Hellasgården: walking in the reserve",
          "url": "https://hellasgarden.se/en/aktiviteter/vandring/",
          "note": "Public entry and downloadable trail information."
        },
        {
          "title": "Stockholms stad: Nackareservaten map",
          "url": "https://parker.stockholm/siteassets/parker-och-natur/naturreservat/foldrar-och-filer/nackareservatet/sparkarta-nackareservatet-2017.pdf#page=1",
          "note": "Maps the five-kilometre lake loop."
        },
        {
          "title": "Nacka municipality: Källtorpssjön",
          "url": "https://www.nacka.se/boende-miljo/natur-och-parker/sjoar-och-kustvatten/kalltorpssjon/",
          "note": "Lake and ecological context."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "nacka-find-the-crane-above-the-culture-house": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.nacka.se/valfard-samhallsservice/kulturhusetdieselverkstaden/om-dieselverkstaden/",
      "sources": [
        {
          "title": "Nacka municipality: Dieselverkstaden",
          "url": "https://www.nacka.se/valfard-samhallsservice/kulturhusetdieselverkstaden/om-dieselverkstaden/",
          "note": "Explains the history and current uses of the workshop building."
        },
        {
          "title": "Nacka municipality: visitor hours",
          "url": "https://www.nacka.se/valfard-samhallsservice/kulturhusetdieselverkstaden/hitta-hit/",
          "note": "Address, transport and opening hours for Nacka konsthall."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "mumbai-read-a-city-story-in-the-mumbai-gallery": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.csmvs.in/visit-us.html",
      "sources": [
        {
          "title": "CSMVS: public museum admission",
          "url": "https://www.csmvs.in/visit-us.html",
          "note": "Lists hours, tickets and the museum’s general access rules."
        },
        {
          "title": "CSMVS: Roots of a City",
          "url": "https://www.csmvs.in/roots-of-a-city.html",
          "note": "Mumbai Gallery location, exhibition subject and public entry."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "montreal-bota-bota-ferry": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://botabota.ca/en/the-water-circuit/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://botabota.ca/en/the-water-circuit/",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://botabota.ca/",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    },
  ],
  "molinos-read-the-thick-walls-at-san-pedro": [
    {
      "scope": "public_admission",
      "accessUrl": "https://visitsalta.ar/valles-calchaquies/molinos/",
      "sources": [
        {
          "title": "Visit Salta: Molinos",
          "url": "https://visitsalta.ar/valles-calchaquies/molinos/",
          "note": "Regional tourism information for the old village and church."
        },
        {
          "title": "Visit Argentina: Molinos",
          "url": "https://www.argentina.travel/en/activities/molinos",
          "note": "National tourism listing and historic monument context."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "modena-compare-fresh-pasta-at-albinelli": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://mercatoalbinelli.it/",
      "sources": [
        {
          "title": "Mercato Albinelli: stalls, restaurants and current hours",
          "url": "https://mercatoalbinelli.it/",
          "note": "Current hours and the selection of fresh pasta and daytime dining."
        },
        {
          "title": "Mercato Albinelli: vendor directory",
          "url": "https://mercatoalbinelli.it/cerca/",
          "note": "Identifies fresh pasta specialists and current prepared-food counters."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "modena-compare-engines-in-the-old-workshop": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.visitmodena.it/en/activities/ferrari-museums-tickets",
      "sources": [
        {
          "title": "VisitModena: Ferrari museums tickets and hours",
          "url": "https://www.visitmodena.it/en/activities/ferrari-museums-tickets",
          "note": "Current Modena access, hours, last entry, tickets and barrier-free ground-floor route."
        },
        {
          "title": "Italian Ministry of Culture: Museo Casa Enzo Ferrari",
          "url": "https://cultura.gov.it/luogo/museo-casa-enzo-ferrari",
          "note": "Official identity, address and the relationship between the site and Ferrari history."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "minneapolis-mill-city-flour-tower": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.mnhs.org/millcity",
      "sources": [
        {
          "title": "Mill City Museum",
          "url": "https://www.mnhs.org/millcity",
          "note": "Identifies the Flour Tower and other museum elements."
        },
        {
          "title": "Mill City Museum hours and admission",
          "url": "https://www.mnhs.org/millcity/visit/hours",
          "note": "Operating times and on-site ticketing."
        }
      ]
    },
  ],
  "minneapolis-hear-the-next-band-at-the-entry": [
    {
      "scope": "public_programme",
      "accessUrl": "https://first-avenue.com/venue/7th-st-entry/",
      "sources": [
        {
          "title": "First Avenue, 7th St Entry programme",
          "url": "https://first-avenue.com/venue/7th-st-entry/",
          "note": "Direct public tickets, room history and local-show listings."
        },
        {
          "title": "First Avenue, all shows",
          "url": "https://first-avenue.com/shows/",
          "note": "Current dates and cancellation notices across First Avenue venues."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "minneapolis-cross-with-the-falls-in-view": [
    {
      "scope": "public_observation",
      "accessUrl": "https://home.nps.gov/miss/planyourvisit/stonarch.htm",
      "sources": [
        {
          "title": "National Park Service, Stone Arch Bridge",
          "url": "https://home.nps.gov/miss/planyourvisit/stonarch.htm",
          "note": "Public visitor setting, approaches and industrial context."
        },
        {
          "title": "MnDOT, Stone Arch Bridge rehabilitation",
          "url": "https://www.dot.state.mn.us/metro/projects/stonearchbridge/",
          "note": "Completion and current bridge access information."
        },
        {
          "title": "Minnesota Historical Society, riverfront connections",
          "url": "https://www.mnhs.org/millcity/visit/area-attractions",
          "note": "Walks and public connections around the Mill District."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "miami-vizcaya-stone-barge-from-the-terrace": [
    {
      "scope": "public_admission",
      "accessUrl": "https://vizcaya.org/welcome/",
      "reviewBy": "2027-01-15",
      "sources": [
        {
          "title": "Vizcaya: hours, tickets and holiday closures",
          "url": "https://vizcaya.org/welcome/",
          "note": "Official visitor hours, admission, and December exceptions."
        },
        {
          "title": "Vizcaya: viewing the Stone Barge from shore",
          "url": "https://vizcaya.org/bargelive/",
          "note": "The museum identifies the Lower East Terrace viewpoint and explains the boarding restriction."
        },
        {
          "title": "Miami-Dade cultural guide: Vizcaya",
          "url": "https://ftp.miamidadearts.org/sites/default/files/files/inline/91-2425-138559_golden_ticket_guide_2026_final_web_v02_0.pdf#page=30",
          "note": "County cultural directory lists the house and gardens as a public museum."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "miami-calle-ocho-cafecito-and-cubano": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://www.versaillesrestaurant.com/la-ventanita",
      "reviewBy": "2027-01-15",
      "sources": [
        {
          "title": "Versailles: La Ventanita",
          "url": "https://www.versaillesrestaurant.com/la-ventanita",
          "note": "The first-party page names coffee drinks and locates the walk-up window."
        },
        {
          "title": "Versailles: restaurant menu",
          "url": "https://www.versaillesrestaurant.com/menu",
          "note": "The restaurant lists the Cuban sandwich and its ingredients."
        },
        {
          "title": "Versailles: contact, hours and seating",
          "url": "https://www.versaillesrestaurant.com/contact",
          "note": "First-party hours and ordinary walk-in seating policy."
        },
        {
          "title": "Greater Miami Convention and Visitors Bureau: Little Havana",
          "url": "https://www.miamiandbeaches.com/things-to-do/art-and-culture/explore-arts-culture-in-little-havana",
          "note": "Describes the neighbourhood context and walk-up service."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "mendoza-read-the-ground-beneath-the-cabildo": [
    {
      "scope": "public_admission",
      "accessUrl": "https://turismo.ciudaddemendoza.gob.ar/",
      "sources": [
        {
          "title": "City of Mendoza: official visitor information",
          "url": "https://turismo.ciudaddemendoza.gob.ar/",
          "note": "Includes the current municipal museum listing and contact channels for confirming a visit."
        },
        {
          "title": "Mendoza Education Directorate: Museo Área Fundacional",
          "url": "https://recursos.mendoza.edu.ar/museo-area-fundacional/",
          "note": "Identifies the excavations on view, the plaza and separate underground fountain chamber."
        },
        {
          "title": "Revista de Arqueología Histórica Argentina y Latinoamericana: site report",
          "url": "https://www.rdahayl.org/index.php/rdahayl/article/download/28/491/2750?inline=1",
          "note": "Documents the Cabildo, municipal slaughterhouse and produce market in the site’s sequence."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "mendoza-go-below-plaza-independencia-for-art": [
    {
      "scope": "public_admission",
      "accessUrl": "https://espaciocultural.ciudaddemendoza.gob.ar/?page_id=202",
      "sources": [
        {
          "title": "Municipal Museum of Modern Art: Plaza Independencia",
          "url": "https://espaciocultural.ciudaddemendoza.gob.ar/?page_id=202",
          "note": "Museum history, collection, public access and contact details for the site below the plaza."
        },
        {
          "title": "City of Mendoza: current cultural agenda",
          "url": "https://ciudaddemendoza.gob.ar/servicios/agenda-de-la-ciudad-de-mendoza/",
          "note": "Date and site-specific listings, including public sessions when available."
        },
        {
          "title": "City of Mendoza: FLAT 2026 closing programme",
          "url": "https://prensa.ciudaddemendoza.gob.ar/2026/12/02/el-flat-2026-cierra-dos-meses-de-arte-y-tecnologia-con-una-jornada-de-performances-y-musica-en-vivo/",
          "note": "A recent example of a public art and technology event at the Plaza Independencia museum, rather than a standing booking."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "mendoza-find-the-edge-of-a-lake-built-in-dry-land": [
    {
      "scope": "public_observation",
      "accessUrl": "https://www.argentina.travel/actividades/parque-general-san-martin",
      "sources": [
        {
          "title": "Visit Argentina: Parque General San Martín",
          "url": "https://www.argentina.travel/actividades/parque-general-san-martin",
          "note": "Identifies the entry gates, rose garden, museum and park setting."
        },
        {
          "title": "Parque General San Martín: architectural guide and route map",
          "url": "https://www.juntadeandalucia.es/fomentoyvivienda/estaticas/sites/consejeria/areas/arquitectura/fomento/guias_arquitectura/adjuntos_ga/mendoza_ex1x.pdf#page=91",
          "note": "Maps the sequence from the park’s city-side entrance, planted avenues, fountain and lake."
        },
        {
          "title": "El País: Mendoza and its acequias",
          "url": "https://elpais.com/america-futura/2024-11-29/mendoza-una-ciudad-bosque-en-el-desierto-gracias-a-las-acequias-urbanas.html",
          "note": "Includes local researchers explaining how the city’s irrigation and tree canopy depend on river water."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "memphis-taste-the-ribs-with-and-without-sauce": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://eatcbq.com/pages/downtown",
      "sources": [
        {
          "title": "Central BBQ downtown menu",
          "url": "https://eatcbq.com/pages/downtown",
          "note": "Lists the East Butler location and the wet, dry and half-and-half rib options."
        },
        {
          "title": "Southern Foodways Alliance interview with Craig Blondis",
          "url": "https://www.southernfoodways.org/interview/central-bbq/",
          "note": "The co-founder’s account of Central BBQ, his competition years and the style the restaurant brought to Memphis."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "memphis-hear-the-band-take-up-a-phrase-on-beale": [
    {
      "scope": "public_programme",
      "accessUrl": "https://www.bbkings.com/memphis/music",
      "sources": [
        {
          "title": "B.B. King’s Blues Club Memphis music",
          "url": "https://www.bbkings.com/memphis/music",
          "note": "The venue identifies recurring musicians, cover and evening seating conditions."
        },
        {
          "title": "Memphis Tourism live music guide",
          "url": "https://www.memphistravel.com/trip-ideas/places-to-hear-live-music-memphis",
          "note": "Names the Beale Street address and explains how the house band and regular performers fit the local music circuit."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "melbourne-sense-of-self": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.sos-senseofself.com/locations/collingwood/",
      "sources": [
        {
          "title": "Current exact branch, session and photographs",
          "url": "https://www.sos-senseofself.com/locations/collingwood/",
          "note": "Current exact branch, session and photographs."
        },
        {
          "title": "Current participation and access rules, read in browser",
          "url": "https://sos-senseofself.com/faqs",
          "note": "Current participation and access rules, read in browser."
        }
      ]
    },
  ],
  "mclaren-vale-ride-the-line-between-two-towns": [
    {
      "scope": "public_admission",
      "accessUrl": "https://mclarenvale.info/shiraz-trail",
      "sources": [
        {
          "title": "McLaren Vale: Shiraz Trail",
          "url": "https://mclarenvale.info/shiraz-trail",
          "note": "Path, practical join points and route to Willunga."
        },
        {
          "title": "Rail Trails Australia: Coast to Vines",
          "url": "https://www.railtrails.org.au/trails/coast-to-vines-rail-trail/",
          "note": "Route details, former railway alignment and the surviving station."
        },
        {
          "title": "SA eBikes",
          "url": "https://sa-ebikes.com.au/",
          "note": "Current access to the hire desk and booking options."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "matsuyama-dogo-onsen-honkan": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://dogo.jp/en/honkan.php",
      "sources": [
        {
          "title": "Dōgo Onsen Honkan visitor information",
          "url": "https://dogo.jp/en/honkan.php",
          "note": "Published access and activity information for this visitor experience."
        },
        {
          "title": "Dōgo Onsen visitor procedure",
          "url": "https://dogo.jp/en/howto.php",
          "note": "Explains ticketing and day-of access arrangements."
        },
        {
          "title": "Dōgo Onsen: access from the tram",
          "url": "https://dogo.jp/en/access.php",
          "note": "Honkan address and access via the Dōgo Onsen tram terminus."
        }
      ]
    },
  ],
  "make-your-own-shiraz-blend-in-mclaren-vale": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.darenberg.com.au/blending-bench/",
      "sources": [
        {
          "title": "d’Arenberg: The Blending Bench",
          "url": "https://www.darenberg.com.au/blending-bench/",
          "note": "Individual public offer, samples, bottle, duration and booking."
        },
        {
          "title": "South Australia: The Blending Bench",
          "url": "https://southaustralia.com/products/fleurieu-peninsula/tour/darenberg-cube-tours/the-blending-bench",
          "note": "Destination listing and location on Osborn Road."
        },
        {
          "title": "d’Arenberg: tasting room",
          "url": "https://www.darenberg.com.au/tasting-room/",
          "note": "Distinguishes the winery’s wider visitor offer from the blending session."
        }
      ]
    },
  ],
  "mainz-shop-the-morning-market-in-season": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://www.mainz.de/mainzer-wochenmarkt",
      "sources": [
        {
          "title": "Mainz: Mainzer Wochenmarkt",
          "url": "https://www.mainz.de/mainzer-wochenmarkt",
          "note": "City market location, standard days and visitor information."
        },
        {
          "title": "Mainz: Advent market relocation in 2026",
          "url": "https://www.mainz.de/pressemeldungen/Mainz/2026/november/verlegung-des-wochenmarktes-in-der-adventszeit",
          "note": "Current seasonal update for the temporary market locations."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "mainz-find-a-roman-sanctuary-below-a-shopping-street": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.mainz.de/vv/oe/Isis-und-Mater-Magna-Heiligtum",
      "sources": [
        {
          "title": "Mainz: Isis and Mater Magna sanctuary",
          "url": "https://www.mainz.de/vv/oe/Isis-und-Mater-Magna-Heiligtum",
          "note": "Municipal hours, visitor access and location."
        },
        {
          "title": "Initiative Römisches Mainz: the sanctuary",
          "url": "https://www.roemisches-mainz.de/isis-und-mater-magna-heiligtum.html",
          "note": "Local managing association information about the excavated site."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "lucerne-follow-a-mountain-railway-without-leaving-the-room": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.verkehrshaus.ch/en/your-visit/museum/rail-transport",
      "sources": [
        {
          "title": "Swiss Museum of Transport, rail transport",
          "url": "https://www.verkehrshaus.ch/en/your-visit/museum/rail-transport",
          "note": "Names the renewed model and the particular locomotive in the rail hall."
        },
        {
          "title": "Swiss Museum of Transport opening times",
          "url": "https://www.verkehrshaus.ch/en/your-visit/plan-a-visit/opening-times",
          "note": "Current public museum hours and separate programmes."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "lucerne-find-the-seam-of-the-bourbaki-panorama": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.bourbakipanorama.ch/en/museum/visit/",
      "sources": [
        {
          "title": "Bourbaki Panorama visitor information",
          "url": "https://www.bourbakipanorama.ch/en/museum/visit/",
          "note": "Opening hours, admission, viewing and stair-lift arrangements."
        },
        {
          "title": "Bourbaki Panorama work and medium",
          "url": "https://www.bourbakipanorama.ch/en/",
          "note": "Historical context and the use of paint, figures and objects."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "luang-prabang-follow-one-pool-into-the-next": [
    {
      "scope": "public_admission",
      "accessUrl": "https://tourismluangprabang.org/things-to-do/nature/kuang-si-waterfall/",
      "sources": [
        {
          "title": "Luang Prabang Tourism: Kuang Si Waterfall",
          "url": "https://tourismluangprabang.org/things-to-do/nature/kuang-si-waterfall/",
          "note": "Publishes ticket changes, direction of travel and swimming guidance."
        },
        {
          "title": "Luang Prabang Tourism: the road to Kuang Si",
          "url": "https://tourismluangprabang.org/recommended-trips/day-trips/the-way-to-kuangsi-water-fall-park/",
          "note": "Places the falls on the road south of town."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "luang-prabang-find-the-food-morning-starts-with": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://tourismluangprabang.org/things-to-do/shopping/#morning-market",
      "sources": [
        {
          "title": "Luang Prabang Tourism: Morning Market",
          "url": "https://tourismluangprabang.org/things-to-do/shopping/#morning-market",
          "note": "Lists location, hours and what vendors sell."
        },
        {
          "title": "Luang Prabang Tourism: city map",
          "url": "https://tourismluangprabang.org/wp-content/uploads/2025/04/Luang-Prabang-City-Map-2024-for-website.pdf#page=1",
          "note": "The official map puts the morning market and the river within the historic centre."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "lofoten-follow-a-harbour-built-between-islands": [
    {
      "scope": "public_admission",
      "accessUrl": "https://aeco.no/guideline/community-and-research-station/henningsvaer-community-guidelines/",
      "sources": [
        {
          "title": "Henningsvær community visitor guidelines",
          "url": "https://aeco.no/guideline/community-and-research-station/henningsvaer-community-guidelines/",
          "note": "Current local boundaries, fishing activity and village context."
        },
        {
          "title": "Northern Norway: walk around Henningsvær",
          "url": "https://arcticnorway.com/discover/coastal-culture/henningsvaer-fishing-village/",
          "note": "Describes streets, bridgehead and the relationship between village and harbour."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "linz-ride-line-50-up-postlingberg": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.linzag.at/portal/de/privatkunden/freizeit/poestlingbergbahn/poestlingbergbahn_englisch",
      "sources": [
        {
          "title": "Linz AG line 50 information",
          "url": "https://www.linzag.at/portal/de/privatkunden/freizeit/poestlingbergbahn/poestlingbergbahn_englisch",
          "note": "Operating windows and the fare for the hill route."
        },
        {
          "title": "Linz Tourism Pöstlingberg tram",
          "url": "https://www.linztourismus.at/en/leisure/discover-linz/activities/round-tours/poestlingbergbahn",
          "note": "Public route from the centre and hillside context."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "linz-find-two-ways-of-seeing-the-body-at-lentos": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.lentos.at/en/exhibitions/the-collection",
      "sources": [
        {
          "title": "Lentos current collection",
          "url": "https://www.lentos.at/en/exhibitions/the-collection",
          "note": "New collection presentation, range of artists and published hours."
        },
        {
          "title": "Lentos museum information",
          "url": "https://www.lentos.at/en/museum/sammlung",
          "note": "Collection scope and visitor links."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "linz-ars-deep-space": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://ars.electronica.art/center/en/deepspace/",
      "sources": [
        {
          "title": "Deep Space 8K programme",
          "url": "https://ars.electronica.art/center/en/deepspace/",
          "note": "Current daily presentations, language listings and inclusion with the museum ticket."
        },
        {
          "title": "Ars Electronica tickets and hours",
          "url": "https://ars.electronica.art/center/en/tickets/",
          "note": "Museum entry arrangements, opening schedule and announced closure dates."
        }
      ]
    },
  ],
  "let-light-change-the-room-in-miami": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.superblue.com/miami",
      "sources": [
        {
          "title": "Superblue: Miami",
          "url": "https://www.superblue.com/miami",
          "note": "Current artists, Lightfall and admission distinctions."
        },
        {
          "title": "Superblue: visitor guide",
          "url": "https://www.superblue.com/miami/visitor-guide",
          "note": "Access, preparation and optional guiding."
        },
        {
          "title": "Superblue: FAQ",
          "url": "https://www.superblue.com/faq",
          "note": "Visit length and ticket conditions."
        }
      ]
    },
  ],
  "leipzig-follow-paper-through-a-printing-press": [
    {
      "scope": "public_admission",
      "accessUrl": "https://druckkunst-museum.de/de/besuch.html",
      "sources": [
        {
          "title": "Museum für Druckkunst, hours and prices",
          "url": "https://druckkunst-museum.de/de/besuch.html",
          "note": "Published public opening, accessibility, seasonal closures and location."
        },
        {
          "title": "Museum of the Printing Arts, working collection",
          "url": "https://druckkunst-museum.de/en/about-us.html",
          "note": "Explains the working presses, museum roles and public access."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "leipzig-follow-a-sound-through-the-gewandhaus": [
    {
      "scope": "public_programme",
      "accessUrl": "https://www.gewandhausorchester.de/en/grosse-concerte/",
      "sources": [
        {
          "title": "Gewandhaus, Große Concerte programme",
          "url": "https://www.gewandhausorchester.de/en/grosse-concerte/",
          "note": "Public programmes, venues and dated events."
        },
        {
          "title": "Gewandhaus ticket information",
          "url": "https://www.gewandhausorchester.de/en/ticketinformation/",
          "note": "Booking route and hall seat plans."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "lausanne-follow-a-repeat-in-the-art-brut-collection": [
    {
      "scope": "public_admission",
      "accessUrl": "https://artbrut.ch/en/hours-and-prices",
      "sources": [
        {
          "title": "Collection de l’Art Brut: opening hours",
          "url": "https://artbrut.ch/en/hours-and-prices",
          "note": "Public admission, regular opening days and visitor conditions."
        },
        {
          "title": "Collection de l’Art Brut: permanent exhibition",
          "url": "https://artbrut.ch/en/events/permanent-exhibition",
          "note": "Accounts for the permanent collection and its founding donation."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "las-vegas-pinball-hall-machines": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://pinballmuseum.org/direct.php",
      "sources": [
        {
          "title": "Pinball Hall of Fame visitor directions",
          "url": "https://pinballmuseum.org/direct.php",
          "note": "Current address and operating hours."
        },
        {
          "title": "Pinball Hall of Fame playable machines",
          "url": "https://www.pinballmuseum.org/games/games.php",
          "note": "Operator’s machine inventory, subject to change."
        }
      ]
    },
  ],
  "las-vegas-find-green-at-red-spring": [
    {
      "scope": "public_observation",
      "accessUrl": "https://www.blm.gov/programs/national-conservation-lands/nevada/red-rock-canyon-national-conservation-area/planning-your-visit",
      "sources": [
        {
          "title": "Bureau of Land Management: Red Rock Canyon visit planning",
          "url": "https://www.blm.gov/programs/national-conservation-lands/nevada/red-rock-canyon-national-conservation-area/planning-your-visit",
          "note": "Defines the separate Red Spring access, its short boardwalk, facilities and natural features."
        },
        {
          "title": "Bureau of Land Management: 2026 visitor guide",
          "url": "https://edit.blm.gov/sites/default/files/docs/2026-01/RRCKeystone_Jan2026.pdf#page=1",
          "note": "Maps the separate approach and gives seasonal opening times and weather guidance."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "lafayette-read-the-joins-at-vermilionville": [
    {
      "scope": "public_admission",
      "accessUrl": "https://bayouvermiliondistrict.org/homes/",
      "sources": [
        {
          "title": "Vermilionville: Historic homes",
          "url": "https://bayouvermiliondistrict.org/homes/",
          "note": "First-party identification and historical context for the houses."
        },
        {
          "title": "Lafayette Travel: Vermilionville",
          "url": "https://www.lafayettetravel.com/listing/vermilionville-living-history-museum-%26-folklife-park/1393/",
          "note": "Destination visitor information and setting."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "kuopio-read-the-shoreline-from-puijo": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.puijopeak.fi/en/puijo-tower/",
      "sources": [
        {
          "title": "Puijo Peak: Puijo Tower",
          "url": "https://www.puijopeak.fi/en/puijo-tower/",
          "note": "First-party operating hours, tower admission and viewing information."
        },
        {
          "title": "Retkikohteet: Puijo and the Puijo Tower",
          "url": "https://retkikohteet.fi/en/destinations/puijo/",
          "note": "Finnish outdoor guide to the site, visibility and nearby trails."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "kuopio-cut-into-a-kalakukko-crust": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://hannapartanen.com/",
      "sources": [
        {
          "title": "Hanna Partanen: bakery and products",
          "url": "https://hannapartanen.com/",
          "note": "First-party shop details and kalakukko products."
        },
        {
          "title": "I Love Kuopio: Hanna Partanen",
          "url": "https://www.ilovekuopio.fi/fi/alueet/hanna-partanen",
          "note": "Destination listing and background to the Kuopio bakery."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "koyasan-walk-okunoin-before-the-last-bridge": [
    {
      "scope": "public_observation",
      "accessUrl": "https://www.koyasan.or.jp/en/guidance/",
      "sources": [
        {
          "title": "Kōyasan Shingon Sect visitor guidance",
          "url": "https://www.koyasan.or.jp/en/guidance/",
          "note": "Worship requirements and restrictions in designated sacred areas."
        },
        {
          "title": "Visit Koyasan visitor rules",
          "url": "https://koyasan.net/discover-koyasan/sightseeing/general-rules/",
          "note": "Spells out the conduct and photographic boundaries at Gobyōbashi."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "koyasan-follow-the-stones-at-banryutei": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.koyasan.or.jp/sp/en/kongobuji/jinai.html",
      "sources": [
        {
          "title": "Kōyasan, Kongōbu-ji temple guide",
          "url": "https://www.koyasan.or.jp/sp/en/kongobuji/jinai.html",
          "note": "Identifies the garden and explains its stones."
        },
        {
          "title": "Kōyasan Shingon Sect visitor guidance",
          "url": "https://www.koyasan.or.jp/en/guidance/",
          "note": "Applies local worship and visitor rules to temple grounds."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "kopavogur-read-an-island-in-rock": [
    {
      "scope": "public_admission",
      "accessUrl": "https://natkop.kopavogur.is/en",
      "sources": [
        {
          "title": "Natural History Museum of Kópavogur: visit",
          "url": "https://natkop.kopavogur.is/en",
          "note": "Municipal museum hours and general visitor information."
        },
        {
          "title": "Natural History Museum: Fragments of Earth’s History",
          "url": "https://natkop.kopavogur.is/brot-ur-aevi-jardar",
          "note": "Describes the geological exhibition."
        },
        {
          "title": "City of Reykjavík: Fossvogsbakkar",
          "url": "https://reykjavik.is/en/fossvogsbakkar",
          "note": "Documents local geological deposits on the shore across the inlet."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "kopavogur-follow-the-karsnes-shore": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.ferdamalastofa.is/en/moya/routes/karsneshringur-kopavogslaug",
      "sources": [
        {
          "title": "Icelandic Tourist Board: Kársnes loop",
          "url": "https://www.ferdamalastofa.is/en/moya/routes/karsneshringur-kopavogslaug",
          "note": "Published route from Kópavogslaug."
        },
        {
          "title": "Út um allt: Kársnes loop",
          "url": "https://utumallt.is/en/route/karsnes-loop-kopavogslaug",
          "note": "Local route map, exact distance and walking conditions."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "kobarid-hisa-franko": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.hisafranko.com/en/faq",
      "sources": [
        {
          "title": "Primary access and restrictions",
          "url": "https://www.hisafranko.com/en/faq",
          "note": "Primary access and restrictions."
        },
        {
          "title": "Primary culinary and photographic context",
          "url": "https://www.hisafranko.com/",
          "note": "Primary culinary and photographic context."
        }
      ]
    },
  ],
  "kobarid-follow-the-valley-across-a-museum-map": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.kobariski-muzej.si/en/visit/entry-fee-and-opening-hours/",
      "sources": [
        {
          "title": "Kobarid Museum admission and hours",
          "url": "https://www.kobariski-muzej.si/en/visit/entry-fee-and-opening-hours/",
          "note": "Schedules, reservations and stairs or ground-floor alternatives."
        },
        {
          "title": "Kobarid Museum permanent exhibition",
          "url": "https://www.kobariski-muzej.si/en/exhibition/permanent-exhibition/",
          "note": "Maps, personal records and historical context for the visit."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "kingston-walk-a-green-place-on-old-hope-road": [
    {
      "scope": "public_admission",
      "accessUrl": "https://hrbg.org.jm/faq/",
      "sources": [
        {
          "title": "Hope Royal Botanic Gardens: public visitor FAQ",
          "url": "https://hrbg.org.jm/faq/",
          "note": "Current hours and visitor arrangements for the garden and separate facilities."
        },
        {
          "title": "Jamaica National Heritage Trust: Hope Botanical Gardens",
          "url": "https://www.jnht.gov.jm/site_hope_botanical_garden.php",
          "note": "Historic context, address and the public use of the gardens."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "kigali-taste-a-coffee-before-making-your-blend": [
    {
      "scope": "public_programme",
      "accessUrl": "https://www.questioncoffee.com/coffee-tours/masterclass/",
      "sources": [
        {
          "title": "Question Coffee masterclass",
          "url": "https://www.questioncoffee.com/coffee-tours/masterclass/",
          "note": "Lists the two-hour class, advance booking, tasting and blending and garden participation when available."
        },
        {
          "title": "Question Coffee visitor information",
          "url": "https://www.questioncoffee.com/visit/",
          "note": "Identifies the Gishushu coffee centre, address and the site’s public café hours."
        },
        {
          "title": "Rwanda Development Board tourism registry",
          "url": "https://tourismregulation.rw/fr/entity/profile/1224/",
          "note": "Identifies the registered venue, training role and its relationship with Sustainable Growers."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "kigali-nyandungu-wetland": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://nyandunguecopark.rw/",
      "sources": [
        {
          "title": "Primary public access",
          "url": "https://nyandunguecopark.rw/",
          "note": "Primary public access."
        },
        {
          "title": "Primary park context and photography",
          "url": "https://nyandunguecopark.rw/aboutus",
          "note": "Primary park context and photography."
        },
        {
          "title": "Tourism authority context",
          "url": "https://www.rcb.rw/attractions/nyandungu-urban-wetland-eco-park",
          "note": "Tourism authority context."
        }
      ]
    },
  ],
  "kaohsiung-choose-a-seafood-lunch-on-cijin": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://eng.taiwan.net.tw/m1.aspx?id=A12-00072&sNo=0002121%2C0002121",
      "sources": [
        {
          "title": "Taiwan Tourism Administration: Qijin Old Street",
          "url": "https://eng.taiwan.net.tw/m1.aspx?id=A12-00072&sNo=0002121%2C0002121",
          "note": "Places the seafood restaurants on the old street close to Cijin Ferry Station."
        },
        {
          "title": "Kaohsiung City Shipping: Gushan–Cijin",
          "url": "https://kcs.kcg.gov.tw/en/Content_List.aspx?n=832C80D391F0764A",
          "note": "The municipal operator describes the public crossing, terminals and fare conditions."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "kamakura-cross-the-spur-behind-the-great-buddha": [
    {
      "scope": "public_observation",
      "accessUrl": "https://www.trip-kamakura.com/model_course/detail.php?id=45",
      "sources": [
        {
          "title": "Kamakura Tourism Association: Kuzuharaoka and Daibutsu trail",
          "url": "https://www.trip-kamakura.com/model_course/detail.php?id=45",
          "note": "Identifies the public route from Kita-Kamakura beside Jōchiji through Genjiyama towards Hase."
        },
        {
          "title": "Kamakura park administration: Genjiyama map",
          "url": "https://www.kamakura-park.com/tekuteku/pdf/genjiyama2.pdf#page=2",
          "note": "Shows track approaches, trees, roots, steeper ground and the link to Hase."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "gaia-find-the-slope-from-a-cable-car": [
    {
      "scope": "public_admission",
      "accessUrl": "https://gaiacablecar.com/pt/precos-horarios/",
      "sources": [
        {
          "title": "Teleférico de Gaia: fares and hours",
          "url": "https://gaiacablecar.com/pt/precos-horarios/",
          "note": "First-party service hours, fares and conditions."
        },
        {
          "title": "Vila Nova de Gaia: city visitor guide",
          "url": "https://www.cm-gaia.pt/fotos/editor2/turismo/brochuras_2023/conhecer_gaia_23_uk_web.pdf",
          "note": "Municipal context and map for the waterfront, Jardim do Morro and visitor transport."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "johannesburg-hear-a-live-voice-in-newtown": [
    {
      "scope": "public_programme",
      "accessUrl": "https://markettheatre.co.za/",
      "sources": [
        {
          "title": "Market Theatre, current programme",
          "url": "https://markettheatre.co.za/",
          "note": "Public event listings and access to the box office."
        },
        {
          "title": "Market Theatre, visitor directions",
          "url": "https://markettheatre.co.za/contact/",
          "note": "Public address, box-office opening and arrival directions."
        },
        {
          "title": "Market Theatre, December 2026 Majaivan listing",
          "url": "https://markettheatre.co.za/lee-che-janecke-brings-majaivan-to-johannesburg-litchi-wadibusa/",
          "note": "Example of a dated South African public performance and direct booking pathway."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "johannesburg-buy-in-season-at-victoria-yards": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://www.victoriayards.co.za/",
      "sources": [
        {
          "title": "Victoria Yards, public access and urban farming",
          "url": "https://www.victoriayards.co.za/",
          "note": "Garden sale hours, general precinct hours and address."
        },
        {
          "title": "Victoria Yards, history of the site",
          "url": "https://www.victoriayards.co.za/about",
          "note": "Industrial history and current mix of on-site activities."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "jerez-watch-the-city-move-in-a-dark-room": [
    {
      "scope": "public_programme",
      "accessUrl": "https://www.jerez.es/webs-municipales/conjunto-monumental-del-alcazar/camara-oscura",
      "sources": [
        {
          "title": "Ayuntamiento de Jerez: Cámara Oscura",
          "url": "https://www.jerez.es/webs-municipales/conjunto-monumental-del-alcazar/camara-oscura",
          "note": "Explains the optics, capacity, duration and variable session languages."
        },
        {
          "title": "Ayuntamiento de Jerez: hours",
          "url": "https://www.jerez.es/webs-municipales/conjunto-monumental-del-alcazar/informacion/horarios",
          "note": "Current Alcázar schedule and seasonal exceptions."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "jerez-listen-for-the-answer-at-a-tabanco": [
    {
      "scope": "public_programme",
      "accessUrl": "https://tabancoelpasaje.com/en/faq/",
      "sources": [
        {
          "title": "Tabanco El Pasaje: public access",
          "url": "https://tabancoelpasaje.com/en/faq/",
          "note": "Performance times, standing access and arrangements for solo tables."
        },
        {
          "title": "Tabanco El Pasaje: calendar",
          "url": "https://tabancoelpasaje.com/espectaculos/navidad-flamenca/",
          "note": "Shows how special occasions may change the regular offering."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "jeju-taste-abalone-porridge-in-aewol": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://www.visitjeju.net/en/detail/view?contentsid=CNTS_200000000012632",
      "sources": [
        {
          "title": "VisitJeju: Aewol Eunhye Jeonbok",
          "url": "https://www.visitjeju.net/en/detail/view?contentsid=CNTS_200000000012632",
          "note": "Lists the abalone preparations, location and visitor information."
        },
        {
          "title": "Korea Tourism Organization: Aewol food and coast",
          "url": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=182523",
          "note": "Independently names the branch, abalone porridge and the nearby trail entrance."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "jeju-follow-the-black-shore-at-handam": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.visitjeju.net/en/detail/view?contentsid=CNTS_000000000020159&menuId=DOM_000001817000000005",
      "sources": [
        {
          "title": "VisitJeju: Handam Coastal Trail",
          "url": "https://www.visitjeju.net/en/detail/view?contentsid=CNTS_000000000020159&menuId=DOM_000001817000000005",
          "note": "The island’s official description, endpoints and length."
        },
        {
          "title": "Korea Tourism Organization: Handam Coastal Trail",
          "url": "https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=113111",
          "note": "Public access context and route from Aewol to Gwakji."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "jeju-arte-immersive-nature": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://artemuseum.com/JEJU",
      "sources": [
        {
          "title": "Primary exact branch and access",
          "url": "https://artemuseum.com/JEJU",
          "note": "Primary exact branch and access."
        },
        {
          "title": "National tourism context and documentary photographs",
          "url": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=113116",
          "note": "National tourism context and documentary photographs."
        }
      ]
    },
  ],
  "jaipur-break-open-a-pyaaz-kachori": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://rawatmisthanbhandar.in/contact.html",
      "sources": [
        {
          "title": "Rawat Misthan Bhandar shop information",
          "url": "https://rawatmisthanbhandar.in/contact.html",
          "note": "Official address and contact information for the exact Sindhi Camp branch."
        },
        {
          "title": "Rawat Mishthan Bhandar Sindhi Camp listing",
          "url": "https://magicpin.in/Jaipur/Sindhi-Camp/Restaurant/Rawat-Mishthan-Bhandar/store/1c284",
          "note": "Current menu listing names the pyaaz kachori and identifies the branch."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "istria-read-a-letter-between-roc-and-hum": [
    {
      "scope": "public_observation",
      "accessUrl": "https://tz-buzet.hr/en/culture/glagolitic-script/glagolitic-lane",
      "sources": [
        {
          "title": "Buzet Tourist Board, Glagolitic Lane",
          "url": "https://tz-buzet.hr/en/culture/glagolitic-script/glagolitic-lane",
          "note": "The monuments, individual stops and historical context."
        },
        {
          "title": "City of Buzet, heritage of Buzet and its surroundings",
          "url": "https://www.buzet.hr/buzet/buzet-i-buzestina",
          "note": "Public route between Roč and Hum, designers and origin of the monument project."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "istria-follow-a-herbal-brandy-through-buzet": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://aura.hr/en/distillery",
      "sources": [
        {
          "title": "Aura Distillery, public tours and tastings",
          "url": "https://aura.hr/en/distillery",
          "note": "Primary booking inquiry, tasting scope and production context."
        },
        {
          "title": "Istria Tourism, gourmet addresses",
          "url": "https://www.istra.hr/en/gourmet/gourmet-spots",
          "note": "Independent location and regional food and drink context for Aura."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "hoi-an-taste-cao-lau-for-the-noodles-first": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://hoianheritage.net/uploads/download/phieu_kiem_ke_nghe_cao_lau.pdf#page=8",
      "sources": [
        {
          "title": "Hội An municipal heritage inventory: cao lầu",
          "url": "https://hoianheritage.net/uploads/download/phieu_kiem_ke_nghe_cao_lau.pdf#page=8",
          "note": "Records central market counter Bà Bé and other named places serving cao lầu."
        },
        {
          "title": "Hội An Heritage: cao lầu phố Hội",
          "url": "https://hoianheritage.danang.gov.vn/index.php/vi/trao-doi-chuyen-nganh/chuyen-de-nghien-cuu-trao-doi/cao-lau-pho-hoi-1137.html",
          "note": "Municipal account of the dish’s history and role in local eating."
        },
        {
          "title": "National Digital Culture Database: cao lầu",
          "url": "https://dt.gov.vn/data/cao-lau",
          "note": "Documents the noodle preparation and the dish’s characteristic components."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "hoi-an-follow-the-light-through-tan-ky": [
    {
      "scope": "public_admission",
      "accessUrl": "https://danangfantasticity.com/en/kien-truc/nha-co-tan-ky",
      "sources": [
        {
          "title": "Đà Nẵng Tourism: Tấn Ký Old House",
          "url": "https://danangfantasticity.com/en/kien-truc/nha-co-tan-ky",
          "note": "Identifies the address, historical use and public visiting conditions."
        },
        {
          "title": "Hội An Heritage: current Old Town ticket information",
          "url": "https://hoianworldheritage.org.vn/vi/news/Du-lich-Hoi-An/cap-nhat-ve-tham-quan-khu-pho-co-hoi-an-hanh-trinh-cham-ve-nguyen-ban-giua-long-di-san-3033.hwh",
          "note": "Explains the admission system and the managed pedestrian area."
        },
        {
          "title": "UNESCO World Heritage Centre: Hội An Ancient Town",
          "url": "https://whc.unesco.org/en/list/948/",
          "note": "Places the preserved buildings and urban pattern in the history of the port."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "healesville-four-pillars-distillery-tour": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://fourpillarsgin.com/pages/distillery-events",
      "sources": [
        {
          "title": "Four Pillars Distillery visitor information",
          "url": "https://fourpillarsgin.com/pages/distillery-events",
          "note": "Published access and activity information for this visitor experience."
        },
        {
          "title": "Four Pillars distillery",
          "url": "https://fourpillarsgin.com/pages/distillery",
          "note": "Distillery and visitor context."
        }
      ]
    },
  ],
  "grasse-read-a-provence-table-through-ceramics": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.ville-grasse.fr/contacts/musee-dart-et-dhistoire-de-provence/",
      "sources": [
        {
          "title": "City of Grasse museum visitor information",
          "url": "https://www.ville-grasse.fr/contacts/musee-dart-et-dhistoire-de-provence/",
          "note": "Museum hours and published seasonal closures."
        },
        {
          "title": "Musées de Grasse, practical information",
          "url": "https://musees.paysdegrasse.fr/infos-pratiques",
          "note": "Current museum visits and exhibition information in Grasse."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "grasse-look-for-fragonard-in-the-cathedral": [
    {
      "scope": "public_observation",
      "accessUrl": "https://paroissegrasse.fr/wa_res/files/Horaires_eglises_Grasse_06-2026.pdf?t=b9d168be_0a1f_4017_9ca9_06efa4ea8855#page=1",
      "sources": [
        {
          "title": "Parish of Grasse, church hours",
          "url": "https://paroissegrasse.fr/wa_res/files/Horaires_eglises_Grasse_06-2026.pdf?t=b9d168be_0a1f_4017_9ca9_06efa4ea8855#page=1",
          "note": "Parish schedule for ordinary cathedral access and worship."
        },
        {
          "title": "Regional visitor authority, Notre-Dame-du-Puy",
          "url": "https://provence-alpes-cotedazur.com/que-faire/culture-et-patrimoine/lieux/cathedrale-notre-dame-du-puy-de-grasse-grasse-fr-2856142/",
          "note": "Inventory and local context for Fragonard’s painting in the cathedral."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "girona-follow-water-through-the-hortes": [
    {
      "scope": "public_admission",
      "accessUrl": "https://web.girona.cat/sostur/hortes/itinerari",
      "sources": [
        {
          "title": "Girona city: Hortes de Santa Eugènia and Deveses de Salt",
          "url": "https://web.girona.cat/sostur/hortes/itinerari",
          "note": "Municipal route descriptions and maps for the gardens and the River Ter."
        },
        {
          "title": "Girona city: map of the Hortes loop",
          "url": "https://web.girona.cat/documents/d/guest/cat_ruta-les-hortesweb#page=1",
          "note": "Names both irrigation channels, the washhouse, the Carrilet and wetland sections."
        },
        {
          "title": "Girona: public paths around the gardens",
          "url": "https://web.girona.cat/animals/gossos/itineraris",
          "note": "Shows signed public tracks bordering the protected area."
        },
        {
          "title": "Girona city: improvements to the greenway",
          "url": "https://web.girona.cat/sostur/noticies/-/asset_publisher/4LWmN1UNNpBZ/content/l-ajuntament-finalitza-les-obres-de-millora-dels-trams-de-la-via-verda-situats-a-les-hortes-de-santa-eug%C3%A8nia-i-al-barri-de-sant-pon%C3%A7",
          "note": "Documents completed improvements at the hortes and in the neighbouring Sant Ponç section."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "girona-follow-light-into-a-moving-picture": [
    {
      "scope": "public_admission",
      "accessUrl": "https://museudelcinema.girona.cat/cat/museu_info.php",
      "sources": [
        {
          "title": "Museu del Cinema: visiting hours and tickets",
          "url": "https://museudelcinema.girona.cat/cat/museu_info.php",
          "note": "Seasonal hours, admission, exceptions and last entry."
        },
        {
          "title": "Museu del Cinema: permanent exhibition",
          "url": "https://museudelcinema.girona.cat/cat/museu_exposicio.php?codi=1",
          "note": "Names the shadow theatre, lanterns and moving-image sections."
        },
        {
          "title": "Generalitat de Catalunya: Museu del Cinema collection",
          "url": "https://patrimoni.gencat.cat/es/coleccion/museo-del-cine",
          "note": "Identifies Tomàs Mallol’s collection and the museum’s public role."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "george-town-find-materials-at-hin-bus-depot": [
    {
      "scope": "public_programme",
      "accessUrl": "https://hinbusdepot.com/visitor-guide",
      "sources": [
        {
          "title": "Hin Bus Depot visitor guide",
          "url": "https://hinbusdepot.com/visitor-guide",
          "note": "Current public hours, market windows and separate outlet schedules."
        },
        {
          "title": "Tourism Malaysia, George Town",
          "url": "https://www.malaysia.travel/explore/unravelling-the-rich-history-and-modern-charms-of-georgetown",
          "note": "Historic depot reuse and the active arts and maker community."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "garden-route-follow-the-wheels-under-a-steam-engine": [
    {
      "scope": "public_admission",
      "accessUrl": "https://visitgeorge.co.za/directory/transnet-transport-museum/",
      "sources": [
        {
          "title": "Visit George: Transnet Transport Museum",
          "url": "https://visitgeorge.co.za/directory/transnet-transport-museum/",
          "note": "Address, museum displays and access to selected vehicles."
        },
        {
          "title": "Visit George activity guide: Museums",
          "url": "https://visitgeorge.co.za/wp-content/uploads/2026/10/GT-Guide-George-Activities.pdf#page=4",
          "note": "Current printed hours and facilities for the museum."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "garden-route-find-a-flower-built-for-visitors": [
    {
      "scope": "public_admission",
      "accessUrl": "https://botanicalgarden.org.za/",
      "sources": [
        {
          "title": "Garden Route Botanical Garden",
          "url": "https://botanicalgarden.org.za/",
          "note": "The trust describes habitats, address, gate times and its nursery."
        },
        {
          "title": "George Municipality: public gardens",
          "url": "https://www.george.gov.za/community-services-2/parks-recreation/#botanical-gardens",
          "note": "Confirms the garden location on municipal land and links to the operator."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "gaia-start-with-the-fishing-gear-in-afurada": [
    {
      "scope": "public_admission",
      "accessUrl": "https://parquebiologico.pt/centro-interpretativo-do-patrimonio-da-afurada/",
      "sources": [
        {
          "title": "Parque Biológico de Gaia: Afurada centre",
          "url": "https://parquebiologico.pt/centro-interpretativo-do-patrimonio-da-afurada/",
          "note": "Municipal operating information and details on the centre."
        },
        {
          "title": "iPorto: Afurada heritage centre",
          "url": "https://iporto.amp.pt/en/equipamentos/afuradas-heritage-interpretation-centre/",
          "note": "Metropolitan listing, address and local heritage context."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "follow-a-record-from-room-to-groove-in-kingston": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.bobmarleymuseum.com/tuff-gong-studio-tour/",
      "sources": [
        {
          "title": "Bob Marley Museum: Tuff Gong tour",
          "url": "https://www.bobmarleymuseum.com/tuff-gong-studio-tour/",
          "note": "Public tour, booking, itinerary and conflicting duration statements."
        },
        {
          "title": "Tuff Gong: history and location",
          "url": "https://tuffgong.com/",
          "note": "Current Marcus Garvey Drive facility and distinction from the museum."
        }
      ]
    },
  ],
  "fez-follow-the-water-into-jnan-sbil": [
    {
      "scope": "public_observation",
      "accessUrl": "https://fm6e.org/en/programme/jnane-sbil/",
      "sources": [
        {
          "title": "Mohammed VI Foundation, Jnan Sbil restoration",
          "url": "https://fm6e.org/en/programme/jnane-sbil/",
          "note": "Restored fountains, canals, water distributors and noria."
        },
        {
          "title": "Morocco Museum, Jnan Sbil visitor listing",
          "url": "https://www.moroccomuseum.com/en/sites/jardin-jnan-sbil-fes",
          "note": "Public access and advice to confirm opening locally."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "dunedin-find-a-train-on-the-station-floor": [
    {
      "scope": "public_observation",
      "accessUrl": "https://dunedinrailwaystation.co.nz/about/contact-us",
      "sources": [
        {
          "title": "Dunedin Railway Station visitor information",
          "url": "https://dunedinrailwaystation.co.nz/about/contact-us",
          "note": "Station location and current visitor information routes."
        },
        {
          "title": "Dunedin Railway Station description",
          "url": "https://exploredunedin.nz/dunedin-railway-station/",
          "note": "Identifies the decorated booking hall and tilework."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "dundee-look-for-the-ice-in-discoverys-timbers": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.dundeeheritagetrust.co.uk/attraction/discovery-point/",
      "sources": [
        {
          "title": "Dundee Heritage Trust: Discovery Point",
          "url": "https://www.dundeeheritagetrust.co.uk/attraction/discovery-point/",
          "note": "Current access, ticket route and detail on the ship and exhibits."
        },
        {
          "title": "Dundee Heritage Trust: Discovery repairs",
          "url": "https://www.dundeeheritagetrust.co.uk/rrs-discovery-conservation/",
          "note": "Evidence that access can change during active maintenance."
        },
        {
          "title": "VisitDundee: RRS Discovery",
          "url": "https://visitdundee.com/things-to-do/rrs-discovery",
          "note": "Local visitor information for Discovery Point."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "dundee-find-the-waterline-in-a-design-museum": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.vam.ac.uk/dundee/visit",
      "sources": [
        {
          "title": "V&A Dundee: Plan a visit",
          "url": "https://www.vam.ac.uk/dundee/visit",
          "note": "Operating days, public admission, exhibitions and visitor information."
        },
        {
          "title": "V&A Dundee: Architecture Tour",
          "url": "https://www.vam.ac.uk/dundee/whatson/events/v-a-dundee-architecture-tour",
          "note": "First-party interpretation of the approach and building by Kengo Kuma."
        },
        {
          "title": "V&A Dundee: Scottish Design Galleries",
          "url": "https://www.vam.ac.uk/dundee/whatson/exhibitions/scottish-design-galleries",
          "note": "Current standing collection and gallery context."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "dubrovnik-find-the-grain-holes-at-rupe": [
    {
      "scope": "public_admission",
      "accessUrl": "https://dumus.hr/en/ethnographic-museum/about-museum",
      "sources": [
        {
          "title": "Dubrovnik Museums, Ethnographic Museum",
          "url": "https://dumus.hr/en/ethnographic-museum/about-museum",
          "note": "Grain pits, building history and permanent upstairs displays."
        },
        {
          "title": "Dubrovnik Museums, opening hours",
          "url": "https://www.dumus.hr/en/opening-hours",
          "note": "Current seasonal and holiday public access."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "dubrovnik-compare-a-ships-tools-at-st-john": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.dumus.hr/en/maritime-museum/",
      "sources": [
        {
          "title": "Dubrovnik Museums, Maritime Museum",
          "url": "https://www.dumus.hr/en/maritime-museum/",
          "note": "Official institution and the permanent maritime collection."
        },
        {
          "title": "Dubrovnik Museums, Maritime Museum collections",
          "url": "https://www.dumus.hr/en/maritime-museum/collections/",
          "note": "Related collections of models, ship equipment and instruments."
        },
        {
          "title": "Dubrovnik Museums, opening hours",
          "url": "https://www.dumus.hr/en/opening-hours",
          "note": "Public hours for the Fort St John museum."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "des-moines-follow-food-science-into-an-old-library": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.halloflaureates.org/en/tour/public_tours/",
      "sources": [
        {
          "title": "World Food Prize Hall of Laureates: public visits",
          "url": "https://www.halloflaureates.org/en/tour/public_tours/",
          "note": "Current opening pattern and public-tour arrangements."
        },
        {
          "title": "Hall of Laureates: the building and public programme",
          "url": "https://www.halloflaureates.org/",
          "note": "Documents the former library, the restoration and public information."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "des-moines-decide-where-the-capitol-dome-begins": [
    {
      "scope": "public_programme",
      "accessUrl": "https://www.legis.iowa.gov/resources/tourCapitol",
      "sources": [
        {
          "title": "Iowa Legislature: Capitol tours and resources",
          "url": "https://www.legis.iowa.gov/resources/tourCapitol",
          "note": "First-party public tour process and security guidance."
        },
        {
          "title": "Iowa Legislature: preserving Iowa’s Capitol",
          "url": "https://www.legis.iowa.gov/docs/publications/SD/1521956.pdf",
          "note": "Legislative publication on the building and its preservation."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "delft-follow-the-light-in-vermeers-rooms": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.vermeerdelft.nl/en/opening-hours",
      "sources": [
        {
          "title": "Vermeer Centrum, plan your visit",
          "url": "https://www.vermeerdelft.nl/en/opening-hours",
          "note": "Current hours, admissions, audio tour languages and accessibility."
        },
        {
          "title": "Vermeer Centrum, permanent exhibition",
          "url": "https://www.vermeerdelft.nl/en/permanent-exhibition",
          "note": "Exhibition layout and the focus on Vermeer’s studio and paintings."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "delft-find-the-lean-in-the-oude-kerk": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.oudeennieuwekerkdelft.nl/en",
      "sources": [
        {
          "title": "Oude and Nieuwe Kerk Delft",
          "url": "https://www.oudeennieuwekerkdelft.nl/en",
          "note": "Church operator and ticket information."
        },
        {
          "title": "Delft visitor office, Oude Kerk",
          "url": "https://www.indelft.nl/en/locations/4194326291/old-church",
          "note": "Tower, Vermeer’s burial, public entrance and winter schedule."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "colome-james-turrell-light": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://bodegacolome.com/en/homepage/",
      "sources": [
        {
          "title": "Current primary day-visitor and museum invitation",
          "url": "https://bodegacolome.com/en/homepage/",
          "note": "Current primary day-visitor and museum invitation."
        },
        {
          "title": "Primary museum and reservation contact",
          "url": "https://bodegacolome.com/en/hospitality/",
          "note": "Primary museum and reservation contact."
        },
        {
          "title": "National tourism corroboration of reservation-only museum access",
          "url": "https://www.argentina.travel/enoturismo/bodega-colome",
          "note": "National tourism corroboration of reservation-only museum access."
        }
      ]
    },
  ],
  "clare-read-the-burren-between-the-cracks": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.nationalparks.ie/burren/things-to-do/",
      "sources": [
        {
          "title": "Burren National Park: waymarked trails",
          "url": "https://www.nationalparks.ie/burren/things-to-do/",
          "note": "Official White Route, length, terrain and trailhead."
        },
        {
          "title": "The Burren Centre: national park trails",
          "url": "https://burren.ie/places/burren-national-park-trails/",
          "note": "Local visitor information for the P1 starting area and White Route."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "clare-compare-the-hearths-at-bunratty": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.bunrattycastle.ie/plan-your-visit/",
      "sources": [
        {
          "title": "Bunratty Castle and Folk Park: plan your visit",
          "url": "https://www.bunrattycastle.ie/plan-your-visit/",
          "note": "Public admission, season and daily opening hours."
        },
        {
          "title": "Bunratty Castle and Folk Park: the rural and village environments",
          "url": "https://www.bunrattycastle.ie/folk-park/",
          "note": "Describes the collection of rural buildings and trades on the village street."
        },
        {
          "title": "Wexford County Council: A Living Tradition",
          "url": "https://www.wexfordcoco.ie/sites/default/files/content/Planning/A-Living-Tradition.pdf#page=82",
          "note": "Uses the actual Bunratty forge as a documented building example."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "cambridge-see-the-backs-from-river-height": [
    {
      "scope": "public_programme",
      "accessUrl": "https://www.scudamores.com/chauffeured-punt-tours",
      "sources": [
        {
          "title": "Scudamore’s punt tours",
          "url": "https://www.scudamores.com/chauffeured-punt-tours",
          "note": "Ordinary shared and private College Backs booking options."
        },
        {
          "title": "Visit Cambridge, Scudamore’s",
          "url": "https://www.visitcambridge.org/place/scudamores-punting-company-2/",
          "note": "Local context, departure locations and what the river route passes."
        },
        {
          "title": "Scudamore’s winter service",
          "url": "https://www.scudamores.com/winter-punting",
          "note": "Weather and river-related suspension and same-day checks."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "cambridge-move-the-cursor-on-an-old-screen": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.computinghistory.org.uk/pages/28568/Visit/",
      "sources": [
        {
          "title": "Centre for Computing History, visitor information",
          "url": "https://www.computinghistory.org.uk/pages/28568/Visit/",
          "note": "Public hands-on areas, current opening hours, admissions and venue access."
        },
        {
          "title": "University of Cambridge Museums, computing centre",
          "url": "https://www.museums.cam.ac.uk/museums/centre-computing-history",
          "note": "Local institutional context and visitor collection."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "busan-read-the-wire-factory-at-f1963": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.visitbusan.net/index.do?lang_cd=en&menuCd=DOM_000000301001001000&uc_seq=372",
      "sources": [
        {
          "title": "Visit Busan, F1963",
          "url": "https://www.visitbusan.net/index.do?lang_cd=en&menuCd=DOM_000000301001001000&uc_seq=372",
          "note": "Public site and visitor access in Suyeong-gu."
        },
        {
          "title": "Busan municipal account of F1963",
          "url": "https://www.busan.go.kr/news/storyreport/view?dataNo=59763",
          "note": "History of wire production, Sori Trail and public reuse."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "buenos-aires-malba-art": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://malba.org.ar/visitar/",
      "sources": [
        {
          "title": "MALBA visitor information",
          "url": "https://malba.org.ar/visitar/",
          "note": "Published access and activity information for this visitor experience."
        },
        {
          "title": "Malba collection",
          "url": "https://malba.org.ar/coleccion/",
          "note": "Collection context, separate from the current display."
        }
      ]
    },
  ],
  "bucharest-therme-palm": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.therme.ro/intrebari-frecvente",
      "sources": [
        {
          "title": "Primary rules and zone boundaries",
          "url": "https://www.therme.ro/intrebari-frecvente",
          "note": "Primary rules and zone boundaries."
        },
        {
          "title": "Primary tickets, current operations and photographs",
          "url": "https://www.therme.ro/",
          "note": "Primary tickets, current operations and photographs."
        }
      ]
    },
  ],
  "bucharest-read-the-house-inside-the-museum": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.mntr.ro/viziteaz%C4%83",
      "sources": [
        {
          "title": "Muzeul Național al Țăranului Român: visit",
          "url": "https://www.mntr.ro/viziteaz%C4%83",
          "note": "Timed admission, two addresses and current visitor conditions."
        },
        {
          "title": "Museum reopening notice",
          "url": "https://www.mntr.ro/w/redeschidem-etajul-expozi%C8%9Biei-permanente",
          "note": "Names the renewed permanent upstairs rooms and explains the exhibition’s approach."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "bucharest-hear-the-hall-after-the-first-note": [
    {
      "scope": "public_programme",
      "accessUrl": "https://filarmonicaenescu.ro/ro/eveniment/muzica",
      "sources": [
        {
          "title": "George Enescu Philharmonic: music calendar",
          "url": "https://filarmonicaenescu.ro/ro/eveniment/muzica",
          "note": "Current performances, times, hall and links to tickets."
        },
        {
          "title": "Philharmonic: history of the Athenaeum",
          "url": "https://filarmonicaenescu.ro/ro/istoric-ateneul-roman",
          "note": "Describes the hall, its construction and the organ."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "brno-read-the-arches-in-the-water-tanks": [
    {
      "scope": "public_admission",
      "accessUrl": "https://vodojemybrno.cz/en/tickets/",
      "sources": [
        {
          "title": "Yellow Hill ticket and entry information",
          "url": "https://vodojemybrno.cz/en/tickets/",
          "note": "Walk-up and guided access, last entry and temporary changes."
        },
        {
          "title": "Brno’s Yellow Hill Water Tanks",
          "url": "https://vodojemybrno.cz/en/",
          "note": "Description and dates of the three reservoirs."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "brno-find-the-sky-inside-kravi-hora": [
    {
      "scope": "public_programme",
      "accessUrl": "https://www.hvezdarna.cz/en/",
      "sources": [
        {
          "title": "Brno Observatory and Planetarium",
          "url": "https://www.hvezdarna.cz/en/",
          "note": "Public event programme and ticket links."
        },
        {
          "title": "Brno Observatory programme",
          "url": "https://www.hvezdarna.cz/?type=program",
          "note": "Event details and opening times available by date."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "brasilia-follow-the-cerrado-out-of-the-open": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.jardimbotanico.df.gov.br/espacos-jbb/trilhas",
      "sources": [
        {
          "title": "Jardim Botânico de Brasília, public trails",
          "url": "https://www.jardimbotanico.df.gov.br/espacos-jbb/trilhas",
          "note": "Route length, habitats and walking-only access."
        },
        {
          "title": "Jardim Botânico de Brasília, hours and tickets",
          "url": "https://www.jardimbotanico.df.gov.br/visitacao/horarios-e-ingressos",
          "note": "Current admission times and rules."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "brasilia-compare-the-two-houses-under-the-domes": [
    {
      "scope": "public_programme",
      "accessUrl": "https://www2.congressonacional.leg.br/visite",
      "sources": [
        {
          "title": "Visit the National Congress, public booking",
          "url": "https://www2.congressonacional.leg.br/visite",
          "note": "Current schedule, route, public booking and notices."
        },
        {
          "title": "Chamber of Deputies, current visit policy",
          "url": "https://www2.camara.leg.br/a-camara/conheca/visiteacamara",
          "note": "Advance reservation and visitor access."
        },
        {
          "title": "Chamber of Deputies, English visitor information",
          "url": "https://www2.camara.leg.br/english/visiting-the-chamber",
          "note": "English-language visitor pathway and building context."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "bordeaux-taste-the-basin-at-the-capucins": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://marchedescapucins.com/commercants/chez-jean-mi-huitres-fruits-de-mer-copie/",
      "sources": [
        {
          "title": "Marché des Capucins, Chez Jean-Mi",
          "url": "https://marchedescapucins.com/commercants/chez-jean-mi-huitres-fruits-de-mer-copie/",
          "note": "Names the counter, its location and the Arcachon oysters."
        },
        {
          "title": "Bordeaux Tourism, where to taste oysters",
          "url": "https://www.bordeaux-tourisme.com/deguster-huitres",
          "note": "City visitor guidance on oyster service in the market and the local food context."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "bordeaux-read-the-concrete-behind-the-projection": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.bassins-lumieres.com/fr/visiter/informations-pratiques/horaires",
      "sources": [
        {
          "title": "Bassins des Lumières hours",
          "url": "https://www.bassins-lumieres.com/fr/visiter/informations-pratiques/horaires",
          "note": "Current public admission and programme schedules."
        },
        {
          "title": "Bordeaux Tourism, Bassins des Lumières",
          "url": "https://www.bordeaux-tourisme.com/offre/les-bassins-des-lumieres",
          "note": "Describes the converted base and immersive public format."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "bordeaux-cite-du-vin-tasting": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.laciteduvin.com/en/workshops",
      "sources": [
        {
          "title": "Cité du Vin tasting workshops",
          "url": "https://www.laciteduvin.com/en/workshops",
          "note": "Public workshop formats and practical booking information."
        },
        {
          "title": "Cité du Vin tasting programme",
          "url": "https://www.laciteduvin.com/fr/ateliers-degustation",
          "note": "Distinguishes introductory tasting from immersive formats."
        }
      ]
    },
  ],
  "bizerte-read-the-vieux-port-from-the-bridge": [
    {
      "scope": "public_admission",
      "accessUrl": "https://discovertunisia.com/decouvrir/de-bizerte-a-dougga",
      "sources": [
        {
          "title": "Discover Tunisia: from Bizerte to Dougga",
          "url": "https://discovertunisia.com/decouvrir/de-bizerte-a-dougga",
          "note": "National tourism context for the old port’s shape and role."
        },
        {
          "title": "Discover Tunisia visitor brochure: Bizerte and the north",
          "url": "https://brochures.discovertunisia.com/Catalogue_ontt_brochure_generale/img/catalogue-brochure_generale.pdf#page=21",
          "note": "Connects the old harbour with the region covered by the route."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "biarritz-watch-the-coast-change-from-the-light": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.destination-biarritz.fr/en/patrimoine-culturel/phare-de-biarritz/",
      "sources": [
        {
          "title": "Destination Biarritz: lighthouse admission",
          "url": "https://www.destination-biarritz.fr/en/patrimoine-culturel/phare-de-biarritz/",
          "note": "Published seasons, ticket route and weather closures."
        },
        {
          "title": "City of Biarritz: wave and submersion alerts",
          "url": "https://www.biarritz.fr/cadre-de-vie-bizi-ingurunea/environnement/vagues-submersion",
          "note": "Explains closure rules for exposed coastal locations."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "biarritz-taste-what-the-fish-hall-has-today": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://www.biarritz.fr/l-agenda/evenement/marches-a-biarritz",
      "sources": [
        {
          "title": "City of Biarritz: markets",
          "url": "https://www.biarritz.fr/l-agenda/evenement/marches-a-biarritz",
          "note": "Current municipal listings for the covered and weekly markets."
        },
        {
          "title": "Destination Biarritz: 2026 visitor guide",
          "url": "https://www.destination-biarritz.fr/app/uploads/2026/06/guide-en-poche-fr-en.pdf#page=20",
          "note": "Confirms the upstairs tasting area and the market schedule."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "bettys-bay-watch-the-penguins-own-the-shore": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.capenature.co.za/reserves/stony-point-nature-reserve",
      "sources": [
        {
          "title": "CapeNature: Stony Point Nature Reserve",
          "url": "https://www.capenature.co.za/reserves/stony-point-nature-reserve",
          "note": "Current public access, penguin colony and visitor infrastructure."
        },
        {
          "title": "CapeNature: 2026 Stony Point day visitor sheet",
          "url": "https://www.capenature.co.za/uploads/files/Info-Sheet-Day-Visitors-Stony-Point-2026.pdf#page=1",
          "note": "Detailed access, directions and visitor information."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "beppu-tuck-the-last-strip-into-a-flower-basket": [
    {
      "scope": "public_programme",
      "accessUrl": "https://takezaikudensankaikan.jp/pages/1?b_id=1&detail=1&r_id=621",
      "sources": [
        {
          "title": "Beppu Bamboo Crafts Center, current class notice",
          "url": "https://takezaikudensankaikan.jp/pages/1?b_id=1&detail=1&r_id=621",
          "note": "Updated direct conditions for walk-ins, reservations and groups."
        },
        {
          "title": "Beppu Bamboo Crafts Center, public class formats",
          "url": "https://takezaikudensankaikan.jp/pages/49/",
          "note": "Flower basket and bamboo bell formats."
        },
        {
          "title": "Kyushu Tourism Organization, crafts centre",
          "url": "https://www.visit-kyushu.com/en/see-and-do/spots/beppu-city-traditional-bamboo-crafts-center/",
          "note": "Materials, location and age guidance for the introductory basket."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "beppu-cook-lunch-over-kannawas-steam": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://beppu-tourism.com/gourmet/jigokumushikouboukannawa/",
      "sources": [
        {
          "title": "Beppu Tabi: Jigokumushi Kobo Kannawa",
          "url": "https://beppu-tourism.com/gourmet/jigokumushikouboukannawa/",
          "note": "Municipal operator, current access, steam chamber details and buses."
        },
        {
          "title": "Beppu Tourism, Jigokumushi Kobo",
          "url": "https://beppu-tourism.com/experience/jigokumushikouboukannawa/",
          "note": "The public cooking experience, address and local context."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "barbados-read-a-prison-yard-at-the-garrison": [
    {
      "scope": "public_admission",
      "accessUrl": "https://barbmuse.org.bb/Visit",
      "sources": [
        {
          "title": "Barbados Museum & Historical Society: visit",
          "url": "https://barbmuse.org.bb/Visit",
          "note": "Current visitor information, galleries and opening arrangements."
        },
        {
          "title": "UNESCO: Historic Bridgetown and its Garrison",
          "url": "https://whc.unesco.org/en/list/1376/",
          "note": "World Heritage context for Bridgetown and the Garrison."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "barbados-follow-the-south-coast-at-hastings": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.visitbarbados.org/richard-haynes-boardwalk",
      "sources": [
        {
          "title": "Visit Barbados: Richard Haynes Boardwalk",
          "url": "https://www.visitbarbados.org/richard-haynes-boardwalk",
          "note": "Official destination page and documentation of the coastal route."
        },
        {
          "title": "Barbados Coastal Zone Management Unit",
          "url": "https://coastal.gov.bb/",
          "note": "Public agency guidance and coastal management context."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "barbados-ask-what-is-on-the-grill-at-oistins": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://www.visitbarbados.org/pats-place",
      "sources": [
        {
          "title": "Visit Barbados: Pat’s Place",
          "url": "https://www.visitbarbados.org/pats-place",
          "note": "Tourism information listing the stall, food and usual service."
        },
        {
          "title": "Visit Barbados: Oistins",
          "url": "https://www.visitbarbados.org/whats-in-a-town-oistins",
          "note": "Local geography and visitor context."
        },
        {
          "title": "Caribbean Regional Fisheries Mechanism: tourism and fisheries case studies",
          "url": "https://www.crfm.int/~uwohxjxf/images/CRFM_Tech__Adv_Doc_No_2016-3_Caribbean_Case_Studies_on_Tourism__Fisheries_18_April_2016.pdf#page=38",
          "note": "Fish-fry context. This older study does not identify the origin of any current catch."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "bandung-try-batagor-with-the-sauce-on-the-side": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://www.indonesia.travel/gb/en/travel-ideas/culture/oleh-oleh-khas-bandung-yang-tetap-eksis-di-masa-pandemi",
      "sources": [
        {
          "title": "Indonesia Travel: Bandung’s food specialties",
          "url": "https://www.indonesia.travel/gb/en/travel-ideas/culture/oleh-oleh-khas-bandung-yang-tetap-eksis-di-masa-pandemi",
          "note": "National tourism context for the local snack and ingredients."
        },
        {
          "title": "Indonesia Travel: Bandung’s named food counters",
          "url": "https://www.indonesia.travel/uae/ar/travel-ideas/culture/oleh-oleh-khas-bandung-yang-tetap-eksis-di-masa-pandemi",
          "note": "City visitor context for Sundanese food and named venues."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "bandung-read-gedung-sate-through-its-model": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.indonesia.travel/gb/en/travel-ideas/heritage/gedung-sate",
      "sources": [
        {
          "title": "Indonesia Travel: visiting Museum Gedung Sate",
          "url": "https://www.indonesia.travel/gb/en/travel-ideas/heritage/gedung-sate",
          "note": "Visitor entrance, usual opening hours and museum admission."
        },
        {
          "title": "Jabarprov: Gedung Sate visitor service",
          "url": "https://www.indonesia.travel/id/id/travel-ideas/heritage/gedung-sate",
          "note": "Provincial visitor listing and location."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "baku-follow-a-carpet-to-its-edges": [
    {
      "scope": "public_admission",
      "accessUrl": "https://azcarpetmuseum.az/plan-your-visit",
      "sources": [
        {
          "title": "Azerbaijan National Carpet Museum: plan your visit",
          "url": "https://azcarpetmuseum.az/plan-your-visit",
          "note": "First-party details for visiting the public museum."
        },
        {
          "title": "Google Arts & Culture: Azerbaijan National Carpet Museum",
          "url": "https://artsandculture.google.com/partner/azerbaijan-carpet-museum",
          "note": "Collection context supplied by the museum."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "aswan-look-for-the-cut-that-stopped-an-obelisk": [
    {
      "scope": "public_admission",
      "accessUrl": "https://egymonuments.gov.eg/en/monuments/the-unfinished-obelisk/",
      "sources": [
        {
          "title": "Egypt Ministry of Tourism and Antiquities, Unfinished Obelisk",
          "url": "https://egymonuments.gov.eg/en/monuments/the-unfinished-obelisk/",
          "note": "Specifies the location, fissures in the rock and current public visitor hours."
        },
        {
          "title": "Ministry of Tourism and Antiquities, Aswan visitor guide",
          "url": "https://egymonuments.gov.eg/media/8341/%D9%85%D8%B4%D8%B1%D9%88%D8%B9-%D8%AF%D9%84%D9%8A%D9%84-%D8%A3%D8%B3%D9%88%D8%A7%D9%86-%D8%A5%D9%86%D8%AC%D9%84%D9%8A%D8%B2%D9%8A.pdf#page=12",
          "note": "Government guide putting the northern quarry in Aswan’s archaeological landscape."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "aswan-follow-the-shade-across-botanical-island": [
    {
      "scope": "public_admission",
      "accessUrl": "https://sonosoul.gov.eg/single-place.aspx?id=10",
      "sources": [
        {
          "title": "Aswan government visitor portal, Botanical Island",
          "url": "https://sonosoul.gov.eg/single-place.aspx?id=10",
          "note": "Identifies public boat access and the kinds of planting in the island garden."
        },
        {
          "title": "Masrawy interview with Botanical Island’s director",
          "url": "https://www.masrawy.com/news/news_regions/details/2026/11/2/3072681",
          "note": "Recent local corroboration of public visits, planted areas and the garden’s research role."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "ashanti-stamp-an-adinkra-print-at-ntonso": [
    {
      "scope": "public_programme",
      "accessUrl": "https://visitghana.com/ntonso-adinkra-cloth-village/",
      "sources": [
        {
          "title": "Ghana Tourism Authority: Ntonso Adinkra Cloth Village",
          "url": "https://visitghana.com/ntonso-adinkra-cloth-village/",
          "note": "Documents the Ntonso visitor centre and guided stages of adinkra work."
        },
        {
          "title": "This Is Kumasi: Ntonso Adinkra Craft Village",
          "url": "https://thisiskumasi.com/tourist-guide/ntonso-adinkra-craft-village/",
          "note": "Local context, symbols and the village as a place to see the craft."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "alboraya-follow-the-carraixet-out-of-the-fields": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.turismoalboraya.es/es/experiencias/huerta/rutas-por-la-huerta/ruta-3-barranco-del-carraixet",
      "sources": [
        {
          "title": "Turismo Alboraya: Carraixet route",
          "url": "https://www.turismoalboraya.es/es/experiencias/huerta/rutas-por-la-huerta/ruta-3-barranco-del-carraixet",
          "note": "Exact route, markings and expected time."
        },
        {
          "title": "Turismo Alboraya: the huerta",
          "url": "https://www.turismoalboraya.es/es/descubre/huerta",
          "note": "Explains the landscape and the link to the mouth of the Carraixet."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "ashanti-follow-a-royal-object-through-manhyia": [
    {
      "scope": "public_admission",
      "accessUrl": "https://manhyiapalacemuseum.org/contact-us/",
      "sources": [
        {
          "title": "Manhyia Palace Museum: visitor FAQ",
          "url": "https://manhyiapalacemuseum.org/contact-us/",
          "note": "Current hours, how to visit and restrictions on photographs."
        },
        {
          "title": "Manhyia Palace Museum: tours",
          "url": "https://manhyiapalacemuseum.org/book-a-tour/",
          "note": "The museum’s admission and visitor tour categories."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "alboraya-see-where-the-port-joins-the-square": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.comunitatvalenciana.com/es/valencia/alboraia-alboraya/playas/port-saplaya-1",
      "sources": [
        {
          "title": "Comunitat Valenciana: Port Saplaya",
          "url": "https://www.comunitatvalenciana.com/es/valencia/alboraia-alboraya/playas/port-saplaya-1",
          "note": "Public promenade and position of the beach in relation to the marina."
        },
        {
          "title": "Sea You Port Saplaya: local layout",
          "url": "https://www.portsaplaya.com/sobre-nosotros.html",
          "note": "Describes the port entrance and the two residential squares."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "ahmedabad-look-up-through-the-levels-at-asarwa": [
    {
      "scope": "public_admission",
      "accessUrl": "https://gujarattourism.com/central-zone/ahmedabad/dada-harir-ni-vav.html",
      "sources": [
        {
          "title": "Gujarat Tourism: Bai Harir ni Vav",
          "url": "https://gujarattourism.com/central-zone/ahmedabad/dada-harir-ni-vav.html",
          "note": "Official site identification and its stepped levels."
        },
        {
          "title": "Ahmedabad tourism: Dada Harir Stepwell",
          "url": "https://heritage.ahmedabadcity.gov.in/details/111/heritage_site/tourism-details/en",
          "note": "Public visitor access, entry location and Asarwa context."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "ahmedabad-find-the-order-inside-a-gujarati-thali": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://houseofmg.com/eat/agashiye/",
      "sources": [
        {
          "title": "House of MG: Agashiye",
          "url": "https://houseofmg.com/eat/agashiye/",
          "note": "Current thali format, location, hours and booking."
        },
        {
          "title": "House of MG: dining options",
          "url": "https://houseofmg.com/eat/",
          "note": "Distinguishes the rooftop thali from the courtyard café’s menu."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "adelaide-order-pasta-at-a-market-counter": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://adelaidecentralmarket.com.au/traders/lucias-pizza-bar/",
      "sources": [
        {
          "title": "Adelaide Central Market: Lucia’s Pizza & Spaghetti Bar",
          "url": "https://adelaidecentralmarket.com.au/traders/lucias-pizza-bar/",
          "note": "Lists the restaurant counter, stall hours and the family’s relationship to the market."
        },
        {
          "title": "Adelaide Central Market: Lucia’s Fine Foods",
          "url": "https://adelaidecentralmarket.com.au/traders/lucias-fine-foods/",
          "note": "Identifies the separate stall and the take-home sauce range."
        },
        {
          "title": "Lucia’s dining and menu",
          "url": "https://lucias.com.au/pages/dining",
          "note": "The family’s dining page provides its public menu and booking contact."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "accra-read-a-goldweight-at-the-national-museum": [
    {
      "scope": "public_admission",
      "accessUrl": "https://gmmb.gov.gh/national-museum-of-ghana/",
      "sources": [
        {
          "title": "Ghana Museums and Monuments Board: National Museum",
          "url": "https://gmmb.gov.gh/national-museum-of-ghana/",
          "note": "Official collection and contact information for the National Museum in Adabraka."
        },
        {
          "title": "The Metropolitan Museum of Art: Gold in Asante Courtly Arts",
          "url": "https://www.metmuseum.org/ja/essays/gold-in-asante-courtly-arts",
          "note": "Explains the role and form of cast brass weights in measuring gold dust."
        },
        {
          "title": "Art Institute of Chicago: Asante goldweight",
          "url": "https://www.artic.edu/artworks/54017",
          "note": "Collection documentation for the comparable weight pictured here."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "aachen-stand-inside-the-palace-chapel": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.aachenerdom.de/en/a-place-to-visit/",
      "sources": [
        {
          "title": "Aachen Cathedral visitor information",
          "url": "https://www.aachenerdom.de/en/a-place-to-visit/",
          "note": "Ordinary access, guided tours and changes for services."
        },
        {
          "title": "Aachen Cathedral visitor questions",
          "url": "https://www.aachenerdom.de/en/a-place-to-visit/faqs/",
          "note": "Explains the octagon and distinguishes areas available with a guide."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "aachen-read-two-front-pages-in-pontstrasse": [
    {
      "scope": "public_admission",
      "accessUrl": "https://izm.de/visit/?lang=en",
      "sources": [
        {
          "title": "International Newspaper Museum visit",
          "url": "https://izm.de/visit/?lang=en",
          "note": "Hours, admission and tour options."
        },
        {
          "title": "International Newspaper Museum visitor information",
          "url": "https://izm.de/visit/visitor-information/?lang=en",
          "note": "Lists routine closure and group access details."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "taste-what-different-casks-do-to-tasmanian-whisky-in-hobart": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_hospitality",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://larkdistillery.com/products/welcome-to-lark-tasting",
      "sources": [
        {
          "title": "Welcome to LARK Whisky Tasting – LARK Distillery",
          "url": "https://larkdistillery.com/products/welcome-to-lark-tasting",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Discover Tasmania LARK cellar door visitor listing",
          "url": "https://www.discovertasmania.com.au/things-to-do/food-and-drink/thelarkdistillery/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "step-into-one-of-seouls-former-oil-tanks": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://english.seoul.go.kr/oil-tank-culture-park-2/",
      "sources": [
        {
          "title": "Oil Tank Culture Park - Seoul Metropolitan Government",
          "url": "https://english.seoul.go.kr/oil-tank-culture-park-2/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Korea Tourism Organization Oil Tank Culture Park",
          "url": "https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=62572",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "see-what-hobart-artists-put-inside-a-sandstone-temple": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://artstas.com.au/content.aspx?club_id=167994&module_id=400037&page_id=22",
      "sources": [
        {
          "title": "About Us - The Art Society of Tasmania Incorporated",
          "url": "https://artstas.com.au/content.aspx?club_id=167994&module_id=400037&page_id=22",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "City of Hobart Ancanthe Park and gallery information",
          "url": "https://www.hobartcity.com.au/Things-To-Do/Parks-and-reserves/Find-a-park-or-reserve/Ancanthe-Park",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "read-one-gallery-through-afro-brazilian-artists-in-ibirapuera": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://museuafrobrasil.org.br/planeje-sua-visita/",
      "sources": [
        {
          "title": "Planeje sua visita - Museu Afro Brasil",
          "url": "https://museuafrobrasil.org.br/planeje-sua-visita/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Brazil government museum register and visitor listing",
          "url": "https://visite.museus.gov.br/instituicoes/museu-afro-brasil-emanoel-araujo/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "order-kebab-and-pistachio-baklava-at-a-gaziantep-family-table": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_hospitality",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.imamcagdas.com/magazalarimiz",
      "sources": [
        {
          "title": "İmam Çağdaş restaurant and pastry address",
          "url": "https://www.imamcagdas.com/magazalarimiz",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "İmam Çağdaş family business history",
          "url": "https://www.imamcagdas.com/hakkimizda",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "muharraq-pearling-path-houses": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://pearlingpath.bh/en/visitor-information/",
      "scope": "public_admission",
      "sources": [
        {
          "title": "Pearling Path, visitor information",
          "url": "https://pearlingpath.bh/en/visitor-information/",
          "note": "The route, visitor centres and building opening hours."
        },
        {
          "title": "UNESCO, Pearling, Testimony of an Island Economy",
          "url": "https://whc.unesco.org/en/list/1364/",
          "note": "The component sites and how pearling shaped Muharraq."
        }
      ]
    },
  ],
  "look-for-endemic-pitcher-plants-on-mahes-granite-ridge": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_observation",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.spga.gov.sc/sites/default/files/2023-05/copolia_nature_trail_guide.pdf",
      "sources": [
        {
          "title": "Source for Copolia Trail",
          "url": "https://www.spga.gov.sc/sites/default/files/2023-05/copolia_nature_trail_guide.pdf",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Morne Seychellois | Seychelles Parks and Gardens Authority",
          "url": "https://www.spga.gov.sc/parks/morne-seychellois",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "listen-for-wetland-birds-at-colombos-diyasaru-park": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_observation",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://wli.wwt.org.uk/?member=diyasaru-park-thalawathugoda-sri-lanka",
      "sources": [
        {
          "title": "Wetland Link International Diyasaru visitor centre entry",
          "url": "https://wli.wwt.org.uk/?member=diyasaru-park-thalawathugoda-sri-lanka",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Diyasaru’s 2026 wetland centre profile at WLI",
          "url": "https://wli.wwt.org.uk/2026/01/diyasaru-park/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "lahti-ski-jump-simulator": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.hiihtomuseo.fi/en/do-and-discover/ready-and-steady-activities-in-the-museum/",
      "scope": "public_admission",
      "sources": [
        {
          "title": "Ski Museum, visitor activities",
          "url": "https://www.hiihtomuseo.fi/en/do-and-discover/ready-and-steady-activities-in-the-museum/",
          "note": "The ski-jump simulator and other permanent activities."
        },
        {
          "title": "Ski Museum, opening hours and fees",
          "url": "https://www.hiihtomuseo.fi/en/visit-us/opening-hours-and-admission-fees/",
          "note": "Opening, ticket types and special dates."
        }
      ]
    },
  ],
  "kotohira-knead-sanuki-udon": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://kotohira-kankou.jp/en/experience/detail/148/",
      "scope": "public_programme",
      "sources": [
        {
          "title": "Kotohira Tourism, udon workshop",
          "url": "https://kotohira-kankou.jp/en/experience/detail/148/",
          "note": "Class format and the route to the Kotohira school."
        },
        {
          "title": "Setouchi Tourism, Nakano Udon School",
          "url": "https://www.setouchi.travel/en/see-and-do/spot/nakano-udon-school/",
          "note": "Foot-kneading, rolling, cutting and tasting."
        }
      ]
    },
  ],
  "hondarribia-fishing-port-and-grilled-fish": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_hospitality",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://arrokaberri.com/carta/arroka-berri/",
      "sources": [
        {
          "title": "Arroka Berri menu, hours and reservations",
          "url": "https://arrokaberri.com/carta/arroka-berri/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Basque Country visitor guide to Hondarribia fishing port",
          "url": "https://turismo.euskadi.eus/en/fishing-ports/port-of-hondarribia/webtur00-content/en/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Hondarribia tourism listing for the farmhouse grill",
          "url": "https://hondarribiaturismo.com/restaurante-arroka-berri/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "follow-the-water-of-the-tamina-gorge-into-bad-ragaz": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.taminatherme.ch/en/oeffnungszeiten-tarife",
      "sources": [
        {
          "title": "Opening hours & tariffs I Tamina Therme",
          "url": "https://www.taminatherme.ch/en/oeffnungszeiten-tarife",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Swiss tourism official Tamina Therme entry",
          "url": "https://www.myswitzerland.com/en-ch/experiences/tamina-therme-bad-ragaz-thermal-baths/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "follow-ajloun-olive-oil-to-the-soap-house-in-orjan": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://international.visitjordan.com/wheretogo/ajloun/",
      "sources": [
        {
          "title": "Jordan Tourism Board Soap House Trail description",
          "url": "https://international.visitjordan.com/wheretogo/ajloun/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "RSCN Ajloun Forest Biosphere Reserve visitor information",
          "url": "https://rscn.org.jo/reserve/2?lang=en",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "RSCN nature academy projects including the Soap House",
          "url": "https://www.rscn.org.jo/ranc?lang=en",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "follow-a-material-through-quitos-pre-columbian-collection": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://alabado.org/guided-visits/",
      "sources": [
        {
          "title": "Source for Casa del Alabado",
          "url": "https://alabado.org/guided-visits/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Museo de Arte Precolombino Casa del Albado – Sistema de Museos y Espacios Culturales Quito (SMQ)",
          "url": "https://museosquito.gob.ec/espacios/museo-de-arte-precolombino-casa-del-albado/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "follow-a-design-from-yarn-to-machine-at-tilburgs-textiellab": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.museum.nl/en/textielmuseum",
      "sources": [
        {
          "title": "Dutch museum association visitor guide",
          "url": "https://www.museum.nl/en/textielmuseum",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "TextielLab for museum visitors",
          "url": "https://textielmuseum.nl/en/textilelab-visitors",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "TextielMuseum and TextielLab opening hours",
          "url": "https://textielmuseum.nl/openingstijden",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "TextielLab group tour",
          "url": "https://textielmuseum.nl/activiteiten/rondleiding-textiellab",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "doha-sports-museum-activation-zone": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://321qosm.org.qa/en/visit/",
      "sources": [
        {
          "title": "Museum admission, current hours and ticket booking",
          "url": "https://321qosm.org.qa/en/visit/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Museum description of Gallery 7, Activation Zone",
          "url": "https://321qosm.org.qa/en/visit/galleries/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "3-2-1 museum current visitor conditions",
          "url": "https://321qosm.org.qa/en/visit/visitor-guidelines/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "arrive-in-lyons-former-docklands-by-river-shuttle": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://en.visiterlyon.com/stay/access-come-and-move-in-lyon/transport-and-transfers/river-shuttle-navigone",
      "sources": [
        {
          "title": "River shuttle Navigône - Lyon Tourist Office",
          "url": "https://en.visiterlyon.com/stay/access-come-and-move-in-lyon/transport-and-transfers/river-shuttle-navigone",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "TCL operator map and Navigône shuttles",
          "url": "https://www.tcl.fr/en/journey-planner/navigone",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "taste-a-vila-franca-queijada-at-the-bakery-that-makes-it": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_hospitality",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://experiences.casusab.pt/pt/local.php?localid=93&tip=4",
      "sources": [
        {
          "title": "Queijadas da Vila bakery visitor listing",
          "url": "https://experiences.casusab.pt/pt/local.php?localid=93&tip=4",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Portuguese traditional foods directory",
          "url": "https://tradicional.dgadr.gov.pt/pt/cat/doces-e-produtos-de-pastelaria/701-queijadas-de-vila-franca-do-campo",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "sainte-suzanne-follow-reunion-vanilla": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://lavanilleraie.com/produit/visite/",
      "scope": "public_admission",
      "sources": [
        {
          "title": "La Vanilleraie visit booking",
          "url": "https://lavanilleraie.com/produit/visite/",
          "note": "The estate’s public visit and booking options."
        },
        {
          "title": "Réunion Tourism",
          "url": "https://www.reunion.fr/offres/vanilleraie-la-sainte-suzanne-fr-558598/",
          "note": "Estate location and the vanilla production stages included in the visit."
        }
      ]
    },
  ],
  "move-from-st-louis-into-a-tropical-forest-under-one-dome": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_observation",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.missouribotanicalgarden.org/plan-your-visit/hours-admission",
      "sources": [
        {
          "title": "Missouri Botanical Garden hours and admission",
          "url": "https://www.missouribotanicalgarden.org/plan-your-visit/hours-admission",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Official Climatron conservatory description",
          "url": "https://www.missouribotanicalgarden.org/gardens-gardening/our-garden/gardens-conservatories/conservatories/climatron",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "find-buenos-airess-bodegon-in-a-palermo-milanesa": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_hospitality",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://turismo.buenosaires.gob.ar/es/atractivo/el-preferido-de-palermo",
      "sources": [
        {
          "title": "El Preferido de Palermo | Sitio oficial de turismo de la Ciudad de Buenos Aires",
          "url": "https://turismo.buenosaires.gob.ar/es/atractivo/el-preferido-de-palermo",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Source for El Preferido de Palermo",
          "url": "https://guide.michelin.com/es/es/ciudad-autonoma-de-buenos-aires/buenos-aires_777009/restaurante/el-preferido-de-palermo",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "El Preferido de Palermo | Sitio oficial de turismo de la Ciudad de Buenos Aires",
          "url": "https://turismo.buenosaires.gob.ar/es/gastronomico/el-preferido-de-palermo",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "singapore-artscience-future-world-drawing": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.marinabaysands.com/museum/exhibitions/future-world.html",
      "sources": [
        {
          "title": "ArtScience Museum Future World",
          "url": "https://www.marinabaysands.com/museum/exhibitions/future-world.html",
          "note": "Visitor access and current presentation of the permanent exhibition."
        },
        {
          "title": "teamLab Future World",
          "url": "https://www.teamlab.art/e/artsciencemuseum/",
          "note": "Creator’s account of the interactive environment and selected works."
        }
      ]
    },
  ],
  "singapore-altitudex-first-flight": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://altitudex.com/sg/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://altitudex.com/sg/",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://www.sentosa.com.sg/en/things-to-do/attractions/altitudex/",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    },
  ],
  "read-stone-light-and-water-in-vals": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://7132.com/en/therme/7132-thermal-baths-day-trip/",
      "sources": [
        {
          "title": "7132: day visitors",
          "url": "https://7132.com/en/therme/7132-thermal-baths-day-trip/",
          "note": "Capacity, tickets, age, privacy and towel rules."
        },
        {
          "title": "7132: Peter Zumthor’s baths",
          "url": "https://7132.com/en/therme/7132-thermal-baths-peter-zumthor/",
          "note": "Architectural authorship, local stone and spring-water context."
        }
      ]
    },
  ],
  "quito-toak-chocolate-art": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://toakchocolate.com/pages/chocolate-tour",
      "sources": [
        {
          "title": "Fundación Guayasamín house museum",
          "url": "https://www.guayasamin.org/casa-museo/index.html",
          "note": "Museum context for the former home and studio."
        },
        {
          "title": "Primary format, booking and photographs",
          "url": "https://toakchocolate.com/pages/chocolate-tour",
          "note": "Primary format, booking and photographs."
        }
      ]
    },
  ],
  "aarhus-godsbanen-open-ceramics-workshop": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://godsbanen.dk/vaerksteder/keramik/",
      "sources": [
        {
          "title": "Godsbanen ceramics workshop",
          "url": "https://godsbanen.dk/vaerksteder/keramik/",
          "note": "Open workshop format, equipment, booking and material costs."
        },
        {
          "title": "VisitAarhus guide to Godsbanen",
          "url": "https://www.visitaarhus.com/aarhus-region/plan-your-trip/the-cultural-production-center-godsbanen-gdk836811",
          "note": "Explains the former railway site and public workshop context."
        }
      ]
    },
  ],
  "ubud-follow-the-campuhan-ridge-between-the-valleys": [
    {
      "scope": "public_observation",
      "accessUrl": "https://www.indonesia.travel/id/id/travel-ideas/adventure/15-destinasi-instagrammable-di-bali-yang-harus-sobat-pesona-kunjungi",
      "sources": [
        {
          "title": "Indonesia Travel: Campuhan route",
          "url": "https://www.indonesia.travel/id/id/travel-ideas/adventure/15-destinasi-instagrammable-di-bali-yang-harus-sobat-pesona-kunjungi",
          "note": "Names both rivers and locates the signed route from the town side."
        },
        {
          "title": "Indonesia Travel: Campuhan Ridge Walk visiting context",
          "url": "https://www.indonesia.travel/gb/en/travel-ideas/adventure/bikin-budget-tetap-hemat-ini-dia-5-tempat-wisata-gratis-di-bali-untuk-liburan-bareng-keluarga",
          "note": "Corroborates the public route from central Ubud."
        },
        {
          "title": "BMKG: Ubud forecast",
          "url": "https://www.bmkg.go.id/cuaca/prakiraan-cuaca/51.04.05.1005",
          "note": "Provides conditions to check before using the exposed ridge."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "sacred-valley-read-the-rings-at-moray": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.culturacusco.gob.pe/parques/moray/",
      "sources": [
        {
          "title": "Dirección Desconcentrada de Cultura de Cusco: Moray",
          "url": "https://www.culturacusco.gob.pe/parques/moray/",
          "note": "Site description, access route, location and visitor information."
        },
        {
          "title": "COSITUC: Boleto Turístico del Cusco",
          "url": "https://cosituc.gob.pe/tarifario-2/",
          "note": "Lists Moray on the partial Sacred Valley circuit as well as the full ticket."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "rio-museu-do-amanha-futures": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://museudoamanha.org.br/visite",
      "sources": [
        {
          "title": "Visitor information",
          "url": "https://museudoamanha.org.br/visite",
          "note": "Opening, ticketing and visitor rules."
        },
        {
          "title": "Do Cosmos a Nós",
          "url": "https://www.museudoamanha.org.br/exposicoes/775/do-cosmos-a-nos",
          "note": "Documents the permanent route and its five themes."
        }
      ]
    },
  ],
  "fez-follow-the-wood-around-nejjarine": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.moroccomuseum.com/en/sites/musee-nejjarine-fes",
      "sources": [
        {
          "title": "Morocco Museum, Nejjarine",
          "url": "https://www.moroccomuseum.com/en/sites/musee-nejjarine-fes",
          "note": "Visitor access, collections and the inn’s conversion."
        },
        {
          "title": "Regional Tourist Council, Fez",
          "url": "https://festourism.org/ficheitem.php?id=62&lang=en",
          "note": "Local woodworking district and museum context."
        },
        {
          "title": "Archnet, Funduq al-Najjariyyin",
          "url": "https://next.archnet.org/sites/1397",
          "note": "Architecture and the relationship between timber galleries and courtyard."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "hong-kong-mplus-everyday-design": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-10",
      "accessUrl": "https://www.mplus.org.hk/en/exhibitions/design-ah-experience-the-wonder-of-everyday-design/",
      "sources": [
        {
          "title": "Design Ah! at M+",
          "url": "https://www.mplus.org.hk/en/exhibitions/design-ah-experience-the-wonder-of-everyday-design/",
          "note": "Official final date for this exhibition and the exhibition-specific ticket."
        },
        {
          "title": "M+ visitor information",
          "url": "https://www.mplus.org.hk/en/plan-your-visit/",
          "note": "Opening, access and ticket information."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-09",
      "accessUrl": "https://www.mplus.org.hk/en/exhibitions/design-ah-experience-the-wonder-of-everyday-design/",
      "sources": [
        {
          "title": "Design Ah! at M+",
          "url": "https://www.mplus.org.hk/en/exhibitions/design-ah-experience-the-wonder-of-everyday-design/",
          "note": "Exhibition dates, admission and interactive works."
        },
        {
          "title": "M+ visitor information",
          "url": "https://www.mplus.org.hk/en/plan-your-visit/",
          "note": "Opening, access and ticket information."
        }
      ]
    },
  ],
  "watch-a-wetland-do-part-of-the-work-of-an-urban-water-system": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_observation",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://intaka.co.za/visit-us/",
      "sources": [
        {
          "title": "Visit Us - Intaka Island",
          "url": "https://intaka.co.za/visit-us/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Century City Intaka Island access and wetland visitor information",
          "url": "https://centurycity.co.za/intaka-island/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "watch-a-rotterdam-bus-become-a-boat-on-the-maas": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.splashtours.nl/en/arrangement/splashtours/",
      "sources": [
        {
          "title": "Splashtours - The most splashing way to see Rotterdam!",
          "url": "https://www.splashtours.nl/en/arrangement/splashtours/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Visit the Port of Rotterdam | Tours & Cruises",
          "url": "https://www.rotterdam.info/en/visit/guide/rotterdam-port-visit",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "visit-the-lisbon-rooms-where-fernando-pessoa-wrote-as-several-people": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.casafernandopessoa.pt/en/visit",
      "sources": [
        {
          "title": "Visit · Casa Fernando Pessoa",
          "url": "https://www.casafernandopessoa.pt/en/visit",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Lisbon visitor authority Casa Fernando Pessoa listing",
          "url": "https://www.visitlisboa.com/en/places/casa-fernando-pessoa",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "turn-an-oaxacan-market-basket-into-lunch": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_hospitality",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.seasonsofmyheart.com/oaxaca-cooking-class",
      "sources": [
        {
          "title": "Oaxaca Cooking Class & Market tour | Seasons of My Heart",
          "url": "https://www.seasonsofmyheart.com/oaxaca-cooking-class",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Cooking school range and Oaxaca class details",
          "url": "https://www.seasonsofmyheart.com/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "try-giving-tempo-to-a-recorded-viennese-orchestra": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.hdm.at/en/museum/",
      "sources": [
        {
          "title": "Haus der Musik exhibition floors and Virtual Conductor",
          "url": "https://www.hdm.at/en/museum/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "House of Music public visit FAQ",
          "url": "https://www.hdm.at/en/faq/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "try-blowing-glass-at-limmareds-working-glasshouse": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://glasetshuslimmared.se/glasblasning/",
      "sources": [
        {
          "title": "Glasets Hus glassblowing visitor programmes",
          "url": "https://glasetshuslimmared.se/glasblasning/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Glasets Hus live public session booking",
          "url": "https://www.bokadirekt.se/places/glasets-hus-58907",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Workshop address and opening hours",
          "url": "https://glasetshuslimmared.se/hitta-hit-oppettider/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "try-a-jamaican-patty-in-the-courtyard-at-devon-house": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_hospitality",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.devonhouseja.com/restaurantsandshops/devon-house-bakery-",
      "sources": [
        {
          "title": "Devon House Bakery  | Devon House Jamaica",
          "url": "https://www.devonhouseja.com/restaurantsandshops/devon-house-bakery-",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Devon House Heritage Site visitor information",
          "url": "https://www.devonhouseja.com/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "trace-pratos-cloth-from-fibre-to-a-finished-sample": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.pratoturismo.it/it/cosa/luoghi-da-vedere/musei/museo-del-tessuto/",
      "sources": [
        {
          "title": "Prato Turismo - Museo del Tessuto",
          "url": "https://www.pratoturismo.it/it/cosa/luoghi-da-vedere/musei/museo-del-tessuto/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Italian Ministry of Culture Textile Museum listing",
          "url": "https://cultura.gov.it/luogo/museo-del-tessuto",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "see-what-a-stationary-steam-engine-did-in-chemnitz": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.industriemuseum-chemnitz.de/veranstaltungen",
      "sources": [
        {
          "title": "Dated steam engine demonstrations",
          "url": "https://www.industriemuseum-chemnitz.de/veranstaltungen",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Machine house and original engine",
          "url": "https://www.industriemuseum-chemnitz.de/ausstellungen/maschinenhaus",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Museum press photographs and credit terms",
          "url": "https://www.industriemuseum-chemnitz.de/pressefotos",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "tiritiri-matangi-listen-on-replanted-island": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://tiritirimatangi.org.nz/guided-tours/",
      "scope": "public_programme",
      "sources": [
        {
          "title": "Supporters of Tiritiri Matangi, guided walks",
          "url": "https://tiritirimatangi.org.nz/guided-tours/",
          "note": "Ferry planning and the two guided routes."
        },
        {
          "title": "Department of Conservation, Tiritiri Matangi",
          "url": "https://www.doc.govt.nz/parks-and-recreation/places-to-go/auckland/places/tiritiri-matangi-island/",
          "note": "Island access, track conduct and biosecurity."
        }
      ]
    },
  ],
  "taste-wine-and-cheese-together-on-a-paarl-farm": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_hospitality",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.paarlwineroute.co.za/wineries/fairview",
      "sources": [
        {
          "title": "Fairview | Paarl Wine Route",
          "url": "https://www.paarlwineroute.co.za/wineries/fairview",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Fairview tasting room and available formats",
          "url": "https://www.fairview.co.za/tasting-room/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "taste-the-difference-a-barrel-battery-makes-in-spilamberto": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_hospitality",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.museodelbalsamicotradizionale.org/visite/",
      "sources": [
        {
          "title": "Spilamberto museum visits and tasting information",
          "url": "https://www.museodelbalsamicotradizionale.org/visite/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Museum collection and its Acetaia sociale",
          "url": "https://www.museodelbalsamicotradizionale.org/museo/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Visit Modena public guided visit",
          "url": "https://www.visitmodena.it/it/esperienze/visita-guidata-del-museo-dellaceto-balsamico-tradizionale-di-modena-a-spilamberto",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "sydney-harbour-bridge-south-east-pylon": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.bridgemuseum.com.au/experiences/day-session",
      "sources": [
        {
          "title": "BridgeMuseum Day Session ticket and visitor description",
          "url": "https://www.bridgemuseum.com.au/experiences/day-session",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Sydney bridge museum step and access information",
          "url": "https://www.bridgemuseum.com.au/plan-your-visit/accessibility",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "stoke-gladstone-try-the-potters-wheel": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.stoke.gov.uk/news/article/2196/gladstone_pottery_museum_set_to_welcome_visitors_back_in_january",
      "sources": [
        {
          "title": "Stoke-on-Trent council opening announcement",
          "url": "https://www.stoke.gov.uk/news/article/2196/gladstone_pottery_museum_set_to_welcome_visitors_back_in_january",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Visit Stoke pottery demonstrations and visitor activities",
          "url": "https://www.visitstoke.co.uk/see-and-do/gladstone-pottery-museum-p736501",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "spend-a-slow-morning-in-budapests-dandar-baths": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.dandarfurdo.hu/en/opening-hours",
      "sources": [
        {
          "title": "Dandár current opening hours",
          "url": "https://www.dandarfurdo.hu/en/opening-hours",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Dandár pool and sauna facilities",
          "url": "https://www.dandarfurdo.hu/en/pools",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Dandár notices",
          "url": "https://www.dandarfurdo.hu/en",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "reykjavik-vesturbaejarlaug-neighbourhood-pool": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.reykjavik.is/en/vesturbaejarlaug-pool",
      "scope": "public_admission",
      "sources": [
        {
          "title": "City of Reykjavík, Vesturbæjarlaug",
          "url": "https://www.reykjavik.is/en/vesturbaejarlaug-pool",
          "note": "Pool location, facilities, admission and hours."
        },
        {
          "title": "Visit Reykjavík, Vesturbæjarlaug",
          "url": "https://visitreykjavik.is/service/vesturbaejarlaug-pool",
          "note": "Neighbourhood context and pool facilities."
        }
      ]
    },
  ],
  "read-mechanical-time-at-la-chaux-de-fonds-carillon": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.mih.ch/fr/carillon/",
      "sources": [
        {
          "title": "International Museum of Horology carillon description",
          "url": "https://www.mih.ch/fr/carillon/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "International Museum of Horology visitor information",
          "url": "https://www.mih.ch/fr/bon-a-savoir/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "read-a-single-work-in-sydneys-white-rabbit-gallery": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://whiterabbitcollection.org/visit/",
      "sources": [
        {
          "title": "White Rabbit official visitor information and reopening",
          "url": "https://whiterabbitcollection.org/visit/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Gen Xi exhibition dates",
          "url": "https://whiterabbitcollection.org/exhibition/gen-xi/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "read-a-pre-columbian-textile-by-following-one-thread-in-lima": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.museoamano.org/visitanos/",
      "sources": [
        {
          "title": "Museo Amano visitor details",
          "url": "https://www.museoamano.org/visitanos/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Museo Amano textile technology room and collections",
          "url": "https://www.museoamano.org/exposiciones/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Peruvian Ministry of Culture museum directory",
          "url": "https://museos.cultura.pe/sites/default/files/publicaciones/pdf/Gu%C3%ADa%20de%20Museos%202023%20%28preliminar%29_0.pdf",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "put-a-painted-motif-on-a-ceramic-piece-in-deruta": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.museoceramicadideruta.it/it/ceramica-laboratori-deruta_5.html",
      "sources": [
        {
          "title": "Family ceramics workshops and conditions",
          "url": "https://www.museoceramicadideruta.it/it/ceramica-laboratori-deruta_5.html",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Mastri Maiolicari family workshop",
          "url": "https://www.museoceramicadideruta.it/it/eventi-museo-ceramica_7/mastri-maiolicari_93.html",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Deruta municipality museum listing",
          "url": "https://comune.deruta.pg.it/luoghi/2032435/museo-regionale-ceramica",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "oslo-emanuel-vigeland-dark-museum": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.emanuelvigeland.museum.no/information.htm",
      "scope": "public_admission",
      "sources": [
        {
          "title": "Emanuel Vigeland Museum, visitor information",
          "url": "https://www.emanuelvigeland.museum.no/information.htm",
          "note": "Advance tickets and public Sunday opening."
        },
        {
          "title": "Visit Oslo",
          "url": "https://www.visitoslo.com/attraction/emanuel-vigeland-museum",
          "note": "Setting, visitor experience and the fresco."
        }
      ]
    },
  ],
  "watch-a-sports-car-take-shape-in-malvern": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://experience.morgan-motor.com/factory-tours/",
      "sources": [
        {
          "title": "Morgan: factory tours",
          "url": "https://experience.morgan-motor.com/factory-tours/",
          "note": "Official public tour, duration and booking route."
        },
        {
          "title": "Morgan: accessibility",
          "url": "https://experience.morgan-motor.com/accessibility/",
          "note": "Standing, sensory conditions and access preparation."
        },
        {
          "title": "Morgan: before your visit",
          "url": "https://experience.morgan-motor.com/before-your-visit/",
          "note": "Location, preparation and factory shutdown warning."
        },
        {
          "title": "Visit Worcestershire: Morgan Experience",
          "url": "https://visitworcestershire.org/business-directory/the-morgan-visitor-centre",
          "note": "Destination corroboration, minimum age and non-production periods."
        }
      ]
    },
  ],
  "try-the-ideas-behind-a-particle-accelerator-at-cern": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://visit.cern/families-individual-visitors",
      "sources": [
        {
          "title": "CERN: families and individuals",
          "url": "https://visit.cern/families-individual-visitors",
          "note": "Registration, ages, languages, duration and separate on-site activity bookings."
        },
        {
          "title": "CERN: exhibitions",
          "url": "https://visit.cern/exhibitions",
          "note": "Interactive content and the role of exhibition guides."
        }
      ]
    },
  ],
  "taste-singapore-in-another-form": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.restaurantlabyrinth.com/menu-1",
      "sources": [
        {
          "title": "Labyrinth: current menus",
          "url": "https://www.restaurantlabyrinth.com/menu-1",
          "note": "Menu formats, duration, dietary restrictions and direct reservation link."
        },
        {
          "title": "Labyrinth: the cuisine",
          "url": "https://www.restaurantlabyrinth.com/our-restaurant",
          "note": "Chef’s stated Singaporean references and present use of seasonal global produce."
        },
        {
          "title": "Labyrinth: location",
          "url": "https://www.restaurantlabyrinth.com/contact",
          "note": "Current restaurant contact and location."
        }
      ]
    },
  ],
  "penang-habitat-langur-way": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.thehabitat.my/the-park/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://www.thehabitat.my/the-park/",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://penanghill.gov.my/index.php/en/attractions/mother-nature",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    },
  ],
  "melbourne-urbnsurf-beginner": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://urbnsurf.com/learn/beginner-lesson/",
      "sources": [
        {
          "title": "Primary lesson format and melbourne booking",
          "url": "https://urbnsurf.com/learn/beginner-lesson/",
          "note": "Primary lesson format and melbourne booking."
        },
        {
          "title": "Primary location",
          "url": "https://urbnsurf.com/visit/melbourne/",
          "note": "Official venue page identifying the location and visitor facilities."
        }
      ]
    },
  ],
  "make-an-evening-of-live-jazz-in-aoyama": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.bluenote.co.jp/jp/reservation/",
      "sources": [
        {
          "title": "Blue Note Tokyo: reservations",
          "url": "https://www.bluenote.co.jp/jp/reservation/",
          "note": "Music charge, account and reservation process."
        },
        {
          "title": "Blue Note Tokyo: FAQ",
          "url": "https://www.bluenote.co.jp/jp/faq/",
          "note": "Shows, seating, young guests and practical conditions."
        },
        {
          "title": "Blue Note Tokyo: programme",
          "url": "https://www.bluenote.co.jp/jp/",
          "note": "Current artists and dates at the correct Tokyo venue."
        }
      ]
    },
  ],
  "look-closer-at-a-mountain-of-plants-in-singapore": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.gardensbythebay.com.sg/en/things-to-do/attractions/cloud-forest.html",
      "sources": [
        {
          "title": "Gardens by the Bay: Cloud Forest",
          "url": "https://www.gardensbythebay.com.sg/en/things-to-do/attractions/cloud-forest.html",
          "note": "Current content, ticket combinations, sensory notice and maintenance closure."
        },
        {
          "title": "Gardens by the Bay: visitor information",
          "url": "https://www.gardensbythebay.com.sg/en/plan-your-visit.html",
          "note": "Visitor preparation and access information."
        }
      ]
    },
  ],
  "london-lee-valley-track-cycling-taster": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.better.org.uk/leisure-centre/lee-valley/velopark/cycling-experiences",
      "sources": [
        {
          "title": "Lee Valley VeloPark cycling experiences",
          "url": "https://www.better.org.uk/leisure-centre/lee-valley/velopark/cycling-experiences",
          "note": "Public taster format and booking."
        },
        {
          "title": "Queen Elizabeth Olympic Park venue guide",
          "url": "https://www.queenelizabetholympicpark.co.uk/explore-park/venues/lee-valley-velopark",
          "note": "Site and track context for a visit to Stratford."
        }
      ]
    },
  ],
  "kyoto-biovortex-athletics-forest": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://art.team-lab.cn/en/e/kyoto/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://art.team-lab.cn/en/e/kyoto/",
          "note": "Primary route to the visitor offer and its current access information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://www.japan-guide.com/e/e3952.html",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    },
  ],
  "istanbul-nardis-jazz": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.nardisjazz.com/en/before-coming/",
      "sources": [
        {
          "title": "Current primary reservation rules",
          "url": "https://www.nardisjazz.com/en/before-coming/",
          "note": "Current primary reservation rules."
        },
        {
          "title": "Current programme",
          "url": "https://www.nardisjazz.com/en/",
          "note": "Check the current programme for dates and performance details."
        },
        {
          "title": "Specialist local cultural context",
          "url": "https://www.cornucopia.net/guide/listings/restaurants/nardis-jazz-club/",
          "note": "Specialist local cultural context."
        }
      ]
    },
  ],
  "helsinki-allas-harbour-pool": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.allaspool.fi/en/info/",
      "sources": [
        {
          "title": "Allas Pool visitor information",
          "url": "https://www.allaspool.fi/en/info/",
          "note": "Current hours, pool rules and access details."
        },
        {
          "title": "Helsinki service map Allas Pool",
          "url": "https://palvelukartta.hel.fi/en/unit/54835",
          "note": "Public directions and facility information for the harbour site."
        }
      ]
    },
  ],
  "follow-the-art-beyond-the-room-in-tokyo": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.teamlab.art/e/tokyo/",
      "sources": [
        {
          "title": "teamLab Borderless: visit and tickets",
          "url": "https://www.teamlab.art/e/tokyo/",
          "note": "Current venue, entry rules, access restrictions and official ticket route."
        },
        {
          "title": "GO TOKYO: teamLab Borderless",
          "url": "https://www.gotokyo.org/en/spot/1742/index.html",
          "note": "Official destination context and relocation to Azabudai Hills."
        }
      ]
    },
  ],
  "follow-a-car-through-the-factory-in-munich": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.bmw-welt.com/en/ausstellungen/fuehrungen.html",
      "sources": [
        {
          "title": "BMW Welt: guided tours",
          "url": "https://www.bmw-welt.com/en/ausstellungen/fuehrungen.html",
          "note": "Munich plant product, booking route, duration, language and six safety essentials."
        },
        {
          "title": "BMW Group: plant-tour FAQ",
          "url": "https://www.visit-bmwgroup.com/en/faq/",
          "note": "Munich bookings are directed to BMW Welt, with site-specific conditions."
        }
      ]
    },
  ],
  "find-the-plants-behind-everyday-things-in-cornwall": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.edenproject.com/whats-here/rainforest-biome",
      "sources": [
        {
          "title": "Eden: Rainforest Biome",
          "url": "https://www.edenproject.com/whats-here/rainforest-biome",
          "note": "Plant interpretation, duration, heat and elevated-route limitations."
        },
        {
          "title": "Eden: visiting",
          "url": "https://www.edenproject.com/visit",
          "note": "Admission, opening calendar and visitor preparation."
        }
      ]
    },
  ],
  "dublin-guinness-storehouse-grain-to-glass": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.guinness-storehouse.com/en/visit",
      "sources": [
        {
          "title": "Guinness Storehouse tickets",
          "url": "https://www.guinness-storehouse.com/en/visit",
          "note": "Visitor ticket types and separately booked activities."
        },
        {
          "title": "Visit Dublin Storehouse guide",
          "url": "https://www.visitdublin.com/guinness-storehouse",
          "note": "Visitor authority context for the brewing displays and upper bar."
        }
      ]
    },
  ],
  "shape-hot-glass-with-an-artist-in-adelaide": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.jamfactory.com.au/short-courses",
      "sources": [
        {
          "title": "JamFactory: short courses",
          "url": "https://www.jamfactory.com.au/short-courses",
          "note": "Individual glassblowing format, age, materials and collection arrangements."
        },
        {
          "title": "JamFactory: two-hour glassblowing workshop",
          "url": "https://shop.jamfactory.com.au/collections/short-courses/products/individual-glass-blowing-workshop-2-hours",
          "note": "Current individual product and booking route."
        }
      ]
    },
  ],
  "port-willunga-trace-the-jetty-to-the-sea": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.mclarenvaleandfleurieucoast.com.au/port-willunga",
      "sources": [
        {
          "title": "McLaren Vale and Fleurieu Coast: Port Willunga",
          "url": "https://www.mclarenvaleandfleurieucoast.com.au/port-willunga",
          "note": "Locates the public coastal stop and the jetty remains."
        },
        {
          "title": "City of Onkaparinga: heritage listing",
          "url": "https://www.onkaparingacity.com/Services/History-and-heritage/Built-heritage/Heritage-properties/Port-Willunga-Jetty-pylons-Port-Willunga",
          "note": "Identifies surviving elements, dates and the export connection."
        },
        {
          "title": "City of Onkaparinga: cliff safety",
          "url": "https://www.onkaparingacity.com/Council/Media/port-willunga-cliffs",
          "note": "Records cliff fall hazards and tells visitors to observe posted restrictions."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "naoshima-watch-a-ferry-port-under-one-roof": [
    {
      "scope": "public_admission",
      "accessUrl": "https://naoshima.net/en/planning/",
      "sources": [
        {
          "title": "Naoshima Town Tourism Association: planning and ports",
          "url": "https://naoshima.net/en/planning/",
          "note": "Town bus and access planning, including the Miyanoura passenger facility."
        },
        {
          "title": "Shikoku Kisen: Naoshima ferry routes",
          "url": "https://shikokukisen.com/en-routes/",
          "note": "Separates Honmura and Miyanoura departures and current service notices."
        },
        {
          "title": "Shinkenchiku: Honmura terminal by SANAA",
          "url": "https://data.shinkenchiku.online/en/projects/articles/SK_2017_06_094-0",
          "note": "Project record for the small passenger building."
        },
        {
          "title": "The Japan Architect: Marine Station Naoshima",
          "url": "https://backnumber.japan-architect.co.jp/english/2maga/ja/ja0064/work/07.html",
          "note": "Separately identifies the Miyanoura ferry terminal as a 2006 SANAA building."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "kopavogur-sky-lagoon": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-03",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.skylagoon.com/",
      "sources": [
        {
          "title": "Sky Lagoon Skjól",
          "url": "https://www.skylagoon.com/experience/skjol-ritual/",
          "note": "Operator description of the bathing sequence."
        },
        {
          "title": "Primary booking, visitor conditions and photography",
          "url": "https://www.skylagoon.com/",
          "note": "Primary booking, visitor conditions and photography."
        }
      ]
    },
  ],
  "kigali-coil-sisal-at-the-nyamirambo-womens-centre": [
    {
      "scope": "public_programme",
      "accessUrl": "https://www.nwc-umutima.org/tours.html",
      "sources": [
        {
          "title": "Nyamirambo Women’s Center workshop",
          "url": "https://www.nwc-umutima.org/tours.html",
          "note": "Describes the sisal preparation, small woven object, lunch and available teaching languages."
        },
        {
          "title": "Nyamirambo Women’s Center contact page",
          "url": "https://www.nwc-umutima.org/contact.html",
          "note": "Provides the neighbourhood address and the public contact route for arranging a session."
        },
        {
          "title": "RwandaLink: Nyamirambo Women’s Center",
          "url": "https://www.rwandalink.com/attractions/nyamirambo-women-s-center",
          "note": "Confirms the centre’s basketry programme and identifies the local organisation behind it."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "jaipur-read-time-in-a-sundials-shadow": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.incredibleindia.gov.in/en/rajasthan/jaipur/jantar-mantar",
      "sources": [
        {
          "title": "Incredible India, Jantar Mantar visitor information",
          "url": "https://www.incredibleindia.gov.in/en/rajasthan/jaipur/jantar-mantar",
          "note": "Names the instruments, visitor options and site."
        },
        {
          "title": "UNESCO, The Jantar Mantar, Jaipur",
          "url": "https://whc.unesco.org/en/list/1338/",
          "note": "Explains the constructed astronomical instruments and heritage context."
        }
      ],
      "reviewBy": "2027-01-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "follow-the-landscape-through-a-menu-in-tokyo": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.narisawa-yoshihiro-en.com/reservation",
      "sources": [
        {
          "title": "Narisawa: reservations",
          "url": "https://www.narisawa-yoshihiro-en.com/reservation",
          "note": "Booking channel, party size, age policy, hours and cancellation terms."
        },
        {
          "title": "Narisawa: philosophy",
          "url": "https://www.narisawa-yoshihiro.com/philosophy",
          "note": "Chef’s explanation of satoyama as a culinary reference."
        },
        {
          "title": "Narisawa: menu",
          "url": "https://www.narisawa-yoshihiro.com/menu",
          "note": "Seasonal menu and advance dietary arrangements."
        }
      ]
    },
  ],
  "move-between-thermal-pools-beneath-bad-wildbads-historic-halls": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.bad-wildbad.de/en/palais-thermal/",
      "sources": [
        {
          "title": "Stadt Bad Wildbad: Bad Wildbad: Palais Thermal",
          "url": "https://www.bad-wildbad.de/en/palais-thermal/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Historic bathing area at the Palais Thermal | Mokni’s",
          "url": "https://www.moknis.com/en/historical-area-palais-thermal/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "make-an-evening-walk-between-kinosakis-public-baths": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://visitkinosaki.com/plan/visitor-info/faq/",
      "sources": [
        {
          "title": "FAQ - Visit Kinosaki",
          "url": "https://visitkinosaki.com/plan/visitor-info/faq/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Source for Kinosaki Onsen",
          "url": "https://kinosaki-spa.gr.jp/core/wp-content/uploads/2025/06/kinosaki_pamph_en_2025.pdf",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "look-at-working-objects-in-joze-plecniks-ljubljana-house": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://mgml.si/en/plecnik-house/visit-us/",
      "sources": [
        {
          "title": "Visit us • MGML",
          "url": "https://mgml.si/en/plecnik-house/visit-us/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Plečnik House | Visit Ljubljana",
          "url": "https://www.visitljubljana.com/en/poi/plecnik-house?lang=en",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "listen-to-how-taiwanese-pop-crossed-a-generation-in-taipei": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.tmc.taipei/tw/news/announcement/82516C149038",
      "sources": [
        {
          "title": "Taipei Music Center reopening programme and advance ticket information",
          "url": "https://www.tmc.taipei/tw/news/announcement/82516C149038",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Music, Island, Stories permanent exhibition",
          "url": "https://www.tmc.taipei/en/blog/show/TMC-Permanent-Exhibition",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Cultural Cube visitor information",
          "url": "https://www.tmc.taipei/en/venue-introduction/579a7933Ae43",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "lima-pantanos-de-villa-laguna-mayor": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://pantanosdevilla.pe/tradicional/",
      "scope": "public_admission",
      "sources": [
        {
          "title": "Pantanos de Villa, traditional circuit",
          "url": "https://pantanosdevilla.pe/tradicional/",
          "note": "The official visitor circuit and reservation contacts."
        },
        {
          "title": "Visit Lima, Pantanos de Villa",
          "url": "https://visitalima.pe/atractivos/pantanos-de-villa/",
          "note": "Municipal visitor information for the wetland in Chorrillos."
        }
      ]
    },
  ],
  "learn-the-start-of-a-cape-breton-fiddle-phrase-in-judique": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.celticmusiccentre.ca/visit/",
      "sources": [
        {
          "title": "Celtic Music Interpretive Centre exhibit and visiting hours",
          "url": "https://www.celticmusiccentre.ca/visit/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Destination Cape Breton interactive exhibit listing",
          "url": "https://www.cbisland.com/en/listing/interactive-exhibit-room-celtic-music-interpretive-centre",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "laguiole-jeune-montagne-cheesemaking-and-tasting": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_hospitality",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.jeune-montagne-aubrac.fr/visite/visite-fromagerie/",
      "sources": [
        {
          "title": "Jeune Montagne dairy visitor route and tasting",
          "url": "https://www.jeune-montagne-aubrac.fr/visite/visite-fromagerie/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "INAO protected Laguiole cheese information",
          "url": "https://www.inao.gouv.fr/produit/laguiole-16326",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "go-behind-the-scenes-in-gatesheads-former-flour-mill": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://baltic.art/whats-on/d1-behind-the-scenes-tour/",
      "sources": [
        {
          "title": "Behind the Scenes Tour | Baltic Centre for Contemporary Art",
          "url": "https://baltic.art/whats-on/d1-behind-the-scenes-tour/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Gateshead public listings for the behind-the-scenes tour",
          "url": "https://www.ourgateshead.org/things-to-do/behind-scenes-tour",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "follow-video-art-into-the-room-in-amsterdam": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-10",
      "accessUrl": "https://nxtmuseum.com/exhibition/pioneers-of-media-art",
      "sources": [
        {
          "title": "Nxt: Pioneers of Media Art",
          "url": "https://nxtmuseum.com/exhibition/pioneers-of-media-art",
          "note": "The specific exhibition closes on 10 January 2027. Other programmes use a separate listing."
        },
        {
          "title": "Nxt: plan your visit",
          "url": "https://nxtmuseum.com/planyourvisit",
          "note": "Address, tickets and visitor preparation."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-01",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://nxtmuseum.com/exhibition/pioneers-of-media-art",
      "sources": [
        {
          "title": "Nxt: Pioneers of Media Art",
          "url": "https://nxtmuseum.com/exhibition/pioneers-of-media-art",
          "note": "Exhibition scope, artists, collaboration and closing date."
        },
        {
          "title": "Nxt: plan your visit",
          "url": "https://nxtmuseum.com/planyourvisit",
          "note": "Address, tickets and visitor preparation."
        }
      ]
    },
  ],
  "follow-the-stairwell-through-victor-hortas-brussels-house": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.visit.brussels/en/visitors/venue-details.Museo-Horta.241873",
      "sources": [
        {
          "title": "Horta Museum | Visit Brussels",
          "url": "https://www.visit.brussels/en/visitors/venue-details.Museo-Horta.241873",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Horta Museum admission and access conditions",
          "url": "https://hortamuseum.com/fr/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "follow-helsinkis-reed-bed-boardwalk-to-a-birdwatching-tower": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_observation",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.hel.fi/en/culture-and-leisure/outdoor-activities-parks-and-nature-destinations/outdoor-recreation-areas/pornaistenniemi-and-lammassaari",
      "sources": [
        {
          "title": "Pornaistenniemi and Lammassaari | City of Helsinki",
          "url": "https://www.hel.fi/en/culture-and-leisure/outdoor-activities-parks-and-nature-destinations/outdoor-recreation-areas/pornaistenniemi-and-lammassaari",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Vanhan­kaupungin­lahti - Uudenmaan virkistysalueyhdistys",
          "url": "https://uuvi.fi/en/area/vanhankaupunginlahti/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "follow-daily-life-through-a-1930s-rotterdam-house": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://nieuweinstituut.nl/en/projects/huis-sonneveld/museumwoning-huis-sonneveld",
      "sources": [
        {
          "title": "Sonneveld House Museum",
          "url": "https://nieuweinstituut.nl/en/projects/huis-sonneveld/museumwoning-huis-sonneveld",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "The Multi-Sensory House | Museum/nl\\",
          "url": "https://www.museum.nl/en/huis-sonneveld/audio-tour/the-multi-sensory-house",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "echizen-lift-washi-papyrus-house": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.echizenwashi.jp/english/information/papyrus.html",
      "scope": "public_programme",
      "sources": [
        {
          "title": "Echizen Washi Village, Papyrus House",
          "url": "https://www.echizenwashi.jp/english/information/papyrus.html",
          "note": "The public papermaking sequence, duration and reservation information."
        },
        {
          "title": "Fukui Tourism, Echizen Washi Village",
          "url": "https://www.fuku-e.com/en/attractions/detail_2032.html",
          "note": "The village and workshop location."
        }
      ]
    },
  ],
  "compare-orchids-from-ecuadors-mountain-forests-under-glass": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_observation",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://jardinbotanicoquito.com/es/ecosistemas-y-jardines/",
      "sources": [
        {
          "title": "Ecosistemas y Jardines - Jardin Botánico de Quito",
          "url": "https://jardinbotanicoquito.com/es/ecosistemas-y-jardines/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Visit us - Jardin Botánico de Quito",
          "url": "https://jardinbotanicoquito.com/en/visit-us/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "catch-a-first-inland-wave-outside-bristol": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.thewave.com/surf/surf-lessons-and-coaching/beginner-surf-lessons/",
      "sources": [
        {
          "title": "Beginner Surf Lessons - The Wave Bristol",
          "url": "https://www.thewave.com/surf/surf-lessons-and-coaching/beginner-surf-lessons/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "The Wave Bristol: First visit essentials & check-in guide",
          "url": "https://www.thewave.com/your-first-visit-to-the-wave/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "antwerp-sint-annatunnel-wooden-escalators": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_observation",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.slimnaarantwerpen.be/en/bike/pedestrian-and-bicycle-tunnel-under-the-river-scheldt",
      "sources": [
        {
          "title": "Antwerp’s pedestrian and cycle tunnel information",
          "url": "https://www.slimnaarantwerpen.be/en/bike/pedestrian-and-bicycle-tunnel-under-the-river-scheldt",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "De Lijn tunnel status and city crossing information",
          "url": "https://www.delijn.be/en/content/tunnelrenovatie-metro-antwerpen/voetgangerstunnel/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Flemish roads authority renovation notices",
          "url": "https://wegenenverkeer.be/werken/sint-annatunnel/onderhoud-renovatiewerken",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "walk-into-kaohsiungs-restored-chouchai-wetland": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_observation",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://pwbweb.kcg.gov.tw/chouchaiwetlandpark/Home/BookingFAQ",
      "sources": [
        {
          "title": "Kaohsiung city wetland access FAQ",
          "url": "https://pwbweb.kcg.gov.tw/chouchaiwetlandpark/Home/BookingFAQ",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Kaohsiung tourism wetland listing",
          "url": "https://khh.travel/en/attractions/detail/369/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "walk-between-the-mineral-water-pavilions-in-sao-lourenco": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://circuitodasaguasmg.com.br/parque-das-aguas-sao-lourenco/",
      "sources": [
        {
          "title": "Experiencia Parque das Águas – São Lourenço – Circuito das Aguas",
          "url": "https://circuitodasaguasmg.com.br/parque-das-aguas-sao-lourenco/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Minas Gerais heritage register for Parque das Águas",
          "url": "https://www.mg.gov.br/iepha/bem/bem-tombado/sao-lourenco-parque-das-aguas-de-sao-lourenco",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "take-fukuokas-exterior-tube-slide-beside-the-baseball-dome": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://e-zofukuoka.com/zekkei-brothers/subezo/index.html",
      "sources": [
        {
          "title": "Sube-ZO operating notices and rider conditions",
          "url": "https://e-zofukuoka.com/zekkei-brothers/subezo/index.html",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "BOSS E・ZO official ticket instructions",
          "url": "https://e-zofukuoka.com/ticket/how/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Fukuoka city visitor directory entry",
          "url": "https://gofukuoka.jp/en/spots/detail/194696",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "BOSS E・ZO Fukuoka | Daily attraction hours",
          "url": "https://e-zofukuoka.com/schedule/",
          "note": "Daily opening schedule and the rooftop weather suspension notice."
        },
        {
          "title": "Oh Sadaharu Baseball Museum and 89 Park",
          "url": "https://e-zofukuoka.com/obm/",
          "note": "The indoor alternative for the Fukuoka day has separate tickets and opening hours."
        },
        {
          "title": "Fukuoka City Subway | Airport Line map",
          "url": "https://subway.city.fukuoka.lg.jp/eng/route/",
          "note": "The public transport link between the Hakata, Tojinmachi and Akasaka stops."
        }
      ]
    },
  ],
  "look-up-at-a-scientific-dataset-in-norrkoping": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://visualiseringscenter.se/en/wisdome/",
      "sources": [
        {
          "title": "WISDOME | Visualiseringscenter C",
          "url": "https://visualiseringscenter.se/en/wisdome/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Visualiseringscenter C - Visit Norrköping",
          "url": "https://visit.norrkoping.se/se-och-gora/museum-och-gallerier/museum-och-gallerier/visualiseringscenter-c",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "kanazawa-dt-suzuki-water-mirror": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.kanazawa-museum.jp/daisetz/english/facilities.html",
      "scope": "public_admission",
      "sources": [
        {
          "title": "D. T. Suzuki Museum, facilities",
          "url": "https://www.kanazawa-museum.jp/daisetz/english/facilities.html",
          "note": "The exhibition spaces, contemplative room and Water Mirror Garden."
        },
        {
          "title": "Visit Kanazawa",
          "url": "https://visitkanazawa.jp/en/spot/detail_10156.html",
          "note": "Municipal visitor information and local background."
        }
      ]
    },
  ],
  "draw-a-line-in-wax-at-yogyakartas-batik-museum": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://museumbatikyk.com/pelatihan-batik/",
      "sources": [
        {
          "title": "Pelatihan Batik - Museum Batik Yogyakarta",
          "url": "https://museumbatikyk.com/pelatihan-batik/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Batik Museum of Yogyakarta - Yogyakarta Tourism Portal",
          "url": "https://visitingjogja.jogjaprov.go.id/en/17619/batik-museum-of-yogyakarta/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "corning-shape-glass-at-the-museum": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://glassmaking.cmog.org/make-your-own-glass",
      "scope": "public_programme",
      "sources": [
        {
          "title": "Corning Museum of Glass, Make Your Own Glass",
          "url": "https://glassmaking.cmog.org/make-your-own-glass",
          "note": "Available procedures and the minimum age and handling rules for each."
        },
        {
          "title": "Corning Museum of Glass, plan your visit",
          "url": "https://visit.cmog.org/plan-your-visit",
          "note": "Hours, admission and campus practicalities."
        }
      ]
    },
  ],
  "compare-the-structure-of-two-indian-textiles-in-ahmedabad": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://calicomuseum.org/tour/tour-guidelines",
      "sources": [
        {
          "title": "Calico Museum public tour guidelines",
          "url": "https://calicomuseum.org/tour/tour-guidelines",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Calico Museum’s Chauk textile galleries",
          "url": "https://calicomuseum.org/tours/chauk",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Gujarat tourism visitor information",
          "url": "https://gujarattourism.com/central-zone/ahmedabad/calico-museum-of-textiles.html",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Met Open Access Gujarati patola reference object",
          "url": "https://www.metmuseum.org/art/collection/search/308007",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "book-a-short-sulphur-bath-under-tbilisis-brick-domes": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://chreliabano.ge/en",
      "sources": [
        {
          "title": "Chreli Abano room selection",
          "url": "https://chreliabano.ge/en",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Tbilisi sulphur baths, Georgia Travel",
          "url": "https://georgia.travel/tbilisi-sulfur-baths",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "change-light-and-sound-in-medellins-sala-abierta": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.parqueexplora.org/visitanos",
      "sources": [
        {
          "title": "Planea tu visita al Parque Explora | Horarios, tarifas y descuentos",
          "url": "https://www.parqueexplora.org/visitanos",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Parque Explora, Sala Abierta",
          "url": "https://www.parqueexplora.org/visitanos/sala-abierta",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "brussels-mim-listen-to-instruments": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.mim.be/en/visit-multimediaguide",
      "scope": "public_admission",
      "sources": [
        {
          "title": "Musical Instruments Museum, multimedia guide",
          "url": "https://www.mim.be/en/visit-multimediaguide",
          "note": "Audio equipment and listening along the visit."
        },
        {
          "title": "Musical Instruments Museum, practical information",
          "url": "https://www.mim.be/index.php/en/practical-information-0",
          "note": "Admission, opening and access."
        }
      ]
    },
  ],
  "auckland-sail-ted-ashby": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.maritimemuseum.co.nz/sailings/ted-ashby",
      "scope": "public_programme",
      "sources": [
        {
          "title": "New Zealand Maritime Museum, Ted Ashby",
          "url": "https://www.maritimemuseum.co.nz/sailings/ted-ashby",
          "note": "Public sailing, duration and access arrangements."
        },
        {
          "title": "Auckland Tourism, Ted Ashby Sailings",
          "url": "https://www.aucklandnz.com/events/all-events/ted-ashby-sailings",
          "note": "The sailing scow and the visitor experience."
        }
      ]
    },
  ],
  "walk-between-monumental-sculptures-in-the-middle-of-des-moines": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://desmoinesartcenter.org/visit/pappajohn-sculpture-park/",
      "sources": [
        {
          "title": "Pappajohn Sculpture Park | Des Moines Art Center",
          "url": "https://desmoinesartcenter.org/visit/pappajohn-sculpture-park/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Des Moines Art Center sculpture park visitor guide",
          "url": "https://desmoinesartcenter.org/wp-content/uploads/2025/04/Pappajohn-Sculpture-Park-Visitor-Guide.pdf",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "take-time-between-aachens-warm-mineral-pools": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://carolus-thermen.de/en/opening-hours/",
      "sources": [
        {
          "title": "Opening hours",
          "url": "https://carolus-thermen.de/en/opening-hours/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Aachen tourism Carolus Thermen listing",
          "url": "https://www.aachen-tourismus.de/en/aachen-entdecken/details/poi/carolus-thermen/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "swim-beside-the-atlantic-at-sea-point-pavilion": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.capetown.gov.za/explore-and-enjoy/see-all-city-facilities/our-recreational-facilities/swimming-pools/sea-point-swimming-pool/",
      "sources": [
        {
          "title": "Sea Point Swimming Pool | City of Cape Town",
          "url": "https://www.capetown.gov.za/explore-and-enjoy/see-all-city-facilities/our-recreational-facilities/swimming-pools/sea-point-swimming-pool/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Cape Town municipal pool directory",
          "url": "https://www.capetown.gov.za/explore-and-enjoy/see-all-city-facilities/our-recreational-facilities/swimming-pools/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "read-the-change-from-coastal-fynbos-to-mountain-shade-above-bettys-bay": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_observation",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.sanbi.org/gardens/harold-porter/visitor-information/information/",
      "sources": [
        {
          "title": "Information - SANBI",
          "url": "https://www.sanbi.org/gardens/harold-porter/visitor-information/information/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Harold Porter - SANBI",
          "url": "https://www.sanbi.org/gardens/harold-porter/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "hear-one-instrument-at-a-time-at-leipzigs-bach-museum": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.bachinleipzig.de/en/bach-museum/",
      "sources": [
        {
          "title": "Bach Museum - Bach in Leipzig",
          "url": "https://www.bachinleipzig.de/en/bach-museum/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Leipzig visitor authority Bach Museum listing",
          "url": "https://www.leipzig.travel/en/poi/bach-museum",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "fukuoka-follow-a-silk-thread-on-a-hakata-loom": [
    {
      "scope": "public_observation",
      "accessUrl": "https://hakatamachiya.com/news/opening-hours/",
      "reviewBy": "2027-01-08",
      "sources": [
        {
          "title": "Hakata Machiya Folk Museum | Demonstration schedule",
          "url": "https://hakatamachiya.com/news/opening-hours/",
          "note": "The museum’s Japanese calendar lists weaving slots, seasonal pauses and holiday closures."
        },
        {
          "title": "Hakata Machiya Folk Museum | Watching and trying Hakata-ori",
          "url": "https://hakatamachiya.com/experience/",
          "note": "Establishes the free drop-in viewing and the artisan’s discretion about a hands-on turn."
        },
        {
          "title": "Fukuoka City | Craft at the Hakata Machiya Folk Museum",
          "url": "https://yokanavi.com/features/86030",
          "note": "The city describes the former weaver’s house and the traditional crafts demonstrated there."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "fukuoka-eat-ramen-at-an-akasaka-yatai": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://yataikeiji.com/menu.html",
      "reviewBy": "2027-01-08",
      "sources": [
        {
          "title": "Yatai Keiji | Menu, location and opening notes",
          "url": "https://yataikeiji.com/menu.html",
          "note": "The stall’s own menu and Akasaka pitch, with a 19:00 start and weather caveats."
        },
        {
          "title": "Yatai Keiji | Yatai etiquette and money",
          "url": "https://yataikeiji.com/ruleguid.html",
          "note": "The operator’s advice about small parties, queues and carrying cash."
        },
        {
          "title": "Fukuoka City | How to enjoy yatai",
          "url": "https://gofukuoka.jp/yatai-howto.html",
          "note": "Official visitor guidance on ordering, available dishes, cash and walk-up seating."
        },
        {
          "title": "Fukuoka City | Yatai map",
          "url": "https://gofukuoka.jp/yatai/img/yataimap_eng.pdf",
          "note": "The city map identifies Keiji among the stalls around the city centre."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04"
    },
  ],
  "follow-jute-fibre-through-a-dundee-mill": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://visitdundee.com/things-to-do/verdant-works",
      "sources": [
        {
          "title": "Verdant Works | VisitDundee",
          "url": "https://visitdundee.com/things-to-do/verdant-works",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Dundee Heritage Trust visitor information",
          "url": "https://www.dundeeheritagetrust.co.uk/attraction/verdant-works/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "follow-a-memphis-soul-session-through-the-reconstruction-of-studio-a": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://staxmuseum.org/about-stax-museum/",
      "sources": [
        {
          "title": "Stax Museum hours, location and admission",
          "url": "https://staxmuseum.org/about-stax-museum/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Stax Museum collection and reconstructed Studio A",
          "url": "https://staxmuseum.org/museum/collection/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Memphis visitor authority museum listing",
          "url": "https://www.memphistravel.com/attractions-activities/stax-museum-american-soul-music",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "cut-a-simple-carved-motif-in-kamakura": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.city.kamakura.kanagawa.jp/shoukou/kamakuraboritaiken.html",
      "sources": [
        {
          "title": "鎌倉市／鎌倉彫の体験",
          "url": "https://www.city.kamakura.kanagawa.jp/shoukou/kamakuraboritaiken.html",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Kamakurabori-Kougeikan | Sightseeing | Kanagawa Sea Project | Feel SHONAN",
          "url": "https://www.pref.kanagawa.jp/osirase/0602/feelshonan/en/sightseeing/944/index.html",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "compare-the-outline-of-steam-and-maglev-in-nagoya": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://museum.jr-central.co.jp/en/",
      "sources": [
        {
          "title": "SCMAGLEV and Railway Park | Central Japan Railway Company",
          "url": "https://museum.jr-central.co.jp/en/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "SCMAGLEV and Railway Park | Visit Nagoya-Nagoya City Guide",
          "url": "https://www.nagoya-info.jp/en/spot/detail/16/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "beppu-takegawara-hot-sand-bath": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.city.beppu.oita.jp/seikatu/gaikokujinmuke/ei/detail7.html",
      "scope": "public_admission",
      "sources": [
        {
          "title": "City of Beppu, Takegawara Onsen",
          "url": "https://www.city.beppu.oita.jp/seikatu/gaikokujinmuke/ei/detail7.html",
          "note": "Ordinary and sand baths, how the sand bath works and visitor information."
        },
        {
          "title": "Japan National Tourism Organization, Takegawara Onsen",
          "url": "https://www.japan.travel/en/spot/389/",
          "note": "Location, bathhouse history and access."
        }
      ]
    },
  ],
  "bangkok-jay-fai-crab-omelette-wok": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_hospitality",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://guide.michelin.com/us/en/bangkok-region/bangkok/restaurant/jay-fai",
      "sources": [
        {
          "title": "Michelin listing and current visitor information for Jay Fai",
          "url": "https://guide.michelin.com/us/en/bangkok-region/bangkok/restaurant/jay-fai",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Time Out Bangkok reporting on the shophouse and visit format",
          "url": "https://www.timeout.com/bangkok/restaurants/10-dos-and-donts-when-at-jay-fai-as-recommended-by-locals",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "trace-the-glass-wall-around-brnos-onyx-living-room": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.vilatugendhat.cz/en/tour-and-tickets/",
      "sources": [
        {
          "title": "Tours and tickets - Vila Tugendhat",
          "url": "https://www.vilatugendhat.cz/en/tour-and-tickets/",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Villa Tugendhat | VisitCzechia",
          "url": "https://www.visitczechia.com/en-us/things-to-do/places/landmarks/unesco/c-brno-unesco-tugendhat-villa",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "swim-in-heated-salt-water-above-dunedins-st-clair-beach": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_admission",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.dunedin.govt.nz/community-facilities/swimming-pools/st-clair-pool",
      "sources": [
        {
          "title": "Dunedin City Council pool season, hours and access",
          "url": "https://www.dunedin.govt.nz/community-facilities/swimming-pools/st-clair-pool",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Dunedin visitor authority pool listing",
          "url": "https://www.dunedinnz.com/visit/see-and-do/tours/activities/st-clair-hot-salt-water-pool-_1",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "follow-a-cartoon-into-an-aubusson-tapestry": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2026-12-31",
      "accessUrl": "https://www.cite-tapisserie.fr/le-musee/expositions",
      "sources": [
        {
          "title": "Cité internationale de la tapisserie: exhibition calendar",
          "url": "https://www.cite-tapisserie.fr/le-musee/expositions",
          "note": "The Miyazaki listing ends on 31 December 2026. The separate Maingonnat exhibition runs into May."
        },
        {
          "title": "Aubusson: the Miyazaki works",
          "url": "https://www.cite-tapisserie.fr/fr/programmation/dark-turquoise/l-imaginaire-de-hayao-miyazaki-en-tapisserie-d-aubusson",
          "note": "The museum describes the series, a loan to Angers and the annual January closure."
        },
        {
          "title": "Cité: weaving Miyazaki",
          "url": "https://www.cite-tapisserie.fr/le-musee/les-aventures-tissees/l-imaginaire-de-hayao-miyazaki",
          "note": "Film stills, weaving workshops and the progress of the six commissions."
        },
        {
          "title": "Cité: visitor information",
          "url": "https://www.cite-tapisserie.fr/en/vous-etes/visiteur",
          "note": "Winter hours, midday break and weekly closure."
        }
      ]
    },
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2026-12-31",
      "accessUrl": "https://www.cite-tapisserie.fr/fr/programmation/exposition/l-imaginaire-de-hayao-miyazaki-en-tapisserie-d-aubusson",
      "sources": [
        {
          "title": "Miyazaki exhibition dates",
          "url": "https://www.cite-tapisserie.fr/fr/programmation/exposition/l-imaginaire-de-hayao-miyazaki-en-tapisserie-d-aubusson",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Temporary-gallery closure notice",
          "url": "https://www.cite-tapisserie.fr/fr/programmation/a-la-cite/exposition-en-cours-de-montage-1",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Official tapestry project and techniques",
          "url": "https://www.cite-tapisserie.fr/le-musee/les-aventures-tissees/l-imaginaire-de-hayao-miyazaki",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Cité visitor information",
          "url": "https://www.cite-tapisserie.fr/en/vous-etes/visiteur",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "see-singapore-at-the-scale-of-a-model": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-24",
      "reviewBy": "2026-12-23",
      "accessUrl": "https://www.ura.gov.sg/get-involved/singapore-city-gallery/visit/",
      "sources": [
        {
          "title": "URA: Singapore City Gallery visit",
          "url": "https://www.ura.gov.sg/get-involved/singapore-city-gallery/visit/",
          "note": "Current opening, free admission, group and accessibility information."
        },
        {
          "title": "URA: Singapore City Gallery",
          "url": "https://www.ura.gov.sg/get-involved/singapore-city-gallery/",
          "note": "Exhibition context and city-model photograph. Projection times are not treated as opening hours."
        }
      ]
    },
  ],
  "hear-a-pipe-organ-inside-a-tokyo-buddhist-temple": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2026-12-25",
      "accessUrl": "https://tsukijihongwanji.jp/assets/pdf/2026-11event.jpg",
      "sources": [
        {
          "title": "Tsukiji Hongwanji: November and December calendar",
          "url": "https://tsukijihongwanji.jp/assets/pdf/2026-11event.jpg",
          "note": "The lower table lists the lunchtime pipe organ concert under 25 December at 12:10."
        },
        {
          "title": "Daily Hack: Tsukiji Hongwanji in December",
          "url": "https://daily-hack.fieldbeside.com/posts/tsukiji-hongwanji-december-2026/",
          "note": "Japanese guide to the temple calendar. Entry details from the November performance may change."
        },
        {
          "title": "Tsukiji Hongwanji: concert format",
          "url": "https://tsukijihongwanji.jp/enjoy/lunchtime-concert/",
          "note": "Background on the main hall and opening talk. The programme page has intermittent restrictions. Use the dated calendar for December."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://tsukijihongwanji.jp/enjoy/lunchtime-concert/",
      "sources": [
        {
          "title": "Tsukiji Hongwanji: current pipe-organ concert programme",
          "url": "https://tsukijihongwanji.jp/enjoy/lunchtime-concert/",
          "note": "Current replacement-organ history, 12:10 talk, 12:20 music, no application and the October 2026 to March 2027 schedule image."
        },
        {
          "title": "Tsukiji Hongwanji: global visitor guide",
          "url": "https://tsukijihongwanji.jp/global/guide/",
          "note": "Working Buddhist temple and visitor context. Older organ specifications are not used for the replacement instrument."
        }
      ]
    },
  ],
  "antwerp-de-koninck-bolleke-brewery": [
    {
      "reviewBy": "2027-01-16",
      "scope": "public_admission",
      "accessUrl": "https://www.dekoninck.be/en/interactive-tour",
      "sources": [
        {
          "title": "De Koninck: interactive brewery tour",
          "url": "https://www.dekoninck.be/en/interactive-tour",
          "note": "Ticket calendar, hours, wheelchair access and tasting format."
        },
        {
          "title": "De Koninck: December and January changes",
          "url": "https://www.dekoninck.be/en/news/aangepaste-openingsuren-en-sluitingsdagen-in-december-en-januari",
          "note": "The brewery lists full closures and an early last admission on 15 January. Confirm the two December early finishes directly."
        },
        {
          "title": "De Koninck: Bolleke",
          "url": "https://www.dekoninck.be/en/beers/bolleke",
          "note": "The Antwerp amber beer and its namesake rounded glass."
        },
        {
          "title": "Visit Antwerp: city brewery",
          "url": "https://visit.antwerpen.be/info/stadsbrouwerij-de-koninck",
          "note": "Municipal visitor information in Dutch, including local context, visit duration and location."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    },
    {
      "scope": "public_admission",
      "accessUrl": "https://www.dekoninck.be/en/interactive-tour",
      "sources": [
        {
          "title": "De Koninck: interactive brewery tour",
          "url": "https://www.dekoninck.be/en/interactive-tour",
          "note": "Ticket calendar, hours, wheelchair access and tasting format."
        },
        {
          "title": "De Koninck: Bolleke",
          "url": "https://www.dekoninck.be/en/beers/bolleke",
          "note": "The Antwerp amber beer and its namesake rounded glass."
        },
        {
          "title": "Visit Antwerp: city brewery",
          "url": "https://visit.antwerpen.be/info/stadsbrouwerij-de-koninck",
          "note": "Municipal visitor information in Dutch, including local context, visit duration and location."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2026-12-23"
    },
  ],
  "antwerp-red-star-line-follow-a-passenger": [
    {
      "scope": "public_admission",
      "accessUrl": "https://redstarline.be/en/plan-your-visit",
      "sources": [
        {
          "title": "Red Star Line Museum: plan your visit",
          "url": "https://redstarline.be/en/plan-your-visit",
          "note": "Visitor access and accessibility information."
        },
        {
          "title": "Red Star Line Museum: opening and directions",
          "url": "https://redstarline.be/en/page/how-and-when-get-here",
          "note": "Weekly opening, holiday exceptions and access to the Eilandje waterfront."
        },
        {
          "title": "Red Star Line Museum: timed tickets",
          "url": "https://redstarline.be/en/page/buying-online-tickets-time-blocks-faq",
          "note": "Timed entry, online and counter purchases."
        },
        {
          "title": "Red Star Line Museum: the historic buildings",
          "url": "https://redstarline.be/en/page/historical-and-contemporary",
          "note": "What happened in the buildings and how they were adapted for the museum."
        },
        {
          "title": "Red Star Line Museum: visiting the exhibition",
          "url": "https://redstarline.be/en/page/museum",
          "note": "Exhibition texts and visitor formats."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2026-12-23"
    },
  ],
  "bath-herschel-garden-uranus": [
    {
      "reviewBy": "2027-01-03",
      "scope": "public_admission",
      "accessUrl": "https://herschelmuseum.org.uk/visit/",
      "sources": [
        {
          "title": "Herschel Museum of Astronomy: visit",
          "url": "https://herschelmuseum.org.uk/visit/",
          "note": "Current seasonal hours, admissions and access information for the townhouse."
        },
        {
          "title": "Herschel Museum of Astronomy: explore the museum",
          "url": "https://herschelmuseum.org.uk/about/explore/",
          "note": "Workshop, garden and telescope replica."
        },
        {
          "title": "Visit Bath: Herschel Museum of Astronomy",
          "url": "https://www.visitbath.co.uk/things-to-do/herschel-museum-of-astronomy-p26431",
          "note": "Local visitor listing and context for the Herschels’ house."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    },
    {
      "scope": "public_admission",
      "accessUrl": "https://herschelmuseum.org.uk/visit/",
      "sources": [
        {
          "title": "Herschel Museum of Astronomy: visit",
          "url": "https://herschelmuseum.org.uk/visit/",
          "note": "Current seasonal hours, admissions and access information for the townhouse."
        },
        {
          "title": "Herschel Museum of Astronomy: explore the museum",
          "url": "https://herschelmuseum.org.uk/about/explore/",
          "note": "Workshop, garden and telescope replica."
        },
        {
          "title": "Visit Bath: Herschel Museum of Astronomy",
          "url": "https://www.visitbath.co.uk/things-to-do/herschel-museum-of-astronomy-p26431",
          "note": "Local visitor listing and context for the Herschels’ house."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2026-12-23"
    },
  ],
  "bath-roman-baths-follow-the-spring": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.romanbaths.co.uk/visit",
      "sources": [
        {
          "title": "The Roman Baths: visit",
          "url": "https://www.romanbaths.co.uk/visit",
          "note": "Timed tickets, visitor entrance and opening details."
        },
        {
          "title": "The Roman Baths: walkthrough",
          "url": "https://www.romanbaths.co.uk/walkthrough",
          "note": "The Sacred Spring, the Great Bath and the spring overflow."
        },
        {
          "title": "The Roman Baths: accessibility",
          "url": "https://www.romanbaths.co.uk/accessibility",
          "note": "Lift routes and access limits on the historic site."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2026-12-23"
    },
  ],
  "build-a-scent-one-decision-at-a-time": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-25",
      "reviewBy": "2026-12-24",
      "accessUrl": "https://www.galimard.com/produit/atelier-de-creation-de-parfum-a-grasse-particuliers-2",
      "sources": [
        {
          "title": "Galimard: individual creation in Grasse",
          "url": "https://www.galimard.com/produit/atelier-de-creation-de-parfum-a-grasse-particuliers-2",
          "note": "Current French booking details, studio address, age, duration, language choices and included bottle."
        },
        {
          "title": "Galimard: Studio des Fragrances",
          "url": "https://www.galimard.com/en/studio-des-fragrances",
          "note": "Studio context and actual creation-workshop photograph. Current French booking terms control."
        }
      ]
    },
  ],
  "build-the-curry-before-the-wok": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-24",
      "reviewBy": "2026-12-23",
      "accessUrl": "https://sompongthaicookingschool.com/mor-af",
      "sources": [
        {
          "title": "Sompong: morning class",
          "url": "https://sompongthaicookingschool.com/mor-af",
          "note": "Morning schedule, market visit and class format."
        },
        {
          "title": "Sompong: Morning Popular Menu",
          "url": "https://sompongthaicookingschool.com/morning-popular-1",
          "note": "Current dish rotation and curry-paste programme. Distinct from the Favourite Menu."
        },
        {
          "title": "Sompong: school and location",
          "url": "https://sompongthaicookingschool.com/home",
          "note": "Public school address, individual stations, teaching sequence and photograph source."
        }
      ]
    },
  ],
  "choose-the-curries-for-a-penang-nasi-kandar": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-27",
      "reviewBy": "2026-12-26",
      "accessUrl": "https://gtwhi.com.my/hameediyah-restaurant-sdn-bhd/",
      "sources": [
        {
          "title": "George Town World Heritage Incorporated: Hameediyah",
          "url": "https://gtwhi.com.my/hameediyah-restaurant-sdn-bhd/",
          "note": "Specific heritage-business record. Other business cards on the page must not be mistaken for this restaurant's details."
        },
        {
          "title": "Penang Global Tourism: street-food guide",
          "url": "https://mypenang.gov.my/uploads/downloads/SFA_Penang-Street-Food_V04Sep24-EN.pdf",
          "note": "Official destination corroboration. Published hours are not a same-day confirmation."
        }
      ]
    },
  ],
  "cross-the-river-under-bizkaias-suspended-bridge": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-28",
      "reviewBy": "2026-12-27",
      "accessUrl": "https://puente-colgante.com/tarifas-y-horarios/",
      "sources": [
        {
          "title": "Puente Bizkaia: gondola and walkway service",
          "url": "https://puente-colgante.com/tarifas-y-horarios/",
          "note": "Primary service distinction and operational notices."
        },
        {
          "title": "Getxo: visit the Bizkaia Bridge",
          "url": "https://www.getxo.eus/es/turismo/que-hacer/puente-bizkaia",
          "note": "Municipal account of the crossing, location and World Heritage date."
        }
      ]
    },
  ],
  "cross-valencias-lagoon-at-the-speed-of-a-boat": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-27",
      "reviewBy": "2026-12-26",
      "accessUrl": "https://eltiopastilla.com/en/albufera-boat-trip/",
      "sources": [
        {
          "title": "El Tío Pastilla: regular Albufera boat trip",
          "url": "https://eltiopastilla.com/en/albufera-boat-trip/",
          "note": "Primary duration and visitor programme. Distinct from the sunset and meal options."
        },
        {
          "title": "Visit Valencia: Albufera Natural Park",
          "url": "https://www.visitvalencia.com/en/what-to-see-valencia/albufera-natural-park",
          "note": "Official destination context for the protected lagoon and surrounding landscape."
        }
      ]
    },
  ],
  "cut-a-line-that-catches-the-light": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-24",
      "reviewBy": "2026-12-23",
      "accessUrl": "https://en.sokichi-workshop.com/90min",
      "sources": [
        {
          "title": "Sokichi: ninety-minute workshop",
          "url": "https://en.sokichi-workshop.com/90min",
          "note": "Direct introductory workshop format and reservation route."
        },
        {
          "title": "Sokichi: class flow",
          "url": "https://en.sokichi-workshop.com/flow",
          "note": "Practice, pattern, cutting and same-day packing sequence."
        },
        {
          "title": "Sokichi: visitor information",
          "url": "https://en.sokichi-workshop.com/",
          "note": "Age range, cash instruction, location and equipment preparation."
        },
        {
          "title": "GO TOKYO: Sokichi workshop",
          "url": "https://www.gotokyo.org/en/workshop/sd016/index.html",
          "note": "Official destination corroboration. Direct provider instructions take precedence where payment details differ."
        }
      ]
    },
  ],
  "find-a-quieter-naples-between-the-painted-tiles": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-28",
      "reviewBy": "2026-12-27",
      "accessUrl": "https://www.monasterodisantachiara.it/orari/",
      "sources": [
        {
          "title": "Santa Chiara: opening and tickets",
          "url": "https://www.monasterodisantachiara.it/orari/",
          "note": "On-site ticketing and earlier published closing times."
        },
        {
          "title": "Santa Chiara: majolica cloister",
          "url": "https://www.monasterodisantachiara.it/chiostro-maiolicato/",
          "note": "Architectural and ceramic context."
        },
        {
          "title": "Santa Chiara: visitor FAQ",
          "url": "https://www.monasterodisantachiara.it/faq/",
          "note": "Visit scope and duration. Closing times conflict with the opening page."
        }
      ]
    },
  ],
  "float-above-zurichs-former-brewery": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-07",
      "reviewBy": "2026-12-30",
      "accessUrl": "https://www.aquaspa.ch/en/huerlimannbad-zuerich/offer/thermal-bath/",
      "sources": [
        {
          "title": "Hürlimannbad Zürich: thermal bath",
          "url": "https://www.aquaspa.ch/en/huerlimannbad-zuerich/offer/thermal-bath/",
          "note": "Standard thermal-bath offer and rooftop setting, separate from treatment packages."
        },
        {
          "title": "Hürlimannbad Zürich: good to know",
          "url": "https://www.aquaspa.ch/en/huerlimannbad-zuerich/plan-your-visit/good-to-know/",
          "note": "Swimwear, behaviour, child-access window and practical restrictions."
        }
      ]
    },
  ],
  "follow-bangkok-at-the-width-of-a-bicycle": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-24",
      "reviewBy": "2026-12-23",
      "accessUrl": "https://www.covankessel.com/bangkok/co-classical-3-hour-bicycle-tour",
      "sources": [
        {
          "title": "Co van Kessel: Co Classical",
          "url": "https://www.covankessel.com/bangkok/co-classical-3-hour-bicycle-tour",
          "note": "Exact three-hour route, departures, distance, inclusions and public booking."
        },
        {
          "title": "Co van Kessel: tour formats",
          "url": "https://www.covankessel.com/our-tours",
          "note": "Distinguishes Co Classical from longer bicycle-and-boat programmes."
        }
      ]
    },
  ],
  "follow-books-and-sunlight-up-pragues-klementinum": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-31",
      "accessUrl": "https://www.nkp.cz/en/events/astronomical-tower-and-baroque-library",
      "sources": [
        {
          "title": "National Library: Astronomical Tower and Baroque Library",
          "url": "https://www.nkp.cz/en/events/astronomical-tower-and-baroque-library",
          "note": "Official public-tour route and operator link."
        },
        {
          "title": "National Library: Czech visitor details",
          "url": "https://www.nkp.cz/program-akci/astronomicka-vez-a-barokni-knihovna",
          "note": "Primary detail on the 172 stairs, lack of lift and library access boundary."
        },
        {
          "title": "Prague City Tourism: Klementinum",
          "url": "https://praguecitytourism.com/care-for-cultural-heritage-and-operation-of-important-monuments/clementinum-astronomical-tower-and-baroque-library/",
          "note": "Operator description of the library viewpoint, Meridian Hall and tower."
        }
      ]
    },
  ],
  "follow-cacao-from-the-museum-to-the-cup": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-24",
      "reviewBy": "2026-12-23",
      "accessUrl": "https://www.mucho.org.mx/horarios-y-costos.html",
      "sources": [
        {
          "title": "MUCHO: hours and admission",
          "url": "https://www.mucho.org.mx/horarios-y-costos.html",
          "note": "Direct current museum, guided-visit and chocolatería-cafetería access information."
        },
        {
          "title": "MUCHO: visitor experience",
          "url": "https://en.mucho.org.mx/experience-mucho.html",
          "note": "Museum approach and retail offering. No automatic workshop or tasting inclusion inferred."
        },
        {
          "title": "Mexico City tourism: MUCHO",
          "url": "https://mexicocity.cdmx.gob.mx/venues/mundo-chocolate-mucho/?lang=en",
          "note": "Official destination context, address and documentary photograph."
        }
      ]
    },
  ],
  "follow-hong-kongs-coast-from-dragons-back": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-27",
      "reviewBy": "2026-12-26",
      "accessUrl": "https://www.roundislandtrail.gov.hk/en/exploring-the-trail/route-suggestions/hong-kong-trail-section-8-to-tei-wan-to-tai-long-wan",
      "sources": [
        {
          "title": "Hong Kong Round Island Trail: Section 8",
          "url": "https://www.roundislandtrail.gov.hk/en/exploring-the-trail/route-suggestions/hong-kong-trail-section-8-to-tei-wan-to-tai-long-wan",
          "note": "Government route description and endpoints. Conditions remain weather-dependent."
        },
        {
          "title": "Hong Kong Tourism Board: Dragon's Back",
          "url": "https://www.discoverhongkong.com/eng/place-to-go/travel.guide-dragon-s-back.html",
          "note": "Official indexed route, moderate grade and access. Direct automated access was restricted."
        }
      ]
    },
  ],
  "follow-the-mung-bean-to-the-hot-pan": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-25",
      "reviewBy": "2026-12-24",
      "accessUrl": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=194106",
      "sources": [
        {
          "title": "VISITKOREA: Soonheenae Bindaetteok",
          "url": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=194106",
          "note": "National tourism listing for the counter, mung-bean preparation, ingredients, address and hours."
        },
        {
          "title": "Visit Seoul: Gwangjang Market",
          "url": "https://english.visitseoul.net/PalaceArea/Gwangjang-Market/ENP000286",
          "note": "Market context, public food-alley access and transport. General market hours are not every stall's hours."
        }
      ]
    },
  ],
  "give-a-glass-bauble-its-first-breath-in-woolwich": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-28",
      "reviewBy": "2026-12-27",
      "accessUrl": "https://gather.glass/products/blow-your-own-bauble-class",
      "sources": [
        {
          "title": "Gather: blow your own bauble",
          "url": "https://gather.glass/products/blow-your-own-bauble-class",
          "note": "Specific public product and detailed studio FAQ. Date availability remains subject to booking."
        },
        {
          "title": "Gather: studio and current workshops",
          "url": "https://gather.glass/",
          "note": "Primary business identity and current workshop navigation, not independent quality evidence."
        }
      ]
    },
  ],
  "give-a-hamburg-afternoon-to-a-garden-path": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-27",
      "reviewBy": "2026-12-26",
      "accessUrl": "https://www.bghamburg.de/der-garten/besucherinformationen",
      "sources": [
        {
          "title": "Loki-Schmidt-Garten: visitor information",
          "url": "https://www.bghamburg.de/der-garten/besucherinformationen",
          "note": "Primary seasonal hours, weather closures and correct entrance."
        },
        {
          "title": "Hamburg City: Loki-Schmidt-Garten",
          "url": "https://www.hamburg.de/politik-und-verwaltung/behoerden/bukea/themen/hamburgs-gruen/parkanlagen/loki-schmidt-garten-238236",
          "note": "Municipal context for the university's outdoor botanical garden."
        }
      ]
    },
  ],
  "give-baden-three-hours-of-warm-water": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-25",
      "reviewBy": "2026-12-24",
      "accessUrl": "https://www.fortyseven.ch/en/pricing",
      "sources": [
        {
          "title": "FORTYSEVEN: admission and pricing",
          "url": "https://www.fortyseven.ch/en/pricing",
          "note": "Time-based entry, inclusions and age conditions. Prices vary by ticket."
        },
        {
          "title": "FORTYSEVEN: house rules",
          "url": "https://www.fortyseven.ch/en/hausordnung",
          "note": "Bathing, supervision, clothing, sauna and conduct boundaries."
        },
        {
          "title": "FORTYSEVEN: visit and contact",
          "url": "https://www.fortyseven.ch/en/contact",
          "note": "Location, accessibility information and current arrival details."
        }
      ]
    },
  ],
  "give-delft-blue-a-line-of-your-own": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-25",
      "reviewBy": "2026-12-24",
      "accessUrl": "https://museum.royaldelft.com/en/activities/painting-workshop/",
      "sources": [
        {
          "title": "Royal Delft Museum: painting workshop",
          "url": "https://museum.royaldelft.com/en/activities/painting-workshop/",
          "note": "Current individual tile workshop, age, booking and shipping conditions."
        },
        {
          "title": "InDelft: painting Delft blue",
          "url": "https://www.indelft.nl/nl/uitagenda/uitagenda-delft/3701544212/schilderworkshop-delfts-blauw",
          "note": "Destination context and documentary workshop photographs. Dated listing is not evidence of current availability."
        }
      ]
    },
  ],
  "give-kyoto-one-unhurried-pond-loop": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-07",
      "reviewBy": "2026-12-30",
      "accessUrl": "https://www.higashihonganji.or.jp/about/guide/shoseien/guide/",
      "sources": [
        {
          "title": "Higashi Honganji: Shōsei-en admission",
          "url": "https://www.higashihonganji.or.jp/about/guide/shoseien/guide/",
          "note": "Official Japanese hours, ordinary garden scope and visitor restrictions."
        },
        {
          "title": "Japan Tourism Agency: Shōsei-en interpretation",
          "url": "https://www.mlit.go.jp/tagengo-db/en/R3-00090.html",
          "note": "Historical garden context, separate from today's operational information."
        }
      ]
    },
  ],
  "give-tokyo-an-hour-at-the-bathhouse": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-24",
      "reviewBy": "2026-12-23",
      "accessUrl": "https://haginoyu.jp/",
      "sources": [
        {
          "title": "Hagino-yu: current notices",
          "url": "https://haginoyu.jp/",
          "note": "Direct current bathhouse notices and closure changes."
        },
        {
          "title": "Hagino-yu: admission and extras",
          "url": "https://haginoyu.jp/fee/",
          "note": "Admission, sauna and rental distinctions."
        },
        {
          "title": "Taito bathhouse association: Hagino-yu",
          "url": "https://www.taitosento.com/haginoyu/",
          "note": "Association corroboration of location, opening blocks and regular closing day."
        }
      ]
    },
  ],
  "hear-hanoi-answer-in-jazz": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-27",
      "reviewBy": "2026-12-26",
      "accessUrl": "https://minhjazzvietnam.com/",
      "sources": [
        {
          "title": "Bình Minh Jazz Club: official programme and reservation",
          "url": "https://minhjazzvietnam.com/",
          "note": "Direct primary check of current evening hours, address and cover charge. Old quoted no-cover text is excluded."
        },
        {
          "title": "ArrivalGuides: Bình Minh Jazz Club",
          "url": "https://www.arrivalguides.com/en/Travelguide/HANOI/barsandnightlife/binh-minh-s-jazz-club-111363",
          "note": "Additional public-venue corroboration. Operator information takes priority for current practical details."
        }
      ]
    },
  ],
  "hear-seoul-change-tempo-on-a-saturday": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-24",
      "reviewBy": "2026-12-23",
      "accessUrl": "https://www.gugak.go.kr/site/program/performance/detail?menuid=002002001&performance_id=37012",
      "sources": [
        {
          "title": "National Gugak Center: 2026 Saturday series",
          "url": "https://www.gugak.go.kr/site/program/performance/detail?menuid=002002001&performance_id=37012",
          "note": "Direct 2026 programme, Umyeondang venue, schedule and booking conditions."
        },
        {
          "title": "Visit Korea: Saturday Gugak Concert",
          "url": "https://english.visitkorea.or.kr/svc/sp/kperformance/contentsView.do?dataSetId=92&menuSn=894&vcontsId=104077",
          "note": "Official destination corroboration of format, approximate duration, age and documentary programme imagery."
        }
      ]
    },
  ],
  "hear-viennas-musical-life-beyond-the-concert-hall": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-27",
      "reviewBy": "2026-12-26",
      "accessUrl": "https://www.porgy.at/en/events/upcoming",
      "sources": [
        {
          "title": "Porgy & Bess: upcoming events",
          "url": "https://www.porgy.at/en/events/upcoming",
          "note": "Current dated live programme, distinct from stream and replay listings."
        },
        {
          "title": "Porgy & Bess: visitor FAQ",
          "url": "https://www.porgy.at/en/page/faq/",
          "note": "Seating, limited wheelchair spaces, age conditions, cloakroom and recording prohibition."
        },
        {
          "title": "Vienna tourism: Porgy & Bess",
          "url": "https://www.wien.info/en/dine-drink/bars-clubs/live-locations/porgy-bess-355534",
          "note": "Destination context for the current Riemergasse venue."
        }
      ]
    },
  ],
  "leave-bangkoks-hurry-at-the-edge-of-a-wetland": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-28",
      "reviewBy": "2026-12-27",
      "accessUrl": "https://greener.bangkok.go.th/park/benjakitti-park/",
      "sources": [
        {
          "title": "Greener Bangkok: Benjakitti Park",
          "url": "https://greener.bangkok.go.th/park/benjakitti-park/",
          "note": "BMA park routes and current opening. Direct automated retrieval was blocked, with the indexed official page available."
        },
        {
          "title": "Bangkok Learning City: Benjakitti",
          "url": "https://learning.bangkok.go.th/location/loca_0264/",
          "note": "Official location and daily 04:30 to 22:00 corroboration."
        }
      ]
    },
  ],
  "leave-room-between-rotoruas-warm-pools": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-24",
      "reviewBy": "2026-12-23",
      "accessUrl": "https://www.polynesianspa.co.nz/bathing/pavilion-pools/",
      "sources": [
        {
          "title": "Polynesian Spa: Pavilion Pools",
          "url": "https://www.polynesianspa.co.nz/bathing/pavilion-pools/",
          "note": "Exact public pool offer, age boundary and documentary photograph."
        },
        {
          "title": "Polynesian Spa: practical questions",
          "url": "https://www.polynesianspa.co.nz/faqs/",
          "note": "Bathing guidance, equipment and distinctions from other admission types."
        }
      ]
    },
  ],
  "let-a-garden-guide-change-what-you-notice": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-24",
      "reviewBy": "2026-12-23",
      "accessUrl": "https://www.sanbi.org/gardens/kirstenboch/visitor-information/guided-tours/",
      "sources": [
        {
          "title": "SANBI: Kirstenbosch guided tours",
          "url": "https://www.sanbi.org/gardens/kirstenboch/visitor-information/guided-tours/",
          "note": "Exact schedule, exclusions, capacity, fee distinction and terrain boundary."
        },
        {
          "title": "SANBI: Kirstenbosch seasons",
          "url": "https://www.sanbi.org/gardens/kirstenboch/garden-information/seasons/",
          "note": "Seasonal garden context, not a live flowering or weather guarantee."
        }
      ]
    },
  ],
  "let-a-hundred-second-ride-redraw-zurich": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-28",
      "reviewBy": "2026-12-27",
      "accessUrl": "https://www.polybahn.ch/en/",
      "sources": [
        {
          "title": "UBS Polybahn: timetable and maintenance",
          "url": "https://www.polybahn.ch/en/",
          "note": "Current operating calendar and primary service information."
        },
        {
          "title": "UBS Polybahn: fares and access",
          "url": "https://www.polybahn.ch/",
          "note": "Zone 110 inclusion and explicit non-barrier-free warning."
        },
        {
          "title": "City of Zürich VBZ: Polybahn",
          "url": "https://www.stadt-zuerich.ch/vbz/de/die-vbz/fahrzeuge/bahnen/ubs-polybahn.html",
          "note": "Transport authority history and approximately 100-second ride."
        }
      ]
    },
  ],
  "let-a-tokyo-dinner-take-shape-on-the-griddle": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-28",
      "reviewBy": "2026-12-27",
      "accessUrl": "https://monja.gr.jp/stores/",
      "sources": [
        {
          "title": "Tsukishima Monja Association: restaurant directory",
          "url": "https://monja.gr.jp/stores/",
          "note": "Primary shop directory. Confirm the chosen branch directly."
        },
        {
          "title": "GO TOKYO: Tsukishima Monja Street",
          "url": "https://www.gotokyo.org/en/spot/85/index.html",
          "note": "Official destination account of the district and cooking method."
        }
      ]
    },
  ],
  "look-for-the-life-too-small-to-see": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-25",
      "reviewBy": "2026-12-24",
      "accessUrl": "https://www.artis.nl/en/artis-micropia",
      "sources": [
        {
          "title": "ARTIS: Micropia",
          "url": "https://www.artis.nl/en/artis-micropia",
          "note": "Microbe museum, visitor experience, recommended age, opening hours and laboratory talks."
        },
        {
          "title": "ARTIS: Micropia tickets",
          "url": "https://dagtickets.artis.nl/kaartjes-kopen/micropia",
          "note": "Separate Micropia ticket route. No zoo admission or talk language is assumed."
        }
      ]
    },
  ],
  "make-a-lunch-you-cannot-eat": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-25",
      "reviewBy": "2026-12-24",
      "accessUrl": "https://www.ganso-sample.com/en/shop/kappabashi/experience/",
      "sources": [
        {
          "title": "Ganso Sample-ya: Kappabashi experience",
          "url": "https://www.ganso-sample.com/en/shop/kappabashi/experience/",
          "note": "Format, duration, age, safety, language limits and recording rules."
        },
        {
          "title": "Ganso Sample-ya: current experience menu",
          "url": "https://www.ganso-sample.com/experience/",
          "note": "Japanese programme and booking options. Special menus are not silently substituted for the standard session."
        }
      ]
    },
  ],
  "make-the-cover-before-filling-the-pages": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-07",
      "reviewBy": "2026-12-30",
      "accessUrl": "https://scuoladelcuoio.it/en/content/8-workshops",
      "sources": [
        {
          "title": "Scuola del Cuoio: workshops",
          "url": "https://scuoladelcuoio.it/en/content/8-workshops",
          "note": "Exact three-hour format, finished object, minimum age and direct reservations."
        },
        {
          "title": "Scuola del Cuoio: history",
          "url": "https://scuoladelcuoio.it/en/content/4-our-history",
          "note": "School and Santa Croce context, not independent assessment of the visitor class."
        }
      ]
    },
  ],
  "matsuyama-botchan-train-to-dogo": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.iyotetsu.co.jp/botchan/",
      "sources": [
        {
          "title": "Iyotetsu: Botchan service and boarding",
          "url": "https://www.iyotetsu.co.jp/botchan/",
          "note": "Current Japanese-language timetable, direction, capacity and ticket rules."
        },
        {
          "title": "Iyotetsu: English passenger information",
          "url": "https://www.iyotetsu.co.jp/global/en/",
          "note": "English information on the heritage train and regular city tram services."
        },
        {
          "title": "Matsuyama tourism office: Botchan train",
          "url": "https://matsuyama-sightseeing.com/spot/17-2/",
          "note": "The city’s account of the replica and the original railway."
        },
        {
          "title": "Matsuyama tourism office: local lunch dishes",
          "url": "https://matsuyama-sightseeing.com/topics/adult_trip/",
          "note": "The city’s description of Matsuyama-style nabeyaki udon in the central shopping district."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2026-12-23"
    },
  ],
  "matsuyama-castle-follow-the-gates": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.matsuyamajo.jp/en/guide.html",
      "sources": [
        {
          "title": "Matsuyama Castle: opening and fees",
          "url": "https://www.matsuyamajo.jp/en/guide.html",
          "note": "Separate admissions, seasonal last entry, chairlift restrictions and operating hours."
        },
        {
          "title": "Matsuyama Castle: visitor map and brochure",
          "url": "https://www.matsuyamajo.jp/assets/files/pamphlet-en.pdf",
          "note": "Approach from the ropeway and the gates around the keep."
        },
        {
          "title": "Matsuyama Castle: current notices",
          "url": "https://www.matsuyamajo.jp/info/post-58.html",
          "note": "The operator’s ropeway and chairlift status in Japanese."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2026-12-23"
    },
  ],
  "meet-baths-warm-water-under-open-sky": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-25",
      "reviewBy": "2026-12-24",
      "accessUrl": "https://www.thermaebathspa.com/spa-sessions-new-royal-bath",
      "sources": [
        {
          "title": "Thermae Bath Spa: New Royal Bath sessions",
          "url": "https://www.thermaebathspa.com/spa-sessions-new-royal-bath",
          "note": "Thermae Welcome booking, the two-hour format and the rooftop and indoor pools."
        },
        {
          "title": "Thermae Bath Spa: visitor questions",
          "url": "https://www.thermaebathspa.com/news-info/FAQs",
          "note": "Main-spa age, booking, bathing rules and practical restrictions."
        },
        {
          "title": "Thermae Bath Spa: current spa experience",
          "url": "https://www.thermaebathspa.com/",
          "note": "Thermae Welcome, modern pools and separate treatment offering."
        }
      ]
    },
  ],
  "paint-a-buenos-aires-line-in-fileteado": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-27",
      "reviewBy": "2026-12-26",
      "accessUrl": "https://fileteadoporteno.com/clases-y-cursos-de-fileteado-porteno/",
      "sources": [
        {
          "title": "Fileteado Porteño: introductory classes",
          "url": "https://fileteadoporteno.com/clases-y-cursos-de-fileteado-porteno/",
          "note": "Primary two-hour visitor programme, separate from the longer course."
        },
        {
          "title": "UNESCO: filete porteño of Buenos Aires",
          "url": "https://ich.unesco.org/es/RL/el-filete-porteno-de-buenos-aires-una-tecnica-pictorica-tradicional-01069",
          "note": "Heritage, transmission and women practitioners. Recognition of the practice is not endorsement of this class."
        },
        {
          "title": "Argentina Culture: fileteado history",
          "url": "https://www.argentina.gob.ar/noticias/se-inauguro-en-tecnopolis-el-11o-encuentro-anual-de-fileteadores",
          "note": "Historical context only. The older event in this article is not presented as a current visitor programme."
        }
      ]
    },
  ],
  "paint-a-talavera-piece-in-puebla": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-07",
      "reviewBy": "2026-12-30",
      "accessUrl": "https://www.uriarte-online.com.mx/tour/producto/taller-de-pintura/",
      "sources": [
        {
          "title": "Uriarte: painting workshop booking",
          "url": "https://www.uriarte-online.com.mx/tour/producto/taller-de-pintura/",
          "note": "Direct public workshop product, language selection and booking."
        },
        {
          "title": "Uriarte: visit information",
          "url": "https://uriarte-talavera.squarespace.com/visita-uriarte",
          "note": "Duration, advance notice, piece availability, five-working-day completion and physical access limitations."
        },
        {
          "title": "UNESCO: Talavera making process",
          "url": "https://ich.unesco.org/en/video/48024",
          "note": "Official 2019 inscription context linking to the full element record. Not an endorsement of this class."
        }
      ]
    },
  ],
  "read-a-bologna-lecture-room-carved-in-wood": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-27",
      "reviewBy": "2027-01-24",
      "accessUrl": "https://www.archiginnasio.it/palazzo-dell-archiginnasio",
      "sources": [
        {
          "title": "Archiginnasio: palace and visiting rules",
          "url": "https://www.archiginnasio.it/palazzo-dell-archiginnasio",
          "note": "Primary September 2026 access update, mandatory booking, room limits and mobility entrance."
        },
        {
          "title": "Archiginnasio: visit the palace",
          "url": "https://www.archiginnasio.it/visita-l-archiginnasio",
          "note": "Official room-by-room historical interpretation, not independent review."
        }
      ]
    },
  ],
  "read-a-wall-of-words-before-they-print": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-24",
      "reviewBy": "2026-12-23",
      "accessUrl": "https://www.letterpress.org.tw/information",
      "sources": [
        {
          "title": "Ri Xing: visitor information",
          "url": "https://www.letterpress.org.tw/information",
          "note": "Current public days, opening hours, location, bag storage and type-handling rules."
        },
        {
          "title": "Ri Xing Type Foundry",
          "url": "https://www.letterpress.org.tw/",
          "note": "Direct foundry context. No unsupported claim to be the world's last is adopted."
        }
      ]
    },
  ],
  "read-lisbons-ceremonial-coaches-from-the-wheels-up": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-27",
      "reviewBy": "2026-12-26",
      "accessUrl": "https://www.mncoches.gov.pt/visita",
      "sources": [
        {
          "title": "Museu Nacional dos Coches: plan a visit",
          "url": "https://www.mncoches.gov.pt/visita",
          "note": "Primary address, admission, accessibility and collection-room rules."
        },
        {
          "title": "Museus e Monumentos de Portugal: National Coach Museum",
          "url": "https://www.museusemonumentos.pt/en/museus-e-monumentos/museu-nacional-dos-coches",
          "note": "National authority corroboration. Confirm holiday closures where the two official pages differ."
        }
      ]
    },
  ],
  "read-the-stream-beneath-seouls-streets": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-25",
      "reviewBy": "2026-12-24",
      "accessUrl": "https://museum.seoul.go.kr/eng/about/annex/cheongGyeMuse.jsp",
      "sources": [
        {
          "title": "Seoul Museum of History: Cheonggyecheon Museum",
          "url": "https://museum.seoul.go.kr/eng/about/annex/cheongGyeMuse.jsp",
          "note": "Official annex history, exhibition scope, location and documentary building image."
        },
        {
          "title": "Visit Seoul: Cheonggyecheon Museum",
          "url": "https://english.visitseoul.net/attractions/Cheonggyecheon%20Museum/ENP004693",
          "note": "Official destination visitor listing and admission hours. Outdoor access remains separate."
        }
      ]
    },
  ],
  "sit-with-tea-and-a-question-at-shunkoin": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-30",
      "accessUrl": "https://shunkoin.com/archives/842",
      "sources": [
        {
          "title": "Shunkoin: October to December 2026 programme",
          "url": "https://shunkoin.com/archives/842",
          "note": "Primary current Kissako schedule, booking links, content, language and winter restrictions."
        },
        {
          "title": "Shunkoin: official temple information",
          "url": "https://shunkoin.com/en",
          "note": "Confirms the temple and distinguishes its different public programmes."
        }
      ]
    },
  ],
  "spend-a-helsinki-hour-under-glass-and-leaves": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-27",
      "reviewBy": "2026-12-26",
      "accessUrl": "https://www.hel.fi/en/culture-and-leisure/outdoor-activities-parks-and-nature-destinations/parks/the-winter-garden",
      "sources": [
        {
          "title": "City of Helsinki: the Winter Garden",
          "url": "https://www.hel.fi/en/culture-and-leisure/outdoor-activities-parks-and-nature-destinations/parks/the-winter-garden",
          "note": "Primary current hours, rooms, stroller restrictions and photography conditions."
        },
        {
          "title": "Helsinki Winter Garden: accessibility record",
          "url": "https://tpr.hel.fi/kapaesteettomyys/app/en/summary/tpr:2780/",
          "note": "Location-specific city accessibility record linked by the Winter Garden's official page."
        }
      ]
    },
  ],
  "step-under-vancouvers-planted-dome": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-07",
      "reviewBy": "2026-12-30",
      "accessUrl": "https://vancouver.ca/parks-recreation-culture/bloedel-conservatory.aspx",
      "sources": [
        {
          "title": "City of Vancouver: Bloedel Conservatory",
          "url": "https://vancouver.ca/parks-recreation-culture/bloedel-conservatory.aspx",
          "note": "Official admission, plants and captive birds, seasonal hours, access and sensory provisions."
        },
        {
          "title": "City of Vancouver: Queen Elizabeth Park",
          "url": "https://vancouver.ca/parks-recreation-culture/queen-elizabeth-park.aspx",
          "note": "Public park context and location. Does not establish that all park paths match conservatory access."
        }
      ]
    },
  ],
  "tampere-kauppahalli-warm-mustamakkara": [
    {
      "scope": "public_hospitality",
      "accessUrl": "https://kauppahalli.tampere.fi/en/shops/",
      "sources": [
        {
          "title": "Tampere Market Hall: shops and hours",
          "url": "https://kauppahalli.tampere.fi/en/shops/",
          "note": "Municipal directory identifying Lihakipparit as a mustamakkara counter and publishing its opening hours."
        },
        {
          "title": "Visit Tampere: food to try in Tampere",
          "url": "https://visittampere.fi/en/articles/8-must-try-foods-from-finland-where-to-find-them-in-tampere/",
          "note": "The dish, customary serving and examples of places to find it in the market hall."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2026-12-23"
    },
  ],
  "tampere-vapriikki-play-finnish-games": [
    {
      "scope": "public_admission",
      "accessUrl": "https://www.vapriikki.fi/en/",
      "sources": [
        {
          "title": "Vapriikki: opening and admission",
          "url": "https://www.vapriikki.fi/en/",
          "note": "Address, weekly opening, general admission and exhibition language."
        },
        {
          "title": "Vapriikki: the renewed Finnish Museum of Games",
          "url": "https://www.vapriikki.fi/en/news/the-renewed-finnish-museum-of-games-will-open-on-saturday-october-10/",
          "note": "October 2026 reopening, expanded display and range of playable games."
        },
        {
          "title": "Game Makers of Finland: the Finnish Museum of Games",
          "url": "https://www.peliala.fi/en/news/gmoffi-corner-industry-highlight-th/",
          "note": "Period rooms, hands-on hardware and the Tampere institutions behind the museum."
        }
      ],
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2026-12-23"
    },
  ],
  "taste-lyon-one-market-counter-at-a-time": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-25",
      "reviewBy": "2026-12-24",
      "accessUrl": "https://boutique.visiterlyon.com/food-tour-les-halles-2h30.html",
      "sources": [
        {
          "title": "ONLYLYON: Food Tour Les Halles",
          "url": "https://boutique.visiterlyon.com/food-tour-les-halles-2h30.html",
          "note": "Public booking, duration, five stops, departure threshold, dietary exclusions and meeting instructions."
        },
        {
          "title": "Halles de Lyon Paul Bocuse",
          "url": "https://www.halles-de-lyon-paulbocuse.com/",
          "note": "The market's own venue and trader context, distinct from the booked tour."
        }
      ]
    },
  ],
  "taste-melbourne-across-the-market-counter": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-24",
      "reviewBy": "2026-12-23",
      "accessUrl": "https://qvm.com.au/tours/",
      "sources": [
        {
          "title": "Queen Victoria Market: tours",
          "url": "https://qvm.com.au/tours/",
          "note": "Direct public food-tour description, duration, departures and booking route."
        },
        {
          "title": "Queen Victoria Market: visitor information",
          "url": "https://qvm.com.au/",
          "note": "Current market notices and opening pattern. Market admission and a booked tour are different."
        }
      ]
    },
  ],
  "taste-tea-from-the-tap-and-the-pour": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-24",
      "reviewBy": "2026-12-23",
      "accessUrl": "https://www.wangtealab.com/",
      "sources": [
        {
          "title": "Wangtea Lab: brewing and visit",
          "url": "https://www.wangtealab.com/",
          "note": "Direct Chinese-language source for address, hours, brewing methods and the bar's relationship to Wangtea."
        },
        {
          "title": "Wangtea Lab: menu",
          "url": "https://www.wangtealab.com/menu",
          "note": "Menu categories and drink choices. Milk and alcoholic options require individual checking."
        }
      ]
    },
  ],
  "taste-the-tortilla-before-the-filling-in-mexico-city": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-28",
      "reviewBy": "2026-12-27",
      "accessUrl": "https://www.maizajo.com/",
      "sources": [
        {
          "title": "Maizajo: molino, taquería and restaurant",
          "url": "https://www.maizajo.com/",
          "note": "Primary explanation of the three public services."
        },
        {
          "title": "Maizajo: frequently asked questions",
          "url": "https://www.maizajo.com/pages/faq",
          "note": "Current address, branch clarification, service windows and reservation distinction."
        }
      ]
    },
  ],
  "taste-what-changes-inside-a-spoonful": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-25",
      "reviewBy": "2026-12-24",
      "accessUrl": "https://www.gelatomuseum.com/en/book-your-gelato-experience/gelatology-300",
      "sources": [
        {
          "title": "Gelato Museum: Gelatology",
          "url": "https://www.gelatomuseum.com/en/book-your-gelato-experience/gelatology-300",
          "note": "Specific ninety-minute programme, comparative tasting and confirmation-based booking."
        },
        {
          "title": "Carpigiani Gelato Museum",
          "url": "https://www.gelatomuseum.com/en",
          "note": "Museum location and separate visit formats. Making is not inferred from a tasting booking."
        }
      ]
    },
  ],
  "turn-a-paper-cord-into-a-kanazawa-knot": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-27",
      "reviewBy": "2026-12-26",
      "accessUrl": "https://kagamizuhiki.com/apps/note/workshop/",
      "sources": [
        {
          "title": "Tsuda Mizuhiki: workshops and booking",
          "url": "https://kagamizuhiki.com/apps/note/workshop/",
          "note": "Current primary programme, two-to-nine-person requirement and weekday restrictions."
        },
        {
          "title": "Visit Kanazawa: mizuhiki workshop",
          "url": "https://visitkanazawa.jp/en/activities/detail_767.html",
          "note": "Official indexed corroboration only. Direct site temporarily suspended for security maintenance. Older details do not override the operator."
        }
      ]
    },
  ],
  "walk-the-edinburgh-street-below-the-street": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-07",
      "reviewBy": "2026-12-30",
      "accessUrl": "https://www.realmarykingsclose.com/whats-on/signature-guided-tour/",
      "sources": [
        {
          "title": "The Real Mary King's Close: Signature Guided Tour",
          "url": "https://www.realmarykingsclose.com/whats-on/signature-guided-tour/",
          "note": "2026 historical programme, one-hour format and public reservation."
        },
        {
          "title": "The Real Mary King's Close: accessibility",
          "url": "https://www.realmarykingsclose.com/plan-your-visit/accessibility/",
          "note": "Steps, enclosed spaces, mobility, age and sensory limitations."
        },
        {
          "title": "The Real Mary King's Close: plan your visit",
          "url": "https://www.realmarykingsclose.com/plan-your-visit/",
          "note": "Check-in and language preparation. Translations are not a promise of a live guide in each language."
        }
      ]
    },
  ],
  "watch-medellin-give-way-to-forest-from-the-cable": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-28",
      "reviewBy": "2026-12-27",
      "accessUrl": "https://www.metrodemedellin.gov.co/usuarios",
      "sources": [
        {
          "title": "Metro de Medellín: user information and Line L hours",
          "url": "https://www.metrodemedellin.gov.co/usuarios",
          "note": "Current Tuesday closure, station planning and separate Arví fares."
        },
        {
          "title": "Parque Arví: frequently asked questions",
          "url": "https://parquearvi.org/publicaciones/248/preguntas-frecuentes-parque-arvi/",
          "note": "Park activities, protected resources and separation from cable operation."
        }
      ]
    },
  ],
  "follow-the-agave-into-the-still": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.maldeamor.com/",
      "sources": [
        {
          "title": "Mal de Amor: palenque and public experiences",
          "url": "https://www.maldeamor.com/",
          "note": "Current first-party description of El Arte del Mezcal, duration, location, reservation route and the operator's stated production sequence."
        },
        {
          "title": "Oaxaca Tourism: Ruta del Mezcal",
          "url": "https://www.oaxaca.travel/index.php/es/sitios-de-interes-es/rutas-tursiticas-es/ruta-del-mezcal",
          "note": "Official state tourism context locating Santiago Matatlán within the mezcal route and identifying palenques as a visitor-facing part of the town."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-12",
      "reviewBy": "2026-12-11",
      "accessUrl": "https://www.maldeamor.com/",
      "sources": [
        {
          "title": "Mal de Amor: palenque and public experiences",
          "url": "https://www.maldeamor.com/",
          "note": "Current first-party description of El Arte del Mezcal, duration, location, reservation route and the operator's stated production sequence."
        },
        {
          "title": "Oaxaca Tourism: Ruta del Mezcal",
          "url": "https://www.oaxaca.travel/index.php/es/sitios-de-interes-es/rutas-tursiticas-es/ruta-del-mezcal",
          "note": "Official state tourism context locating Santiago Matatlán within the mezcal route and identifying palenques as a visitor-facing part of the town."
        }
      ]
    }
  ],
  "step-from-smoke-sauna-into-the-lake": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.rauhalahti.fi/en/jatkankamppa/traditional-finnish-evenings/",
      "sources": [
        {
          "title": "Rauhalahti: Traditional Finnish Evenings",
          "url": "https://www.rauhalahti.fi/en/jatkankamppa/traditional-finnish-evenings/",
          "note": "Official current programme with Tuesday schedule, duration, smoke sauna, optional swimming, buffet, music and booking information."
        },
        {
          "title": "Rauhalahti: Jätkänkämppä lodge",
          "url": "https://www.rauhalahti.fi/en/jatkankamppa/",
          "note": "Official venue context for the lakeside log building and smoke sauna. It is not an independent assessment of cultural depth, safety or access."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-12",
      "reviewBy": "2026-12-11",
      "accessUrl": "https://www.rauhalahti.fi/en/jatkankamppa/traditional-finnish-evenings/",
      "sources": [
        {
          "title": "Rauhalahti: Traditional Finnish Evenings",
          "url": "https://www.rauhalahti.fi/en/jatkankamppa/traditional-finnish-evenings/",
          "note": "Official current programme with Tuesday schedule, duration, smoke sauna, optional swimming, buffet, music and booking information."
        },
        {
          "title": "Rauhalahti: Jätkänkämppä lodge",
          "url": "https://www.rauhalahti.fi/en/jatkankamppa/",
          "note": "Official venue context for the lakeside log building and smoke sauna. It is not an independent assessment of cultural depth, safety or access."
        }
      ]
    }
  ],
  "mainz-gutenberg-druckladen-type-and-ink": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.mainz.de/microsite/gutenberg-museum/Bildung_Vermittlung/druckladen",
      "sources": [
        {
          "title": "Gutenberg Museum Druckladen",
          "url": "https://www.mainz.de/microsite/gutenberg-museum/Bildung_Vermittlung/druckladen",
          "note": "Practical printing, visitor age and the workshop’s own details."
        },
        {
          "title": "Gutenberg Museum visitor service",
          "url": "https://www.mainz.de/en/microsite/gutenberg-museum/Museum/besucherservice",
          "note": "Current context for the separate exhibition and the workshop."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2026-12-15",
      "accessUrl": "https://www.mainz.de/microsite/gutenberg-museum/Bildung_Vermittlung/druckladen",
      "sources": [
        {
          "title": "Gutenberg Museum Druckladen",
          "url": "https://www.mainz.de/microsite/gutenberg-museum/Bildung_Vermittlung/druckladen",
          "note": "Practical printing, visitor age and the workshop’s own details."
        },
        {
          "title": "Gutenberg Museum visitor service",
          "url": "https://www.mainz.de/en/microsite/gutenberg-museum/Museum/besucherservice",
          "note": "Current context for the separate exhibition and the workshop."
        }
      ]
    }
  ],
  "make-tea-before-taipei-drinks-it": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://newtaipei.travel/en/attractions/detail/400319",
      "sources": [
        {
          "title": "New Taipei City Travel: Green Light Tea Plantation",
          "url": "https://newtaipei.travel/en/attractions/detail/400319",
          "note": "Current official tourism listing naming the farm and owner, with year-round appointment status and advance-reservation tea-picking and tea-production experiences."
        },
        {
          "title": "New Taipei City Travel: Pinglin",
          "url": "https://newtaipei.travel/en/regional/sightseeing/30",
          "note": "Official destination context connecting Pinglin's livelihoods with tea and distinguishing farms, the museum, farmers' association and food routes."
        },
        {
          "title": "New Taipei City Travel: 2026 low-carbon routes",
          "url": "https://newtaipei.travel/zh-tw/news/detail/3538",
          "note": "Current 2026 tourism-department report and exact-source photograph of a separate tea-picking activity in Pinglin. It is media context, not evidence of the Green Light session."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-14",
      "reviewBy": "2026-12-13",
      "accessUrl": "https://newtaipei.travel/en/attractions/detail/400319",
      "sources": [
        {
          "title": "New Taipei City Travel: Green Light Tea Plantation",
          "url": "https://newtaipei.travel/en/attractions/detail/400319",
          "note": "Current official tourism listing naming the farm and owner, with year-round appointment status and advance-reservation tea-picking and tea-production experiences."
        },
        {
          "title": "New Taipei City Travel: Pinglin",
          "url": "https://newtaipei.travel/en/regional/sightseeing/30",
          "note": "Official destination context connecting Pinglin's livelihoods with tea and distinguishing farms, the museum, farmers' association and food routes."
        },
        {
          "title": "New Taipei City Travel: 2026 low-carbon routes",
          "url": "https://newtaipei.travel/zh-tw/news/detail/3538",
          "note": "Current 2026 tourism-department report and exact-source photograph of a separate tea-picking activity in Pinglin. It is media context, not evidence of the Green Light session."
        }
      ]
    }
  ],
  "listen-for-the-turn-inside-mugham": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://iticket.az/en/venues/international-mugham-center",
      "sources": [
        {
          "title": "International Mugham Center: upcoming public events",
          "url": "https://iticket.az/en/venues/international-mugham-center",
          "note": "The venue’s listing on its ticket agent, with dates and programme titles."
        },
        {
          "title": "iTicket: Mugham Evening, 23 December 2026",
          "url": "https://iticket.az/en/events/concerts/mugham-evening515/272313",
          "note": "Specific public event, venue, language and age guidance. A single dated performance."
        },
        {
          "title": "Azerbaijan Tourism Board: Azerbaijani mugham sanctuary of music",
          "url": "https://azerbaijan.travel/azerbaijani-mugham-sanctuary-of-music",
          "note": "Public visitor introduction and cultural context."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-15",
      reviewBy: "2026-12-14",
      accessUrl:
        "https://azerbaijan.travel/azerbaijani-mugham-sanctuary-of-music",
      sources: [
        {
          title:
            "Azerbaijan Tourism Board: Azerbaijani mugham sanctuary of music",
          url: "https://azerbaijan.travel/azerbaijani-mugham-sanctuary-of-music",
          note: "Current official visitor introduction to mugham, its principal modes, the International Mugham Center and periodic performance format. It is not a live timetable.",
        },
        {
          title: "Azerbaijan Tourism Board: Mugam, Azerbaijan Music",
          url: "https://azerbaijan.travel/new-event-calendar/mugam-azerbaijan-music",
          note: "Current dated listing for a 23 September 2026 public concert at Show Gallery, with named instruments, singer, age guidance and direct ticket route. It does not establish later performances.",
        },
        {
          title: "Wikimedia Commons: Malik Mansurov Mugam Quartet",
          url: "https://commons.wikimedia.org/wiki/File:Malik_Mansurov_Mugam_Quartet_(Azerbaijan)_(2).jpg",
          note: "Image record identifying Elekes Andor's 2017 photograph of the Azerbaijani ensemble performing in Budapest and documenting its CC BY-SA 4.0 licence.",
        },
      ],
    },
  ],
  "stay-for-the-session": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.gusoconnorsdoolin.com/traditional-irish-music",
      "sources": [
        {
          "title": "Gus O'Connor's: traditional Irish music sessions",
          "url": "https://www.gusoconnorsdoolin.com/traditional-irish-music",
          "note": "First-party current session frequency, open format, lack of individual microphones and public venue details. It does not guarantee a particular line-up."
        },
        {
          "title": "Ireland's National Inventory: Irish traditional music",
          "url": "https://nationalinventoryich.ccs.gov.ie/irish-traditional-music/",
          "note": "State cultural context for the session, oral transmission, musicians and audience. It does not review this pub or a particular performance."
        },
        {
          "title": "County Clare: Doolin",
          "url": "https://www.clare.ie/places/?_location=north-clare&_type=all-towns-and-villages&filter=true",
          "note": "Official county destination context identifying Doolin with traditional music sessions. It is not programme evidence for Gus O'Connor's."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_hospitality",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-12",
      reviewBy: "2026-12-11",
      accessUrl: "https://www.gusoconnorsdoolin.com/traditional-irish-music",
      sources: [
        {
          title: "Gus O'Connor's: traditional Irish music sessions",
          url: "https://www.gusoconnorsdoolin.com/traditional-irish-music",
          note: "First-party current session frequency, open format, lack of individual microphones and public venue details. It does not guarantee a particular line-up.",
        },
        {
          title: "Ireland's National Inventory: Irish traditional music",
          url: "https://nationalinventoryich.ccs.gov.ie/irish-traditional-music/",
          note: "State cultural context for the session, oral transmission, musicians and audience. It does not review this pub or a particular performance.",
        },
        {
          title: "County Clare: Doolin",
          url: "https://www.clare.ie/places/?_location=north-clare&_type=all-towns-and-villages&filter=true",
          note: "Official county destination context identifying Doolin with traditional music sessions. It is not programme evidence for Gus O'Connor's.",
        },
      ],
    },
  ],
  "naoshima-chichu-daylight": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-11",
      "accessUrl": "https://benesse-artsite.jp/en/art/chichu.html",
      "sources": [
        {
          "title": "Primary museum scope and admission",
          "url": "https://benesse-artsite.jp/en/art/chichu.html",
          "note": "Museum access, regular hours and the timed-ticket route when the online system is running."
        },
        {
          "title": "Primary general visitor information",
          "url": "https://benesse-artsite.jp/en/general-information.html",
          "note": "Current online ticket suspension notice, treatment of already issued tickets and purchase at facility counters."
        },
        {
          "title": "Benesse: Chichu extended maintenance closure",
          "url": "https://benesse-artsite.jp/en/news/20260525-3517.html",
          "note": "Maintenance closure from 12 January through 19 March 2027 inclusive."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://benesse-artsite.jp/en/art/chichu.html",
      "sources": [
        {
          "title": "Primary museum scope and admission",
          "url": "https://benesse-artsite.jp/en/art/chichu.html",
          "note": "Primary museum scope and admission."
        },
        {
          "title": "Primary general visitor information",
          "url": "https://benesse-artsite.jp/en/general-information.html",
          "note": "Primary general visitor information."
        },
        {
          "title": "Benesse: Chichu extended maintenance closure",
          "url": "https://benesse-artsite.jp/en/news/20260525-3517.html",
          "note": "The museum is scheduled to close from January 12 through March 19, 2027."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-11-03",
      reviewBy: "2027-01-15",
      accessUrl: "https://benesse-artsite.jp/en/art/chichu.html",
      sources: [
        {
          title: "Primary museum scope and admission",
          url: "https://benesse-artsite.jp/en/art/chichu.html",
          note: "Primary museum scope and admission.",
        },
        {
          title: "Primary general visitor information",
          url: "https://benesse-artsite.jp/en/general-information.html",
          note: "Primary general visitor information.",
        },
      ],
    },
  ],
  "read-the-desert-at-ground-level": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.livingdesertnamibia.com/what-we-offer",
      "sources": [
        {
          "title": "Living Desert Adventures: public tour description",
          "url": "https://www.livingdesertnamibia.com/what-we-offer",
          "note": "First-party route, duration, pickup, group size, languages and booking contact. Ask the operator for an up-to-date fare."
        },
        {
          "title": "Namibia Tourism Board: Namib Living Desert Adventures",
          "url": "https://visitnamibia.com.na/directory/living_desert_adventures/",
          "note": "Tourism directory entry for the Swakopmund operator. Use the operator’s own page to confirm departure, price and booking terms."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-12",
      reviewBy: "2026-12-11",
      accessUrl: "https://www.livingdesertnamibia.com/what-we-offer",
      sources: [
        {
          title: "Living Desert Adventures: public tour description",
          url: "https://www.livingdesertnamibia.com/what-we-offer",
          note: "Current first-party description of route, duration, pickup, group size, languages, preparation, rates and booking contact. Wildlife sightings are not independently verified.",
        },
        {
          title: "Namibia Tourism Board: Explore Namibia visitor guide",
          url: "https://visitnamibia.com.na/wp-content/uploads/2023/02/explore-namibia.pdf",
          note: "Official national destination context for Swakopmund and public activities in the Namib landscape. It does not review this operator or guarantee access.",
        },
      ],
    },
  ],
  "set-one-bell-in-motion": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://bells-of-st-clements.org.uk/",
      "sources": [
        {
          "title": "St Clement's Ringing Centre: public ringing experience",
          "url": "https://bells-of-st-clements.org.uk/",
          "note": "Current first-party visitor offer with location, weekday 14:00 to 15:00 timing and public booking. The learning page describes the introduction’s duration."
        },
        {
          "title": "St Clement’s Ringing Centre: learning and session details",
          "url": "https://bells-of-st-clements.org.uk/learning-at-st-clements-ringing-hub/",
          "note": "The centre’s current half-hour visitor format and option to try ringing."
        },
        {
          "title": "Central Council of Church Bell Ringers: what is bell ringing",
          "url": "https://cccbr.org.uk/bellringing/what-is-bell-ringing/",
          "note": "Primary field-body explanation of full-circle change ringing, rounds, rows, methods and the practice as a coordinated team activity. It does not review the visitor programme."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-12",
      reviewBy: "2026-12-11",
      accessUrl: "https://bells-of-st-clements.org.uk/",
      sources: [
        {
          title: "St Clement's Ringing Centre: public ringing experience",
          url: "https://bells-of-st-clements.org.uk/",
          note: "Current first-party visitor offer with location, weekday 14:00 to 15:00 timing, experience description and a public online booking link.",
        },
        {
          title: "Central Council of Church Bell Ringers: what is bell ringing",
          url: "https://cccbr.org.uk/bellringing/what-is-bell-ringing/",
          note: "Primary field-body explanation of full-circle change ringing, rounds, rows, methods and the practice as a coordinated team activity. It does not review the visitor programme.",
        },
      ],
    },
  ],
  "brasilia-clube-do-choro-live": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://clubedochoro.com.br/",
      "sources": [
        {
          "title": "Clube do Choro concert programme",
          "url": "https://clubedochoro.com.br/",
          "note": "Dated performance announcements from the venue."
        },
        {
          "title": "Clube do Choro venue ticket listings",
          "url": "https://www.bilheteriadigital.com/clubedochoro",
          "note": "Upcoming ticketed shows are listed by the venue’s ticket seller."
        },
        {
          "title": "Complexo Cultural do Choro",
          "url": "https://complexodochoro.com.br/",
          "note": "Documents the Choro Livre series, school and venue."
        },
        {
          "title": "Iphan choro dossier",
          "url": "https://bcr.iphan.gov.br/wp-content/uploads/tainacan-items/65968/105869/01_Dossie_Tecnico.pdf",
          "note": "Institutional context for choro in Brasília and the club’s history."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-11-04",
      reviewBy: "2026-12-04",
      accessUrl: "https://clubedochoro.com.br/conteudo/programacao-eventos/",
      sources: [
        {
          title: "Clube do Choro concert programme",
          url: "https://clubedochoro.com.br/conteudo/programacao-eventos/",
          note: "Current club calendar with shows in several genres.",
        },
        {
          title: "Complexo Cultural do Choro",
          url: "https://complexodochoro.com.br/",
          note: "Documents the Choro Livre series, school and venue.",
        },
        {
          title: "Iphan choro dossier",
          url: "https://bcr.iphan.gov.br/wp-content/uploads/tainacan-items/65968/105869/01_Dossie_Tecnico.pdf",
          note: "Institutional context for choro in Brasília and the club’s history.",
        },
      ],
    },
  ],
  "draw-a-small-shape-in-flame": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-20",
      "accessUrl": "https://huangxiaozhe.com/workshop",
      "sources": [
        {
          "title": "Huang Xiaozhe: Venice glass workshops",
          "url": "https://huangxiaozhe.com/workshop",
          "note": "The artist's public listing describes the introductory lampworking workshop in her Castello atelier. Arrange timing and collection directly."
        },
        {
          "title": "Huang Xiaozhe: the artist and process",
          "url": "https://huangxiaozhe.com/about",
          "note": "Artist's account of a Venice-based glass practice, materials, shaping and cooling. Used as first-party context, not independent assessment of teaching."
        },
        {
          "title": "Homo Faber: Huang Xiaozhe’s Venice lampworking workshop",
          "url": "https://www.homofaber.com/en/experiences/murano_glass_lampworking_workshop_in_venice",
          "note": "The craft directory independently identifies the artist, location and introductory format."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-13",
      reviewBy: "2026-12-12",
      accessUrl: "https://huangxiaozhe.com/workshop",
      sources: [
        {
          title: "Huang Xiaozhe: Venice glass workshops",
          url: "https://huangxiaozhe.com/workshop",
          note: "First-party public offer for the two-hour beginner experience, participant limit, inclusions and reservation route. Longer course techniques are not promised for the introductory session.",
        },
        {
          title: "Huang Xiaozhe: the artist and process",
          url: "https://huangxiaozhe.com/about",
          note: "Artist's account of a Venice-based glass practice, materials, shaping and cooling. Used as first-party context, not independent assessment of teaching.",
        },
      ],
    },
  ],
  "venice-through-an-oar": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-20",
      "accessUrl": "https://rowvenice.org/venetian-rowing-lessons/",
      "sources": [
        {
          "title": "Row Venice: lessons and rates",
          "url": "https://rowvenice.org/venetian-rowing-lessons/",
          "note": "Row Venice lists an 80-minute introduction with a moored practice before the boat departs."
        },
        {
          "title": "Row Venice: association and activity",
          "url": "https://rowvenice.org/",
          "note": "The organiser’s account of its instructors, traditional craft and teaching activity. It is not independent impact evidence."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-12",
      reviewBy: "2026-12-11",
      accessUrl: "https://rowvenice.org/venetian-rowing-lessons/",
      sources: [
        {
          title: "Row Venice: lessons and rates",
          url: "https://rowvenice.org/venetian-rowing-lessons/",
          note: "Advertised lesson formats, duration and direct booking route.",
        },
        {
          title: "Row Venice: association and activity",
          url: "https://rowvenice.org/",
          note: "The organiser’s account of its instructors, traditional craft and teaching activity. It is not independent impact evidence.",
        },
      ],
    },
  ],
  "hear-the-arena-answer-back": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-14",
      "accessUrl": "https://cmll.com/cartelera/",
      "sources": [
        {
          "title": "CMLL: current event programme",
          "url": "https://cmll.com/cartelera/",
          "note": "The CMLL calendar identifies the venue, date and time for each performance and links to ticket sales."
        },
        {
          "title": "CMLL: Arena México",
          "url": "https://cmll.com/arenas/arena-mexico/",
          "note": "First-party venue identity, address, historical context and photographs. This is not an independent review of a show or seat."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2026-12-31",
      "accessUrl": "https://cmll.com/cartelera/",
      "sources": [
        {
          "title": "CMLL: current event programme",
          "url": "https://cmll.com/cartelera/",
          "note": "The CMLL calendar identifies the venue, date and time for each performance and links to ticket sales."
        },
        {
          "title": "CMLL: Arena México",
          "url": "https://cmll.com/arenas/arena-mexico/",
          "note": "First-party venue identity, address, historical context and photographs. This is not an independent review of a show or seat."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-12",
      reviewBy: "2026-12-11",
      accessUrl: "https://cmll.com/cartelera/",
      sources: [
        {
          title: "CMLL: current event programme",
          url: "https://cmll.com/cartelera/",
          note: "Current promoter listings identify venue, date, start time and the official ticket route. The programme explicitly remains subject to changes.",
        },
        {
          title: "CMLL: Arena México",
          url: "https://cmll.com/arenas/arena-mexico/",
          note: "First-party venue identity, address, historical context and photographs. This is not an independent review of a show or seat.",
        },
      ],
    },
  ],
  "pause-to-read-beneath-mexico-citys-suspended-shelves": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-20",
      "accessUrl": "https://bibliotecavasconcelos.gob.mx/prestamo-en-sala.php",
      "sources": [
        {
          "title": "Biblioteca Vasconcelos: in-room consultation",
          "url": "https://bibliotecavasconcelos.gob.mx/prestamo-en-sala.php",
          "note": "The library describes open-stack reading and lists its usual daily hours. Check notices for your visit."
        },
        {
          "title": "Biblioteca Vasconcelos: history",
          "url": "https://www.bibliotecavasconcelos.gob.mx/historia.php",
          "note": "Official public-library and architectural history. No permission for intrusive reader photography is inferred."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-14",
      reviewBy: "2026-12-10",
      accessUrl:
        "https://www.bibliotecavasconcelos.gob.mx/prestamo-en-sala.php",
      sources: [
        {
          title: "Biblioteca Vasconcelos: in-room consultation",
          url: "https://www.bibliotecavasconcelos.gob.mx/prestamo-en-sala.php",
          note: "Free open-stack consultation, daily hours, three-book limit, return carts and garden-borrowing boundary.",
        },
        {
          title: "Biblioteca Vasconcelos: history",
          url: "https://www.bibliotecavasconcelos.gob.mx/historia.php",
          note: "Official public-library and architectural history. No permission for intrusive reader photography is inferred.",
        },
      ],
    },
  ],
  "ride-the-avenue-when-the-cars-step-aside": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2026-12-31",
      "accessUrl": "https://www.semovi.cdmx.gob.mx/tramites-y-servicios/mi-bici/muevete-en-bici",
      "sources": [
        {
          "title": "Mexico City Mobility Secretariat: Muévete en Bici",
          "url": "https://www.semovi.cdmx.gob.mx/tramites-y-servicios/mi-bici/muevete-en-bici",
          "note": "City rules for the Sunday ride and the weekly route notice."
        },
        {
          "title": "Mexico City government: Sunday ride participation record",
          "url": "https://www.jefaturadegobierno.cdmx.gob.mx/comunicacion/nota/paseo-dominical-muevete-en-bici-logra-record-de-asistencia-con-144-mil-486-visitantes-que-promueven-la-movilidad-sustentable",
          "note": "Official city context for the scale and public-space purpose of the Sunday ride. It is historical context, not a current route or attendance guarantee."
        },
        {
          "title": "Mexico City: 2026 Sunday ride calendar",
          "url": "https://concursodigital.finanzas.cdmx.gob.mx/storage/oportunidades/BaseAnexo_6420/anexo_tecnico.pdf#page=2",
          "note": "The official 2026 calendar distinguishes the December Sunday rides from the night ride."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2026-12-31",
      "accessUrl": "https://www.semovi.cdmx.gob.mx/tramites-y-servicios/mi-bici/muevete-en-bici",
      "sources": [
        {
          "title": "Mexico City Mobility Secretariat: Muévete en Bici",
          "url": "https://www.semovi.cdmx.gob.mx/tramites-y-servicios/mi-bici/muevete-en-bici",
          "note": "The mobility secretariat confirms the Sunday window, the last-Sunday exception and the weekly route notice."
        },
        {
          "title": "Mexico City government: Sunday ride participation record",
          "url": "https://www.jefaturadegobierno.cdmx.gob.mx/comunicacion/nota/paseo-dominical-muevete-en-bici-logra-record-de-asistencia-con-144-mil-486-visitantes-que-promueven-la-movilidad-sustentable",
          "note": "Official city context for the scale and public-space purpose of the Sunday ride. It is historical context, not a current route or attendance guarantee."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-12",
      reviewBy: "2026-12-11",
      accessUrl:
        "https://semovi.cdmx.gob.mx/tramites-y-servicios/mi-bici/muevete-en-bici",
      sources: [
        {
          title: "Mexico City Mobility Secretariat: Muévete en Bici",
          url: "https://semovi.cdmx.gob.mx/tramites-y-servicios/mi-bici/muevete-en-bici",
          note: "Official current schedule, weekly route link, eligible non-motorised modes and programme information. The route and exceptions must be checked again before use.",
        },
        {
          title: "Mexico City government: Sunday ride participation record",
          url: "https://www.jefaturadegobierno.cdmx.gob.mx/comunicacion/nota/paseo-dominical-muevete-en-bici-logra-record-de-asistencia-con-144-mil-486-visitantes-que-promueven-la-movilidad-sustentable",
          note: "Official city context for the scale and public-space purpose of the Sunday ride. It is historical context, not a current route or attendance guarantee.",
        },
      ],
    },
  ],
  "mexico-city-grown-on-water": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-20",
      "accessUrl": "https://www.kalmekak.mx/recorridos",
      "sources": [
        {
          "title": "Kalmekak: agrotourism programme in Xochimilco",
          "url": "https://www.kalmekak.mx/recorridos",
          "note": "The itinerary confirms the five-hour outing, departure formats, group minimum and interpretation on request."
        },
        {
          "title": "Xochimilco borough: tourism and the chinampa landscape",
          "url": "https://www.xochimilco.cdmx.gob.mx/turismo-2/",
          "note": "Local-government context for the canals, agricultural chinampas, public embarkation points and protected landscape. It does not validate Kalmekak."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-12",
      reviewBy: "2026-12-11",
      accessUrl: "https://www.kalmekak.mx/recorridos",
      sources: [
        {
          title: "Kalmekak: agrotourism programme in Xochimilco",
          url: "https://www.kalmekak.mx/recorridos",
          note: "First-party itinerary, schedule, duration, group threshold, transport and reservation terms. Promotional quality and impact claims are not treated as EA findings.",
        },
        {
          title: "Xochimilco borough: tourism and the chinampa landscape",
          url: "https://www.xochimilco.cdmx.gob.mx/turismo-2/",
          note: "Local-government context for the canals, agricultural chinampas, public embarkation points and protected landscape. It does not validate Kalmekak.",
        },
      ],
    },
  ],
  "read-the-landscape-one-grain-at-a-time": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-20",
      "accessUrl": "https://ladunedupilat.com/en/preparation/visit-advice/",
      "sources": [
        {
          "title": "Grand Site Dune du Pilat: prepare your visit",
          "url": "https://ladunedupilat.com/en/preparation/visit-advice/",
          "note": "Site-manager advice on arrival, crowding, weather, heat, water and the physical demands of walking in sand."
        },
        {
          "title": "Grand Site Dune du Pilat: how the dune moves",
          "url": "https://ladunedupilat.com/je-decouvre/grand-site/la-dune-du-pilat/",
          "note": "Official explanation of formation and ongoing wind-driven inland movement. No fixed height or annual movement rate is implied by this guide."
        },
        {
          "title": "Grand Site Dune du Pilat: current regulations",
          "url": "https://ladunedupilat.com/en/preparation/regulation/",
          "note": "Manager's published restrictions, current closure orders, fire and habitat protection, recreational drone ban and separate Banc d'Arguin reserve rules."
        },
        {
          "title": "Grand Site Dune du Pilat: accessibility",
          "url": "https://ladunedupilat.com/en/preparation/accessibility-for-all/",
          "note": "The site describes the seasonal staircase, accessible reception area and alternative viewpoints."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-13",
      reviewBy: "2026-12-12",
      accessUrl: "https://ladunedupilat.com/en/preparation/visit-advice/",
      sources: [
        {
          title: "Grand Site Dune du Pilat: prepare your visit",
          url: "https://ladunedupilat.com/en/preparation/visit-advice/",
          note: "Site-manager advice on arrival, crowding, weather, heat, water and the physical demands of walking in sand.",
        },
        {
          title: "Grand Site Dune du Pilat: how the dune moves",
          url: "https://ladunedupilat.com/je-decouvre/grand-site/la-dune-du-pilat/",
          note: "Official explanation of formation and ongoing wind-driven inland movement. No fixed height or annual movement rate is implied by this guide.",
        },
        {
          title: "Grand Site Dune du Pilat: current regulations",
          url: "https://ladunedupilat.com/en/preparation/regulation/",
          note: "Manager's published restrictions, current closure orders, fire and habitat protection, recreational drone ban and separate Banc d'Arguin reserve rules.",
        },
        {
          title: "Grand Site Dune du Pilat: accessibility",
          url: "https://ladunedupilat.com/en/preparation/accessibility-for-all/",
          note: "Distinguishes the accessible reception and interpretation facilities from the inaccessible summit and seasonal stair access.",
        },
      ],
    },
  ],
  "meet-the-bay-on-its-working-hours": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2026-12-31",
      "accessUrl": "https://www.arcachon.com/tourisme/je-decouvre/les-incontournables-du-bassin/le-pescatourisme/",
      "sources": [
        {
          "title": "Arcachon Destination: oyster-farming outings and reservations",
          "url": "https://www.arcachon.com/tourisme/je-decouvre/les-incontournables-du-bassin/le-pescatourisme/",
          "note": "The tourism office publishes a distinct booking route for the oyster-farming outing. Confirm the season, tide and departure port with the reservation service."
        },
        {
          "title": "Arcachon Bay: June 2026 professional outing brochure (PDF)",
          "url": "https://www.arcachon.com/app/uploads/arcachon/2026/05/Plaquette_4volets_pescatourisme_2026-DG-OK-1.pdf",
          "note": "Four-page brochure visually checked. The oyster column specifies three to six hours and tasting. The roster separates departure ports and languages. Reservation and cancellation conditions are explicit."
        },
        {
          "title": "Regional shellfish committee: get on board",
          "url": "https://huitres-arcachon-capferret.fr/en/get-on-board/",
          "note": "First-party explanation of accompanying a professional to the oyster beds and the relationship between ports, channels and the tide. Not an EA assessment of sustainability or product quality."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-13",
      reviewBy: "2026-12-12",
      accessUrl:
        "https://www.arcachon.com/tourisme/je-decouvre/les-incontournables-du-bassin/le-pescatourisme/",
      sources: [
        {
          title:
            "Arcachon Destination: oyster-farming outings and reservations",
          url: "https://www.arcachon.com/tourisme/je-decouvre/les-incontournables-du-bassin/le-pescatourisme/",
          note: "Official tourism page distinguishes oyster-farming trips from fishing trips, links the 2026 brochure and gives the current oyster reservation route.",
        },
        {
          title: "Arcachon Bay: June 2026 professional outing brochure (PDF)",
          url: "https://www.arcachon.com/app/uploads/arcachon/2026/05/Plaquette_4volets_pescatourisme_2026-DG-OK-1.pdf",
          note: "Four-page brochure visually checked. The oyster column specifies three to six hours and tasting. The roster separates departure ports and languages. Reservation and cancellation conditions are explicit.",
        },
        {
          title: "Regional shellfish committee: get on board",
          url: "https://huitres-arcachon-capferret.fr/en/get-on-board/",
          note: "First-party explanation of accompanying a professional to the oyster beds and the relationship between ports, channels and the tide. Not an EA assessment of sustainability or product quality.",
        },
      ],
    },
  ],
  "put-the-gods-back-among-the-machines": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-20",
      "accessUrl": "https://centralemontemartini.org/en/informazioni_pratiche/orari_e_indirizzi",
      "sources": [
        {
          "title": "Centrale Montemartini: practical information",
          "url": "https://centralemontemartini.org/en/informazioni_pratiche/orari_e_indirizzi",
          "note": "The museum lists its regular hours, last admission and December holiday exceptions."
        },
        {
          "title": "Centrale Montemartini: tickets",
          "url": "https://centralemontemartini.org/en/informazioni_pratiche/biglietti",
          "note": "Official current public ticket routes, purchase conditions and changing exhibition inclusions. Prices should be checked again for the chosen date."
        },
        {
          "title": "Musei in Comune: the power plant",
          "url": "https://www.museiincomuneroma.it/en/infopage/power-plant",
          "note": "Rome's municipal museum account of the 1912 generating plant, its machinery, decommissioning and later conversion into an exhibition space."
        },
        {
          "title": "Musei in Comune: Centrale Montemartini",
          "url": "https://www.museiincomuneroma.it/en/centrale-montemartini",
          "note": "Official collection and museum overview, including the relationship between classical sculpture, archaeological excavation and the industrial building."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-13",
      reviewBy: "2026-12-12",
      accessUrl:
        "https://centralemontemartini.org/en/informazioni_pratiche/orari_e_indirizzi",
      sources: [
        {
          title: "Centrale Montemartini: practical information",
          url: "https://centralemontemartini.org/en/informazioni_pratiche/orari_e_indirizzi",
          note: "Official current address, opening hours, closure days, last admission, visitor-service links and instruction to check live notices.",
        },
        {
          title: "Centrale Montemartini: tickets",
          url: "https://centralemontemartini.org/en/informazioni_pratiche/biglietti",
          note: "Official current public ticket routes, purchase conditions and changing exhibition inclusions. Prices should be checked again for the chosen date.",
        },
        {
          title: "Musei in Comune: the power plant",
          url: "https://www.museiincomuneroma.it/en/infopage/power-plant",
          note: "Rome's municipal museum account of the 1912 generating plant, its machinery, decommissioning and later conversion into an exhibition space.",
        },
        {
          title: "Musei in Comune: Centrale Montemartini",
          url: "https://www.museiincomuneroma.it/en/centrale-montemartini",
          note: "Official collection and museum overview, including the relationship between classical sculpture, archaeological excavation and the industrial building.",
        },
      ],
    },
  ],
  "ride-the-road-rome-built-to-leave-it": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-20",
      "accessUrl": "https://www.parcoarcheologicoappiaantica.it/il-parco/informazioni-del-parco/",
      "sources": [
        {
          "title": "Appia Antica Archaeological Park: visitor information",
          "url": "https://www.parcoarcheologicoappiaantica.it/il-parco/informazioni-del-parco/",
          "note": "The park lists seasonal site hours and bicycle rental at Via Appia Antica 58/60. Confirm rental and monument admission separately."
        },
        {
          "title": "Appia Antica service centre",
          "url": "https://www.parcoarcheologicoappiaantica.it/luoghi/via-appia-antica/centro-servizi-appia-antica/",
          "note": "Official listing of the information point, seasonal hours, bicycle hire and public guided options on foot, by bicycle and electric minicar."
        },
        {
          "title": "Appia Antica Archaeological Park: Via Appia Antica",
          "url": "https://www.parcoarcheologicoappiaantica.it/luoghi/via-appia-antica/",
          "note": "Official description of the surviving road, its Rome alignment, public map and the monuments visible along the preserved section."
        },
        {
          "title": "UNESCO World Heritage Centre: Via Appia. Regina Viarum",
          "url": "https://whc.unesco.org/en/list/1708",
          "note": "Primary heritage record for the 2024 inscription, the road's construction from 312 BCE and its long role in movement, engineering and exchange."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-13",
      reviewBy: "2026-12-12",
      accessUrl:
        "https://www.parcoarcheologicoappiaantica.it/il-parco/informazioni-del-parco/",
      sources: [
        {
          title: "Appia Antica Archaeological Park: visitor information",
          url: "https://www.parcoarcheologicoappiaantica.it/il-parco/informazioni-del-parco/",
          note: "Official current arrival, park map, bicycle rental, ticket, accessibility, food, animal and live closure information for planning the public visit.",
        },
        {
          title: "Appia Antica service centre",
          url: "https://www.parcoarcheologicoappiaantica.it/luoghi/via-appia-antica/centro-servizi-appia-antica/",
          note: "Official listing of the information point, seasonal hours, bicycle hire and public guided options on foot, by bicycle and electric minicar.",
        },
        {
          title: "Appia Antica Archaeological Park: Via Appia Antica",
          url: "https://www.parcoarcheologicoappiaantica.it/luoghi/via-appia-antica/",
          note: "Official description of the surviving road, its Rome alignment, public map and the monuments visible along the preserved section.",
        },
        {
          title: "UNESCO World Heritage Centre: Via Appia. Regina Viarum",
          url: "https://whc.unesco.org/en/list/1708",
          note: "Primary heritage record for the 2024 inscription, the road's construction from 312 BCE and its long role in movement, engineering and exchange.",
        },
      ],
    },
  ],
  "make-pasta-until-the-sauce-makes-sense": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-20",
      "accessUrl": "https://pastificiofaini.com/",
      "sources": [
        {
          "title": "Pastificio Faini: current pasta experiences",
          "url": "https://pastificiofaini.com/",
          "note": "The school describes the hands-on formats at both addresses and states that membership registration carries no separate charge."
        },
        {
          "title": "Pastificio Faini: courses and booking route",
          "url": "https://pastificiofaini.com/?page_id=3519",
          "note": "First-party course selection and booking hand-off. Live dates, prices, address and exact inclusions must be confirmed there before payment."
        },
        {
          "title": "Pastificio Faini: about the school",
          "url": "https://pastificiofaini.com/?page_id=3505",
          "note": "The school's own account of Emanuele Faini, the former pasta laboratory and development of the visitor method. It is not independent quality assessment."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-13",
      reviewBy: "2026-12-12",
      accessUrl: "https://pastificiofaini.com/",
      sources: [
        {
          title: "Pastificio Faini: current pasta experiences",
          url: "https://pastificiofaini.com/",
          note: "First-party overview of the professional-lab and historic-kitchen formats, three-hour method, pasta shapes, sauces, meal and stated language options.",
        },
        {
          title: "Pastificio Faini: courses and booking route",
          url: "https://pastificiofaini.com/?page_id=3519",
          note: "First-party course selection and booking hand-off. Live dates, prices, address and exact inclusions must be confirmed there before payment.",
        },
        {
          title: "Pastificio Faini: about the school",
          url: "https://pastificiofaini.com/?page_id=3505",
          note: "The school's own account of Emanuele Faini, the former pasta laboratory and development of the visitor method. It is not independent quality assessment.",
        },
      ],
    },
  ],
  "cycle-valencias-former-river": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-20",
      "accessUrl": "https://jardins.valencia.es/es/jardin/jardin-del-turia-tramos-1-2-3",
      "sources": [
        {
          "title": "Jardins de València: Turia Garden sections 1–3",
          "url": "https://jardins.valencia.es/es/jardin/jardin-del-turia-tramos-1-2-3",
          "note": "The city describes access and the cycle lane in section 2."
        },
        {
          "title": "Visit València: Green River route",
          "url": "https://www.visitvalencia.com/en/green-routes",
          "note": "The tourist board's public walking and cycling itinerary and access information, not an EA surface inspection."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_observation",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-17",
      reviewBy: "2026-12-10",
      accessUrl:
        "https://www.visitvalencia.com/en/what-to-do-valencia/nature-in-valencia/parks-and-gardens-valencia/turia-gardens",
      sources: [
        {
          title: "Visit València: Turia Garden",
          url: "https://www.visitvalencia.com/en/what-to-do-valencia/nature-in-valencia/parks-and-gardens-valencia/turia-gardens",
          note: "Former riverbed, cycling, landmarks and public access.",
        },
        {
          title: "Visit València: Green River route",
          url: "https://www.visitvalencia.com/en/green-routes",
          note: "The tourist board's public walking and cycling itinerary and access information, not an EA surface inspection.",
        },
      ],
    },
  ],
  "follow-valencias-rice-from-market-to-pan": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-20",
      "accessUrl": "https://myfirstpaella.es/paella-workshop/",
      "sources": [
        {
          "title": "My First Paella: public workshop",
          "url": "https://myfirstpaella.es/paella-workshop/",
          "note": "The operator lists separate meeting points for the 11:00 market format and the 17:00 kitchen format."
        },
        {
          "title": "My First Paella: public booking",
          "url": "https://fareharbor.com/embeds/book/myfirstpaella/?full-items=yes",
          "note": "Distinct morning 3.5-hour and evening 3-hour products verified in the public booking interface."
        },
        {
          "title": "Spain tourism: Russafa paella experience",
          "url": "https://www.spain.info/en/activities/valencian-paella-visit-ruzafa-market/",
          "note": "Official tourism listing with provider-supplied programme information and Sunday market closure."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-17",
      reviewBy: "2026-12-10",
      accessUrl: "https://myfirstpaella.es/paella-workshop/",
      sources: [
        {
          title: "My First Paella: public workshop",
          url: "https://myfirstpaella.es/paella-workshop/",
          note: "Morning and evening meeting points, ingredients and recipe options.",
        },
        {
          title: "My First Paella: public booking",
          url: "https://fareharbor.com/embeds/book/myfirstpaella/?full-items=yes",
          note: "Distinct morning 3.5-hour and evening 3-hour products verified in the public booking interface.",
        },
        {
          title: "Spain tourism: Russafa paella experience",
          url: "https://www.spain.info/en/activities/valencian-paella-visit-ruzafa-market/",
          note: "Official tourism listing with provider-supplied programme information and Sunday market closure.",
        },
      ],
    },
  ],
  "montreal-casa-del-popolo-concert": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://casadelpopolo.com/en/events/casa-del-popolo",
      "sources": [
        {
          "title": "Casa del Popolo listings",
          "url": "https://casadelpopolo.com/en/events/casa-del-popolo",
          "note": "Venue-specific events, addresses and booking links."
        },
        {
          "title": "Suoni Per Il Popolo calendar",
          "url": "https://suoniperilpopolo.org/program/calendar",
          "note": "The festival calendar shows how the room is used in the wider Montréal music circuit."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-11-04",
      reviewBy: "2026-12-04",
      accessUrl: "https://casadelpopolo.com/en/events/casa-del-popolo",
      sources: [
        {
          title: "Casa del Popolo listings",
          url: "https://casadelpopolo.com/en/events/casa-del-popolo",
          note: "Venue-specific events, addresses and booking links."
        },
        {
          title: "Suoni Per Il Popolo calendar",
          url: "https://suoniperilpopolo.org/program/calendar",
          note: "The festival calendar shows how the room is used in the wider Montréal music circuit."
        }
      ]
    },
  ],
  "watch-kinetic-sculpture-find-its-pace-in-new-plymouth": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "scope": "public_programme",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://govettbrewster.com/exhibitions/2026/len-lye-energies",
      "sources": [
        {
          "title": "Frequency Shift opening programme",
          "url": "https://govettbrewster.com/events/event/E32079D3636",
          "note": "The separate public opening on 5 December includes a scheduled performance of Trilogy."
        },
        {
          "title": "Len Lye: Energies exhibition",
          "url": "https://govettbrewster.com/exhibitions/2026/len-lye-energies",
          "note": "The gallery lists the exhibition dates and identifies individual kinetic works. Check activation and access separately for your visit."
        },
        {
          "title": "Gallery visitor information",
          "url": "https://govettbrewster.com/visit/plan-your-visit",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
    {
      scope: "public_programme",
      reviewBy: "2026-12-05",
      accessUrl: "https://govettbrewster.com/events/event/E32079D3636",
      sources: [
        {
          title: "Frequency Shift opening programme",
          url: "https://govettbrewster.com/events/event/E32079D3636",
          note: "Published visitor information for the access described in this guide."
        },
        {
          title: "Len Lye: Energies exhibition",
          url: "https://govettbrewster.com/exhibitions/2026/len-lye-energies",
          note: "Provides background, itinerary or practical details for the visit described here."
        },
        {
          title: "Gallery visitor information",
          url: "https://govettbrewster.com/visit/plan-your-visit",
          note: "Provides background, itinerary or practical details for the visit described here."
        }
      ],
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-11-20"
    },
  ],
  "seattle-kexp-live-studio-viewing": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.kexp.org/visit/in-studio/",
      "sources": [
        {
          "title": "KEXP public in-studio viewing",
          "url": "https://www.kexp.org/visit/in-studio/",
          "note": "Current same-day ticket and return windows, accessibility and audience rules."
        },
        {
          "title": "KEXP Gathering Space",
          "url": "https://www.kexp.org/visit/gathering-space/",
          "note": "Public opening information for a visit without a studio session."
        },
        {
          "title": "KEXP public in-studio calendar",
          "url": "https://www.kexp.org/events/kexp-events/?category=in-studio&category=public",
          "note": "Current and upcoming sessions listed for public viewing."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-11-04",
      reviewBy: "2026-12-04",
      accessUrl: "https://www.kexp.org/visit/in-studio/",
      sources: [
        {
          title: "KEXP public in-studio viewing",
          url: "https://www.kexp.org/visit/in-studio/",
          note: "Current same-day ticket and return windows, accessibility and audience rules."
        },
        {
          title: "KEXP Gathering Space",
          url: "https://www.kexp.org/visit/gathering-space/",
          note: "Public opening information for a visit without a studio session."
        },
        {
          title: "KEXP public in-studio calendar",
          url: "https://www.kexp.org/events/kexp-events/?category=in-studio&category=public",
          note: "Current and upcoming sessions listed for public viewing."
        }
      ]
    },
  ],
  "watch-a-stage-made-of-water": [
    {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-12",
      reviewBy: "2026-12-11",
      accessUrl: "https://www.nhahatmuaroithanglong.com.vn/",
      sources: [
        {
          title: "Thang Long Water Puppet Theatre: ticket booking",
          url: "https://nhahatmuaroithanglong.vn/en/ticket-book/",
          note: "Official theatre description of the public performance, water stage, bamboo control rods, concealed puppeteers, live instruments and Hoan Kiem location."
        },
        {
          title: "Thang Long Water Puppet Theatre: official e-ticket site",
          url: "https://www.nhahatmuaroithanglong.com.vn/",
          note: "First-party public seat and ticket purchase route linked from the theatre's own policy pages."
        },
        {
          title: "Thang Long Water Puppet Theatre: ticket delivery policy",
          url: "https://nhahatmuaroithanglong.vn/en/chinh-sach/chinh-sach-giao-nhan-ve/",
          note: "Current first-party policy stating that successful online bookings receive an e-ticket by email for presentation at entry."
        },
        {
          title: "Thang Long Water Puppet Theatre: cancellation and refund policy",
          url: "https://nhahatmuaroithanglong.vn/en/chinh-sach/chinh-sach-huy-bo-giao-dich-va-hoan-tien/",
          note: "Current first-party warning that successfully paid tickets cannot be cancelled and should be checked carefully before payment."
        }
      ]
    },
  ],
  "step-inside-madrids-surviving-pelota-court": [
    {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-14",
      reviewBy: "2026-12-10",
      accessUrl: "https://frontonbetijai.es/visita/",
      sources: [
        {
          title: "Beti Jai: visitor rules and seasonal hours",
          url: "https://frontonbetijai.es/visita/",
          note: "Official free access, October to June closing time, prohibited activities and absence of toilets or water."
        },
        {
          title: "Madrid municipality: public opening of Beti Jai",
          url: "https://patrimonioypaisaje.madrid.es/portales/monumenta/es/Actividades/Apertura-al-publico-del-fronton-Beti-Jai/?vgnextchannel=5f4c4d5e77b3e610VgnVCM2000001f4a900aRCRD&vgnextfmt=default&vgnextoid=264df65ccdd2e810VgnVCM1000001d4a900aRCRD",
          note: "Municipal context, public opening and interpretation-centre role."
        }
      ]
    },
  ],
  "fold-the-pastry-before-the-first-bite": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://fareharbor.com/embeds/book/cookinglisbon/items/296222/?full-items=yes&flow=704737",
      "sources": [
        {
          "title": "Cooking Lisbon: Pastéis de Nata Experience",
          "url": "https://www.cookinglisbon.com/pasteis-de-nata-experience",
          "note": "Cooking Lisbon’s description of the pastry class. Use the live booking listing for dates and party conditions."
        },
        {
          "title": "Cooking Lisbon: public class booking",
          "url": "https://fareharbor.com/embeds/book/cookinglisbon/items/296222/?full-items=yes&flow=704737",
          "note": "Cooking Lisbon’s live booking listing for the 90-minute class. Confirm conditions for the actual party before paying."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-14",
      reviewBy: "2026-12-10",
      accessUrl: "https://www.cookinglisbon.com/pasteis-de-nata-experience",
      sources: [
        {
          title: "Cooking Lisbon: Pastéis de Nata Experience",
          url: "https://www.cookinglisbon.com/pasteis-de-nata-experience",
          note: "Current English programme, dough preparation, duration, address and class conditions."
        },
        {
          title: "Cooking Lisbon: public class booking",
          url: "https://fareharbor.com/embeds/book/cookinglisbon/items/296222/?full-items=yes&flow=704737",
          note: "Upcoming October 2026 sessions verified. Group-size conditions differ from the English class page."
        }
      ]
    },
  ],
  "let-the-ferry-redraw-istanbul": [
    {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-12",
      reviewBy: "2026-12-11",
      accessUrl: "https://sehirhatlari.istanbul/en/timetables",
      sources: [
        {
          title: "Şehir Hatları: current timetables",
          url: "https://sehirhatlari.istanbul/en/timetables",
          note: "Official route and timetable finder for current inner-city, Bosphorus, Golden Horn and island services. Times and operations can change."
        },
        {
          title: "Şehir Hatları: about the public ferry company",
          url: "https://sehirhatlari.istanbul/en/corporate/about-us-215",
          note: "Official company context for municipal ownership, public sea transport, piers, ferries and passenger scale. It is not an independent service review."
        }
      ]
    },
  ],
  "lift-a-pattern-from-the-water": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.lesartsturcs.com/product/turkish-ebru-marbling-workshop-in-istanbul/",
      "sources": [
        {
          "title": "Les Arts Turcs: Turkish Ebru Marbling Workshop",
          "url": "https://www.lesartsturcs.com/product/turkish-ebru-marbling-workshop-in-istanbul/",
          "note": "First-party workshop description, duration, languages, location and reservation route. Availability and teaching quality are not independently assessed."
        },
        {
          "title": "Türkiye Ministry of Culture and Tourism: Ebru",
          "url": "https://yakegm.ktb.gov.tr/TR-345124/ebru-turkish-art-of-marbling.html",
          "note": "Official cultural context on paper marbling, materials and master-apprentice transmission. The heritage recognition concerns the practice, not this provider."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-12",
      reviewBy: "2026-12-11",
      accessUrl: "https://www.lesartsturcs.com/product/turkish-ebru-marbling-workshop-in-istanbul/",
      sources: [
        {
          title: "Les Arts Turcs: Turkish Ebru Marbling Workshop",
          url: "https://www.lesartsturcs.com/product/turkish-ebru-marbling-workshop-in-istanbul/",
          note: "First-party workshop description, duration, languages, location and reservation route. Availability and teaching quality are not independently assessed."
        },
        {
          title: "Türkiye Ministry of Culture and Tourism: Ebru",
          url: "https://yakegm.ktb.gov.tr/TR-345124/ebru-turkish-art-of-marbling.html",
          note: "Official cultural context on paper marbling, materials and master-apprentice transmission. The heritage recognition concerns the practice, not this provider."
        }
      ]
    },
  ],
  "marble-steam-istanbul": [
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-12",
      reviewBy: "2026-12-11",
      accessUrl: "https://www.hurremsultanhamami.com/en",
      sources: [
        {
          title: "Hürrem Sultan Hamam: rituals and reservation route",
          url: "https://www.hurremsultanhamami.com/en",
          note: "First-party description of the public rituals, duration, daily service and booking route. Prices and availability remain with the operator."
        },
        {
          title: "Istanbul Metropolitan Municipality: Haseki Hürrem Sultan Hamamı",
          url: "https://kulturelmiras.ibb.istanbul/haseki-hurrem-sultan-hamami/",
          note: "Municipal cultural-heritage record for the building. It does not assess the present-day visitor service."
        }
      ]
    },
  ],
  "make-something-from-the-broken-pieces": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://experiencegaudibarcelona.com/es/",
      "sources": [
        {
          "title": "Mosaiccos: current workshop booking",
          "url": "https://experiencegaudibarcelona.com/es/",
          "note": "First-party two-hour format, materials and finishing, studio address and live booking route. Other workshops on the same page have different terms."
        },
        {
          "title": "Mosaiccos: mosaic classes and collection",
          "url": "https://mosaiccos.com/activity/mosaic-classes/",
          "note": "Operator's explanation of introductory visitor classes, tools and staff grouting, including the need to arrange later collection."
        },
        {
          "title": "Barcelona Turisme: family art workshops",
          "url": "https://www.barcelonaturisme.com/wv3/en/page/5197/.html",
          "note": "Official city tourism context for trencadís and Mosaiccos workshops. Use the operator's current booking terms rather than a tourism listing's price."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-13",
      reviewBy: "2026-12-12",
      accessUrl: "https://experiencegaudibarcelona.com/es/",
      sources: [
        {
          title: "Mosaiccos: current workshop booking",
          url: "https://experiencegaudibarcelona.com/es/",
          note: "First-party two-hour format, materials and finishing, studio address and live booking route. Other workshops on the same page have different terms."
        },
        {
          title: "Mosaiccos: mosaic classes and collection",
          url: "https://mosaiccos.com/activity/mosaic-classes/",
          note: "Operator's explanation of introductory visitor classes, tools and staff grouting, including the need to arrange later collection."
        },
        {
          title: "Barcelona Turisme: family art workshops",
          url: "https://www.barcelonaturisme.com/wv3/en/page/5197/.html",
          note: "Official city tourism context for trencadís and Mosaiccos workshops. Use the operator's current booking terms rather than a tourism listing's price."
        }
      ]
    },
  ],
  "make-the-bagel-before-new-york-serves-it": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.bagelup.com/",
      "sources": [
        {
          "title": "BagelUp: public classes and current format",
          "url": "https://www.bagelup.com/",
          "note": "First-party description of weekend public classes, hands-on rolling, boiling and baking, the meal, take-home bagels and the current booking route."
        },
        {
          "title": "BagelUp: company and bagel-culture context",
          "url": "https://www.bagelup.com/story",
          "note": "The company's own account of its founders, New York BagelFest and the visitor programme. It is useful for provenance, not independent quality assessment."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-13",
      reviewBy: "2026-12-12",
      accessUrl: "https://www.bagelup.com/",
      sources: [
        {
          title: "BagelUp: public classes and current format",
          url: "https://www.bagelup.com/",
          note: "First-party description of weekend public classes, hands-on rolling, boiling and baking, the meal, take-home bagels and the current booking route."
        },
        {
          title: "BagelUp: company and bagel-culture context",
          url: "https://www.bagelup.com/story",
          note: "The company's own account of its founders, New York BagelFest and the visitor programme. It is useful for provenance, not independent quality assessment."
        }
      ]
    },
  ],
  "follow-the-fizz-through-a-working-factory": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://brooklynseltzermuseum.org/plan-your-visit/",
      "sources": [
        {
          "title": "Brooklyn Seltzer Museum: plan your visit",
          "url": "https://brooklynseltzermuseum.org/plan-your-visit/",
          "note": "First-party current hours, public admission, ticket-only access, active-works setting, accessibility notice, address and booking route."
        },
        {
          "title": "Brooklyn Seltzer Museum: current tour overview",
          "url": "https://brooklynseltzermuseum.org/",
          "note": "First-party listing of the public Museum and Factory Tour, typical Friday timing, stated 80-minute duration and current public pricing."
        },
        {
          "title": "Brooklyn Seltzer Museum: about the works",
          "url": "https://brooklynseltzermuseum.org/about-us/",
          "note": "The museum's account of its relationship with Brooklyn Seltzer Boys and Gomberg Seltzer Works, and of the production, science and cultural scope of the tour."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-13",
      reviewBy: "2026-12-12",
      accessUrl: "https://brooklynseltzermuseum.org/plan-your-visit/",
      sources: [
        {
          title: "Brooklyn Seltzer Museum: plan your visit",
          url: "https://brooklynseltzermuseum.org/plan-your-visit/",
          note: "First-party current hours, public admission, ticket-only access, active-works setting, accessibility notice, address and booking route."
        },
        {
          title: "Brooklyn Seltzer Museum: current tour overview",
          url: "https://brooklynseltzermuseum.org/",
          note: "First-party listing of the public Museum and Factory Tour, typical Friday timing, stated 80-minute duration and current public pricing."
        },
        {
          title: "Brooklyn Seltzer Museum: about the works",
          url: "https://brooklynseltzermuseum.org/about-us/",
          note: "The museum's account of its relationship with Brooklyn Seltzer Boys and Gomberg Seltzer Works, and of the production, science and cultural scope of the tour."
        }
      ]
    },
  ],
  "open-the-other-side-of-ellis-island": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://saveellisisland.org/tour/",
      "sources": [
        {
          "title": "Save Ellis Island: current Hard Hat Tour",
          "url": "https://saveellisisland.org/tour/",
          "note": "First-party current tour length, daily schedule, public ticket route, separate ferry requirement, minimum age and description of the hospital complex."
        },
        {
          "title": "Save Ellis Island: Hard Hat Tour FAQ",
          "url": "https://saveellisisland.org/tour/faq/",
          "note": "First-party route, footwear, hard-hat, distance, stairs, mobility, weather, language, escort and arrival constraints for planning the visit."
        },
        {
          "title": "Save Ellis Island: organisation and preservation role",
          "url": "https://saveellisisland.org/about/",
          "note": "First-party account of the organisation's National Park Service partnership, the 2014 public opening and the preservation purpose supported by the tours."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-13",
      reviewBy: "2026-12-12",
      accessUrl: "https://saveellisisland.org/tour/",
      sources: [
        {
          title: "Save Ellis Island: current Hard Hat Tour",
          url: "https://saveellisisland.org/tour/",
          note: "First-party current tour length, daily schedule, public ticket route, separate ferry requirement, minimum age and description of the hospital complex."
        },
        {
          title: "Save Ellis Island: Hard Hat Tour FAQ",
          url: "https://saveellisisland.org/tour/faq/",
          note: "First-party route, footwear, hard-hat, distance, stairs, mobility, weather, language, escort and arrival constraints for planning the visit."
        },
        {
          title: "Save Ellis Island: organisation and preservation role",
          url: "https://saveellisisland.org/about/",
          note: "First-party account of the organisation's National Park Service partnership, the 2014 public opening and the preservation purpose supported by the tours."
        }
      ]
    },
  ],
  "a-bowl-of-attention": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://tea-kyoto.com/flower-general-information",
      "sources": [
        {
          "title": "Camellia: Flower Teahouse programme and visitor rules",
          "url": "https://tea-kyoto.com/flower-general-information",
          "note": "First-party format, duration, age and mobility information, photography rules and shared/private distinction. Prices and availability remain with Camellia."
        },
        {
          "title": "Camellia: finding Flower Teahouse",
          "url": "https://tea-kyoto.com/find-us/flower",
          "note": "Official directions distinguish Ninenzaka’s Flower location from Garden Teahouse. Use the booking confirmation for final arrival instructions."
        },
        {
          "title": "Camellia: shared Flower booking page",
          "url": "https://tea-kyoto.com/reservation/flower",
          "note": "The public booking route for the shared programme, not a check of free places on a particular date."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-12",
      reviewBy: "2026-12-11",
      accessUrl: "https://tea-kyoto.com/flower-general-information",
      sources: [
        {
          title: "Camellia: Flower Teahouse programme and visitor rules",
          url: "https://tea-kyoto.com/flower-general-information",
          note: "First-party format, duration, age and mobility information, photography rules and shared/private distinction. Prices and availability remain with Camellia."
        },
        {
          title: "Camellia: finding Flower Teahouse",
          url: "https://tea-kyoto.com/find-us/flower",
          note: "Official directions distinguish Ninenzaka’s Flower location from Garden Teahouse. Use the booking confirmation for final arrival instructions."
        },
        {
          title: "Camellia: shared Flower booking page",
          url: "https://tea-kyoto.com/reservation/flower",
          note: "The public booking route for the shared programme, not a check of free places on a particular date."
        }
      ]
    },
  ],
  "find-a-place-through-its-scent": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://kunjyukan.jp/english/facilities/koh-labo.html",
      "sources": [
        {
          "title": "Kunjyukan: Koh-labo",
          "url": "https://kunjyukan.jp/english/facilities/koh-labo.html",
          "note": "First-party description of free permanent access, scent boxes, testers, raw materials and manufacturing displays, with photographs of the actual gallery."
        },
        {
          "title": "Kunjyukan: visitor information and calendar",
          "url": "https://www.kunjyukan.jp/english/",
          "note": "Official opening information and current events. Used to distinguish general exhibition access from scheduled programmes and closures."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-13",
      reviewBy: "2026-12-12",
      accessUrl: "https://kunjyukan.jp/english/facilities/koh-labo.html",
      sources: [
        {
          title: "Kunjyukan: Koh-labo",
          url: "https://kunjyukan.jp/english/facilities/koh-labo.html",
          note: "First-party description of free permanent access, scent boxes, testers, raw materials and manufacturing displays, with photographs of the actual gallery."
        },
        {
          title: "Kunjyukan: visitor information and calendar",
          url: "https://www.kunjyukan.jp/english/",
          note: "Official opening information and current events. Used to distinguish general exhibition access from scheduled programmes and closures."
        }
      ]
    },
  ],
  "build-a-pattern-in-colour": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.marumasu-nishimuraya.co.jp/en/contact",
      "sources": [
        {
          "title": "Marumasu Nishimuraya: Kyo-Yuzen Beginner's Course",
          "url": "https://www.marumasu-nishimuraya.co.jp/en/private",
          "note": "The studio lists the workshop formats, item-specific durations, visitor hours and New Year closure."
        },
        {
          "title": "Marumasu Nishimuraya: workshop reservation form",
          "url": "https://www.marumasu-nishimuraya.co.jp/en/contact",
          "note": "First-party public reservation form for the introductory course with requested date, time and participant count."
        },
        {
          "title": "Kyoto City Tourism: Marumasu Nishimuraya",
          "url": "https://ja.kyoto.travel/tourism/single01.php?category_id=3&tourism_id=2026",
          "note": "Official city listing confirming the central Kyoto workshop, visitor activities, location, published hours, indicative prices and reservation route."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-12",
      reviewBy: "2026-12-11",
      accessUrl: "https://www.marumasu-nishimuraya.co.jp/en/contact",
      sources: [
        {
          title: "Marumasu Nishimuraya: Kyo-Yuzen Beginner's Course",
          url: "https://www.marumasu-nishimuraya.co.jp/en/private",
          note: "Current first-party course description with Surikomi Yuzen method, 60 to 90-minute duration, item choices, hours, prices and take-home or later-assembly conditions."
        },
        {
          title: "Marumasu Nishimuraya: workshop reservation form",
          url: "https://www.marumasu-nishimuraya.co.jp/en/contact",
          note: "First-party public reservation form for the introductory course with requested date, time and participant count."
        },
        {
          title: "Kyoto City Tourism: Marumasu Nishimuraya",
          url: "https://ja.kyoto.travel/tourism/single01.php?category_id=3&tourism_id=2026",
          note: "Official city listing confirming the central Kyoto workshop, visitor activities, location, published hours, indicative prices and reservation route."
        }
      ]
    },
  ],
  "ride-from-alley-to-river": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://kctp.net/en/tour/booking",
      "sources": [
        {
          "title": "Kyoto Cycling Tour Project: Kyoto Back Street Tour",
          "url": "https://kctp.net/en/tours/backstreet",
          "note": "Current first-party route with private guided format, Kyoto Station meeting point, named neighbourhoods, three-hour duration, 15-kilometre distance, start times and pricing."
        },
        {
          "title": "Kyoto Cycling Tour Project: booking process and rider requirements",
          "url": "https://kctp.net/en/tour/booking",
          "note": "First-party public booking form explaining the confirmation sequence, two-day online deadline and minimum age, height and independent riding requirements."
        },
        {
          "title": "Kyoto City Official Travel Guide: cycling in Kyoto",
          "url": "https://kyoto.travel/en/getting-around/bike/",
          "note": "Official city guidance on mixed cycling conditions, slowing or dismounting where needed and the requirement to use designated bicycle parking."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-12",
      reviewBy: "2026-12-11",
      accessUrl: "https://kctp.net/en/tour/booking",
      sources: [
        {
          title: "Kyoto Cycling Tour Project: Kyoto Back Street Tour",
          url: "https://kctp.net/en/tours/backstreet",
          note: "Current first-party route with private guided format, Kyoto Station meeting point, named neighbourhoods, three-hour duration, 15-kilometre distance, start times and pricing."
        },
        {
          title: "Kyoto Cycling Tour Project: booking process and rider requirements",
          url: "https://kctp.net/en/tour/booking",
          note: "First-party public booking form explaining the confirmation sequence, two-day online deadline and minimum age, height and independent riding requirements."
        },
        {
          title: "Kyoto City Official Travel Guide: cycling in Kyoto",
          url: "https://kyoto.travel/en/getting-around/bike/",
          note: "Official city guidance on mixed cycling conditions, slowing or dismounting where needed and the requirement to use designated bicycle parking."
        }
      ]
    },
  ],
  "let-the-market-write-your-menu": [
    {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-13",
      reviewBy: "2026-12-12",
      accessUrl: "https://mercadobolhao.pt/en/faqs/",
      sources: [
        {
          title: "Mercado do Bolhão: visitor information",
          url: "https://mercadobolhao.pt/en/faqs/",
          note: "Official market opening hours, Sunday and holiday closures, restaurant distinction and information about entrances and lifts."
        },
        {
          title: "Mercado do Bolhão: merchants",
          url: "https://mercadobolhao.pt/en/merchants/",
          note: "First-party directory of traders and stall categories, used to support an independent ingredient-led visit rather than promise tastings or local provenance."
        },
        {
          title: "Mercado do Bolhão",
          url: "https://mercadobolhao.pt/en/",
          note: "Official market overview and publishing source for the courtyard photograph. Current events are separate from ordinary trading access."
        }
      ]
    },
  ],
  "hear-the-church-before-you-climb": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.torredosclerigos.pt/en/agenda/daily-pipe-organ-concerts/",
      "sources": [
        {
          "title": "Clérigos: daily pipe-organ concerts",
          "url": "https://www.torredosclerigos.pt/en/agenda/daily-pipe-organ-concerts/",
          "note": "First-party standing description of the noon concert and approximate duration. Check the current programme because the page also carries a month-specific heading."
        },
        {
          "title": "Clérigos: the architectural complex",
          "url": "https://www.torredosclerigos.pt/en/clerigos-architectural-complex/",
          "note": "Official account of the church and its twin Iberian organs, restoration and daily use. Also identifies the interior photograph and photographer."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-13",
      reviewBy: "2026-12-12",
      accessUrl: "https://www.torredosclerigos.pt/en/agenda/daily-pipe-organ-concerts/",
      sources: [
        {
          title: "Clérigos: daily pipe-organ concerts",
          url: "https://www.torredosclerigos.pt/en/agenda/daily-pipe-organ-concerts/",
          note: "First-party standing description of the noon concert and approximate duration. Check the current programme because the page also carries a month-specific heading."
        },
        {
          title: "Clérigos: the architectural complex",
          url: "https://www.torredosclerigos.pt/en/clerigos-architectural-complex/",
          note: "Official account of the church and its twin Iberian organs, restoration and daily use. Also identifies the interior photograph and photographer."
        }
      ]
    },
  ],
  "paint-the-pattern-you-noticed": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.vidra.pt/en/workshops/azulejos",
      "sources": [
        {
          "title": "Oficina Vidra: Tile Painting Workshop",
          "url": "https://www.vidra.pt/en/workshops/azulejos",
          "note": "Current first-party schedule and booking route with duration, price, guided format, address, cancellation terms and next-day tile collection condition."
        },
        {
          "title": "Visit Porto: heritage attractions",
          "url": "https://visitporto.travel/en-GB/attraction/heritage",
          "note": "Official city destination context for hand-painted azulejo façades at Carmo Church and Capela das Almas. It does not validate or review the workshop."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-12",
      reviewBy: "2026-12-11",
      accessUrl: "https://www.vidra.pt/en/workshops/azulejos",
      sources: [
        {
          title: "Oficina Vidra: Tile Painting Workshop",
          url: "https://www.vidra.pt/en/workshops/azulejos",
          note: "Current first-party schedule and booking route with duration, price, guided format, address, cancellation terms and next-day tile collection condition."
        },
        {
          title: "Visit Porto: heritage attractions",
          url: "https://visitporto.travel/en-GB/attraction/heritage",
          note: "Official city destination context for hand-painted azulejo façades at Carmo Church and Capela das Almas. It does not validate or review the workshop."
        }
      ]
    },
  ],
  "taste-what-time-does-to-port": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.taylor.pt/us/visit-taylors/port-cellars",
      "sources": [
        {
          "title": "Taylor's: Port cellar visits",
          "url": "https://www.taylor.pt/us/visit-taylors/port-cellars",
          "note": "Producer's visitor page with audio-guide format, ticket options, tasting, opening details and the exact Gaia address."
        },
        {
          "title": "Taylor's: ageing and Port styles",
          "url": "https://www.taylor.pt/us/what-is-port-wine/port-ageing-styles",
          "note": "Producer's explanation of how vessels and maturation shape Port. Used for technical context, not an independent quality ranking."
        },
        {
          "title": "Instituto dos Vinhos do Douro e do Porto: Special Categories",
          "url": "https://www.ivdp.pt/en/wines/port-wines/special-categories",
          "note": "Reference for how age, vintage and time in wood distinguish categories of Port. It does not review Taylor’s tasting."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-12",
      reviewBy: "2026-12-11",
      accessUrl: "https://www.taylor.pt/us/visit-taylors/port-cellars",
      sources: [
        {
          title: "Taylor's: Port cellar visits",
          url: "https://www.taylor.pt/us/visit-taylors/port-cellars",
          note: "Producer's visitor page with audio-guide format, ticket options, tasting, opening details and the exact Gaia address."
        },
        {
          title: "Taylor's: ageing and Port styles",
          url: "https://www.taylor.pt/us/what-is-port-wine/port-ageing-styles",
          note: "Producer's explanation of how vessels and maturation shape Port. Used for technical context, not an independent quality ranking."
        }
      ]
    },
  ],
  "make-room-in-the-steam": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.rajaportinsauna.fi/",
      "sources": [
        {
          "title": "Pispala Sauna Association: Rajaportti hours",
          "url": "https://www.rajaportinsauna.fi/",
          "note": "The Pispala Sauna Association lists ordinary public sessions and Christmas and New Year exceptions."
        },
        {
          "title": "Visit Tampere: Pyykkimettä Park",
          "url": "https://visittampere.fi/en/destination/pyykkimetta-park/",
          "note": "An optional public viewpoint on the Pispala ridge before the sauna."
        },
        {
          "title": "Visit Tampere: Rajaportti Sauna",
          "url": "https://visittampere.fi/en/destination/rajaportti-sauna-oldest-public-sauna-in-finland/",
          "note": "Public destination listing for the sauna’s location, historic public status and route to current venue information."
        },
        {
          "title": "Visit Tampere: how to use a public sauna",
          "url": "https://visittampere.fi/en/articles/how-to-public-sauna/",
          "note": "General visitor guidance on public-sauna etiquette and checking the venue’s current arrangements. It is not Rajaportti-specific access evidence."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-12",
      reviewBy: "2026-12-11",
      accessUrl: "https://www.rajaportinsauna.fi/",
      sources: [
        {
          title: "Pispala Sauna Association: Rajaportti hours",
          url: "https://www.rajaportinsauna.fi/",
          note: "Operator’s weekly public hours, address, phone and special session notices in Finnish."
        },
        {
          title: "Visit Tampere: Pyykkimettä Park",
          url: "https://visittampere.fi/en/destination/pyykkimetta-park/",
          note: "An optional public viewpoint on the Pispala ridge before the sauna."
        },
        {
          title: "Visit Tampere: Rajaportti Sauna",
          url: "https://visittampere.fi/en/destination/rajaportti-sauna-oldest-public-sauna-in-finland/",
          note: "Public destination listing for the sauna’s location, historic public status and route to current venue information."
        },
        {
          title: "Visit Tampere: how to use a public sauna",
          url: "https://visittampere.fi/en/articles/how-to-public-sauna/",
          note: "General visitor guidance on public-sauna etiquette and checking the venue’s current arrangements. It is not Rajaportti-specific access evidence."
        }
      ]
    },
  ],
  "cook-lima-beyond-the-ceviche": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://skykitchen.pe/",
      "sources": [
        {
          "title": "SkyKitchen: classes and menus",
          "url": "https://skykitchen.pe/",
          "note": "Peruvian Classics menu, duration, languages and separate add-ons."
        },
        {
          "title": "SkyKitchen: class descriptions",
          "url": "https://skykitchen.pe/classes/",
          "note": "Programme distinctions, not an independent restaurant review."
        },
        {
          "title": "SkyKitchen: reservation conditions",
          "url": "https://skykitchen.pe/contact/",
          "note": "Session times, minimum numbers and advance confirmation."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-17",
      reviewBy: "2026-12-10",
      accessUrl: "https://skykitchen.pe/",
      sources: [
        {
          title: "SkyKitchen: classes and menus",
          url: "https://skykitchen.pe/",
          note: "Peruvian Classics menu, duration, languages and separate add-ons."
        },
        {
          title: "SkyKitchen: class descriptions",
          url: "https://skykitchen.pe/classes/",
          note: "Programme distinctions, not an independent restaurant review."
        },
        {
          title: "SkyKitchen: reservation conditions",
          url: "https://skykitchen.pe/contact/",
          note: "Session times, minimum numbers and advance confirmation."
        }
      ]
    },
  ],
  "read-stockholm-around-a-rescued-ship": [
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-14",
      reviewBy: "2026-12-10",
      accessUrl: "https://www.vasamuseet.se/en/visit/guided-tours",
      sources: [
        {
          title: "Vasa Museum: public guided tours",
          url: "https://www.vasamuseet.se/en/visit/guided-tours",
          note: "Included twenty-five-minute format, languages and party-size boundary. Updated September 2026."
        },
        {
          title: "Vasa Museum: hours and admission",
          url: "https://www.vasamuseet.se/en/visit/hours--admission",
          note: "Updated 8 October 2026. Card payment, accompanied children and no advance-ticket queue guarantee."
        }
      ]
    },
  ],
  "step-into-the-dance": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-04",
      "accessUrl": "https://www.fono.hu/hu/programok/",
      "sources": [
        {
          "title": "Fonó Budai Zeneház: current programme",
          "url": "https://www.fono.hu/hu/programok/",
          "note": "Current venue calendar with listed táncház events, event times and ticket or free-programme markers. Dates, entry and format can change."
        },
        {
          "title": "UNESCO: Táncház method",
          "url": "https://ich.unesco.org/en/BSP/tnchz-method-a-hungarian-model-for-the-transmission-of-intangible-cultural-heritage-00515",
          "note": "Practice-level context for learning folk dance and music through live accompaniment, observation and participation. It does not review Fonó or a named event."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-12",
      reviewBy: "2026-12-11",
      accessUrl: "https://www.fono.hu/hu/programok/",
      sources: [
        {
          title: "Fonó Budai Zeneház: current programme",
          url: "https://www.fono.hu/hu/programok/",
          note: "Current venue calendar with listed táncház events, event times and ticket or free-programme markers. Dates, entry and format can change."
        },
        {
          title: "UNESCO: Táncház method",
          url: "https://ich.unesco.org/en/BSP/tanchaz-method-a-hungarian-model-for-the-transmission-of-intangible-cultural-heritage-00515?Art18=00515",
          note: "Practice-level context for learning folk dance and music through live accompaniment, observation and participation. It does not review Fonó or a named event."
        }
      ]
    },
  ],
  "a-morning-at-the-hawker-table": [
    {
      basis: "public_sources",
      scope: "public_hospitality",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-12",
      reviewBy: "2026-12-11",
      accessUrl: "https://www.nea.gov.sg/our-services/hawker-management",
      sources: [
        {
          title: "National Environment Agency: managing hawker centres and markets",
          url: "https://www.nea.gov.sg/our-services/hawker-management",
          note: "Current government overview with a map of managed hawker centres and published closure information. Individual stall schedules and menus still require direct confirmation."
        },
        {
          title: "National Environment Agency: Hawker Culture",
          url: "https://www.nea.gov.sg/our-services/hawker-management/programmes-and-grants/hawker-culture",
          note: "Government context for hawker centres as communal dining spaces and for the 2020 UNESCO inscription. It does not recommend or validate a particular stall."
        },
        {
          title: "National Heritage Board: Hawker Culture",
          url: "https://www.roots.gov.sg/ich-landing/ich/hawker-culture",
          note: "Public heritage context on the social practice of dining and mingling at Singapore hawker centres. It is not current access evidence for a named venue."
        }
      ]
    },
  ],
  "draw-with-wax-in-kampong-gelam": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://ozel.com.sg/pages/batik-tulis-workshop",
      "sources": [
        {
          "title": "OZEL SG: Batik Tulis Workshop",
          "url": "https://ozel.com.sg/pages/batik-tulis-workshop",
          "note": "Current first-party programme page with public booking, two-hour duration, beginner format, venue, materials and the canting-to-colour process. It recommends advance booking and lists age 10 and above."
        },
        {
          "title": "OZEL SG: workshop product and booking details",
          "url": "https://ozel.com.sg/products/batik-tulis-workshop",
          "note": "Current first-party product page confirming the two-hour format, venue, materials and booking steps. Its public product data reported the variant available and in stock on the review date. It lists age 12 and above, so families should confirm which minimum-age guidance applies."
        },
        {
          "title": "National Heritage Board: Batik Emporium",
          "url": "https://www.roots.gov.sg/places/places-landing/Places/landmarks/Kampong-Gelam-Citizen-Engagement/Batik-Emporium",
          "note": "Official heritage context for batik trade on Arab Street, the area's historic textile role and the melted-wax process of batik tulis. It does not review OZEL or the workshop."
        },
        {
          "title": "The Sultan: OZEL’s batik class",
          "url": "https://www.thesultan.com.sg/batik-beautiful-experience",
          "note": "Independent of the workshop booking page, the hotel confirms the two-hour format and Golden Landmark address. Its discount is a separate guest offer."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-12",
      reviewBy: "2026-12-11",
      accessUrl: "https://ozel.com.sg/pages/batik-tulis-workshop",
      sources: [
        {
          title: "OZEL SG: Batik Tulis Workshop",
          url: "https://ozel.com.sg/pages/batik-tulis-workshop",
          note: "Current first-party programme page with public booking, two-hour duration, beginner format, venue, materials and the canting-to-colour process. It recommends advance booking and lists age 10 and above."
        },
        {
          title: "OZEL SG: workshop product and booking details",
          url: "https://ozel.com.sg/products/batik-tulis-workshop",
          note: "Current first-party product page confirming the two-hour format, venue, materials and booking steps. Its public product data reported the variant available and in stock on the review date. It lists age 12 and above, so families should confirm which minimum-age guidance applies."
        },
        {
          title: "National Heritage Board: Batik Emporium",
          url: "https://www.roots.gov.sg/places/places-landing/Places/landmarks/Kampong-Gelam-Citizen-Engagement/Batik-Emporium",
          note: "Official heritage context for batik trade on Arab Street, the area's historic textile role and the melted-wax process of batik tulis. It does not review OZEL or the workshop."
        }
      ]
    },
  ],
  "walk-the-island-between-forest-and-shore": [
    {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-12",
      reviewBy: "2026-12-11",
      accessUrl: "https://www.nparks.gov.sg/visit/parks/coney-island-park/activities/hiking-nature-walks",
      sources: [
        {
          title: "NParks: hiking and nature walks at Coney Island Park",
          url: "https://www.nparks.gov.sg/visit/parks/coney-island-park/activities/hiking-nature-walks",
          note: "Current government route page for the free self-guided walk, 3.6-kilometre distance, easy rating, two-hour estimate, habitats and downloadable DIY guide."
        },
        {
          title: "NParks: Coney Island Park visitor information",
          url: "https://www.nparks.gov.sg/visit/parks/park-detail/coney-island-park",
          note: "Current government park page for opening hours, entrances, access detail, rugged terrain, safety guidance and rules around trails and wildlife."
        },
        {
          title: "NParks: birdwatching at Coney Island Park",
          url: "https://www.nparks.gov.sg/visit/parks/coney-island-park/activities/birdwatching",
          note: "Current government page locating bird hides and listing resident and migratory species recorded in the park. It is context, not a sighting guarantee."
        }
      ]
    },
  ],
  "find-the-citys-wilder-edge": [
    {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-12",
      reviewBy: "2026-12-11",
      accessUrl: "https://www.nparks.gov.sg/visit/parks/park-detail/sungei-buloh-wetland-reserve",
      sources: [
        {
          title: "NParks: Sungei Buloh Wetland Reserve",
          url: "https://www.nparks.gov.sg/visit/parks/park-detail/sungei-buloh-wetland-reserve",
          note: "Official access page with opening hours, maps, visitor entrances, habitat information and specific flood or trail closure notices."
        },
        {
          title: "NParks: Awake to Sungei Buloh Wetland Reserve",
          url: "https://www.nparks.gov.sg/publications-resources/articles/awake-to-sungei-buloh-wetland-reserve",
          note: "Darius Tay's NParks article provides context on mangroves, observation and the September-to-March migratory season. Sightings are not guaranteed."
        }
      ]
    },
  ],
  "follow-singapores-orchids-at-a-slower-pace": [
    {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-10-14",
      reviewBy: "2026-12-10",
      accessUrl: "https://sbg.nparks.gov.sg/attractions/national-orchid-garden/",
      sources: [
        {
          title: "NParks: National Orchid Garden",
          url: "https://sbg.nparks.gov.sg/attractions/national-orchid-garden/",
          note: "Updated September 2026. Separate paid admission, hours, collection and growing environments."
        },
        {
          title: "Singapore Botanic Gardens: visitor notices",
          url: "https://sbg.nparks.gov.sg/visit/notices/",
          note: "Updated October 2026. Notices must be matched to the actual space rather than assuming all grounds share a closure."
        },
        {
          title: "Singapore Botanic Gardens: general visitor information",
          url: "https://sbg.nparks.gov.sg/visit/general-info/",
          note: "Distinguishes free general grounds from the paid orchid garden."
        }
      ]
    },
  ],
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
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-02",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://carcavelossurfschool.com/surf-classes/surf-lessons-carcavelos/",
      "sources": [
        {
          "title": "Carcavelos Surf School: group lesson",
          "url": "https://carcavelossurfschool.com/surf-classes/surf-lessons-carcavelos/",
          "note": "Exact public group product, 90-minute duration, 12-plus age, equipment and cancellation terms."
        },
        {
          "title": "Carcavelos Surf School: school context",
          "url": "https://carcavelossurfschool.com/about-us/",
          "note": "Operator's institutional and instructor context, not independent safety assessment."
        }
      ]
    },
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
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-02",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.zoproject.com/service-page/calligraphy",
      "sources": [
        {
          "title": "Zó Project: Calligraphy",
          "url": "https://www.zoproject.com/service-page/calligraphy",
          "note": "Direct session length, materials, booking route and location options."
        },
        {
          "title": "Zó Project: about the paper and its makers",
          "url": "https://www.zoproject.com/about-us",
          "note": "The organisation's description of handmade dó paper and its cultural context."
        }
      ]
    },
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
      "checkedOn": "2026-11-22",
      "reviewBy": "2027-01-15",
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
    },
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
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.sagano-kanko.co.jp/en/train-info/",
      "sources": [
        {
          "title": "Sagano Scenic Railway: train information",
          "url": "https://www.sagano-kanko.co.jp/en/train-info/",
          "note": "Route, running times and date-specific operations."
        },
        {
          "title": "Sagano Scenic Railway: FAQ",
          "url": "https://www.sagano-kanko.co.jp/en/faq/",
          "note": "Separate one-way tickets, JR Pass exclusion, open car and station/wheelchair constraints."
        }
      ]
    },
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
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-22",
      "reviewBy": "2026-12-22",
      "accessUrl": "https://www.sagano-kanko.co.jp/en/train-info/",
      "sources": [
        {
          "title": "Sagano Scenic Railway: train information",
          "url": "https://www.sagano-kanko.co.jp/en/train-info/",
          "note": "Route, running times and date-specific operations."
        },
        {
          "title": "Sagano Scenic Railway: FAQ",
          "url": "https://www.sagano-kanko.co.jp/en/faq/",
          "note": "Separate one-way tickets, JR Pass exclusion, open car and station/wheelchair constraints."
        }
      ]
    },
  ],
  "climb-a-buenos-aires-building-written-like-a-poem": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-22",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://palaciobarolotours.com.ar/visitas-guiadas-diurnas/",
      "sources": [
        {
          "title": "Palacio Barolo Tours: daytime visits",
          "url": "https://palaciobarolotours.com.ar/visitas-guiadas-diurnas/",
          "note": "Bilingual tour, duration, fourteen elevator floors plus eight stair floors, balcony and weather warnings."
        },
        {
          "title": "Palacio Barolo: official building site",
          "url": "https://palaciobarolo.com.ar/?lang=en",
          "note": "Building identity and architectural context, separate from live ticket availability."
        }
      ]
    },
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
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-22",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.pizzanapoletana.org/en/pizzaiolo_napoletano_per_un_giorno",
      "sources": [
        {
          "title": "AVPN: Neapolitan Pizza Maker for one day",
          "url": "https://www.pizzanapoletana.org/en/pizzaiolo_napoletano_per_un_giorno",
          "note": "Specific amateur class, three-hour sequence, Italian/English, reservation and age-label discrepancy."
        },
        {
          "title": "AVPN: training courses and Naples school",
          "url": "https://www.pizzanapoletana.org/en/corsi",
          "note": "Distinguishes amateur and professional courses and confirms Via Capodimonte 19a."
        }
      ]
    },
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
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-22",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.lojascomhistoria.pt/lojas/conserveira-de-lisboa",
      "sources": [
        {
          "title": "Lisbon Shops with History: Conserveira de Lisboa",
          "url": "https://www.lojascomhistoria.pt/lojas/conserveira-de-lisboa",
          "note": "Municipal record for this specific shop, its history, address and published hours. Operator website unavailable at check."
        },
        {
          "title": "ConVida: Conserveira de Lisboa",
          "url": "https://convida.pt/lisboa/conserveira-de-lisboa/",
          "note": "Independent current city-guide corroboration of the Bacalhoeiros shop, not verification of stock or food quality."
        }
      ]
    },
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
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-22",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.marionety.com/small-marionette-workshop/",
      "sources": [
        {
          "title": "Marionety Truhlář: small-marionette workshop",
          "url": "https://www.marionety.com/small-marionette-workshop/",
          "note": "Small workshop for individuals and groups, prepared marionette pieces, minimum age six and advance arrangements."
        },
        {
          "title": "Prague City Tourism: Truhlář Marionettes",
          "url": "https://prague.eu/en/objevujte/truhlar-marionettes/",
          "note": "City-tourism corroboration, Boleslavská 11 and appointment-only access."
        }
      ]
    },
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
    },
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-22",
      "reviewBy": "2026-12-22",
      "accessUrl": "https://transport.vic.gov.au/route/timetable/15834",
      "sources": [
        {
          "title": "Transport Victoria: 35 City Circle timetable",
          "url": "https://transport.vic.gov.au/route/timetable/15834",
          "note": "Current official Route 35 identity, timetable and service checking. Direct automated request blocked."
        },
        {
          "title": "Visit Melbourne: getting around",
          "url": "https://www.visitmelbourne.com/Regions/Melbourne/practical-information/Getting-around.aspx",
          "note": "Official Victoria tourism description of the free clockwise W-Class service and commentary. Publicly indexed source checked."
        },
        {
          "title": "Visit Victoria: public transport",
          "url": "https://www.visitvictoria.com/practical-information/getting-here-and-around/public-transport",
          "note": "Official visitor guidance explicitly states that the City Circle tram is not wheelchair accessible."
        }
      ]
    },
  ],
  "look-out-from-inside-romes-city-wall": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-22",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.museodellemuraroma.it/en/informazioni_pratiche/biglietti",
      "sources": [
        {
          "title": "Museo delle Mura: admission",
          "url": "https://www.museodellemuraroma.it/en/informazioni_pratiche/biglietti",
          "note": "Free-entry heading, capacity limits, notices and inconsistent generic group-ticket wording."
        },
        {
          "title": "Museo delle Mura: history",
          "url": "https://museodellemuraroma.it/en/il_museo/storia",
          "note": "Gate, later adaptations and establishment of the museum, not a promise of an unchanged ancient interior."
        },
        {
          "title": "Museo delle Mura: accessibility",
          "url": "https://museodellemuraroma.it/en/node/1000031",
          "note": "Stairs, lack of lift and separate arrangements for supported sensory visits."
        }
      ]
    },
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
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-22",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://estufafria.lisboa.pt/visitar",
      "sources": [
        {
          "title": "Estufa Fria de Lisboa: visit",
          "url": "https://estufafria.lisboa.pt/visitar",
          "note": "Seasonal schedules, last admission, same-day ticketing, stairs, slopes and restrictions for minors."
        },
        {
          "title": "City of Lisbon: Estufa Fria",
          "url": "https://www.lisboa.pt/espacos-e-servicos/detalhe/estufa-fria-de-lisboa",
          "note": "Park location and municipal garden with cold, hot and dry sections."
        }
      ]
    },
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
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-22",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://visit.gent.be/en/see-do/ghent-belfry",
      "sources": [
        {
          "title": "Visit Gent: Ghent Belfry",
          "url": "https://visit.gent.be/en/see-do/ghent-belfry",
          "note": "Current Sunday 11:00–12:00 live carillonneur listing, summer-only Saturday distinction and tower-access limitations."
        },
        {
          "title": "Ghent Historic Houses: the carillon",
          "url": "https://historischehuizen.stad.gent/de/belfried/geschich-te-und-geschich-ten/das-carillon",
          "note": "Municipal heritage context for the bells and mechanism, not confirmation of an individual future session."
        }
      ]
    },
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
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-22",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.frau-tonis-parfum.com/shop/en/Fragrance-Workshop-1-pers-225.html",
      "sources": [
        {
          "title": "Frau Tonis: one-person fragrance workshop",
          "url": "https://www.frau-tonis-parfum.com/shop/en/Fragrance-Workshop-1-pers-225.html",
          "note": "Specific approximately one-hour product and fifty-millilitre composition."
        },
        {
          "title": "Frau Tonis: workshop FAQ",
          "url": "https://www.frau-tonis-parfum.com/en/faq/",
          "note": "House-fragrance combination, voucher-first booking and paid companions."
        },
        {
          "title": "Frau Tonis: appointment request",
          "url": "https://www.frau-tonis-parfum.com/shop/termin-buchung/",
          "note": "A request needs separate confirmation before the appointment is binding."
        }
      ]
    },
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
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-22",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.suhopaper.org.tw/index.php?route=information/information&information_id=98",
      "sources": [
        {
          "title": "Suho Paper Museum: making experience",
          "url": "https://www.suhopaper.org.tw/index.php?route=information/information&information_id=98",
          "note": "Fourth-floor making, forty-minute session, drying time, age, capacity and reservation conditions."
        },
        {
          "title": "Suho Paper Museum: current visitor information",
          "url": "https://www.suhopaper.org.tw/index.php?route=information/information&information_id=88",
          "note": "Opening days, companion admission and recording restrictions."
        }
      ]
    },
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
    },
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-22",
      "reviewBy": "2026-12-22",
      "accessUrl": "https://www.waverley.nsw.gov.au/recreation/parks_and_reserves/hunter_park",
      "sources": [
        {
          "title": "Waverley Council: Hunter Park",
          "url": "https://www.waverley.nsw.gov.au/recreation/parks_and_reserves/hunter_park",
          "note": "Official South Bondi location and public coastal-path approach, separate from pool admission."
        },
        {
          "title": "Waverley Council: North Bronte cliff remediation",
          "url": "https://haveyoursay.waverley.nsw.gov.au/nth-bronte-cliff-remediation",
          "note": "Continuing rockfall-related closures on the longer walk. The suggested outing is deliberately limited to Tamarama."
        },
        {
          "title": "Waverley Council: Tamarama Park",
          "url": "https://www.waverley.nsw.gov.au/recreation/parks_and_reserves/tamarama_park",
          "note": "Coastal walk destination and facilities above Tamarama Beach. On-site barriers and current notices take precedence."
        }
      ]
    },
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
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-22",
      "reviewBy": "2026-12-22",
      "accessUrl": "https://museosmetromadrid.es/estacion-de-chamberi_0/",
      "sources": [
        {
          "title": "Museos Metro Madrid: Estación de Chamberí",
          "url": "https://museosmetromadrid.es/estacion-de-chamberi_0/",
          "note": "History, free reserved guided visit, approximate duration, opening pattern and reduced-mobility statement."
        },
        {
          "title": "Museos Metro Madrid: public heritage spaces",
          "url": "https://museosmetromadrid.es/",
          "note": "Official reservation route and distinction from the network's other visitable museums."
        }
      ]
    },
  ],
  "give-kyoto-an-ordinary-bathhouse-evening": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-22",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://1010.kyoto/spot/funaokaonsen/",
      "sources": [
        {
          "title": "Kyoto bathhouse union: Funaoka Onsen, Japanese listing",
          "url": "https://1010.kyoto/spot/funaokaonsen/",
          "note": "Current Japanese hours and Tuesday closure. Translated listings conflict and should not override confirmation."
        },
        {
          "title": "Kyoto bathhouse union: how to use a sentō",
          "url": "https://1010.kyoto/how_to_use/",
          "note": "Unclothed shared bathing, washing first, towels outside tubs and optional facility cautions."
        },
        {
          "title": "Kyoto City Tourism: Funaoka Onsen",
          "url": "https://ja.kyoto.travel/tourism/single01.php?category_id=2&tourism_id=2483",
          "note": "1923 founding and registered cultural-heritage context, not a construction date for every present building or current operating hours."
        }
      ]
    },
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
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-13",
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
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-05",
      "reviewBy": "2026-11-24",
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
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-05",
      "reviewBy": "2026-12-03",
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
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.bimhuis.nl/en/calendar",
      "sources": [
        {
          "title": "BIMHUIS: live calendar",
          "url": "https://www.bimhuis.nl/en/calendar",
          "note": "Live concert listings with dates, start times and event-specific ticket links."
        },
        {
          "title": "BIMHUIS: frequently asked questions",
          "url": "https://www.bimhuis.nl/en/plan-your-visit/faq",
          "note": "Cashless payments, event ticketing and café access, with event-specific checks still needed."
        },
        {
          "title": "BIMHUIS: accessibility",
          "url": "https://www.bimhuis.nl/en/visiting-the-bimhuis/accessibility",
          "note": "Official route, seating and assistance arrangements rather than assumed universal access."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-11-05",
      reviewBy: "2026-12-05",
      accessUrl: "https://www.bimhuis.nl/en/calendar",
      sources: [
        {
          title: "BIMHUIS: live calendar",
          url: "https://www.bimhuis.nl/en/calendar",
          note: "Live concert listings with dates, start times and event-specific ticket links."
        },
        {
          title: "BIMHUIS: frequently asked questions",
          url: "https://www.bimhuis.nl/en/plan-your-visit/faq",
          note: "Cashless payments, event ticketing and café access, with event-specific checks still needed."
        },
        {
          title: "BIMHUIS: accessibility",
          url: "https://www.bimhuis.nl/en/visiting-the-bimhuis/accessibility",
          note: "Official route, seating and assistance arrangements rather than assumed universal access."
        }
      ]
    },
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
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-05",
      "accessUrl": "https://www.labombadetiempo.com/",
      "sources": [
        {
          "title": "La Bomba de Tiempo: current dates",
          "url": "https://www.labombadetiempo.com/",
          "note": "The ensemble lists the Buenos Aires Monday performances alongside other tour dates. Look for Ciudad Cultural Konex."
        },
        {
          "title": "La Bomba de Tiempo: Lunes Bomba",
          "url": "https://www.labombadetiempo.com/lunes-bomba/",
          "note": "Authorised ticket route for the selected performance. Check the date, admission terms and door time."
        },
        {
          "title": "Tickets Konex: La Bomba de Tiempo",
          "url": "https://entradas.cckonex.org/event/la-bomba-de-tiempo-2026",
          "note": "Authorised ticket source for the 2026 Konex performances."
        }
      ]
    },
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
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2026-11-30",
      "accessUrl": "https://www.labombadetiempo.com/",
      "sources": [
        {
          "title": "La Bomba de Tiempo: current dates",
          "url": "https://www.labombadetiempo.com/",
          "note": "Ensemble calendar lists November Lunes Bomba events at Ciudad Cultural Konex."
        },
        {
          "title": "La Bomba de Tiempo: Lunes Bomba",
          "url": "https://www.labombadetiempo.com/lunes-bomba/",
          "note": "Standing format, seasonal room arrangements and the venue address."
        },
        {
          "title": "Tickets Konex: La Bomba de Tiempo",
          "url": "https://entradas.cckonex.org/event/la-bomba-de-tiempo-2026",
          "note": "Authorised ticket source for the 2026 Konex performances."
        }
      ]
    },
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
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-02",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.govisland.com/things-to-do/recreation/citi-bike",
      "sources": [
        {
          "title": "Governors Island: ferry routes and timetables",
          "url": "https://www.govisland.com/plan-your-visit/ferry",
          "note": "The Trust publishes the current pier change, seasonal routes and separate ticket arrangements."
        },
        {
          "title": "Governors Island: cycling and Citi Bike",
          "url": "https://www.govisland.com/things-to-do/recreation/citi-bike",
          "note": "The Trust lists car-free paths, docking points and bicycle options."
        },
        {
          "title": "Governors Island: current visitor information",
          "url": "https://www.govisland.com/plan-your-visit",
          "note": "The Trust lists winter island hours and the Manhattan ferry from 10 South Street."
        }
      ]
    },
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
      "checkedOn": "2026-11-04",
      "reviewBy": "2026-12-31",
      "accessUrl": "https://heritageireland.ie/visit/places-to-visit/national-botanic-garden/",
      "sources": [
        {
          "title": "Heritage Ireland: National Botanic Gardens",
          "url": "https://heritageireland.ie/visit/places-to-visit/national-botanic-garden/",
          "note": "Heritage Ireland confirms free admission and winter hours from November through February."
        },
        {
          "title": "Heritage Ireland: conservation and research",
          "url": "https://heritageireland.ie/learn/conservation-research/what-we-do/",
          "note": "The OPW explains conservation and scientific work that gives context to the collection."
        }
      ]
    },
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
      "checkedOn": "2026-11-04",
      "reviewBy": "2026-12-23",
      "accessUrl": "https://www.yorkschocolatestory.com/whats-on/classic-guided-tour/",
      "sources": [
        {
          "title": "York's Chocolate Story: Classic Guided Tour",
          "url": "https://www.yorkschocolatestory.com/whats-on/classic-guided-tour/",
          "note": "Current Classic tour listing confirms guided interpretation, chocolate samples, demonstration and lolly decoration."
        },
        {
          "title": "Visit York: York's Chocolate Story",
          "url": "https://visityork.org/business-directory/yorks-chocolate-story",
          "note": "Destination listing confirms visitor access and holiday closures."
        }
      ]
    },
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
    },
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://www.jaapeden.nl/praktische-informatie/openingstijden/",
      "sources": [
        {
          "title": "Jaap Eden: season and public opening times",
          "url": "https://www.jaapeden.nl/praktische-informatie/openingstijden/",
          "note": "Public timetable lists outdoor sessions and the winter programme."
        },
        {
          "title": "Jaap Eden: rink rules",
          "url": "https://www.jaapeden.nl/praktische-informatie/huisregels/",
          "note": "Rink rules explain mandatory gloves, skating direction and use of protective equipment."
        },
        {
          "title": "Jaap Eden: frequently asked questions",
          "url": "https://www.jaapeden.nl/praktische-informatie/veelgesteldevragen/",
          "note": "Operator FAQ covers equipment hire and practical questions."
        }
      ]
    },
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
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://kayaksevilla.com/",
      "sources": [
        {
          "title": "Kayak Sevilla: guided city tour",
          "url": "https://kayaksevilla.com/",
          "note": "The operator lists the two-hour classic route, equipment and booking process. The extended and sunset options have separate timings."
        },
        {
          "title": "Kayak Sevilla: contact and launch",
          "url": "https://kayaksevilla.com/contacto/",
          "note": "Current operator contact and Jardín Americano meeting location."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-11-04",
      reviewBy: "2026-12-04",
      accessUrl: "https://kayaksevilla.com/",
      sources: [
        {
          title: "Kayak Sevilla: guided city tour",
          url: "https://kayaksevilla.com/",
          note: "The Seville operator lists the public guided kayak tour and practical starting information."
        },
        {
          title: "Kayak Sevilla: contact and launch",
          url: "https://kayaksevilla.com/contacto/",
          note: "Current operator contact and Jardín Americano meeting location."
        }
      ]
    },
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
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-20",
      "accessUrl": "https://tribunaldelasaguas.org/visitas-al-tribunal/",
      "sources": [
        {
          "title": "Tribunal de les Aigües: public visits",
          "url": "https://tribunaldelasaguas.org/visitas-al-tribunal/",
          "note": "The tribunal confirms the usual weekly sitting, free observation and the holiday exception."
        },
        {
          "title": "UNESCO: Irrigators' tribunals",
          "url": "https://ich.unesco.org/en/RL/irrigators-tribunals-of-the-spanish-mediterranean-coast-the-council-of-wise-men-of-the-plain-of-murcia-and-the-water-tribunal-of-the-plain-of-valencia-00171",
          "note": "UNESCO documents the irrigation tribunals and their public community role."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_observation",
      requiresSpecialPermission: false,
      checkedOn: "2026-11-04",
      reviewBy: "2026-12-10",
      accessUrl: "https://tribunaldelasaguas.org/visitas-al-tribunal/",
      sources: [
        {
          title: "Tribunal de les Aigües: public visits",
          url: "https://tribunaldelasaguas.org/visitas-al-tribunal/",
          note: "The tribunal confirms the Thursday noon public sitting at the Apostles Door and explains holiday exceptions.",
        },
        {
          title: "UNESCO: Irrigators' tribunals",
          url: "https://ich.unesco.org/en/RL/irrigators-tribunals-of-the-spanish-mediterranean-coast-the-council-of-wise-men-of-the-plain-of-murcia-and-the-water-tribunal-of-the-plain-of-valencia-00171",
          note: "UNESCO documents the irrigation tribunals and their public community role.",
        },
      ],
    },
    {
      basis: "public_sources",
      scope: "public_observation",
      requiresSpecialPermission: false,
      checkedOn: "2026-09-27",
      reviewBy: "2026-10-20",
      accessUrl: "https://tribunaldelasaguas.org/visitas-al-tribunal/",
      sources: [
        {
          title: "Tribunal de les Aigües: public visits",
          url: "https://tribunaldelasaguas.org/visitas-al-tribunal/",
          note: "Public observation rules, normal time, place and holiday exception.",
        },
        {
          title: "UNESCO: Irrigators' tribunals",
          url: "https://ich.unesco.org/en/RL/irrigators-tribunals-of-the-spanish-mediterranean-coast-the-council-of-wise-men-of-the-plain-of-murcia-and-the-water-tribunal-of-the-plain-of-valencia-00171",
          note: "Independent heritage context for the continuing water courts.",
        },
      ],
    },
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
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.wetlandssafari.nl/nl/english/2025-2/",
      "sources": [
        {
          "title": "Wetlands Safari: Fresh Air canoe tour",
          "url": "https://www.wetlandssafari.nl/nl/english/2025-2/",
          "note": "The year-round small-group Fresh Air tour lists Watergang, about two hours and a minimum age of seven."
        },
        {
          "title": "Wetlands Safari: questions and requirements",
          "url": "https://www.wetlandssafari.nl/nl/english/tourinformatie/faq/",
          "note": "Operator guidance on what to bring and how availability or cancellation is handled."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-11-04",
      reviewBy: "2026-12-04",
      accessUrl: "https://www.wetlandssafari.nl/nl/english/2025-2/",
      sources: [
        {
          title: "Wetlands Safari: Fresh Air canoe tour",
          url: "https://www.wetlandssafari.nl/nl/english/2025-2/",
          note: "The year-round small-group Fresh Air tour lists Watergang, about two hours and a minimum age of seven."
        },
        {
          title: "Wetlands Safari: questions and requirements",
          url: "https://www.wetlandssafari.nl/nl/english/tourinformatie/faq/",
          note: "Operator guidance on what to bring and how availability or cancellation is handled."
        }
      ]
    },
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
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2026-11-25",
      "accessUrl": "https://cyclevancouver.com/bike-tours/the-grand-tour/",
      "sources": [
        {
          "title": "Cycle City: Vancouver Grand Tour",
          "url": "https://cyclevancouver.com/bike-tours/the-grand-tour/",
          "note": "Cycle City lists the guided Grand Tour, 20 km route, five-hour duration and Hornby Street departure."
        },
        {
          "title": "Cycle City: visitor questions",
          "url": "https://cyclevancouver.com/about/faqs/",
          "note": "Operator advice on riders, rental gear and tour logistics."
        }
      ]
    },
  ],
  "see-table-mountain-from-a-kayak": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://kayakadventures.capetown/cape-town-kayaking",
      "sources": [
        {
          "title": "Kayak Adventures: Cape Town kayaking",
          "url": "https://kayakadventures.capetown/cape-town-kayaking",
          "note": "Cape Town operator lists the public sea-kayaking departure, age minimum of ten and the Mouille Point meeting point."
        },
        {
          "title": "Kayak Adventures: participation questions",
          "url": "https://kayakadventures.capetown/faqs",
          "note": "Operator FAQ covers weather, cancellations and practical conditions."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-11-04",
      reviewBy: "2026-12-04",
      accessUrl: "https://kayakadventures.capetown/cape-town-kayaking",
      sources: [
        {
          title: "Kayak Adventures: Cape Town kayaking",
          url: "https://kayakadventures.capetown/cape-town-kayaking",
          note: "Cape Town operator lists the public sea-kayaking departure, age minimum of ten and the Mouille Point meeting point."
        },
        {
          title: "Kayak Adventures: participation questions",
          url: "https://kayakadventures.capetown/faqs",
          note: "Operator FAQ covers weather, cancellations and practical conditions."
        }
      ]
    },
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
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.sloansglasgow.co.uk/ceilidh",
      "sources": [
        {
          "title": "Sloans: Friday Night Ceilidh",
          "url": "https://www.sloansglasgow.co.uk/ceilidh",
          "note": "Sloans advertises the recurring Friday Night Ceilidh in its ballroom."
        },
        {
          "title": "Sloans: ceilidh tickets",
          "url": "https://www.sloansglasgow.co.uk/book-ceilidh-tickets",
          "note": "Official route to dated Friday tickets. Check the selected event’s conditions."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-11-04",
      reviewBy: "2026-12-04",
      accessUrl: "https://www.sloansglasgow.co.uk/ceilidh",
      sources: [
        {
          title: "Sloans: Friday Night Ceilidh",
          url: "https://www.sloansglasgow.co.uk/ceilidh",
          note: "Sloans advertises the recurring Friday Night Ceilidh in its ballroom."
        },
        {
          title: "Sloans: ceilidh tickets",
          url: "https://www.sloansglasgow.co.uk/book-ceilidh-tickets",
          note: "Official route to dated Friday tickets. Check the selected event’s conditions."
        }
      ]
    },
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
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-20",
      "accessUrl": "https://www.puraceramica.pt/en/whats-on.html",
      "sources": [
        {
          "title": "PURACERÂMICA: current workshop calendar",
          "url": "https://www.puraceramica.pt/en/whats-on.html",
          "note": "Studio calendar lists specific Handbuilding dates in November and December."
        },
        {
          "title": "PURACERÂMICA: handbuilding",
          "url": "https://www.puraceramica.pt/en/handbuilding-workshop.html",
          "note": "The studio describes the beginner handbuilding class, materials and collection."
        }
      ]
    },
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
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2026-12-19",
      "accessUrl": "https://www.puraceramica.pt/en/whats-on.html",
      "sources": [
        {
          "title": "PURACERÂMICA: current workshop calendar",
          "url": "https://www.puraceramica.pt/en/whats-on.html",
          "note": "Studio calendar lists specific Handbuilding dates in November and December."
        },
        {
          "title": "PURACERÂMICA: handbuilding",
          "url": "https://www.puraceramica.pt/en/handbuilding-workshop.html",
          "note": "The studio describes the beginner handbuilding class, materials and collection."
        }
      ]
    },
  ],
  "learn-to-read-the-water-before-standing": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://manlysurfschool.com/lessons/adult-group-lesson/",
      "sources": [
        {
          "title": "Manly Surf School: adult group lessons",
          "url": "https://manlysurfschool.com/lessons/adult-group-lesson/",
          "note": "School’s current adult group lesson page distinguishes beginner sessions and explains online booking."
        },
        {
          "title": "Manly Surf School: current booking notice",
          "url": "https://manlysurfschool.com/",
          "note": "Operator confirms Manly Beach as a public lesson location."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-11-04",
      reviewBy: "2026-12-04",
      accessUrl: "https://manlysurfschool.com/lessons/adult-group-lesson/",
      sources: [
        {
          title: "Manly Surf School: adult group lessons",
          url: "https://manlysurfschool.com/lessons/adult-group-lesson/",
          note: "School’s current adult group lesson page distinguishes beginner sessions and explains online booking."
        },
        {
          title: "Manly Surf School: current booking notice",
          url: "https://manlysurfschool.com/",
          note: "Operator confirms Manly Beach as a public lesson location."
        }
      ]
    },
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
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://buenosairesbiketours.com/tours/",
      "sources": [
        {
          "title": "BA Bikes: South Circuit booking",
          "url": "https://buenosairesbiketours.com/tours/",
          "note": "The operator lists the daily South Circuit of about three and a half hours. Choose that circuit and confirm the current meeting point."
        },
        {
          "title": "BA Bikes: practical questions",
          "url": "https://buenosairesbiketours.com/faqs/",
          "note": "BA Bikes answers practical questions about equipment, routes and meeting instructions."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-11-04",
      reviewBy: "2026-12-04",
      accessUrl: "https://buenosairesbiketours.com/book-now/",
      sources: [
        {
          title: "BA Bikes: South Circuit booking",
          url: "https://buenosairesbiketours.com/book-now/",
          note: "Operator currently lists the South Circuit and its booking path."
        },
        {
          title: "BA Bikes: practical questions",
          url: "https://buenosairesbiketours.com/faqs/",
          note: "BA Bikes answers practical questions about equipment, routes and meeting instructions."
        }
      ]
    },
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
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-11-04",
      reviewBy: "2026-12-04",
      accessUrl: "https://www.cityoflondon.gov.uk/things-to-do/green-spaces/hampstead-heath/where-to-go-at-hampstead-heath/parliament-hill-lido",
      sources: [
        {
          title: "City of London: Parliament Hill Lido",
          url: "https://www.cityoflondon.gov.uk/things-to-do/green-spaces/hampstead-heath/where-to-go-at-hampstead-heath/parliament-hill-lido",
          note: "The City of London confirms year-round operation, seasonal sessions, cashless payment and possible short-notice closures."
        },
        {
          title: "Parliament Hill Lido Users' Group",
          url: "https://parliamenthilllido.org/",
          note: "The lido users’ group provides visitor context. Use the City’s page for operational decisions."
        }
      ]
    },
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
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-12",
      "accessUrl": "https://www.royalgrandpalace.th/en/attraction/khon",
      "sources": [
        {
          "title": "Sala Chalermkrung: visitor performance",
          "url": "https://salachalermkrung.com/?c=news&cid=90&m=detail",
          "note": "The theatre describes the staged Khon programme and the performance format."
        },
        {
          "title": "The Grand Palace: Khon visitor information",
          "url": "https://www.royalgrandpalace.th/en/attraction/khon",
          "note": "The Grand Palace confirms weekday 25-minute performances and a theatre-only ticket option."
        }
      ]
    },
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
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2026-12-03",
      "accessUrl": "https://www.royalgrandpalace.th/en/attraction/khon",
      "sources": [
        {
          "title": "Sala Chalermkrung: visitor performance",
          "url": "https://salachalermkrung.com/?c=news&cid=90&m=detail",
          "note": "The theatre describes the staged Khon programme and the performance format."
        },
        {
          "title": "The Grand Palace: Khon visitor information",
          "url": "https://www.royalgrandpalace.th/en/attraction/khon",
          "note": "The Grand Palace confirms weekday 25-minute performances and a theatre-only ticket option."
        }
      ]
    },
  ],
  "hear-the-band-without-a-screen-between-you": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-04",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.preservationhall.com/calendar/",
      "sources": [
        {
          "title": "Preservation Hall: live calendar",
          "url": "https://www.preservationhall.com/calendar/",
          "note": "The live venue calendar lists current ticketed sets."
        },
        {
          "title": "Preservation Hall: visitor questions",
          "url": "https://www.preservationhall.com/faq/",
          "note": "Venue FAQ gives the current primary entrance at 726 Saint Peter Street and distinguishes the café at number 730."
        }
      ]
    },
    {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-11-04",
      reviewBy: "2026-12-04",
      accessUrl: "https://www.preservationhall.com/calendar/",
      sources: [
        {
          title: "Preservation Hall: live calendar",
          url: "https://www.preservationhall.com/calendar/",
          note: "The live venue calendar lists current ticketed sets."
        },
        {
          title: "Preservation Hall: visitor questions",
          url: "https://www.preservationhall.com/faq/",
          note: "Venue FAQ gives the current primary entrance at 726 Saint Peter Street and distinguishes the café at number 730."
        }
      ]
    },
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
  "leave-room-for-dublins-next-tune": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-07",
      "reviewBy": "2026-11-15",
      "accessUrl": "https://www.cobblestonepub.ie/irish-traditional-music-sessions",
      "sources": [
        {
          "title": "The Cobblestone: traditional music sessions",
          "url": "https://www.cobblestonepub.ie/irish-traditional-music-sessions",
          "note": "Public front-bar schedule, musicians' space, listening and photography rules."
        },
        {
          "title": "The Cobblestone: visitor information",
          "url": "https://www.cobblestonepub.ie/",
          "note": "No ordinary reservations, no food and under-18 departure rule."
        },
        {
          "title": "Visit Dublin: The Cobblestone",
          "url": "https://www.visitdublin.com/cobblestone",
          "note": "Official tourism context, not validation of a future session's line-up."
        }
      ]
    },
  ],
  "read-montreal-between-the-canal-locks": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://parcs.canada.ca/lhn-nhs/qc/canallachine/activ/sentiers-trails",
      "sources": [
        {
          "title": "Parks Canada: Lachine Canal trails",
          "url": "https://parcs.canada.ca/lhn-nhs/qc/canallachine/activ/sentiers-trails",
          "note": "Path length, cycling use and 15 April to 15 November maintenance."
        },
        {
          "title": "Parks Canada: current canal works",
          "url": "https://parcs.canada.ca/lhn-nhs/qc/canallachine/visit/infrastructure/travaux-works",
          "note": "October 2026 Des Seigneurs bridge closure, signed alternatives and CN-Wellington restrictions."
        },
        {
          "title": "Parks Canada: visitor safety",
          "url": "https://parcs.canada.ca/lhn-nhs/qc/canallachine/securite-safety",
          "note": "Official preparation and safe use of the canal corridor."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-11-15",
      "accessUrl": "https://www.parcs.canada.ca/lhn-nhs/qc/canallachine/activ/sentiers-trails",
      "sources": [
        {
          "title": "Parks Canada: Lachine Canal trails",
          "url": "https://www.parcs.canada.ca/lhn-nhs/qc/canallachine/activ/sentiers-trails",
          "note": "Path length, cycling use and 15 April to 15 November maintenance."
        },
        {
          "title": "Parks Canada: current canal works",
          "url": "https://parcs.canada.ca/lhn-nhs/qc/canallachine/visit/infrastructure/travaux-works",
          "note": "October 2026 Des Seigneurs bridge closure, signed alternatives and CN-Wellington restrictions."
        },
        {
          "title": "Parks Canada: visitor safety",
          "url": "https://parcs.canada.ca/lhn-nhs/qc/canallachine/securite-safety",
          "note": "Official preparation and safe use of the canal corridor."
        }
      ]
    },
  ],
  "let-the-caller-start-the-dance": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-06",
      "accessUrl": "https://www.myceilidh.co.uk/hotscotchceilidhtickets",
      "sources": [
        {
          "title": "HotScotch Ceilidh Band: tickets for public ceilidhs",
          "url": "https://www.myceilidh.co.uk/hotscotchceilidhtickets",
          "note": "The band lists public dances, venues and ticket links by date. Check whether the hall is in the city or further out."
        },
        {
          "title": "Ghillie Dhu: what's on",
          "url": "https://ghillie-dhu.co.uk/whats-on/",
          "note": "Current venue calendar with a separate Burly Ceilidh Club listing and public event details."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-12",
      "reviewBy": "2026-11-20",
      "accessUrl": "https://www.myceilidh.co.uk/hotscotchceilidhtickets",
      "sources": [
        {
          "title": "HotScotch Ceilidh Band: tickets for public ceilidhs",
          "url": "https://www.myceilidh.co.uk/hotscotchceilidhtickets",
          "note": "First-party list of public 2026 ceilidh dates, Edinburgh-area venues and direct ticket routes. Dates and terms can change."
        },
        {
          "title": "Ghillie Dhu: what's on",
          "url": "https://ghillie-dhu.co.uk/whats-on/",
          "note": "Current venue calendar with a separate Burly Ceilidh Club listing and public event details."
        }
      ]
    },
  ],
  "give-sand-the-shape-of-a-tin-bowl": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-14",
      "reviewBy": "2026-12-10",
      "accessUrl": "https://www.nousaku.co.jp/en/factory/workshop/",
      "sources": [
        {
          "title": "Nousaku: sand-casting workshops",
          "url": "https://www.nousaku.co.jp/en/factory/workshop/",
          "note": "Ninety-minute format, objects, time slots, guardian condition and safety instructions."
        },
        {
          "title": "Nousaku: visitor factory",
          "url": "https://www.nousaku.co.jp/en/factory/",
          "note": "Advance reservations and the distinction between factory tours and workshops."
        },
        {
          "title": "Nousaku: company history",
          "url": "https://www.nousaku.co.jp/en/about/",
          "note": "The producer's account of its Takaoka metalworking history, not independent craft certification."
        }
      ]
    },
  ],
  "let-the-ice-change-a-penang-spoonful": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-14",
      "reviewBy": "2026-12-10",
      "accessUrl": "https://chendul.my/locate-us/",
      "sources": [
        {
          "title": "Penang Chendul: original location",
          "url": "https://chendul.my/locate-us/",
          "note": "Current operator address and hours. Other branches are separately listed."
        },
        {
          "title": "Penang Chendul: food",
          "url": "https://chendul.my/our-food/",
          "note": "The original chendul is listed. Marketing and customer testimonials are not used as quality evidence."
        },
        {
          "title": "JKKN: cendol cultural entry",
          "url": "https://pemetaanbudaya.jkkn.gov.my/en/senibudaya/detail/867",
          "note": "Government cultural context and regional ingredients. Its history references the operator's own account."
        }
      ]
    },
  ],
  "read-the-cellar-before-tasting-jerez": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-14",
      "reviewBy": "2026-12-10",
      "accessUrl": "https://www.tiopepe.com/en/experiences/tio-pepe-experience",
      "sources": [
        {
          "title": "Tío Pepe: basic experience",
          "url": "https://www.tiopepe.com/en/experiences/tio-pepe-experience",
          "note": "Current ninety-minute format, two-wine tasting and date-dependent language choices."
        },
        {
          "title": "Sherry regulatory council: Bodegas Tío Pepe",
          "url": "https://www.sherry.wine/sherry-wine/bodegas/bodegas-tio-pepe",
          "note": "Local bodega context and address. It is not an independent tasting review."
        }
      ]
    },
  ],
  "let-the-dog-read-the-forest": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-12",
      "reviewBy": "2026-12-11",
      "accessUrl": "https://karlictartufi.hr/en/lov-na-tartufe/",
      "sources": [
        {
          "title": "Karlić Tartufi: truffle hunting experience",
          "url": "https://karlictartufi.hr/en/lov-na-tartufe/",
          "note": "First-party public tour, tasting, year-round offering and booking route. The exact date, duration, route and inclusions require confirmation."
        },
        {
          "title": "Karlić Tartufi: family and truffle work",
          "url": "https://karlictartufi.hr/en/o-nama/",
          "note": "The family's own account of its work near Buzet and photographs of handlers and dogs. Historical and welfare claims are not independently verified."
        }
      ]
    },
  ],
  "play-the-wall-in-biarritz": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-12",
      "reviewBy": "2026-12-11",
      "accessUrl": "https://www.destination-biarritz.fr/en/activite/biarritz-athletic-club-pelote-basque/",
      "sources": [
        {
          "title": "Biarritz Athletic Club: Basque pelota initiation",
          "url": "https://cestabiarritz.fr/en/pelote-basque-initiation/",
          "note": "Current first-party description of the beginner session, three forms of pelota, 90-minute duration, minimum age and all-year operation."
        },
        {
          "title": "Destination Biarritz: Biarritz Athletic Club Pelote Basque",
          "url": "https://www.destination-biarritz.fr/en/activite/biarritz-athletic-club-pelote-basque/",
          "note": "Official destination listing with visitor format, covered fronton, languages, minimum age, indicative price and an external public online booking link."
        }
      ]
    },
  ],
  "spend-the-night-in-a-temple-town": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-12",
      "reviewBy": "2026-12-11",
      "accessUrl": "https://koyasan-shukubo.net/en/static/shukubo_instantly_reservation",
      "sources": [
        {
          "title": "Koyasan Shukubo Association: instantly bookable temple stays",
          "url": "https://koyasan-shukubo.net/en/static/shukubo_instantly_reservation",
          "note": "Current official list of six temple lodgings with instant booking and live price and availability checks, clearly separated from the request service."
        },
        {
          "title": "Koyasan Shukubo Association: Koyasan and its lodging temples",
          "url": "https://eng-shukubo.net/shukubo/",
          "note": "Official association list confirming the network of temples that offer overnight lodging to guests. It does not establish the current contents of an individual plan."
        },
        {
          "title": "Koyasan Shukubo Association: about Koyasan",
          "url": "https://eng-shukubo.net/about/index.html",
          "note": "Official place context describing Koyasan as an active monastic centre and Shingon headquarters. It is institutional context, not an independent visitor review."
        }
      ]
    },
  ],
  "colour-before-cloth": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-12",
      "reviewBy": "2026-12-11",
      "accessUrl": "https://www.ockpoptok.com/classes/natural-dyeing/",
      "sources": [
        {
          "title": "Ock Pop Tok: natural dyeing",
          "url": "https://www.ockpoptok.com/classes/natural-dyeing/",
          "note": "Class content, materials, session length and confirmation process."
        },
        {
          "title": "Ock Pop Tok: classes",
          "url": "https://www.ockpoptok.com/classes/",
          "note": "Public teaching programme and the provider’s description of its teachers and textile focus."
        }
      ]
    },
  ],
  "cut-the-first-piece-of-a-pattern": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-12",
      "reviewBy": "2026-12-11",
      "accessUrl": "https://www.palais-de-fes.com/artisan-masterclass",
      "sources": [
        {
          "title": "Palais de Fès: Artisan Masterclass from Clay to Mosaic",
          "url": "https://www.palais-de-fes.com/artisan-masterclass",
          "note": "First-party description of the two-hour visitor programme, group size, price, activities and public booking route. It is not an independent assessment."
        },
        {
          "title": "Moroccan National Tourist Office: traditional craftsmanship",
          "url": "https://www.visitmorocco.com/en/discover-morocco/traditional-craftsmanship-revisited",
          "note": "Official destination context identifying Fez with zellige and placing the tilework within Moroccan architecture and craft. It is not access evidence for the class."
        }
      ]
    },
  ],
  "the-fish-behind-the-islands": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-04",
      "accessUrl": "https://www.museumnord.no/en/our-venues/skrei/",
      "sources": [
        {
          "title": "Museum Nord: SKREI museum, aquarium and gallery",
          "url": "https://www.museumnord.no/en/our-venues/skrei/",
          "note": "Current public visitor page for The Otolith, the other SKREI arenas, opening hours, address, ticket route and transport information."
        },
        {
          "title": "Visit Lofoten: Fishing in Lofoten",
          "url": "https://visitlofoten.com/en/topic/fishing-in-lofoten/",
          "note": "Destination context for the winter skrei fishery and for museums as a land-based way to understand its role. It does not review the SKREI exhibition."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-12",
      "reviewBy": "2026-12-11",
      "accessUrl": "https://www.museumnord.no/en/our-venues/skrei/",
      "sources": [
        {
          "title": "Museum Nord: SKREI museum, aquarium and gallery",
          "url": "https://www.museumnord.no/en/our-venues/skrei/",
          "note": "Current public visitor page for The Otolith, the other SKREI arenas, opening hours, address, ticket route and transport information."
        },
        {
          "title": "Visit Lofoten: Fishing in Lofoten",
          "url": "https://visitlofoten.com/en/topic/fishing-in-lofoten/",
          "note": "Destination context for the winter skrei fishery and for museums as a land-based way to understand its role. It does not review the SKREI exhibition."
        }
      ]
    },
  ],
  "spend-an-hour-between-the-hot-rooms": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-19",
      "accessUrl": "https://www.shinsegae.com/store/entertainment/centum-spaland.do?storeCd=SC00008",
      "sources": [
        {
          "title": "Shinsegae Centum City: Spa Land",
          "url": "https://www.shinsegae.com/store/entertainment/centum-spaland.do?storeCd=SC00008",
          "note": "Shinsegae’s Korean visitor page gives the hours, four-hour admission window, extra charges and rules for children."
        },
        {
          "title": "Visit Busan: Spa Land Centum City",
          "url": "https://www.visitbusan.net/en/index.do?lang_cd=en&menuCd=DOM_000000302008001000&uc_seq=1753",
          "note": "Official destination listing with location, transport, public access and accessibility information. It is not an independent quality or safety review."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-12",
      "reviewBy": "2026-12-11",
      "accessUrl": "https://deptmapp.shinsegae.com/store/entertainment/centum-spaland.do",
      "sources": [
        {
          "title": "Shinsegae Centum City: Spa Land",
          "url": "https://deptmapp.shinsegae.com/store/entertainment/centum-spaland.do",
          "note": "Official venue page with current hours, admission prices, four-hour use limit, age conditions and practical rules. Details can change."
        },
        {
          "title": "Visit Busan: Spa Land Centum City",
          "url": "https://www.visitbusan.net/en/index.do?lang_cd=en&menuCd=DOM_000000303011001000&uc_seq=1753",
          "note": "Official destination listing with location, transport, public access and accessibility information. It is not an independent quality or safety review."
        }
      ]
    },
  ],
  "kimchi-before-the-jar": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-14",
      "accessUrl": "https://www.kimchikan.com/en",
      "sources": [
        {
          "title": "Museum Kimchikan: official English site",
          "url": "https://www.kimchikan.com/en",
          "note": "Official route to the museum's current visitor information and experience programme. Availability and reservation conditions must be confirmed here before travel."
        },
        {
          "title": "VisitKorea: Museum Kimchikan visitor programme",
          "url": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=351&vcontsId=66201",
          "note": "VisitKorea lists the museum’s visitor facilities and the advance reservation requirement for kimchi making. Individual sessions depend on the museum calendar."
        },
        {
          "title": "UNESCO: Kimjang, making and sharing kimchi",
          "url": "https://ich.unesco.org/en/decisions/8.COM/8.23",
          "note": "Practice-level context for kimjang as shared cultural knowledge. It does not establish current museum access or assess a visitor class."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-12",
      "reviewBy": "2026-12-11",
      "accessUrl": "https://www.kimchikan.com/en",
      "sources": [
        {
          "title": "Museum Kimchikan: official English site",
          "url": "https://www.kimchikan.com/en",
          "note": "Official route to the museum's current visitor information and experience programme. Availability and reservation conditions must be confirmed here before travel."
        },
        {
          "title": "VisitKorea: Museum Kimchikan visitor programme",
          "url": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=189628",
          "note": "National tourism context for the museum, its interpretation floors and documented kimchi-making programme. The page says its practical details may have changed."
        },
        {
          "title": "UNESCO: Kimjang, making and sharing kimchi",
          "url": "https://ich.unesco.org/en/decisions/8.COM/8.23",
          "note": "Practice-level context for kimjang as shared cultural knowledge. It does not establish current museum access or assess a visitor class."
        }
      ]
    },
  ],
  "the-weight-of-the-tower": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-11",
      "accessUrl": "https://castellscat.cat/public/ca",
      "sources": [
        {
          "title": "Coordinadora de Colles Castelleres de Catalunya: public schedule",
          "url": "https://castellscat.cat/public/ca",
          "note": "The Coordinadora lists upcoming performances by town, time and participating colles. Check the live listing for changes."
        },
        {
          "title": "UNESCO: Human towers",
          "url": "https://ich.unesco.org/en/RL/human-towers-00364",
          "note": "Practice-level context on castells as living intangible heritage transmitted through local groups. It does not validate a particular event or visitor access."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-12",
      "reviewBy": "2026-12-11",
      "accessUrl": "https://castellscat.cat/en/schedule?a=2026&m=09&p=189",
      "sources": [
        {
          "title": "Coordinadora de Colles Castelleres de Catalunya: public schedule",
          "url": "https://castellscat.cat/en/schedule?a=2026&m=09&p=189",
          "note": "Current September 2026 calendar listing public Barcelona performances, including times, locations and participating colles. It remains the visitor’s source for changes or cancellation."
        },
        {
          "title": "UNESCO: Human towers",
          "url": "https://ich.unesco.org/en/RL/human-towers-00364",
          "note": "Practice-level context on castells as living intangible heritage transmitted through local groups. It does not validate a particular event or visitor access."
        }
      ]
    },
  ],
  "read-a-smoke-sauna-before-the-heat": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-13",
      "reviewBy": "2026-12-12",
      "accessUrl": "https://mooska.eu/mooska-farm/",
      "sources": [
        {
          "title": "Mooska Farm: smoke sauna farm walk",
          "url": "https://mooska.eu/mooska-farm/",
          "note": "First-party current description of the three-sauna farm walk, approximate duration, prebooking, interpretation themes and smoked-meat tasting."
        },
        {
          "title": "Visit Estonia: Mooska smoke sauna farm tour",
          "url": "https://visitestonia.com/en/tour-in-mooska-smokesauna-farm-introducing-the%C2%A0heritage-of-the-smoke-sauna-tradition-in-vorumaa%C2%A0with-the%C2%A0degustation-of%C2%A0traditionally%C2%A0smoked%C2%A0meat",
          "note": "Current destination listing for the public route, approximate duration, advance booking, visitor format and direct provider contact."
        },
        {
          "title": "UNESCO: smoke sauna tradition in Võrumaa",
          "url": "https://ich.unesco.org/en/RL/smoke-sauna-tradition-in-voromaa-00951",
          "note": "Heritage context for heating, bathing, construction, meat smoking and transmission in Võrumaa. It is not access or quality evidence for a particular farm visit."
        }
      ]
    },
  ],
  "let-the-city-take-its-evening-walk": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-14",
      "reviewBy": "2026-12-13",
      "accessUrl": "https://tirana.al/uploads/files/Strolling-Tirana-A-sustainable-Mobility-Guide-for-Tirana-2021-08.pdf",
      "sources": [
        {
          "title": "Tirana Municipality: Strolling Tirana mobility guide",
          "url": "https://tirana.al/uploads/files/Strolling-Tirana-A-sustainable-Mobility-Guide-for-Tirana-2021-08.pdf",
          "note": "Municipal guide documenting pedestrian Embassy Row and its evening use as a xhiro promenade, with a mapped public route through the city."
        },
        {
          "title": "Albanian National Tourism Agency: Tirana",
          "url": "https://akt.gov.al/en/cities/tirane/",
          "note": "Current national tourism overview of the capital and its public centre, Blloku and Grand Park context. It does not establish a fixed xhiro route."
        },
        {
          "title": "MDR: Albania's evening xhiro",
          "url": "https://www.mdr.de/nachrichten/welt/osteuropa/land-leute/albanien-xhiro-spaziergang-tradition-120.html",
          "note": "Locally reported account of contemporary xhiro in Tirana, including the lakeside path and the credited Ilir Tsouko photograph used by this guide."
        }
      ]
    },
  ],
  "taste-the-distance-from-pod-to-bar": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-14",
      "reviewBy": "2026-12-13",
      "accessUrl": "https://www.clocontela.com/book-online",
      "sources": [
        {
          "title": "Cloçon Téla: reserve a chocolate-factory visit",
          "url": "https://www.clocontela.com/book-online",
          "note": "First-party appointment page publishing a 90-minute factory visit and a current price of 125 STN. The page does not promise a plantation or harvest component."
        },
        {
          "title": "São Tomé and Príncipe Tourism: local ingredients and cacao history",
          "url": "https://turismo.gov.st/en/pourquoi-sao-tome-et-principe/culture-et-patrimoine/local-ingredients",
          "note": "National tourism account of cacao's arrival, the roça system, the islands' production history and the enslaved labour behind it."
        },
        {
          "title": "UNESCO World Heritage Centre: the roças of São Tomé and Príncipe",
          "url": "https://whc.unesco.org/en/tentativelists/6644/",
          "note": "State-submitted heritage record describing the plantation landscape, cacao and coffee monoculture and the way the system transformed the islands."
        },
        {
          "title": "Wikimedia Commons: cacao pod on São Tomé",
          "url": "https://commons.wikimedia.org/wiki/File:Cabosse_de_cacao_%C3%A0_S%C3%A3o_Tom%C3%A9_(5).jpg",
          "note": "CC BY-SA photograph of a freshly opened cacao pod on the island of São Tomé. It does not depict Cloçon Téla, its factory or the current tour."
        }
      ]
    },
  ],
  "read-the-ring-before-the-horse-runs": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-15",
      "reviewBy": "2026-12-14",
      "accessUrl": "https://alka.hr/en/museum/",
      "sources": [
        {
          "title": "Alka Society: Museum and visitor information",
          "url": "https://alka.hr/en/museum/",
          "note": "Current official page publishing the Alka Museum's address and opening pattern. The page also carries unrelated template content, so only the identified museum fields are used."
        },
        {
          "title": "UNESCO: Sinjska Alka, a knights' tournament in Sinj",
          "url": "https://ich.unesco.org/en/RL/sinjska-alka-a-knights-tournament-in-sinj-00357",
          "note": "Primary heritage record describing the annual contest, three tilts, local eligibility, material care and community role. It does not publish future visitor access."
        },
        {
          "title": "Wikimedia Commons: Alka horseman",
          "url": "https://commons.wikimedia.org/wiki/File:Alka_-_Horseman.jpg",
          "note": "Image record identifying L. Carević's 9 August 2009 photograph and its CC0 public-domain dedication."
        }
      ]
    },
  ],
  "read-nubia-before-the-sail-opens": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-15",
      "reviewBy": "2026-12-14",
      "accessUrl": "https://egymonuments.gov.eg/en/museums/nubia-museum/",
      "sources": [
        {
          "title": "Egypt Ministry of Tourism and Antiquities: Nubia Museum",
          "url": "https://egymonuments.gov.eg/en/museums/nubia-museum/",
          "note": "Current official museum page with public hours, ticket information, collections, visitor rules and the garden's relationship with the Nile and Nubian village form."
        },
        {
          "title": "Experience Egypt: Nubian Culture",
          "url": "https://www.experienceegypt.eg/en/Attraction-Details/209/nubian-culture",
          "note": "Official national visitor context locating Nubian communities in Aswan and recommending the museum. The broad hospitality language is not treated as guaranteed access."
        },
        {
          "title": "Wikimedia Commons: Feluccas on the Nile at Aswan",
          "url": "https://commons.wikimedia.org/wiki/File:Nile_River,_Feluccas,_Aswan,_Egypt.jpg",
          "note": "Image record identifying Vyacheslav Argenberg's May 2007 Aswan photograph and documenting its Creative Commons Attribution 4.0 licence."
        }
      ]
    },
  ],
  "follow-kente-one-strip-at-a-time": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-15",
      "reviewBy": "2026-12-14",
      "accessUrl": "https://visitghana.com/bonwire-kente/",
      "sources": [
        {
          "title": "Visit Ghana: Bonwire Kente",
          "url": "https://visitghana.com/bonwire-kente/",
          "note": "Current national tourism listing with visitor-centre access, daily hours, contact details and a guided workshop route including an introductory try at spinning, warping and weaving."
        },
        {
          "title": "The Metropolitan Museum of Art: Royal man's kente",
          "url": "https://www.metmuseum.org/art/collection/search/894795",
          "note": "Museum object research explaining Asante kente's narrow-band loom construction, joined strips, material history, prestige and the skill required to make a complete cloth."
        },
        {
          "title": "Wikimedia Commons: Bonwire man weaving",
          "url": "https://commons.wikimedia.org/wiki/File:Bonwire_man_weaving.jpg",
          "note": "Image record identifying Sadads' 2019 photograph of traditional weaving in Bonwire and documenting its Creative Commons Attribution-ShareAlike 4.0 licence."
        }
      ]
    },
  ],
  "see-lunch-built-from-fire-stone-and-leaves": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-15",
      "reviewBy": "2026-12-14",
      "accessUrl": "https://www.samoa.travel/plan-book/activities/samoa-cultural-village",
      "sources": [
        {
          "title": "Samoa Tourism Authority: Samoa Cultural Village",
          "url": "https://www.samoa.travel/plan-book/activities/samoa-cultural-village",
          "note": "Current official listing with location, public hours, prices and umu preparation among the Cultural Village demonstrations."
        },
        {
          "title": "Samoa Tourism Authority: Samoa food guide",
          "url": "https://www.samoa.travel/experience/foodies/",
          "note": "Official food context explaining umu stages and stating that the Cultural Village programme serves umu-cooked lunch."
        },
        {
          "title": "Samoa Tourism Authority: Apia",
          "url": "https://www.samoa.travel/discover/the-islands-of-samoa/upolu-island/apia/",
          "note": "Official capital guide locating the Cultural Village on Beach Road and independently describing the meal from its stone oven."
        }
      ]
    },
  ],
  "let-the-band-open-the-dance-floor": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://bayouvermiliondistrict.org/events/tag/bal-du-dimanche/map/",
      "sources": [
        {
          "title": "Vermilionville: Bal du Dimanche calendar",
          "url": "https://bayouvermiliondistrict.org/events/tag/bal-du-dimanche/map/",
          "note": "Current first-party calendar listing named Bal du Dimanche dates, performers, times and the possibility of pre-emption."
        },
        {
          "title": "Lafayette Travel: a two-stepping good time",
          "url": "https://www.lafayettetravel.com/plan/trip-ideas-itineraries/two-stepping-good-time/",
          "note": "Official destination guidance on local dance venues and beginner two-step context. It does not guarantee instruction at Vermilionville."
        },
        {
          "title": "Lafayette Travel: Vermilionville",
          "url": "https://www.lafayettetravel.com/listing/vermilionville-living-history-museum-%26-folklife-park/1393/",
          "note": "Official venue listing and exact source for the dance photograph. Individual people, date and photographer are not named."
        },
        {
          "title": "Vermilionville: live calendar",
          "url": "https://bayouvermiliondistrict.org/events/",
          "note": "Dated Bal du Dimanche listing and current public programme."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://bayouvermiliondistrict.org/events/tag/bal-du-dimanche/map/",
      "sources": [
        {
          "title": "Vermilionville: Bal du Dimanche calendar",
          "url": "https://bayouvermiliondistrict.org/events/tag/bal-du-dimanche/map/",
          "note": "Current first-party calendar listing named Bal du Dimanche dates, performers, times and the possibility of pre-emption."
        },
        {
          "title": "Lafayette Travel: a two-stepping good time",
          "url": "https://www.lafayettetravel.com/plan/trip-ideas-itineraries/two-stepping-good-time/",
          "note": "Official destination guidance on local dance venues and beginner two-step context. It does not guarantee instruction at Vermilionville."
        },
        {
          "title": "Lafayette Travel: Vermilionville",
          "url": "https://www.lafayettetravel.com/listing/vermilionville-living-history-museum-%26-folklife-park/1393/",
          "note": "Official venue listing and exact source for the dance photograph. Individual people, date and photographer are not named."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-15",
      "reviewBy": "2026-12-14",
      "accessUrl": "https://bayouvermiliondistrict.org/events/map/",
      "sources": [
        {
          "title": "Vermilionville: events calendar",
          "url": "https://bayouvermiliondistrict.org/events/map/",
          "note": "Current first-party calendar listing named Bal du Dimanche dates, performers, times and the possibility of pre-emption."
        },
        {
          "title": "Lafayette Travel: a two-stepping good time",
          "url": "https://www.lafayettetravel.com/plan/trip-ideas-itineraries/two-stepping-good-time/",
          "note": "Official destination guidance on local dance venues and beginner two-step context. It does not guarantee instruction at Vermilionville."
        },
        {
          "title": "Lafayette Travel: Vermilionville",
          "url": "https://www.lafayettetravel.com/listing/vermilionville-living-history-museum-%26-folklife-park/1393/",
          "note": "Official venue listing and exact source for the dance photograph. Individual people, date and photographer are not named."
        }
      ]
    },
  ],
  "follow-a-sheet-back-to-the-mulberry-branch": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-15",
      "reviewBy": "2026-12-14",
      "accessUrl": "https://uzbekistan.travel/en/o/konigil-village-and-meros-paper-mill/",
      "sources": [
        {
          "title": "Uzbekistan Travel: Konigil village and Meros paper mill",
          "url": "https://uzbekistan.travel/en/o/konigil-village-and-meros-paper-mill/",
          "note": "Current national tourism guide describing the mill, its location near Samarkand, manual natural-material process, factory excursions and visitor-facing demonstration."
        },
        {
          "title": "Government directorate: Konigil Meros paper mill",
          "url": "https://www.dkm.gov.uz/en-US/bumaznaa-fabrika-konigil-meros-samarkand",
          "note": "Government project page with a 2025 gallery stating that the mill operates, production remains manual and visitors can observe the process during continuing site preparation."
        },
        {
          "title": "Wikimedia Commons: Mulberry bark preparation at Meros",
          "url": "https://commons.wikimedia.org/wiki/File:084_Mol%C3%AD_paperer_Meros_(Konigil,_Samarcanda),_pelant_les_escorces_de_morera.jpg",
          "note": "Image record identifying Enric's 2018 photograph at the Meros paper mill and documenting its Creative Commons Attribution-ShareAlike 4.0 licence."
        }
      ]
    },
  ],
  "cross-to-wards-island-and-let-toronto-recede": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-14",
      "accessUrl": "https://www.toronto.ca/explore-enjoy/toronto-island-ferries/ferry-routes-schedules/",
      "sources": [
        {
          "title": "City of Toronto: ferry routes and current schedules",
          "url": "https://www.toronto.ca/explore-enjoy/toronto-island-ferries/ferry-routes-schedules/",
          "note": "Winter schedule from 14 October, Ward's Island departures and changeable service."
        },
        {
          "title": "City of Toronto: getting around the islands",
          "url": "https://www.toronto.ca/explore-enjoy/toronto-island-ferries/getting-around/",
          "note": "Public paths, indicative walking distances, seasonal facilities and Bike Share restrictions."
        }
      ]
    },
  ],
  "bread-from-the-tonir": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-12",
      "reviewBy": "2026-12-11",
      "accessUrl": "https://tsaghkunk.am/glkhatun/",
      "sources": [
        {
          "title": "Tsaghkunk: Glkhatun and lavash making",
          "url": "https://tsaghkunk.am/glkhatun/",
          "note": "Operator description of Anna and Gohar, the baking sequence and guest participation. Archaeological and spiritual claims are not independently verified or repeated as fact."
        },
        {
          "title": "Tsaghkunk: the wider experience and reservations",
          "url": "https://tsaghkunk.am/",
          "note": "First-party description connects Glkhatun baking and tastings with a restaurant set menu. A general table reservation is not proof of a confirmed baking session."
        }
      ]
    },
  ],
  "the-vineyard-at-the-table": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-12",
      "reviewBy": "2026-12-11",
      "accessUrl": "https://www.pfarrplatz.at/en/",
      "sources": [
        {
          "title": "Mayer am Pfarrplatz: public offer",
          "url": "https://www.pfarrplatz.at/en/",
          "note": "Venue location, public dining, current menu and reservation route."
        },
        {
          "title": "Mayer am Pfarrplatz: the Heurige",
          "url": "https://www.pfarrplatz.at/en/the-heurige/",
          "note": "The venue’s own account of its wine-tavern history and food/music offer. Promotional claims are not treated as EA findings."
        }
      ]
    },
  ],
  "the-tide-brings-the-horses": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-12",
      "reviewBy": "2026-12-11",
      "accessUrl": "https://www.navigomuseum.be/en/shrimp-fishers-on-horseback",
      "sources": [
        {
          "title": "NAVIGO Fisheries Museum: shrimp fishers on horseback",
          "url": "https://www.navigomuseum.be/en/shrimp-fishers-on-horseback",
          "note": "Current heritage-holder page explaining public demonstrations, seasonal limits, tide dependence and the route to the current calendar. Individual outings can change."
        },
        {
          "title": "UNESCO: shrimp fishing on horseback in Oostduinkerke",
          "url": "https://ich.unesco.org/en/RL/shrimp-fishing-on-horseback-in-oostduinkerke-00673",
          "note": "Practice-level context on the knowledge, families and community connected to the craft. It does not provide a current viewing schedule."
        },
        {
          "title": "Visit Flanders: immaterial cultural heritage",
          "url": "https://www.visitflanders.com/en/stories/flanders-immaterial-cultural-heritage-always-impressive",
          "note": "Official regional context and the original source for Dirk van Hove’s photograph. It is not an EA review or the current event calendar."
        }
      ]
    },
  ],
  "when-the-sap-starts-to-run": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-12",
      "reviewBy": "2026-12-11",
      "accessUrl": "https://tourismeoutaouais.com/en/blog/sugar-shack-maple",
      "sources": [
        {
          "title": "Tourisme Outaouais: 2026 sugar-shack guide",
          "url": "https://tourismeoutaouais.com/en/blog/sugar-shack-maple",
          "note": "Regional tourism authority guide updated in March 2026 with public venues, dates, prices and reservation notes. The published season has ended and future dates require a fresh check."
        },
        {
          "title": "Bonjour Québec: sugar-shack introduction",
          "url": "https://www.bonjourquebec.com/en/to-see-and-do/delicious-discoveries/sugar-shacks",
          "note": "Official provincial destination context for the seasonal sugar-shack experience. It does not validate an individual Outaouais venue or future opening date."
        }
      ]
    },
  ],
  "when-the-sky-moves-as-one": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-12",
      "reviewBy": "2026-12-11",
      "accessUrl": "https://www.vadehavscentret.dk/en/tours-and-activities/black-sun/",
      "sources": [
        {
          "title": "Wadden Sea Centre: Black Sun tours",
          "url": "https://www.vadehavscentret.dk/en/tours-and-activities/black-sun/",
          "note": "Current public programme with dated guided tours, booking routes and an explicit no-guarantee boundary for a changing natural phenomenon."
        },
        {
          "title": "National Park Vadehavet: Black Sun",
          "url": "https://eng.nationalparkvadehavet.dk/experience-the-wadden-sea/animal-and-bird-life/black-sun",
          "note": "Official national-park context on the birds, marsh habitat, seasons, changing roosts and conduct that reduces disturbance. It is not a tour review."
        }
      ]
    },
  ],
  "walk-where-the-sea-was": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-12",
      "reviewBy": "2026-12-11",
      "accessUrl": "https://waddenvereniging.nl/ontdekken/agenda/",
      "sources": [
        {
          "title": "Waddenvereniging: current activities calendar",
          "url": "https://waddenvereniging.nl/ontdekken/agenda/",
          "note": "Dated public excursions with locations, times and links to details and booking. Each listing remains authoritative for current availability and requirements."
        },
        {
          "title": "Visit Wadden: mudflat walking",
          "url": "https://www.visitwadden.nl/en/visit/wadlopen",
          "note": "Regional destination guidance on qualified guides, wildlife respect and organisations offering mudflat walks. It does not assess an individual excursion for EA."
        },
        {
          "title": "Netherlands Enterprise Agency: mudflat walking permit",
          "url": "https://business.gov.nl/regulations/mud-flat-walking-permit/",
          "note": "Official government guidance confirming the Dutch permit framework for organised, guided and solo mudflat walking. It does not replace the organiser’s route and safety instructions."
        }
      ]
    },
  ],
  "begin-with-rice-not-the-bottle": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-12",
      "reviewBy": "2026-12-11",
      "accessUrl": "https://thesoolcompany.com/",
      "sources": [
        {
          "title": "The Sool Company: public Seoul experiences",
          "url": "https://thesoolcompany.com/",
          "note": "Current public offer lists a 2.5-hour hands-on makgeolli brewing class and links to its reservation route."
        },
        {
          "title": "KOREA magazine: Korean alcohol, April 2025",
          "url": "https://www.korean-culture.org/eng/webzine/202504/sub02.html",
          "note": "Ministry-published interview with Julia Mellor and a dated account of a Sool Company class. Used for context and process, not as current availability evidence."
        }
      ]
    },
  ],
  "the-pour-before-the-glass": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-12",
      "reviewBy": "2026-12-11",
      "accessUrl": "https://www.sidratrabanco.com/sidra-turismo",
      "sources": [
        {
          "title": "Sidra Trabanco: cider tourism visits",
          "url": "https://www.sidratrabanco.com/sidra-turismo",
          "note": "Current operator page for the Orígenes visit, advance booking, listed schedule, language note, route, pouring introduction and tasting. Availability can change."
        },
        {
          "title": "Turismo Asturias: Llagar Sidra Trabanco",
          "url": "https://www.turismoasturias.es/en/descubre/gastronomia/llagares/llagar-sidra-trabanco",
          "note": "Official regional listing that identifies Trabanco as a visitable cider maker and outlines the visitor route. It is not an independent quality review."
        },
        {
          "title": "UNESCO: Asturian cider culture",
          "url": "https://ich.unesco.org/en/RL/asturian-cider-culture-01959",
          "note": "Practice-level context for cider making, pouring, tasting, social spaces and the rural landscape. It does not validate Trabanco or a particular tour."
        }
      ]
    },
  ],
  "build-hudut-from-the-coconut-outward": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-19",
      "reviewBy": "2026-12-18",
      "accessUrl": "https://www.palmentogrove.com/",
      "sources": [
        {
          "title": "Palmento Grove: cultural and culinary programmes",
          "url": "https://www.palmentogrove.com/",
          "note": "Current family-run Hopkins programme page naming the team and a hands-on Garifuna cooking class."
        },
        {
          "title": "Travel Belize: a Garifuna cultural experience",
          "url": "https://www.travelbelize.org/blog/garifuna-cultural-experience/",
          "note": "Official destination context for the hudut sequence in Hopkins and the exact photograph source."
        }
      ]
    },
  ],
  "let-the-room-introduce-mindelo": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-12",
      "accessUrl": "https://lemetalo.cv/",
      "sources": [
        {
          "title": "Le Metalo Mindelo",
          "url": "https://lemetalo.cv/",
          "note": "Current direct venue site with location, opening pattern, live-music positioning and the exact performance photograph."
        },
        {
          "title": "Cabo Verde Tourism: Onda Morna Restaurante",
          "url": "https://www.turismo.cv/pt_PT/tms/restauration/onda-morna-restaurante-919?default_island=1",
          "note": "Official tourism-registry context for Mindelo's public music-and-hospitality landscape. It is not evidence for Le Metalo's nightly programme."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-19",
      "reviewBy": "2026-12-18",
      "accessUrl": "https://lemetalo.cv/",
      "sources": [
        {
          "title": "Le Metalo Mindelo",
          "url": "https://lemetalo.cv/",
          "note": "Current direct venue site with location, opening pattern, live-music positioning and the exact performance photograph."
        },
        {
          "title": "Cabo Verde Tourism: Onda Morna Restaurante",
          "url": "https://www.turismo.cv/pt_PT/tms/restauration/onda-morna-restaurante-919?default_island=1",
          "note": "Official tourism-registry context for Mindelo's public music-and-hospitality landscape. It is not evidence for Le Metalo's nightly programme."
        }
      ]
    },
  ],
  "read-prague-through-a-movement": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-18",
      "accessUrl": "https://events.hedurio.com/%C4%8COS/vip_registrace/new?event_id=1355",
      "sources": [
        {
          "title": "Česká obec sokolská: Tyrš House tour registration",
          "url": "https://events.hedurio.com/%C4%8COS/vip_registrace/new?event_id=1355",
          "note": "Sokol’s linked form shows the available dates, the 15:00 start, courtyard meeting point, cash fee and lack of step-free access. An available slot can fill."
        },
        {
          "title": "Czech Sokol: Tyrš House tours in 2026",
          "url": "https://www.sokol.eu/aktualita/komentovane-prohlidky-tyrsova-domu-pokracuji-i-v-roce-2026",
          "note": "Sokol’s 2026 announcement documents the public tour and courtyard photograph. Use its registration service for the next available visits."
        },
        {
          "title": "Prague City Tourism: Tyrš House",
          "url": "https://prague.eu/en/objevujte/tyrsuv-dum-tyrs-house-michna-palace/",
          "note": "Official city context for the complex, its architectural layers and Sokol history. It is not the reservation source."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-19",
      "reviewBy": "2026-12-18",
      "accessUrl": "https://www.sokol.eu/aktualita/komentovane-prohlidky-tyrsova-domu-pokracuji-i-v-roce-2026",
      "sources": [
        {
          "title": "Czech Sokol: Tyrš House tours in 2026",
          "url": "https://www.sokol.eu/aktualita/komentovane-prohlidky-tyrsova-domu-pokracuji-i-v-roce-2026",
          "note": "Current holder page with the recurring schedule, duration, price, meeting point and accessibility boundary. It is also the exact photograph source."
        },
        {
          "title": "Prague City Tourism: Tyrš House",
          "url": "https://prague.eu/en/objevujte/tyrsuv-dum-tyrs-house-michna-palace/",
          "note": "Official city context for the complex, its architectural layers and Sokol history. It is not the reservation source."
        }
      ]
    },
  ],
  "raise-a-room-from-a-circle": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-19",
      "reviewBy": "2026-12-18",
      "accessUrl": "https://visitkyrgyzstan.kg/tour/yurt-installation-nomadic-life/",
      "sources": [
        {
          "title": "Visit Kyrgyzstan: yurt installation and nomadic life",
          "url": "https://visitkyrgyzstan.kg/tour/yurt-installation-nomadic-life/",
          "note": "Current Rural Tourism Alliance activity page supporting visitor participation with local-family explanation. It is also the exact photograph source."
        },
        {
          "title": "Visit Kyrgyzstan: partner guesthouses",
          "url": "https://visitkyrgyzstan.kg/partners/",
          "note": "Current partner context identifying family-run rural hosts and yurt-building demonstrations. Exact booking conditions still require confirmation."
        }
      ]
    },
  ],
  "follow-the-colour-back-to-the-wool": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-19",
      "reviewBy": "2026-12-18",
      "accessUrl": "https://www.textilescusco.org/special-activity-detail/weaving-demostration/3",
      "sources": [
        {
          "title": "Center for Traditional Textiles of Cusco: weaving demonstration",
          "url": "https://www.textilescusco.org/special-activity-detail/weaving-demostration/3",
          "note": "Current direct page with the association, process, daily hours and directions."
        },
        {
          "title": "Peru Travel: discover Chinchero",
          "url": "https://www.peru.travel/stories/discover-chinchero-the-most-picturesque-town-in-the-sacred-valley",
          "note": "Official destination context for Chinchero and its textile culture. It is not the booking or access authority for the CTTC demonstration."
        }
      ]
    },
  ],
  "follow-cardboard-toward-bay-street": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-07",
      "accessUrl": "https://www.bahamas.com/plan-your-trip/things-to-do/educulture-bahamas-ltd",
      "sources": [
        {
          "title": "The Bahamas: Educulture Bahamas",
          "url": "https://www.bahamas.com/plan-your-trip/things-to-do/educulture-bahamas-ltd",
          "note": "Official current visitor listing for the museum, displays, interactive elements, hours and weekend appointment boundary."
        },
        {
          "title": "Educulture Bahamas: services",
          "url": "https://educulturebahamas.com/services/",
          "note": "Provider page for museum tours, presentations and workshops. Exact content still requires direct confirmation."
        },
        {
          "title": "Educulture Bahamas",
          "url": "https://educulturebahamas.com/",
          "note": "Exact source for the Junkanoo performance photograph used as cultural context rather than a museum-interior claim."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-19",
      "reviewBy": "2026-12-18",
      "accessUrl": "https://www.bahamas.com/plan-your-trip/things-to-do/educulture-bahamas-ltd",
      "sources": [
        {
          "title": "The Bahamas: Educulture Bahamas",
          "url": "https://www.bahamas.com/plan-your-trip/things-to-do/educulture-bahamas-ltd",
          "note": "Official current visitor listing for the museum, displays, interactive elements, hours and weekend appointment boundary."
        },
        {
          "title": "Educulture Bahamas: services",
          "url": "https://educulturebahamas.com/services/",
          "note": "Provider page for museum tours, presentations and workshops. Exact content still requires direct confirmation."
        },
        {
          "title": "Educulture Bahamas",
          "url": "https://educulturebahamas.com/",
          "note": "Exact source for the Junkanoo performance photograph used as cultural context rather than a museum-interior claim."
        }
      ]
    },
  ],
  "let-the-clay-keep-the-fingerprints": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-19",
      "reviewBy": "2026-12-18",
      "accessUrl": "https://ecorandsidimechreg.com/activites/atelier-de-poterie/",
      "sources": [
        {
          "title": "Eco-Rand Sidi Mechreg: pottery workshop",
          "url": "https://ecorandsidimechreg.com/activites/atelier-de-poterie/",
          "note": "Current venue page describing the local-women-led workshop, clay preparation, hand shaping and motifs. It is also the exact photograph source."
        },
        {
          "title": "UNESCO: pottery skills of the women of Sejnane",
          "url": "https://ich.unesco.org/en/RL/pottery-skills-of-the-women-of-sejnane-01406",
          "note": "Heritage context for the materials, techniques and transmission. It is not a visitor-access source."
        }
      ]
    },
  ],
  "move-the-stone-that-holds-the-water": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-20",
      "accessUrl": "https://paepaeoheeia.org/volunteer/",
      "sources": [
        {
          "title": "Paepae o Heʻeia: volunteer workdays",
          "url": "https://paepaeoheeia.org/volunteer/",
          "note": "Current organisation page with schedule pattern, registration, age boundary, timing, task examples and preparation. It is also the exact photograph source."
        },
        {
          "title": "Paepae o Heʻeia: the fishpond",
          "url": "https://paepaeoheeia.org/the-fishpond/",
          "note": "Organisation-led context on Heʻeia, its wall, water system and restoration."
        },
        {
          "title": "Paepae o Heʻeia: about",
          "url": "https://paepaeoheeia.org/about-us/",
          "note": "The Native Hawaiian organisation's own mission and stewardship context."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-19",
      "reviewBy": "2026-12-18",
      "accessUrl": "https://paepaeoheeia.org/volunteer/",
      "sources": [
        {
          "title": "Paepae o Heʻeia: volunteer workdays",
          "url": "https://paepaeoheeia.org/volunteer/",
          "note": "Current organisation page with schedule pattern, registration, age boundary, timing, task examples and preparation. It is also the exact photograph source."
        },
        {
          "title": "Paepae o Heʻeia: the fishpond",
          "url": "https://paepaeoheeia.org/the-fishpond/",
          "note": "Organisation-led context on Heʻeia, its wall, water system and restoration."
        },
        {
          "title": "Paepae o Heʻeia: about",
          "url": "https://paepaeoheeia.org/about-us/",
          "note": "The Native Hawaiian organisation's own mission and stewardship context."
        }
      ]
    },
  ],
  "montreal-aura-notre-dame-light-and-organ": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-11",
      "accessUrl": "https://www.basiliquenotredame.ca/en/events/the-aura-experience",
      "sources": [
        {
          "title": "Notre-Dame Basilica AURA tickets",
          "url": "https://www.basiliquenotredame.ca/en/events/the-aura-experience",
          "note": "Evening format, arrival, separate admission and photography rules."
        },
        {
          "title": "AURA creative team",
          "url": "https://momentfactory.com/products/aura",
          "note": "Production context for the use of light, architecture and sound."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2026-12-19",
      "accessUrl": "https://www.basiliquenotredame.ca/en/events/the-aura-experience",
      "sources": [
        {
          "title": "Notre-Dame Basilica AURA tickets",
          "url": "https://www.basiliquenotredame.ca/en/events/the-aura-experience",
          "note": "Evening format, arrival, separate admission and photography rules."
        },
        {
          "title": "AURA creative team",
          "url": "https://momentfactory.com/products/aura",
          "note": "Production context for the use of light, architecture and sound."
        }
      ]
    },
  ],
  "taste-the-age-of-a-parmigiano-wheel": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-27",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://www.sanpierdamiani.com/en/product/visit/",
      "sources": [
        {
          "title": "San Pier Damiani: Full Experience visit",
          "url": "https://www.sanpierdamiani.com/en/product/visit/",
          "note": "Direct programme, duration, languages, booking, tasting and access caveats."
        },
        {
          "title": "Parmigiano Reggiano: San Pier Damiani dairy",
          "url": "https://www.parmigianoreggiano.com/dairies/latteria-sociale-san-pier-damiani",
          "note": "Consortium listing confirming location, active production and public visits."
        }
      ]
    },
  ],
  "follow-shade-through-buenos-aires": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-19",
      "accessUrl": "https://buenosaires.gob.ar/vicejefatura/ambiente/jardin-botanico",
      "sources": [
        {
          "title": "Buenos Aires City: Jardín Botánico",
          "url": "https://buenosaires.gob.ar/vicejefatura/ambiente/jardin-botanico",
          "note": "City garden visitor information, seasonal hours and conditions for entry. Check the garden notice first if hours differ across listings."
        },
        {
          "title": "Buenos Aires tourism: Botanical Garden",
          "url": "https://turismo.buenosaires.gob.ar/en/atractivo/botanical-garden",
          "note": "Palermo setting and ordinary public visit, not the different Recoleta park."
        },
        {
          "title": "Argentina: Carlos Thays Botanical Garden heritage",
          "url": "https://www.argentina.gob.ar/jardin-botanico-carlos-thays",
          "note": "Landscape context and the named Luis Picarelli photograph. Not current greenhouse admission information."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://buenosaires.gob.ar/gcaba_historico/vicejefatura/ambiente/jardin-botanico",
      "sources": [
        {
          "title": "Buenos Aires City: Jardín Botánico",
          "url": "https://buenosaires.gob.ar/gcaba_historico/vicejefatura/ambiente/jardin-botanico",
          "note": "Current seasonal hours, free admission, last entry and weather closures. Despite the archive-style URL, the page contains 2026 notices."
        },
        {
          "title": "Buenos Aires tourism: Botanical Garden",
          "url": "https://turismo.buenosaires.gob.ar/en/atractivo/botanical-garden",
          "note": "Palermo setting and ordinary public visit, not the different Recoleta park."
        },
        {
          "title": "Argentina: Carlos Thays Botanical Garden heritage",
          "url": "https://www.argentina.gob.ar/jardin-botanico-carlos-thays",
          "note": "Landscape context and the named Luis Picarelli photograph. Not current greenhouse admission information."
        }
      ]
    },
  ],
  "make-the-irish-ring-you-can-read": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://silverworks.ie/workshop/make-your-own-claddagh-ring-workshop/",
      "sources": [
        {
          "title": "Silver Works: Make Your Own Claddagh Ring",
          "url": "https://silverworks.ie/workshop/make-your-own-claddagh-ring-workshop/",
          "note": "Specific two-hour beginner class, supplied strip, supervised role, minimum age and stair restrictions."
        },
        {
          "title": "Silver Works: workshop overview",
          "url": "https://silverworks.ie/workshops/",
          "note": "Separate class formats and confirmation of the actual venue, not independent quality assessment."
        }
      ]
    },
  ],
  "give-trastevere-a-garden-paced-afternoon": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-13",
      "accessUrl": "https://ortobotanico.web.uniroma1.it/index.php/it",
      "sources": [
        {
          "title": "Sapienza: Orto Botanico di Roma",
          "url": "https://ortobotanico.web.uniroma1.it/index.php/it",
          "note": "Current visitor entrance, hours, payment guidance and dated notices."
        },
        {
          "title": "Sapienza botanical garden: FAQ",
          "url": "https://ortobotanico.web.uniroma1.it/index.php/it/faq-0",
          "note": "Tickets, entrances, organised tours and practical visitor conditions."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://ortobotanico.web.uniroma1.it/index.php/it",
      "sources": [
        {
          "title": "Sapienza: Orto Botanico di Roma",
          "url": "https://ortobotanico.web.uniroma1.it/index.php/it",
          "note": "Current visitor entrance, hours, payment guidance and dated notices."
        },
        {
          "title": "Sapienza botanical garden: FAQ",
          "url": "https://ortobotanico.web.uniroma1.it/index.php/it/faq-0",
          "note": "Tickets, entrances, organised tours and practical visitor conditions."
        }
      ]
    },
  ],
  "shape-a-kyoto-season-in-sweet-paste": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-04",
      "accessUrl": "https://www.kanshundo.co.jp/class/",
      "sources": [
        {
          "title": "Kanshundo: Kyoto wagashi experience",
          "url": "https://www.kanshundo.co.jp/class/",
          "note": "Current Japanese general course, seventy-five-minute estimate, age, language-material and stair limitations."
        },
        {
          "title": "Kanshundo: official class request form",
          "url": "https://www.kanshundo.co.jp/wagashiform/",
          "note": "Venue selection and requested dates. Not submitted and no booking made."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://www.kanshundo.co.jp/class/",
      "sources": [
        {
          "title": "Kanshundo: Kyoto wagashi experience",
          "url": "https://www.kanshundo.co.jp/class/",
          "note": "Current Japanese general course, seventy-five-minute estimate, age, language-material and stair limitations."
        },
        {
          "title": "Kanshundo: official class request form",
          "url": "https://www.kanshundo.co.jp/wagashiform/",
          "note": "Venue selection and requested dates. Not submitted and no booking made."
        }
      ]
    },
  ],
  "find-a-church-inside-an-amsterdam-house": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://opsolder.nl/en/museum-visit/",
      "sources": [
        {
          "title": "Our Lord in the Attic: museum visit",
          "url": "https://opsolder.nl/en/museum-visit/",
          "note": "Public museum admission and visitor route."
        },
        {
          "title": "Our Lord in the Attic: the monument",
          "url": "https://opsolder.nl/en/the-monument/",
          "note": "Historic house and attic-church context."
        },
        {
          "title": "Our Lord in the Attic: current opening hours",
          "url": "https://opsolder.nl/en/opening-hours/",
          "note": "Includes the early closure on 21 October 2026."
        },
        {
          "title": "Our Lord in the Attic: accessibility",
          "url": "https://opsolder.nl/en/accessibility/",
          "note": "Narrow stairs, entrance-building lift and temporarily unavailable CoVisit."
        }
      ]
    },
  ],
  "fold-taipeis-soup-inside-a-dumpling": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://cookinn.tw/signature-taiwanese-dumplings-and-noodles-2/",
      "sources": [
        {
          "title": "CookInn: Xiao Long Bao & Beef Noodles",
          "url": "https://cookinn.tw/signature-taiwanese-dumplings-and-noodles-2/",
          "note": "Current three-hour menu, teaching languages, participant limits and dietary variants."
        },
        {
          "title": "CookInn: locations",
          "url": "https://cookinn.tw/location-and-transport-2/",
          "note": "Distinct Zhongshan and Ximen addresses. The booking confirmation decides the venue."
        },
        {
          "title": "Taipei City: Cooking with CookInn Taiwan",
          "url": "https://www.travel.taipei/en/pictorial/article/58270",
          "note": "Official 2024 contextual report, accessible through ordinary web search. Direct retrieval returned 403. Not used for current availability."
        }
      ]
    },
  ],
  "cook-a-new-orleans-meal-from-the-first-chop": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://neworleansschoolofcooking.com/classes/hands-on-classes/",
      "sources": [
        {
          "title": "New Orleans School of Cooking: Hands-on Classes",
          "url": "https://neworleansschoolofcooking.com/classes/hands-on-classes/",
          "note": "Current three-hour adult class, shared cooktops, changing menus and official booking."
        },
        {
          "title": "New Orleans School of Cooking: FAQ",
          "url": "https://neworleansschoolofcooking.com/faq/",
          "note": "Arrival, dietary notice, clothing and the distinction from city-pass demonstration entry."
        },
        {
          "title": "New Orleans & Company: the school",
          "url": "https://www.neworleans.com/listing/the-new-orleans-school-of-cooking/3309/",
          "note": "City tourism corroborates the institution and location, not an independent review of a particular class."
        }
      ]
    },
  ],
  "let-brooklyn-slow-around-a-garden-pond": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://www.bbg.org/collections/gardens/japanese_garden",
      "sources": [
        {
          "title": "BBG: Japanese Hill-and-Pond Garden",
          "url": "https://www.bbg.org/collections/gardens/japanese_garden",
          "note": "Institutional description of the actual landscape and its design."
        },
        {
          "title": "BBG: current hours and admission",
          "url": "https://www.bbg.org/visit/hours",
          "note": "Daytime admission, last entry, winter hours, holiday closures and separate evening ticket information."
        },
        {
          "title": "BBG: visitor FAQ",
          "url": "https://www.bbg.org/visit/faq",
          "note": "Entrance closure, supervision, garden conduct and photography restrictions."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-05",
      "accessUrl": "https://www.bbg.org/collections/gardens/japanese_garden",
      "sources": [
        {
          "title": "BBG: Japanese Hill-and-Pond Garden",
          "url": "https://www.bbg.org/collections/gardens/japanese_garden",
          "note": "Institutional description of the actual landscape and its design."
        },
        {
          "title": "BBG: current hours and admission",
          "url": "https://www.bbg.org/visit/hours",
          "note": "Daytime admission, last entry, winter hours, holiday closures and separate evening ticket information."
        },
        {
          "title": "BBG: visitor FAQ",
          "url": "https://www.bbg.org/visit/faq",
          "note": "Entrance closure, supervision, garden conduct and photography restrictions."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://www.bbg.org/collections/gardens/japanese_garden",
      "sources": [
        {
          "title": "BBG: Japanese Hill-and-Pond Garden",
          "url": "https://www.bbg.org/collections/gardens/japanese_garden",
          "note": "Institutional description of the actual landscape and its design."
        },
        {
          "title": "BBG: current hours and admission",
          "url": "https://www.bbg.org/visit/hours",
          "note": "Seasonal opening and the 24 October special-event ticket condition."
        },
        {
          "title": "BBG: visitor FAQ",
          "url": "https://www.bbg.org/visit/faq",
          "note": "Entrance closure, supervision, garden conduct and photography restrictions."
        }
      ]
    },
  ],
  "ride-san-francisco-at-the-grip-operators-pace": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://www.sfmta.com/getting-around/muni/cable-cars",
      "sources": [
        {
          "title": "SFMTA: cable cars",
          "url": "https://www.sfmta.com/getting-around/muni/cable-cars",
          "note": "Current lines, passenger instructions, accessibility and service-alert links."
        },
        {
          "title": "SFMTA: cable car single ride",
          "url": "https://www.sfmta.com/fares/cable-car-single-ride",
          "note": "One-way fare, prepayment rules and the absence of a transfer entitlement."
        },
        {
          "title": "SFMTA: cable car history",
          "url": "https://www.sfmta.com/getting-around/muni/cable-cars/cable-car-history",
          "note": "Institutional explanation of the cable and grip mechanism."
        }
      ]
    },
  ],
  "compare-brussels-and-liege-one-waffle-at-a-time": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-14",
      "accessUrl": "https://maisondandoy.com/waffles",
      "sources": [
        {
          "title": "Maison Dandoy: Brussels and Liège waffles",
          "url": "https://maisondandoy.com/waffles",
          "note": "Two distinct preparations and the branches that serve them."
        },
        {
          "title": "Maison Dandoy: boutiques",
          "url": "https://maisondandoy.com/boutiques",
          "note": "Current branch addresses and published hours."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://maisondandoy.com/waffles",
      "sources": [
        {
          "title": "Maison Dandoy: Brussels and Liège waffles",
          "url": "https://maisondandoy.com/waffles",
          "note": "Two distinct preparations and the branches that serve them."
        },
        {
          "title": "Maison Dandoy: boutiques",
          "url": "https://maisondandoy.com/boutiques",
          "note": "Current branch addresses and published hours."
        }
      ]
    },
  ],
  "make-a-brussels-chocolate-with-your-own-balance-of-flavours": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-15",
      "accessUrl": "https://shop.chocolatsgerbaud.be/en/products/chocolate-workshop",
      "sources": [
        {
          "title": "Laurent Gerbaud: Saturday Chocolate Workshop",
          "url": "https://shop.chocolatsgerbaud.be/en/products/chocolate-workshop",
          "note": "Current bookable public format, ninety-minute schedule, moulding/decorating sequence and address."
        },
        {
          "title": "Laurent Gerbaud: workshops",
          "url": "https://www.chocolatsgerbaud.be/en/workshop-en/",
          "note": "Distinguishes public Saturday beginner sessions from private corporate events."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://shop.chocolatsgerbaud.be/en/products/chocolate-workshop",
      "sources": [
        {
          "title": "Laurent Gerbaud: Saturday Chocolate Workshop",
          "url": "https://shop.chocolatsgerbaud.be/en/products/chocolate-workshop",
          "note": "Current bookable public format, ninety-minute schedule, moulding/decorating sequence and address."
        },
        {
          "title": "Laurent Gerbaud: workshops",
          "url": "https://www.chocolatsgerbaud.be/en/workshop-en/",
          "note": "Distinguishes public Saturday beginner sessions from private corporate events."
        }
      ]
    },
  ],
  "build-a-montreal-lunch-at-jean-talon-market": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-08",
      "accessUrl": "https://www.marchespublics-mtl.com/en/markets/jean-talon-market",
      "sources": [
        {
          "title": "Marchés publics de Montréal: Jean-Talon Market",
          "url": "https://www.marchespublics-mtl.com/en/markets/jean-talon-market",
          "note": "Year-round market location, vendors, opening hours and special notices for the holiday season."
        },
        {
          "title": "Marchés publics de Montréal: opening hours",
          "url": "https://www.marchespublics-mtl.com/en/news/montreals-public-markets-opening-hours",
          "note": "Operator-wide hours and the need to check individual merchants."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://www.marchespublics-mtl.com/en/markets/jean-talon-market",
      "sources": [
        {
          "title": "Marchés publics de Montréal: Jean-Talon Market",
          "url": "https://www.marchespublics-mtl.com/en/markets/jean-talon-market",
          "note": "Market identity, merchant mix, hours and 19–23 October 2026 winter-wall installation notice."
        },
        {
          "title": "Marchés publics de Montréal: opening hours",
          "url": "https://www.marchespublics-mtl.com/en/news/montreals-public-markets-opening-hours",
          "note": "Operator-wide hours and the need to check individual merchants."
        }
      ]
    },
  ],
  "meet-berlin-in-a-cabinet-of-ordinary-things": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-07",
      "accessUrl": "https://museumderdinge.org/visit/opening-hours-tickets/",
      "sources": [
        {
          "title": "Museum der Dinge: opening hours and tickets",
          "url": "https://museumderdinge.org/visit/opening-hours-tickets/",
          "note": "Current Berlin-Mitte address, Thursday-to-Monday hours and paid public admission."
        },
        {
          "title": "Museum der Dinge: The Open Storage",
          "url": "https://museumderdinge.org/programme/exhibitions/permanent-exhibition/",
          "note": "Updated permanent exhibition at the new venue and everyday-object comparison."
        },
        {
          "title": "Museum der Dinge: accessibility",
          "url": "https://museumderdinge.org/visit/accessibility/",
          "note": "Entrance threshold, ground-floor route, display heights and languages."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://museumderdinge.org/visit/opening-hours-tickets/",
      "sources": [
        {
          "title": "Museum der Dinge: opening hours and tickets",
          "url": "https://museumderdinge.org/visit/opening-hours-tickets/",
          "note": "Current Berlin-Mitte address, Thursday-to-Monday hours and paid public admission."
        },
        {
          "title": "Museum der Dinge: The Open Storage",
          "url": "https://museumderdinge.org/programme/exhibitions/permanent-exhibition/",
          "note": "Updated permanent exhibition at the new venue and everyday-object comparison."
        },
        {
          "title": "Museum der Dinge: accessibility",
          "url": "https://museumderdinge.org/visit/accessibility/",
          "note": "Entrance threshold, ground-floor route, display heights and languages."
        }
      ]
    },
  ],
  "hear-the-wooden-racket-crack": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-19",
      "reviewBy": "2026-12-18",
      "accessUrl": "https://www.visitbarbados.org/the-bajan-game-of-road-tennis",
      "sources": [
        {
          "title": "Visit Barbados: the Bajan game of road tennis",
          "url": "https://www.visitbarbados.org/the-bajan-game-of-road-tennis",
          "note": "Official destination context for the game, rules, equipment and possible public encounters. It is also the exact photograph source."
        },
        {
          "title": "Commonwealth Sport: Barbados' homegrown sport",
          "url": "https://www.commonwealthsport.com/news/road-tennis-barbados-homegrown-sport",
          "note": "Sporting-body context on the game's Barbadian development and equipment. It does not provide a visitor lesson or current court access."
        }
      ]
    },
  ],
  "enter-sevdah-through-the-room-that-remembers-it": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-19",
      "reviewBy": "2026-12-18",
      "accessUrl": "https://www.sarajevonavigator.ba/en/text/119",
      "sources": [
        {
          "title": "Sarajevo Navigator: Sevdah Art House",
          "url": "https://www.sarajevonavigator.ba/en/text/119",
          "note": "Current visitor listing for the permanent exhibition and opening hours, updated in June 2026."
        },
        {
          "title": "Sarajevo Navigator: Velike Daire",
          "url": "https://www.sarajevonavigator.ba/en/place/1269",
          "note": "Place context for the courtyard complex housing the museum. It is the exact photograph source."
        }
      ]
    },
  ],
  "let-the-drum-recover-its-history": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-19",
      "reviewBy": "2026-12-18",
      "accessUrl": "https://www.curacao.com/en/activity/museo-di-tambu-shon-cola",
      "sources": [
        {
          "title": "Curaçao Tourism: Museo di Tambú Shon Cola",
          "url": "https://www.curacao.com/en/activity/museo-di-tambu-shon-cola",
          "note": "Official public museum listing and exact photograph source. Live programming must be confirmed separately."
        },
        {
          "title": "Curaçao Tourism: tambú, the heartbeat of Curaçao",
          "url": "https://www.curacao.com/en/article/tambu-the-heartbeat-of-curacao",
          "note": "Official cultural context for tambú as music, dance and social history. It is not proof of a current session."
        }
      ]
    },
  ],
  "let-the-ballad-move-the-circle": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-14",
      "accessUrl": "https://visitfaroeislands.com/en/whatson/events/event/faroese-chain-dance18",
      "sources": [
        {
          "title": "Visit Faroe Islands: Faroese chain dance for children and their parents",
          "url": "https://visitfaroeislands.com/en/whatson/events/event/faroese-chain-dance18",
          "note": "The 15 January listing identifies the audience, venue and winter ballad format. Verify details before travelling."
        },
        {
          "title": "Visit Faroe Islands: chain dance for beginners",
          "url": "https://visitfaroeislands.com/en/whatson/events/event/faroese-chain-dance-for-beginners",
          "note": "Earlier official event context and exact photograph source. Its old Tuesday schedule is not presented as current access."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-19",
      "reviewBy": "2026-12-18",
      "accessUrl": "https://visitfaroeislands.com/en/whatson/events",
      "sources": [
        {
          "title": "Visit Faroe Islands: current events",
          "url": "https://visitfaroeislands.com/en/whatson/events",
          "note": "Current official calendar carrying the 9 October 2026 Nordic House chain-dance listing when checked. Future recurrence is not assumed."
        },
        {
          "title": "Visit Faroe Islands: chain dance for beginners",
          "url": "https://visitfaroeislands.com/en/whatson/events/event/faroese-chain-dance-for-beginners",
          "note": "Earlier official event context and exact photograph source. Its old Tuesday schedule is not presented as current access."
        }
      ]
    },
  ],
  "stay-until-the-desert-loses-its-colour": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-19",
      "reviewBy": "2026-12-18",
      "accessUrl": "https://www.wadirum-jordan.com/overnight-stay.html",
      "sources": [
        {
          "title": "Real Bedouin Experience Tours and Camp: overnight stay",
          "url": "https://www.wadirum-jordan.com/overnight-stay.html",
          "note": "Current direct camp page with accommodation, transfers, dinner, breakfast, tea, price structure and the exact night photograph."
        },
        {
          "title": "Jordan Tourism Board: Wadi Rum",
          "url": "https://international.visitjordan.com/wheretogo/wadi-rum?experienceId=10&tabId=99",
          "note": "Official destination context for the protected landscape and visitor planning. It is not an independent review of the named camp."
        }
      ]
    },
  ],
  "watch-silver-become-a-line": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-19",
      "reviewBy": "2026-12-18",
      "accessUrl": "https://autostradabiennale.org/venues/filigree-workshop/",
      "sources": [
        {
          "title": "Autostrada Biennale: Filigree Workshop",
          "url": "https://autostradabiennale.org/venues/filigree-workshop/",
          "note": "Current venue page supporting visitor observation of production and everyday workshop life. It is also the exact photograph source."
        },
        {
          "title": "Filigrani Prizren: filigree beyond craft",
          "url": "https://filigrani-pz.com/en/filigree-beyond-craft",
          "note": "Local training and continuity context. It is not proof of a tourist class or ordinary access to every workspace."
        }
      ]
    },
  ],
  "choose-the-harvest-before-the-cellar": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-19",
      "reviewBy": "2026-12-18",
      "accessUrl": "https://moldova.travel/en/wine-of-moldova/",
      "sources": [
        {
          "title": "Moldova Travel: wine of Moldova",
          "url": "https://moldova.travel/en/wine-of-moldova/",
          "note": "Official tourism guide identifying Et Cetera's October picking and foot-crushing possibility and the need to reserve winery visits."
        },
        {
          "title": "Moldova Travel: why visit Moldova in 2025",
          "url": "https://moldova.travel/en/why-visit-moldova-in-2024/",
          "note": "Official article documenting a harvest event at Hill and Valley. It is the exact photograph source, not proof of Et Cetera's current programme."
        }
      ]
    },
  ],
  "stay-where-the-town-knows-your-host": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-19",
      "reviewBy": "2026-12-18",
      "accessUrl": "https://communityhomestay.com/homestays/panauti",
      "sources": [
        {
          "title": "Community Homestay Network: Panauti",
          "url": "https://communityhomestay.com/homestays/panauti",
          "note": "Current direct programme page describing the women-led network, host assignment, accommodation, meals, activities and guest requirements. It is also the exact photograph source."
        },
        {
          "title": "Community Homestay Network: how community homestays work",
          "url": "https://communityhomestay.com/",
          "note": "Operator context for the network model and direct booking route. It is not independent verification of every Panauti household."
        }
      ]
    },
  ],
  "meet-the-island-through-the-uga": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-19",
      "reviewBy": "2026-12-18",
      "accessUrl": "https://www.niueisland.com/all-tours/a5-tours",
      "sources": [
        {
          "title": "Niue Tourism: A5 Plantation and Uga Tour",
          "url": "https://www.niueisland.com/all-tours/a5-tours",
          "note": "Current official listing with duration, departures, contact route, plantation context and uga habitat visit."
        },
        {
          "title": "Niue Tourism: why Niue is a gem for unique holidays",
          "url": "https://www.niueisland.com/discover-niue/blog/post/discover-why-niue-is-a-gem-for-unique-holidays-in-the-south-pacific",
          "note": "Official island context and exact photograph source for Tony with uga. It does not depict every A5 departure or establish conservation performance."
        }
      ]
    },
  ],
  "pick-the-leaf-before-the-cup": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-19",
      "reviewBy": "2026-12-18",
      "accessUrl": "https://visitrwanda.com/interests/tea/",
      "sources": [
        {
          "title": "Visit Rwanda: tea",
          "url": "https://visitrwanda.com/interests/tea/",
          "note": "Official current access guidance for Gisakura tours, tastings and operator-arranged visits. It is also the photograph source."
        },
        {
          "title": "Visit Rwanda: destination guide",
          "url": "https://visitrwanda.com/wp-content/uploads/2024/07/Rwanda-destination-Guide.pdf",
          "note": "Official guide describing the Gisakura field experience and introductory tea picking. Exact delivery still requires confirmation."
        }
      ]
    },
  ],
  "hear-the-drum-after-sunset": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2026-12-23",
      "accessUrl": "https://seychelles.com/listingdetails/68babb9cde95197abe60a4e4",
      "sources": [
        {
          "title": "Tourism Seychelles: Moutya Night at Cap Lazare",
          "url": "https://seychelles.com/listingdetails/68babb9cde95197abe60a4e4",
          "note": "Official current listing with the date range, venue and programme outline."
        },
        {
          "title": "Creole Travel Services: Moutya Night at Cap Lazare",
          "url": "https://www.creoletravelservices.com/activity/moutya-night-experience-at-cap-lazare-nature-reserve/",
          "note": "The organiser describes the evening, transport arrangements and alternate Thursday format. Ask for a dated confirmation."
        },
        {
          "title": "UNESCO: Moutya",
          "url": "https://ich.unesco.org/en/RL/moutya-01690",
          "note": "Cultural and historical context. It does not validate the commercial event."
        },
        {
          "title": "Petit Futé: Cap Lazare",
          "url": "https://www.petitfute.co.uk/v62050-baie-lazare/c1165-restaurants/c1029-cuisine-regionale/2027833-cap-lazare-nature-reserve-restaurant.html",
          "note": "Exact photograph source for the performance image. Reuse rights are not independently cleared."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-19",
      "reviewBy": "2026-12-18",
      "accessUrl": "https://seychelles.com/listingdetails/68babb9cde95197abe60a4e4",
      "sources": [
        {
          "title": "Tourism Seychelles: Moutya Night at Cap Lazare",
          "url": "https://seychelles.com/listingdetails/68babb9cde95197abe60a4e4",
          "note": "Official current listing with the date range, venue and programme outline."
        },
        {
          "title": "UNESCO: Moutya",
          "url": "https://ich.unesco.org/en/RL/moutya-01690",
          "note": "Cultural and historical context. It does not validate the commercial event."
        },
        {
          "title": "Petit Futé: Cap Lazare",
          "url": "https://www.petitfute.co.uk/v62050-baie-lazare/c1165-restaurants/c1029-cuisine-regionale/2027833-cap-lazare-nature-reserve-restaurant.html",
          "note": "Exact photograph source for the performance image. Reuse rights are not independently cleared."
        }
      ]
    },
  ],
  "hear-the-flute-before-anyone-plays": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-19",
      "reviewBy": "2026-12-18",
      "accessUrl": "https://slovakia.travel/en/podpolianske-museum-detva",
      "sources": [
        {
          "title": "Slovakia Travel: Podpolianske Museum Detva",
          "url": "https://slovakia.travel/en/podpolianske-museum-detva",
          "note": "Current official visitor listing for the permanent instrument exhibition, hours and access. It is also the exact photograph source."
        },
        {
          "title": "UNESCO: fujara and its music",
          "url": "https://ich.unesco.org/en/RL/fujara-and-its-music-00099",
          "note": "Practice-level context for the instrument, music and transmission. It is not a visitor-access source."
        }
      ]
    },
  ],
  "meet-the-cloth-before-it-becomes-a-gift": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-19",
      "reviewBy": "2026-12-18",
      "accessUrl": "https://www.tongatourism.travel/discover/people-and-culture/authentic-handicrafts",
      "sources": [
        {
          "title": "Tonga Tourism: authentic handicrafts",
          "url": "https://www.tongatourism.travel/discover/people-and-culture/authentic-handicrafts",
          "note": "Official visitor page identifying dedicated ngatu and weaving classes through Ancient Tonga. It is also the photograph source."
        },
        {
          "title": "Tonga Tourism: tapa making and weaving",
          "url": "https://www.tongatourism.travel/discover/people-and-culture/tapa-making-and-weaving",
          "note": "Official context for material preparation, decoration and cultural use. It does not guarantee class content."
        }
      ]
    },
  ],
  "coil-the-lowcountry-one-stitch-at-a-time": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-12",
      "accessUrl": "https://www.charlestoncvb.com/events/sweetgrass-basket-making-class~27880/",
      "sources": [
        {
          "title": "Explore Charleston: Sweetgrass Basket Making Class",
          "url": "https://www.charlestoncvb.com/events/sweetgrass-basket-making-class~27880/",
          "note": "Current official destination listing with dates, venue, duration, price, age guidance and contact. It is also the exact photograph source."
        },
        {
          "title": "National Park Service: Discover the Gullah Geechee Cultural Heritage Corridor",
          "url": "https://www.nps.gov/thingstodo/gullah-geechee-cultural-heritage-corridor.htm",
          "note": "The National Park Service describes sweetgrass basketry and its history in the Lowcountry. It does not assess the class."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-19",
      "reviewBy": "2026-12-18",
      "accessUrl": "https://www.charlestoncvb.com/events/sweetgrass-basket-making-class~27880/",
      "sources": [
        {
          "title": "Explore Charleston: Sweetgrass Basket Making Class",
          "url": "https://www.charlestoncvb.com/events/sweetgrass-basket-making-class~27880/",
          "note": "Current official destination listing with dates, venue, duration, price, age guidance and contact. It is also the exact photograph source."
        },
        {
          "title": "National Park Service: Gullah Geechee heritage",
          "url": "https://www.nps.gov/subjects/africanamericanheritage/gullah-geechee.htm",
          "note": "Public heritage context for Gullah Geechee history. It is not a booking or endorsement source."
        }
      ]
    },
  ],
  "saint-nazaire-airbus-atlantic-fuselage": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "reviewBy": "2026-12-18",
      "accessUrl": "https://www.saint-nazaire-tourisme.uk/attractions-and-tours/industrial-tours/airbus/",
      "scope": "public_programme",
      "sources": [
        {
          "title": "Saint-Nazaire Tourism, Airbus Atlantic",
          "url": "https://www.saint-nazaire-tourisme.uk/attractions-and-tours/industrial-tours/airbus/",
          "note": "Factory tour, language, booking deadline and ID requirements."
        },
        {
          "title": "Saint-Nazaire Tourism, French booking page",
          "url": "https://www.saint-nazaire-tourisme.com/les-visites/les-visites-industrielles/airbus/",
          "note": "Booking calendar and original-language visitor rules."
        }
      ]
    },
  ],
  "step-below-neukoellns-streets-into-koernerpark": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://www.berlin.de/ba-neukoelln/ueber-den-bezirk/sehenswertes/artikel.105139.php",
      "sources": [
        {
          "title": "Berlin Neukölln district: Körnerpark",
          "url": "https://www.berlin.de/ba-neukoelln/ueber-den-bezirk/sehenswertes/artikel.105139.php",
          "note": "Former quarry, sunken garden history and public setting."
        },
        {
          "title": "Berlin Neukölln tourism: green spaces",
          "url": "https://www.berlin.de/tourismus-neukoelln/entdecken/artikel.1153452.php",
          "note": "District context for public parks, separate from café and gallery programmes."
        }
      ]
    },
  ],
  "bring-a-book-to-florences-oblate-courtyard": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://cultura.comune.fi.it/biblioteca-delle-oblate",
      "sources": [
        {
          "title": "Florence municipal libraries: Biblioteca delle Oblate",
          "url": "https://cultura.comune.fi.it/biblioteca-delle-oblate",
          "note": "Current hours, holiday closures and the limited after-19:00 opening of selected spaces."
        },
        {
          "title": "City of Florence: public library access",
          "url": "https://www.comune.firenze.it/servizi/cultura-e-tempo-libero/biblioteche-comunali-fiorentine-accesso",
          "note": "Free ordinary entry for everyone, without an application or entry documentation."
        },
        {
          "title": "City of Florence: consultation and on-site reading services",
          "url": "https://www.comune.firenze.it/servizi/cultura-e-tempo-libero/biblioteche-comunali-fiorentine-consultazione-e-lettura-sede",
          "note": "Separate registration conditions for library-document consultation and related services."
        },
        {
          "title": "Florence: the Oblate library's history",
          "url": "https://cultura.comune.fi.it/pagina/le-biblioteche-comunali-fiorentine/biblioteca-delle-oblate",
          "note": "History of the complex and its modern municipal-library role."
        }
      ]
    },
  ],
  "paint-the-inside-of-a-tokyo-wind-chime": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-13",
      "accessUrl": "https://www.edo-fuurin.com/en/workshopContents?name=0",
      "sources": [
        {
          "title": "Shinohara Maruyoshi: painting workshop",
          "url": "https://www.edo-fuurin.com/en/workshopContents?name=0",
          "note": "Inside painting, duration, second-floor access, booking confirmation and take-home format."
        },
        {
          "title": "Shinohara Maruyoshi: workshop options",
          "url": "https://www.edo-fuurin.com/en/workshop",
          "note": "Separates painting from glassblowing."
        },
        {
          "title": "Shinohara Maruyoshi: questions",
          "url": "https://www.edo-fuurin.com/en/question",
          "note": "Craft context and the bell's sounding edge."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://www.edo-fuurin.com/en/workshopContents?name=0",
      "sources": [
        {
          "title": "Shinohara Maruyoshi: painting workshop",
          "url": "https://www.edo-fuurin.com/en/workshopContents?name=0",
          "note": "Inside painting, duration, second-floor access, booking confirmation and take-home format."
        },
        {
          "title": "Shinohara Maruyoshi: workshop options",
          "url": "https://www.edo-fuurin.com/en/workshop",
          "note": "Separates painting from glassblowing."
        },
        {
          "title": "Shinohara Maruyoshi: questions",
          "url": "https://www.edo-fuurin.com/en/question",
          "note": "Craft context and the bell's sounding edge."
        }
      ]
    },
  ],
  "read-lake-lucerne-from-a-working-passenger-boat": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://webshop.lakelucerne.ch/en/products/short-lake-cruise",
      "sources": [
        {
          "title": "SGV: Short Lake Cruise",
          "url": "https://webshop.lakelucerne.ch/en/products/short-lake-cruise",
          "note": "Lucerne–Beckenried route, duration, pier and winter direct-trip distinction."
        },
        {
          "title": "SGV: timetable",
          "url": "https://www.lakelucerne.ch/en/information/timetable/",
          "note": "Current seasonal timetable and notices."
        }
      ]
    },
  ],
  "let-bangkok-unfold-between-the-river-piers": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-19",
      "accessUrl": "https://www.chaophrayatouristboat.com/",
      "sources": [
        {
          "title": "Chao Phraya Tourist Boat: official service",
          "url": "https://www.chaophrayatouristboat.com/",
          "note": "Operator identity, tickets and current service information."
        },
        {
          "title": "Tourism Authority of Thailand: Bangkok river journeys",
          "url": "https://www.tourismthailand.org/Articles/1-day-trip-boat-journey-in-bangkok-enjoy-a-great-time-alongside-the-river-with-bangkok-s-boat-service",
          "note": "Context on public pier services and choosing the boat route. Check the operator for changes to stops and fares."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://chaophrayatouristboat.com/",
      "sources": [
        {
          "title": "Chao Phraya Tourist Boat: official service",
          "url": "https://chaophrayatouristboat.com/",
          "note": "Operator identity, tickets and current service information."
        },
        {
          "title": "Chao Phraya Tourist Boat: fleet and route",
          "url": "https://chaophrayatouristboat.com/tourist_boat",
          "note": "Vessel photographs and published route map. Not the separate express-boat timetable."
        }
      ]
    },
  ],
  "give-harris-tweed-a-bag-shaped-afternoon": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://islanderuk.com/pages/islander-workshop-experience",
      "sources": [
        {
          "title": "Islander: workshop experience",
          "url": "https://islanderuk.com/pages/islander-workshop-experience",
          "note": "Current multi-city booking, approximately sixty minutes, minimum age twelve and stock-dependent choices."
        },
        {
          "title": "Islander: workshop introduction",
          "url": "https://islanderuk.com/pages/workshop-introduction",
          "note": "Prepared components and the distinction between standard materials and upgrades."
        },
        {
          "title": "Forever Edinburgh: Islander Bag Workshop Experience",
          "url": "https://edinburgh.org/point-of-interest/islander-bag-workshop-experience/",
          "note": "City-tourism corroboration, not a guarantee that an older listed address is your selected venue."
        }
      ]
    },
  ],
  "find-hanois-coffee-beneath-the-egg-cream": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://cafegiang.vn/",
      "sources": [
        {
          "title": "Café Giảng: current menu and Hanoi branches",
          "url": "https://cafegiang.vn/",
          "note": "Egg-coffee offer, original-address branch and branch-specific daily hours."
        },
        {
          "title": "Vietnam Tourism: a perfect weekend in Hanoi",
          "url": "https://vietnam.travel/node/193",
          "note": "National tourism context for Hanoi's egg-coffee experience, not a food-safety assessment."
        }
      ]
    },
  ],
  "learn-the-step-before-joining-the-floor": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-23",
      "reviewBy": "2026-12-22",
      "accessUrl": "https://lavirutatangoar.com/en/clases-de-tango-en-buenos-aires/",
      "sources": [
        {
          "title": "La Viruta Tango AR: tango classes",
          "url": "https://lavirutatangoar.com/en/clases-de-tango-en-buenos-aires/",
          "note": "Direct beginner class description, no-partner requirement and current timetable reference."
        },
        {
          "title": "La Viruta Tango AR",
          "url": "https://lavirutatangoar.com/",
          "note": "Exact venue identity, Palermo address, current programme and documentary dance-floor photograph."
        }
      ]
    },
  ],
  "follow-lambic-from-the-brewery-to-the-glass": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-23",
      "reviewBy": "2026-12-22",
      "accessUrl": "https://www.cantillon.be/visites?lang=en",
      "sources": [
        {
          "title": "Cantillon: visits",
          "url": "https://www.cantillon.be/visites?lang=en",
          "note": "Direct source for guided and self-guided access, tasting, duration and current closure pattern."
        },
        {
          "title": "Cantillon: public events",
          "url": "https://www.cantillon.be/evenements?lang=en",
          "note": "Separates dated brewing events from ordinary museum visits. Active brewing is not promised here."
        },
        {
          "title": "Brasserie Cantillon",
          "url": "https://www.cantillon.be/?lang=en",
          "note": "Official brewery identity, location and documentary interior photograph."
        }
      ]
    },
  ],
  "let-budapest-slow-to-the-pool": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-23",
      "reviewBy": "2026-12-22",
      "accessUrl": "https://www.szechenyibath.hu/faq",
      "sources": [
        {
          "title": "Széchenyi Bath: FAQ",
          "url": "https://www.szechenyibath.hu/faq",
          "note": "Official current admission and visitor rules, including the under-fourteen exclusion."
        },
        {
          "title": "Széchenyi Bath: available services",
          "url": "https://www.szechenyibath.hu/available-services",
          "note": "Official operating-services reference. Recheck pool availability rather than treating the photograph as a live condition report."
        },
        {
          "title": "Széchenyi Bath",
          "url": "https://www.szechenyibath.hu/",
          "note": "Official operator and exact outdoor-pool photograph source, not a reseller."
        }
      ]
    },
  ],
  "try-the-games-before-you-watch-the-match": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-23",
      "reviewBy": "2026-12-22",
      "accessUrl": "https://experiencegaelicgames.com/",
      "sources": [
        {
          "title": "Experience Gaelic Games",
          "url": "https://experiencegaelicgames.com/",
          "note": "Direct programme describing hurling, Gaelic football and handball, with the documentary action photograph."
        },
        {
          "title": "Experience Gaelic Games: FAQ",
          "url": "https://experiencegaelicgames.com/faqs/",
          "note": "Specific Dublin club, beginner format, clothing, facilities and weather-dependent adaptation."
        }
      ]
    },
  ],
  "draw-a-sheet-on-floating-colour": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-23",
      "reviewBy": "2026-12-22",
      "accessUrl": "https://ilpapirofirenze.it/en/pages/workshop",
      "sources": [
        {
          "title": "Il Papiro: workshops",
          "url": "https://ilpapirofirenze.it/en/pages/workshop",
          "note": "English direct description of marbling, combined bookbinding, enquiry route and workshop photograph."
        },
        {
          "title": "Il Papiro: laboratorio",
          "url": "https://ilpapirofirenze.it/pages/workshop",
          "note": "Italian programme description used to cross-check the selectable workshop formats. Not an independent review."
        }
      ]
    },
  ],
  "taste-balsamico-before-it-meets-the-plate": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-23",
      "reviewBy": "2026-12-22",
      "accessUrl": "https://giusti.com/pages/casa-giusti",
      "sources": [
        {
          "title": "Giusti: Casa Giusti",
          "url": "https://giusti.com/pages/casa-giusti",
          "note": "Direct visit description, duration, ageing rooms, tasting and photograph source."
        },
        {
          "title": "Visit Modena: Gran Deposito Aceto Balsamico Giusti",
          "url": "https://www.visitmodena.it/it/scopri-modena/eccellenze-gastronomiche/le-acetaie/gran-deposito-aceto-balsamico-giusti",
          "note": "Official local destination listing. Address details differ, so the direct booking confirmation takes precedence."
        }
      ]
    },
  ],
  "read-naples-below-the-street": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-23",
      "reviewBy": "2026-12-22",
      "accessUrl": "https://www.galleriaborbonica.com/it/percorsi/standard",
      "sources": [
        {
          "title": "Galleria Borbonica: percorso Standard",
          "url": "https://www.galleriaborbonica.com/it/percorsi/standard",
          "note": "Italian primary route, duration, public days, entrances, partial accessibility and exact site photograph."
        },
        {
          "title": "Galleria Borbonica",
          "url": "https://www.galleriaborbonica.com/",
          "note": "Official visitor portal distinguishing the Standard route from other separately booked routes."
        }
      ]
    },
  ],
  "repair-a-bowl-without-hiding-the-join": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-23",
      "reviewBy": "2026-12-22",
      "accessUrl": "https://kintsugi.shikataurushi.com/trial/",
      "sources": [
        {
          "title": "Shikata Urushi: kintsugi trial",
          "url": "https://kintsugi.shikataurushi.com/trial/",
          "note": "Japanese primary programme with duration, materials, ages, urushi precautions, curing period and exact photograph."
        },
        {
          "title": "Shikata Kizo Urushi: kintsugi studio",
          "url": "https://kintsugi.shikataurushi.com/",
          "note": "Official studio and programme context. Not independent evidence of teaching or finished-object safety."
        }
      ]
    },
  ],
  "meet-tokyo-in-a-cup-of-dashi": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-12",
      "accessUrl": "https://www.ninben.co.jp/store/dashiba/",
      "sources": [
        {
          "title": "Ninben: Nihonbashi Dashi Bar",
          "url": "https://www.ninben.co.jp/store/dashiba/",
          "note": "Japanese direct source for the counter, current menu approach, location and hours."
        },
        {
          "title": "Ninben: stores",
          "url": "https://www.ninben.jp/store/",
          "note": "English explanation of the broth, katsuobushi counter and exact serving photograph."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-06",
      "accessUrl": "https://www.ninben.co.jp/store/dashiba/",
      "sources": [
        {
          "title": "Ninben: Nihonbashi Dashi Bar",
          "url": "https://www.ninben.co.jp/store/dashiba/",
          "note": "Japanese direct source for the counter, current menu approach, location and hours."
        },
        {
          "title": "Ninben: stores",
          "url": "https://www.ninben.jp/store/",
          "note": "English explanation of the broth, katsuobushi counter and exact serving photograph."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-23",
      "reviewBy": "2026-12-22",
      "accessUrl": "https://www.ninben.co.jp/store/dashiba/",
      "sources": [
        {
          "title": "Ninben: Nihonbashi Dashi Bar",
          "url": "https://www.ninben.co.jp/store/dashiba/",
          "note": "Japanese direct source for the counter, current menu approach, location and hours."
        },
        {
          "title": "Ninben: stores",
          "url": "https://www.ninben.jp/store/",
          "note": "English explanation of the broth, katsuobushi counter and exact serving photograph."
        }
      ]
    },
  ],
  "cross-lisbon-on-the-route-of-its-water": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-20",
      "accessUrl": "https://www.epal.pt/EPAL/menu/museu-da-%C3%A1gua/informa%C3%A7%C3%B5es-%C3%BAteis/contactos-hor%C3%A1rios",
      "sources": [
        {
          "title": "EPAL: Water Museum contacts and opening hours",
          "url": "https://www.epal.pt/EPAL/menu/museu-da-%C3%A1gua/informa%C3%A7%C3%B5es-%C3%BAteis/contactos-hor%C3%A1rios",
          "note": "Primary operator for the entrance, opening days and contact route. Confirm last admission against conflicting tourism hours."
        },
        {
          "title": "EPAL: Águas Livres Aqueduct",
          "url": "https://www.epal.pt/EPAL/en/menu/water-museum/permanent-collection-and-associated-heritage/%C3%A1guas-livres-aqueduct",
          "note": "Primary heritage account of the gravity-fed system and the bounded public crossing."
        },
        {
          "title": "Visit Lisboa: Water Museum aqueduct",
          "url": "https://www.visitlisboa.com/en/places/water-museum-aguas-livres-aqueduct",
          "note": "Official destination corroboration and actual aqueduct photograph. Its closing time differs from EPAL."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-23",
      "reviewBy": "2026-12-22",
      "accessUrl": "https://www.epal.pt/EPAL/en/menu/water-museum/useful-information/contacts-and-opening-hours",
      "sources": [
        {
          "title": "EPAL: Water Museum contacts and opening hours",
          "url": "https://www.epal.pt/EPAL/en/menu/water-museum/useful-information/contacts-and-opening-hours",
          "note": "Primary operator for the entrance, opening days and contact route. Confirm last admission against conflicting tourism hours."
        },
        {
          "title": "EPAL: Águas Livres Aqueduct",
          "url": "https://www.epal.pt/EPAL/en/menu/water-museum/permanent-collection-and-associated-heritage/%C3%A1guas-livres-aqueduct",
          "note": "Primary heritage account of the gravity-fed system and the bounded public crossing."
        },
        {
          "title": "Visit Lisboa: Water Museum aqueduct",
          "url": "https://www.visitlisboa.com/en/places/water-museum-aguas-livres-aqueduct",
          "note": "Official destination corroboration and actual aqueduct photograph. Its closing time differs from EPAL."
        }
      ]
    },
  ],
  "let-the-fado-room-fall-quiet": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-23",
      "reviewBy": "2026-12-22",
      "accessUrl": "https://mesadefrades.pt/",
      "sources": [
        {
          "title": "Mesa de Frades",
          "url": "https://mesadefrades.pt/",
          "note": "Current direct dinner reservation, set structure and tiled-room photograph. No future singer is guaranteed."
        },
        {
          "title": "Visit Lisboa: Mesa de Frades",
          "url": "https://www.visitlisboa.com/pt-pt/locais/mesa-de-frades",
          "note": "Official destination corroboration of the venue and former-chapel setting. Older price data is not adopted."
        }
      ]
    },
  ],
  "stitch-the-pair-you-take-home": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-23",
      "reviewBy": "2026-12-22",
      "accessUrl": "https://handmadethebrand.com/products/workshop-experience-ticket",
      "sources": [
        {
          "title": "HANDMADE: workshop experience ticket",
          "url": "https://handmadethebrand.com/products/workshop-experience-ticket",
          "note": "Direct workshop booking destination linked by the programme. Confirm the city and current session there."
        },
        {
          "title": "The Espadrilles Experience: in-person events",
          "url": "https://espadrillesexperience.com/in-person-events/",
          "note": "Official description of public locations, supplied equipment and approximate workshop duration."
        },
        {
          "title": "The Espadrilles Experience: gallery",
          "url": "https://espadrillesexperience.com/gallery/",
          "note": "Source of the finished-pair photograph. The image is material context, not a guaranteed participant result."
        }
      ]
    },
  ],
  "listen-for-the-conversation-inside-flamenco": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-23",
      "reviewBy": "2026-12-22",
      "accessUrl": "https://cardamomo.com/en/flamenco-show-in-madrid/",
      "sources": [
        {
          "title": "Cardamomo: live shows and schedule",
          "url": "https://cardamomo.com/en/flamenco-show-in-madrid/",
          "note": "Primary performance calendar, changing artistic programme and direct ticket route."
        },
        {
          "title": "Madrid Tourism: Cardamomo",
          "url": "https://www.esmadrid.com/en/nightlife/cardamomo",
          "note": "Official city corroboration of the tablao and Barrio de las Letras location, not a guarantee of a particular line-up."
        },
        {
          "title": "Cardamomo",
          "url": "https://cardamomo.com/en/",
          "note": "Official venue source for the documentary stage photograph and current programme."
        }
      ]
    },
  ],
  "turn-the-world-around-in-vienna": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-07",
      "accessUrl": "https://www.onb.ac.at/en/opening-hours/globe-museum",
      "sources": [
        {
          "title": "Austrian National Library: Globe Museum opening hours",
          "url": "https://www.onb.ac.at/en/opening-hours/globe-museum",
          "note": "Current museum-specific opening days, holiday notes and barrier-free access information."
        },
        {
          "title": "Austrian National Library: Globe Museum",
          "url": "https://www.onb.ac.at/en/museums/globe-museum",
          "note": "Collection and historical-instrument context. Not an independent review of today's display."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://www.onb.ac.at/en/opening-hours/globe-museum",
      "sources": [
        {
          "title": "Austrian National Library: Globe Museum opening hours",
          "url": "https://www.onb.ac.at/en/opening-hours/globe-museum",
          "note": "Current museum-specific opening days, holiday notes and barrier-free access information."
        },
        {
          "title": "Austrian National Library: Globe Museum",
          "url": "https://www.onb.ac.at/en/museums/globe-museum",
          "note": "Collection and historical-instrument context. Not an independent review of today's display."
        }
      ]
    },
  ],
  "read-a-little-of-helsinki-from-oodis-top-floor": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://oodihelsinki.fi/en/oodis-services-for-tourists/",
      "sources": [
        {
          "title": "Oodi: services for tourists",
          "url": "https://oodihelsinki.fi/en/oodis-services-for-tourists/",
          "note": "Free public access, third-floor reading and the distinction between browsing and bookable services."
        },
        {
          "title": "Oodi: contact and visiting information",
          "url": "https://oodihelsinki.fi/en/contact-information/",
          "note": "Current address, hours and contact routes for access questions."
        }
      ]
    },
  ],
  "cook-athens-from-market-to-table": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://www.greekkitchenathens.com/cooking-in-athens",
      "sources": [
        {
          "title": "The Greek Kitchen: Classic Cooking Class",
          "url": "https://www.greekkitchenathens.com/cooking-in-athens",
          "note": "Current menu, four-hour scope, prepared phyllo, dietary notice and reservation link."
        },
        {
          "title": "The Greek Kitchen: practical FAQ",
          "url": "https://www.greekkitchenathens.com/faq",
          "note": "Communal participation, arrival and clothing advice. The school's claims are not independent quality validation."
        }
      ]
    },
  ],
  "pause-where-kowloons-towers-meet-a-garden": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://www.lcsd.gov.hk/en/parks/nlg/",
      "sources": [
        {
          "title": "LCSD: Nan Lian Garden",
          "url": "https://www.lcsd.gov.hk/en/parks/nlg/",
          "note": "Current official public opening hours, Diamond Hill address and facilities."
        },
        {
          "title": "Hong Kong Tourism Board: Nan Lian Garden and Chi Lin Nunnery",
          "url": "https://www.discoverhongkong.com/eng/place-to-go/travel.guide-chi-lin-nunnery-and-nan-lian-garden.html",
          "note": "Official contextual description read through ordinary web search. Direct retrieval returned 403. Not evidence of a private hosted visit."
        }
      ]
    },
  ],
  "taste-palermo-between-the-market-counters": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://www.streaty.com/street-food-tours/palermo-morning-tour/",
      "sources": [
        {
          "title": "Streaty: Palermo morning market tour",
          "url": "https://www.streaty.com/street-food-tours/palermo-morning-tour/",
          "note": "Three-hour English route, changing food selection, mobility and dietary constraints."
        },
        {
          "title": "Streaty: Palermo programme overview",
          "url": "https://www.streaty.com/city/street-food-tours-in-palermo/",
          "note": "Distinguishes morning, evening and other products. Provider claims are not independent cultural validation."
        }
      ]
    },
  ],
  "give-a-venetian-mask-a-face-of-your-own": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://www.camacana.com/en-UK/venice-with-kids-abc-course.php",
      "sources": [
        {
          "title": "Ca' Macana: ABC decoration course",
          "url": "https://www.camacana.com/en-UK/venice-with-kids-abc-course.php",
          "note": "Specific one-hour prepared-mask class, age, active participants, observers, cash payment and language caveat."
        },
        {
          "title": "Ca' Macana: course comparison",
          "url": "https://www.camacana.com/en-UK/find-your-course.php",
          "note": "Separates decoration, private family course and construction formats."
        }
      ]
    },
  ],
  "read-mexico-citys-volcanic-stone-at-anahuacalli": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://museoanahuacalli.org.mx/acerca/planea-tu-visita/",
      "sources": [
        {
          "title": "Anahuacalli: plan your visit",
          "url": "https://museoanahuacalli.org.mx/acerca/planea-tu-visita/",
          "note": "Current hours, admission, photo permit and guide restrictions."
        },
        {
          "title": "Anahuacalli: history",
          "url": "https://museoanahuacalli.org.mx/acerca/historia/",
          "note": "Rivera's collection and the modern museum project."
        },
        {
          "title": "Mexico's Cultural Information System: Anahuacalli",
          "url": "https://sic.cultura.gob.mx/ficha.php?table=museo&table_id=442",
          "note": "Official institutional corroboration only. Older hours and prices are not used as current instructions."
        }
      ]
    },
  ],
  "watch-oaxacas-blue-appear-in-the-air": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://tenidoamano.com/workshops/",
      "sources": [
        {
          "title": "Teñido a Mano: workshops and short experiences",
          "url": "https://tenidoamano.com/workshops/",
          "note": "Specific two-hour city activity, minimum participants and age, distinct from longer courses and Teotitlán visits."
        },
        {
          "title": "Teñido a Mano: the studio and teachers",
          "url": "https://tenidoamano.com/about-2/",
          "note": "Named teaching and textile backgrounds. Provider biography, not independent quality validation."
        }
      ]
    },
  ],
  "follow-a-museum-guide-beyond-cape-towns-silo-atrium": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://zeitzmocaa.museum/plan-your-visit/",
      "sources": [
        {
          "title": "Zeitz MOCAA: plan your visit",
          "url": "https://zeitzmocaa.museum/plan-your-visit/",
          "note": "Current Monday to Friday 12:30 public tour, arrival booking and admission conditions."
        },
        {
          "title": "Zeitz MOCAA: museum and exhibitions",
          "url": "https://zeitzmocaa.museum/",
          "note": "Institutional remit and changing exhibition context. Older schedules are not used as current availability."
        }
      ]
    },
  ],
  "find-barcelonas-daylight-inside-a-concert-hall": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-20",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://www.palaumusica.cat/en/guided-tour_1649781/",
      "sources": [
        {
          "title": "Palau de la Música Catalana: guided tour",
          "url": "https://www.palaumusica.cat/en/guided-tour_1649781/",
          "note": "Current visit, conditional stage access, language slots and fifty versus fifty-five-minute summaries."
        },
        {
          "title": "Palau: official visit tickets",
          "url": "https://tickets.palaumusica.cat/es",
          "note": "Distinct guided, audio-guided and independent tickets. No purchase made."
        }
      ]
    },
  ],
  "oslo-bla-frank-znort-sunday": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-19",
      "accessUrl": "https://www.blaaoslo.no/?p=535",
      "sources": [
        {
          "title": "BLÅ public programme",
          "url": "https://www.blaaoslo.no/?p=535",
          "note": "Upcoming Frank Znort Quartet Sundays at the venue."
        },
        {
          "title": "BLÅ programme notes for Frank Znort Quartet",
          "url": "https://www.blaaoslo.no/events/frank-znort-quartet/IW8aMLZe26",
          "note": "A dated example of the recurring Sunday programme and its two phases."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-04",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://www.blaaoslo.no/?p=535",
      "sources": [
        {
          "title": "BLÅ public programme",
          "url": "https://www.blaaoslo.no/?p=535",
          "note": "Upcoming Frank Znort Quartet Sundays at the venue."
        },
        {
          "title": "BLÅ programme notes for Frank Znort Quartet",
          "url": "https://www.blaaoslo.no/events/frank-znort-quartet/IW8aMLZe26",
          "note": "A dated example of the recurring Sunday programme and its two phases."
        }
      ]
    },
  ],
  "hear-a-colombian-ensemble-in-a-concert-hall-on-bogotas-northern-edge": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "scope": "public_programme",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://www.tuboleta.com/es/eventos/navidad-filarmonica",
      "sources": [
        {
          "title": "Tuboleta public ticket dates at Teatro Mayor",
          "url": "https://www.tuboleta.com/es/eventos/navidad-filarmonica",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Teatro Mayor programme with the orchestra and choirs",
          "url": "https://cms.teatropedia.teatromayor.org/es/evento/musica/navidad-filarmonica-orquesta-filarmonica-de-bogota-15115?function=3619",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Bogotá tourism introduction to Teatro Mayor",
          "url": "https://visitbogota.co/es/que-hacer-en-bogota/cultura/teatro-mayor-julio-mario-santo-domingo",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://www.tuboleta.com/es/eventos/navidad-filarmonica",
      "sources": [
        {
          "title": "Tuboleta public ticket dates at Teatro Mayor",
          "url": "https://www.tuboleta.com/es/eventos/navidad-filarmonica",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Teatro Mayor programme with the orchestra and choirs",
          "url": "https://cms.teatropedia.teatromayor.org/es/evento/musica/navidad-filarmonica-orquesta-filarmonica-de-bogota-15115?function=3619",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Bogotá tourism introduction to Teatro Mayor",
          "url": "https://visitbogota.co/es/que-hacer-en-bogota/cultura/teatro-mayor-julio-mario-santo-domingo",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "auckland-holy-trinity-nine-lessons-and-carols": [
    {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-11-20",
      "scope": "public_programme",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://www.holy-trinity.org.nz/event-details/a-festival-of-nine-lessons-and-carols-2",
      "sources": [
        {
          "title": "Holy Trinity Cathedral Festival of Nine Lessons and Carols",
          "url": "https://www.holy-trinity.org.nz/event-details/a-festival-of-nine-lessons-and-carols-2",
          "note": "Published visitor information for the access described in this guide."
        },
        {
          "title": "Cathedral choir and public service information",
          "url": "https://www.holy-trinity.org.nz/music",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
  ],
  "give-buenos-aires-an-afternoon-at-las-violetas": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://www.lasvioletas.com/confiteria/",
      "sources": [
        {
          "title": "Las Violetas: confitería",
          "url": "https://www.lasvioletas.com/confiteria/",
          "note": "Operator's afternoon-tea and pastry offer."
        },
        {
          "title": "Las Violetas: contact and reservations",
          "url": "https://www.lasvioletas.com/contacto/",
          "note": "Rivadavia 3899 address, daily service and reservation contact."
        },
        {
          "title": "Buenos Aires: Las Violetas heritage record",
          "url": "https://buenosaires.gob.ar/areas/cultura/cpphc/sitios/detalle.php?id=35",
          "note": "Municipal confirmation of the café's identity and history."
        }
      ]
    },
  ],
  "give-a-viennese-coffeehouse-an-unhurried-hour": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://www.cafesperl.at/en",
      "sources": [
        {
          "title": "Café Sperl: the café and menu",
          "url": "https://www.cafesperl.at/en",
          "note": "The working coffeehouse and its own history, not an independent quality ranking."
        },
        {
          "title": "Café Sperl: current contact and hours",
          "url": "https://www.cafesperl.at/kontakt",
          "note": "Weekly hours and the July-August Sunday closure."
        },
        {
          "title": "Vienna Tourism: Café Sperl as a film location",
          "url": "https://www.wien.info/en/caf%C3%A9-sperl-film-location-920732",
          "note": "City-tourism corroboration of the venue and screen context, not a promise of a particular table."
        }
      ]
    },
  ],
  "turn-loose-glass-beads-into-a-ponikla-ornament": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-07",
      "accessUrl": "https://www.rautis.cz/tours/?lang=en",
      "sources": [
        {
          "title": "Rautis: production tours and creative workshop",
          "url": "https://www.rautis.cz/tours/?lang=en",
          "note": "Forty-minute Czech tours, translated texts, public bead-assembly workshop, separate charges, closures and visitor address."
        },
        {
          "title": "Crystal Valley: Rautis in Poniklá",
          "url": "https://crystalvalley.cz/en/videt/rautis",
          "note": "Regional corroboration of the bead-making context and public creative workshop."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://www.rautis.cz/tours/?lang=en",
      "sources": [
        {
          "title": "Rautis: production tours and creative workshop",
          "url": "https://www.rautis.cz/tours/?lang=en",
          "note": "Forty-minute Czech tours, translated texts, public bead-assembly workshop, separate charges, closures and visitor address."
        },
        {
          "title": "Crystal Valley: Rautis in Poniklá",
          "url": "https://crystalvalley.cz/en/videt/rautis",
          "note": "Regional corroboration of the bead-making context and public creative workshop."
        }
      ]
    },
  ],
  "give-copenhagen-an-hour-beneath-the-winter-garden-dome": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-07",
      "accessUrl": "https://glyptoteket.com/visit/opening-hours",
      "sources": [
        {
          "title": "Glyptotek: opening hours",
          "url": "https://glyptoteket.com/visit/opening-hours",
          "note": "Regular hours, exceptions and 2026 last-Wednesday free admission, including crowding warning."
        },
        {
          "title": "Glyptotek: architecture",
          "url": "https://glyptoteket.com/explore/architecture",
          "note": "The Winter Garden and the museum's 1906 expansion."
        },
        {
          "title": "Glyptotek: accessibility",
          "url": "https://glyptoteket.com/visit/accessibility",
          "note": "Listed-building constraints, lifts and guidance for individual access needs."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://glyptoteket.com/visit/opening-hours",
      "sources": [
        {
          "title": "Glyptotek: opening hours",
          "url": "https://glyptoteket.com/visit/opening-hours",
          "note": "Regular hours, exceptions and 2026 last-Wednesday free admission, including crowding warning."
        },
        {
          "title": "Glyptotek: architecture",
          "url": "https://glyptoteket.com/explore/architecture",
          "note": "The Winter Garden and the museum's 1906 expansion."
        },
        {
          "title": "Glyptotek: accessibility",
          "url": "https://glyptoteket.com/visit/accessibility",
          "note": "Listed-building constraints, lifts and guidance for individual access needs."
        }
      ]
    },
  ],
  "hear-the-instruments-inside-pariss-music-museum": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://philharmoniedeparis.fr/fr/activite/exposition/29954-collection-permanente",
      "sources": [
        {
          "title": "Philharmonie de Paris: permanent collection 2026-27",
          "url": "https://philharmoniedeparis.fr/fr/activite/exposition/29954-collection-permanente",
          "note": "Current collection, free visioguide languages, opening pattern and separate activities."
        },
        {
          "title": "Philharmonie de Paris: Musée de la musique",
          "url": "https://philharmoniedeparis.fr/fr/musee-de-la-musique",
          "note": "Institutional context and the distinction between collection, exhibitions and concerts."
        }
      ]
    },
  ],
  "let-paris-rise-around-a-canal-boat": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-20",
      "accessUrl": "https://www.canauxrama.com/fr/croisieres/croisiere-canal-saint-martin-vieux-paris.html",
      "sources": [
        {
          "title": "Canauxrama: Vieux Paris Canal Saint-Martin cruise",
          "url": "https://www.canauxrama.com/fr/croisieres/croisiere-canal-saint-martin-vieux-paris.html",
          "note": "Specific two-and-a-half-hour one-way route, dated booking and direction-dependent boarding points."
        },
        {
          "title": "Canauxrama: Canal Saint-Martin",
          "url": "https://www.canauxrama.com/fr/canal-saint-martin.htm",
          "note": "Operator context for the canal, locks and covered Bastille section, not a municipal engineering audit."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://www.canauxrama.com/fr/croisieres/croisiere-canal-saint-martin-vieux-paris.html",
      "sources": [
        {
          "title": "Canauxrama: Vieux Paris Canal Saint-Martin cruise",
          "url": "https://www.canauxrama.com/fr/croisieres/croisiere-canal-saint-martin-vieux-paris.html",
          "note": "Specific two-and-a-half-hour one-way route, dated booking and direction-dependent boarding points."
        },
        {
          "title": "Canauxrama: Canal Saint-Martin",
          "url": "https://www.canauxrama.com/fr/canal-saint-martin.htm",
          "note": "Operator context for the canal, locks and covered Bastille section, not a municipal engineering audit."
        }
      ]
    },
  ],
  "let-the-star-ferry-put-hong-kong-in-motion": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://www.starferry.com.hk/en/service",
      "sources": [
        {
          "title": "Star Ferry: current services",
          "url": "https://www.starferry.com.hk/en/service",
          "note": "Central to Tsim Sha Tsui schedule, deck and fare distinctions and weather-dependent service."
        },
        {
          "title": "Hong Kong Transport Department: ferry services",
          "url": "https://www.td.gov.hk/en/transport_in_hong_kong/public_transport/ferries/service_details/index_t.html",
          "note": "Transport-authority corroboration of the franchised ferry route, distinct from sightseeing tours."
        }
      ]
    },
  ],
  "draw-kyoto-in-wax-before-the-indigo-arrives": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://www.roketsu.com/en/home-en/",
      "sources": [
        {
          "title": "Roketsu Dyeing Studio Yamamoto: experience course",
          "url": "https://www.roketsu.com/en/home-en/",
          "note": "Wax-resist process, selectable items, ninety-to-120-minute format and inconsistent daily-hours graphic versus Wednesday-closed footer."
        },
        {
          "title": "Yamamoto: reservations",
          "url": "https://www.roketsu.com/en/reservation1/",
          "note": "Confirmation process, availability guidance and Wednesday closure."
        },
        {
          "title": "Kyoto Tourism Navi: Yamamoto dyeing studio",
          "url": "https://ja.kyoto.travel/tourism/single01.php?category_id=3&tourism_id=1890",
          "note": "Municipal-tourism corroboration of the actual Kyoto studio, not an assessment of teaching."
        }
      ]
    },
  ],
  "rise-above-wellington-in-a-working-cable-car": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-07",
      "accessUrl": "https://www.wellingtoncablecar.co.nz/timetable-fares",
      "sources": [
        {
          "title": "Wellington Cable Car: timetable and fares",
          "url": "https://www.wellingtoncablecar.co.nz/timetable-fares",
          "note": "Current operating hours, ticket types and departure pattern."
        },
        {
          "title": "Wellington Cable Car: accessibility",
          "url": "https://www.wellingtoncablecar.co.nz/accessibility",
          "note": "Terminal and intermediate-station distinctions, mobility equipment and boarding information."
        },
        {
          "title": "Wellington Cable Car: official visitor information",
          "url": "https://www.wellingtoncablecar.co.nz/",
          "note": "Three-to-five-minute journey, 1902 history, city address and separate nearby attractions."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://www.wellingtoncablecar.co.nz/timetable-fares",
      "sources": [
        {
          "title": "Wellington Cable Car: timetable and fares",
          "url": "https://www.wellingtoncablecar.co.nz/timetable-fares",
          "note": "Current operating hours, ticket types and departure pattern."
        },
        {
          "title": "Wellington Cable Car: accessibility",
          "url": "https://www.wellingtoncablecar.co.nz/accessibility",
          "note": "Terminal and intermediate-station distinctions, mobility equipment and boarding information."
        },
        {
          "title": "Wellington Cable Car: official visitor information",
          "url": "https://www.wellingtoncablecar.co.nz/",
          "note": "Three-to-five-minute journey, 1902 history, city address and separate nearby attractions."
        }
      ]
    },
  ],
  "paint-a-lisbon-tile-and-collect-it-after-firing": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://lisbontilepainting.com/",
      "sources": [
        {
          "title": "Lisbon Tile Painting: public sessions and collection",
          "url": "https://lisbontilepainting.com/",
          "note": "One- and two-tile formats, booking, address and next-day firing/collection conditions."
        },
        {
          "title": "Visit My Lisbon: tile-painting workshop",
          "url": "https://visitmylisbon.com/tile-painting-lisbon/",
          "note": "Partner description of the same Graça activity, not independent quality validation."
        }
      ]
    },
  ],
  "meet-portos-trees-at-canopy-height": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://www.serralves.pt/institucional-serralves/parque_treetop-walk/",
      "sources": [
        {
          "title": "Serralves: Treetop Walk",
          "url": "https://www.serralves.pt/institucional-serralves/parque_treetop-walk/",
          "note": "Elevated public route, design authorship and separate guided educational formats."
        },
        {
          "title": "Serralves: visiting the park",
          "url": "https://www.serralves.pt/institucional-serralves/parque_visitar-o-parque/",
          "note": "Managed eighteen-hectare park and different independent visit circuits."
        },
        {
          "title": "Serralves official ticketing: park and Treetop Walk",
          "url": "https://serralves.byblueticket.pt/Eventos/11210",
          "note": "Current ordinary park-admission product. Separate from Serralves em Luz and all-institution tickets."
        }
      ]
    },
  ],
  "meet-the-capes-plants-on-a-gentler-city-walk": [
    {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://www.capetown.gov.za/see-all-city-facilities/our-recreational-facilities/regional-parks/green-point-park-and-biodiversity-showcase-garden/",
      "sources": [
        {
          "title": "City of Cape Town: Green Point Park and Biodiversity Showcase Garden",
          "url": "https://www.capetown.gov.za/see-all-city-facilities/our-recreational-facilities/regional-parks/green-point-park-and-biodiversity-showcase-garden/",
          "note": "Public facility, opening hours, ordinary free access and separately arranged guiding."
        },
        {
          "title": "Cape Town Green Map: Biodiversity Showcase Garden",
          "url": "https://www.capetowngreenmap.co.za/cape-town-green-map-online-map/nature/garden/biodiversity-showcase-garden",
          "note": "Garden's indigenous-plant and educational context."
        }
      ]
    },
  ],
  "find-the-silk-behind-valencias-streets": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://www.museodelasedavalencia.com/en/museum/",
      "sources": [
        {
          "title": "Silk Museum of Valencia: museum and admission",
          "url": "https://www.museodelasedavalencia.com/en/museum/",
          "note": "Operator information, collection and current opening hours."
        },
        {
          "title": "Comunitat Valenciana: College of the Fine Art of Silk",
          "url": "https://www.comunitatvalenciana.com/en/valencia/valencia/museums/the-fine-art-of-silk-college",
          "note": "Regional context for the guild building, decorated rooms and collection."
        },
        {
          "title": "Visit Valencia: Silk Museum",
          "url": "https://www.visitvalencia.com/en/what-to-do-valencia/valencian-culture/museum-in-valencia/silk-museum",
          "note": "City corroboration. Operator notices take precedence where listed hours differ."
        }
      ]
    },
  ],
  "let-nang-loeng-choose-a-bangkok-lunch": [
    {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://www.am2026thailand.go.th/th/explore-bangkok/nang-loeng-market",
      "sources": [
        {
          "title": "Thailand 2026: Nang Loeng Market",
          "url": "https://www.am2026thailand.go.th/th/explore-bangkok/nang-loeng-market",
          "note": "Government visitor guide, address and general access. Individual stall hours vary."
        },
        {
          "title": "Tourism Authority of Thailand: Nang Loeng Market",
          "url": "https://www.thailandtravel.or.jp/nang-loeng-market/",
          "note": "Japanese-language official context for prepared food and Thai sweets."
        }
      ]
    },
  ],
  "find-a-victorian-painters-world-behind-a-london-door": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://www.rbkc.gov.uk/museums/plan-your-visit",
      "sources": [
        {
          "title": "RBKC Museums: plan your visit",
          "url": "https://www.rbkc.gov.uk/museums/plan-your-visit",
          "note": "Leighton House hours, last entry, paid/free boundaries, step-free access and 14–15 November 2026 closure."
        },
        {
          "title": "RBKC Museums: Leighton House",
          "url": "https://www.rbkc.gov.uk/museums/leighton-house",
          "note": "The artist's former home and studio, with links to the house history and Arab Hall interpretation."
        },
        {
          "title": "RBKC Museums: free-to-visit areas",
          "url": "https://www.rbkc.gov.uk/museums/free-visit-areas-leighton-house",
          "note": "Distinguishes the free new-wing and garden areas from admission to the historic interiors."
        }
      ]
    },
  ],
  "find-a-manhattan-pause-between-medieval-columns": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-16",
      "reviewBy": "2027-01-14",
      "accessUrl": "https://www.metmuseum.org/plan-your-visit/met-cloisters",
      "sources": [
        {
          "title": "The Met: plan a visit to The Cloisters",
          "url": "https://www.metmuseum.org/plan-your-visit/met-cloisters",
          "note": "Official admission, closures, directions and step-free shuttle information. Automated request rate-limited, official indexed page checked."
        },
        {
          "title": "The Met: Cuxa Cloister collection record",
          "url": "https://www.metmuseum.org/art/collection/search/470314",
          "note": "Origins of the medieval architectural elements and distinction from the modern New York reconstruction."
        },
        {
          "title": "The Met: accessibility at The Cloisters",
          "url": "https://www.metmuseum.org/visit-guides/accessibility-at-the-met-cloisters",
          "note": "Site-specific step-free shuttle, stairs, restricted access and available assistance."
        }
      ]
    },
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-10-21",
      "reviewBy": "2026-12-21",
      "accessUrl": "https://www.metmuseum.org/plan-your-visit/met-cloisters",
      "sources": [
        {
          "title": "The Met: plan a visit to The Cloisters",
          "url": "https://www.metmuseum.org/plan-your-visit/met-cloisters",
          "note": "Official admission, closures, directions and step-free shuttle information. Automated request rate-limited, official indexed page checked."
        },
        {
          "title": "The Met: Cuxa Cloister collection record",
          "url": "https://www.metmuseum.org/art/collection/search/470314",
          "note": "Origins of the medieval architectural elements and distinction from the modern New York reconstruction."
        },
        {
          "title": "The Met: accessibility at The Cloisters",
          "url": "https://www.metmuseum.org/visit-guides/accessibility-at-the-met-cloisters",
          "note": "Site-specific step-free shuttle, stairs, restricted access and available assistance."
        }
      ]
    },
  ],
  "read-the-veld-with-a-san-guide": [
    {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-23",
      "reviewBy": "2026-12-22",
      "accessUrl": "https://www.khwattu.org/visit-and-explore/tours-and-trails/",
      "sources": [
        {
          "title": "!Khwa ttu: tours and trails",
          "url": "https://www.khwattu.org/visit-and-explore/tours-and-trails/",
          "note": "Direct named Tracking programme, duration, San guiding, vehicle component and booking route."
        },
        {
          "title": "!Khwa ttu: heritage centre museum",
          "url": "https://www.khwattu.org/heritage-centre-museum/",
          "note": "Institutional and interpretive context for a separate museum visit, not permission to access community knowledge."
        }
      ]
    },
  ],
  "meet-la-concha-through-warm-seawater": [
    {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-09-23",
      "reviewBy": "2026-12-22",
      "accessUrl": "https://la-perla.net/en/thalassotherapy/",
      "sources": [
        {
          "title": "La Perla: thalassotherapy circuit",
          "url": "https://la-perla.net/en/thalassotherapy/",
          "note": "Direct description of the seawater circuit and public reservation route. Medical claims are not adopted."
        },
        {
          "title": "La Perla: circuit FAQ",
          "url": "https://la-perla.net/en/thalassotherapy/frequently-asked-questions-thalassotherapy/",
          "note": "Ticket duration, changing time, swimming-cap and practical visitor requirements."
        },
        {
          "title": "La Perla: official gallery",
          "url": "https://la-perla.net/en/thalassotherapy-gallery/",
          "note": "Exact high-resolution circuit photograph source. Not evidence of current occupancy or service availability."
        }
      ]
    },
  ],
};

export function firstVerifiedOn(guide: { slug: string; guideReview?: GuideReview }) {
 return [guide.guideReview?.checkedOn, ...(guideReviewHistory[guide.slug] || []).map(review => review.checkedOn)].filter((date): date is string => Boolean(date)).sort()[0];
}
