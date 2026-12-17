import type { PublicExperience } from "./catalog";

export const decemberGuideRenewals: Readonly<
  Record<
    string,
    Partial<Pick<PublicExperience, "access" | "duration" | "guideReview">>
  >
> = {
  "build-the-curry-before-the-wok": {
    access:
      "Book Sompong’s Morning Popular Menu in Silom and confirm the meeting point. The school lists 09:00 to 12:30 for this class. Ask about dietary needs before paying.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-11",
      accessUrl: "https://sompongthaicookingschool.com/mor-af",
      sources: [
        {
          title: "Sompong: morning class",
          url: "https://sompongthaicookingschool.com/mor-af",
          note: "Morning schedule, market visit and class format.",
        },
        {
          title: "Sompong: Morning Popular Menu",
          url: "https://sompongthaicookingschool.com/morning-popular-1",
          note: "Current dish rotation and curry-paste programme. Distinct from the Favourite Menu.",
        },
        {
          title: "Sompong: school and location",
          url: "https://sompongthaicookingschool.com/home",
          note: "Public school address, individual stations, teaching sequence and photograph source.",
        },
      ],
    },
  },
  "cut-a-line-that-catches-the-light": {
    access:
      "Choose the 90-minute Sokichi workshop in Kaminarimon. Confirm the price for your glass and time slot in the booking, as the page lists different evening supplements.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-04",
      accessUrl: "https://en.sokichi-workshop.com/90min",
      sources: [
        {
          title: "Sokichi: ninety-minute workshop",
          url: "https://en.sokichi-workshop.com/90min",
          note: "Direct introductory workshop format and reservation route.",
        },
        {
          title: "Sokichi: class flow",
          url: "https://en.sokichi-workshop.com/flow",
          note: "Practice, pattern, cutting and same-day packing sequence.",
        },
        {
          title: "Sokichi: visitor information",
          url: "https://en.sokichi-workshop.com/",
          note: "Age range, cash instruction, location and equipment preparation.",
        },
        {
          title: "GO TOKYO: Sokichi workshop",
          url: "https://www.gotokyo.org/en/workshop/sd016/index.html",
          note: "Official destination corroboration. Direct provider instructions take precedence where payment details differ.",
        },
      ],
    },
  },
  "follow-bangkok-at-the-width-of-a-bicycle": {
    access:
      "Select Co Classical and use the operator’s River City meeting instructions. The published rides start at 08:00 and 14:00. Check the day’s route, equipment and weather when booking.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-18",
      accessUrl:
        "https://www.covankessel.com/bangkok/co-classical-3-hour-bicycle-tour",
      sources: [
        {
          title: "Co van Kessel: Co Classical",
          url: "https://www.covankessel.com/bangkok/co-classical-3-hour-bicycle-tour",
          note: "Exact three-hour route, departures, distance, inclusions and public booking.",
        },
        {
          title: "Co van Kessel: tour formats",
          url: "https://www.covankessel.com/our-tours",
          note: "Distinguishes Co Classical from longer bicycle-and-boat programmes.",
        },
      ],
    },
  },
  "give-tokyo-an-hour-at-the-bathhouse": {
    access:
      "Use Hagino-yu’s notices and fee page for the bathhouse in Negishi. Check opening blocks on the day and pay the bathhouse directly. Sauna and rental items are separate.",
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-07",
      accessUrl: "https://haginoyu.jp/",
      sources: [
        {
          title: "Hagino-yu: current notices",
          url: "https://haginoyu.jp/",
          note: "Direct current bathhouse notices and closure changes.",
        },
        {
          title: "Hagino-yu: admission and extras",
          url: "https://haginoyu.jp/fee/",
          note: "Admission, sauna and rental distinctions.",
        },
        {
          title: "Taito bathhouse association: Hagino-yu",
          url: "https://www.taitosento.com/haginoyu/",
          note: "Association corroboration of location, opening blocks and regular closing day.",
        },
      ],
    },
  },
  "hear-seoul-change-tempo-on-a-saturday": {
    access:
      "Choose a dated Saturday Gugak Concert. The National Gugak Center publishes separate 2026 and 2027 calendars. Select the correct date before paying and confirm admission rules for your group.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-01-30",
      accessUrl:
        "https://www.gugak.go.kr/site/program/performance/detail?menuid=001001001001&performance_id=39809",
      sources: [
        {
          title: "National Gugak Center: 2027 Saturday Gugak",
          url: "https://www.gugak.go.kr/site/program/performance/detail?menuid=001001001001&performance_id=39809",
          note: "2027 booking, venue, programme length and age policy.",
        },
        {
          title: "National Gugak Center: 2026 Saturday series",
          url: "https://www.gugak.go.kr/site/program/performance/detail?menuid=002002001&performance_id=37012",
          note: "Direct 2026 programme, Umyeondang venue, schedule and booking conditions.",
        },
        {
          title: "Visit Korea: Saturday Gugak Concert",
          url: "https://english.visitkorea.or.kr/svc/sp/kperformance/contentsView.do?dataSetId=92&menuSn=894&vcontsId=104077",
          note: "Official destination corroboration of format, approximate duration, age and documentary programme imagery.",
        },
      ],
    },
  },
  "leave-room-between-rotoruas-warm-pools": {
    access:
      "Choose Pavilion Pools and check the spa’s current entry hours and rules. Pavilion, Family and Private Pools have distinct terms.",
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-09",
      accessUrl: "https://www.polynesianspa.co.nz/bathing/pavilion-pools/",
      sources: [
        {
          title: "Polynesian Spa: Pavilion Pools",
          url: "https://www.polynesianspa.co.nz/bathing/pavilion-pools/",
          note: "Exact public pool offer, age boundary and documentary photograph.",
        },
        {
          title: "Polynesian Spa: practical questions",
          url: "https://www.polynesianspa.co.nz/faqs/",
          note: "Bathing guidance, equipment and distinctions from other admission types.",
        },
      ],
    },
  },
  "let-a-garden-guide-change-what-you-notice": {
    access:
      "Go to the Visitor Centre at Gate 1 on a suitable weekday. The walk is included with garden entry. SANBI lists no walks on holidays or weekends and no morning walks on the first Monday of the month. Check weather and conditions before leaving.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-13",
      accessUrl:
        "https://www.sanbi.org/gardens/kirstenboch/visitor-information/guided-tours/",
      sources: [
        {
          title: "SANBI: Kirstenbosch guided tours",
          url: "https://www.sanbi.org/gardens/kirstenboch/visitor-information/guided-tours/",
          note: "Exact schedule, exclusions, capacity, fee distinction and terrain boundary.",
        },
        {
          title: "SANBI: Kirstenbosch seasons",
          url: "https://www.sanbi.org/gardens/kirstenboch/garden-information/seasons/",
          note: "Seasonal garden context, not a live flowering or weather guarantee.",
        },
      ],
    },
  },
  "read-a-wall-of-words-before-they-print": {
    access:
      "Find Ri Xing at No. 13, Lane 97, Taiyuan Road. The venue lists 10:00 to 17:00 on its public days. Check the current annual calendar for year-end and exhibition closures.",
    guideReview: {
      basis: "public_sources",
      scope: "public_observation",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-01-28",
      accessUrl: "https://www.letterpress.org.tw/information",
      sources: [
        {
          title: "Ri Xing: visitor information",
          url: "https://www.letterpress.org.tw/information",
          note: "Current public days, opening hours, location, bag storage and type-handling rules.",
        },
        {
          title: "Ri Xing Type Foundry",
          url: "https://www.letterpress.org.tw/",
          note: "Direct foundry context. No unsupported claim to be the world's last is adopted.",
        },
      ],
    },
  },
  "taste-melbourne-across-the-market-counter": {
    access:
      "Book the Ultimate Foodie Tour in advance through Queen Victoria Market. Allow two hours and check the meeting point, dietary options and holiday departures.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-08",
      accessUrl: "https://qvm.com.au/tours/",
      sources: [
        {
          title: "Queen Victoria Market: tours",
          url: "https://qvm.com.au/tours/",
          note: "Direct public food-tour description, duration, departures and booking route.",
        },
        {
          title: "Queen Victoria Market: visitor information",
          url: "https://qvm.com.au/",
          note: "Current market notices and opening pattern. Market admission and a booked tour are different.",
        },
      ],
    },
  },
  "taste-tea-from-the-tap-and-the-pour": {
    access:
      "Go to No. 24, Lane 64, Section 2, Chongqing North Road in Datong. The tea bar lists 10:00 to 19:00. Check the current menu and closures before leaving.",
    guideReview: {
      basis: "public_sources",
      scope: "public_hospitality",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-20",
      accessUrl: "https://www.wangtealab.com/",
      sources: [
        {
          title: "Wangtea Lab: brewing and visit",
          url: "https://www.wangtealab.com/",
          note: "Direct Chinese-language source for address, hours, brewing methods and the bar's relationship to Wangtea.",
        },
        {
          title: "Wangtea Lab: menu",
          url: "https://www.wangtealab.com/menu",
          note: "Menu categories and drink choices. Milk and alcoholic options require individual checking.",
        },
      ],
    },
  },
  "taste-york-before-decorating-the-chocolate": {
    access:
      "Select the Classic Guided Tour at King’s Square and arrive at least ten minutes before the booked slot. Check the venue’s current holiday hours and entry terms.",
    duration:
      "Allow 60 to 75 minutes on the tour, plus at least ten minutes for arrival.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-10",
      accessUrl:
        "https://www.yorkschocolatestory.com/whats-on/classic-guided-tour/",
      sources: [
        {
          title: "York's Chocolate Story: Classic Guided Tour",
          url: "https://www.yorkschocolatestory.com/whats-on/classic-guided-tour/",
          note: "Current Classic tour listing confirms guided interpretation, chocolate samples, demonstration and lolly decoration.",
        },
        {
          title: "Visit York: York's Chocolate Story",
          url: "https://visityork.org/business-directory/yorks-chocolate-story",
          note: "Destination listing confirms visitor access and holiday closures.",
        },
        {
          title: "York’s Chocolate Story: visitor details",
          url: "https://www.yorkschocolatestory.com/",
          note: "Venue lists current visitor products. Use the Classic Tour page for duration and access.",
        },
      ],
    },
  },
  "follow-cacao-from-the-museum-to-the-cup": {
    access:
      "Visit MUCHO at Milán 45. The museum and chocolate café list daily service from 11:00 to 17:00. Verify holiday hours before making a special trip.",
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-16",
      accessUrl: "https://www.mucho.org.mx/horarios-y-costos.html",
      sources: [
        {
          title: "MUCHO: hours and admission",
          url: "https://www.mucho.org.mx/horarios-y-costos.html",
          note: "Direct current museum, guided-visit and chocolatería-cafetería access information.",
        },
        {
          title: "MUCHO: visitor experience",
          url: "https://en.mucho.org.mx/experience-mucho.html",
          note: "Museum approach and retail offering. No automatic workshop or tasting inclusion inferred.",
        },
        {
          title: "Mexico City tourism: MUCHO",
          url: "https://mexicocity.cdmx.gob.mx/venues/mundo-chocolate-mucho/?lang=en",
          note: "Official destination context, address and documentary photograph.",
        },
      ],
    },
  },
  "build-a-scent-one-decision-at-a-time": {
    access:
      "Reserve the individual Galimard workshop at 5 route de Pégomas, Grasse. Arrive before the start and confirm language and fees. The studio says late arrivals cannot join.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-12",
      accessUrl:
        "https://www.galimard.com/produit/atelier-de-creation-de-parfum-a-grasse-particuliers-2",
      sources: [
        {
          title: "Galimard: individual creation in Grasse",
          url: "https://www.galimard.com/produit/atelier-de-creation-de-parfum-a-grasse-particuliers-2",
          note: "Current French booking details, studio address, age, duration, language choices and included bottle.",
        },
        {
          title: "Galimard: Studio des Fragrances",
          url: "https://www.galimard.com/en/studio-des-fragrances",
          note: "Studio context and actual creation-workshop photograph. Current French booking terms control.",
        },
      ],
    },
  },
  "follow-the-mung-bean-to-the-hot-pan": {
    access:
      "Find Soonheenae at 5 Jong-ro 32-gil. The Korea Tourism Organization lists 09:00 to 21:00 with last orders at 20:30. Check the stall before setting out.",
    guideReview: {
      basis: "public_sources",
      scope: "public_hospitality",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-07",
      accessUrl:
        "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=194106",
      sources: [
        {
          title: "VISITKOREA: Soonheenae Bindaetteok",
          url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=194106",
          note: "National tourism listing for the counter, mung-bean preparation, ingredients, address and hours.",
        },
        {
          title: "Visit Seoul: Gwangjang Market",
          url: "https://english.visitseoul.net/PalaceArea/Gwangjang-Market/ENP000286",
          note: "Market context, public food-alley access and transport. General market hours are not every stall's hours.",
        },
      ],
    },
  },
  "give-delft-blue-a-line-of-your-own": {
    access:
      "Book the individual painting workshop at Rotterdamseweg 196. Royal Delft lists 14:00 Tuesday to Sunday. Confirm the age policy and arrange collection after firing or shipping before you leave.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-11",
      accessUrl:
        "https://museum.royaldelft.com/en/activities/painting-workshop/",
      sources: [
        {
          title: "Royal Delft Museum: painting workshop",
          url: "https://museum.royaldelft.com/en/activities/painting-workshop/",
          note: "Current individual tile workshop, age, booking and shipping conditions.",
        },
        {
          title: "InDelft: painting Delft blue",
          url: "https://www.indelft.nl/nl/uitagenda/uitagenda-delft/3701544212/schilderworkshop-delfts-blauw",
          note: "Destination context and documentary workshop photographs. Dated listing is not evidence of current availability.",
        },
        {
          title: "Royal Delft Museum: workshop questions",
          url: "https://museum.royaldelft.com/en/frequently-asked-questions/",
          note: "Workshop starts, public access and collection after firing.",
        },
      ],
    },
  },
  "look-for-the-life-too-small-to-see": {
    access:
      "Choose the dedicated Micropia ticket through ARTIS at the Plantage entrance. The museum lists 10:00 to 17:00 and separate times for lab talks. Check before booking.",
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-17",
      accessUrl: "https://www.artis.nl/en/artis-micropia",
      sources: [
        {
          title: "ARTIS: Micropia",
          url: "https://www.artis.nl/en/artis-micropia",
          note: "Microbe museum, visitor experience, recommended age, opening hours and laboratory talks.",
        },
        {
          title: "ARTIS: Micropia tickets",
          url: "https://dagtickets.artis.nl/kaartjes-kopen/micropia",
          note: "Separate Micropia ticket route. No zoo admission or talk language is assumed.",
        },
      ],
    },
  },
  "read-the-stream-beneath-seouls-streets": {
    access:
      "Visit at 530 Cheonggyecheon-ro in Seongdong-gu. The museum lists free entry Tuesday to Sunday from 09:00 to 18:00, last entry 17:30, with Monday and New Year’s Day closures.",
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-07",
      accessUrl: "https://museum.seoul.go.kr/cgcm/information/viewGuide.jsp",
      sources: [
        {
          title: "Cheonggyecheon Museum: current visiting hours",
          url: "https://museum.seoul.go.kr/cgcm/information/viewGuide.jsp",
          note: "Official Korean page for opening, holidays, last admission and conduct.",
        },
        {
          title: "Seoul Museum of History: Cheonggyecheon Museum",
          url: "https://museum.seoul.go.kr/eng/about/annex/cheongGyeMuse.jsp",
          note: "Official annex history, exhibition scope, location and documentary building image.",
        },
      ],
    },
  },
  "give-baden-three-hours-of-warm-water": {
    access:
      "Choose the three-hour admission through FORTYSEVEN in Baden, Switzerland. Confirm the date, arrival and current price. Bathing and sauna sessions end 30 minutes before the spa closes.",
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-09",
      accessUrl: "https://www.fortyseven.ch/en/pricing",
      sources: [
        {
          title: "FORTYSEVEN: admission and pricing",
          url: "https://www.fortyseven.ch/en/pricing",
          note: "Time-based entry, inclusions and age conditions. Prices vary by ticket.",
        },
        {
          title: "FORTYSEVEN: house rules",
          url: "https://www.fortyseven.ch/en/hausordnung",
          note: "Bathing, supervision, clothing, sauna and conduct boundaries.",
        },
        {
          title: "FORTYSEVEN: visit and contact",
          url: "https://www.fortyseven.ch/en/contact",
          note: "Location, accessibility information and current arrival details.",
        },
      ],
    },
  },
  "make-a-lunch-you-cannot-eat": {
    access:
      "Reserve the Kappabashi class at 3-7-6 Nishi-Asakusa through Ganso Sample-ya and arrive ten minutes early. Ask about language support before paying.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-06",
      accessUrl: "https://www.ganso-sample.com/en/shop/kappabashi/experience/",
      sources: [
        {
          title: "Ganso Sample-ya: Kappabashi experience",
          url: "https://www.ganso-sample.com/en/shop/kappabashi/experience/",
          note: "Format, duration, age, safety, language limits and recording rules.",
        },
        {
          title: "Ganso Sample-ya: current experience menu",
          url: "https://www.ganso-sample.com/experience/",
          note: "Japanese programme and booking options. Special menus are not silently substituted for the standard session.",
        },
      ],
    },
  },
  "taste-lyon-one-market-counter-at-a-time": {
    access:
      "Book Food Tour Les Halles through ONLYLYON. The dated calendar includes February departures. Follow the confirmation for the meeting point and arrive five minutes early.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-12",
      accessUrl:
        "https://boutique.visiterlyon.com/food-tour-les-halles-2h30.html",
      sources: [
        {
          title: "ONLYLYON: Food Tour Les Halles",
          url: "https://boutique.visiterlyon.com/food-tour-les-halles-2h30.html",
          note: "Public booking, duration, five stops, departure threshold, dietary exclusions and meeting instructions.",
        },
        {
          title: "Halles de Lyon Paul Bocuse",
          url: "https://www.halles-de-lyon-paulbocuse.com/",
          note: "The market's own venue and trader context, distinct from the booked tour.",
        },
      ],
    },
  },
  "taste-what-changes-inside-a-spoonful": {
    access:
      "Request the 90-minute Gelatology programme at Via Emilia 45 in Anzola dell’Emilia. The museum lists Wednesday to Saturday. Wait for confirmation before travelling from Bologna.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-14",
      accessUrl:
        "https://www.gelatomuseum.com/en/book-your-gelato-experience/gelatology-300",
      sources: [
        {
          title: "Gelato Museum: Gelatology",
          url: "https://www.gelatomuseum.com/en/book-your-gelato-experience/gelatology-300",
          note: "Specific ninety-minute programme, comparative tasting and confirmation-based booking.",
        },
        {
          title: "Carpigiani Gelato Museum",
          url: "https://www.gelatomuseum.com/en",
          note: "Museum location and separate visit formats. Making is not inferred from a tasting booking.",
        },
      ],
    },
  },
  "choose-the-curries-for-a-penang-nasi-kandar": {
    access:
      "Choose the original Campbell Street address at 164A Lebuh Campbell. Confirm opening and queue before heading over, then order and pay at the restaurant.",
    guideReview: {
      basis: "public_sources",
      scope: "public_hospitality",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-15",
      accessUrl: "https://gtwhi.com.my/hameediyah-restaurant-sdn-bhd/",
      sources: [
        {
          title: "George Town World Heritage Incorporated: Hameediyah",
          url: "https://gtwhi.com.my/hameediyah-restaurant-sdn-bhd/",
          note: "Specific heritage-business record. Other business cards on the page must not be mistaken for this restaurant's details.",
        },
        {
          title: "Penang Global Tourism: street-food guide",
          url: "https://mypenang.gov.my/uploads/downloads/SFA_Penang-Street-Food_V04Sep24-EN.pdf",
          note: "Official destination corroboration. Published hours are not a same-day confirmation.",
        },
      ],
    },
  },
  "cross-valencias-lagoon-at-the-speed-of-a-boat": {
    access:
      "Choose the regular 40 to 45 minute boat trip and check departure details for El Palmar. The shared sunset trip is a different product with a longer running time.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-12",
      accessUrl: "https://eltiopastilla.com/en/albufera-boat-trip/",
      sources: [
        {
          title: "El Tío Pastilla: regular Albufera boat trip",
          url: "https://eltiopastilla.com/en/albufera-boat-trip/",
          note: "Primary duration and visitor programme. Distinct from the sunset and meal options.",
        },
        {
          title: "Visit Valencia: Albufera Natural Park",
          url: "https://www.visitvalencia.com/en/what-to-see-valencia/albufera-natural-park",
          note: "Official destination context for the protected lagoon and surrounding landscape.",
        },
      ],
    },
  },
  "give-a-hamburg-afternoon-to-a-garden-path": {
    access:
      "Enter Loki-Schmidt-Garten opposite Klein Flottbek S-Bahn. November to February hours end at 16:00. Check the garden notice before setting out.",
    guideReview: {
      basis: "public_sources",
      scope: "public_observation",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-15",
      accessUrl: "https://www.bghamburg.de/der-garten/besucherinformationen",
      sources: [
        {
          title: "Loki-Schmidt-Garten: visitor information",
          url: "https://www.bghamburg.de/der-garten/besucherinformationen",
          note: "Primary seasonal hours, weather closures and correct entrance.",
        },
        {
          title: "Hamburg City: Loki-Schmidt-Garten",
          url: "https://www.hamburg.de/politik-und-verwaltung/behoerden/bukea/themen/hamburgs-gruen/parkanlagen/loki-schmidt-garten-238236",
          note: "Municipal context for the university's outdoor botanical garden.",
        },
      ],
    },
  },
  "hear-hanoi-answer-in-jazz": {
    access:
      "Choose a night at Bình Minh Jazz Club, 1A Tràng Tiền. The club lists live music from 21:00. Confirm the date, seating and cover directly.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-01-29",
      accessUrl: "https://minhjazzvietnam.com/",
      sources: [
        {
          title: "Bình Minh Jazz Club: official programme and reservation",
          url: "https://minhjazzvietnam.com/",
          note: "Direct primary check of current evening hours, address and cover charge. Old quoted no-cover text is excluded.",
        },
        {
          title: "ArrivalGuides: Bình Minh Jazz Club",
          url: "https://www.arrivalguides.com/en/Travelguide/HANOI/barsandnightlife/binh-minh-s-jazz-club-111363",
          note: "Additional public-venue corroboration. Operator information takes priority for current practical details.",
        },
      ],
    },
  },
  "hear-viennas-musical-life-beyond-the-concert-hall": {
    access:
      "Book the dated programme at Porgy & Bess, Riemergasse 11. Confirm event venue, seat or standing terms and doors before you arrange dinner.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-07",
      accessUrl: "https://www.porgy.at/en/events/upcoming",
      sources: [
        {
          title: "Porgy & Bess: upcoming events",
          url: "https://www.porgy.at/en/events/upcoming",
          note: "Current dated live programme, distinct from stream and replay listings.",
        },
        {
          title: "Porgy & Bess: visitor FAQ",
          url: "https://www.porgy.at/en/page/faq/",
          note: "Seating, limited wheelchair spaces, age conditions, cloakroom and recording prohibition.",
        },
        {
          title: "Vienna tourism: Porgy & Bess",
          url: "https://www.wien.info/en/dine-drink/bars-clubs/live-locations/porgy-bess-355534",
          note: "Destination context for the current Riemergasse venue.",
        },
      ],
    },
  },
  "paint-a-buenos-aires-line-in-fileteado": {
    access:
      "Choose the two-hour introductory fileteado class and wait for confirmation of the San Telmo venue and available language.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-09",
      accessUrl:
        "https://fileteadoporteno.com/clases-y-cursos-de-fileteado-porteno/",
      sources: [
        {
          title: "Fileteado Porteño: introductory classes",
          url: "https://fileteadoporteno.com/clases-y-cursos-de-fileteado-porteno/",
          note: "Primary two-hour visitor programme, separate from the longer course.",
        },
        {
          title: "UNESCO: filete porteño of Buenos Aires",
          url: "https://ich.unesco.org/es/RL/el-filete-porteno-de-buenos-aires-una-tecnica-pictorica-tradicional-01069",
          note: "Heritage, transmission and women practitioners. Recognition of the practice is not endorsement of this class.",
        },
        {
          title: "Argentina Culture: fileteado history",
          url: "https://www.argentina.gob.ar/noticias/se-inauguro-en-tecnopolis-el-11o-encuentro-anual-de-fileteadores",
          note: "Historical context only. The older event in this article is not presented as a current visitor programme.",
        },
      ],
    },
  },
  "read-lisbons-ceremonial-coaches-from-the-wheels-up": {
    access:
      "Choose the main Belém collection. The operator lists last entry at 17:30 and closures on 24 and 25 December and 1 January. Check the current notice before travelling.",
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-18",
      accessUrl: "https://www.mncoches.gov.pt/visita",
      sources: [
        {
          title: "Museu Nacional dos Coches: plan a visit",
          url: "https://www.mncoches.gov.pt/visita",
          note: "Primary address, admission, accessibility and collection-room rules.",
        },
        {
          title: "Museus e Monumentos de Portugal: National Coach Museum",
          url: "https://www.museusemonumentos.pt/en/museus-e-monumentos/museu-nacional-dos-coches",
          note: "National authority corroboration. Confirm holiday closures where the two official pages differ.",
        },
      ],
    },
  },
  "spend-a-helsinki-hour-under-glass-and-leaves": {
    access:
      "Go to Hammarskjöldintie 1 A. Helsinki lists Friday closures and exceptions including Christmas Eve and Christmas Day. Check public hours for your date.",
    guideReview: {
      basis: "public_sources",
      scope: "public_observation",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-10",
      accessUrl:
        "https://www.hel.fi/en/culture-and-leisure/outdoor-activities-parks-and-nature-destinations/parks/the-winter-garden",
      sources: [
        {
          title: "City of Helsinki: the Winter Garden",
          url: "https://www.hel.fi/en/culture-and-leisure/outdoor-activities-parks-and-nature-destinations/parks/the-winter-garden",
          note: "Primary current hours, rooms, stroller restrictions and photography conditions.",
        },
        {
          title: "Helsinki Winter Garden: accessibility record",
          url: "https://tpr.hel.fi/kapaesteettomyys/app/en/summary/tpr:2780/",
          note: "Location-specific city accessibility record linked by the Winter Garden's official page.",
        },
      ],
    },
  },
  "turn-a-paper-cord-into-a-kanazawa-knot": {
    access:
      "Reserve a weekday Mizuhiki workshop at 1-1-36 Nomachi. The studio lists starts between 10:00 and 15:00 Monday to Friday outside public holidays. Confirm the specific project.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-06",
      accessUrl: "https://kagamizuhiki.com/apps/note/workshop/",
      sources: [
        {
          title: "Tsuda Mizuhiki: workshops and booking",
          url: "https://kagamizuhiki.com/apps/note/workshop/",
          note: "Current primary programme, two-to-nine-person requirement and weekday restrictions.",
        },
        {
          title: "Visit Kanazawa: mizuhiki workshop",
          url: "https://visitkanazawa.jp/en/activities/detail_767.html",
          note: "Official indexed corroboration only. Direct site temporarily suspended for security maintenance. Older details do not override the operator.",
        },
      ],
    },
  },
  "cross-the-river-under-bizkaias-suspended-bridge": {
    access:
      "Use the lower passenger gondola landing in Getxo or Portugalete. The elevated walkway and lifts have separate hours and access restrictions. Check operator notices before travel.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-01-27",
      accessUrl: "https://puente-colgante.com/tarifas-y-horarios/",
      sources: [
        {
          title: "Puente Bizkaia: gondola and walkway service",
          url: "https://puente-colgante.com/tarifas-y-horarios/",
          note: "Primary service distinction and operational notices.",
        },
        {
          title: "Getxo: visit the Bizkaia Bridge",
          url: "https://www.getxo.eus/es/turismo/que-hacer/puente-bizkaia",
          note: "Municipal account of the crossing, location and World Heritage date.",
        },
      ],
    },
  },
  "find-a-quieter-naples-between-the-painted-tiles": {
    access:
      "Enter at Via Santa Chiara 49C and choose the cloister ticket. Compare the visit and FAQ pages before setting off, as their posted closing times differ. The complex lists 25 December and 1 January as closed.",
    guideReview: {
      basis: "public_sources",
      scope: "public_observation",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-03",
      accessUrl: "https://www.monasterodisantachiara.it/orari/",
      sources: [
        {
          title: "Santa Chiara: opening and tickets",
          url: "https://www.monasterodisantachiara.it/orari/",
          note: "On-site ticketing and earlier published closing times.",
        },
        {
          title: "Santa Chiara: majolica cloister",
          url: "https://www.monasterodisantachiara.it/chiostro-maiolicato/",
          note: "Architectural and ceramic context.",
        },
        {
          title: "Santa Chiara: visitor FAQ",
          url: "https://www.monasterodisantachiara.it/faq/",
          note: "Visit scope and duration. Closing times conflict with the opening page.",
        },
      ],
    },
  },
  "leave-bangkoks-hurry-at-the-edge-of-a-wetland": {
    access:
      "Use the park’s public entrances in Khlong Toei. Bangkok’s park sources list 04:30 to 22:00. Check open paths and current entrance notices.",
    guideReview: {
      basis: "public_sources",
      scope: "public_observation",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-09",
      accessUrl: "https://greener.bangkok.go.th/park/benjakitti-park/",
      sources: [
        {
          title: "Greener Bangkok: Benjakitti Park",
          url: "https://greener.bangkok.go.th/park/benjakitti-park/",
          note: "BMA park routes and current opening. Direct automated retrieval was blocked, with the indexed official page available.",
        },
        {
          title: "Bangkok Learning City: Benjakitti",
          url: "https://learning.bangkok.go.th/location/loca_0264/",
          note: "Official location and daily 04:30 to 22:00 corroboration.",
        },
      ],
    },
  },
  "let-a-hundred-second-ride-redraw-zurich": {
    access:
      "Board at Central for the Polyterrasse. Check the operator’s notices for special timetable and service breaks. The terrace and return journey need their own time.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-07",
      accessUrl: "https://www.polybahn.ch/en/",
      sources: [
        {
          title: "UBS Polybahn: timetable and maintenance",
          url: "https://www.polybahn.ch/en/",
          note: "Current operating calendar and primary service information.",
        },
        {
          title: "UBS Polybahn: fares and access",
          url: "https://www.polybahn.ch/",
          note: "Zone 110 inclusion and explicit non-barrier-free warning.",
        },
        {
          title: "City of Zürich VBZ: Polybahn",
          url: "https://www.stadt-zuerich.ch/vbz/de/die-vbz/fahrzeuge/bahnen/ubs-polybahn.html",
          note: "Transport authority history and approximately 100-second ride.",
        },
      ],
    },
  },
  "let-a-tokyo-dinner-take-shape-on-the-griddle": {
    access:
      "Choose a shop in the Tsukishima Monja Association directory and ask about opening hours, ingredients and help with the griddle.",
    guideReview: {
      basis: "public_sources",
      scope: "public_hospitality",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-10",
      accessUrl: "https://monja.gr.jp/stores/",
      sources: [
        {
          title: "Tsukishima Monja Association: restaurant directory",
          url: "https://monja.gr.jp/stores/",
          note: "Primary shop directory. Confirm the chosen branch directly.",
        },
        {
          title: "GO TOKYO: Tsukishima Monja Street",
          url: "https://www.gotokyo.org/en/spot/85/index.html",
          note: "Official destination account of the district and cooking method.",
        },
      ],
    },
  },
  "taste-the-tortilla-before-the-filling-in-mexico-city": {
    access:
      "Use the Condesa address at Fernando Montes de Oca 113 and ask for the taquería. The sit-down restaurant, taquería and molino have separate service hours. Check the holiday schedule.",
    guideReview: {
      basis: "public_sources",
      scope: "public_hospitality",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-08",
      accessUrl: "https://www.maizajo.com/",
      sources: [
        {
          title: "Maizajo: molino, taquería and restaurant",
          url: "https://www.maizajo.com/",
          note: "Primary explanation of the three public services.",
        },
        {
          title: "Maizajo: frequently asked questions",
          url: "https://www.maizajo.com/pages/faq",
          note: "Current address, branch clarification, service windows and reservation distinction.",
        },
      ],
    },
  },
  "watch-medellin-give-way-to-forest-from-the-cable": {
    access:
      "Check both directions on Medellín Metro’s Line L from Santo Domingo and the separate park hours. The park and cable do not run the same hours as the city Metro.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-03",
      accessUrl: "https://www.metrodemedellin.gov.co/usuarios",
      sources: [
        {
          title: "Metro de Medellín: user information and Line L hours",
          url: "https://www.metrodemedellin.gov.co/usuarios",
          note: "Current Tuesday closure, station planning and separate Arví fares.",
        },
        {
          title: "Parque Arví: frequently asked questions",
          url: "https://parquearvi.org/publicaciones/248/preguntas-frecuentes-parque-arvi/",
          note: "Park activities, protected resources and separation from cable operation.",
        },
      ],
    },
  },
  "step-under-vancouvers-planted-dome": {
    access:
      "Use the city’s Bloedel page for tickets. The conservatory lists 10:00 to 16:00 in winter, last entry 15 minutes before closing, and a Christmas Day closure. Check the path notice if arriving from the lower car park.",
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-06",
      accessUrl:
        "https://vancouver.ca/parks-recreation-culture/bloedel-conservatory.aspx",
      sources: [
        {
          title: "City of Vancouver: Bloedel Conservatory",
          url: "https://vancouver.ca/parks-recreation-culture/bloedel-conservatory.aspx",
          note: "Official admission, plants and captive birds, seasonal hours, access and sensory provisions.",
        },
        {
          title: "City of Vancouver: Queen Elizabeth Park",
          url: "https://vancouver.ca/parks-recreation-culture/queen-elizabeth-park.aspx",
          note: "Public park context and location. Does not establish that all park paths match conservatory access.",
        },
      ],
    },
  },
  "give-kyoto-one-unhurried-pond-loop": {
    access:
      "Use the current Shōsei-en visitor page. In December and January the garden lists 09:00 to 16:00, with last entry 30 minutes before closing. Pay the garden contribution on arrival.",
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-15",
      accessUrl:
        "https://www.higashihonganji.or.jp/about/guide/shoseien/guide/",
      sources: [
        {
          title: "Higashi Honganji: Shōsei-en admission",
          url: "https://www.higashihonganji.or.jp/about/guide/shoseien/guide/",
          note: "Official Japanese hours, ordinary garden scope and visitor restrictions.",
        },
        {
          title: "Japan Tourism Agency: Shōsei-en interpretation",
          url: "https://www.mlit.go.jp/tagengo-db/en/R3-00090.html",
          note: "Historical garden context, separate from today's operational information.",
        },
      ],
    },
  },
  "make-the-cover-before-filling-the-pages": {
    access:
      "Request the three-hour workshop through Scuola del Cuoio. Confirm the workshop entrance at Via San Giuseppe 5R and what you will make. General shop hours are separate from class times.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-14",
      accessUrl: "https://scuoladelcuoio.it/en/content/8-workshops",
      sources: [
        {
          title: "Scuola del Cuoio: workshops",
          url: "https://scuoladelcuoio.it/en/content/8-workshops",
          note: "Exact three-hour format, finished object, minimum age and direct reservations.",
        },
        {
          title: "Scuola del Cuoio: history",
          url: "https://scuoladelcuoio.it/en/content/4-our-history",
          note: "School and Santa Croce context, not independent assessment of the visitor class.",
        },
      ],
    },
  },
  "paint-a-talavera-piece-in-puebla": {
    access:
      "Book the Puebla factory and painting workshop at least two days ahead. Confirm language and mobility needs. The studio lists five working days before a painted piece is ready.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-05",
      accessUrl:
        "https://www.uriarte-online.com.mx/tour/producto/taller-de-pintura/",
      sources: [
        {
          title: "Uriarte: painting workshop booking",
          url: "https://www.uriarte-online.com.mx/tour/producto/taller-de-pintura/",
          note: "Direct public workshop product, language selection and booking.",
        },
        {
          title: "Uriarte: visit information",
          url: "https://uriarte-talavera.squarespace.com/visita-uriarte",
          note: "Duration, advance notice, piece availability, five-working-day completion and physical access limitations.",
        },
        {
          title: "UNESCO: Talavera making process",
          url: "https://ich.unesco.org/en/video/48024",
          note: "Official 2019 inscription context linking to the full element record. Not an endorsement of this class.",
        },
      ],
    },
  },
  "walk-the-edinburgh-street-below-the-street": {
    access:
      "Book the Signature Guided Tour on the Royal Mile and arrive at least ten minutes early. The operator sets a minimum age of five and publishes route and access limits.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-10",
      accessUrl:
        "https://www.realmarykingsclose.com/whats-on/signature-guided-tour/",
      sources: [
        {
          title: "The Real Mary King's Close: Signature Guided Tour",
          url: "https://www.realmarykingsclose.com/whats-on/signature-guided-tour/",
          note: "2026 historical programme, one-hour format and public reservation.",
        },
        {
          title: "The Real Mary King's Close: accessibility",
          url: "https://www.realmarykingsclose.com/plan-your-visit/accessibility/",
          note: "Steps, enclosed spaces, mobility, age and sensory limitations.",
        },
        {
          title: "The Real Mary King's Close: plan your visit",
          url: "https://www.realmarykingsclose.com/plan-your-visit/",
          note: "Check-in and language preparation. Translations are not a promise of a live guide in each language.",
        },
      ],
    },
  },
  "float-above-zurichs-former-brewery": {
    access:
      "Use Hürlimannbad’s thermal bathing ticket and check rooftop and holiday hours. Children under sixteen are admitted only during specified daytime hours with an adult.",
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-03",
      accessUrl:
        "https://www.aquaspa.ch/en/huerlimannbad-zuerich/offer/thermal-bath/",
      sources: [
        {
          title: "Hürlimannbad Zürich: thermal bath",
          url: "https://www.aquaspa.ch/en/huerlimannbad-zuerich/offer/thermal-bath/",
          note: "Standard thermal-bath offer and rooftop setting, separate from treatment packages.",
        },
        {
          title: "Hürlimannbad Zürich: good to know",
          url: "https://www.aquaspa.ch/en/huerlimannbad-zuerich/plan-your-visit/good-to-know/",
          note: "Swimwear, behaviour, child-access window and practical restrictions.",
        },
      ],
    },
  },
  "sit-with-tea-and-a-question-at-shunkoin": {
    access:
      "Select a dated Kissako session on Shunkoin’s December to February calendar. Check the announced language, venue and available tickets. No drop-in access is offered.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-07",
      accessUrl: "https://shunkoin.com/archives/868",
      sources: [
        {
          title: "Shunkoin: December to February public programme",
          url: "https://shunkoin.com/archives/868",
          note: "Official next dated Kissako sessions and direct reservations.",
        },
        {
          title: "Shunkoin: October to December 2026 programme",
          url: "https://shunkoin.com/archives/842",
          note: "Primary current Kissako schedule, booking links, content, language and winter restrictions.",
        },
        {
          title: "Shunkoin: official temple information",
          url: "https://shunkoin.com/en",
          note: "Confirms the temple and distinguishes its different public programmes.",
        },
      ],
    },
  },
  "give-dublin-a-glasshouse-paced-morning": {
    access:
      "Use Heritage Ireland’s visitor page for Glasnevin. It lists winter grounds closing at 16:30 and Christmas Day closure. Confirm individual glasshouse access before your visit.",
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-12",
      accessUrl:
        "https://heritageireland.ie/visit/places-to-visit/national-botanic-garden/",
      sources: [
        {
          title: "Heritage Ireland: National Botanic Gardens",
          url: "https://heritageireland.ie/visit/places-to-visit/national-botanic-garden/",
          note: "Heritage Ireland confirms free admission and winter hours from November through February.",
        },
        {
          title: "Heritage Ireland: conservation and research",
          url: "https://heritageireland.ie/learn/conservation-research/what-we-do/",
          note: "The OPW explains conservation and scientific work that gives context to the collection.",
        },
      ],
    },
  },
  "hear-the-arena-answer-back": {
    access:
      "Use CMLL’s current listings and choose Arena México. Confirm the venue, date and start time for your ticket, as the promotion also runs shows at other arenas.",
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-01-14",
      accessUrl: "https://cmll.com/cartelera/",
      sources: [
        {
          title: "CMLL: current event programme",
          url: "https://cmll.com/cartelera/",
          note: "The CMLL calendar identifies the venue, date and time for each performance and links to ticket sales.",
        },
        {
          title: "CMLL: Arena México",
          url: "https://cmll.com/arenas/arena-mexico/",
          note: "First-party venue identity, address, historical context and photographs. This is not an independent review of a show or seat.",
        },
      ],
    },
  },
  "follow-books-and-sunlight-up-pragues-klementinum": {
    access:
      "Follow the National Library’s link to the current tour operator and select a language and slot. The tower has 172 stairs. The tour views the Baroque Library from the doorway.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-09",
      accessUrl:
        "https://www.nkp.cz/en/events/astronomical-tower-and-baroque-library",
      sources: [
        {
          title: "National Library: Astronomical Tower and Baroque Library",
          url: "https://www.nkp.cz/en/events/astronomical-tower-and-baroque-library",
          note: "Official public-tour route and operator link.",
        },
        {
          title: "National Library: Czech visitor details",
          url: "https://www.nkp.cz/program-akci/astronomicka-vez-a-barokni-knihovna",
          note: "Primary detail on the 172 stairs, lack of lift and library access boundary.",
        },
        {
          title: "Prague City Tourism: Klementinum",
          url: "https://praguecitytourism.com/care-for-cultural-heritage-and-operation-of-important-monuments/clementinum-astronomical-tower-and-baroque-library/",
          note: "Operator description of the library viewpoint, Meridian Hall and tower.",
        },
      ],
    },
  },
  "the-fish-behind-the-islands": {
    access:
      "Plan for the Otolith in December and January. Museum Nord lists the Lofoten Museum, aquarium and Espolin Gallery as closed in both months. Check its holiday notices for the Otolith.",
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-01-30",
      accessUrl: "https://www.museumnord.no/en/our-venues/skrei/",
      sources: [
        {
          title: "Museum Nord: SKREI museum, aquarium and gallery",
          url: "https://www.museumnord.no/en/our-venues/skrei/",
          note: "Current public visitor page for The Otolith, the other SKREI arenas, opening hours, address, ticket route and transport information.",
        },
        {
          title: "Visit Lofoten: Fishing in Lofoten",
          url: "https://visitlofoten.com/en/topic/fishing-in-lofoten/",
          note: "Destination context for the winter skrei fishery and for museums as a land-based way to understand its role. It does not review the SKREI exhibition.",
        },
      ],
    },
  },
  "step-into-the-dance": {
    access:
      "Choose a táncház from Fonó’s dated listings and confirm entry terms. Each programme has its own role for listening, observing or taking part.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-01-23",
      accessUrl: "https://www.fono.hu/hu/programok/",
      sources: [
        {
          title: "Fonó Budai Zeneház: current programme",
          url: "https://www.fono.hu/hu/programok/",
          note: "Current venue calendar with listed táncház events, event times and ticket or free-programme markers. Dates, entry and format can change.",
        },
        {
          title: "UNESCO: Táncház method",
          url: "https://ich.unesco.org/en/BSP/tnchz-method-a-hungarian-model-for-the-transmission-of-intangible-cultural-heritage-00515",
          note: "Practice-level context for learning folk dance and music through live accompaniment, observation and participation. It does not review Fonó or a named event.",
        },
      ],
    },
  },
  "shape-a-kyoto-season-in-sweet-paste": {
    access:
      "Request the Higashiyama class at Kanshundo. A solo visitor can join only if other participants book the same slot. Check holiday hours and arrive ten minutes early.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-10",
      accessUrl: "https://www.kanshundo.co.jp/class/",
      sources: [
        {
          title: "Kanshundo: Kyoto wagashi experience",
          url: "https://www.kanshundo.co.jp/class/",
          note: "Current Japanese general course, seventy-five-minute estimate, age, language-material and stair limitations.",
        },
        {
          title: "Kanshundo: official class request form",
          url: "https://www.kanshundo.co.jp/wagashiform/",
          note: "Venue selection and requested dates. Not submitted and no booking made.",
        },
      ],
    },
  },
  "follow-the-hands-conducting-buenos-aires": {
    access:
      "Choose a dated Lunes Bomba at Ciudad Cultural Konex on the ensemble’s calendar. Check the ticket page for the Sarmiento 3131 venue and door time.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-01-27",
      accessUrl: "https://www.labombadetiempo.com/",
      sources: [
        {
          title: "La Bomba de Tiempo: current dates",
          url: "https://www.labombadetiempo.com/",
          note: "The ensemble lists the Buenos Aires Monday performances alongside other tour dates. Look for Ciudad Cultural Konex.",
        },
        {
          title: "La Bomba de Tiempo: Lunes Bomba",
          url: "https://www.labombadetiempo.com/lunes-bomba/",
          note: "Authorised ticket route for the selected performance. Check the date, admission terms and door time.",
        },
        {
          title: "Tickets Konex: La Bomba de Tiempo",
          url: "https://entradas.cckonex.org/event/la-bomba-de-tiempo-2026",
          note: "Authorised ticket source for the 2026 Konex performances.",
        },
      ],
    },
  },
  "let-brooklyn-slow-around-a-garden-pond": {
    access:
      "The garden lists winter entry Tuesday to Sunday from 10:00 to 15:30 through 15 January, last admission 15:00. Daytime admission is pay-what-you-wish in that window. Christmas and New Year’s Day are closed. Evening events use separate tickets. No EA booking is provided.",
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-01-15",
      accessUrl: "https://www.bbg.org/collections/gardens/japanese_garden",
      sources: [
        {
          title: "BBG: Japanese Hill-and-Pond Garden",
          url: "https://www.bbg.org/collections/gardens/japanese_garden",
          note: "Institutional description of the actual landscape and its design.",
        },
        {
          title: "BBG: current hours and admission",
          url: "https://www.bbg.org/visit/hours",
          note: "Daytime admission, last entry, winter hours, holiday closures and separate evening ticket information.",
        },
        {
          title: "BBG: visitor FAQ",
          url: "https://www.bbg.org/visit/faq",
          note: "Entrance closure, supervision, garden conduct and photography restrictions.",
        },
      ],
    },
  },
  "meet-tokyo-in-a-cup-of-dashi": {
    access:
      "Find Ninben on the first floor of COREDO Muromachi 1. Its December hours are 11:00 to 18:00 with lunch until 14:00. Check the current menu and January hours before visiting.",
    guideReview: {
      basis: "public_sources",
      scope: "public_hospitality",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-01-12",
      accessUrl: "https://www.ninben.co.jp/store/dashiba/",
      sources: [
        {
          title: "Ninben: Nihonbashi Dashi Bar",
          url: "https://www.ninben.co.jp/store/dashiba/",
          note: "Japanese direct source for the counter, current menu approach, location and hours.",
        },
        {
          title: "Ninben: stores",
          url: "https://www.ninben.jp/store/",
          note: "English explanation of the broth, katsuobushi counter and exact serving photograph.",
        },
      ],
    },
  },
  "follow-hong-kongs-coast-from-dragons-back": {
    access:
      "Start the official route at To Tei Wan on Shek O Road and finish at Tai Long Wan. Allow around four hours on the trail. Check the trail, weather and bus 9 in both directions.",
    guideReview: {
      basis: "public_sources",
      scope: "public_observation",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-04",
      accessUrl:
        "https://www.roundislandtrail.gov.hk/en/exploring-the-trail/route-suggestions/hong-kong-trail-section-8-to-tei-wan-to-tai-long-wan",
      sources: [
        {
          title: "Hong Kong Round Island Trail: Section 8",
          url: "https://www.roundislandtrail.gov.hk/en/exploring-the-trail/route-suggestions/hong-kong-trail-section-8-to-tei-wan-to-tai-long-wan",
          note: "Government route description and endpoints. Conditions remain weather-dependent.",
        },
        {
          title: "Hong Kong Tourism Board: Dragon's Back",
          url: "https://www.discoverhongkong.com/eng/place-to-go/travel.guide-dragon-s-back.html",
          note: "Official indexed route, moderate grade and access. Direct automated access was restricted.",
        },
      ],
    },
  },
  "give-a-glass-bauble-its-first-breath-in-woolwich": {
    access:
      "Choose a dated one-hour bauble class in Woolwich. Gather lists January and February dates. Check the live ticket and collection instructions before making the trip. No EA booking is provided.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-17",
      reviewBy: "2027-02-15",
      accessUrl: "https://gather.glass/pages/class-dates",
      sources: [
        {
          title: "Gather: 2027 class dates",
          url: "https://gather.glass/pages/class-dates",
          note: "Current studio dates and advertised one-hour bauble slots. Use the linked class for ticket and collection details.",
        },
        {
          title: "Gather: blow your own bauble",
          url: "https://gather.glass/products/blow-your-own-bauble-class",
          note: "Specific public product and detailed studio FAQ. Date availability remains subject to booking.",
        },
        {
          title: "Gather: studio and current workshops",
          url: "https://gather.glass/",
          note: "Primary business identity and current workshop navigation, not independent quality evidence.",
        },
      ],
    },
  },
};
