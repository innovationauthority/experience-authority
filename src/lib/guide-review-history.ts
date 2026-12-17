import type { GuideReview } from "./catalog";
/** Prior source reviews retained for historical eligibility checks, never a fallback for expired current evidence. */
export const guideReviewHistory: Record<string, GuideReview[]> = {
  "antwerp-de-koninck-bolleke-brewery": [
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
