import type { GuideReview } from "./catalog";
/** Prior source reviews retained for historical eligibility checks, never a fallback for expired current evidence. */
export const guideReviewHistory: Record<string, GuideReview[]> = {
  "follow-the-agave-into-the-still": [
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
    }
  ],
  "see-table-mountain-from-a-kayak": [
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
};

export function firstVerifiedOn(guide: { slug: string; guideReview?: GuideReview }) {
 return [guide.guideReview?.checkedOn, ...(guideReviewHistory[guide.slug] || []).map(review => review.checkedOn)].filter((date): date is string => Boolean(date)).sort()[0];
}
