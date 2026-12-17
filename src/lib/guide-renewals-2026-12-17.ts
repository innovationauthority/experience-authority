import type { PublicExperience } from "./catalog";

export const decemberGuideRenewals: Readonly<
  Record<
    string,
    Partial<Pick<PublicExperience, "access" | "duration" | "evidence" | "guideReview" | "kernel" | "participation" | "responsibility" | "rootedness" | "summary" | "title">>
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
  "hear-a-colombian-ensemble-in-a-concert-hall-on-bogotas-northern-edge": {
    "access": "At Teatro Mayor the start time changes each day. Tuboleta lists 18 December at 20:00, 19 December at 17:00 and 20 December at 11:00. Choose the performance and check the seat view before paying.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2026-12-20",
      "accessUrl": "https://www.tuboleta.com/es/eventos/navidad-filarmonica",
      "sources": [
        {
          "title": "Tuboleta public ticket dates at Teatro Mayor",
          "url": "https://www.tuboleta.com/es/eventos/navidad-filarmonica",
          "note": "Three public performances from 18 to 20 December 2026, with a different start time each day. Some seats have restricted views."
        },
        {
          "title": "Teatro Mayor: Navidad Filarmónica",
          "url": "https://cms.teatropedia.teatromayor.org/es/evento/musica/navidad-filarmonica-orquesta-filarmonica-de-bogota-15115?function=3640",
          "note": "Teatro Mayor names the orchestra and Fusión de Coros Filarmónicos. The benefit concert has separate terms."
        },
        {
          "title": "Bogotá tourism introduction to Teatro Mayor",
          "url": "https://visitbogota.co/es/que-hacer-en-bogota/cultura/teatro-mayor-julio-mario-santo-domingo",
          "note": "Location and cultural setting of the theatre in northern Bogotá."
        }
      ]
    },
    "title": "Hear Bogotá’s philharmonic and choirs at Teatro Mayor",
    "summary": "At Bogotá’s last philharmonic concerts of the year, listen for a Christmas tune passing from the orchestra to a mass of voices.",
    "duration": "Check the running time for your performance before arranging the trip back."
  },
  "hear-a-pipe-organ-inside-a-tokyo-buddhist-temple": {
    "access": "The temple calendar lists Friday 25 December 2026 at 12:10 in Tsukiji. The December dates are in the lower panel. Arrive early and check for changes at the temple before making a special trip.",
    "guideReview": {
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
    "responsibility": "Leave time for the opening talk and take your cue from the temple on seating, silence, photography and recording. Confirm entry arrangements and any assistance you need. The concert is part of the life of a working temple.",
    "evidence": "The temple calendar and a Japanese account of the December programme agree on the date and start. EA has not attended. Check a fresh calendar for later concerts.",
    "rootedness": "Tsukiji Hongwanji is a Jōdo Shinshū Buddhist temple. An organ in the main hall accompanies temple life and also brings a lunchtime audience together. The concert opens with a Buddhist talk.",
    "duration": "The programme begins at 12:10. Check the finish time before arranging lunch."
  },
  "see-singapore-at-the-scale-of-a-model": {
    "access": "Visit the two models at 45 Maxwell Road during the partial closure through 30 April 2027. Entry is free Monday to Saturday, 09:00 to 17:00, except public holidays. The whole gallery closes from 1 May. Check the URA notice before travelling. No EA reservation or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-08",
      "accessUrl": "https://www.ura.gov.sg/get-involved/singapore-city-gallery/visit/",
      "sources": [
        {
          "title": "URA: Singapore City Gallery visit",
          "url": "https://www.ura.gov.sg/get-involved/singapore-city-gallery/visit/",
          "note": "Renovation phases, public opening hours, group bookings and lift access."
        },
        {
          "title": "URA: Singapore City Gallery",
          "url": "https://www.ura.gov.sg/get-involved/singapore-city-gallery/",
          "note": "Exhibition context and city-model photograph. Projection times are not treated as opening hours."
        },
        {
          "title": "BUTLER: the two models during renovation",
          "url": "https://butlermag.com/singapore-city-gallery-partial-closure-maxwell-visit/",
          "note": "Identifies the Islandwide Model on level one and the Central Area Model on level two during the partial closure."
        }
      ]
    },
    "kernel": "Find the patch of Singapore you walked through this morning on the island model downstairs. Upstairs, look for a familiar roof on the Central Area Model. Walk around it until a building that seemed to stand alone on the street disappears behind another. Try that same change of angle outside.",
    "evidence": "URA publishes the closure schedule and describes the models. A December visitor guide identifies the two exhibits available during the works. EA has not visited or confirmed whether projections are running.",
    "participation": "Self-guided viewing of the two models during renovation.",
    "duration": "Allow 30 to 45 minutes for the models."
  },
  "meet-the-bay-on-its-working-hours": {
    "access": "Ask the regional shellfish committee for a marée ostréicole. At weekends the tourism office directs enquiries to the Maison de l’Huître. Confirm the port and sailing time for your tide before booking transport. Work, weather or a problem with the boat can cancel the outing. No EA booking or commission.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-21",
      "accessUrl": "https://www.arcachon.com/tourisme/je-decouvre/les-incontournables-du-bassin/le-pescatourisme/",
      "sources": [
        {
          "title": "Arcachon Destination: oyster-farming outings and reservations",
          "url": "https://www.arcachon.com/tourisme/je-decouvre/les-incontournables-du-bassin/le-pescatourisme/",
          "note": "The visitor office distinguishes oyster trips from fishing trips, lists both booking contacts and describes the tasting."
        },
        {
          "title": "Arcachon Bay: June 2026 professional outing brochure (PDF)",
          "url": "https://www.arcachon.com/app/uploads/arcachon/2026/05/Plaquette_4volets_pescatourisme_2026-DG-OK-1.pdf",
          "note": "The 2026 brochure gives indicative duration, tasting and cancellation terms. Ask for current arrangements directly."
        },
        {
          "title": "Regional shellfish committee: get on board",
          "url": "https://huitres-arcachon-capferret.fr/get-on-board/",
          "note": "First-party explanation of accompanying a professional to the oyster beds and the relationship between ports, channels and the tide. Not an EA assessment of sustainability or product quality."
        }
      ]
    },
    "evidence": "Arcachon’s tourism office and the regional committee describe the outing. The 2026 brochure explains how it works. It cannot confirm next season’s operators or a particular departure. EA has not joined a trip or inspected a vessel.",
    "duration": "The 2026 guide estimates three to six hours. Ask for the return window for your tide."
  },
  "follow-a-cartoon-into-an-aubusson-tapestry": {
    "access": "The Cité lists the Miyazaki exhibition through 31 December 2026. Ask which tapestries are in Aubusson before travelling, as individual works go on loan. Avoid Tuesdays and 25 December. The museum closes for January.",
    "guideReview": {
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
    "participation": "View the tapestries on display in the museum.",
    "evidence": "The Cité’s calendar gives an end date. Its project pages describe individual works and loans. EA has not confirmed the hang in the gallery.",
    "duration": "Choose a morning or afternoon visit. The museum closes from noon to 14:00 in December."
  },
  "let-the-caller-start-the-dance": {
    "access": "Check the hall before buying. The band lists Assembly Roxy in Edinburgh for 31 December and a Burns Night dance at Ratho Church Hall on 23 January. Allow for the journey back from Ratho. Check ticket availability and age limits for the date you choose. EA does not sell tickets or receive commission.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-22",
      "accessUrl": "https://www.myceilidh.co.uk/hotscotchceilidhtickets",
      "sources": [
        {
          "title": "HotScotch Ceilidh Band: tickets for public ceilidhs",
          "url": "https://www.myceilidh.co.uk/hotscotchceilidhtickets",
          "note": "Ticket links and venues for the public dances. The band explains how its caller teaches each set."
        },
        {
          "title": "Ghillie Dhu: what's on",
          "url": "https://ghillie-dhu.co.uk/whats-on/",
          "note": "Current venue calendar with a separate Burly Ceilidh Club listing and public event details."
        }
      ]
    }
  },
  "follow-cardboard-toward-bay-street": {
    "access": "Arrange a museum tour with Educulture at 31 West Street. The Bahamas visitor office lists weekdays from 09:00 to 17:00. Weekends and holidays require an appointment. Ask which demonstrations are running, especially around the Junkanoo parades. No EA booking or commission.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-03",
      "accessUrl": "https://www.bahamas.com/plan-your-trip/things-to-do/educulture-bahamas-ltd",
      "sources": [
        {
          "title": "The Bahamas: Educulture Bahamas",
          "url": "https://www.bahamas.com/plan-your-trip/things-to-do/educulture-bahamas-ltd",
          "note": "Street address, weekday hours, holiday and weekend appointments, costume displays and instruments."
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
    }
  },
  "meet-berlin-in-a-cabinet-of-ordinary-things": {
    "access": "Visit the Museum der Dinge at Leipziger Straße 54 from Thursday to Monday, noon to 19:00. It closes on 24, 25 and 31 December and 1 January. The museum lists 26 to 28 December as open.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-23",
      "accessUrl": "https://museumderdinge.org/visit/opening-hours-tickets/",
      "sources": [
        {
          "title": "Museum der Dinge: opening hours and tickets",
          "url": "https://museumderdinge.org/visit/opening-hours-tickets/",
          "note": "Berlin address, weekly hours, fees and a day-by-day calendar from 24 December 2026 through 1 January 2027."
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
    }
  },
  "give-copenhagen-an-hour-beneath-the-winter-garden-dome": {
    "access": "The Glyptotek closes from 23 to 26 December and on 1 January. On 31 December it closes at 15:00. For a quieter visit under the dome, avoid the last Wednesday of the month when admission is free.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-04",
      "accessUrl": "https://glyptoteket.com/visit/opening-hours",
      "sources": [
        {
          "title": "Glyptotek: opening hours",
          "url": "https://glyptoteket.com/visit/opening-hours",
          "note": "Special opening hours through 2 January, free Wednesdays and the museum’s warning about crowds on those days."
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
    }
  },
  "rise-above-wellington-in-a-working-cable-car": {
    "access": "Board at Lambton Quay using a ticket from the office or an online QR code. Cars usually run every ten minutes. Check the holiday timetable from 24 December to 4 January. There is no service on Christmas Day.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-12",
      "accessUrl": "https://www.wellingtoncablecar.co.nz/timetable-fares",
      "sources": [
        {
          "title": "Wellington Cable Car: timetable and fares",
          "url": "https://www.wellingtoncablecar.co.nz/timetable-fares",
          "note": "Departure frequency, fare types and holiday timetable. The service stops on Christmas Day."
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
    }
  },
  "turn-loose-glass-beads-into-a-ponikla-ornament": {
    "access": "Reserve a tour at Rautis in Poniklá. The tour is in Czech with notes in English, German and Polish. Ask to stay for the creative workshop and pay separately for the beads you use. Closed on 24 and 25 December and 1 January.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-10",
      "accessUrl": "https://www.rautis.cz/tours/?lang=en",
      "sources": [
        {
          "title": "Rautis: production tours and creative workshop",
          "url": "https://www.rautis.cz/tours/?lang=en",
          "note": "Tour languages, duration, booking calendar, workshop materials and winter holiday closures."
        },
        {
          "title": "Crystal Valley: Rautis in Poniklá",
          "url": "https://crystalvalley.cz/en/videt/rautis",
          "note": "Regional corroboration of the bead-making context and public creative workshop."
        }
      ]
    }
  },
  "turn-the-world-around-in-vienna": {
    "access": "Choose the Globe Museum inside Palais Mollard. It closes on Mondays. On 24 December the doors close at 15:00 and on 31 December at 18:00. From 7 January 2027 Thursday visits finish at 18:00, so plan for daylight hours. No State Hall admission or EA booking is implied.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-16",
      "accessUrl": "https://www.onb.ac.at/en/opening-hours/globe-museum",
      "sources": [
        {
          "title": "Austrian National Library: Globe Museum opening hours",
          "url": "https://www.onb.ac.at/en/opening-hours/globe-museum",
          "note": "Globe Museum hours, step-free access and the end of late Thursday openings from 7 January 2027."
        },
        {
          "title": "Austrian National Library: Globe Museum",
          "url": "https://www.onb.ac.at/en/museums/globe-museum",
          "note": "Collection and historical-instrument context. Not an independent review of today's display."
        }
      ]
    }
  },
  "swim-in-heated-salt-water-above-dunedins-st-clair-beach": {
    "access": "Use the stairs to reach the pool. Check the holiday timetable from 24 December to 4 January. The pool closes at noon on 24 December and stays closed on 25 December and 1 January. The council lists the end of the season as 31 March 2027.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-19",
      "accessUrl": "https://www.dunedin.govt.nz/community-facilities/swimming-pools/st-clair-pool",
      "sources": [
        {
          "title": "Dunedin City Council pool season, hours and access",
          "url": "https://www.dunedin.govt.nz/community-facilities/swimming-pools/st-clair-pool",
          "note": "The pool notice gives holiday hours, stairs, the season and the separate café schedule."
        },
        {
          "title": "Dunedin City Council: pool seasons",
          "url": "https://www.dunedin.govt.nz/community-facilities/swimming-pools/pool-open-and-close-dates",
          "note": "The council’s seasonal calendar confirms the October 2026 to March 2027 dates for St Clair."
        }
      ]
    },
    "participation": "Swim in the heated outdoor saltwater pool above the beach.",
    "duration": "Allow 45 to 60 minutes to change and swim."
  },
  "trace-the-glass-wall-around-brnos-onyx-living-room": {
    "access": "Book an interior tour early. Both the Basic and Extended routes enter the living room. Choose Extended for the technical rooms. Confirm the language and any step-free access needs before paying. Garden access depends on weather.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-05",
      "accessUrl": "https://www.vilatugendhat.cz/en/tour-and-tickets/",
      "sources": [
        {
          "title": "Tours and tickets - Vila Tugendhat",
          "url": "https://www.vilatugendhat.cz/en/tour-and-tickets/",
          "note": "Rooms on both tours, languages, capacity, advance tickets and the January tariff change."
        },
        {
          "title": "Villa Tugendhat | VisitCzechia",
          "url": "https://www.visitczechia.com/en-us/things-to-do/places/landmarks/unesco/c-brno-unesco-tugendhat-villa",
          "note": "The story of the Tugendhat family and the house in Brno."
        }
      ]
    },
    "participation": "Join a timed interior tour of Villa Tugendhat.",
    "duration": "Basic takes 60 minutes and Extended takes 90 minutes."
  },
  "paint-the-inside-of-a-tokyo-wind-chime": {
    "access": "Request the painting workshop at Shinohara Maruyoshi in Taitō and wait for a reply. Check in at the shop downstairs before going up to paint. You can box the finished bell to take home. Call on a day other than Monday.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-29",
      "accessUrl": "https://www.edo-fuurin.com/en/workshopContents?name=0",
      "sources": [
        {
          "title": "Shinohara Maruyoshi: painting workshop",
          "url": "https://www.edo-fuurin.com/en/workshopContents?name=0",
          "note": "Booking confirmation, first-floor check-in, second-floor painting, duration and packing the finished chime."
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
    }
  },
  "compare-brussels-and-liege-one-waffle-at-a-time": {
    "access": "Try Maison Dandoy at 14 Rue Charles Buls or 2 Galerie du Roi. Check service hours for the branch and ask whether both waffles are available before ordering. Ask about ingredients at the counter. No EA booking or provider relationship is implied.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-02",
      "accessUrl": "https://maisondandoy.com/waffles",
      "sources": [
        {
          "title": "Maison Dandoy: Brussels and Liège waffles",
          "url": "https://maisondandoy.com/waffles",
          "note": "The waffle menu describes the two styles and names the Buls and Galeries shops."
        },
        {
          "title": "Maison Dandoy: boutiques",
          "url": "https://maisondandoy.com/boutiques",
          "note": "Current branch addresses and published hours."
        }
      ]
    }
  },
  "ride-the-avenue-when-the-cars-step-aside": {
    "access": "Check the city’s route before leaving. The 2026 calendar places the last regular Sunday ride on 20 December, from 08:00 to 14:00. The night ride is a separate event. For January, wait for the city’s new route and dates.",
    "guideReview": {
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
    }
  },
  "bangkok-jay-fai-crab-omelette-wok": {
    "access": "Michelin lists Jay Fai at 327 Maha Chai Road, open Wednesday to Saturday. The room is small and queues can be long. Confirm service and the queue arrangements with the restaurant for your date.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_hospitality",
      "reviewBy": "2027-01-26",
      "accessUrl": "https://guide.michelin.com/us/en/bangkok-region/bangkok/restaurant/jay-fai",
      "sources": [
        {
          "title": "Michelin listing and current visitor information for Jay Fai",
          "url": "https://guide.michelin.com/us/en/bangkok-region/bangkok/restaurant/jay-fai",
          "note": "Address and weekday schedule. Confirm the restaurant’s own notice before travelling."
        },
        {
          "title": "Time Out Bangkok reporting on the shophouse and visit format",
          "url": "https://www.timeout.com/bangkok/restaurants/10-dos-and-donts-when-at-jay-fai-as-recommended-by-locals",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "beppu-takegawara-hot-sand-bath": {
    "access": "Go to the sand-bath reception at 16-23 Motomachi and ask for the next available slot. The city says sand baths cannot be reserved by phone or email. Check the sand-bath calendar separately from ordinary bathing.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-27",
      "accessUrl": "https://www.city.beppu.oita.jp/seikatu/gaikokujinmuke/ei/detail7.html",
      "scope": "public_admission",
      "sources": [
        {
          "title": "City of Beppu, Takegawara Onsen",
          "url": "https://www.city.beppu.oita.jp/seikatu/gaikokujinmuke/ei/detail7.html",
          "note": "Public sand-bath access at reception, separate hours and a limited number of places."
        },
        {
          "title": "Japan National Tourism Organization, Takegawara Onsen",
          "url": "https://www.japan.travel/en/spot/389/",
          "note": "Location, bathhouse history and access."
        }
      ]
    }
  },
  "build-a-montreal-lunch-at-jean-talon-market": {
    "access": "Start at 7070 Henri-Julien Avenue. Check the market’s hours, then the schedule for the counter you want to visit. Pay each merchant separately. Stalls can set different hours.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-08",
      "accessUrl": "https://www.marchespublics-mtl.com/en/markets/jean-talon-market",
      "sources": [
        {
          "title": "Marchés publics de Montréal: Jean-Talon Market",
          "url": "https://www.marchespublics-mtl.com/en/markets/jean-talon-market",
          "note": "Market layout, location and merchant directory. A specific counter may keep its own hours."
        },
        {
          "title": "Marchés publics de Montréal: opening hours",
          "url": "https://www.marchespublics-mtl.com/en/news/montreals-public-markets-opening-hours",
          "note": "Operator-wide hours and the need to check individual merchants."
        }
      ]
    }
  },
  "compare-the-outline-of-steam-and-maglev-in-nagoya": {
    "access": "The SCMAGLEV and Railway Park lists 10:00 to 17:30, with last entry at 17:00. Check Tuesday and year-end closures before going. Check the simulator rules separately if you want to drive one.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-24",
      "accessUrl": "https://museum.jr-central.co.jp/en/",
      "sources": [
        {
          "title": "SCMAGLEV and Railway Park | Central Japan Railway Company",
          "url": "https://museum.jr-central.co.jp/en/",
          "note": "Public museum hours, vehicle displays and the separate simulator facilities."
        },
        {
          "title": "SCMAGLEV and Railway Park | Visit Nagoya-Nagoya City Guide",
          "url": "https://www.nagoya-info.jp/en/spot/detail/16/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "cut-a-simple-carved-motif-in-kamakura": {
    "access": "Reserve a one- to two-hour carving class at the Kamakura-bori craft hall. The municipal list also describes a separate two-hour class at the museum. Its walk-in registration runs from 10:00 to noon on the first and fourth Saturdays, subject to the museum calendar.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2027-02-26",
      "accessUrl": "https://www.city.kamakura.kanagawa.jp/shoukou/kamakuraboritaiken.html",
      "sources": [
        {
          "title": "鎌倉市／鎌倉彫の体験",
          "url": "https://www.city.kamakura.kanagawa.jp/shoukou/kamakuraboritaiken.html",
          "note": "Separates the booked craft hall from the museum’s walk-in course and gives the two formats and addresses."
        },
        {
          "title": "Kamakurabori-Kougeikan | Sightseeing | Kanagawa Sea Project | Feel SHONAN",
          "url": "https://www.pref.kanagawa.jp/osirase/0602/feelshonan/en/sightseeing/944/index.html",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "follow-a-memphis-soul-session-through-the-reconstruction-of-studio-a": {
    "access": "Visit at 926 East McLemore Avenue, Tuesday to Sunday from 10:00 to 17:00, last entry 16:00. Check its holiday opening notice, especially Christmas Eve, Christmas Day and New Year’s Eve.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2027-02-22",
      "accessUrl": "https://staxmuseum.org/about-stax-museum/",
      "sources": [
        {
          "title": "Stax Museum hours, location and admission",
          "url": "https://staxmuseum.org/about-stax-museum/",
          "note": "Regular hours, last entry, ticketing and exceptions. This is general museum admission."
        },
        {
          "title": "Stax Museum collection and reconstructed Studio A",
          "url": "https://staxmuseum.org/museum/collection/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "follow-jute-fibre-through-a-dundee-mill": {
    "access": "Verdant Works is closed from 20 December to 4 January inclusive. Outside those dates, use Dundee Heritage Trust’s Tuesday to Saturday schedule, 10:00 to 17:00. Ask about demonstrations before setting out.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-06",
      "accessUrl": "https://www.dundeeheritagetrust.co.uk/attraction/verdant-works/",
      "sources": [
        {
          "title": "Verdant Works | VisitDundee",
          "url": "https://visitdundee.com/things-to-do/verdant-works",
          "note": "Dundee’s local visitor overview. For current hours and the festive closure, use Dundee Heritage Trust."
        },
        {
          "title": "Dundee Heritage Trust visitor information",
          "url": "https://www.dundeeheritagetrust.co.uk/attraction/verdant-works/",
          "note": "The museum’s schedule and dated closure from 20 December 2026 to 4 January 2027."
        }
      ]
    }
  },
  "fukuoka-eat-ramen-at-an-akasaka-yatai": {
    "access": "At 1-1-29 Akasaka, Keiji lists a 19:00 start, last orders at 01:30 and closures Sunday to Tuesday. Check the stall’s notice that evening and adjust if the weather is poor. Seating and dishes vary.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://yataikeiji.com/menu.html",
      "reviewBy": "2027-01-28",
      "sources": [
        {
          "title": "Yatai Keiji | Menu, location and opening notes",
          "url": "https://yataikeiji.com/menu.html",
          "note": "The stall’s own menu, hours and weekly closures."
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
      "checkedOn": "2026-12-17"
    }
  },
  "fukuoka-follow-a-silk-thread-on-a-hakata-loom": {
    "access": "Check the museum’s Japanese timetable. It lists Hakata weaving from 11:00 to 12:30 and 13:30 to 15:00, with no weaving on Wednesdays or in July through September. Holiday closures also apply. The afternoon window differs from the older tourism listing.",
    "guideReview": {
      "scope": "public_observation",
      "accessUrl": "https://hakatamachiya.com/news/opening-hours/",
      "reviewBy": "2027-01-25",
      "sources": [
        {
          "title": "Hakata Machiya Folk Museum | Demonstration schedule",
          "url": "https://hakatamachiya.com/news/opening-hours/",
          "note": "The museum schedule gives both weaving windows, the Wednesday and summer break and the exceptions in its calendar."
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
      "checkedOn": "2026-12-17"
    }
  },
  "hear-one-instrument-at-a-time-at-leipzigs-bach-museum": {
    "access": "Visit at Thomaskirchhof 15/16, Tuesday to Sunday from 10:00 to 18:00. Check 24, 25 and 31 December closures. Leave room to use the permanent exhibition’s listening material.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2027-02-15",
      "accessUrl": "https://www.bachinleipzig.de/en/bach-museum/",
      "sources": [
        {
          "title": "Bach Museum - Bach in Leipzig",
          "url": "https://www.bachinleipzig.de/en/bach-museum/",
          "note": "Museum location, opening hours, permanent exhibition and the optional virtual visit."
        },
        {
          "title": "Leipzig visitor authority Bach Museum listing",
          "url": "https://www.leipzig.travel/en/poi/bach-museum",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "read-the-change-from-coastal-fynbos-to-mountain-shade-above-bettys-bay": {
    "access": "Use the SANBI entrance on the corner of Clarence Drive and Broadwith Road in Betty’s Bay. The garden opens daily. Ask about the condition of a trail before heading up the slope.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_observation",
      "reviewBy": "2027-02-11",
      "accessUrl": "https://www.sanbi.org/gardens/harold-porter/visitor-information/information/",
      "sources": [
        {
          "title": "Information - SANBI",
          "url": "https://www.sanbi.org/gardens/harold-porter/visitor-information/information/",
          "note": "Garden address, daily access and the distinction between the cultivated garden and the estate’s nature trails."
        },
        {
          "title": "Harold Porter - SANBI",
          "url": "https://www.sanbi.org/gardens/harold-porter/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "swim-beside-the-atlantic-at-sea-point-pavilion": {
    "access": "The city lists public opening at the Sea Point pool from 07:00 to 19:00 and asks swimmers to leave 15 minutes before closing. Confirm which basin is operating before travelling. Pay pool admission at the facility.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-07",
      "accessUrl": "https://www.capetown.gov.za/explore-and-enjoy/see-all-city-facilities/our-recreational-facilities/swimming-pools/sea-point-swimming-pool/",
      "sources": [
        {
          "title": "Sea Point Swimming Pool | City of Cape Town",
          "url": "https://www.capetown.gov.za/explore-and-enjoy/see-all-city-facilities/our-recreational-facilities/swimming-pools/sea-point-swimming-pool/",
          "note": "The City of Cape Town lists the hours, exit time, admission and contact for current basin access."
        },
        {
          "title": "Cape Town municipal pool directory",
          "url": "https://www.capetown.gov.za/explore-and-enjoy/see-all-city-facilities/our-recreational-facilities/swimming-pools/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "take-time-between-aachens-warm-mineral-pools": {
    "access": "Entry is from age six. Bring an adult for anyone aged six to fifteen. On 24 and 31 December entry ends 90 minutes before the 14:00 closing. The baths open at 15:00 on 25 December and 1 January. Check which ticket includes the sauna.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-21",
      "accessUrl": "https://carolus-thermen.de/en/opening-hours/",
      "sources": [
        {
          "title": "Opening hours",
          "url": "https://carolus-thermen.de/en/opening-hours/",
          "note": "Operator’s admission age, holiday opening and difference between last entry and closing."
        },
        {
          "title": "Aachen tourism Carolus Thermen listing",
          "url": "https://www.aachen-tourismus.de/en/aachen-entdecken/details/poi/carolus-thermen/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "walk-between-monumental-sculptures-in-the-middle-of-des-moines": {
    "access": "Enter Pappajohn Sculpture Park during city park hours, from sunrise to midnight. Use the Art Center’s map for the works and choose a route at your own pace. Check ahead for any organised tour.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-03-05",
      "accessUrl": "https://desmoinesartcenter.org/visit/pappajohn-sculpture-park/",
      "sources": [
        {
          "title": "Pappajohn Sculpture Park | Des Moines Art Center",
          "url": "https://desmoinesartcenter.org/visit/pappajohn-sculpture-park/",
          "note": "Public park access, city park hours, maps and a virtual way to inspect the collection."
        },
        {
          "title": "Des Moines Art Center sculpture park visitor guide",
          "url": "https://desmoinesartcenter.org/wp-content/uploads/2025/04/Pappajohn-Sculpture-Park-Visitor-Guide.pdf",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "auckland-sail-ted-ashby": {
    "access": "Reserve a Ted Ashby sailing at the New Zealand Maritime Museum and check in 30 minutes early at Hobson Wharf. The sailing ticket includes museum admission. The crew may change or cancel for weather or safety. Closed on Christmas Day.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-09",
      "accessUrl": "https://www.maritimemuseum.co.nz/sailings/ted-ashby",
      "scope": "public_programme",
      "sources": [
        {
          "title": "New Zealand Maritime Museum, Ted Ashby",
          "url": "https://www.maritimemuseum.co.nz/sailings/ted-ashby",
          "note": "The museum publishes the public sailing calendar, ticket inclusions, check-in time and cancellation conditions."
        },
        {
          "title": "Auckland Tourism, Ted Ashby Sailings",
          "url": "https://www.aucklandnz.com/events/all-events/ted-ashby-sailings",
          "note": "The sailing scow and the visitor experience."
        }
      ]
    }
  },
  "brussels-mim-listen-to-instruments": {
    "access": "At Rue Montagne de la Cour 2, use the museum admission ticket for the multimedia guide. Bring wired 3.5 mm headphones or use the museum’s. Check current hours and ticket terms before visiting.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-20",
      "accessUrl": "https://www.mim.be/en/visit-multimediaguide",
      "scope": "public_admission",
      "sources": [
        {
          "title": "Musical Instruments Museum, multimedia guide",
          "url": "https://www.mim.be/en/visit-multimediaguide",
          "note": "The MIM confirms that the ticket includes the audio clips and explains the headphone options."
        },
        {
          "title": "Musical Instruments Museum, practical information",
          "url": "https://www.mim.be/index.php/en/practical-information-0",
          "note": "Admission, opening and access."
        }
      ]
    },
    "duration": "Allow about two hours for the museum."
  },
  "change-light-and-sound-in-medellins-sala-abierta": {
    "access": "At Parque Explora, use the holiday schedule from 14 December to 11 January. Doors close at 18:30 and the ticket desk at 17:00. The museum lists 12 January as a maintenance closure. Check which Sala Abierta stations are running.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2027-01-23",
      "accessUrl": "https://www.parqueexplora.org/visitanos",
      "sources": [
        {
          "title": "Planea tu visita al Parque Explora | Horarios, tarifas y descuentos",
          "url": "https://www.parqueexplora.org/visitanos",
          "note": "The museum’s dated holiday schedule and maintenance closure, address and ticket information."
        },
        {
          "title": "Parque Explora, Sala Abierta",
          "url": "https://www.parqueexplora.org/visitanos/sala-abierta",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "book-a-short-sulphur-bath-under-tbilisis-brick-domes": {
    "access": "At Chreli Abano, choose a private room before buying. The operator’s room page lists capacity, equipment and a per-hour rate. Check the chosen room’s terms and the entry time separately.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-01-30",
      "accessUrl": "https://chreliabano.ge/en",
      "sources": [
        {
          "title": "Chreli Abano room selection",
          "url": "https://chreliabano.ge/en",
          "note": "Room inventory, times and booking path. Room layouts and quoted prices can differ."
        },
        {
          "title": "Tbilisi sulphur baths, Georgia Travel",
          "url": "https://georgia.travel/tbilisi-sulfur-baths",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Chreli Abano: example of a room listing",
          "url": "https://www.chreliabano.ge/room/royal-aparment",
          "note": "Shows how the bathhouse publishes room capacity and a 60-minute tariff. Other rooms have their own terms."
        }
      ]
    }
  },
  "compare-the-structure-of-two-indian-textiles-in-ahmedabad": {
    "access": "Reserve a named tour at The Retreat, Shahibaug. Haveli admission is 10:15 to 10:30 for a 10:30 start. Chauk uses a separate afternoon booking. There are limited places and children under ten cannot join. Check which galleries are on the selected route.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-13",
      "accessUrl": "https://calicomuseum.org/tours",
      "sources": [
        {
          "title": "Calico Museum: public tours",
          "url": "https://calicomuseum.org/tours",
          "note": "Haveli and Chauk times, arrival windows, limited places, age rules and booking terms."
        },
        {
          "title": "Calico Museum: Haveli galleries",
          "url": "https://calicomuseum.org/tours/haveli",
          "note": "Collection and public tour route for the Haveli tour."
        },
        {
          "title": "Calico Museum: Shahibaug contact and address",
          "url": "https://calicomuseum.org/contact",
          "note": "Location and public tour enquiries."
        }
      ]
    },
    "duration": "The listed Haveli and Chauk tours run for two hours."
  },
  "corning-shape-glass-at-the-museum": {
    "access": "Reserve a Make Your Own Glass session and head to The Studio across the parking lot from the Corning Museum of Glass. Check the activity’s age rules and whether the finished piece needs cooling or collection. Plan the museum ticket separately.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-18",
      "accessUrl": "https://glassmaking.cmog.org/make-your-own-glass",
      "scope": "public_programme",
      "sources": [
        {
          "title": "Corning Museum of Glass, Make Your Own Glass",
          "url": "https://glassmaking.cmog.org/make-your-own-glass",
          "note": "Public session formats and booking guidance. Activity rules vary by the project."
        },
        {
          "title": "Corning Museum of Glass, plan your visit",
          "url": "https://visit.cmog.org/plan-your-visit",
          "note": "Hours, admission and campus practicalities."
        },
        {
          "title": "Corning Museum of Glass: check-in for The Studio",
          "url": "https://glassmaking.cmog.org/onsite-visitor-guide/make-your-own-glass",
          "note": "Studio entrance, check-in and current programme."
        }
      ]
    }
  },
  "draw-a-line-in-wax-at-yogyakartas-batik-museum": {
    "access": "Use Museum Batik Yogyakarta’s public training page and confirm the length, teaching language and cloth size. Ask if dyeing and wax removal happen during your slot or afterward.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2027-02-11",
      "accessUrl": "https://museumbatikyk.com/pelatihan-batik/",
      "sources": [
        {
          "title": "Pelatihan Batik - Museum Batik Yogyakarta",
          "url": "https://museumbatikyk.com/pelatihan-batik/",
          "note": "The museum describes a training session in which visitors work on cloth with its artisans."
        },
        {
          "title": "Batik Museum of Yogyakarta - Yogyakarta Tourism Portal",
          "url": "https://visitingjogja.jogjaprov.go.id/en/17619/batik-museum-of-yogyakarta/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Museum Batik Yogyakarta: visitor Information",
          "url": "https://museumbatikyk.com/",
          "note": "Opening and workshop overview. Check the teaching language independently of the museum tour."
        }
      ]
    }
  },
  "kanazawa-dt-suzuki-water-mirror": {
    "access": "Go to 3-4-20 Hondamachi. The museum’s Japanese page lists 09:30 to 17:00, last entry 16:30. It normally closes on Mondays and closes from 29 December to 3 January. Check exhibition changes before travelling.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-21",
      "accessUrl": "https://kanazawa-museum.jp/daisetz/access.html",
      "scope": "public_admission",
      "sources": [
        {
          "title": "D.T. Suzuki Museum: Japanese visitor information",
          "url": "https://kanazawa-museum.jp/daisetz/access.html",
          "note": "Address, last entry, regular Monday and year-end closures, and practical access."
        },
        {
          "title": "D. T. Suzuki Museum, facilities",
          "url": "https://www.kanazawa-museum.jp/daisetz/english/facilities.html",
          "note": "The museum’s site map explains the wings and the Water Mirror Garden."
        },
        {
          "title": "Visit Kanazawa",
          "url": "https://visitkanazawa.jp/en/spot/detail_10156.html",
          "note": "Municipal visitor information and local background."
        }
      ]
    }
  },
  "look-up-at-a-scientific-dataset-in-norrkoping": {
    "access": "Check the Wisdome calendar and choose a timed show. Read the language and age guidance for that title. The exhibit and the dome have separate entry arrangements.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-01-25",
      "accessUrl": "https://visualiseringscenter.se/en/wisdome/",
      "sources": [
        {
          "title": "WISDOME | Visualiseringscenter C",
          "url": "https://visualiseringscenter.se/en/wisdome/",
          "note": "Current titles and links to the dome’s timed ticket pages."
        },
        {
          "title": "Visualiseringscenter C - Visit Norrköping",
          "url": "https://visit.norrkoping.se/se-och-gora/museum-och-gallerier/museum-och-gallerier/visualiseringscenter-c",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "take-fukuokas-exterior-tube-slide-beside-the-baseball-dome": {
    "access": "Check the Japanese Sube-Zo notice and buy a time slot through the venue. Riders must be 10 to 64 years old, at least 130 cm tall and at least 35 kg in riding clothes. A guardian must accompany children aged 10 to 12. Weather can stop the slide.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2027-01-24",
      "accessUrl": "https://e-zofukuoka.com/zekkei-brothers/subezo/",
      "sources": [
        {
          "title": "BOSS E・ZO Fukuoka: Sube-Zo",
          "url": "https://e-zofukuoka.com/zekkei-brothers/subezo/",
          "note": "Current slide, timed entry and rider requirements. The video service is separate."
        },
        {
          "title": "BOSS E・ZO Fukuoka: daily facilities schedule",
          "url": "https://cn.e-zofukuoka.com/schedule",
          "note": "Date-specific facility hours and weather notes. Confirm the selected day."
        },
        {
          "title": "Fukuoka city visitor directory entry",
          "url": "https://gofukuoka.jp/en/spots/detail/194696",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Fukuoka City Subway | Airport Line map",
          "url": "https://subway.city.fukuoka.lg.jp/eng/route/",
          "note": "The public transport link between the Hakata, Tojinmachi and Akasaka stops."
        }
      ]
    }
  },
  "walk-between-the-mineral-water-pavilions-in-sao-lourenco": {
    "access": "Check admission with the Parque das Águas operator in São Lourenço. Walk the pavilions and ask which springs are accessible. Book any bathing service separately and check the reservoir or fountain notices during your visit.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-12",
      "accessUrl": "https://circuitodasaguasmg.com.br/parque-das-aguas-sao-lourenco/",
      "sources": [
        {
          "title": "Experiencia Parque das Águas – São Lourenço – Circuito das Aguas",
          "url": "https://circuitodasaguasmg.com.br/parque-das-aguas-sao-lourenco/",
          "note": "Current park visitor route, fountains and operator information."
        },
        {
          "title": "Minas Gerais heritage register for Parque das Águas",
          "url": "https://www.mg.gov.br/iepha/bem/bem-tombado/sao-lourenco-parque-das-aguas-de-sao-lourenco",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "walk-into-kaohsiungs-restored-chouchai-wetland": {
    "access": "Use the public visitor services area Tuesday to Sunday from 08:00 to 17:00. Register to enter the environmental education area. The research area is closed to general visitors. Use the group-booking route if needed.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_observation",
      "reviewBy": "2027-02-19",
      "accessUrl": "https://pwbweb.kcg.gov.tw/chouchaiwetlandpark/Home/BookingFAQ",
      "sources": [
        {
          "title": "Kaohsiung city wetland access FAQ",
          "url": "https://pwbweb.kcg.gov.tw/chouchaiwetlandpark/Home/BookingFAQ",
          "note": "The city FAQ distinguishes the visitor area, register-on-entry education area and closed research area."
        },
        {
          "title": "Kaohsiung tourism wetland listing",
          "url": "https://khh.travel/en/attractions/detail/369/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "antwerp-sint-annatunnel-wooden-escalators": {
    "access": "Use the Sint-Annatunnel entrances at Sint-Jansvliet and on Linkeroever. De Lijn describes free day and night access and Thursday escalator maintenance. Check lift or escalator operation before relying on one of them.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_observation",
      "reviewBy": "2027-02-14",
      "accessUrl": "https://www.delijn.be/en/content/tunnelrenovatie-metro-antwerpen/voetgangerstunnel/",
      "sources": [
        {
          "title": "De Lijn tunnel status and city crossing information",
          "url": "https://www.delijn.be/en/content/tunnelrenovatie-metro-antwerpen/voetgangerstunnel/",
          "note": "Public access on foot, elevators and escalators, and Thursday maintenance."
        },
        {
          "title": "Flemish roads authority renovation notices",
          "url": "https://wegenenverkeer.be/werken/sint-annatunnel/onderhoud-renovatiewerken",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "catch-a-first-inland-wave-outside-bristol": {
    "access": "Book a named beginner lesson in Easter Compton. The standard beginner lesson takes ages six and up and requires swimming 25 metres unaided. Reach the car park an hour before the lesson. Check the younger children’s session and supervision rules separately.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2027-02-10",
      "accessUrl": "https://www.thewave.com/surf/surf-lessons-and-coaching/beginner-surf-lessons/",
      "sources": [
        {
          "title": "Beginner Surf Lessons - The Wave Bristol",
          "url": "https://www.thewave.com/surf/surf-lessons-and-coaching/beginner-surf-lessons/",
          "note": "The operator lists lesson variants, arrival instructions and specific age and swimming requirements."
        },
        {
          "title": "The Wave Bristol: First visit essentials & check-in guide",
          "url": "https://www.thewave.com/your-first-visit-to-the-wave/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "compare-orchids-from-ecuadors-mountain-forests-under-glass": {
    "access": "Check the Jardín Botánico’s opening and enter through Parque La Carolina. Allow time for both orchid houses, which represent different temperature ranges. Confirm any exhibition closure with the garden.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_observation",
      "reviewBy": "2027-02-20",
      "accessUrl": "https://jardinbotanicoquito.com/es/ecosistemas-y-jardines/",
      "sources": [
        {
          "title": "Ecosistemas y Jardines - Jardin Botánico de Quito",
          "url": "https://jardinbotanicoquito.com/es/ecosistemas-y-jardines/",
          "note": "The garden identifies its warm and cool orchid houses."
        },
        {
          "title": "Visit us - Jardin Botánico de Quito",
          "url": "https://jardinbotanicoquito.com/en/visit-us/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "echizen-lift-washi-papyrus-house": {
    "access": "Ask for the hands-on washi activity at Papyrus House. Check the current opening and the session terms for your group. Pay separately for any other museums you want to enter.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-15",
      "accessUrl": "https://www.echizenwashi.jp/english/information/papyrus.html",
      "scope": "public_programme",
      "sources": [
        {
          "title": "Echizen Washi Village, Papyrus House",
          "url": "https://www.echizenwashi.jp/english/information/papyrus.html",
          "note": "The Papyrus House describes the hands-on process and gives an indicative duration."
        },
        {
          "title": "Fukui Tourism, Echizen Washi Village",
          "url": "https://www.fuku-e.com/en/attractions/detail_2032.html",
          "note": "The village and workshop location."
        }
      ]
    },
    "duration": "The papermaking step takes about 20 minutes. Leave additional time for your visit."
  },
  "follow-daily-life-through-a-1930s-rotterdam-house": {
    "access": "Check the Nieuwe Instituut’s opening and any timed entry for Huis Sonneveld. Use the museum’s audio route to follow how the furniture and fittings would have worked during an ordinary day.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-19",
      "accessUrl": "https://nieuweinstituut.nl/en/projects/huis-sonneveld/museumwoning-huis-sonneveld",
      "sources": [
        {
          "title": "Sonneveld House Museum",
          "url": "https://nieuweinstituut.nl/en/projects/huis-sonneveld/museumwoning-huis-sonneveld",
          "note": "House museum entry details and the interior designed for the Sonneveld family."
        },
        {
          "title": "The Multi-Sensory House | Museum/nl\\",
          "url": "https://www.museum.nl/en/huis-sonneveld/audio-tour/the-multi-sensory-house",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "follow-helsinkis-reed-bed-boardwalk-to-a-birdwatching-tower": {
    "access": "Use the accessible Pornaistenniemi ring and the wide boardwalk to Lammassaari. Check the city’s route notice for surfaces and which viewpoints are step-free. Stay on the marked routes in the nature reserve.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_observation",
      "reviewBy": "2027-02-22",
      "accessUrl": "https://www.hel.fi/en/culture-and-leisure/outdoor-activities-parks-and-nature-destinations/outdoor-recreation-areas/pornaistenniemi-and-lammassaari",
      "sources": [
        {
          "title": "Pornaistenniemi and Lammassaari | City of Helsinki",
          "url": "https://www.hel.fi/en/culture-and-leisure/outdoor-activities-parks-and-nature-destinations/outdoor-recreation-areas/pornaistenniemi-and-lammassaari",
          "note": "Helsinki’s current public paths, accessible loop and Lammassaari boardwalk."
        },
        {
          "title": "Vanhan­kaupungin­lahti - Uudenmaan virkistysalueyhdistys",
          "url": "https://uuvi.fi/en/area/vanhankaupunginlahti/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "follow-the-stairwell-through-victor-hortas-brussels-house": {
    "access": "Reserve an entry time for Horta’s house and studio at 27 Rue Américaine. Check the museum’s visitor rules on stairs, bags and photography. The temporary exhibition has its own date range.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-27",
      "accessUrl": "https://hortamuseum.be/horaires-tarifs",
      "sources": [
        {
          "title": "Horta Museum: hours and tickets",
          "url": "https://hortamuseum.be/horaires-tarifs",
          "note": "Museum ticket and opening information from the operator."
        },
        {
          "title": "Horta Museum: rules of visit",
          "url": "https://hortamuseum.be/reglement-de-visite",
          "note": "Visitor conduct, restrictions and use of the historic house."
        },
        {
          "title": "Horta Museum | Visit Brussels",
          "url": "https://www.visit.brussels/en/visitors/venue-details.Museo-Horta.241873",
          "note": "The Brussels visitor office identifies the building and location."
        }
      ]
    }
  },
  "follow-video-art-into-the-room-in-amsterdam": {
    "access": "Book Pioneers of Media Art at Nxt Museum, Asterweg 22. The museum’s published exhibition window ends on 10 January 2027. Check opening and ticket availability before you go. No EA booking or partnership.",
    "guideReview": {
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
    }
  },
  "go-behind-the-scenes-in-gatesheads-former-flour-mill": {
    "access": "Use Baltic’s event listing to choose a behind-the-scenes tour. Reserve a place and confirm step-free access before travelling. Gallery entry does not include a place on the tour.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-01-26",
      "accessUrl": "https://baltic.art/whats-on/d1-behind-the-scenes-tour/",
      "sources": [
        {
          "title": "Behind the Scenes Tour | Baltic Centre for Contemporary Art",
          "url": "https://baltic.art/whats-on/d1-behind-the-scenes-tour/",
          "note": "The organiser asks for advance bookings and gives the duration and accessibility contact."
        },
        {
          "title": "Gateshead public listings for the behind-the-scenes tour",
          "url": "https://www.ourgateshead.org/things-to-do/behind-scenes-tour",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
    "duration": "Allow about 40 minutes for the booked tour."
  },
  "laguiole-jeune-montagne-cheesemaking-and-tasting": {
    "access": "At Jeune Montagne, the visitor centre describes visits on the half-hour in the morning and afternoon. Go in the morning to see more of the working day. Check holiday times and whether there is a guide available.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_hospitality",
      "reviewBy": "2027-02-20",
      "accessUrl": "https://www.jeune-montagne-aubrac.fr/visite/visite-fromagerie/",
      "sources": [
        {
          "title": "Jeune Montagne dairy visitor route and tasting",
          "url": "https://www.jeune-montagne-aubrac.fr/visite/visite-fromagerie/",
          "note": "The dairy describes year-round entry, how the visits start and the indicative duration."
        },
        {
          "title": "INAO protected Laguiole cheese information",
          "url": "https://www.inao.gouv.fr/produit/laguiole-16326",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
    "duration": "Allow about an hour, including the 45-minute visit."
  },
  "learn-the-start-of-a-cape-breton-fiddle-phrase-in-judique": {
    "access": "In Judique the Celtic Music Interpretive Centre lists off-season Sunday hours from 14:00 to 17:00. Check for calendar changes. The self-paced gallery and a guided group tour have different arrangements.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2027-02-02",
      "accessUrl": "https://www.celticmusiccentre.ca/visit/",
      "sources": [
        {
          "title": "Celtic Music Interpretive Centre exhibit and visiting hours",
          "url": "https://www.celticmusiccentre.ca/visit/",
          "note": "Seasonal opening and choices for self-guided and group visits."
        },
        {
          "title": "Destination Cape Breton interactive exhibit listing",
          "url": "https://www.cbisland.com/en/listing/interactive-exhibit-room-celtic-music-interpretive-centre",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "lima-pantanos-de-villa-laguna-mayor": {
    "access": "Use the traditional route from the interpretation centre to the viewing points above Laguna Mayor. The route is about 1.5 km return. Use the site’s reservation link and confirm your start time.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-30",
      "accessUrl": "https://pantanosdevilla.pe/tradicional/",
      "scope": "public_admission",
      "sources": [
        {
          "title": "Pantanos de Villa, traditional circuit",
          "url": "https://pantanosdevilla.pe/tradicional/",
          "note": "The wetland operator identifies the start, route, approximate length, duration and reservation path."
        },
        {
          "title": "Visit Lima, Pantanos de Villa",
          "url": "https://visitalima.pe/atractivos/pantanos-de-villa/",
          "note": "Municipal visitor information for the wetland in Chorrillos."
        }
      ]
    },
    "duration": "Allow around one hour for the posted route."
  },
  "listen-to-how-taiwanese-pop-crossed-a-generation-in-taipei": {
    "access": "At Taipei Music Center’s Cultural Cube, look for Music, Island, Stories 2.0 across floors four to six. The operator’s announcement gives tickets for the reopened exhibition, with the regular ticket replacing the early ticket from 1 January. Check the current opening schedule.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2027-02-24",
      "accessUrl": "https://www.tmc.taipei/tw/news/announcement/82516C149038",
      "sources": [
        {
          "title": "Taipei Music Center reopening programme and advance ticket information",
          "url": "https://www.tmc.taipei/tw/news/announcement/82516C149038",
          "note": "The official 2.0 announcement identifies the reopened exhibition and the switch to regular tickets in January."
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
    }
  },
  "look-at-working-objects-in-joze-plecniks-ljubljana-house": {
    "access": "Use the museum’s tour calendar for Plečnik House in Trnovo. Confirm the language and book a place. It closes on Mondays, 25 December and 1 January. On 24 and 31 December doors close at 14:00.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-23",
      "accessUrl": "https://mgml.si/en/plecnik-house/visit-us/",
      "sources": [
        {
          "title": "Visit us • MGML",
          "url": "https://mgml.si/en/plecnik-house/visit-us/",
          "note": "Fixed entry options, the house exhibition and winter holiday hours."
        },
        {
          "title": "Plečnik House | Visit Ljubljana",
          "url": "https://www.visitljubljana.com/en/poi/plecnik-house?lang=en",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "make-an-evening-walk-between-kinosakis-public-baths": {
    "access": "Compare two public baths whose opening days overlap. The visitor office lists separate hours and closure days for each. Satono-yu remains closed for renovation. Check the pass rules and stairs for the baths you choose.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-09",
      "accessUrl": "https://visitkinosaki.com/plan/visitor-info/faq/",
      "sources": [
        {
          "title": "FAQ - Visit Kinosaki",
          "url": "https://visitkinosaki.com/plan/visitor-info/faq/",
          "note": "The visitor office lists the operating days and renovation notice for Satono-yu."
        },
        {
          "title": "Source for Kinosaki Onsen",
          "url": "https://kinosaki-spa.gr.jp/core/wp-content/uploads/2025/06/kinosaki_pamph_en_2025.pdf",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "move-between-thermal-pools-beneath-bad-wildbads-historic-halls": {
    "access": "Check the Palais Thermal’s public hours before buying. Admission is for guests aged 12 and over. The historic pool areas, textile bathing day and sauna have different swimwear rules. Use the house rules for the area you plan to visit.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-25",
      "accessUrl": "https://www.bad-wildbad.de/en/palais-thermal/",
      "sources": [
        {
          "title": "Stadt Bad Wildbad: Bad Wildbad: Palais Thermal",
          "url": "https://www.bad-wildbad.de/en/palais-thermal/",
          "note": "The town confirms minimum age, textile bathing and the time bathing ends."
        },
        {
          "title": "Historic bathing area at the Palais Thermal | Mokni’s",
          "url": "https://www.moknis.com/en/historical-area-palais-thermal/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "montreal-aura-notre-dame-light-and-organ": {
    "access": "Choose the AURA ticket directly from Notre-Dame. Doors open 30 minutes ahead. Allow 15 to 20 minutes in the aisles, then settle in a pew for the seated show. Daytime admission has separate ticket options.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-04",
      "accessUrl": "https://www.basiliquenotredame.ca/en/events/the-aura-experience",
      "sources": [
        {
          "title": "Notre-Dame Basilica AURA tickets",
          "url": "https://www.basiliquenotredame.ca/en/events/the-aura-experience",
          "note": "The basilica lists the combined visit duration, early entry and ticket arrangements."
        },
        {
          "title": "AURA creative team",
          "url": "https://momentfactory.com/products/aura",
          "note": "Production context for the use of light, architecture and sound."
        }
      ]
    },
    "duration": "Allow 40 to 45 minutes for AURA, plus the time you need to arrive and enter."
  },
  "kimchi-before-the-jar": {
    "access": "Check Museum Kimchikan’s programme before buying admission. Reserve the class separately and confirm the group size, teaching language and time. The museum closes Mondays and on 1 January. EA does not book or receive commission.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-02",
      "accessUrl": "https://www.kimchikan.com/en",
      "sources": [
        {
          "title": "Museum Kimchikan: official English site",
          "url": "https://www.kimchikan.com/en",
          "note": "Museum opening and current reservation routes for the different programmes."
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
    }
  },
  "a-bowl-of-attention": {
    "access": "Book a shared Flower Teahouse session for ages six and up. Camellia’s confirmation gives the correct address. The Garden Teahouse is a separate venue. Ask about dietary needs when booking.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-11",
      "accessUrl": "https://tea-kyoto.com/flower-general-information",
      "sources": [
        {
          "title": "Camellia: Flower Teahouse programme and visitor rules",
          "url": "https://tea-kyoto.com/flower-general-information",
          "note": "The studio confirms the shared session length, minimum age and distinct locations."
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
    "duration": "The Flower Teahouse lists 45 minutes."
  },
  "taste-what-time-does-to-port": {
    "access": "Visit Taylor’s cellars in Vila Nova de Gaia. The standard self-guided ticket includes two wines. An aged Tawny comparison needs a different tasting or an add-on. Check the last entry and reserve ahead if you have a short window. EA does not book or receive commission.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-23",
      "accessUrl": "https://www.taylor.pt/us/visit-taylors/port-cellars",
      "sources": [
        {
          "title": "Taylor's: Port cellar visits",
          "url": "https://www.taylor.pt/us/visit-taylors/port-cellars",
          "note": "The visitor page confirms self-paced visits, languages, opening and the distinction between the included wines and extra tastings."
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
    }
  },
  "build-a-pattern-in-colour": {
    "access": "Choose the stencil dyeing format on Marumasu-Nishimuraya’s booking page. Wait for confirmation. The studio says same-day enquiries go by phone and lists 1 to 3 January as closed.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-14",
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
          "note": "The studio lists different workshop formats, booking requirements and its short January closure."
        },
        {
          "title": "Kyoto City Tourism: Marumasu Nishimuraya",
          "url": "https://ja.kyoto.travel/tourism/single01.php?category_id=3&tourism_id=2026",
          "note": "Official city listing confirming the central Kyoto workshop, visitor activities, location, published hours, indicative prices and reservation route."
        }
      ]
    }
  },
  "follow-the-agave-into-the-still": {
    "access": "Select a Mal de Amor palenque visit with enough time for the production explanation. Ask what is operating and whether the tasting is included. Check the meeting point and arrange travel separately. EA does not book, sell or receive commission.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-30",
      "accessUrl": "https://www.maldeamor.com/",
      "sources": [
        {
          "title": "Mal de Amor: palenque and public experiences",
          "url": "https://www.maldeamor.com/",
          "note": "The palenque lists visits, tasting options, group routes and distinct transport arrangements."
        },
        {
          "title": "Oaxaca Tourism: Ruta del Mezcal",
          "url": "https://www.oaxaca.travel/index.php/es/sitios-de-interes-es/rutas-tursiticas-es/ruta-del-mezcal",
          "note": "Official state tourism context locating Santiago Matatlán within the mezcal route and identifying palenques as a visitor-facing part of the town."
        }
      ]
    }
  },
  "follow-the-building-around-the-music": {
    "access": "Check the English tour calendar for Casa da Música, Avenida da Boavista 604–610. Other-language tours depend on the date and can need a visit to the ticket office. Confirm which rooms are accessible on your tour. No EA booking or partnership is implied.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-20",
      "accessUrl": "https://casadamusica.com/en/a-casa/guided-tours/",
      "sources": [
        {
          "title": "Casa da Música: guided tours",
          "url": "https://casadamusica.com/en/a-casa/guided-tours/",
          "note": "Published tour language, schedule, ticket office rules and indicative duration."
        },
        {
          "title": "Casa da Música: open tours",
          "url": "https://casadamusica.com/en/a-casa/open-tours/",
          "note": "Separate open-visit format, preventing a false claim that every visit requires the same guide."
        }
      ]
    },
    "duration": "The architecture tour lasts about one hour."
  },
  "follow-the-landscape-through-a-menu-in-tokyo": {
    "access": "Use the OMAKASE link on Narisawa’s reservation page for January 2027. Book for your own party of two or more, all aged 18 or older. Check arrival and cancellation terms in the confirmation. No EA reservation or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-31",
      "accessUrl": "https://www.narisawa-yoshihiro-en.com/reservation",
      "sources": [
        {
          "title": "Narisawa: reservations",
          "url": "https://www.narisawa-yoshihiro-en.com/reservation",
          "note": "January booking window, party size, minimum age and cancellation terms."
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
    }
  },
  "jaipur-read-time-in-a-sundials-shadow": {
    "access": "Go to the central Jaipur site near City Palace. Check the official entry hours for your date and choose daylight if you want to follow a sundial’s shadow.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.incredibleindia.gov.in/en/rajasthan/jaipur/jantar-mantar",
      "sources": [
        {
          "title": "Incredible India, Jantar Mantar visitor information",
          "url": "https://www.incredibleindia.gov.in/en/rajasthan/jaipur/jantar-mantar",
          "note": "The government visitor page identifies the observatory, access and astronomical instruments."
        },
        {
          "title": "UNESCO, The Jantar Mantar, Jaipur",
          "url": "https://whc.unesco.org/en/list/1338/",
          "note": "Explains the constructed astronomical instruments and heritage context."
        }
      ],
      "reviewBy": "2027-02-18",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "kigali-coil-sisal-at-the-nyamirambo-womens-centre": {
    "access": "Request the sisal weaving workshop at the Nyamirambo Women’s Center. Ask how much time to allow, which language the host will use and whether lunch is included in your session.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://www.nwc-umutima.org/tours.html",
      "sources": [
        {
          "title": "Nyamirambo Women’s Center workshop",
          "url": "https://www.nwc-umutima.org/tours.html",
          "note": "The centre lists a public hands-on sisal workshop and distinguishes it from walking and cooking visits."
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
      "reviewBy": "2027-02-04",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "kopavogur-sky-lagoon": {
    "access": "Book the pass you want at Sky Lagoon in Kópavogur. Compare the rooms for changing and check that the Skjól sequence is included. The ritual ends an hour before the lagoon closes. Check the operator’s holiday hours for your date.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-02",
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
          "note": "The operator describes the separate steps of the Skjól experience."
        },
        {
          "title": "Sky Lagoon: published holiday opening",
          "url": "https://www.skylagoon.com/visit/opening-hours/",
          "note": "Holiday hours and the earlier end of the Skjól ritual."
        }
      ]
    }
  },
  "lift-a-pattern-from-the-water": {
    "access": "Arrange a public ebru workshop with Les Arts Turcs. The studio publishes a booking contact. Confirm the room, language and length, and ask what work you can bring home. EA does not handle bookings or receive commission.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-09",
      "accessUrl": "https://www.lesartsturcs.com/product/turkish-ebru-marbling-workshop-in-istanbul/",
      "sources": [
        {
          "title": "Les Arts Turcs: Turkish Ebru Marbling Workshop",
          "url": "https://www.lesartsturcs.com/product/turkish-ebru-marbling-workshop-in-istanbul/",
          "note": "The workshop description gives an active public reservation route and identifies the marbling steps."
        },
        {
          "title": "Türkiye Ministry of Culture and Tourism: Ebru",
          "url": "https://yakegm.ktb.gov.tr/TR-345124/ebru-turkish-art-of-marbling.html",
          "note": "Official cultural context on paper marbling, materials and master-apprentice transmission. The heritage recognition concerns the practice, not this provider."
        }
      ]
    }
  },
  "make-a-brussels-chocolate-with-your-own-balance-of-flavours": {
    "access": "Check the Ravenstein Saturday workshop at Rue Ravenstein 2D and choose a dated ticket. Ask about the language, minimum age and dietary requirements before paying. The Amigo location is a separate shop.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-30",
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
        },
        {
          "title": "Laurent Gerbaud: workshop and Ravenstein address",
          "url": "https://www.chocolatsgerbaud.be/en/workshop-en/",
          "note": "The maker describes the public Saturday format and the piece you make. Confirm a dated slot through the ticket page."
        }
      ]
    }
  },
  "naoshima-chichu-daylight": {
    "access": "Chichu Art Museum closes from 12 January to 19 March 2027. Check the Benesse calendar before taking a ferry. If the online ticket suspension is still in effect, the museum’s notice directs new purchases to the ticket counters. Bring a valid QR ticket if you already have one.",
    "guideReview": {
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
    }
  },
  "naoshima-watch-a-ferry-port-under-one-roof": {
    "access": "Confirm your ferry’s port before you go. Shikoku Kisen publishes different routes for Miyanoura and Honmura. Check the island bus and your return sailing before building both terminals into a day.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://naoshima.net/en/planning/",
      "sources": [
        {
          "title": "Naoshima Town Tourism Association: planning and ports",
          "url": "https://naoshima.net/en/planning/",
          "note": "The island visitor route connects art stops, town bus travel and return ferries."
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
      "reviewBy": "2027-02-26",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "port-willunga-trace-the-jetty-to-the-sea": {
    "access": "Start from the public Esplanade viewpoint. If you go down to the sand, use signed access only and check the current weather and warnings. The beach is unpatrolled. This guide visits the old jetty from shore.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.mclarenvaleandfleurieucoast.com.au/port-willunga",
      "sources": [
        {
          "title": "McLaren Vale and Fleurieu Coast: Port Willunga",
          "url": "https://www.mclarenvaleandfleurieucoast.com.au/port-willunga",
          "note": "The local visitor office describes the beach’s public access, stairs and unpatrolled conditions."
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
      "reviewBy": "2027-02-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "read-the-desert-at-ground-level": {
    "access": "Book the dune outing through the operator and confirm your pickup point in Swakopmund. The published conditions ask for your accommodation when booking. Check the actual route, timing and cancellation terms. EA does not book or receive commission.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-29",
      "accessUrl": "https://www.livingdesertnamibia.com/what-we-offer",
      "sources": [
        {
          "title": "Living Desert Adventures: public tour description",
          "url": "https://www.livingdesertnamibia.com/what-we-offer",
          "note": "Tour terms, accommodation pickup, booking and cancellation arrangements."
        },
        {
          "title": "Namibia Tourism Board: Namib Living Desert Adventures",
          "url": "https://visitnamibia.com.na/directory/living_desert_adventures/",
          "note": "Tourism directory entry for the Swakopmund operator. Use the operator’s own page to confirm departure, price and booking terms."
        }
      ]
    }
  },
  "shape-hot-glass-with-an-artist-in-adelaide": {
    "access": "Book a dated Individual Glass Blowing slot with JamFactory at 19 Morphett Street. Ask about clothing and collection before paying. Finished pieces need annealing and are usually ready one to two weeks later. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-05",
      "accessUrl": "https://www.jamfactory.com.au/short-courses",
      "sources": [
        {
          "title": "JamFactory: short courses",
          "url": "https://www.jamfactory.com.au/short-courses",
          "note": "One-to-one beginner instruction, materials and collection after annealing."
        },
        {
          "title": "JamFactory: two-hour glassblowing workshop",
          "url": "https://shop.jamfactory.com.au/collections/short-courses/products/individual-glass-blowing-workshop-2-hours",
          "note": "Current individual product and booking route."
        }
      ]
    }
  },
  "stay-for-the-session": {
    "access": "For a winter session in Doolin, check Friday to Sunday first. The pub lists music on more nights in late spring and summer. Confirm the programme for your evening before travelling.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-21",
      "accessUrl": "https://www.gusoconnorsdoolin.com/traditional-irish-music",
      "sources": [
        {
          "title": "Gus O'Connor's: traditional Irish music sessions",
          "url": "https://www.gusoconnorsdoolin.com/traditional-irish-music",
          "note": "Published winter and summer patterns for ordinary public sessions at the pub."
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
    }
  },
  "step-from-smoke-sauna-into-the-lake": {
    "access": "Book a Tuesday traditional evening at Rauhalahti. Confirm what the pass covers and whether dinner needs a separate reservation. Check the conditions and available cooling options at the lake before getting in. EA does not book or receive commission.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-05",
      "accessUrl": "https://www.rauhalahti.fi/en/jatkankamppa/traditional-finnish-evenings/",
      "sources": [
        {
          "title": "Rauhalahti: Traditional Finnish Evenings",
          "url": "https://www.rauhalahti.fi/en/jatkankamppa/traditional-finnish-evenings/",
          "note": "The host lists public Tuesday evenings, the smoke sauna, optional guided rituals and booking terms."
        },
        {
          "title": "Rauhalahti: Jätkänkämppä lodge",
          "url": "https://www.rauhalahti.fi/en/jatkankamppa/",
          "note": "Official venue context for the lakeside log building and smoke sauna. It is not an independent assessment of cultural depth, safety or access."
        }
      ]
    }
  },
  "dublin-guinness-storehouse-grain-to-glass": {
    "access": "Select a timed Guinness Storehouse ticket at St James’s Gate. Check what it includes and choose the alcohol-free option if you prefer. Pint-pouring and other booked experiences use separate tickets.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-19",
      "accessUrl": "https://www.guinness-storehouse.com/en/visit",
      "sources": [
        {
          "title": "Guinness Storehouse tickets",
          "url": "https://www.guinness-storehouse.com/en/visit",
          "note": "Official timed admission, separate add-ons and alternative drink terms."
        },
        {
          "title": "Visit Dublin Storehouse guide",
          "url": "https://www.visitdublin.com/guinness-storehouse",
          "note": "Visitor authority context for the brewing displays and upper bar."
        }
      ]
    }
  },
  "find-the-plants-behind-everyday-things-in-cornwall": {
    "access": "Book Eden Project admission at Bodelva and check the Rainforest Biome opening before leaving. Look for plants you use at home. Ask about any accessible route or extra experience separately. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-14",
      "accessUrl": "https://www.edenproject.com/whats-here/rainforest-biome",
      "sources": [
        {
          "title": "Eden: Rainforest Biome",
          "url": "https://www.edenproject.com/whats-here/rainforest-biome",
          "note": "The operator identifies the Rainforest Biome route, opening information and seasonal notices."
        },
        {
          "title": "Eden: visiting",
          "url": "https://www.edenproject.com/visit",
          "note": "Admission, opening calendar and visitor preparation."
        }
      ]
    }
  },
  "follow-a-car-through-the-factory-in-munich": {
    "access": "Book the BMW Group Plant Munich public tour in English or German. Confirm that your ticket says Plant Munich and use its meeting instructions. A ticket to BMW Welt or the museum does not grant factory access. No EA partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-02",
      "accessUrl": "https://www.bmw-welt.com/en/ausstellungen/fuehrungen.html",
      "sources": [
        {
          "title": "BMW Welt: guided tours",
          "url": "https://www.bmw-welt.com/en/ausstellungen/fuehrungen.html",
          "note": "Official booking page separates Plant Munich from other tours and gives dated tariff changes."
        },
        {
          "title": "BMW Group: plant-tour FAQ",
          "url": "https://www.visit-bmwgroup.com/en/faq/",
          "note": "Munich bookings are directed to BMW Welt, with site-specific conditions."
        }
      ]
    }
  },
  "follow-the-art-beyond-the-room-in-tokyo": {
    "access": "Choose the Borderless date and entry time at Azabudai Hills. Check the museum’s December and New Year hours for your date and plan to stay inside for your whole visit. There is no re-entry. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-30",
      "accessUrl": "https://www.teamlab.art/e/tokyo/",
      "sources": [
        {
          "title": "teamLab Borderless: visit and tickets",
          "url": "https://www.teamlab.art/e/tokyo/",
          "note": "The museum lists Azabudai admission, date-specific opening and access to individual works."
        },
        {
          "title": "GO TOKYO: teamLab Borderless",
          "url": "https://www.gotokyo.org/en/spot/1742/index.html",
          "note": "Official destination context and relocation to Azabudai Hills."
        }
      ]
    }
  },
  "helsinki-allas-harbour-pool": {
    "access": "Check Allas Pool’s hours and choose an entry time. Ticket sales normally end an hour before closing and pools and saunas close 20 minutes before the venue. Ask which basins are open before promising an unheated seawater swim.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-12",
      "accessUrl": "https://www.allaspool.fi/en/info/",
      "sources": [
        {
          "title": "Allas Pool visitor information",
          "url": "https://www.allaspool.fi/en/info/",
          "note": "The operator explains timed entry, closing sequence and pool access."
        },
        {
          "title": "Helsinki service map Allas Pool",
          "url": "https://palvelukartta.hel.fi/en/unit/54835",
          "note": "Public directions and facility information for the harbour site."
        }
      ]
    }
  },
  "istanbul-nardis-jazz": {
    "access": "Choose a date on the Nardis calendar and reserve with the club. The house holds seats until 21:15 for its regular 21:30 concerts, with seating allocated on arrival. Check the time on your show listing.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-29",
      "accessUrl": "https://www.nardisjazz.com/en/before-coming/",
      "sources": [
        {
          "title": "Current primary reservation rules",
          "url": "https://www.nardisjazz.com/en/before-coming/",
          "note": "The club lists arrival, seating and how long it holds a reservation."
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
    }
  },
  "kyoto-biovortex-athletics-forest": {
    "access": "Book a timed Biovortex ticket. Check the Athletics Forest footwear and activity rules and confirm which rooms are open. The venue lists a closure on 19 January 2027. Check the most recent notice before travelling.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-28",
      "accessUrl": "https://art.team-lab.cn/en/e/kyoto/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://art.team-lab.cn/en/e/kyoto/",
          "note": "Timed admission, access conditions for physical works and closures on the official artist site."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://www.japan-guide.com/e/e3952.html",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    }
  },
  "london-lee-valley-track-cycling-taster": {
    "access": "Book an eligible track taster at Lee Valley VeloPark. Report to reception at least 30 minutes early. Check footwear, bike fit, age and the exact equipment for your booked session. No EA booking.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-08",
      "accessUrl": "https://www.better.org.uk/leisure-centre/lee-valley/velopark/cycling-experiences",
      "sources": [
        {
          "title": "Lee Valley VeloPark cycling experiences",
          "url": "https://www.better.org.uk/leisure-centre/lee-valley/velopark/cycling-experiences",
          "note": "The operator lists distinct taster formats, check-in time, equipment and suitability conditions."
        },
        {
          "title": "Queen Elizabeth Olympic Park venue guide",
          "url": "https://www.queenelizabetholympicpark.co.uk/explore-park/venues/lee-valley-velopark",
          "note": "Site and track context for a visit to Stratford."
        }
      ]
    }
  },
  "look-closer-at-a-mountain-of-plants-in-singapore": {
    "access": "Buy a Gardens by the Bay ticket that names Cloud Forest. Its opening and closure dates are separate from Supertree Grove and the Wetlands. Check the current indoor exhibition and ask about lift access if needed. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-07",
      "accessUrl": "https://www.gardensbythebay.com.sg/en/things-to-do/attractions/cloud-forest.html",
      "sources": [
        {
          "title": "Gardens by the Bay: Cloud Forest",
          "url": "https://www.gardensbythebay.com.sg/en/things-to-do/attractions/cloud-forest.html",
          "note": "The site distinguishes the conservatory ticket from other attractions and gives dated closure notices."
        },
        {
          "title": "Gardens by the Bay: visitor information",
          "url": "https://www.gardensbythebay.com.sg/en/plan-your-visit.html",
          "note": "Visitor preparation and access information."
        }
      ]
    }
  },
  "make-an-evening-of-live-jazz-in-aoyama": {
    "access": "Pick the artist, show time and seating at Blue Note Tokyo. Online reservations require an account. The venue also gives a telephone route. Confirm the doors and start time for your show. No EA tickets or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-11",
      "accessUrl": "https://www.bluenote.co.jp/jp/reservation/",
      "sources": [
        {
          "title": "Blue Note Tokyo: reservations",
          "url": "https://www.bluenote.co.jp/jp/reservation/",
          "note": "Japanese visitor and booking guidance for account registration, seats and telephone booking."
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
    }
  },
  "melbourne-urbnsurf-beginner": {
    "access": "Choose the Melbourne beginner lesson for ages 13 and up. The operator lists a 90-minute session with a wetsuit and softboard. Check the swim requirements and arrive at the time on your booking.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-16",
      "accessUrl": "https://urbnsurf.com/learn/beginner-lesson/",
      "sources": [
        {
          "title": "Primary lesson format and melbourne booking",
          "url": "https://urbnsurf.com/learn/beginner-lesson/",
          "note": "The surf park describes the beginner session, conditions and equipment included."
        },
        {
          "title": "Primary location",
          "url": "https://urbnsurf.com/visit/melbourne/",
          "note": "Official venue page identifying the location and visitor facilities."
        }
      ]
    }
  },
  "penang-habitat-langur-way": {
    "access": "Buy The Habitat admission separately from transport up Penang Hill. Confirm that Langur Way is open for your date and check the last funicular down. The listed guided and sunset programmes have separate terms.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-06",
      "accessUrl": "https://www.thehabitat.my/the-park/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://www.thehabitat.my/the-park/",
          "note": "Operator’s park guide separates the regular rainforest route from extra programmes."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://penanghill.gov.my/index.php/en/attractions/mother-nature",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    }
  },
  "taste-singapore-in-another-form": {
    "access": "Reserve with Labyrinth and choose the currently listed menu for your sitting. Share dietary requirements before confirming the booking and check total and cancellation terms. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-13",
      "accessUrl": "https://www.restaurantlabyrinth.com/menu-1",
      "sources": [
        {
          "title": "Labyrinth: current menus",
          "url": "https://www.restaurantlabyrinth.com/menu-1",
          "note": "Current menu and the restaurant’s direct reservation route."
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
    }
  },
  "try-the-ideas-behind-a-particle-accelerator-at-cern": {
    "access": "Register for the free visit to CERN Science Gateway. Read the booking page and arrive early if you want to check same-day availability for additional activities. Some labs and guided visits need separate sign-up. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-18",
      "accessUrl": "https://visit.cern/families-individual-visitors",
      "sources": [
        {
          "title": "CERN: families and individuals",
          "url": "https://visit.cern/families-individual-visitors",
          "note": "Visitor admission is free with registration. The page separates general exhibition entry from activities with additional allocation."
        },
        {
          "title": "CERN: exhibitions",
          "url": "https://visit.cern/exhibitions",
          "note": "Interactive content and the role of exhibition guides."
        }
      ]
    }
  },
  "watch-a-sports-car-take-shape-in-malvern": {
    "access": "Reserve a factory tour at the Morgan Experience Centre on Spring Lane. Confirm workday access and your meeting time. A car hire, passenger ride or meal needs separate arrangements. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-24",
      "accessUrl": "https://experience.morgan-motor.com/factory-tours/",
      "sources": [
        {
          "title": "Morgan: factory tours",
          "url": "https://experience.morgan-motor.com/factory-tours/",
          "note": "Visitor factory tour booking and its distinction from driving and hospitality."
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
    }
  },
  "oslo-emanuel-vigeland-dark-museum": {
    "access": "Reserve a Sunday slot at the Emanuel Vigeland Museum in Slemdal. The museum lists 11:30 to 16:00 for regular public admission. Check its holiday notices and allow your eyes time to adjust inside.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-01",
      "accessUrl": "https://www.emanuelvigeland.museum.no/information.htm",
      "scope": "public_admission",
      "sources": [
        {
          "title": "Emanuel Vigeland Museum, visitor information",
          "url": "https://www.emanuelvigeland.museum.no/information.htm",
          "note": "Normal Sunday public hours, limited admission and advance ticket link."
        },
        {
          "title": "Visit Oslo",
          "url": "https://www.visitoslo.com/attraction/emanuel-vigeland-museum",
          "note": "Setting, visitor experience and the fresco."
        }
      ]
    }
  },
  "put-a-painted-motif-on-a-ceramic-piece-in-deruta": {
    "access": "Request the museum’s family ceramics workshop and confirm your start time. The published format introduces the collection and working with ceramic colour. Ask about firing and collection and check the separate museum entry terms.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2027-02-14",
      "accessUrl": "https://www.museoceramicadideruta.it/it/ceramica-laboratori-deruta_5.html",
      "sources": [
        {
          "title": "Family ceramics workshops and conditions",
          "url": "https://www.museoceramicadideruta.it/it/ceramica-laboratori-deruta_5.html",
          "note": "The museum describes a bookable family workshop, approximate duration and practical conditions."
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
    }
  },
  "read-a-pre-columbian-textile-by-following-one-thread-in-lima": {
    "access": "Start at Museo Amano in Miraflores. Use its museum admission for the textile galleries. Groups of eleven or more should make arrangements separately.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-21",
      "accessUrl": "https://www.museoamano.org/visitanos/",
      "sources": [
        {
          "title": "Museo Amano visitor details",
          "url": "https://www.museoamano.org/visitanos/",
          "note": "Official public hours, admission, location and group arrangements."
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
    }
  },
  "read-a-single-work-in-sydneys-white-rabbit-gallery": {
    "access": "Visit White Rabbit Gallery at 30 Balfour Street in Chippendale. The gallery now lists Gen Xi from 11 December 2026 to 16 May 2027. Entry is free. Check the current weekly schedule and leave time to look at one work closely.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-04",
      "accessUrl": "https://whiterabbitcollection.org/visit/",
      "sources": [
        {
          "title": "White Rabbit official visitor information and reopening",
          "url": "https://whiterabbitcollection.org/visit/",
          "note": "The visitor page confirms access and the new exhibition’s actual duration through 16 May."
        },
        {
          "title": "Gen Xi exhibition dates",
          "url": "https://whiterabbitcollection.org/exhibition/gen-xi/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "read-mechanical-time-at-la-chaux-de-fonds-carillon": {
    "access": "See the carillon outside the Musée international d’horlogerie in the museum park. Look at the mechanism before timing your visit around a movement cycle. Check the museum’s visitor notices for running and maintenance.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-20",
      "accessUrl": "https://www.mih.ch/fr/carillon/",
      "sources": [
        {
          "title": "International Museum of Horology carillon description",
          "url": "https://www.mih.ch/fr/carillon/",
          "note": "The museum describes the carillon’s position, mechanism and operation."
        },
        {
          "title": "International Museum of Horology visitor information",
          "url": "https://www.mih.ch/fr/bon-a-savoir/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "reykjavik-vesturbaejarlaug-neighbourhood-pool": {
    "access": "Enter at Hofsvallagata 54. On Fridays the steam room closes 13:00 to 15:00 for cleaning. On Saturdays and Sundays the saunas open at 10:00. Check which lanes are set aside for swimming lessons or training.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-27",
      "accessUrl": "https://www.reykjavik.is/en/vesturbaejarlaug-pool",
      "scope": "public_admission",
      "sources": [
        {
          "title": "City of Reykjavík, Vesturbæjarlaug",
          "url": "https://www.reykjavik.is/en/vesturbaejarlaug-pool",
          "note": "The city lists public admission, facilities, steam-room cleaning and scheduled pool use."
        },
        {
          "title": "Visit Reykjavík, Vesturbæjarlaug",
          "url": "https://visitreykjavik.is/service/vesturbaejarlaug-pool",
          "note": "Neighbourhood context and pool facilities."
        }
      ]
    }
  },
  "spend-a-slow-morning-in-budapests-dandar-baths": {
    "access": "Use the Dandár Street entrance. The baths use weekend hours and prices from 18 December to 6 January, with closures on 24 and 25 December. Check the dates that have their own hours and choose a ticket covering the pools you want.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-25",
      "accessUrl": "https://www.dandarfurdo.hu/en/opening-hours",
      "sources": [
        {
          "title": "Dandár current opening hours",
          "url": "https://www.dandarfurdo.hu/en/opening-hours",
          "note": "The operator gives specific holiday dates and separates venue closing from last use of the pools."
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
    }
  },
  "stoke-gladstone-try-the-potters-wheel": {
    "access": "Stoke’s council confirms the winter reopening of Gladstone in January. Check the museum for your date and ask whether the small-fee hands-on activity includes the wheel. The museum ticket does not guarantee a turn.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2027-01-27",
      "accessUrl": "https://www.stoke.gov.uk/news/article/2196/gladstone_pottery_museum_set_to_welcome_visitors_back_in_january",
      "sources": [
        {
          "title": "Stoke-on-Trent council opening announcement",
          "url": "https://www.stoke.gov.uk/news/article/2196/gladstone_pottery_museum_set_to_welcome_visitors_back_in_january",
          "note": "The council confirms the 2027 winter opening. Check the museum’s dated demonstration list separately."
        },
        {
          "title": "Visit Stoke pottery demonstrations and visitor activities",
          "url": "https://www.visitstoke.co.uk/see-and-do/gladstone-pottery-museum-p736501",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "sydney-harbour-bridge-south-east-pylon": {
    "access": "Choose the BridgeMuseum Day Session for the south-east pylon and lookout. On December and January Fridays and Saturdays, last entry is at 18:30. On other days use the listed last-entry time. Confirm stairs and weather before planning.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2027-02-17",
      "accessUrl": "https://www.bridgemuseum.com.au/experiences/day-session",
      "sources": [
        {
          "title": "BridgeMuseum Day Session ticket and visitor description",
          "url": "https://www.bridgemuseum.com.au/experiences/day-session",
          "note": "The operator lists separate seasonal last-entry times and the public lookout route."
        },
        {
          "title": "Sydney bridge museum step and access information",
          "url": "https://www.bridgemuseum.com.au/plan-your-visit/accessibility",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "taste-the-difference-a-barrel-battery-makes-in-spilamberto": {
    "access": "Use Museo del Balsamico Tradizionale’s guided visit and tasting information for Spilamberto. Choose the public format and check the language, booking and times for your date.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_hospitality",
      "reviewBy": "2027-02-12",
      "accessUrl": "https://www.museodelbalsamicotradizionale.org/visite/",
      "sources": [
        {
          "title": "Spilamberto museum visits and tasting information",
          "url": "https://www.museodelbalsamicotradizionale.org/visite/",
          "note": "The museum’s public visit and tasting information for the barrel sequence."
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
    }
  },
  "taste-wine-and-cheese-together-on-a-paarl-farm": {
    "access": "Check Fairview’s tasting offer near Paarl for the wine and cheese flight you want. The local wine route lists closures on 25 December and 1 January. Confirm what the flight includes and organise transport separately.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_hospitality",
      "reviewBy": "2027-02-06",
      "accessUrl": "https://www.paarlwineroute.co.za/wineries/fairview",
      "sources": [
        {
          "title": "Fairview | Paarl Wine Route",
          "url": "https://www.paarlwineroute.co.za/wineries/fairview",
          "note": "Official local wine route lists public tastings, farm location and two holiday closures."
        },
        {
          "title": "Fairview tasting room and available formats",
          "url": "https://www.fairview.co.za/tasting-room/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "tiritiri-matangi-listen-on-replanted-island": {
    "access": "Book a return ferry to Tiritiri Matangi before choosing a guiding option. The sanctuary describes the separate public guided walks. Check ferry boarding, biosecurity and food or water before setting out.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-05",
      "accessUrl": "https://tiritirimatangi.org.nz/guided-tours/",
      "scope": "public_programme",
      "sources": [
        {
          "title": "Supporters of Tiritiri Matangi, guided walks",
          "url": "https://tiritirimatangi.org.nz/guided-tours/",
          "note": "The sanctuary separates public guided walks from ferry arrangements and publishes island access."
        },
        {
          "title": "Department of Conservation, Tiritiri Matangi",
          "url": "https://www.doc.govt.nz/parks-and-recreation/places-to-go/auckland/places/tiritiri-matangi-island/",
          "note": "Island access, track conduct and biosecurity."
        }
      ]
    }
  },
  "see-what-a-stationary-steam-engine-did-in-chemnitz": {
    "access": "Check the Chemnitz industry museum’s dated demonstration. The engine house page lists 11:00, 13:00 and 15:00 on selected dates. Allow about half an hour and confirm your run before travelling.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-13",
      "accessUrl": "https://www.industriemuseum-chemnitz.de/veranstaltungen",
      "sources": [
        {
          "title": "Dated steam engine demonstrations",
          "url": "https://www.industriemuseum-chemnitz.de/veranstaltungen",
          "note": "The calendar lists dated public engine runs in 2027."
        },
        {
          "title": "Machine house and original engine",
          "url": "https://www.industriemuseum-chemnitz.de/ausstellungen/maschinenhaus",
          "note": "The engine house explains the stationary engine, scheduled public runs and the current half-hour length."
        },
        {
          "title": "Museum press photographs and credit terms",
          "url": "https://www.industriemuseum-chemnitz.de/pressefotos",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    },
    "duration": "The engine house allows about 30 minutes per demonstration."
  },
  "trace-pratos-cloth-from-fibre-to-a-finished-sample": {
    "access": "Visit the Museo del Tessuto in the Campolmi complex in Prato. Look at the current display first and ask which samples are intended for handling before touching anything.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-17",
      "accessUrl": "https://www.pratoturismo.it/it/cosa/luoghi-da-vedere/musei/museo-del-tessuto/",
      "sources": [
        {
          "title": "Prato Turismo - Museo del Tessuto",
          "url": "https://www.pratoturismo.it/it/cosa/luoghi-da-vedere/musei/museo-del-tessuto/",
          "note": "The official city guide identifies the museum, former textile factory and public visitor route."
        },
        {
          "title": "Italian Ministry of Culture Textile Museum listing",
          "url": "https://cultura.gov.it/luogo/museo-del-tessuto",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "try-a-jamaican-patty-in-the-courtyard-at-devon-house": {
    "access": "Use the Devon House Bakery at 26 Hope Road and check when the counter is open. Choose the patty at the counter and leave the mansion tour for its own ticket and schedule.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_hospitality",
      "reviewBy": "2027-02-14",
      "accessUrl": "https://www.devonhouseja.com/restaurantsandshops/devon-house-bakery-",
      "sources": [
        {
          "title": "Devon House Bakery  | Devon House Jamaica",
          "url": "https://www.devonhouseja.com/restaurantsandshops/devon-house-bakery-",
          "note": "The estate lists the bakery and distinguishes it from the mansion visit."
        },
        {
          "title": "Devon House Heritage Site visitor information",
          "url": "https://www.devonhouseja.com/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "try-blowing-glass-at-limmareds-working-glasshouse": {
    "access": "Request a slot with Glasets Hus, Tuesday to Sunday within the listed workshop window. Ask about teaching language, clothing, age and how you get the cooled piece. Lunch has a separate break.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2027-02-10",
      "accessUrl": "https://glasetshuslimmared.se/glasblasning/",
      "sources": [
        {
          "title": "Glasets Hus glassblowing visitor programmes",
          "url": "https://glasetshuslimmared.se/glasblasning/",
          "note": "The glasshouse lists booking times, what visitors can shape and the time per person."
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
    "duration": "The hands-on step takes about 10 to 15 minutes per person. Confirm how long to allow overall."
  },
  "try-giving-tempo-to-a-recorded-viennese-orchestra": {
    "access": "Use Haus der Musik’s general admission for Virtual Conductor. The museum normally opens from 10:00 to 22:00 and lists an 18:00 closing on 24 December. Allow for a queue for the conductor station.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2027-02-19",
      "accessUrl": "https://www.hdm.at/en/museum/",
      "sources": [
        {
          "title": "Haus der Musik exhibition floors and Virtual Conductor",
          "url": "https://www.hdm.at/en/museum/",
          "note": "The museum confirms public hours and the separate holiday closing time."
        },
        {
          "title": "House of Music public visit FAQ",
          "url": "https://www.hdm.at/en/faq/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "turn-an-oaxacan-market-basket-into-lunch": {
    "access": "Select Seasons of My Heart’s class that includes the market. Check the meeting location and transfer, and alert the school to dietary requirements before booking. The cooking-only class starts differently.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_hospitality",
      "reviewBy": "2027-01-30",
      "accessUrl": "https://www.seasonsofmyheart.com/oaxaca-cooking-class",
      "sources": [
        {
          "title": "Oaxaca Cooking Class & Market tour | Seasons of My Heart",
          "url": "https://www.seasonsofmyheart.com/oaxaca-cooking-class",
          "note": "The school lists the market and cooking format, reservation and dietary contact."
        },
        {
          "title": "Cooking school range and Oaxaca class details",
          "url": "https://www.seasonsofmyheart.com/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "visit-the-lisbon-rooms-where-fernando-pessoa-wrote-as-several-people": {
    "access": "Start with Casa Fernando Pessoa’s public hours. Choose a self-guided visit or a named tour with a confirmed language. The house closes on 25 December, 1 January and 1 May.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-17",
      "accessUrl": "https://www.casafernandopessoa.pt/en/visit",
      "sources": [
        {
          "title": "Visit · Casa Fernando Pessoa",
          "url": "https://www.casafernandopessoa.pt/en/visit",
          "note": "Museum opening, public visit formats, guided visits and specific holiday closures."
        },
        {
          "title": "Lisbon visitor authority Casa Fernando Pessoa listing",
          "url": "https://www.visitlisboa.com/en/places/casa-fernando-pessoa",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "watch-a-rotterdam-bus-become-a-boat-on-the-maas": {
    "access": "Book a named Splashtours departure from Parkhaven opposite the Euromast. Use the boarding details in the confirmation. The operator’s route combines a street loop and a river section.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2027-02-11",
      "accessUrl": "https://www.splashtours.nl/en/arrangement/splashtours/",
      "sources": [
        {
          "title": "Splashtours - The most splashing way to see Rotterdam!",
          "url": "https://www.splashtours.nl/en/arrangement/splashtours/",
          "note": "The operator gives the meeting point and the road-and-water route."
        },
        {
          "title": "Visit the Port of Rotterdam | Tours & Cruises",
          "url": "https://www.rotterdam.info/en/visit/guide/rotterdam-port-visit",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "watch-a-wetland-do-part-of-the-work-of-an-urban-water-system": {
    "access": "Use the Intaka Island visitor entry for the paths. Reserve separately to go out on a boat. The operator closes on 25 December. Check the current gate hours before coming.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_observation",
      "reviewBy": "2027-02-18",
      "accessUrl": "https://intaka.co.za/visit-us/",
      "sources": [
        {
          "title": "Visit Us - Intaka Island",
          "url": "https://intaka.co.za/visit-us/",
          "note": "The island operator lists public entry, a separate boat booking and the Christmas closure."
        },
        {
          "title": "Century City Intaka Island access and wetland visitor information",
          "url": "https://centurycity.co.za/intaka-island/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "hong-kong-mplus-everyday-design": {
    "access": "Check that your M+ ticket names Design Ah! The museum lists 10 January 2027 as the final date. Take time in the installations that are open during your visit. Other galleries and the cinema have their own entry arrangements.",
    "guideReview": {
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
    }
  },
  "let-the-room-introduce-mindelo": {
    "access": "Le Metalo lists a 17:30 opening Tuesday to Sunday. Ask which artist is on and when the set begins before choosing an evening. The first set and dinner service have their own timing. No EA booking or commission. No venue partnership is implied.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-29",
      "accessUrl": "https://lemetalo.cv/",
      "sources": [
        {
          "title": "Le Metalo Mindelo",
          "url": "https://lemetalo.cv/",
          "note": "The venue confirms weekly hours and a reservation route. Timing of the set depends on the programme."
        },
        {
          "title": "Cabo Verde Tourism: Onda Morna Restaurante",
          "url": "https://www.turismo.cv/pt_PT/tms/restauration/onda-morna-restaurante-919?default_island=1",
          "note": "Official tourism-registry context for Mindelo's public music-and-hospitality landscape. It is not evidence for Le Metalo's nightly programme."
        }
      ]
    }
  },
  "watch-a-story-travel-through-a-gesture": {
    "access": "Check the Royal Grand Palace’s dated Khon notices first. It lists no performances from 14 to 18 December. On an operating weekday choose a theatre time and confirm whether it is covered by your palace ticket or needs separate admission.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-24",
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
          "note": "Official Grand Palace programme and temporary cancellations. Check the date before selecting a transfer."
        }
      ]
    }
  },
  "coil-the-lowcountry-one-stitch-at-a-time": {
    "access": "Reserve a listed Thursday at 10:00 at the Sweetgrass Inn through the Charleston visitor calendar. The series runs through 28 January 2027 and the listing is for ages eight and up. Confirm your session before travelling. No EA booking or commission.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-28",
      "accessUrl": "https://www.charlestoncvb.com/events/sweetgrass-basket-making-class~27880/",
      "sources": [
        {
          "title": "Explore Charleston: Sweetgrass Basket Making Class",
          "url": "https://www.charlestoncvb.com/events/sweetgrass-basket-making-class~27880/",
          "note": "Tourism office event window and rules for the two-hour hands-on class."
        },
        {
          "title": "National Park Service: Discover the Gullah Geechee Cultural Heritage Corridor",
          "url": "https://www.nps.gov/thingstodo/gullah-geechee-cultural-heritage-corridor.htm",
          "note": "The National Park Service describes sweetgrass basketry and its history in the Lowcountry. It does not assess the class."
        }
      ]
    },
    "duration": "Allow two hours for the listed workshop."
  },
  "give-trastevere-a-garden-paced-afternoon": {
    "access": "Use the entrance at Largo Cristina di Svezia 23A. Check the botanical garden’s winter opening and current notices, then get ordinary admission. Guided sessions have their own terms. No EA booking is implied.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-15",
      "accessUrl": "https://ortobotanico.web.uniroma1.it/index.php/it",
      "sources": [
        {
          "title": "Sapienza: Orto Botanico di Roma",
          "url": "https://ortobotanico.web.uniroma1.it/index.php/it",
          "note": "Sapienza’s garden website provides current visitor access and opening notices."
        },
        {
          "title": "Sapienza botanical garden: FAQ",
          "url": "https://ortobotanico.web.uniroma1.it/index.php/it/faq-0",
          "note": "Tickets, entrances, organised tours and practical visitor conditions."
        }
      ]
    }
  },
  "let-a-bywater-backyard-set-the-evening": {
    "access": "Visit Bacchanal in the Bywater. Check the calendar for the set and bring valid ID for 21-plus entry. The venue takes no reservations. Leave room to change plans in poor weather. No EA booking or partnership is implied.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-12",
      "accessUrl": "https://www.bacchanalwine.com/music",
      "sources": [
        {
          "title": "Bacchanal: music programme",
          "url": "https://www.bacchanalwine.com/music",
          "note": "House age rules, published line-up and walk-in policy."
        },
        {
          "title": "Bacchanal: visitor FAQ",
          "url": "https://www.bacchanalwine.com/faq",
          "note": "Strict 21-plus entry, accepted ID, first-come seating, weather alternatives and non-alcoholic options."
        }
      ]
    }
  },
  "fez-follow-the-wood-around-nejjarine": {
    "access": "Enter from Place Nejjarine in the Fez medina. The museum’s own visitor page and the local tourism description both locate the public woodwork collection in the former fondouk. Check the entrance notice if you are visiting during a holiday.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.moroccomuseum.com/en/sites/musee-nejjarine-fes",
      "sources": [
        {
          "title": "Morocco Museum, Nejjarine",
          "url": "https://www.moroccomuseum.com/en/sites/musee-nejjarine-fes",
          "note": "Visitor information for the restored fondouk and public woodwork collection."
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
      "reviewBy": "2027-02-13",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "paint-the-pattern-you-noticed": {
    "access": "Book a named tile-painting session at Oficina Vidra in Porto. Confirm when you can collect the piece after firing and check the cancellation deadline. EA does not book or receive commission.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-10",
      "accessUrl": "https://www.vidra.pt/en/workshops/azulejos",
      "sources": [
        {
          "title": "Oficina Vidra: Tile Painting Workshop",
          "url": "https://www.vidra.pt/en/workshops/azulejos",
          "note": "The Porto studio describes a two-hour taught workshop, patterns and booking conditions."
        },
        {
          "title": "Visit Porto: heritage attractions",
          "url": "https://visitporto.travel/en-GB/attraction/heritage",
          "note": "Official city destination context for hand-painted azulejo façades at Carmo Church and Capela das Almas. It does not validate or review the workshop."
        }
      ]
    },
    "duration": "The studio lists about two hours of painting and context."
  },
  "rio-museu-do-amanha-futures": {
    "access": "Use the Museu do Amanhã visit page to choose timed entry at Praça Mauá 1. Check the chosen ticket window and the galleries on view, including the permanent route Do Cosmos a Nós.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-14",
      "accessUrl": "https://museudoamanha.org.br/en/welcome/schedule-your-visit",
      "sources": [
        {
          "title": "Museu do Amanhã: schedule your visit",
          "url": "https://museudoamanha.org.br/en/welcome/schedule-your-visit",
          "note": "Current official timed admission, address and ticket information."
        },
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
    }
  },
  "sacred-valley-read-the-rings-at-moray": {
    "access": "Use the official Cusco tourist ticket that includes Moray. COSITUC identifies Moray on Circuit III. Check site opening and road conditions before leaving and use only the permitted viewpoints.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://cosituc.gob.pe/tarifario-2/",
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
        },
        {
          "title": "COSITUC: Cusco tourist ticket locations",
          "url": "https://cosituc.gob.pe/tarifario/",
          "note": "The official ticket authority includes Moray in the tourist ticket coverage."
        }
      ],
      "reviewBy": "2027-02-08",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "ubud-follow-the-campuhan-ridge-between-the-valleys": {
    "access": "Use the signed public Campuhan Ridge route near Ibah, off Jalan Raya Ubud. Look for an entrance notice after heavy rain. Follow the main ridge path and stay out of farm plots and temple grounds.",
    "guideReview": {
      "scope": "public_observation",
      "accessUrl": "https://www.indonesia.travel/id/id/travel-ideas/adventure/15-destinasi-instagrammable-di-bali-yang-harus-sobat-pesona-kunjungi",
      "sources": [
        {
          "title": "Indonesia Travel: Campuhan route",
          "url": "https://www.indonesia.travel/id/id/travel-ideas/adventure/15-destinasi-instagrammable-di-bali-yang-harus-sobat-pesona-kunjungi",
          "note": "Indonesian tourism board identifies the public ridge path and approximate distance. Conditions can change after rain."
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
      "reviewBy": "2027-02-16",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "aarhus-godsbanen-open-ceramics-workshop": {
    "access": "Book a bench in Godsbanen’s ceramics workshop. It takes bookings up to a month ahead and a slot can last up to three hours. Materials and firing are charged separately. Confirm collection dates if you are leaving Aarhus soon.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-21",
      "accessUrl": "https://godsbanen.dk/vaerksteder/keramik/",
      "sources": [
        {
          "title": "Godsbanen ceramics workshop",
          "url": "https://godsbanen.dk/vaerksteder/keramik/",
          "note": "The Danish operator gives advance booking, bench time, materials and firing terms."
        },
        {
          "title": "VisitAarhus guide to Godsbanen",
          "url": "https://www.visitaarhus.com/aarhus-region/plan-your-trip/the-cultural-production-center-godsbanen-gdk836811",
          "note": "Explains the former railway site and public workshop context."
        }
      ]
    }
  },
  "quito-toak-chocolate-art": {
    "access": "Choose the publicly listed To’ak Chocolate & Art appointment in Quito. Confirm the meeting point with the booking. It is a private-format tour available to the public by reservation. Museum admission is a separate purchase.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-06",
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
          "note": "Direct role of To’ak and Fundación Guayasamín, public appointment route and tasting format."
        }
      ]
    }
  },
  "read-stone-light-and-water-in-vals": {
    "access": "Reserve an external visitor space through 7132 Therme. Check the current closure notice and the time printed on your ticket. Children must be at least six and accompanied by an adult. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-30",
      "accessUrl": "https://7132.com/en/therme/7132-thermal-baths-day-trip/",
      "sources": [
        {
          "title": "7132: day visitors",
          "url": "https://7132.com/en/therme/7132-thermal-baths-day-trip/",
          "note": "The baths publish the rules for day visitors, minimum age and closure notices."
        },
        {
          "title": "7132: Peter Zumthor’s baths",
          "url": "https://7132.com/en/therme/7132-thermal-baths-peter-zumthor/",
          "note": "Architectural authorship, local stone and spring-water context."
        },
        {
          "title": "7132: thermal bath tickets",
          "url": "https://shop.7132.com/tickets/category/?lang=en",
          "note": "Official entrance options and dated conditions for day visitors."
        }
      ]
    }
  },
  "singapore-altitudex-first-flight": {
    "access": "Choose the first-time flyer session at AltitudeX Sentosa. Read the operator’s age and participation conditions and use the check-in time on your ticket. Book instruction as part of the introductory session.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-30",
      "accessUrl": "https://altitudex.com/sg/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://altitudex.com/sg/",
          "note": "The operator separates first-time sessions from sports flyers and gives direct booking."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://www.sentosa.com.sg/en/things-to-do/attractions/altitudex/",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    }
  },
  "singapore-artscience-future-world-drawing": {
    "access": "Choose a timed Future World entry at ArtScience Museum. Ask about the current Sketch Aquarium before buying if drawing is the reason you’re going. Other installations have their own rules and can close temporarily.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-08",
      "accessUrl": "https://www.marinabaysands.com/museum/exhibitions/future-world.html",
      "sources": [
        {
          "title": "ArtScience Museum Future World",
          "url": "https://www.marinabaysands.com/museum/exhibitions/future-world.html",
          "note": "The museum lists Sketch Aquarium as part of Future World and describes how visitor drawings appear in the work."
        },
        {
          "title": "teamLab Future World",
          "url": "https://www.teamlab.art/e/artsciencemuseum/",
          "note": "Creator’s account of the interactive environment and selected works."
        },
        {
          "title": "ArtScience Museum: timed exhibition tickets",
          "url": "https://www.marinabaysands.com/museum/ticket/selection.html",
          "note": "The museum’s admission selection names the available times and Future World entry."
        }
      ]
    }
  },
  "brasilia-clube-do-choro-live": {
    "access": "Choose a choro listing from the Complexo Cultural do Choro’s calendar and match it to the official ticket seller. Check the hall, date and seating on the show page. The venue also programmes other music.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-21",
      "accessUrl": "https://clubedochoro.com.br/",
      "sources": [
        {
          "title": "Clube do Choro concert programme",
          "url": "https://clubedochoro.com.br/",
          "note": "Club visitor information and links to the concert programme."
        },
        {
          "title": "Clube do Choro venue ticket listings",
          "url": "https://www.bilheteriadigital.com/clubedochoro",
          "note": "Named, timed concerts at the Clube do Choro. Check the genre on the individual listing."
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
    }
  },
  "find-buenos-airess-bodegon-in-a-palermo-milanesa": {
    "access": "Reserve through El Preferido de Palermo’s current restaurant listing and check the menu for the milanesa. The city places the original Palermo address at Jorge Luis Borges 2108. Check the day’s serving hours before going.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_hospitality",
      "reviewBy": "2027-02-01",
      "accessUrl": "https://turismo.buenosaires.gob.ar/es/atractivo/el-preferido-de-palermo",
      "sources": [
        {
          "title": "El Preferido de Palermo | Sitio oficial de turismo de la Ciudad de Buenos Aires",
          "url": "https://turismo.buenosaires.gob.ar/es/atractivo/el-preferido-de-palermo",
          "note": "The city identifies the Palermo restaurant and historic address."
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
    }
  },
  "move-from-st-louis-into-a-tropical-forest-under-one-dome": {
    "access": "Use daytime garden admission at 4344 Shaw Boulevard. Check the Climatron’s opening separately, especially when the garden hosts a separate evening event. The calendar lists Christmas Day as closed.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_observation",
      "reviewBy": "2027-02-16",
      "accessUrl": "https://www.missouribotanicalgarden.org/plan-your-visit/hours-admission",
      "sources": [
        {
          "title": "Missouri Botanical Garden hours and admission",
          "url": "https://www.missouribotanicalgarden.org/plan-your-visit/hours-admission",
          "note": "Official daytime admission and visitor hours for the garden."
        },
        {
          "title": "Official Climatron conservatory description",
          "url": "https://www.missouribotanicalgarden.org/gardens-gardening/our-garden/gardens-conservatories/conservatories/climatron",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Missouri Botanical Garden: visitor calendar",
          "url": "https://www.missouribotanicalgarden.org/events-classes/calendar",
          "note": "Dated winter events and Christmas Day closure."
        }
      ]
    }
  },
  "sainte-suzanne-follow-reunion-vanilla": {
    "access": "Book a visitor slot at Domaine du Grand Hazier in Sainte-Suzanne. The grower lists closure on Sundays and public holidays. Confirm the teaching language and date before you travel.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-06",
      "accessUrl": "https://lavanilleraie.com/produit/visite/",
      "scope": "public_admission",
      "sources": [
        {
          "title": "La Vanilleraie visit booking",
          "url": "https://lavanilleraie.com/produit/visite/",
          "note": "Vanilla estate’s public visitor tour and its own booking route."
        },
        {
          "title": "Réunion Tourism",
          "url": "https://www.reunion.fr/offres/vanilleraie-la-sainte-suzanne-fr-558598/",
          "note": "Estate location and the vanilla production stages included in the visit."
        }
      ]
    }
  },
  "taste-a-vila-franca-queijada-at-the-bakery-that-makes-it": {
    "access": "Use the Morgado bakery counter in Vila Franca do Campo. The visitor directory identifies the address. Check the holiday hours and ask which batch is available. You can buy the pastry without booking a demonstration.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_hospitality",
      "reviewBy": "2027-02-07",
      "accessUrl": "https://experiences.casusab.pt/pt/local.php?localid=93&tip=4",
      "sources": [
        {
          "title": "Queijadas da Vila bakery visitor listing",
          "url": "https://experiences.casusab.pt/pt/local.php?localid=93&tip=4",
          "note": "The Azorean directory identifies the local producer and retail entrance."
        },
        {
          "title": "Portuguese traditional foods directory",
          "url": "https://tradicional.dgadr.gov.pt/pt/cat/doces-e-produtos-de-pastelaria/701-queijadas-de-vila-franca-do-campo",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "arrive-in-lyons-former-docklands-by-river-shuttle": {
    "access": "Use TCL’s Navigône timetable and choose a sailing that lists Confluence as a stop. Its timetable differs from the central Saône stops. Check the river service for the date before building it into a docklands visit.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2027-02-05",
      "accessUrl": "https://www.tcl.fr/se-deplacer/navigone",
      "sources": [
        {
          "title": "TCL: Navigône route and schedules",
          "url": "https://www.tcl.fr/se-deplacer/navigone",
          "note": "The transport operator gives the current service pattern and path to the live timetable."
        },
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
    }
  },
  "doha-sports-museum-activation-zone": {
    "access": "Book the 3-2-1 Museum and look for the Activation Zone in the gallery programme. The museum normally closes Tuesdays. Stadium match days can alter entry arrangements. Ask which stations fit your visit and physical access.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2027-02-04",
      "accessUrl": "https://321qosm.org.qa/en/visit/",
      "sources": [
        {
          "title": "Museum admission, current hours and ticket booking",
          "url": "https://321qosm.org.qa/en/visit/",
          "note": "Official admission, weekly closure and stadium access."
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
    }
  },
  "follow-a-design-from-yarn-to-machine-at-tilburgs-textiellab": {
    "access": "Use TextielMuseum admission to see the TextielLab visitor area. It lists 10:00 to 17:00 Tuesday to Friday and noon to 17:00 on weekends, with holiday exceptions. Ask what is operating. Visits to a specific machine or guided sessions need separate confirmation.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2027-02-19",
      "accessUrl": "https://textielmuseum.nl/openingstijden",
      "sources": [
        {
          "title": "TextielMuseum and TextielLab: opening hours",
          "url": "https://textielmuseum.nl/openingstijden",
          "note": "The museum gives separate weekday and weekend times and a dated holiday table."
        },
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
    }
  },
  "follow-a-material-through-quitos-pre-columbian-collection": {
    "access": "Use Casa del Alabado’s official schedule for the collection in Quito. The museum lists Mondays and Tuesdays by reservation. Ask about guiding and current language options before paying.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-13",
      "accessUrl": "https://alabado.org/guided-visits/",
      "sources": [
        {
          "title": "Source for Casa del Alabado",
          "url": "https://alabado.org/guided-visits/",
          "note": "Museum opening and the special Monday and Tuesday reservation format."
        },
        {
          "title": "Museo de Arte Precolombino Casa del Albado – Sistema de Museos y Espacios Culturales Quito (SMQ)",
          "url": "https://museosquito.gob.ec/espacios/museo-de-arte-precolombino-casa-del-albado/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "follow-ajloun-olive-oil-to-the-soap-house-in-orjan": {
    "access": "Ask the Ajloun reserve visitor centre specifically for the Soap House Trail to Orjan. Confirm whether it is running, the current route, and the Soap House’s opening. A product-making workshop is a separate arrangement.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2027-01-22",
      "accessUrl": "https://international.visitjordan.com/wheretogo/ajloun/",
      "sources": [
        {
          "title": "Jordan Tourism Board Soap House Trail description",
          "url": "https://international.visitjordan.com/wheretogo/ajloun/",
          "note": "Jordan’s tourism board lists the Soap House Trail and its destination."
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
    }
  },
  "follow-the-water-of-the-tamina-gorge-into-bad-ragaz": {
    "access": "Use Tamina Therme’s public bath ticket in Bad Ragaz. Last admission is 60 minutes before closing. Ask about children’s access and check the distinct rules for the sauna.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-11",
      "accessUrl": "https://www.taminatherme.ch/en/oeffnungszeiten-tarife",
      "sources": [
        {
          "title": "Opening hours & tariffs I Tamina Therme",
          "url": "https://www.taminatherme.ch/en/oeffnungszeiten-tarife",
          "note": "Official visitor bath hours, tariffs and last admission."
        },
        {
          "title": "Swiss tourism official Tamina Therme entry",
          "url": "https://www.myswitzerland.com/en-ch/experiences/tamina-therme-bad-ragaz-thermal-baths/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "hondarribia-fishing-port-and-grilled-fish": {
    "access": "Book at Arroka Berri on Higer Bidea 6. Check the current grill menu and service time. The restaurant says it does not collect an advance payment for a standard reservation. Confirm the available fish when ordering.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_hospitality",
      "reviewBy": "2027-02-06",
      "accessUrl": "https://arrokaberri.com/carta/arroka-berri/",
      "sources": [
        {
          "title": "Arroka Berri menu, hours and reservations",
          "url": "https://arrokaberri.com/carta/arroka-berri/",
          "note": "Restaurant menu, public reservation and service terms."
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
    }
  },
  "kotohira-knead-sanuki-udon": {
    "access": "Reserve the Kotohira lesson at Nakano Udon School. The town lists 09:00 to 15:00 and a walk of about ten minutes from JR Kotohira Station. Confirm the precise time, teaching language and which noodles you eat at the end.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-09",
      "accessUrl": "https://kotohira-kankou.jp/en/experience/detail/148/",
      "scope": "public_programme",
      "sources": [
        {
          "title": "Kotohira Tourism, udon workshop",
          "url": "https://kotohira-kankou.jp/en/experience/detail/148/",
          "note": "The town tourism association names the hands-on Sanuki udon class, reservation and access from the station."
        },
        {
          "title": "Setouchi Tourism, Nakano Udon School",
          "url": "https://www.setouchi.travel/en/see-and-do/spot/nakano-udon-school/",
          "note": "Foot-kneading, rolling, cutting and tasting."
        }
      ]
    }
  },
  "lahti-ski-jump-simulator": {
    "access": "Use Lahti Ski Museum admission for the interactive room. The simulator is part of the ordinary ticket. Check opening and competition-day access around Urheilukeskus before travelling.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-13",
      "accessUrl": "https://www.hiihtomuseo.fi/en/do-and-discover/ready-and-steady-activities-in-the-museum/",
      "scope": "public_admission",
      "sources": [
        {
          "title": "Ski Museum, visitor activities",
          "url": "https://www.hiihtomuseo.fi/en/do-and-discover/ready-and-steady-activities-in-the-museum/",
          "note": "The museum describes the kinetic ski jump simulator and how visitors use the interactive room."
        },
        {
          "title": "Ski Museum, opening hours and fees",
          "url": "https://www.hiihtomuseo.fi/en/visit-us/opening-hours-and-admission-fees/",
          "note": "Opening, ticket types and special dates."
        }
      ]
    }
  },
  "listen-for-wetland-birds-at-colombos-diyasaru-park": {
    "access": "Start at the Diyasaru Park visitor centre on Japan Sri Lanka Friendship Road. Ask which boardwalks and hides are open. Check admission and whether a guided walk is available before making a special trip.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_observation",
      "reviewBy": "2027-02-15",
      "accessUrl": "https://wli.wwt.org.uk/?member=diyasaru-park-thalawathugoda-sri-lanka",
      "sources": [
        {
          "title": "Wetland Link International Diyasaru visitor centre entry",
          "url": "https://wli.wwt.org.uk/?member=diyasaru-park-thalawathugoda-sri-lanka",
          "note": "The wetland visitor network identifies the boardwalk, visitor centre, hide and tower."
        },
        {
          "title": "Diyasaru’s 2026 wetland centre profile at WLI",
          "url": "https://wli.wwt.org.uk/2026/01/diyasaru-park/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "look-for-endemic-pitcher-plants-on-mahes-granite-ridge": {
    "access": "Use the authority’s Copolia Trail information. The published hours are 08:00 to 16:00 daily and non-residents need a valid ticket. Check the weather and allow time for the uphill return.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_observation",
      "reviewBy": "2027-02-11",
      "accessUrl": "https://www.spga.gov.sc/visitor-information",
      "sources": [
        {
          "title": "Seychelles Parks and Gardens Authority: visitor information",
          "url": "https://www.spga.gov.sc/visitor-information",
          "note": "Copolia hours, public trail tickets and visitor arrangements."
        },
        {
          "title": "Source for Copolia Trail",
          "url": "https://www.spga.gov.sc/sites/default/files/2023-05/copolia_nature_trail_guide.pdf",
          "note": "The trail guide identifies the terrain, habitat and route boundaries."
        },
        {
          "title": "Morne Seychellois | Seychelles Parks and Gardens Authority",
          "url": "https://www.spga.gov.sc/parks/morne-seychellois",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "muharraq-pearling-path-houses": {
    "access": "Begin in Muharraq at the Pearling Path visitor centre. Open the house list and check the site-by-site hours. You can walk between buildings while an individual house is closed. Book any water activity separately.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-03",
      "accessUrl": "https://pearlingpath.bh/en/visitor-information/",
      "scope": "public_admission",
      "sources": [
        {
          "title": "Pearling Path, visitor information",
          "url": "https://pearlingpath.bh/en/visitor-information/",
          "note": "The heritage site explains where to begin, how to walk it and where to check hours by building."
        },
        {
          "title": "UNESCO, Pearling, Testimony of an Island Economy",
          "url": "https://whc.unesco.org/en/list/1364/",
          "note": "The component sites and how pearling shaped Muharraq."
        }
      ]
    }
  },
  "order-kebab-and-pistachio-baklava-at-a-gaziantep-family-table": {
    "access": "Choose the Uzun Çarşı İmam Çağdaş in Gaziantep. Check when the restaurant serves kebab and when the pastry counter is open. Call the restaurant if you need a larger table.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_hospitality",
      "reviewBy": "2027-02-16",
      "accessUrl": "https://www.imamcagdas.com/magazalarimiz",
      "sources": [
        {
          "title": "İmam Çağdaş restaurant and pastry address",
          "url": "https://www.imamcagdas.com/magazalarimiz",
          "note": "The restaurant’s official location list establishes the Gaziantep branch and public access."
        },
        {
          "title": "İmam Çağdaş family business history",
          "url": "https://www.imamcagdas.com/hakkimizda",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "read-one-gallery-through-afro-brazilian-artists-in-ibirapuera": {
    "access": "Enter Ibirapuera Park and check Museu Afro Brasil’s public hours separately from park opening. Choose which galleries to see after checking the exhibition list and any temporary closures.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-20",
      "accessUrl": "https://museuafrobrasil.org.br/planeje-sua-visita/",
      "sources": [
        {
          "title": "Planeje sua visita - Museu Afro Brasil",
          "url": "https://museuafrobrasil.org.br/planeje-sua-visita/",
          "note": "The museum’s visitor page separates museum admission and opening from access through the park."
        },
        {
          "title": "Brazil government museum register and visitor listing",
          "url": "https://visite.museus.gov.br/instituicoes/museu-afro-brasil-emanoel-araujo/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "see-what-hobart-artists-put-inside-a-sandstone-temple": {
    "access": "Pick a public exhibition from the Art Society of Tasmania calendar and go to Lady Franklin Gallery at 268 Lenah Valley Road. Check the listed weekend hours before setting out.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-09",
      "accessUrl": "https://www.artstas.com.au/content.aspx?action=cira&club_id=167994&page_id=4001&sif=0&vm=Future",
      "sources": [
        {
          "title": "Art Society of Tasmania: Lady Franklin Gallery calendar",
          "url": "https://www.artstas.com.au/content.aspx?action=cira&club_id=167994&page_id=4001&sif=0&vm=Future",
          "note": "Future exhibition listings and hours at the gallery in Ancanthe Park."
        },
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
    }
  },
  "step-into-one-of-seouls-former-oil-tanks": {
    "access": "Visit Oil Tank Culture Park near Seoul World Cup Stadium. Use the park route and check the current exhibition page before relying on entry to any particular tank. Public outdoor access and the programme have different hours.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_admission",
      "reviewBy": "2027-02-12",
      "accessUrl": "https://english.seoul.go.kr/oil-tank-culture-park-2/",
      "sources": [
        {
          "title": "Oil Tank Culture Park - Seoul Metropolitan Government",
          "url": "https://english.seoul.go.kr/oil-tank-culture-park-2/",
          "note": "The city identifies the former tanks, outdoor park and public cultural venue."
        },
        {
          "title": "Korea Tourism Organization Oil Tank Culture Park",
          "url": "https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=62572",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "taste-what-different-casks-do-to-tasmanian-whisky-in-hobart": {
    "access": "Book Welcome to LARK at 14 Davey Street in Hobart. The distillery describes a guided flight of three single malts. Ask which pours let you compare cask character and confirm the exact start and eligibility for your group.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_hospitality",
      "reviewBy": "2027-02-17",
      "accessUrl": "https://larkdistillery.com/products/welcome-to-lark-tasting",
      "sources": [
        {
          "title": "Welcome to LARK Whisky Tasting – LARK Distillery",
          "url": "https://larkdistillery.com/products/welcome-to-lark-tasting",
          "note": "Official hosted flight of three whiskies at the Hobart cellar door."
        },
        {
          "title": "Discover Tasmania LARK cellar door visitor listing",
          "url": "https://www.discovertasmania.com.au/things-to-do/food-and-drink/thelarkdistillery/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "find-a-manhattan-pause-between-medieval-columns": {
    "access": "Use the Met Cloisters entrance at 99 Margaret Corbin Drive and allow time to cross Fort Tryon Park. The museum closes Wednesdays, 25 December and 1 January. Read its accessibility guide and check the entrance and lift arrangements before going. No EA booking is included.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-28",
      "accessUrl": "https://www.metmuseum.org/plan-your-visit/met-cloisters",
      "sources": [
        {
          "title": "The Met: plan a visit to The Cloisters",
          "url": "https://www.metmuseum.org/plan-your-visit/met-cloisters",
          "note": "Museum page gives current address, weekly hours and January closure."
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
    }
  },
  "compose-a-berlin-scent-by-smelling-before-naming": {
    "access": "Choose the one-person scent workshop at Zimmerstraße 13. After buying the voucher, contact the studio through its listed appointment route and wait for confirmation. Preparation and fragrance components differ by format.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-04",
      "accessUrl": "https://www.frau-tonis-parfum.com/shop/en/Fragrance-Workshop-1-pers-225.html",
      "sources": [
        {
          "title": "Frau Tonis: one-person fragrance workshop",
          "url": "https://www.frau-tonis-parfum.com/shop/en/Fragrance-Workshop-1-pers-225.html",
          "note": "Workshop and store details, the current workshop format and booking information."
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
    }
  },
  "aachen-read-two-front-pages-in-pontstrasse": {
    "access": "Enter the International Newspaper Museum on Pontstraße. Check current hours and Monday or holiday closures. The ticket office is the starting point for the public visit.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://izm.de/visit/?lang=en",
      "sources": [
        {
          "title": "International Newspaper Museum visit",
          "url": "https://izm.de/visit/?lang=en",
          "note": "The museum confirms local admission, ticket office and opening hours."
        },
        {
          "title": "International Newspaper Museum visitor information",
          "url": "https://izm.de/visit/visitor-information/?lang=en",
          "note": "Lists routine closure and group access details."
        }
      ],
      "reviewBy": "2027-02-22",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "aachen-stand-inside-the-palace-chapel": {
    "access": "Use the public door at Aachen Cathedral and check the service schedule. Basic access is free. Guided visits and the Treasury need their own arrangements at the Cathedral Information Centre.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.aachenerdom.de/en/a-place-to-visit/",
      "sources": [
        {
          "title": "Aachen Cathedral visitor information",
          "url": "https://www.aachenerdom.de/en/a-place-to-visit/",
          "note": "The cathedral explains public access, guided visits and the separate Treasury ticket."
        },
        {
          "title": "Aachen Cathedral visitor questions",
          "url": "https://www.aachenerdom.de/en/a-place-to-visit/faqs/",
          "note": "Explains the octagon and distinguishes areas available with a guide."
        }
      ],
      "reviewBy": "2027-02-14",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "accra-read-a-goldweight-at-the-national-museum": {
    "access": "Visit the Ghana National Museum on Barnes Road in Adabraka. The museum board lists daily hours from 09:00 to 16:30. Ask which galleries are open before travelling.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://gmmb.gov.gh/national-museum-of-ghana/",
      "sources": [
        {
          "title": "Ghana Museums and Monuments Board: National Museum",
          "url": "https://gmmb.gov.gh/national-museum-of-ghana/",
          "note": "Ghana Museums and Monuments Board identifies the site, regular visitor hours and museum offer."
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
      "reviewBy": "2027-02-01",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "adelaide-order-pasta-at-a-market-counter": {
    "access": "Use the Gouger Street market entrance and look for Lucia’s at WR1–2. Check its stall hours, especially if you will go on a Wednesday or during a holiday. Eat at the counter when a seat is available.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://adelaidecentralmarket.com.au/traders/lucias-pizza-bar/",
      "sources": [
        {
          "title": "Adelaide Central Market: Lucia’s Pizza & Spaghetti Bar",
          "url": "https://adelaidecentralmarket.com.au/traders/lucias-pizza-bar/",
          "note": "The market identifies the long-running pasta stall and its public location."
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
      "reviewBy": "2027-02-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "ahmedabad-find-the-order-inside-a-gujarati-thali": {
    "access": "Choose Agashiye at the House of MG in Lal Darwaja. Reserve or confirm the serving window. Ask about dietary needs and the thali format when arranging the meal.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://houseofmg.com/eat/agashiye/",
      "sources": [
        {
          "title": "House of MG: Agashiye",
          "url": "https://houseofmg.com/eat/agashiye/",
          "note": "The hotel describes the publicly served Gujarati thali and the rooftop restaurant location."
        },
        {
          "title": "House of MG: dining options",
          "url": "https://houseofmg.com/eat/",
          "note": "Distinguishes the rooftop thali from the courtyard café’s menu."
        }
      ],
      "reviewBy": "2027-02-08",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "ahmedabad-look-up-through-the-levels-at-asarwa": {
    "access": "Go to Bai Harir ni Vav in Asarwa. The Gujarat visitor authority places it in Ahmedabad. Check access and steps at the site. Adalaj is a separate stepwell in a different location.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://gujarattourism.com/central-zone/ahmedabad/dada-harir-ni-vav.html",
      "sources": [
        {
          "title": "Gujarat Tourism: Bai Harir ni Vav",
          "url": "https://gujarattourism.com/central-zone/ahmedabad/dada-harir-ni-vav.html",
          "note": "The tourism authority describes the Asarwa stepwell and how to reach it."
        },
        {
          "title": "Ahmedabad tourism: Dada Harir Stepwell",
          "url": "https://heritage.ahmedabadcity.gov.in/details/111/heritage_site/tourism-details/en",
          "note": "Public visitor access, entry location and Asarwa context."
        }
      ],
      "reviewBy": "2027-02-24",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "alboraya-see-where-the-port-joins-the-square": {
    "access": "Walk the public Port Saplaya promenade from the signed entrance. Check current municipal notices for coastal access. No boat or marina ticket is needed for looking from the public paths.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.comunitatvalenciana.com/es/valencia/alboraia-alboraya/playas/port-saplaya-1",
      "sources": [
        {
          "title": "Comunitat Valenciana: Port Saplaya",
          "url": "https://www.comunitatvalenciana.com/es/valencia/alboraia-alboraya/playas/port-saplaya-1",
          "note": "Regional tourism authority describes the waterfront and published public access."
        },
        {
          "title": "Sea You Port Saplaya: local layout",
          "url": "https://www.portsaplaya.com/sobre-nosotros.html",
          "note": "Describes the port entrance and the two residential squares."
        }
      ],
      "reviewBy": "2027-02-23",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "ashanti-follow-a-royal-object-through-manhyia": {
    "access": "Use the public Manhyia Palace Museum entrance in Kumasi. Check the museum’s posted schedule and confirm any closure related to ceremonies. Stay within the visitor route and ask before taking photographs.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://manhyiapalacemuseum.org/contact-us/",
      "sources": [
        {
          "title": "Manhyia Palace Museum: visitor FAQ",
          "url": "https://manhyiapalacemuseum.org/contact-us/",
          "note": "The museum distinguishes public gallery entry from the working palace and posts visitor hours."
        },
        {
          "title": "Manhyia Palace Museum: tours",
          "url": "https://manhyiapalacemuseum.org/book-a-tour/",
          "note": "The museum’s admission and visitor tour categories."
        }
      ],
      "reviewBy": "2027-02-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "alboraya-follow-the-carraixet-out-of-the-fields": {
    "access": "Use Alboraya’s Route 3 map. Walk between the huerta and the right bank of the Carraixet. Take the marked bridge and check municipal notices after heavy rain.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.turismoalboraya.es/es/experiencias/huerta/rutas-por-la-huerta/ruta-3-barranco-del-carraixet",
      "sources": [
        {
          "title": "Turismo Alboraya: Carraixet route",
          "url": "https://www.turismoalboraya.es/es/experiencias/huerta/rutas-por-la-huerta/ruta-3-barranco-del-carraixet",
          "note": "Official local walk between the agricultural land and the Carraixet."
        },
        {
          "title": "Turismo Alboraya: the huerta",
          "url": "https://www.turismoalboraya.es/es/descubre/huerta",
          "note": "Explains the landscape and the link to the mouth of the Carraixet."
        }
      ],
      "reviewBy": "2027-02-26",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "ashanti-stamp-an-adinkra-print-at-ntonso": {
    "access": "Confirm a public appointment at the Ntonso visitor centre. Ask which stages of adinkra work you can try, how much time to allow and whether interpretation is available in your language.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://visitghana.com/ntonso-adinkra-cloth-village/",
      "sources": [
        {
          "title": "Ghana Tourism Authority: Ntonso Adinkra Cloth Village",
          "url": "https://visitghana.com/ntonso-adinkra-cloth-village/",
          "note": "Ghana Tourism identifies Ntonso’s adinkra practice and cultural visitor context."
        },
        {
          "title": "This Is Kumasi: Ntonso Adinkra Craft Village",
          "url": "https://thisiskumasi.com/tourist-guide/ntonso-adinkra-craft-village/",
          "note": "Local context, symbols and the village as a place to see the craft."
        }
      ],
      "reviewBy": "2027-01-30",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "aswan-follow-the-shade-across-botanical-island": {
    "access": "Check Botanical Island opening and arrange a boat to a public landing. Agree the return and the price before leaving Aswan’s east bank. The garden and the boat ride have separate arrangements.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://sonosoul.gov.eg/single-place.aspx?id=10",
      "sources": [
        {
          "title": "Aswan government visitor portal, Botanical Island",
          "url": "https://sonosoul.gov.eg/single-place.aspx?id=10",
          "note": "Official local visitor listing for the island and the garden."
        },
        {
          "title": "Masrawy interview with Botanical Island’s director",
          "url": "https://www.masrawy.com/news/news_regions/details/2026/11/2/3072681",
          "note": "Recent local corroboration of public visits, planted areas and the garden’s research role."
        }
      ],
      "reviewBy": "2027-01-25",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "aswan-look-for-the-cut-that-stopped-an-obelisk": {
    "access": "Use the public quarry entrance at the Unfinished Obelisk. The ministry lists morning through afternoon access. Check the latest ticket and last-entry details, and allow time for the uneven approach.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://egymonuments.gov.eg/en/monuments/the-unfinished-obelisk/",
      "sources": [
        {
          "title": "Egypt Ministry of Tourism and Antiquities, Unfinished Obelisk",
          "url": "https://egymonuments.gov.eg/en/monuments/the-unfinished-obelisk/",
          "note": "The Egyptian monuments ministry identifies the open quarry, ticket and operating hours."
        },
        {
          "title": "Ministry of Tourism and Antiquities, Aswan visitor guide",
          "url": "https://egymonuments.gov.eg/media/8341/%D9%85%D8%B4%D8%B1%D9%88%D8%B9-%D8%AF%D9%84%D9%8A%D9%84-%D8%A3%D8%B3%D9%88%D8%A7%D9%86-%D8%A5%D9%86%D8%AC%D9%84%D9%8A%D8%B2%D9%8A.pdf#page=12",
          "note": "Government guide putting the northern quarry in Aswan’s archaeological landscape."
        }
      ],
      "reviewBy": "2027-02-24",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "baku-follow-a-carpet-to-its-edges": {
    "access": "Use the Azerbaijan Carpet Museum’s visitor entrance at the waterfront. Check the weekday schedule and last admission. A weaving demonstration depends on the current programme.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://azcarpetmuseum.az/plan-your-visit",
      "sources": [
        {
          "title": "Azerbaijan National Carpet Museum: plan your visit",
          "url": "https://azcarpetmuseum.az/plan-your-visit",
          "note": "Museum public entry and visitor information."
        },
        {
          "title": "Google Arts & Culture: Azerbaijan National Carpet Museum",
          "url": "https://artsandculture.google.com/partner/azerbaijan-carpet-museum",
          "note": "Collection context supplied by the museum."
        }
      ],
      "reviewBy": "2027-02-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "bandung-read-gedung-sate-through-its-model": {
    "access": "At Jalan Diponegoro 22, check the ticket and hours for the Gedung Sate museum before travelling. The Indonesian tourism authority usually lists Tuesday to Sunday until 16:00. The public garden has separate access.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.indonesia.travel/gb/en/travel-ideas/heritage/gedung-sate",
      "sources": [
        {
          "title": "Indonesia Travel: visiting Museum Gedung Sate",
          "url": "https://www.indonesia.travel/gb/en/travel-ideas/heritage/gedung-sate",
          "note": "Visitor information for the building and museum, distinguished from the garden."
        },
        {
          "title": "Jabarprov: Gedung Sate visitor service",
          "url": "https://www.indonesia.travel/id/id/travel-ideas/heritage/gedung-sate",
          "note": "Provincial visitor listing and location."
        }
      ],
      "reviewBy": "2027-02-06",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "bandung-try-batagor-with-the-sauce-on-the-side": {
    "access": "Find a working Bandung batagor counter such as Kingsley on Jalan Veteran. Check its current hours. Ask how it serves the peanut sauce and about ingredients you need to avoid before ordering.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://www.indonesia.travel/gb/en/travel-ideas/culture/oleh-oleh-khas-bandung-yang-tetap-eksis-di-masa-pandemi",
      "sources": [
        {
          "title": "Indonesia Travel: Bandung’s food specialties",
          "url": "https://www.indonesia.travel/gb/en/travel-ideas/culture/oleh-oleh-khas-bandung-yang-tetap-eksis-di-masa-pandemi",
          "note": "The tourism authority describes the local style and the named public food counter."
        },
        {
          "title": "Indonesia Travel: Bandung’s named food counters",
          "url": "https://www.indonesia.travel/uae/ar/travel-ideas/culture/oleh-oleh-khas-bandung-yang-tetap-eksis-di-masa-pandemi",
          "note": "City visitor context for Sundanese food and named venues."
        }
      ],
      "reviewBy": "2027-02-06",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "barbados-ask-what-is-on-the-grill-at-oistins": {
    "access": "Go to Oistins Bay Gardens and ask what came in before ordering at a grill. Friday can be busier. Check Pat’s Place or the stall you choose for its current hours and payment methods.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://www.visitbarbados.org/pats-place",
      "sources": [
        {
          "title": "Visit Barbados: Pat’s Place",
          "url": "https://www.visitbarbados.org/pats-place",
          "note": "Barbados Tourism describes the public fish fry and local stall context."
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
      "reviewBy": "2027-01-29",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "barbados-follow-the-south-coast-at-hastings": {
    "access": "Start from a signed public access in Hastings and follow the coast. Check any diversions on the day. Turn back if works or surf cut off the path.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.visitbarbados.org/richard-haynes-boardwalk",
      "sources": [
        {
          "title": "Visit Barbados: Richard Haynes Boardwalk",
          "url": "https://www.visitbarbados.org/richard-haynes-boardwalk",
          "note": "Destination authority describes the public south-coast boardwalk and its access."
        },
        {
          "title": "Barbados Coastal Zone Management Unit",
          "url": "https://coastal.gov.bb/",
          "note": "Public agency guidance and coastal management context."
        }
      ],
      "reviewBy": "2027-02-12",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "barbados-read-a-prison-yard-at-the-garrison": {
    "access": "Enter the Barbados Museum at the Garrison. The museum lists 09:00 to 17:00 Monday to Saturday. It closes on Sundays and bank holidays. Check hours and galleries before travelling.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://barbmuse.org.bb/Visit",
      "sources": [
        {
          "title": "Barbados Museum & Historical Society: visit",
          "url": "https://barbmuse.org.bb/Visit",
          "note": "Museum operator publishes the Garrison entry and holiday hours."
        },
        {
          "title": "UNESCO: Historic Bridgetown and its Garrison",
          "url": "https://whc.unesco.org/en/list/1376/",
          "note": "World Heritage context for Bridgetown and the Garrison."
        }
      ],
      "reviewBy": "2027-02-18",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "beppu-cook-lunch-over-kannawas-steam": {
    "access": "At Jigoku Mushi Kōbō in Kannawa, give staff time to explain the steam equipment before handling food. The visitor authority lists 10:00 to 19:00 with last orders at 18:00. Ask about place availability and food and equipment charges separately.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://beppu-tourism.com/gourmet/jigokumushikouboukannawa/",
      "sources": [
        {
          "title": "Beppu Tabi: Jigokumushi Kobo Kannawa",
          "url": "https://beppu-tourism.com/gourmet/jigokumushikouboukannawa/",
          "note": "Beppu tourism lists steam cooking, public entry hours and equipment charges."
        },
        {
          "title": "Beppu Tourism, Jigokumushi Kobo",
          "url": "https://beppu-tourism.com/experience/jigokumushikouboukannawa/",
          "note": "The public cooking experience, address and local context."
        }
      ],
      "reviewBy": "2027-02-04",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "beppu-tuck-the-last-strip-into-a-flower-basket": {
    "access": "Book the bamboo centre’s public activity before travelling. It may accept walk-ins when there are places and staff, with confirmed reservations taking priority. Groups still need advance arrangements. Confirm the selected basket and time.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://takezaikudensankaikan.jp/pages/1?b_id=1&detail=1&r_id=621",
      "sources": [
        {
          "title": "Beppu Bamboo Crafts Center, current class notice",
          "url": "https://takezaikudensankaikan.jp/pages/1?b_id=1&detail=1&r_id=621",
          "note": "The centre announces optional walk-ins with reservation priority and advance group booking."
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
      "reviewBy": "2027-02-11",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "bettys-bay-watch-the-penguins-own-the-shore": {
    "access": "Use the CapeNature day visitor route from Porter Road and stay on the penguin colony boardwalk. Check its last entry and any reserve restrictions before travelling. Do not rely on an informal beach approach.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.capenature.co.za/reserves/stony-point-nature-reserve",
      "sources": [
        {
          "title": "CapeNature: Stony Point Nature Reserve",
          "url": "https://www.capenature.co.za/reserves/stony-point-nature-reserve",
          "note": "CapeNature describes the public boardwalk and the protected colony. Check dated access locally."
        },
        {
          "title": "CapeNature: 2026 Stony Point day visitor sheet",
          "url": "https://www.capenature.co.za/uploads/files/Info-Sheet-Day-Visitors-Stony-Point-2026.pdf#page=1",
          "note": "Detailed access, directions and visitor information."
        }
      ],
      "reviewBy": "2027-01-24",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "biarritz-taste-what-the-fish-hall-has-today": {
    "access": "Go to Les Halles before lunch and look at the fish counters before deciding what to order. The city typically lists morning through early afternoon for the covered market. Check hours for the counter you choose.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://www.biarritz.fr/l-agenda/evenement/marches-a-biarritz",
      "sources": [
        {
          "title": "City of Biarritz: markets",
          "url": "https://www.biarritz.fr/l-agenda/evenement/marches-a-biarritz",
          "note": "The city distinguishes the covered market from seasonal outdoor markets."
        },
        {
          "title": "Destination Biarritz: 2026 visitor guide",
          "url": "https://www.destination-biarritz.fr/app/uploads/2026/06/guide-en-poche-fr-en.pdf#page=20",
          "note": "Confirms the upstairs tasting area and the market schedule."
        }
      ],
      "reviewBy": "2027-02-13",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "biarritz-watch-the-coast-change-from-the-light": {
    "access": "Use the lighthouse entrance at Esplanade Élisabeth II. The tourism office lists last entry 30 minutes before closing and holiday closures, including 24 and 25 December and 1 January. Check wind closures and the stairs before buying.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.destination-biarritz.fr/en/patrimoine-culturel/phare-de-biarritz/",
      "sources": [
        {
          "title": "Destination Biarritz: lighthouse admission",
          "url": "https://www.destination-biarritz.fr/en/patrimoine-culturel/phare-de-biarritz/",
          "note": "Official visitor timetable, advance ticket option, holiday exceptions and severe-weather closures."
        },
        {
          "title": "City of Biarritz: wave and submersion alerts",
          "url": "https://www.biarritz.fr/cadre-de-vie-bizi-ingurunea/environnement/vagues-submersion",
          "note": "Explains closure rules for exposed coastal locations."
        }
      ],
      "reviewBy": "2027-01-27",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "bizerte-read-the-vieux-port-from-the-bridge": {
    "access": "Start by the Vieux Port in central Bizerte and follow the open public quays to the bridge. Use the promenade in daylight. Working spaces and boats have separate access.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://discovertunisia.com/decouvrir/de-bizerte-a-dougga",
      "sources": [
        {
          "title": "Discover Tunisia: from Bizerte to Dougga",
          "url": "https://discovertunisia.com/decouvrir/de-bizerte-a-dougga",
          "note": "Tunisia’s destination office identifies the old port and the public town setting."
        },
        {
          "title": "Discover Tunisia visitor brochure: Bizerte and the north",
          "url": "https://brochures.discovertunisia.com/Catalogue_ontt_brochure_generale/img/catalogue-brochure_generale.pdf#page=21",
          "note": "Connects the old harbour with the region covered by the route."
        }
      ],
      "reviewBy": "2027-02-20",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "bordeaux-cite-du-vin-tasting": {
    "access": "Book a named public tasting workshop at the Cité du Vin and check the language and date before paying. General exhibition entry and Via Sensoria have different tickets. Confirm what the session pours.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-11",
      "accessUrl": "https://www.laciteduvin.com/en/workshops",
      "sources": [
        {
          "title": "Cité du Vin tasting workshops",
          "url": "https://www.laciteduvin.com/en/workshops",
          "note": "The venue distinguishes its public workshops and separately priced visitor products."
        },
        {
          "title": "Cité du Vin tasting programme",
          "url": "https://www.laciteduvin.com/fr/ateliers-degustation",
          "note": "Distinguishes introductory tasting from immersive formats."
        }
      ]
    }
  },
  "bordeaux-read-the-concrete-behind-the-projection": {
    "access": "Choose the current projection in Bordeaux’s old submarine base. Open the venue’s week-by-week timetable as well as the exhibition calendar. Confirm last entry and which basins are on the visitor route.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.bassins-lumieres.com/fr/visiter/informations-pratiques/horaires",
      "sources": [
        {
          "title": "Bassins des Lumières hours",
          "url": "https://www.bassins-lumieres.com/fr/visiter/informations-pratiques/horaires",
          "note": "The venue publishes current weekly opening and exhibition-specific arrangements."
        },
        {
          "title": "Bordeaux Tourism, Bassins des Lumières",
          "url": "https://www.bordeaux-tourisme.com/offre/les-bassins-des-lumieres",
          "note": "Describes the converted base and immersive public format."
        }
      ],
      "reviewBy": "2027-02-12",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "bordeaux-taste-the-basin-at-the-capucins": {
    "access": "At Place des Capucins, look for the seafood counter you want before lunch. The market lists opening Tuesday through Sunday and publishes earlier closing on weekdays than on weekends. Ask when the counter starts serving.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://marchedescapucins.com/commercants/chez-jean-mi-huitres-fruits-de-mer-copie/",
      "sources": [
        {
          "title": "Marché des Capucins, Chez Jean-Mi",
          "url": "https://marchedescapucins.com/commercants/chez-jean-mi-huitres-fruits-de-mer-copie/",
          "note": "Market operator identifies the oyster counter and publishes main market hours."
        },
        {
          "title": "Bordeaux Tourism, where to taste oysters",
          "url": "https://www.bordeaux-tourisme.com/deguster-huitres",
          "note": "City visitor guidance on oyster service in the market and the local food context."
        }
      ],
      "reviewBy": "2027-02-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "brasilia-compare-the-two-houses-under-the-domes": {
    "access": "Reserve a public Congress tour and confirm the language and public entrance. The regular calendar restricts weekday visits around sessions. During the recess from 23 December to 1 February, check the separate schedule before you travel.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://www2.congressonacional.leg.br/visite",
      "sources": [
        {
          "title": "Visit the National Congress, public booking",
          "url": "https://www2.congressonacional.leg.br/visite",
          "note": "National Congress publishes public tours, entrance information and the parliamentary recess."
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
      "reviewBy": "2027-01-27",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "brasilia-follow-the-cerrado-out-of-the-open": {
    "access": "At Jardim Botânico de Brasília, use the main gate. The visitor authority lists Tuesday to Sunday until 17:00, last entry 16:30, and closes on 25 December and 1 January. Check trail access before walking into the cerrado.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.jardimbotanico.df.gov.br/espacos-jbb/trilhas",
      "sources": [
        {
          "title": "Jardim Botânico de Brasília, public trails",
          "url": "https://www.jardimbotanico.df.gov.br/espacos-jbb/trilhas",
          "note": "The official trail page describes public paths and visitor limits."
        },
        {
          "title": "Jardim Botânico de Brasília, hours and tickets",
          "url": "https://www.jardimbotanico.df.gov.br/visitacao/horarios-e-ingressos",
          "note": "Current admission times and rules."
        }
      ],
      "reviewBy": "2027-02-20",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "brno-find-the-sky-inside-kravi-hora": {
    "access": "Pick the exact programme at Brno Observatory and Planetarium. Confirm whether it is in Czech or another language. Read the late-arrival and ticket terms before setting off to Kraví hora.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://www.hvezdarna.cz/en/",
      "sources": [
        {
          "title": "Brno Observatory and Planetarium",
          "url": "https://www.hvezdarna.cz/en/",
          "note": "Municipal observatory’s show and direct ticket listings."
        },
        {
          "title": "Brno Observatory programme",
          "url": "https://www.hvezdarna.cz/?type=program",
          "note": "Event details and opening times available by date."
        }
      ],
      "reviewBy": "2027-01-30",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "brno-read-the-arches-in-the-water-tanks": {
    "access": "Choose the Žlutý kopec water tanks ticket. Check the Christmas timetable, last entry and which tanks it covers. Book a guided format separately if you want interpretation.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://vodojemybrno.cz/en/tickets/",
      "sources": [
        {
          "title": "Yellow Hill ticket and entry information",
          "url": "https://vodojemybrno.cz/en/tickets/",
          "note": "Visitor tickets, advance tour rules, current entry hours and Christmas exceptions."
        },
        {
          "title": "Brno’s Yellow Hill Water Tanks",
          "url": "https://vodojemybrno.cz/en/",
          "note": "Description and dates of the three reservoirs."
        }
      ],
      "reviewBy": "2027-02-06",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "bucharest-hear-the-hall-after-the-first-note": {
    "access": "Select an Athenaeum concert from the George Enescu Philharmonic. Verify the hall, date and seating on the programme. General access to the building and a concert ticket are separate visits.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://filarmonicaenescu.ro/ro/eveniment/muzica",
      "sources": [
        {
          "title": "George Enescu Philharmonic: music calendar",
          "url": "https://filarmonicaenescu.ro/ro/eveniment/muzica",
          "note": "The orchestra lists the venue and concerts with public booking."
        },
        {
          "title": "Philharmonic: history of the Athenaeum",
          "url": "https://filarmonicaenescu.ro/ro/istoric-ateneul-roman",
          "note": "Describes the hall, its construction and the organ."
        }
      ],
      "reviewBy": "2027-02-05",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "bucharest-read-the-house-inside-the-museum": {
    "access": "Use Șoseaua Kiseleff 3 for the Romanian Peasant Museum. For the permanent collection, the museum lists scheduled admissions Wednesday to Sunday, from 10:00 to the last slot at 16:00. Choose the exact time before paying.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.mntr.ro/viziteaz%C4%83",
      "sources": [
        {
          "title": "Muzeul Național al Țăranului Român: visit",
          "url": "https://www.mntr.ro/viziteaz%C4%83",
          "note": "The museum specifies five permanent exhibition entry times and access days."
        },
        {
          "title": "Museum reopening notice",
          "url": "https://www.mntr.ro/w/redeschidem-etajul-expozi%C8%9Biei-permanente",
          "note": "Names the renewed permanent upstairs rooms and explains the exhibition’s approach."
        }
      ],
      "reviewBy": "2027-02-12",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "bucharest-therme-palm": {
    "access": "Select The Palm on Therme’s booking site and choose an entry window. Check any age conditions and which zone or extras your ticket covers. Use the venue’s current hours for the date.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-10",
      "accessUrl": "https://www.therme.ro/intrebari-frecvente",
      "sources": [
        {
          "title": "Primary rules and zone boundaries",
          "url": "https://www.therme.ro/intrebari-frecvente",
          "note": "Operator’s admission descriptions and The Palm ticket route."
        },
        {
          "title": "Primary tickets, current operations and photographs",
          "url": "https://www.therme.ro/",
          "note": "Primary tickets, current operations and photographs."
        }
      ]
    }
  },
  "buenos-aires-malba-art": {
    "access": "Reserve the main Malba museum ticket in Buenos Aires. On Wednesdays the museum opens at 11:00, other open days at noon, and Tuesdays are closed. Check the temporary exhibitions and the separate Malba Cine programme.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-20",
      "accessUrl": "https://malba.org.ar/visitar/",
      "sources": [
        {
          "title": "MALBA visitor information",
          "url": "https://malba.org.ar/visitar/",
          "note": "Published visiting days, start times and exhibitions with standard admission."
        },
        {
          "title": "Malba collection",
          "url": "https://malba.org.ar/coleccion/",
          "note": "Collection context, separate from the current display."
        }
      ]
    }
  },
  "busan-read-the-wire-factory-at-f1963": {
    "access": "Visit F1963 from Mangmi and begin in the public former factory spaces. The Busan visitor authority lists longer site hours than some individual galleries or shops. Check the particular exhibition before travelling.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.visitbusan.net/index.do?lang_cd=en&menuCd=DOM_000000301001001000&uc_seq=372",
      "sources": [
        {
          "title": "Visit Busan, F1963",
          "url": "https://www.visitbusan.net/index.do?lang_cd=en&menuCd=DOM_000000301001001000&uc_seq=372",
          "note": "Busan’s official visitor page gives the former factory route, transit and separate business hours."
        },
        {
          "title": "Busan municipal account of F1963",
          "url": "https://www.busan.go.kr/news/storyreport/view?dataNo=59763",
          "note": "History of wire production, Sori Trail and public reuse."
        }
      ],
      "reviewBy": "2027-02-06",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "cambridge-move-the-cursor-on-an-old-screen": {
    "access": "Use Rene Court off Coldhams Road. The Centre for Computing History publishes different term-time and holiday hours and closes 25 to 27 December. Check the exact date for last entry. Events have separate tickets.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.computinghistory.org.uk/pages/28568/Visit/",
      "sources": [
        {
          "title": "Centre for Computing History, visitor information",
          "url": "https://www.computinghistory.org.uk/pages/28568/Visit/",
          "note": "Museum access page lists term, Christmas and January opening hours."
        },
        {
          "title": "University of Cambridge Museums, computing centre",
          "url": "https://www.museums.cam.ac.uk/museums/centre-computing-history",
          "note": "Local institutional context and visitor collection."
        }
      ],
      "reviewBy": "2027-01-30",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "cambridge-see-the-backs-from-river-height": {
    "access": "Book a chauffeured shared College Backs punt and use the departure station on your ticket. Check river conditions and time to arrive. Grantchester and private punts use different bookings.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://www.scudamores.com/chauffeured-punt-tours",
      "sources": [
        {
          "title": "Scudamore’s punt tours",
          "url": "https://www.scudamores.com/chauffeured-punt-tours",
          "note": "The operator distinguishes the College Backs route from Grantchester and private trips."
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
      "reviewBy": "2027-02-10",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "clare-compare-the-hearths-at-bunratty": {
    "access": "Use the public Bunratty Castle and Folk Park ticket for the buildings on the route. The operator lists last entry at 16:30 and closures from 24 to 26 December. Check which individual rooms are open.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.bunrattycastle.ie/plan-your-visit/",
      "sources": [
        {
          "title": "Bunratty Castle and Folk Park: plan your visit",
          "url": "https://www.bunrattycastle.ie/plan-your-visit/",
          "note": "Operator specifies public route, last entry and Christmas closure."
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
      "reviewBy": "2027-02-18",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "clare-read-the-burren-between-the-cracks": {
    "access": "Choose a marked Burren National Park trail. Use the park’s route map around Gortlecka and check the seasonal shuttle from Corofin before relying on it. Wear footwear that fits the stony surface and shorten the walk if weather turns.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.nationalparks.ie/burren/things-to-do/",
      "sources": [
        {
          "title": "Burren National Park: waymarked trails",
          "url": "https://www.nationalparks.ie/burren/things-to-do/",
          "note": "National park source gives the waymarked paths, visitor access and tour options."
        },
        {
          "title": "The Burren Centre: national park trails",
          "url": "https://burren.ie/places/burren-national-park-trails/",
          "note": "Local visitor information for the P1 starting area and White Route."
        }
      ],
      "reviewBy": "2027-01-25",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "colome-james-turrell-light": {
    "access": "Confirm the public James Turrell Museum visit directly with Bodega Colomé before travelling. Ask for the entry time and route, and verify any distance or road conditions separately.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-05",
      "accessUrl": "https://bodegacolome.com/en/homepage/",
      "sources": [
        {
          "title": "Current primary day-visitor and museum invitation",
          "url": "https://bodegacolome.com/en/homepage/",
          "note": "The estate describes public reservations and separately bookable museum visits."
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
    }
  },
  "cook-lima-beyond-the-ceviche": {
    "access": "Select Peruvian Classics at SkyKitchen in Miraflores. Confirm the party size and address, and check the shown 2027 rate before paying. Any market tour or transport would need its own arrangement. No EA reservation is implied.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-04",
      "accessUrl": "https://skykitchen.pe/",
      "sources": [
        {
          "title": "SkyKitchen: classes and menus",
          "url": "https://skykitchen.pe/",
          "note": "The cooking school lists class formats, separate products and prices for 2027."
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
    }
  },
  "delft-find-the-lean-in-the-oude-kerk": {
    "access": "Enter the Oude Kerk at Heilige Geestkerkhof 25. Check the public hours before going. The usual visitor closure is Sunday and winter hours are shorter. The Nieuwe Kerk has separate access conditions.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.oudeennieuwekerkdelft.nl/en",
      "sources": [
        {
          "title": "Oude and Nieuwe Kerk Delft",
          "url": "https://www.oudeennieuwekerkdelft.nl/en",
          "note": "Joint church visitor site identifies the old church, entry and relevant hours."
        },
        {
          "title": "Delft visitor office, Oude Kerk",
          "url": "https://www.indelft.nl/en/locations/4194326291/old-church",
          "note": "Tower, Vermeer’s burial, public entrance and winter schedule."
        }
      ],
      "reviewBy": "2027-02-16",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "delft-follow-the-light-in-vermeers-rooms": {
    "access": "Use ordinary admission to Vermeer Centrum Delft at the door or online. There is no timeticket for the standard visit. The venue lists 10:00 to 17:00 daily except 25 December.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.vermeerdelft.nl/en/opening-hours",
      "sources": [
        {
          "title": "Vermeer Centrum, plan your visit",
          "url": "https://www.vermeerdelft.nl/en/opening-hours",
          "note": "The visitor FAQ confirms admission, no timeslot, opening hours and Christmas closure."
        },
        {
          "title": "Vermeer Centrum, permanent exhibition",
          "url": "https://www.vermeerdelft.nl/en/permanent-exhibition",
          "note": "Exhibition layout and the focus on Vermeer’s studio and paintings."
        }
      ],
      "reviewBy": "2027-02-19",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "des-moines-decide-where-the-capitol-dome-begins": {
    "access": "Choose one of Iowa’s free guided Capitol tours Monday to Saturday. Check the visitor entrance and tour time. The legislature also lists self-guided access and separate holiday hours.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://www.legis.iowa.gov/resources/tourCapitol",
      "sources": [
        {
          "title": "Iowa Legislature: Capitol tours and resources",
          "url": "https://www.legis.iowa.gov/resources/tourCapitol",
          "note": "Legislature visitor page confirms free tours, weekdays and visitor arrangements."
        },
        {
          "title": "Iowa Legislature: preserving Iowa’s Capitol",
          "url": "https://www.legis.iowa.gov/docs/publications/SD/1521956.pdf",
          "note": "Legislative publication on the building and its preservation."
        }
      ],
      "reviewBy": "2027-02-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "des-moines-follow-food-science-into-an-old-library": {
    "access": "Check the Tuesday Open House at the Hall of Laureates on Locust Street. The operator lists no Open House on 22 or 29 December. The guided formats have separate reservations.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.halloflaureates.org/en/tour/public_tours/",
      "sources": [
        {
          "title": "World Food Prize Hall of Laureates: public visits",
          "url": "https://www.halloflaureates.org/en/tour/public_tours/",
          "note": "Public open-house schedule, guided formats and dated holiday exceptions."
        },
        {
          "title": "Hall of Laureates: the building and public programme",
          "url": "https://www.halloflaureates.org/",
          "note": "Documents the former library, the restoration and public information."
        }
      ],
      "reviewBy": "2027-01-27",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "draw-with-wax-in-kampong-gelam": {
    "access": "Reserve the OZEL batik workshop for Kampong Gelam in advance. The studio recommends booking at least a week ahead. Confirm the teaching language and how you collect the piece. EA does not book or receive commission.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-09",
      "accessUrl": "https://ozel.com.sg/pages/batik-tulis-workshop",
      "sources": [
        {
          "title": "OZEL SG: Batik Tulis Workshop",
          "url": "https://ozel.com.sg/pages/batik-tulis-workshop",
          "note": "Studio’s current public batik workshop and recommended reservation lead time."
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
    }
  },
  "dubrovnik-compare-a-ships-tools-at-st-john": {
    "access": "Use the Maritime Museum entrance at Fort St John. From November through March it lists 09:00 to 16:00, closed Wednesdays. Check holiday exceptions for this building.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.dumus.hr/en/maritime-museum/",
      "sources": [
        {
          "title": "Dubrovnik Museums, Maritime Museum",
          "url": "https://www.dumus.hr/en/maritime-museum/",
          "note": "The Maritime Museum page identifies the collection and Fort St John location."
        },
        {
          "title": "Dubrovnik Museums, Maritime Museum collections",
          "url": "https://www.dumus.hr/en/maritime-museum/collections/",
          "note": "Related collections of models, ship equipment and instruments."
        },
        {
          "title": "Dubrovnik Museums, opening hours",
          "url": "https://www.dumus.hr/en/opening-hours",
          "note": "Dubrovnik Museums’ separate winter hours and Wednesday closure for the Maritime Museum."
        }
      ],
      "reviewBy": "2027-02-17",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "dubrovnik-find-the-grain-holes-at-rupe": {
    "access": "Use the Rupe entrance for the Ethnographic Museum. The old grain storage survives in the ground floor. Check the museum’s Tuesday closure and holiday hours before making a special trip.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://dumus.hr/en/ethnographic-museum/about-museum",
      "sources": [
        {
          "title": "Dubrovnik Museums, Ethnographic Museum",
          "url": "https://dumus.hr/en/ethnographic-museum/about-museum",
          "note": "Museum identifies the in-situ grain storage and public ticket information."
        },
        {
          "title": "Dubrovnik Museums, opening hours",
          "url": "https://www.dumus.hr/en/opening-hours",
          "note": "Current seasonal and holiday public access."
        }
      ],
      "reviewBy": "2027-02-17",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "dundee-find-the-waterline-in-a-design-museum": {
    "access": "Visit V&A Dundee at 1 Riverside Esplanade for the Scottish Design Galleries. The museum usually opens 10:00 to 17:00. It closes 25 and 26 December and 1 January. The architecture tour has separate arrangements.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.vam.ac.uk/dundee/visit",
      "sources": [
        {
          "title": "V&A Dundee: Plan a visit",
          "url": "https://www.vam.ac.uk/dundee/visit",
          "note": "Museum visitor information includes the festive closures and public route."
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
      "reviewBy": "2027-02-19",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "dundee-look-for-the-ice-in-discoverys-timbers": {
    "access": "Use Discovery Point’s first-party ticket page. Check its holiday opening and whether the RRS Discovery route includes the spaces you want. Ship conservation can change the decks visitors can enter.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.dundeeheritagetrust.co.uk/attraction/discovery-point/",
      "sources": [
        {
          "title": "Dundee Heritage Trust: Discovery Point",
          "url": "https://www.dundeeheritagetrust.co.uk/attraction/discovery-point/",
          "note": "Visitor centre and ship ticket page with separate conservation and holiday notices."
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
      "reviewBy": "2027-02-07",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "dunedin-find-a-train-on-the-station-floor": {
    "access": "Start at the public station entrance from Anzac Square. Check the station building’s own hours. Railway departures and bookings do not determine when you can enter the hall.",
    "guideReview": {
      "scope": "public_observation",
      "accessUrl": "https://dunedinrailwaystation.co.nz/about/contact-us",
      "sources": [
        {
          "title": "Dunedin Railway Station visitor information",
          "url": "https://dunedinrailwaystation.co.nz/about/contact-us",
          "note": "Station visitor information and access distinguished from rail services."
        },
        {
          "title": "Dunedin Railway Station description",
          "url": "https://exploredunedin.nz/dunedin-railway-station/",
          "note": "Identifies the decorated booking hall and tilework."
        }
      ],
      "reviewBy": "2027-02-19",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "fez-follow-the-water-into-jnan-sbil": {
    "access": "Walk to a signed public entrance to Jnan Sbil and confirm the park hours at the gate. The gardens can be visited separately from any tour of the medina. Allow room in the day to arrive while the garden is open.",
    "guideReview": {
      "scope": "public_observation",
      "accessUrl": "https://fm6e.org/en/programme/jnane-sbil/",
      "sources": [
        {
          "title": "Mohammed VI Foundation, Jnan Sbil restoration",
          "url": "https://fm6e.org/en/programme/jnane-sbil/",
          "note": "The foundation describes the restored public garden and water system."
        },
        {
          "title": "Morocco Museum, Jnan Sbil visitor listing",
          "url": "https://www.moroccomuseum.com/en/sites/jardin-jnan-sbil-fes",
          "note": "Public access and advice to confirm opening locally."
        }
      ],
      "reviewBy": "2027-01-30",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "fold-the-pastry-before-the-first-bite": {
    "access": "Book Cooking Lisbon’s Pastéis de Nata Experience at Rua Bernardim Ribeiro 9. The studio lists a two-adult minimum for the group to run. Confirm dietary needs and the booking before travelling. No EA booking or provider partnership is implied.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-06",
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
          "note": "Class length, minimum group size and dated ticket path."
        }
      ]
    },
    "duration": "The school lists about an hour and a half for the class."
  },
  "follow-a-record-from-room-to-groove-in-kingston": {
    "access": "Use the Tuff Gong visitor booking for Making of the Music and meet at 220 Marcus Garvey Drive. Tours run Monday to Saturday outside listed holidays. Check the time and studio route in your confirmation. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-04",
      "accessUrl": "https://www.bobmarleymuseum.com/tuff-gong-studio-tour/",
      "sources": [
        {
          "title": "Bob Marley Museum: Tuff Gong tour",
          "url": "https://www.bobmarleymuseum.com/tuff-gong-studio-tour/",
          "note": "The museum distinguishes Tuff Gong from Hope Road and publishes separate tours and days."
        },
        {
          "title": "Tuff Gong: history and location",
          "url": "https://tuffgong.com/",
          "note": "Current Marcus Garvey Drive facility and distinction from the museum."
        }
      ]
    }
  },
  "follow-the-fizz-through-a-working-factory": {
    "access": "Pick a confirmed Brooklyn Seltzer Museum slot on Hemlock Street in Cypress Hills. Check the date’s meeting time rather than assuming a Friday place. General admission and a group booking are separate. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-05",
      "accessUrl": "https://brooklynseltzermuseum.org/plan-your-visit/",
      "sources": [
        {
          "title": "Brooklyn Seltzer Museum: plan your visit",
          "url": "https://brooklynseltzermuseum.org/plan-your-visit/",
          "note": "Museum ticket FAQ and live public session booking."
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
    }
  },
  "gaia-start-with-the-fishing-gear-in-afurada": {
    "access": "Use the public Centro Interpretativo do Património da Afurada on Rua António dos Santos. Confirm any midday break before walking over. The gallery and riverfront can be visited independently.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://parquebiologico.pt/centro-interpretativo-do-patrimonio-da-afurada/",
      "sources": [
        {
          "title": "Parque Biológico de Gaia: Afurada centre",
          "url": "https://parquebiologico.pt/centro-interpretativo-do-patrimonio-da-afurada/",
          "note": "Municipal operator’s visitor page identifies the heritage centre and opening."
        },
        {
          "title": "iPorto: Afurada heritage centre",
          "url": "https://iporto.amp.pt/en/equipamentos/afuradas-heritage-interpretation-centre/",
          "note": "Metropolitan listing, address and local heritage context."
        }
      ],
      "reviewBy": "2027-02-02",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "garden-route-find-a-flower-built-for-visitors": {
    "access": "Enter the Garden Route Botanical Garden at 49 Caledon Street in George. Check the gate schedule and fee for the date. Give yourself time to look at the plants along the public paths rather than trying to cover every section.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://botanicalgarden.org.za/",
      "sources": [
        {
          "title": "Garden Route Botanical Garden",
          "url": "https://botanicalgarden.org.za/",
          "note": "The garden identifies public gate times, fees and visitor path guidance."
        },
        {
          "title": "George Municipality: public gardens",
          "url": "https://www.george.gov.za/community-services-2/parks-recreation/#botanical-gardens",
          "note": "Confirms the garden location on municipal land and links to the operator."
        }
      ],
      "reviewBy": "2027-02-18",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "garden-route-follow-the-wheels-under-a-steam-engine": {
    "access": "Use the railway museum entrance at 2 Mission Street in George. Check the shorter Saturday hours and the holiday notice before travelling. Ask which locomotives and carriages are accessible.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://visitgeorge.co.za/directory/transnet-transport-museum/",
      "sources": [
        {
          "title": "Visit George: Transnet Transport Museum",
          "url": "https://visitgeorge.co.za/directory/transnet-transport-museum/",
          "note": "Municipal tourism’s visitor listing identifies the site, regular hours and different Saturday schedule."
        },
        {
          "title": "Visit George activity guide: Museums",
          "url": "https://visitgeorge.co.za/wp-content/uploads/2026/10/GT-Guide-George-Activities.pdf#page=4",
          "note": "Current printed hours and facilities for the museum."
        }
      ],
      "reviewBy": "2027-02-16",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "george-town-find-materials-at-hin-bus-depot": {
    "access": "Start at 31A Jalan Gurdwara. Check Hin Bus Depot’s current market calendar. The outlets and exhibition spaces set their own hours, so choose a named market or workshop before travelling for it.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://hinbusdepot.com/visitor-guide",
      "sources": [
        {
          "title": "Hin Bus Depot visitor guide",
          "url": "https://hinbusdepot.com/visitor-guide",
          "note": "The venue posts the opening calendar and explains separate hours for outlets."
        },
        {
          "title": "Tourism Malaysia, George Town",
          "url": "https://www.malaysia.travel/explore/unravelling-the-rich-history-and-modern-charms-of-georgetown",
          "note": "Historic depot reuse and the active arts and maker community."
        }
      ],
      "reviewBy": "2027-01-31",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "girona-follow-light-into-a-moving-picture": {
    "access": "Enter the Cinema Museum from Carrer de la Sèquia. Outside July and August it usually closes Monday. Check reduced Sunday and holiday hours and arrive before last entry.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://museudelcinema.girona.cat/cat/museu_info.php",
      "sources": [
        {
          "title": "Museu del Cinema: visiting hours and tickets",
          "url": "https://museudelcinema.girona.cat/cat/museu_info.php",
          "note": "The municipal museum lists entry hours, admission and visitor access."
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
      "reviewBy": "2027-02-18",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "girona-follow-water-through-the-hortes": {
    "access": "Use Girona’s published Hortes de Santa Eugènia itinerary. Follow the marked paths beside the canals in daylight and take the posted bypass if work or high water affects part of the route.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://web.girona.cat/sostur/hortes/itinerari",
      "sources": [
        {
          "title": "Girona city: Hortes de Santa Eugènia and Deveses de Salt",
          "url": "https://web.girona.cat/sostur/hortes/itinerari",
          "note": "The municipal walking itinerary identifies the irrigation landscape and its marked route."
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
      "reviewBy": "2027-01-26",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "give-a-prague-marionette-its-first-movement": {
    "access": "Reserve the small-marionette workshop with Marionety Truhlář at least two working days ahead. Confirm the location and teaching language in the reply. The studio lists a format for adults and children six and up.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-15",
      "accessUrl": "https://www.marionety.com/small-marionette-workshop/",
      "sources": [
        {
          "title": "Marionety Truhlář: small-marionette workshop",
          "url": "https://www.marionety.com/small-marionette-workshop/",
          "note": "Public workshop with age guidance, group-dependent duration and a reservation lead time."
        },
        {
          "title": "Prague City Tourism: Truhlář Marionettes",
          "url": "https://prague.eu/en/objevujte/truhlar-marionettes/",
          "note": "City-tourism corroboration, Boleslavská 11 and appointment-only access."
        }
      ]
    },
    "duration": "The studio estimates three to four hours, depending on group size."
  },
  "grasse-look-for-fragonard-in-the-cathedral": {
    "access": "Check the parish’s cathedral hours before setting out. If a service limits public access, follow the parish’s guidance and return after it if the doors reopen.",
    "guideReview": {
      "scope": "public_observation",
      "accessUrl": "https://paroissegrasse.fr/wa_res/files/Horaires_eglises_Grasse_06-2026.pdf?t=b9d168be_0a1f_4017_9ca9_06efa4ea8855#page=1",
      "sources": [
        {
          "title": "Parish of Grasse, church hours",
          "url": "https://paroissegrasse.fr/wa_res/files/Horaires_eglises_Grasse_06-2026.pdf?t=b9d168be_0a1f_4017_9ca9_06efa4ea8855#page=1",
          "note": "The parish publishes the cathedral calendar and service times."
        },
        {
          "title": "Regional visitor authority, Notre-Dame-du-Puy",
          "url": "https://provence-alpes-cotedazur.com/que-faire/culture-et-patrimoine/lieux/cathedrale-notre-dame-du-puy-de-grasse-grasse-fr-2856142/",
          "note": "Inventory and local context for Fragonard’s painting in the cathedral."
        }
      ],
      "reviewBy": "2027-01-25",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "grasse-read-a-provence-table-through-ceramics": {
    "access": "Visit the Musée d’Art et d’Histoire de Provence at 2 rue Mirabeau. Confirm your opening date and any Monday closure with the city. The Villa Jean-Honoré Fragonard has a separate route.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.ville-grasse.fr/contacts/musee-dart-et-dhistoire-de-provence/",
      "sources": [
        {
          "title": "City of Grasse museum visitor information",
          "url": "https://www.ville-grasse.fr/contacts/musee-dart-et-dhistoire-de-provence/",
          "note": "Municipal visitor information establishes the building, hours by season and ticket arrangements."
        },
        {
          "title": "Musées de Grasse, practical information",
          "url": "https://musees.paysdegrasse.fr/infos-pratiques",
          "note": "Current museum visits and exhibition information in Grasse."
        }
      ],
      "reviewBy": "2027-02-08",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "healesville-four-pillars-distillery-tour": {
    "access": "Book a named Four Pillars tour at Healesville and check the age conditions for your party. The distillery also lists tastings and workshops with different entry terms and drink inclusions.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-05",
      "accessUrl": "https://fourpillarsgin.com/pages/distillery-events",
      "sources": [
        {
          "title": "Four Pillars Distillery visitor information",
          "url": "https://fourpillarsgin.com/pages/distillery-events",
          "note": "The operator gives public visitor booking options for the distillery, tastings and workshops."
        },
        {
          "title": "Four Pillars distillery",
          "url": "https://fourpillarsgin.com/pages/distillery",
          "note": "Distillery and visitor context."
        }
      ]
    }
  },
  "hear-the-band-without-a-screen-between-you": {
    "access": "Choose a timed Preservation Hall set and follow its entry instructions. The hall entrance is at 726 Saint Peter Street and the pre-show café uses 730. Check arrival and seating for your ticket.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-18",
      "accessUrl": "https://www.preservationhall.com/calendar/",
      "sources": [
        {
          "title": "Preservation Hall: live calendar",
          "url": "https://www.preservationhall.com/calendar/",
          "note": "The venue’s schedule, dated show tickets and programme information."
        },
        {
          "title": "Preservation Hall: visitor questions",
          "url": "https://www.preservationhall.com/faq/",
          "note": "Venue FAQ gives the current primary entrance at 726 Saint Peter Street and distinguishes the café at number 730."
        }
      ]
    }
  },
  "hoi-an-follow-the-light-through-tan-ky": {
    "access": "Enter the Tấn Ký house from 101 Nguyễn Thái Học. Check the Old Town ticket that covers your route and the house’s opening. If the river is high, ask about pedestrian diversions before going.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://danangfantasticity.com/en/kien-truc/nha-co-tan-ky",
      "sources": [
        {
          "title": "Đà Nẵng Tourism: Tấn Ký Old House",
          "url": "https://danangfantasticity.com/en/kien-truc/nha-co-tan-ky",
          "note": "Da Nang’s tourism authority identifies the house and public location in the Old Town."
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
      "reviewBy": "2027-02-10",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "hoi-an-taste-cao-lau-for-the-noodles-first": {
    "access": "Enter Hội An’s market from Trần Phú Street. Check whether Bà Bé has cao lầu the day you visit. Thanh on Thái Phiên is another public counter documented by the municipal heritage centre.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://hoianheritage.net/uploads/download/phieu_kiem_ke_nghe_cao_lau.pdf#page=8",
      "sources": [
        {
          "title": "Hội An municipal heritage inventory: cao lầu",
          "url": "https://hoianheritage.net/uploads/download/phieu_kiem_ke_nghe_cao_lau.pdf#page=8",
          "note": "The heritage inventory documents cao lầu and the public market context."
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
      "reviewBy": "2027-02-05",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "istria-follow-a-herbal-brandy-through-buzet": {
    "access": "Arrange a visit with Aura at its Buzet distillery. Confirm the time and what the sampling includes. Ask about a non-alcoholic option and treat a hands-on gin activity as a separate booking.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://aura.hr/en/distillery",
      "sources": [
        {
          "title": "Aura Distillery, public tours and tastings",
          "url": "https://aura.hr/en/distillery",
          "note": "The distillery describes the Buzet site, public enquiry route and different visit products."
        },
        {
          "title": "Istria Tourism, gourmet addresses",
          "url": "https://www.istra.hr/en/gourmet/gourmet-spots",
          "note": "Independent location and regional food and drink context for Aura."
        }
      ],
      "reviewBy": "2027-02-10",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "istria-read-a-letter-between-roc-and-hum": {
    "access": "Begin on the public street at Roč. Use Buzet’s visitor guide to find the letter, stone and inscriptions, then continue towards Hum if the road is open. Leave enough daylight for both stops.",
    "guideReview": {
      "scope": "public_observation",
      "accessUrl": "https://tz-buzet.hr/en/culture/glagolitic-script/glagolitic-lane",
      "sources": [
        {
          "title": "Buzet Tourist Board, Glagolitic Lane",
          "url": "https://tz-buzet.hr/en/culture/glagolitic-script/glagolitic-lane",
          "note": "Buzet’s local tourism source gives public Glagolitic Lane stops and the inscriptions along the route."
        },
        {
          "title": "City of Buzet, heritage of Buzet and its surroundings",
          "url": "https://www.buzet.hr/buzet/buzet-i-buzestina",
          "note": "Public route between Roč and Hum, designers and origin of the monument project."
        }
      ],
      "reviewBy": "2027-02-14",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "jaipur-break-open-a-pyaaz-kachori": {
    "access": "Choose Rawat’s B9 Station Road shop near Sindhi Camp. Check the counter’s hours and whether pyaaz kachori is available before making a special trip.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://rawatmisthanbhandar.in/contact.html",
      "sources": [
        {
          "title": "Rawat Misthan Bhandar shop information",
          "url": "https://rawatmisthanbhandar.in/contact.html",
          "note": "Bakery’s own branch identifies the Jaipur shop and public counter."
        },
        {
          "title": "Rawat Mishthan Bhandar Sindhi Camp listing",
          "url": "https://magicpin.in/Jaipur/Sindhi-Camp/Restaurant/Rawat-Mishthan-Bhandar/store/1c284",
          "note": "Current menu listing names the pyaaz kachori and identifies the branch."
        }
      ],
      "reviewBy": "2027-02-03",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "jeju-arte-immersive-nature": {
    "access": "Choose the Jeju branch in Aewol and check the operating hours on the official site. The tea product uses a separate ticket. Check the current rooms and whether the experience suits you.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-11",
      "accessUrl": "https://artemuseum.com/JEJU",
      "sources": [
        {
          "title": "Primary exact branch and access",
          "url": "https://artemuseum.com/JEJU",
          "note": "The operator identifies the Jeju venue, public admission and the optional tea experience."
        },
        {
          "title": "National tourism context and documentary photographs",
          "url": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=113116",
          "note": "National tourism context and documentary photographs."
        }
      ]
    }
  },
  "jeju-follow-the-black-shore-at-handam": {
    "access": "Walk from Handam in the direction of Gwakji on the coastal path. Check wind and any local route closure first. Stay on open public paths along the shore.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.visitjeju.net/en/detail/view?contentsid=CNTS_000000000020159&menuId=DOM_000001817000000005",
      "sources": [
        {
          "title": "VisitJeju: Handam Coastal Trail",
          "url": "https://www.visitjeju.net/en/detail/view?contentsid=CNTS_000000000020159&menuId=DOM_000001817000000005",
          "note": "Jeju’s visitor authority identifies the Handam coastal route and the link to Gwakji."
        },
        {
          "title": "Korea Tourism Organization: Handam Coastal Trail",
          "url": "https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=113111",
          "note": "Public access context and route from Aewol to Gwakji."
        }
      ],
      "reviewBy": "2027-02-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "jeju-taste-abalone-porridge-in-aewol": {
    "access": "Use the Aewol branch at 24-3 Aewol-ro 1-gil. Check last orders and ask for the abalone porridge before choosing from the other seafood dishes.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://www.visitjeju.net/en/detail/view?contentsid=CNTS_200000000012632",
      "sources": [
        {
          "title": "VisitJeju: Aewol Eunhye Jeonbok",
          "url": "https://www.visitjeju.net/en/detail/view?contentsid=CNTS_200000000012632",
          "note": "Jeju’s tourism board names the Aewol restaurant and its abalone cooking."
        },
        {
          "title": "Korea Tourism Organization: Aewol food and coast",
          "url": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=182523",
          "note": "Independently names the branch, abalone porridge and the nearby trail entrance."
        }
      ],
      "reviewBy": "2027-02-06",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "jerez-listen-for-the-answer-at-a-tabanco": {
    "access": "Check El Pasaje’s calendar for a named flamenco set. Ask the venue about a table if you are on your own. A place at the bar depends on the evening’s room capacity.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://tabancoelpasaje.com/en/faq/",
      "sources": [
        {
          "title": "Tabanco El Pasaje: public access",
          "url": "https://tabancoelpasaje.com/en/faq/",
          "note": "The tabanco publishes public sets and booking options for the room."
        },
        {
          "title": "Tabanco El Pasaje: calendar",
          "url": "https://tabancoelpasaje.com/espectaculos/navidad-flamenca/",
          "note": "Shows how special occasions may change the regular offering."
        }
      ],
      "reviewBy": "2027-02-09",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "jerez-watch-the-city-move-in-a-dark-room": {
    "access": "At the Alcázar in Jerez, ask for a Cámara Oscura time and any combined admission. Public sessions are guided. Groups should book ahead. Check the language at the entrance.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://www.jerez.es/webs-municipales/conjunto-monumental-del-alcazar/camara-oscura",
      "sources": [
        {
          "title": "Ayuntamiento de Jerez: Cámara Oscura",
          "url": "https://www.jerez.es/webs-municipales/conjunto-monumental-del-alcazar/camara-oscura",
          "note": "The city confirms a guided presentation and approximate duration."
        },
        {
          "title": "Ayuntamiento de Jerez: hours",
          "url": "https://www.jerez.es/webs-municipales/conjunto-monumental-del-alcazar/informacion/horarios",
          "note": "Current Alcázar schedule and seasonal exceptions."
        }
      ],
      "reviewBy": "2027-02-10",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    },
    "duration": "Allow about 20 minutes for the camera session."
  },
  "johannesburg-buy-in-season-at-victoria-yards": {
    "access": "Check Victoria Yards’ garden and precinct hours separately at 16 Viljoen Street. Ask the office what produce is available. The listed first-Sunday market is separate and skips January.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://www.victoriayards.co.za/",
      "sources": [
        {
          "title": "Victoria Yards, public access and urban farming",
          "url": "https://www.victoriayards.co.za/",
          "note": "The precinct publishes public market schedule and opening information."
        },
        {
          "title": "Victoria Yards, history of the site",
          "url": "https://www.victoriayards.co.za/about",
          "note": "Industrial history and current mix of on-site activities."
        }
      ],
      "reviewBy": "2027-01-30",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "johannesburg-hear-a-live-voice-in-newtown": {
    "access": "Select a dated performance at the Market Theatre in Newtown. Confirm the room, language and age guidance. Use the event’s booking and ticket instructions for that night.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://markettheatre.co.za/",
      "sources": [
        {
          "title": "Market Theatre, current programme",
          "url": "https://markettheatre.co.za/",
          "note": "The theatre runs public event listings with individual booking information."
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
      "reviewBy": "2027-02-07",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "find-a-place-through-its-scent": {
    "access": "Check Kunjyukan’s public hours before visiting the incense galleries in Kyoto. Koh-labo has general admission at no charge. Factory tours and workshops are separate and may require reservations. EA does not handle bookings or receive commission.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-13",
      "accessUrl": "https://kunjyukan.jp/english/facilities/koh-labo.html",
      "sources": [
        {
          "title": "Kunjyukan: Koh-labo",
          "url": "https://kunjyukan.jp/english/facilities/koh-labo.html",
          "note": "The operator distinguishes the public incense exhibition from factory or workshop formats."
        },
        {
          "title": "Kunjyukan: visitor information and calendar",
          "url": "https://www.kunjyukan.jp/english/",
          "note": "Official opening information and current events. Used to distinguish general exhibition access from scheduled programmes and closures."
        }
      ]
    }
  },
  "gaia-find-the-slope-from-a-cable-car": {
    "access": "Check the Gaia Cable Car’s current timetable, then buy a one-way or return ticket at the appropriate station. Allow time for the difference between the waterfront and Jardim do Morro stops.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://gaiacablecar.com/pt/precos-horarios/",
      "sources": [
        {
          "title": "Teleférico de Gaia: fares and hours",
          "url": "https://gaiacablecar.com/pt/precos-horarios/",
          "note": "Operator’s fare and schedule page gives public entry and journey direction."
        },
        {
          "title": "Vila Nova de Gaia: city visitor guide",
          "url": "https://www.cm-gaia.pt/fotos/editor2/turismo/brochuras_2023/conhecer_gaia_23_uk_web.pdf",
          "note": "Municipal context and map for the waterfront, Jardim do Morro and visitor transport."
        }
      ],
      "reviewBy": "2027-02-19",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "kamakura-cross-the-spur-behind-the-great-buddha": {
    "access": "Start the Daibutsu trail beside Jōchiji from Kita-Kamakura and use the signed Hase route. Check the trail notice after rain and switch to local streets and rail when the trail is closed.",
    "guideReview": {
      "scope": "public_observation",
      "accessUrl": "https://www.trip-kamakura.com/model_course/detail.php?id=45",
      "sources": [
        {
          "title": "Kamakura Tourism Association: Kuzuharaoka and Daibutsu trail",
          "url": "https://www.trip-kamakura.com/model_course/detail.php?id=45",
          "note": "Kamakura’s visitor authority identifies the trail, entry and Hase end."
        },
        {
          "title": "Kamakura park administration: Genjiyama map",
          "url": "https://www.kamakura-park.com/tekuteku/pdf/genjiyama2.pdf#page=2",
          "note": "Shows track approaches, trees, roots, steeper ground and the link to Hase."
        }
      ],
      "reviewBy": "2027-01-30",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "kaohsiung-choose-a-seafood-lunch-on-cijin": {
    "access": "Take the public ferry from Gushan and check the return before leaving the landing. Follow the street to Miaoqian Road and choose a public seafood counter that is open for lunch.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://eng.taiwan.net.tw/m1.aspx?id=A12-00072&sNo=0002121%2C0002121",
      "sources": [
        {
          "title": "Taiwan Tourism Administration: Qijin Old Street",
          "url": "https://eng.taiwan.net.tw/m1.aspx?id=A12-00072&sNo=0002121%2C0002121",
          "note": "Taiwan’s tourism authority identifies Cijin’s seafood street and ferry access."
        },
        {
          "title": "Kaohsiung City Shipping: Gushan–Cijin",
          "url": "https://kcs.kcg.gov.tw/en/Content_List.aspx?n=832C80D391F0764A",
          "note": "The municipal operator describes the public crossing, terminals and fare conditions."
        }
      ],
      "reviewBy": "2027-02-14",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "kigali-nyandungu-wetland": {
    "access": "Use the public Nyandungu Eco-Park entrance and check the operator’s hours and ticket for your date. Walk the marked park paths. Guided sessions depend on the park programme.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-20",
      "accessUrl": "https://nyandunguecopark.rw/",
      "sources": [
        {
          "title": "Primary public access",
          "url": "https://nyandunguecopark.rw/",
          "note": "The environmental park operator lists the public visit and access."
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
    }
  },
  "kigali-taste-a-coffee-before-making-your-blend": {
    "access": "Reserve the Question Coffee masterclass at least 24 hours ahead. Confirm the venue and language. The public listing describes tasting and blending and other class formats are booked separately.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://www.questioncoffee.com/coffee-tours/masterclass/",
      "sources": [
        {
          "title": "Question Coffee masterclass",
          "url": "https://www.questioncoffee.com/coffee-tours/masterclass/",
          "note": "Masterclass site confirms advance reservation and the distinct coffee activities."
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
      "reviewBy": "2027-02-06",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "kingston-walk-a-green-place-on-old-hope-road": {
    "access": "Use the Hope Botanical Gardens public entrance at Old Hope Road. The operator lists free garden access from 06:00 to 18:00. Check which entrance is open on an event day.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://hrbg.org.jm/faq/",
      "sources": [
        {
          "title": "Hope Royal Botanic Gardens: public visitor FAQ",
          "url": "https://hrbg.org.jm/faq/",
          "note": "Garden operator confirms public hours and free general admission."
        },
        {
          "title": "Jamaica National Heritage Trust: Hope Botanical Gardens",
          "url": "https://www.jnht.gov.jm/site_hope_botanical_garden.php",
          "note": "Historic context, address and the public use of the gardens."
        }
      ],
      "reviewBy": "2027-02-19",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "kobarid-follow-the-valley-across-a-museum-map": {
    "access": "Enter the Kobarid Museum from Gregorčičeva ulica and check current seasonal hours. A guide requires different arrangements from ordinary gallery entry. Confirm the date and parking before travelling.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.kobariski-muzej.si/en/visit/entry-fee-and-opening-hours/",
      "sources": [
        {
          "title": "Kobarid Museum admission and hours",
          "url": "https://www.kobariski-muzej.si/en/visit/entry-fee-and-opening-hours/",
          "note": "The museum publishes access, opening by season and bookings for public tours."
        },
        {
          "title": "Kobarid Museum permanent exhibition",
          "url": "https://www.kobariski-muzej.si/en/exhibition/permanent-exhibition/",
          "note": "Maps, personal records and historical context for the visit."
        }
      ],
      "reviewBy": "2027-02-17",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "kobarid-hisa-franko": {
    "access": "Reserve a table at Hiša Franko for the current tasting menu. The restaurant takes guests ages twelve and up and has no à la carte format. Confirm the time and dietary requirements when booking and arrange any accommodation separately.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-07",
      "accessUrl": "https://www.hisafranko.com/en/faq",
      "sources": [
        {
          "title": "Primary access and restrictions",
          "url": "https://www.hisafranko.com/en/faq",
          "note": "The restaurant publishes public dining terms, age and menu requirements."
        },
        {
          "title": "Primary culinary and photographic context",
          "url": "https://www.hisafranko.com/",
          "note": "Primary culinary and photographic context."
        }
      ]
    }
  },
  "kopavogur-follow-the-karsnes-shore": {
    "access": "Use the route map from Kópavogslaug around Kársnes. Follow the open shore path, check local wind and follow marked diversions. Plan a shorter segment if conditions are poor.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.ferdamalastofa.is/en/moya/routes/karsneshringur-kopavogslaug",
      "sources": [
        {
          "title": "Icelandic Tourist Board: Kársnes loop",
          "url": "https://www.ferdamalastofa.is/en/moya/routes/karsneshringur-kopavogslaug",
          "note": "Iceland’s tourism authority identifies the public route and starting point."
        },
        {
          "title": "Út um allt: Kársnes loop",
          "url": "https://utumallt.is/en/route/karsnes-loop-kopavogslaug",
          "note": "Local route map, exact distance and walking conditions."
        }
      ],
      "reviewBy": "2027-02-10",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "kopavogur-read-an-island-in-rock": {
    "access": "Check the opening calendar of Kópavogur’s natural history museum. Plan for Saturday opening or a weekday rather than Sunday. Ask whether the Fragments of Earth’s History displays are on view.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://natkop.kopavogur.is/en",
      "sources": [
        {
          "title": "Natural History Museum of Kópavogur: visit",
          "url": "https://natkop.kopavogur.is/en",
          "note": "Museum public entrance and visitor schedule."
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
      "reviewBy": "2027-02-20",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "koyasan-follow-the-stones-at-banryutei": {
    "access": "Use Kongōbu-ji’s official public visiting route for Banryūtei. Confirm last entry and any restriction around ceremonies. Take your cue from staff when you move between temple rooms.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.koyasan.or.jp/sp/en/kongobuji/jinai.html",
      "sources": [
        {
          "title": "Kōyasan, Kongōbu-ji temple guide",
          "url": "https://www.koyasan.or.jp/sp/en/kongobuji/jinai.html",
          "note": "The temple describes its garden and public visitor route."
        },
        {
          "title": "Kōyasan Shingon Sect visitor guidance",
          "url": "https://www.koyasan.or.jp/en/guidance/",
          "note": "Applies local worship and visitor rules to temple grounds."
        }
      ],
      "reviewBy": "2027-02-20",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "koyasan-walk-okunoin-before-the-last-bridge": {
    "access": "Use the published Okunoin walking route and follow temple signage around the last bridge. Wear ordinary clothes for sacred sites and check the return bus time. Keep to public paths and ask about photography rules.",
    "guideReview": {
      "scope": "public_observation",
      "accessUrl": "https://www.koyasan.or.jp/en/guidance/",
      "sources": [
        {
          "title": "Kōyasan Shingon Sect visitor guidance",
          "url": "https://www.koyasan.or.jp/en/guidance/",
          "note": "Temple visitor guidance and access boundaries for the sacred areas."
        },
        {
          "title": "Visit Koyasan visitor rules",
          "url": "https://koyasan.net/discover-koyasan/sightseeing/general-rules/",
          "note": "Spells out the conduct and photographic boundaries at Gobyōbashi."
        }
      ],
      "reviewBy": "2027-02-22",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "kuopio-cut-into-a-kalakukko-crust": {
    "access": "Use Hanna Partanen’s bakery on Kasarmikatu. Ask when small kalakukko is ready and whether to order before you arrive. Check the day’s shop hours before going.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://hannapartanen.com/",
      "sources": [
        {
          "title": "Hanna Partanen: bakery and products",
          "url": "https://hannapartanen.com/",
          "note": "The bakery identifies the address, public counter and product."
        },
        {
          "title": "I Love Kuopio: Hanna Partanen",
          "url": "https://www.ilovekuopio.fi/fi/alueet/hanna-partanen",
          "note": "Destination listing and background to the Kuopio bakery."
        }
      ],
      "reviewBy": "2027-02-06",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "kuopio-read-the-shoreline-from-puijo": {
    "access": "Use the entrance at Puijontie 135 and check the Puijo Tower schedule for your date. The operator publishes separate winter periods. Check the likely visibility and plan your way back to Kuopio.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.puijopeak.fi/en/puijo-tower/",
      "sources": [
        {
          "title": "Puijo Peak: Puijo Tower",
          "url": "https://www.puijopeak.fi/en/puijo-tower/",
          "note": "Tower operator gives public admission and dated winter hours."
        },
        {
          "title": "Retkikohteet: Puijo and the Puijo Tower",
          "url": "https://retkikohteet.fi/en/destinations/puijo/",
          "note": "Finnish outdoor guide to the site, visibility and nearby trails."
        }
      ],
      "reviewBy": "2027-02-18",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "lafayette-read-the-joins-at-vermilionville": {
    "access": "Use Vermilionville’s public village ticket. Check last admission and ask which houses and demonstrations are open. Buy or confirm any separate Sunday music ticket before arranging the rest of the day.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://bayouvermiliondistrict.org/homes/",
      "sources": [
        {
          "title": "Vermilionville: Historic homes",
          "url": "https://bayouvermiliondistrict.org/homes/",
          "note": "Village hours and admission, distinguished from dated event listings."
        },
        {
          "title": "Lafayette Travel: Vermilionville",
          "url": "https://www.lafayettetravel.com/listing/vermilionville-living-history-museum-%26-folklife-park/1393/",
          "note": "Destination visitor information and setting."
        }
      ],
      "reviewBy": "2027-02-11",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "las-vegas-find-green-at-red-spring": {
    "access": "Use the Calico Basin Road entrance for Red Spring. Timed entry to the Scenic Drive is separate. Check gate hours, weather and the status of the public boardwalk before travelling.",
    "guideReview": {
      "scope": "public_observation",
      "accessUrl": "https://www.blm.gov/programs/national-conservation-lands/nevada/red-rock-canyon-national-conservation-area/planning-your-visit",
      "sources": [
        {
          "title": "Bureau of Land Management: Red Rock Canyon visit planning",
          "url": "https://www.blm.gov/programs/national-conservation-lands/nevada/red-rock-canyon-national-conservation-area/planning-your-visit",
          "note": "The land manager identifies Calico Basin and separates day use from Scenic Drive reservations."
        },
        {
          "title": "Bureau of Land Management: 2026 visitor guide",
          "url": "https://edit.blm.gov/sites/default/files/docs/2026-01/RRCKeystone_Jan2026.pdf#page=1",
          "note": "Maps the separate approach and gives seasonal opening times and weather guidance."
        }
      ],
      "reviewBy": "2027-01-29",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "las-vegas-pinball-hall-machines": {
    "access": "Go to the South Las Vegas Boulevard Pinball Hall of Fame and check its opening before travelling. Entry to see the machines is free. Pay to play individual machines and follow the operator’s payment instructions.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-13",
      "accessUrl": "https://pinballmuseum.org/direct.php",
      "sources": [
        {
          "title": "Pinball Hall of Fame visitor directions",
          "url": "https://pinballmuseum.org/direct.php",
          "note": "Museum identifies the current address, free entry and machine payment."
        },
        {
          "title": "Pinball Hall of Fame playable machines",
          "url": "https://www.pinballmuseum.org/games/games.php",
          "note": "Operator’s machine inventory, subject to change."
        }
      ]
    }
  },
  "lausanne-follow-a-repeat-in-the-art-brut-collection": {
    "access": "Use Avenue des Bergières 11 for the Collection de l’Art Brut. Check which galleries are on view and its published hours. The museum’s multi-venue ticket is a separate choice.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://artbrut.ch/en/hours-and-prices",
      "sources": [
        {
          "title": "Collection de l’Art Brut: opening hours",
          "url": "https://artbrut.ch/en/hours-and-prices",
          "note": "Museum’s access, opening and ordinary and multi-venue ticket options."
        },
        {
          "title": "Collection de l’Art Brut: permanent exhibition",
          "url": "https://artbrut.ch/en/events/permanent-exhibition",
          "note": "Accounts for the permanent collection and its founding donation."
        }
      ],
      "reviewBy": "2027-02-19",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "leipzig-follow-a-sound-through-the-gewandhaus": {
    "access": "Choose a Großes Concert listing in the Großer Saal. Use the event’s ticket route and check the hall, line-up and time. The Gewandhaus also publishes concerts in other rooms.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://www.gewandhausorchester.de/en/grosse-concerte/",
      "sources": [
        {
          "title": "Gewandhaus, Große Concerte programme",
          "url": "https://www.gewandhausorchester.de/en/grosse-concerte/",
          "note": "The orchestra lists individual programmes, public admission and hall names."
        },
        {
          "title": "Gewandhaus ticket information",
          "url": "https://www.gewandhausorchester.de/en/ticketinformation/",
          "note": "Booking route and hall seat plans."
        }
      ],
      "reviewBy": "2027-02-06",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "leipzig-follow-paper-through-a-printing-press": {
    "access": "Use the public entrance at Nonnenstraße 38. The museum closes from 21 December to 3 January inclusive. Confirm the hours after it reopens and book any printing workshop separately.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://druckkunst-museum.de/de/besuch.html",
      "sources": [
        {
          "title": "Museum für Druckkunst, hours and prices",
          "url": "https://druckkunst-museum.de/de/besuch.html",
          "note": "The museum’s German visitor page gives December closure, public admission and workshop terms."
        },
        {
          "title": "Museum of the Printing Arts, working collection",
          "url": "https://druckkunst-museum.de/en/about-us.html",
          "note": "Explains the working presses, museum roles and public access."
        }
      ],
      "reviewBy": "2027-02-21",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "let-a-brush-meet-do-paper": {
    "access": "Request the calligraphy session with Zó Project. The operator lists two Hanoi addresses, including the Tây Hồ room at 189 Trích Sài. Use the address on your booking confirmation. No EA booking or partnership is implied.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-02",
      "accessUrl": "https://www.zoproject.com/service-page/calligraphy",
      "sources": [
        {
          "title": "Zó Project: Calligraphy",
          "url": "https://www.zoproject.com/service-page/calligraphy",
          "note": "Official class location options and reservation form for painting on dó paper."
        },
        {
          "title": "Zó Project: about the paper and its makers",
          "url": "https://www.zoproject.com/about-us",
          "note": "The organisation's description of handmade dó paper and its cultural context."
        }
      ]
    }
  },
  "let-light-change-the-room-in-miami": {
    "access": "Choose a dated Superblue Miami ticket for 1101 NW 23 Street. Check which installations are included and the arrival window. A 2027 exhibition announcement does not guarantee a current visit. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-08",
      "accessUrl": "https://www.superblue.com/miami",
      "sources": [
        {
          "title": "Superblue: Miami",
          "url": "https://www.superblue.com/miami",
          "note": "The venue posts admission, programme and any future exhibitions separately."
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
    }
  },
  "linz-ars-deep-space": {
    "access": "Start with Ars Electronica Center admission and check the Deep Space timetable before you pay. Choose a language and start time for your visit. The centre lists holiday closures and a January exception on its ticket page.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-06",
      "accessUrl": "https://ars.electronica.art/center/en/deepspace/",
      "sources": [
        {
          "title": "Deep Space 8K programme",
          "url": "https://ars.electronica.art/center/en/deepspace/",
          "note": "Centre publishes Deep Space schedules and the format of its presentations."
        },
        {
          "title": "Ars Electronica tickets and hours",
          "url": "https://ars.electronica.art/center/en/tickets/",
          "note": "Museum entry arrangements, opening schedule and announced closure dates."
        }
      ]
    }
  },
  "linz-find-two-ways-of-seeing-the-body-at-lentos": {
    "access": "Visit Lentos during its published hours and check the current permanent collection. The museum normally closes Mondays. Temporary programmes can change what you see across the galleries.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.lentos.at/en/exhibitions/the-collection",
      "sources": [
        {
          "title": "Lentos current collection",
          "url": "https://www.lentos.at/en/exhibitions/the-collection",
          "note": "The museum describes the rehung collection and links to visitor hours."
        },
        {
          "title": "Lentos museum information",
          "url": "https://www.lentos.at/en/museum/sammlung",
          "note": "Collection scope and visitor links."
        }
      ],
      "reviewBy": "2027-02-12",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "linz-ride-line-50-up-postlingberg": {
    "access": "Start at Hauptplatz and buy a ticket that includes the Pöstlingbergbahn. Confirm whether you need a single or return journey and check the separate hill tram timetable.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.linzag.at/portal/de/privatkunden/freizeit/poestlingbergbahn/poestlingbergbahn_englisch",
      "sources": [
        {
          "title": "Linz AG line 50 information",
          "url": "https://www.linzag.at/portal/de/privatkunden/freizeit/poestlingbergbahn/poestlingbergbahn_englisch",
          "note": "Transit operator publishes the hill tram fare and which tickets include uphill and downhill trips."
        },
        {
          "title": "Linz Tourism Pöstlingberg tram",
          "url": "https://www.linztourismus.at/en/leisure/discover-linz/activities/round-tours/poestlingbergbahn",
          "note": "Public route from the centre and hillside context."
        }
      ],
      "reviewBy": "2027-02-21",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "lofoten-follow-a-harbour-built-between-islands": {
    "access": "Use the public approach in Henningsvær. Check the bus return or the local parking and follow community signs around the working harbour. The quays are active workplaces.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://aeco.no/guideline/community-and-research-station/henningsvaer-community-guidelines/",
      "sources": [
        {
          "title": "Henningsvær community visitor guidelines",
          "url": "https://aeco.no/guideline/community-and-research-station/henningsvaer-community-guidelines/",
          "note": "Local visitor guidance updated December 2026 for respectful public movement in the harbour."
        },
        {
          "title": "Northern Norway: walk around Henningsvær",
          "url": "https://arcticnorway.com/discover/coastal-culture/henningsvaer-fishing-village/",
          "note": "Describes streets, bridgehead and the relationship between village and harbour."
        }
      ],
      "reviewBy": "2027-01-30",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "luang-prabang-find-the-food-morning-starts-with": {
    "access": "Go to Talad Sao behind the Luang Prabang tourism office in the early morning. The visitor office lists a 06:00 to 10:30 window. Bring small notes in kip and check individual stalls on arrival.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://tourismluangprabang.org/things-to-do/shopping/#morning-market",
      "sources": [
        {
          "title": "Luang Prabang Tourism: Morning Market",
          "url": "https://tourismluangprabang.org/things-to-do/shopping/#morning-market",
          "note": "Destination’s official visitor source distinguishes the town morning market from markets outside the centre."
        },
        {
          "title": "Luang Prabang Tourism: city map",
          "url": "https://tourismluangprabang.org/wp-content/uploads/2025/04/Luang-Prabang-City-Map-2024-for-website.pdf#page=1",
          "note": "The official map puts the morning market and the river within the historic centre."
        }
      ],
      "reviewBy": "2027-02-06",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "luang-prabang-follow-one-pool-into-the-next": {
    "access": "Use the public main entrance at Kuang Si and check current access to the paths and pools. The visitor office posts revised entry rates from 15 November 2026. Arrange your own return to Luang Prabang.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://tourismluangprabang.org/things-to-do/nature/kuang-si-waterfall/",
      "sources": [
        {
          "title": "Luang Prabang Tourism: Kuang Si Waterfall",
          "url": "https://tourismluangprabang.org/things-to-do/nature/kuang-si-waterfall/",
          "note": "The local visitor office confirms the entrance, updated fees and transport context."
        },
        {
          "title": "Luang Prabang Tourism: the road to Kuang Si",
          "url": "https://tourismluangprabang.org/recommended-trips/day-trips/the-way-to-kuangsi-water-fall-park/",
          "note": "Places the falls on the road south of town."
        }
      ],
      "reviewBy": "2027-02-10",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "lucerne-find-the-seam-of-the-bourbaki-panorama": {
    "access": "Go to the Bourbaki Panorama at Löwenplatz. Check the published winter hours and current ticket options. Ask about the stair lift if you need assistance getting to the view.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.bourbakipanorama.ch/en/museum/visit/",
      "sources": [
        {
          "title": "Bourbaki Panorama visitor information",
          "url": "https://www.bourbakipanorama.ch/en/museum/visit/",
          "note": "Museum presents general admission, visitor access and accepted travel passes."
        },
        {
          "title": "Bourbaki Panorama work and medium",
          "url": "https://www.bourbakipanorama.ch/en/",
          "note": "Historical context and the use of paint, figures and objects."
        }
      ],
      "reviewBy": "2027-02-21",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "lucerne-follow-a-mountain-railway-without-leaving-the-room": {
    "access": "Buy the museum ticket at Haldenstrasse 44 for the Lucerne rail exhibits. Check the timetable for interactive stations and the separate prices for the planetarium and cinema.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.verkehrshaus.ch/en/your-visit/museum/rail-transport",
      "sources": [
        {
          "title": "Swiss Museum of Transport, rail transport",
          "url": "https://www.verkehrshaus.ch/en/your-visit/museum/rail-transport",
          "note": "Swiss Museum of Transport describes the interactive railway exhibition and links to general admission."
        },
        {
          "title": "Swiss Museum of Transport opening times",
          "url": "https://www.verkehrshaus.ch/en/your-visit/plan-a-visit/opening-times",
          "note": "Current public museum hours and separate programmes."
        }
      ],
      "reviewBy": "2027-02-20",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "mainz-find-a-roman-sanctuary-below-a-shopping-street": {
    "access": "Follow the signed entrance under the Römerpassage to the sanctuary. Check the city’s hours and the last admission before going down. The underground site and the shops above can keep different schedules.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.mainz.de/vv/oe/Isis-und-Mater-Magna-Heiligtum",
      "sources": [
        {
          "title": "Mainz: Isis and Mater Magna sanctuary",
          "url": "https://www.mainz.de/vv/oe/Isis-und-Mater-Magna-Heiligtum",
          "note": "The city identifies the public excavation, entrance and posted hours."
        },
        {
          "title": "Initiative Römisches Mainz: the sanctuary",
          "url": "https://www.roemisches-mainz.de/isis-und-mater-magna-heiligtum.html",
          "note": "Local managing association information about the excavated site."
        }
      ],
      "reviewBy": "2027-02-25",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "mainz-gutenberg-druckladen-type-and-ink": {
    "access": "Use the Druckladen’s own address and visitor schedule. It closes from 21 December 2026 to 3 January 2027. Book the activity you want after the break. The main Gutenberg exhibition has a separate entrance.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-19",
      "accessUrl": "https://www.mainz.de/microsite/gutenberg-museum/Bildung_Vermittlung/druckladen",
      "sources": [
        {
          "title": "Gutenberg Museum Druckladen",
          "url": "https://www.mainz.de/microsite/gutenberg-museum/Bildung_Vermittlung/druckladen",
          "note": "The city’s Druckladen page confirms its address and dated holiday closure."
        },
        {
          "title": "Gutenberg Museum visitor service",
          "url": "https://www.mainz.de/en/microsite/gutenberg-museum/Museum/besucherservice",
          "note": "Current context for the separate exhibition and the workshop."
        }
      ]
    }
  },
  "mainz-shop-the-morning-market-in-season": {
    "access": "Check where Mainz’s weekly market will be before going. The city publishes a separate Advent location through 24 December, when sales end at noon. Use the normal market timetable after checking the update.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://www.mainz.de/mainzer-wochenmarkt",
      "sources": [
        {
          "title": "Mainz: Mainzer Wochenmarkt",
          "url": "https://www.mainz.de/mainzer-wochenmarkt",
          "note": "Municipal market calendar gives Advent relocation and amended Christmas hours."
        },
        {
          "title": "Mainz: Advent market relocation in 2026",
          "url": "https://www.mainz.de/pressemeldungen/Mainz/2026/november/verlegung-des-wochenmarktes-in-der-adventszeit",
          "note": "Current seasonal update for the temporary market locations."
        }
      ],
      "reviewBy": "2027-02-12",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "make-room-in-the-steam": {
    "access": "Use the public Rajaportti sauna at Pispalan valtatie 9. The association lists different weekday and weekend starts and a 14:00 opening on 1 January. Check the date’s bath and changing arrangements before visiting.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-16",
      "accessUrl": "https://www.rajaportinsauna.fi/",
      "sources": [
        {
          "title": "Pispala Sauna Association: Rajaportti hours",
          "url": "https://www.rajaportinsauna.fi/",
          "note": "The sauna association publishes current public hours, marked 2027 exceptions and practice guidance."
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
    }
  },
  "make-something-from-the-broken-pieces": {
    "access": "Choose the public trencadís workshop at Carrer dels Assaonadors 10. Ask which format you are booking and whether it includes the guided visit. Confirm language and collection time before paying. No EA booking or commission.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-10",
      "accessUrl": "https://experiencegaudibarcelona.com/es/",
      "sources": [
        {
          "title": "Mosaiccos: current workshop booking",
          "url": "https://experiencegaudibarcelona.com/es/",
          "note": "The operator describes the timetable and separates the workshop from the guided activity."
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
    "duration": "Check whether your booking is for the two-hour workshop or includes an additional guided visit."
  },
  "make-the-bagel-before-new-york-serves-it": {
    "access": "Pick a BagelUp class from the public booking calendar and use the exact address in your confirmation. The venue can vary. Check what is included and ask about dietary requirements. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-30",
      "accessUrl": "https://www.bagelup.com/",
      "sources": [
        {
          "title": "BagelUp: public classes and current format",
          "url": "https://www.bagelup.com/",
          "note": "BagelUp confirms the visitor class and its public booking route."
        },
        {
          "title": "BagelUp: company and bagel-culture context",
          "url": "https://www.bagelup.com/story",
          "note": "The company's own account of its founders, New York BagelFest and the visitor programme. It is useful for provenance, not independent quality assessment."
        }
      ]
    }
  },
  "make-your-own-shiraz-blend-in-mclaren-vale": {
    "access": "Reserve The Blending Bench with d’Arenberg. The listed experience includes a 750 ml bottle of your blend. Confirm the price, age requirements and language with the venue. No EA commission, reservation or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-13",
      "accessUrl": "https://www.darenberg.com.au/blending-bench/",
      "sources": [
        {
          "title": "d’Arenberg: The Blending Bench",
          "url": "https://www.darenberg.com.au/blending-bench/",
          "note": "Winery’s bookable blend format and bottle inclusion."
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
    }
  },
  "matsuyama-dogo-onsen-honkan": {
    "access": "At 5-6 Dōgo Yunomachi, ask about same-day Kami-no-yu bathing downstairs. The operator publishes 06:00 to 23:00, last ticket 22:30. Check the rules for the upstairs rooms separately.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-05",
      "accessUrl": "https://dogo.jp/en/honkan.php",
      "sources": [
        {
          "title": "Dōgo Onsen Honkan visitor information",
          "url": "https://dogo.jp/en/honkan.php",
          "note": "Venue information separates the basic public bath from reserved rooms and lists site hours."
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
    }
  },
  "mclaren-vale-ride-the-line-between-two-towns": {
    "access": "Use a signed Shiraz Trail entrance at McLaren Vale or Willunga. The public route is about eight kilometres end to end. Confirm bike hire separately and leave room for a different return if the weather changes.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://mclarenvale.info/shiraz-trail",
      "sources": [
        {
          "title": "McLaren Vale: Shiraz Trail",
          "url": "https://mclarenvale.info/shiraz-trail",
          "note": "Local visitor authority confirms the disused railway corridor, length and access for walking and riding."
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
      "reviewBy": "2027-02-19",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "meet-lisbons-coast-on-a-surfboard": {
    "access": "Book a named beginner group session with Carcavelos Surf School. Confirm the meeting point, arrival and cancellation terms for the beach on your date. Plan transport from Lisbon separately. No EA booking or partnership is implied.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-06",
      "accessUrl": "https://carcavelossurfschool.com/surf-classes/surf-lessons-carcavelos/",
      "sources": [
        {
          "title": "Carcavelos Surf School: group lesson",
          "url": "https://carcavelossurfschool.com/surf-classes/surf-lessons-carcavelos/",
          "note": "School lists bookable lesson formats and different package conditions."
        },
        {
          "title": "Carcavelos Surf School: school context",
          "url": "https://carcavelossurfschool.com/about-us/",
          "note": "Operator's institutional and instructor context, not independent safety assessment."
        }
      ]
    }
  },
  "melbourne-sense-of-self": {
    "access": "Reserve a two-hour bathhouse visit at Sense of Self in Collingwood. Changing time is part of the slot. Check the Melbourne location and public bathhouse rules before paying.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-18",
      "accessUrl": "https://www.sos-senseofself.com/locations/collingwood/",
      "sources": [
        {
          "title": "Current exact branch, session and photographs",
          "url": "https://www.sos-senseofself.com/locations/collingwood/",
          "note": "Operator’s Melbourne opening and two-hour capacity, including changing."
        },
        {
          "title": "Current participation and access rules, read in browser",
          "url": "https://sos-senseofself.com/faqs",
          "note": "Current participation and access rules, read in browser."
        }
      ]
    }
  },
  "memphis-hear-the-band-take-up-a-phrase-on-beale": {
    "access": "Check the live calendar at B.B. King’s on Beale Street. Confirm the evening’s act, door rules and cover charge before making a special trip. Table availability depends on arrival.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://www.bbkings.com/memphis/music",
      "sources": [
        {
          "title": "B.B. King’s Blues Club Memphis music",
          "url": "https://www.bbkings.com/memphis/music",
          "note": "Operator’s public venue listing and events for Memphis."
        },
        {
          "title": "Memphis Tourism live music guide",
          "url": "https://www.memphistravel.com/trip-ideas/places-to-hear-live-music-memphis",
          "note": "Names the Beale Street address and explains how the house band and regular performers fit the local music circuit."
        }
      ],
      "reviewBy": "2027-01-28",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "memphis-taste-the-ribs-with-and-without-sauce": {
    "access": "Choose Central BBQ’s East Butler Avenue location. Use its own opening and menu, and see whether the counter can serve sauce separately with the ribs that day.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://eatcbq.com/pages/downtown",
      "sources": [
        {
          "title": "Central BBQ downtown menu",
          "url": "https://eatcbq.com/pages/downtown",
          "note": "Restaurant identifies the downtown Memphis location, menu and public service."
        },
        {
          "title": "Southern Foodways Alliance interview with Craig Blondis",
          "url": "https://www.southernfoodways.org/interview/central-bbq/",
          "note": "The co-founder’s account of Central BBQ, his competition years and the style the restaurant brought to Memphis."
        }
      ],
      "reviewBy": "2027-02-06",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "mendoza-find-the-edge-of-a-lake-built-in-dry-land": {
    "access": "Enter General San Martín Park from the city side of Mendoza and follow the sign for the lake and Rosedal. Pick the length of walk to suit wind, heat and return daylight.",
    "guideReview": {
      "scope": "public_observation",
      "accessUrl": "https://www.argentina.travel/actividades/parque-general-san-martin",
      "sources": [
        {
          "title": "Visit Argentina: Parque General San Martín",
          "url": "https://www.argentina.travel/actividades/parque-general-san-martin",
          "note": "Argentina’s visitor authority identifies the public park, lake and approach."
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
      "reviewBy": "2027-02-16",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "mendoza-go-below-plaza-independencia-for-art": {
    "access": "Enter MMAMM from Plaza Independencia. Check the city’s agenda and the current opening schedule. Some exhibitions use separate dates from the museum’s general opening.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://espaciocultural.ciudaddemendoza.gob.ar/?page_id=202",
      "sources": [
        {
          "title": "Municipal Museum of Modern Art: Plaza Independencia",
          "url": "https://espaciocultural.ciudaddemendoza.gob.ar/?page_id=202",
          "note": "Municipal museum visitor guide and current gallery schedule."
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
      "reviewBy": "2027-02-09",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "mendoza-read-the-ground-beneath-the-cabildo": {
    "access": "Start at Plaza Pedro del Castillo. Check Mendoza’s Museo del Área Fundacional public hours and ask if the ruins and fountain chamber can be included.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://turismo.ciudaddemendoza.gob.ar/",
      "sources": [
        {
          "title": "City of Mendoza: official visitor information",
          "url": "https://turismo.ciudaddemendoza.gob.ar/",
          "note": "The city’s museum listing establishes location and access to the foundational site."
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
      "reviewBy": "2027-02-12",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "miami-calle-ocho-cafecito-and-cubano": {
    "access": "At 3555 SW 8th Street, use the ventanita for cafecito and check the restaurant queue separately for lunch. Both have their own ordering arrangements and can differ around holidays.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://www.versaillesrestaurant.com/la-ventanita",
      "reviewBy": "2027-02-18",
      "sources": [
        {
          "title": "Versailles: La Ventanita",
          "url": "https://www.versaillesrestaurant.com/la-ventanita",
          "note": "Versailles identifies the cafecito window and separate table service at the Calle Ocho address."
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
      "checkedOn": "2026-12-17"
    }
  },
  "miami-vizcaya-stone-barge-from-the-terrace": {
    "access": "Use Vizcaya’s public entrance at 3251 South Miami Avenue. It normally opens 09:30 to 16:30 except Tuesdays and closes on 25 December. Check the specific ticket and outdoor access before you go.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://vizcaya.org/welcome/",
      "reviewBy": "2027-02-12",
      "sources": [
        {
          "title": "Vizcaya: hours, tickets and holiday closures",
          "url": "https://vizcaya.org/welcome/",
          "note": "Museum lists its current opening, holiday closure and timed access."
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
      "checkedOn": "2026-12-17"
    }
  },
  "minneapolis-cross-with-the-falls-in-view": {
    "access": "Use the public Stone Arch Bridge approach from Mill Ruins Park or Main Street. Check Minneapolis bridge notices, route conditions and ice before committing to a crossing.",
    "guideReview": {
      "scope": "public_observation",
      "accessUrl": "https://home.nps.gov/miss/planyourvisit/stonarch.htm",
      "sources": [
        {
          "title": "National Park Service, Stone Arch Bridge",
          "url": "https://home.nps.gov/miss/planyourvisit/stonarch.htm",
          "note": "National Park Service describes the bridge’s public connections and history. Check present access with the city."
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
      "reviewBy": "2027-02-07",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "minneapolis-hear-the-next-band-at-the-entry": {
    "access": "In the First Avenue programme, choose an event labelled 7th St Entry. Confirm doors, ages and the room on your ticket. The mainroom is a separate venue in the same building.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://first-avenue.com/venue/7th-st-entry/",
      "sources": [
        {
          "title": "First Avenue, 7th St Entry programme",
          "url": "https://first-avenue.com/venue/7th-st-entry/",
          "note": "Venue pages distinguish the Entry and publish the public event line-up."
        },
        {
          "title": "First Avenue, all shows",
          "url": "https://first-avenue.com/shows/",
          "note": "Current dates and cancellation notices across First Avenue venues."
        }
      ],
      "reviewBy": "2027-02-11",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "minneapolis-mill-city-flour-tower": {
    "access": "Buy Mill City Museum general admission on arrival. Ask about Flour Tower departure times and access at the desk. The museum does not sell standard admission in advance online or over the phone.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-22",
      "accessUrl": "https://www.mnhs.org/millcity",
      "sources": [
        {
          "title": "Mill City Museum",
          "url": "https://www.mnhs.org/millcity",
          "note": "Minnesota Historical Society confirms on-site entry and visitor schedules."
        },
        {
          "title": "Mill City Museum hours and admission",
          "url": "https://www.mnhs.org/millcity/visit/hours",
          "note": "Operating times and on-site ticketing."
        }
      ]
    }
  },
  "modena-compare-engines-in-the-old-workshop": {
    "access": "Choose Museo Enzo Ferrari at Via Paolo Ferrari 85 in Modena. Check the current exhibition in the old workshop. A Maranello ticket is a separate venue, except where the ticket expressly covers both.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.visitmodena.it/en/activities/ferrari-museums-tickets",
      "sources": [
        {
          "title": "VisitModena: Ferrari museums tickets and hours",
          "url": "https://www.visitmodena.it/en/activities/ferrari-museums-tickets",
          "note": "Local visitor authority distinguishes Modena, Maranello and the multi-site pass."
        },
        {
          "title": "Italian Ministry of Culture: Museo Casa Enzo Ferrari",
          "url": "https://cultura.gov.it/luogo/museo-casa-enzo-ferrari",
          "note": "Official identity, address and the relationship between the site and Ferrari history."
        }
      ],
      "reviewBy": "2027-02-18",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "modena-compare-fresh-pasta-at-albinelli": {
    "access": "Enter Mercato Albinelli at Via Luigi Albinelli 13. Check the stall timetable for fresh pasta. The restaurant schedule is separate and may extend past daytime market hours.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://mercatoalbinelli.it/",
      "sources": [
        {
          "title": "Mercato Albinelli: stalls, restaurants and current hours",
          "url": "https://mercatoalbinelli.it/",
          "note": "Market operator identifies its Modena entrance and public vendor hours."
        },
        {
          "title": "Mercato Albinelli: vendor directory",
          "url": "https://mercatoalbinelli.it/cerca/",
          "note": "Identifies fresh pasta specialists and current prepared-food counters."
        }
      ],
      "reviewBy": "2027-02-13",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "molinos-read-the-thick-walls-at-san-pedro": {
    "access": "Follow the public streets to San Pedro Nolasco in Molinos. Ask the local information office whether the church is open if you intend to go inside. The thick walls and the square can be seen from outside.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://visitsalta.ar/valles-calchaquies/molinos/",
      "sources": [
        {
          "title": "Visit Salta: Molinos",
          "url": "https://visitsalta.ar/valles-calchaquies/molinos/",
          "note": "Salta tourism identifies the church and public historic centre."
        },
        {
          "title": "Visit Argentina: Molinos",
          "url": "https://www.argentina.travel/en/activities/molinos",
          "note": "National tourism listing and historic monument context."
        }
      ],
      "reviewBy": "2027-01-28",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "montreal-bota-bota-ferry": {
    "access": "Reserve the Bota Bota water circuit for adults 18 and up. Check the slot and the areas included before paying. Saturday reservations are particularly useful and peak times may fill.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-10",
      "accessUrl": "https://botabota.ca/en/the-water-circuit/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://botabota.ca/en/the-water-circuit/",
          "note": "Operator publishes circuit reservations, opening and the Saturday booking recommendation."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://botabota.ca/",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    }
  },
  "mumbai-read-a-city-story-in-the-mumbai-gallery": {
    "access": "Visit CSMVS from Mahatma Gandhi Road. The museum lists 10:15 to 18:00 with the ticket counter closing at 17:45. It closes for Republic Day on 26 January. Check which galleries are open.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.csmvs.in/visit-us.html",
      "sources": [
        {
          "title": "CSMVS: public museum admission",
          "url": "https://www.csmvs.in/visit-us.html",
          "note": "Museum visit page lists regular hours, last ticket and holiday exceptions."
        },
        {
          "title": "CSMVS: Roots of a City",
          "url": "https://www.csmvs.in/roots-of-a-city.html",
          "note": "Mumbai Gallery location, exhibition subject and public entry."
        }
      ],
      "reviewBy": "2027-02-08",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "nacka-find-the-crane-above-the-culture-house": {
    "access": "Go to Dieselverkstaden at Marcusplatsen 17 in Sickla. Check the current exhibition hours before visiting the gallery. The building’s shows, courses and library have their own arrangements.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.nacka.se/valfard-samhallsservice/kulturhusetdieselverkstaden/om-dieselverkstaden/",
      "sources": [
        {
          "title": "Nacka municipality: Dieselverkstaden",
          "url": "https://www.nacka.se/valfard-samhallsservice/kulturhusetdieselverkstaden/om-dieselverkstaden/",
          "note": "Nacka’s public cultural venue information, location and separate programmes."
        },
        {
          "title": "Nacka municipality: visitor hours",
          "url": "https://www.nacka.se/valfard-samhallsservice/kulturhusetdieselverkstaden/hitta-hit/",
          "note": "Address, transport and opening hours for Nacka konsthall."
        }
      ],
      "reviewBy": "2027-02-20",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "nacka-follow-the-yellow-marks-around-kalltorpssjon": {
    "access": "Start at Hellasgården on Ältavägen and follow the yellow-marked walking route around Källtorpssjön. Check the operator’s map and trail notice. A sauna visit is booked separately.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://hellasgarden.se/en/aktiviteter/vandring/",
      "sources": [
        {
          "title": "Hellasgården: walking in the reserve",
          "url": "https://hellasgarden.se/en/aktiviteter/vandring/",
          "note": "Public trail information and separate opening for Hellasgården’s facilities."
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
      "reviewBy": "2027-02-08",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "nagoya-eat-hitsumabushi-three-ways": {
    "access": "Use the Jinguten branch at 2-10-26 Jingu for hitsumabushi. Check the lunch and dinner windows and the branch’s closing days. Ask about the queue before planning another fixed visit.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://www.houraiken.com/sp/english/access.html",
      "sources": [
        {
          "title": "Atsuta Horaiken branch information",
          "url": "https://www.houraiken.com/sp/english/access.html",
          "note": "The restaurant publishes distinct branch schedules and the Jinguten address."
        },
        {
          "title": "Atsuta Horaiken, hitsumabushi",
          "url": "https://www.houraiken.com/sp/english/",
          "note": "Restaurant’s description of its Nagoya speciality and ways to serve it."
        }
      ],
      "reviewBy": "2027-02-13",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "nagoya-watch-a-loom-at-toyotas-old-mill": {
    "access": "Buy a Toyota Commemorative Museum ticket and check the demonstration schedule at its former mill. The museum lists 09:30 to 17:00, last entry 16:30. Check Mondays and year-end exceptions.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.tcmit.org/english/",
      "sources": [
        {
          "title": "Toyota Commemorative Museum",
          "url": "https://www.tcmit.org/english/",
          "note": "Museum public opening, last entry and textile machinery demonstrations."
        },
        {
          "title": "Textile Machinery Pavilion",
          "url": "https://www.tcmit.org/english/research/textile",
          "note": "Original mill structure and the sequence of spinning and weaving machinery."
        }
      ],
      "reviewBy": "2027-02-22",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "nantes-trace-a-biscuit-back-to-a-metal-mould": {
    "access": "Use the château entrance for the Nantes history museum. Ask whether the biscuit mould is on view before buying. The courtyard and museum have separate hours. Check the museum’s Monday and holiday exceptions.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.chateaunantes.fr/en/practical-information/opening-times-and-access/",
      "sources": [
        {
          "title": "Musée d’Histoire de Nantes visitor information",
          "url": "https://www.chateaunantes.fr/en/practical-information/opening-times-and-access/",
          "note": "Château visitor page lists the public museum and courtyard access."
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
      "reviewBy": "2027-02-17",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "nantes-watch-a-press-pull-an-image-into-paper": {
    "access": "Enter the Musée de l’Imprimerie by the Jacques-Demy Médiathèque. Check on the day whether there is a public demonstration at 14:30. Public holiday and workshop times can differ.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://musee-imprimerie.com/",
      "sources": [
        {
          "title": "Musée de l’Imprimerie public hours",
          "url": "https://musee-imprimerie.com/",
          "note": "Museum event listings and public access information for the printing demonstrations."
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
      "reviewBy": "2027-02-10",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "naoshima-follow-the-time-displays-inside-kadoya": {
    "access": "Check the Art House Project calendar for Kadoya in Honmura. The annual maintenance notice closes Kadoya from 12 to 18 January. Minamidera has separate access. Confirm the up-to-date ticket route before booking your ferry.",
    "guideReview": {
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
    }
  },
  "nassau-pick-a-bahamian-artist-and-go-back": {
    "access": "Use the National Art Gallery of The Bahamas at West and West Hill Streets. The gallery closes Mondays and public holidays, with last entry at 16:30. Check the current rooms before travelling.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://nagb.org.bs/admission/",
      "sources": [
        {
          "title": "National Art Gallery of The Bahamas: plan your visit",
          "url": "https://nagb.org.bs/admission/",
          "note": "The gallery lists public hours, last entry and programme changes."
        },
        {
          "title": "National Art Gallery of The Bahamas: visitor FAQ",
          "url": "https://nagb.org.bs/faqs/",
          "note": "Photography rules, gallery spaces and other practical information."
        }
      ],
      "reviewBy": "2027-02-22",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "nassau-see-how-a-carved-passage-changes-the-city": {
    "access": "Start on Elizabeth Avenue South. Treat the Queen’s Staircase as its own public walk and check whether it is open. Do not rely on the upper route or on entry to Fort Fincastle.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.bahamas.com/plan-your-trip/things-to-do/the-queens-staircase",
      "sources": [
        {
          "title": "The Bahamas: the Queen’s Staircase",
          "url": "https://www.bahamas.com/plan-your-trip/things-to-do/the-queens-staircase",
          "note": "Bahamas visitor authority confirms the historic staircase location and route."
        },
        {
          "title": "Nassau and Paradise Island: restoration",
          "url": "https://www.nassauparadiseisland.com/press-media/nassau-paradise-island-promotion-board-announces-restoration-of-iconic-destination",
          "note": "Documents the staircase restoration and its ongoing maintenance arrangements."
        }
      ],
      "reviewBy": "2027-02-12",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "new-plymouth-look-through-te-rewa-rewa": {
    "access": "Use Lake Rotomanu or the open Coastal Walkway approach. Check whether Te Rewa Rewa Bridge is open before planning a through ride. Wind and low cloud can change the view and comfort of the crossing.",
    "guideReview": {
      "scope": "public_observation",
      "accessUrl": "https://www.taranaki.co.nz/visit/everything-to-see-and-do/walking-and-hiking/listing/te-rewa-rewa-bridge",
      "sources": [
        {
          "title": "Taranaki visitor information for Te Rewa Rewa",
          "url": "https://www.taranaki.co.nz/visit/everything-to-see-and-do/walking-and-hiking/listing/te-rewa-rewa-bridge",
          "note": "Regional visitor authority describes the public walk and cycle bridge and approaches."
        },
        {
          "title": "New Plymouth Coastal Walkway",
          "url": "https://www.taranaki.co.nz/visit/everything-to-see-and-do/walking-and-hiking/listing/new-plymouth-coastal-walkway",
          "note": "Public route, shared use and Fitzroy approach."
        }
      ],
      "reviewBy": "2027-02-10",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "new-plymouth-read-the-rock-at-puke-ariki": {
    "access": "Check Puke Ariki’s museum hours separately from the library. It lists a roof works closure for Te Takapou Whāriki from 30 November. The rest of the museum continues to open. Confirm the galleries you want before travelling.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://pukeariki.com/museum/exhibitions/current/whakaruaumoko-active-earth",
      "sources": [
        {
          "title": "Puke Ariki current exhibition",
          "url": "https://pukeariki.com/museum/exhibitions/current/whakaruaumoko-active-earth",
          "note": "Operator’s public exhibits page includes the roof-work notice and gallery boundary."
        },
        {
          "title": "Puke Ariki exhibitions",
          "url": "https://pukeariki.com/museum/exhibitions",
          "note": "Current museum galleries and public visitor route."
        }
      ],
      "reviewBy": "2027-02-08",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "norrkoping-find-an-ordinary-object-in-a-museum-of-work": {
    "access": "Use the staff entrance next to the main entrance on Laxholmen while Holmbron is being replaced. The museum lists work from October to spring 2027. Read the separate step-free arrival information before crossing to the island.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.arbetetsmuseum.se/praktisk-information/information-in-english/",
      "sources": [
        {
          "title": "Arbetets museum: planning your visit",
          "url": "https://www.arbetetsmuseum.se/praktisk-information/information-in-english/",
          "note": "The museum publishes the closure of its main entrance and alternative visitor access due to bridge work."
        },
        {
          "title": "Svenskt Kulturarv: Arbetets museum",
          "url": "https://www.svensktkulturarv.se/oestergoetland/arbetets-museum/",
          "note": "Cultural heritage listing, the site and rotating exhibitions."
        }
      ],
      "reviewBy": "2027-02-17",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "norrkoping-follow-the-water-between-the-mills": {
    "access": "Walk the public Industrilandskapet route with the Norrköping map. Check which bridges are open during the Holmbron replacement. Use signed diversions and leave protected former mill buildings to their visitor routes.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://visit.norrkoping.se/download/18.25b3fb9819dd7732d23292b/1778679442411/sve-Industrilandskapet_folder_2026_online.pdf",
      "sources": [
        {
          "title": "Visit Norrköping: Industrilandskapet map",
          "url": "https://visit.norrkoping.se/download/18.25b3fb9819dd7732d23292b/1778679442411/sve-Industrilandskapet_folder_2026_online.pdf",
          "note": "The local visitor authority identifies the river paths and public former industrial area."
        },
        {
          "title": "Arbetets museum: visitor routes",
          "url": "https://www.arbetetsmuseum.se/praktisk-information/information-in-english/",
          "note": "Current access, including the Holmbron bridge replacement."
        }
      ],
      "reviewBy": "2027-02-08",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "noto-find-the-faces-under-the-balconies": {
    "access": "Use Via Corrado Nicolaci in central Noto to look up at the palace balconies from the street. Check the civic opening and admission if you want to go indoors after the walk.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.italia.it/it/sicilia/siracusa/palazzo-nicolaci",
      "sources": [
        {
          "title": "Italia.it: Palazzo Nicolaci",
          "url": "https://www.italia.it/it/sicilia/siracusa/palazzo-nicolaci",
          "note": "Italy’s tourism authority identifies Palazzo Nicolaci and the architectural features visible outside."
        },
        {
          "title": "Comune di Noto: municipal opening schedule",
          "url": "https://cloud.municipiumapp.it/s3/4659/allegati/allegati-news/siti-museali.pdf",
          "note": "The municipality’s opening schedule and admission categories."
        }
      ],
      "reviewBy": "2027-02-19",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "noto-follow-the-coast-to-the-vendicari-tonnara": {
    "access": "Confirm the Vendicari entrance nearest the old tonnara and check the reserve hours before leaving Noto. Use open paths and plan to return through the same gate.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://comune.noto.sr.it/it/vivere/756811",
      "sources": [
        {
          "title": "Comune di Noto: Tonnara di Vendicari shore",
          "url": "https://comune.noto.sr.it/it/vivere/756811",
          "note": "The Comune di Noto identifies the reserve visitor approach and relevant local notices."
        },
        {
          "title": "Sentieri Siciliani: reaching the Vendicari tonnara",
          "url": "https://www.sentierisiciliani.it/en/nature-reserves/tonnara-di-vendicari",
          "note": "Locally specific access point, walking time and practical path guidance."
        }
      ],
      "reviewBy": "2027-01-30",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "oahu-stop-beside-the-stream-at-liliuokalani-garden": {
    "access": "Enter Liliʻuokalani Botanical Garden at 123 North Kuakini Street. The city lists a 16:30 last entry. Follow current garden notices around the stream and turn back at any posted closure.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.honolulu.gov/dpr/honolulu-botanical-gardens/liliuokalani-botanical-garden/",
      "sources": [
        {
          "title": "Honolulu Parks and Recreation: Liliʻuokalani Botanical Garden",
          "url": "https://www.honolulu.gov/dpr/honolulu-botanical-gardens/liliuokalani-botanical-garden/",
          "note": "Honolulu’s visitor page identifies the main entrance, last admission and garden conditions."
        },
        {
          "title": "Friends of Honolulu Botanical Gardens: gardens",
          "url": "https://www.friendsofhonolulubotanicalgardens.org/gardens",
          "note": "Independently describes the city gardens, their collections and visit information."
        }
      ],
      "reviewBy": "2027-02-16",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "oaxaca-follow-a-fret-around-a-mitla-courtyard": {
    "access": "Use the INAH entrance at the Mitla archaeological site. Check the public opening and which courtyards are reachable on your date. Spaces outside the archaeological visit may have independent access.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.inah.gob.mx/zonas/zona-arqueologica-de-mitla",
      "sources": [
        {
          "title": "INAH: Zona Arqueológica de Mitla",
          "url": "https://www.inah.gob.mx/zonas/zona-arqueologica-de-mitla",
          "note": "The federal archaeological authority identifies the public zone and its entry."
        },
        {
          "title": "INAH: Mitla visitor map",
          "url": "https://lugares.inah.gob.mx/sites/default/files/zonasf/200_mitla.pdf",
          "note": "Names the groups and gives a plan of the site."
        }
      ],
      "reviewBy": "2027-02-13",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "oaxaca-follow-naturally-dyed-thread-to-a-loom": {
    "access": "Arrange a visit through Isaac Vásquez Studio in Teotitlán del Valle. Confirm the hours, language and whether you will see weaving or dyeing during that visit before leaving Oaxaca.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://isaacvasquezstudio.com/visit-the-workshop",
      "sources": [
        {
          "title": "Isaac Vásquez Studio: visit the workshop",
          "url": "https://isaacvasquezstudio.com/visit-the-workshop",
          "note": "The studio identifies the working loom context and a public contact for arranging visits."
        },
        {
          "title": "Visit Mexico: Teotitlán del Valle",
          "url": "https://visitmexico.com/en/destino/2232/teotitlan-del-valle-oaxaca",
          "note": "Regional context for the community’s textile tradition."
        }
      ],
      "reviewBy": "2027-01-30",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "open-the-other-side-of-ellis-island": {
    "access": "Book Save Ellis Island’s 90-minute Hard Hat Tour and buy the required Statue City Cruises ferry separately. Confirm the operator’s recommended departure and its rules for stairs, shoes and age. No EA ferry or tour booking.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-11",
      "accessUrl": "https://saveellisisland.org/tour/",
      "sources": [
        {
          "title": "Save Ellis Island: current Hard Hat Tour",
          "url": "https://saveellisisland.org/tour/",
          "note": "The organisation confirms public tour length and the separate ferry, and describes stairs and access limits."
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
    }
  },
  "paddle-below-waterlands-low-bridges": {
    "access": "Book the Fresh Air trip from Dorpsstraat 21 in Watergang. The operator lists a small guided canoe group and roughly two hours on the water. Confirm conditions and your route from Amsterdam Noord before paying.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-28",
      "accessUrl": "https://www.wetlandssafari.nl/nl/english/2025-2/",
      "sources": [
        {
          "title": "Wetlands Safari: Fresh Air canoe tour",
          "url": "https://www.wetlandssafari.nl/nl/english/2025-2/",
          "note": "Operator lists the guided group size, timing, meeting point and seasonal arrangements."
        },
        {
          "title": "Wetlands Safari: questions and requirements",
          "url": "https://www.wetlandssafari.nl/nl/english/tourinformatie/faq/",
          "note": "Operator guidance on what to bring and how availability or cancellation is handled."
        }
      ]
    }
  },
  "paris-bourse-rotunda": {
    "access": "Use the Bourse de Commerce museum ticket and check which galleries are on view. The museum ordinarily closes Tuesdays and has a later Friday opening. Check bag size before arriving. No EA booking.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-19",
      "accessUrl": "https://www.pinaultcollection.com/en/boursedecommerce/practical-info",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://www.pinaultcollection.com/en/boursedecommerce/practical-info",
          "note": "Pinault Collection confirms public visitor hours, Tuesdays and evening entry patterns."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://www.pinaultcollection.com/en/boursedecommerce/faq",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    }
  },
  "parma-read-the-boxes-at-teatro-regio": {
    "access": "Check the dated visitor calendar and ticket office for Teatro Regio on Strada Garibaldi. The tour and a performance ticket have separate times. Confirm whether the boxes can be seen on your route.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://teatroregioparma.it/en/visit-us/guided-tours/",
      "sources": [
        {
          "title": "Teatro Regio di Parma: guided tours",
          "url": "https://teatroregioparma.it/en/visit-us/guided-tours/",
          "note": "The theatre directs visitors to guided-tour and ticketing information."
        },
        {
          "title": "Teatro Regio di Parma: public venue information",
          "url": "https://teatroregioparma.it/vivi-il-regio/il-tuo-evento-al-regio/",
          "note": "The foundation describes the spaces and their historical interiors."
        }
      ],
      "reviewBy": "2027-02-06",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "parma-read-the-wood-and-depth-at-farnese": {
    "access": "Use Palazzo della Pilotta’s public ticket and check the schedule for Teatro Farnese. The complex publishes extraordinary openings and closures by date. Verify the theatre is included before entering.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://complessopilotta.it/orari/",
      "sources": [
        {
          "title": "Pilotta: current visiting hours and guaranteed routes",
          "url": "https://complessopilotta.it/orari/",
          "note": "The Pilotta operator identifies the theatre and visitor calendar."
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
      "reviewBy": "2027-02-14",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "pinglin-see-how-a-tea-roller-works": {
    "access": "Use the Pinglin Tea Museum’s main visitor entrance. The museum closes on the first Monday and has holiday exceptions. Check whether the Tea Experience Center needs a separate ticket and bring the listed payment method.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.tea.ntpc.gov.tw/tea_en/xmdoc/cont?xsmsid=0G274529331597499543",
      "sources": [
        {
          "title": "Pinglin Tea Museum: admission and hours",
          "url": "https://www.tea.ntpc.gov.tw/tea_en/xmdoc/cont?xsmsid=0G274529331597499543",
          "note": "Official tea museum hours and cash or EasyCard ticket terms."
        },
        {
          "title": "New Taipei City Travel: Pinglin district",
          "url": "https://newtaipei.travel/en/regional/sightseeing/30",
          "note": "Official information linking the museum, local producers and the tea district."
        }
      ],
      "reviewBy": "2027-02-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "pinglin-watch-a-current-from-the-fern-walk": {
    "access": "Start at Pinglin Suspension Bridge and use the signed fern-walk side along the Beishi. The tourism authority also lists a longer river route. Follow the actual loop signs and turn back if work or water blocks the path.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://newtaipei.travel/en/attractions/detail/112335",
      "sources": [
        {
          "title": "New Taipei City Travel: Fishwatching Fern Walk",
          "url": "https://newtaipei.travel/en/attractions/detail/112335",
          "note": "New Taipei visitor authority separates the paths at either end of the suspension bridge."
        },
        {
          "title": "Taiwan Tourism Administration: Beishi riverside route",
          "url": "https://media.taiwan.net.tw/zh-tw/portal/travel/details/attraction_382000000a_402220",
          "note": "Corroborates the route, location and riverside setting."
        }
      ],
      "reviewBy": "2027-02-13",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "pittsburgh-follow-iron-into-a-casting-mould": {
    "access": "Use the Heinz History Center entrance at 1212 Smallman Street. It normally lists 10:00 to 17:00. Check current gallery access if the casting model is your main reason for visiting.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.heinzhistorycenter.org/whats-on/history-center/exhibits/pittsburgh-tradition-of-innovation/",
      "sources": [
        {
          "title": "Heinz History Center: A Tradition of Innovation",
          "url": "https://www.heinzhistorycenter.org/whats-on/history-center/exhibits/pittsburgh-tradition-of-innovation/",
          "note": "Museum hours and visitor information, with separate exhibition notices."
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
      "reviewBy": "2027-02-20",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "pittsburgh-watch-the-cable-drive-at-duquesne": {
    "access": "Use the Duquesne Incline lower station on West Carson Street or the upper station at 1220 Grandview Avenue. Bring the required fare method. The operator lists reopening on 17 December after maintenance, and asks visitors to check service updates.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.duquesneincline.org/",
      "sources": [
        {
          "title": "Duquesne Incline operator: public visit",
          "url": "https://www.duquesneincline.org/",
          "note": "Operator posts the two station approaches, fare terms and 15 to 16 December maintenance."
        },
        {
          "title": "Pittsburgh History & Landmarks Foundation archive",
          "url": "https://phlf.org/wp-content/uploads/2015/05/167_PHLF_NEWS_2004_09.pdf#page=12",
          "note": "Places the opening of the incline and its later preservation in the history of the city’s hillside transport."
        }
      ],
      "reviewBy": "2027-02-06",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "play-a-familiar-game-with-a-giant-controller-in-uji": {
    "access": "Use your Nintendo Account for a public Nintendo Museum ticket. Check the date before building a day in Uji around it, then use the arrival instructions in the confirmation. The Craft & Play workshop has a separate process. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-11",
      "accessUrl": "https://museum.nintendo.com/en/guide/index.html",
      "sources": [
        {
          "title": "Nintendo Museum: tickets and visit",
          "url": "https://museum.nintendo.com/en/guide/index.html",
          "note": "Official museum tickets, arrival instructions and separate workshop reservation."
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
    }
  },
  "portland-oaks-park-public-roller-skate": {
    "access": "Choose the public roller-skating session at Oaks Park from the current calendar. Confirm hours, any age rules and whether you need skate rental. Adult sessions and special events have different entry.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-16",
      "accessUrl": "https://www.oakspark.com/roller-skating-rink",
      "sources": [
        {
          "title": "Oaks Park roller rink",
          "url": "https://www.oakspark.com/roller-skating-rink",
          "note": "Operator’s roller-rink programme, public and special sessions."
        },
        {
          "title": "Oaks Park visitor information",
          "url": "https://www.oakspark.com/",
          "note": "Park access and the distinction between rink and amusement park hours."
        }
      ]
    }
  },
  "portland-rise-from-the-waterfront-in-a-tram": {
    "access": "Board at the South Waterfront terminal. The city usually runs the tram Monday through Saturday, with different Saturday hours and posted holiday closures. Check current status and buy a same-day round trip.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.portland.gov/transportation/portland-aerial-tram",
      "sources": [
        {
          "title": "Portland Bureau of Transportation",
          "url": "https://www.portland.gov/transportation/portland-aerial-tram",
          "note": "City publishes service, holiday closure terms and round-trip tickets."
        },
        {
          "title": "Portland Aerial Tram fares",
          "url": "https://www.gobytram.com/fare",
          "note": "Same-day round trip, payment and fare conditions."
        }
      ],
      "reviewBy": "2027-02-16",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "portland-slow-your-step-in-the-tea-garden": {
    "access": "Check the Portland Japanese Garden’s date-specific hours, then reserve entry if timing is tight. Look for last admission and any part of the garden affected by a seasonal event.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://japanesegarden.org/",
      "sources": [
        {
          "title": "Portland Japanese Garden visitor information",
          "url": "https://japanesegarden.org/",
          "note": "The official calendar distinguishes public garden opening and separately dated exhibitions."
        },
        {
          "title": "Portland Japanese Garden tea garden",
          "url": "https://japanesegarden.org/garden-spaces/tea-garden/",
          "note": "The tea garden’s physical setting and relationship to tea ceremony."
        }
      ],
      "reviewBy": "2027-02-12",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "quebec-city-cross-the-st-lawrence-to-levis": {
    "access": "For the Québec to Lévis crossing, check both departures and arrive at 10 rue des Traversiers. Foot passengers cannot reserve this ferry. Follow the operator’s current fare and boarding instructions.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.traversiers.com/en/our-ferries/quebec-city-levis-ferry/schedule",
      "reviewBy": "2027-02-12",
      "sources": [
        {
          "title": "Société des traversiers du Québec | Québec–Lévis schedule",
          "url": "https://www.traversiers.com/en/our-ferries/quebec-city-levis-ferry/schedule",
          "note": "Provincial ferry operator confirms no reservation and publishes current service and fares."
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
      "checkedOn": "2026-12-17"
    }
  },
  "quebec-city-read-the-river-in-two-museum-rooms": {
    "access": "At 85 rue Dalhousie, check public admission and the hours of the two galleries. The museum closes 25 December and 1 January. In Other Words, Québec closes for maintenance from 25 to 29 January 2027.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://mcq.org/en/discover/exhibitions/in-other-words-quebec/",
      "reviewBy": "2027-01-24",
      "sources": [
        {
          "title": "Musée de la civilisation | In Other Words, Québec",
          "url": "https://mcq.org/en/discover/exhibitions/in-other-words-quebec/",
          "note": "Museum lists the permanent exhibition and its exact January maintenance dates."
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
      "checkedOn": "2026-12-17"
    }
  },
  "queenstown-walk-the-shore-both-ways": {
    "access": "Use the public lakefront path into Queenstown Gardens. Read any council signs for the conifer replacement work and take open paths around the peninsula.",
    "guideReview": {
      "scope": "public_observation",
      "accessUrl": "https://www.qldc.govt.nz/your-council/council-projects/te-kararo-queenstown-gardens",
      "sources": [
        {
          "title": "Queenstown Lakes District Council, Te Kararo",
          "url": "https://www.qldc.govt.nz/your-council/council-projects/te-kararo-queenstown-gardens",
          "note": "Council visitor project page documents the public garden and ongoing tree management."
        },
        {
          "title": "Department of Conservation, Queenstown walking routes",
          "url": "https://www.doc.govt.nz/globalassets/documents/parks-and-recreation/tracks-and-walks/otago/queenstown-day-walks-bike-trails-brochure.pdf#page=9",
          "note": "Identifies the garden loop and distance."
        }
      ],
      "reviewBy": "2027-02-14",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "queenstown-watch-the-earnslaw-engines-turn": {
    "access": "Reserve the TSS Earnslaw from Steamer Wharf and check that your departure names the steamship. The operator’s public lake cruise lasts about 90 minutes. Reconfirm if maintenance changes the vessel.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://www.realnz.com/en/experiences/day-cruises/tss-earnslaw-lake-cruises/",
      "sources": [
        {
          "title": "RealNZ TSS Earnslaw Lake Cruise",
          "url": "https://www.realnz.com/en/experiences/day-cruises/tss-earnslaw-lake-cruises/",
          "note": "Operator distinguishes the steamship route and gives its return duration and departure."
        },
        {
          "title": "Queenstown to Walter Peak sailing information",
          "url": "https://wharf.tidtabell.me/queenstown-walter-peak-ferry-timetable/",
          "note": "Independent timetable context and differentiation from other vessels."
        }
      ],
      "reviewBy": "2027-02-09",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "ravenna-follow-the-turn-in-san-vitales-gold": {
    "access": "Check the Ravenna Pass for your day. The winter timetable lists 10:00 to 17:00, last entry 16:30, with holiday exceptions. San Vitale and the nearby Galla Placidia mausoleum can have different admission rules.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.ravennapass.com/opening-hours/",
      "sources": [
        {
          "title": "Ravenna Pass, monument hours",
          "url": "https://www.ravennapass.com/opening-hours/",
          "note": "Monument operator confirms winter hours and lists included venues requiring timeslots."
        },
        {
          "title": "Ravenna Tourism, San Vitale",
          "url": "https://www.turismo.ra.it/en/culture-and-history/religious-buildings/basilica-san-vitale/",
          "note": "Basilica context, mosaic subjects and current visit details."
        }
      ],
      "reviewBy": "2027-02-26",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "ravenna-read-classe-from-the-sugar-works": {
    "access": "Use Via Classense 29 for Classis Ravenna in the old sugar works. Plan the train or bus separately and check the museum’s last entry. Temporary exhibitions may have their own arrangements.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://classisravenna.it/il-museo/",
      "sources": [
        {
          "title": "Classis Ravenna, museum and collections",
          "url": "https://classisravenna.it/il-museo/",
          "note": "Museum visitor information and current exhibitions at the Classe address."
        },
        {
          "title": "Ravenna Tourism, Classis public visit",
          "url": "https://www.turismo.ra.it/cultura-e-storia/musei-biblioteche/museo-classis-ravenna",
          "note": "Current hours, transport from the centre, tickets and access."
        }
      ],
      "reviewBy": "2027-02-14",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "reunion-follow-the-coast-from-bel-air-light": {
    "access": "Use Rue du Phare near Sainte-Suzanne. The local tourism office lists the lighthouse grounds and nearby shore. Ask which paths are open and check wind or surf before leaving the public area.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.tourismenordreunion.re/a-voir-a-faire/culture-et-musees/le-phare-de-bel-air",
      "sources": [
        {
          "title": "OTI Nord: Le Phare de Bel-Air",
          "url": "https://www.tourismenordreunion.re/a-voir-a-faire/culture-et-musees/le-phare-de-bel-air",
          "note": "Intercommunal tourism office identifies Bel Air lighthouse and the local coast."
        },
        {
          "title": "OTI Nord: Sainte-Suzanne",
          "url": "https://www.tourismenordreunion.re/destination-nord/sainte-suzanne",
          "note": "Connects the lighthouse and coastal path to Le Bocage."
        }
      ],
      "reviewBy": "2027-02-05",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "reunion-watch-niagara-appear-beyond-the-cane": {
    "access": "Use the Cascade Niagara route from Sainte-Suzanne. Check the tourism office and weather for access and parking. After heavy rain, follow local restrictions and stay out of moving water.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.tourismenordreunion.re/blog/2026/09/24/la-cascade-niagara",
      "sources": [
        {
          "title": "OTI Nord: Cascade Niagara",
          "url": "https://www.tourismenordreunion.re/blog/2026/09/24/la-cascade-niagara",
          "note": "Local tourism office identifies the Cascade Niagara visitor approach."
        },
        {
          "title": "OTI Nord: outdoor routes and conditions",
          "url": "https://www.tourismenordreunion.re/a-voir-a-faire/nature-et-randonnees",
          "note": "Distinguishes coastal and river access and warns of sudden high water."
        }
      ],
      "reviewBy": "2027-02-06",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "ride-between-buenos-aires-city-stories": {
    "access": "Pick the South Circuit with BA Bikes and confirm the meeting address, route and departure time in your booking. Other routes use separate times. No EA combined booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-07",
      "accessUrl": "https://buenosairesbiketours.com/tours/",
      "sources": [
        {
          "title": "BA Bikes: South Circuit booking",
          "url": "https://buenosairesbiketours.com/tours/",
          "note": "BA Bikes lists public circuit options and the correct route booking."
        },
        {
          "title": "BA Bikes: practical questions",
          "url": "https://buenosairesbiketours.com/faqs/",
          "note": "BA Bikes answers practical questions about equipment, routes and meeting instructions."
        }
      ]
    }
  },
  "ride-from-alley-to-river": {
    "access": "Request the Kyoto backstreet cycling visit at least two days ahead and wait for confirmation. The operator lists a rate change for dates from 3 January 2027. Confirm equipment and weather arrangements. EA does not book or receive commission.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-04",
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
          "note": "The operator gives public tour, booking lead time, route and dated price change."
        },
        {
          "title": "Kyoto City Official Travel Guide: cycling in Kyoto",
          "url": "https://kyoto.travel/en/getting-around/bike/",
          "note": "Official city guidance on mixed cycling conditions, slowing or dismounting where needed and the requirement to use designated bicycle parking."
        }
      ]
    }
  },
  "ride-new-yorks-island-without-the-traffic": {
    "access": "Check the Trust’s ferry schedules and tickets from the Battery Maritime Building. NYC Ferry uses its own schedule and fare. Confirm the winter island hours and bike hire before starting. No EA ferry booking.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-11",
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
          "note": "The Trust identifies both ferry operators, winter hours and how to get to the island."
        },
        {
          "title": "Governors Island: current visitor information",
          "url": "https://www.govisland.com/plan-your-visit",
          "note": "The Trust lists winter island hours and the Manhattan ferry from 10 South Street."
        }
      ]
    }
  },
  "rotorua-see-which-cuts-come-first-at-te-puia": {
    "access": "Book Te Rā Guided Experience and check in 15 minutes early. Ask what artisan work you can see on your selected route and follow the hosts’ directions. A haka or meal belongs to a separately named ticket.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://www.tepuia.com/experiences/",
      "sources": [
        {
          "title": "Te Puia public experiences",
          "url": "https://www.tepuia.com/experiences/",
          "note": "Te Puia distinguishes the Te Rā tour and additional formats and gives the check-in time."
        },
        {
          "title": "Tourism New Zealand, Te Rā Guided Experience",
          "url": "https://www.newzealand.com/au/plan/business/te-puia/",
          "note": "Documents ordinary visitor observation of carving and weaving in the institute."
        }
      ],
      "reviewBy": "2027-02-13",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "rotorua-walk-the-museums-story-outside": {
    "access": "Meet outside Rotorua Museum in Government Gardens on Oruawhata Drive. The museum lists a free 11:00 volunteer walk. Check the date’s notice. The building is closed for strengthening and the walk stays outside.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://rotoruamuseum.co.nz/events/details/guided-tours-of-government-gardens/",
      "sources": [
        {
          "title": "Rotorua Museum Government Gardens tours",
          "url": "https://rotoruamuseum.co.nz/events/details/guided-tours-of-government-gardens/",
          "note": "Operator confirms the outdoor programme, start time and closed museum building."
        },
        {
          "title": "Rotorua Museum, museum project",
          "url": "https://rotoruamuseum.co.nz/museum-project/",
          "note": "Background on the closed bathhouse and redevelopment."
        }
      ],
      "reviewBy": "2027-02-12",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "sacred-valley-follow-brine-into-the-maras-pans": {
    "access": "Use the public Maras salt pans ticket point and stay on the permitted viewpoints. The tourism inventory lists a separate entry ticket from the archaeological park. Check the approach and cash or card before travel.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=1813",
      "sources": [
        {
          "title": "MINCETUR: Salineras de Maras inventory",
          "url": "https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=1813",
          "note": "Peru’s official site inventory describes controlled public admission to the salt pans."
        },
        {
          "title": "Associated Press: harvesting at Maras",
          "url": "https://apnews.com/article/56bf87bc07e62ecee0f5b64eb4b21e2e",
          "note": "Reports how local salt workers use the pans and how rainfall changes production."
        }
      ],
      "reviewBy": "2027-02-08",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "salzburg-follow-beer-from-brewhouse-to-bottle": {
    "access": "Book Stiegl’s Brewery Tour in Salzburg, checking the listed language and departure. The brewery describes production access during the tour. Ask what is operating before buying.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://www.brauwelt.at/brewery-tour/",
      "sources": [
        {
          "title": "Stiegl guided brewery visit",
          "url": "https://www.brauwelt.at/brewery-tour/",
          "note": "Operator describes a publicly bookable brewery tour with entry to production areas."
        },
        {
          "title": "Stiegl visit questions",
          "url": "https://www.brauwelt.at/en/faqs/",
          "note": "Booking details, accessibility and operator conditions."
        }
      ],
      "reviewBy": "2027-02-10",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "salzburg-look-from-the-cathedral-loft": {
    "access": "Enter the DomQuartier from Residenzplatz through the Alte Residenz. The organ loft usually closes for about 45 minutes around Music at Noon and may close during services. Check the current circuit before buying.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.domquartier.at/en/visit/ticket-prices-hours/",
      "sources": [
        {
          "title": "DomQuartier tickets and hours",
          "url": "https://www.domquartier.at/en/visit/ticket-prices-hours/",
          "note": "DomQuartier lists the organ loft closure and routes around the cathedral museum."
        },
        {
          "title": "DomQuartier route",
          "url": "https://www.domquartier.at/en/tour/",
          "note": "Explains the connection between the state rooms and the cathedral loft."
        }
      ],
      "reviewBy": "2027-02-11",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "samarkand-order-plov-before-the-pot-empties": {
    "access": "Go to Osh Markazi No. 1 at 12 Ibn Sino Street towards the start of lunch. Check the day’s plov before going out of your way. An open dining room does not guarantee a portion late in the day.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://sam.uz/en/restaurants/samarqand-osh-markazi-1",
      "sources": [
        {
          "title": "Samarkand visitor directory: Samarqand Osh Markazi No. 1",
          "url": "https://sam.uz/en/restaurants/samarqand-osh-markazi-1",
          "note": "Local visitor listing identifies the address, midday service and possibility of selling out."
        },
        {
          "title": "Safron Uzbekistan: Osh Markazi No. 1",
          "url": "https://www.safron.uz/restaurants/osh-markazi-n-1-plov-centre-samarkand",
          "note": "Confirms Ibn Sino Street and the short lunch service window."
        }
      ],
      "reviewBy": "2027-01-28",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "samarkand-read-the-arc-under-kuhak-hill": {
    "access": "Choose the Ulugh Beg Observatory complex north of central Samarkand. Confirm the museum and the surviving arc’s opening on the day, and check entry on holidays.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://uzbekistan.travel/en/o/ulugbek-observatory/",
      "sources": [
        {
          "title": "Uzbekistan Travel: Ulugh Beg Observatory",
          "url": "https://uzbekistan.travel/en/o/ulugbek-observatory/",
          "note": "Uzbekistan’s tourism authority identifies the site, museum context and its surviving instrument."
        },
        {
          "title": "Samarkand local visitor directory: observatory",
          "url": "https://sam.uz/en/places/ulugbek-rasadxonasi",
          "note": "Locates the site and gives published admission information."
        }
      ],
      "reviewBy": "2027-02-16",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "santa-fe-ask-for-red-and-green-on-one-plate": {
    "access": "Use The Shed at 113½ East Palace Avenue. The restaurant lists walk-up lunch from 11:00 to 14:30 and a different process for dinner reservations. Check holiday hours and ask about chile heat first.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://sfshed.com/",
      "sources": [
        {
          "title": "The Shed: current hours and booking",
          "url": "https://sfshed.com/",
          "note": "Restaurant’s current lunch and dinner access and address."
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
      "reviewBy": "2027-02-10",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "santa-fe-follow-the-shadow-into-an-adobe-courtyard": {
    "access": "Book at 217 Johnson Street and check the programme for the Abiquiú home exhibition. The museum normally closes Wednesdays. A visit to the actual home is separately arranged and is not included in the gallery ticket.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.okeeffemuseum.org/exhibitions/spaces-of-becoming/",
      "sources": [
        {
          "title": "Georgia O’Keeffe Museum: Spaces of Becoming",
          "url": "https://www.okeeffemuseum.org/exhibitions/spaces-of-becoming/",
          "note": "Museum listing confirms the current Adobe home exhibition, not private access to the site."
        },
        {
          "title": "Georgia O’Keeffe Museum: hours and addresses",
          "url": "https://www.okeeffemuseum.org/hours-and-locations/",
          "note": "Separates the gallery, house visit and archive and confirms public admission."
        }
      ],
      "reviewBy": "2027-02-19",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "santa-fe-meow-wolf-house": {
    "access": "Select House of Eternal Return in Santa Fe. Check whether your ticket is timed or flexible and which date it covers. Other Meow Wolf locations and events use separate tickets.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-17",
      "accessUrl": "https://meowwolf.com/visit/santa-fe",
      "sources": [
        {
          "title": "Meow Wolf Santa Fe",
          "url": "https://meowwolf.com/visit/santa-fe",
          "note": "Operator distinguishes Santa Fe entry types and separate event programmes."
        },
        {
          "title": "Inside House of Eternal Return",
          "url": "https://meowwolf.com/visit/santa-fe/sneak-peek",
          "note": "Primary visual and narrative context for the Santa Fe installation."
        }
      ]
    }
  },
  "santos-coffee-exchange-cup": {
    "access": "Choose the former Coffee Exchange museum in Santos and check its admission and opening. The café keeps its own hours and coffee purchases are separate.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-15",
      "accessUrl": "https://www.museudocafe.org.br/visite",
      "sources": [
        {
          "title": "Museu do Café visitor information",
          "url": "https://www.museudocafe.org.br/visite",
          "note": "Museum identifies the exchange building and public hours."
        },
        {
          "title": "Santos tourism coffee museum café",
          "url": "https://www.turismosantos.com.br/pt-br/content/cafeteria-do-museu-do-caf%C3%A9",
          "note": "City listing for the café, its coffee offer and hours."
        }
      ]
    }
  },
  "santos-notice-the-forest-beside-the-beach": {
    "access": "Enter the Orquidário from Praça Washington and check the current last admission. The park usually opens Tuesday to Sunday. Follow the public route and check any animal or garden area closures.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://turismosantos.com.br/pt-br/content/orquidario",
      "sources": [
        {
          "title": "Santos visitor directory",
          "url": "https://turismosantos.com.br/pt-br/content/orquidario",
          "note": "Santos tourism identifies public park access and visitor opening."
        },
        {
          "title": "City of Santos, Orquidário",
          "url": "https://www.santos.sp.gov.br/?q=local/orquidario",
          "note": "Municipal listing for the park at José Menino."
        }
      ],
      "reviewBy": "2027-02-16",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "santos-read-a-tool-at-the-port-museum": {
    "access": "Go to the Port of Santos museum in the Macuco cultural complex. Check current hours and use the group request if more than ten people are coming.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.portodesantos.com.br/comunidade-sustentabilidade/comunidade/complexo-cultural/museu/",
      "sources": [
        {
          "title": "Port Authority of Santos museum page",
          "url": "https://www.portodesantos.com.br/comunidade-sustentabilidade/comunidade/complexo-cultural/museu/",
          "note": "Port authority identifies the public museum, collection and group booking route."
        },
        {
          "title": "Municipality of Santos profile of the port museum",
          "url": "https://www.santos.sp.gov.br/?q=noticia/maior-porto-da-america-latina-tem-a-historia-preservada-em-museu-em-santos",
          "note": "Guide and examples of displayed port equipment."
        }
      ],
      "reviewBy": "2027-02-13",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "sao-lourenco-go-by-steam-into-the-mantiqueira": {
    "access": "Pick a listed Trem das Águas departure from São Lourenço. Verify whether the booked trip uses steam and check the boarding location and accessibility before paying.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://www.tremdasaguas.tur.br/",
      "sources": [
        {
          "title": "ABPF: official Trem das Águas",
          "url": "https://www.tremdasaguas.tur.br/",
          "note": "Rail operator lists public departures and visit terms for the heritage route."
        },
        {
          "title": "Trem das Águas: visitor information",
          "url": "https://www.tremdasaguas.tur.br/informacoes/",
          "note": "Current departures, reservations, return and practical timing."
        }
      ],
      "reviewBy": "2027-01-30",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "seattle-kexp-live-studio-viewing": {
    "access": "Choose a KEXP performance marked open to the public. Collect a ticket in person from 90 minutes ahead and return to line up 15 minutes before the set. Entry is limited by the room and doors close before the performance.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-11",
      "accessUrl": "https://www.kexp.org/visit/in-studio/",
      "sources": [
        {
          "title": "KEXP public in-studio viewing",
          "url": "https://www.kexp.org/visit/in-studio/",
          "note": "KEXP confirms public session labels, in-person ticket release and return time."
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
    }
  },
  "set-one-bell-in-motion": {
    "access": "Select a weekday visitor session at St Clements Ringing Centre and confirm your appointment. Check age, step access and whether you can try one of the bells on the chosen date. EA does not book or receive commission.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-03",
      "accessUrl": "https://bells-of-st-clements.org.uk/",
      "sources": [
        {
          "title": "St Clement's Ringing Centre: public ringing experience",
          "url": "https://bells-of-st-clements.org.uk/",
          "note": "The operator describes the new bells and public experience options."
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
    }
  },
  "sharjah-follow-the-sky-from-astrolabe-to-dome": {
    "access": "Visit the Sharjah Museum of Islamic Civilization in Al Majarrah. Check its Friday schedule and holiday exceptions before leaving. Ask about access or interpretation for the specific gallery you want to see.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.sharjahmuseums.ae/en-US/Museums/Sharjah-Museum-of-Islamic-Civilization",
      "sources": [
        {
          "title": "Sharjah Museums Authority, Museum of Islamic Civilisation",
          "url": "https://www.sharjahmuseums.ae/en-US/Museums/Sharjah-Museum-of-Islamic-Civilization",
          "note": "Museum public entry, weekday and Friday hours and booking guidance."
        },
        {
          "title": "Visit Sharjah, Museum of Islamic Civilisation",
          "url": "https://www.visitsharjah.com/en/activities/culture/sharjah-museum-of-islamic-civilization/",
          "note": "Identifies the astrolabes and the ceiling mosaic in the former souq."
        }
      ],
      "reviewBy": "2027-02-16",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "sharjah-rain-room-slow-walk": {
    "access": "Choose a dated Rain Room slot in Sharjah. The ticket calendar shows maintenance days when the room cannot be entered. Check group size, child terms and the photography rules for ordinary admission.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-09",
      "accessUrl": "https://rainroom.sharjahart.org/getTicket.htm",
      "sources": [
        {
          "title": "Rain Room tickets",
          "url": "https://rainroom.sharjahart.org/getTicket.htm",
          "note": "Artist venue’s current public time slots and maintenance messages."
        },
        {
          "title": "Rain Room visit conditions",
          "url": "https://rainroom.sharjahart.org/terms.htm",
          "note": "Movement, clothing, footwear and photography conditions for entering the work."
        }
      ]
    }
  },
  "sharjah-read-the-waterline-from-a-wasit-hide": {
    "access": "Use Wasit Wetland Centre’s public visitor entry in Sharjah and check room opening before travelling. Ask whether the hides or visitor facilities you want are available.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.moccae.gov.ae/ar/knowledge/ecotourism/wasit-nature-reserve",
      "sources": [
        {
          "title": "UAE Ministry of Climate Change and Environment, Wasit",
          "url": "https://www.moccae.gov.ae/ar/knowledge/ecotourism/wasit-nature-reserve",
          "note": "The environment ministry publishes visitor route and centre booking contact."
        },
        {
          "title": "Visit Sharjah, Wasit Nature Reserve",
          "url": "https://www.visitsharjah.com/en/activities/nature-and-wildlife/wasit-nature-reserve/",
          "note": "Names the visitor centre, hides and public visit conditions."
        }
      ],
      "reviewBy": "2027-02-14",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "sinj-follow-a-clay-pipe-back-to-grad": {
    "access": "Use the Cetina Region Museum entrance at Andrije Kačića Miošića 5. Check the shorter Saturday opening and arrange a Sunday visit directly if needed. Confirm any holiday exception.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://mck-sinj.hr/kontakt/",
      "sources": [
        {
          "title": "Muzej Cetinske krajine: address and opening hours",
          "url": "https://mck-sinj.hr/kontakt/",
          "note": "The museum identifies its current visitor address and hours."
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
      "reviewBy": "2027-02-18",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "sinj-see-the-cetina-plain-from-grad": {
    "access": "Follow public signs to Tvrđava Grad above Sinj. Kamičak is a separate stop. Use the open path and skip slick or restricted ground after rain.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.visitsinj.hr/hr/sto-vidjeti/znamenitosti/tvrdjava-grad",
      "sources": [
        {
          "title": "Visit Sinj: Tvrđava Grad",
          "url": "https://www.visitsinj.hr/hr/sto-vidjeti/znamenitosti/tvrdjava-grad",
          "note": "The Sinj visitor authority identifies the fortress and local approach."
        },
        {
          "title": "Split-Dalmatia County Tourist Board: Fortress Grad",
          "url": "https://www.dalmatia.hr/activities/tvrdava-grad/",
          "note": "Regional confirmation of the site and relationship to settlement below it."
        }
      ],
      "reviewBy": "2027-02-10",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "st-louis-find-the-hotel-stone-in-a-public-park": {
    "access": "Use the Fountain Pond pin on the public Tower Grove Park map for the stone ruins. Walk from an open park entrance and check local closing. The Botanical Garden nearby has separate entry.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.towergroveparkmap.org/fountain-pond-ruins",
      "sources": [
        {
          "title": "Tower Grove Park: Fountain Pond & Ruins",
          "url": "https://www.towergroveparkmap.org/fountain-pond-ruins",
          "note": "Official park map identifies Fountain Pond and the stone rockery."
        },
        {
          "title": "City of St Louis: Tower Grove Park",
          "url": "https://www.stlouis-mo.gov/parks/parks/browse-parks/view-park.cfm?parkID=115",
          "note": "Municipal park details, address and ordinary public access."
        }
      ],
      "reviewBy": "2027-02-16",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "st-louis-take-a-route-through-a-reused-warehouse": {
    "access": "Book City Museum for the Washington Avenue entrance. Check whether the rooftop or outdoor route is operating. Read the access guidance if climbing or enclosed spaces could affect the visit.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://citymuseum.org/plan-your-visit/things-to-know/hours/",
      "sources": [
        {
          "title": "City Museum: opening hours",
          "url": "https://citymuseum.org/plan-your-visit/things-to-know/hours/",
          "note": "The operator posts general admission and the separate availability of individual areas."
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
      "reviewBy": "2027-02-17",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "stuttgart-follow-the-vine-rows-up-from-uhlbach": {
    "access": "Take local transport to Uhlbach and follow the published vineyard route. Check conditions and return departures before walking uphill. Winery or museum entry uses separate arrangements.",
    "guideReview": {
      "scope": "public_observation",
      "accessUrl": "https://www.stuttgart-tourist.de/a-weinwanderweg-obertuerkheim-uhlbach-rotenberg-untertuerkheim/1",
      "sources": [
        {
          "title": "Stuttgart Tourism: Weinwanderweg",
          "url": "https://www.stuttgart-tourist.de/a-weinwanderweg-obertuerkheim-uhlbach-rotenberg-untertuerkheim/1",
          "note": "Stuttgart’s visitor authority identifies the public route from Uhlbach."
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
      "reviewBy": "2027-01-30",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "stuttgart-porsche-factory-walk": {
    "access": "Porsche lists no factory departures from 19 December 2026 through 18 January 2027. Choose a published slot outside those dates. A Porsche Museum admission does not include entry to the factory.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-24",
      "accessUrl": "https://www.porsche.com/international/aboutporsche/porschemuseum/tours/factorytours/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://www.porsche.com/international/aboutporsche/porschemuseum/tours/factorytours/",
          "note": "Operator’s maintenance break, timed open tours and museum separation."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://www.porsche.com/international/aboutporsche/porschemuseum/openinghoursandprices/",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    }
  },
  "stuttgart-read-a-curve-between-two-galleries": {
    "access": "Enter the Staatsgalerie at Konrad-Adenauer-Straße 30–32. Use the venue’s current timetable, including the later Thursday opening. Check galleries for exhibitions and temporary access changes.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.stuttgart.de/en/tourismus/sehenswuerdigkeiten/staatsgalerie",
      "sources": [
        {
          "title": "City of Stuttgart: State Gallery",
          "url": "https://www.stuttgart.de/en/tourismus/sehenswuerdigkeiten/staatsgalerie",
          "note": "Stuttgart’s official city listing gives admission, current hours and collection access."
        },
        {
          "title": "Stuttgart Marketing: Architecture in Stuttgart",
          "url": "https://presse.stuttgart-tourist.de/en/kunst-und-kultur/architektur-in-stuttgart",
          "note": "Places the extension in the city’s later architectural history."
        }
      ],
      "reviewBy": "2027-02-18",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "swakopmund-taste-kabeljou-at-the-jetty": {
    "access": "Reserve through The Tug at the Swakopmund jetty. Check regular evening hours and any lunch exception for your date. Ask which fish is available before planning the meal around kabeljou.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://www.the-tug.com/",
      "sources": [
        {
          "title": "The Tug: bookings and current operating hours",
          "url": "https://www.the-tug.com/",
          "note": "Restaurant posts opening, reservation and deposit terms."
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
      "reviewBy": "2027-02-01",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "swakopmund-trace-the-wagon-out-of-the-port": {
    "access": "Enter the Swakopmund Museum at the Mole and check the society’s public opening notice. Arrange a Namibian Sign Language guide in advance if needed. Group terms differ from general admission.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://sciswk.com/public/swakopmund_museum",
      "sources": [
        {
          "title": "Scientific Society Swakopmund: museum hours and visitor information",
          "url": "https://sciswk.com/public/swakopmund_museum",
          "note": "Museum operator publishes access and advance arrangements for interpretation."
        },
        {
          "title": "Museums Association of Namibia: coastal museums",
          "url": "https://www.museums.com.na/museums/coast",
          "note": "Lists the institution and describes its historical and technical collections."
        }
      ],
      "reviewBy": "2027-02-18",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "takaoka-find-the-firebreak-in-a-street-wall": {
    "access": "Walk from Takaoka Station towards Yamachōsuji with the city map. Use the street-facing view of the old fire-resistant houses and leave time for snow or rain. Indoor visits have their own hours.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://visit-toyama-japan.com/en/travel-inspiration/takaoka_history",
      "sources": [
        {
          "title": "Visit Toyama: historic Takaoka on foot",
          "url": "https://visit-toyama-japan.com/en/travel-inspiration/takaoka_history",
          "note": "Toyama tourism describes the fireproof building techniques and public walking area."
        },
        {
          "title": "Takaoka city tourism map",
          "url": "https://www.takaoka.or.jp/lsc/upfile/download/0000/0048/48_1_file.pdf#page=3",
          "note": "Locates the district, temple and related visitor sights."
        }
      ],
      "reviewBy": "2027-02-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "takaoka-follow-three-gates-into-a-courtyard": {
    "access": "Use the Zuiryūji visitor entrance from the south side of Takaoka Station. Check the short winter opening and last admission. A zazen session is a separate religious activity.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://visit-toyama-japan.com/en/places-to-go/21009",
      "sources": [
        {
          "title": "Visit Toyama: Zuiryūji Temple",
          "url": "https://visit-toyama-japan.com/en/places-to-go/21009",
          "note": "Regional visitor authority lists the temple route, opening and separate practice dates."
        },
        {
          "title": "National Treasure Buildings database: Zuiryūji",
          "url": "https://hosp.jp/kokuho/en/s/19.html",
          "note": "Names the gate and two halls connected by covered corridors."
        }
      ],
      "reviewBy": "2027-02-06",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "tartu-choose-a-pastry-across-from-the-university": {
    "access": "Visit Werner at Ülikooli 11 in Tartu. Check the café’s hours and ask which cakes are at the counter. This can fit as a short stop between visits.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://www.werner.ee/",
      "sources": [
        {
          "title": "Werner Café, current hours and history",
          "url": "https://www.werner.ee/",
          "note": "The café’s visitor information identifies its public counter and location."
        },
        {
          "title": "Visit Tartu, Café Werner",
          "url": "https://visittartu.com/objekt/cafe-werner/",
          "note": "Public location, visitor hours and the café’s place in the city."
        }
      ],
      "reviewBy": "2027-02-08",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "tartu-read-a-garment-across-the-urals": {
    "access": "Use Entrance A at Muuseumi tee 2 for the Estonian National Museum. Check current Tuesday-to-Sunday admission and the exhibition access and language you want.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.erm.ee/en/exhibitions/echo-of-the-urals/",
      "sources": [
        {
          "title": "Estonian National Museum, Echo of the Urals",
          "url": "https://www.erm.ee/en/exhibitions/echo-of-the-urals/",
          "note": "Museum visitor ticket information and public entry."
        },
        {
          "title": "Estonian National Museum, visitor information",
          "url": "https://www.erm.ee/en/visit/",
          "note": "Public museum visitor information and current notices."
        }
      ],
      "reviewBy": "2027-02-17",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "taste-the-roca-brothers-girona": {
    "access": "Reserve specifically at El Celler de Can Roca in Girona. The restaurant requests a card to hold the reservation. Check the cancellation terms and the current menu for your party before confirming. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-12",
      "accessUrl": "https://cellercanroca.com/en/reservation-information/",
      "sources": [
        {
          "title": "El Celler: reservations",
          "url": "https://cellercanroca.com/en/reservation-information/",
          "note": "Restaurant’s current public booking terms and card requirement."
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
    }
  },
  "tbilisi-follow-silk-from-cocoon-to-cloth": {
    "access": "Use the State Silk Museum entrance at 6 Giorgi Tsabadze Street. It lists 11:00 to 18:00 Tuesday to Saturday. Check the current ticket price and holiday notices before travelling.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://silkmuseum.ge/en/visit",
      "sources": [
        {
          "title": "State Silk Museum visitor information",
          "url": "https://silkmuseum.ge/en/visit",
          "note": "Operator’s public museum address, hours and ticketing."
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
      "reviewBy": "2027-02-19",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "tbilisi-try-khinkali-with-and-without-herbs": {
    "access": "Choose Daphna’s 29 Giorgi Atoneli Street location. Ask which khinkali are available and whether there is a minimum order per type before choosing a comparison.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://daphna.ge/",
      "sources": [
        {
          "title": "Café Daphna: Tbilisi address and hours",
          "url": "https://daphna.ge/",
          "note": "Restaurant’s public branch and menu information."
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
      "reviewBy": "2027-02-08",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "tirana-pick-a-morning-bite-at-the-new-bazaar": {
    "access": "Go to Avni Rustemi Square in Tirana in the morning. Look for an open stall and ask what is freshest. The market’s individual sellers keep different hours.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://akt.gov.al/en/atraksionet/pazari-i-ri/",
      "sources": [
        {
          "title": "Albanian National Tourism Agency: New Bazaar",
          "url": "https://akt.gov.al/en/atraksionet/pazari-i-ri/",
          "note": "Albanian tourism authority identifies the public bazaar’s location and food setting."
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
      "reviewBy": "2027-02-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "tirana-watch-the-grid-fall-away-on-the-dajti-lift": {
    "access": "Use the Dajti Ekspres lower terminal in Linzë. Buy a same-day ticket and check the last descent before boarding. The usual Tuesday closure and holiday service can vary.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://dajtiekspres.com/rates-and-opening-hours/",
      "sources": [
        {
          "title": "Dajti Ekspres: tickets and hours",
          "url": "https://dajtiekspres.com/rates-and-opening-hours/",
          "note": "Operator confirms ticket day validity and public terminal."
        },
        {
          "title": "Dajti Ekspres: plan your visit",
          "url": "https://dajtiekspres.com/",
          "note": "Lower station access and operator announcements."
        }
      ],
      "reviewBy": "2027-02-05",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "toronto-great-hall-to-the-concourse": {
    "access": "Use 65 Front Street West and start in the Great Hall. The station lists the western plaza doors as opening earlier than other entries. Check signs for lifts and temporary routes down to the concourse.",
    "guideReview": {
      "scope": "public_observation",
      "accessUrl": "https://torontounion.ca/faqs/",
      "sources": [
        {
          "title": "Union Station visitor FAQ",
          "url": "https://torontounion.ca/faqs/",
          "note": "Station operator identifies western doors and public routes."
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
      "reviewBy": "2027-02-18",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "toronto-taste-peameal-at-the-south-market": {
    "access": "Find Carousel Bakery at stall 42 on the upper floor of the South Market. The market and bakery normally close Monday. Check holiday hours and leave room for the line.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://www.stlawrencemarket.com/vendors/vendor_detail/56",
      "sources": [
        {
          "title": "St. Lawrence Market vendor directory",
          "url": "https://www.stlawrencemarket.com/vendors/vendor_detail/56",
          "note": "Market operator identifies the peameal sandwich stall and trading hours."
        },
        {
          "title": "St. Lawrence Market opening hours",
          "url": "https://www.stlawrencemarket.com/pages/hours_parking/",
          "note": "Separates South Market and Saturday Farmers Market hours and gives holiday exceptions."
        }
      ],
      "reviewBy": "2027-02-17",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "torshavn-find-a-faroese-record-in-tutl": {
    "access": "Visit the TUTL shop at 9 Niels Finsens gøta. Check the day’s hours and ask which records are available to hear. Live events have their own schedule.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://visitfaroeislands.com/en/whatson/places/place/tutl-faroese-label-and-music-store0",
      "sources": [
        {
          "title": "Visit Faroe Islands: TUTL Faroese label and music store",
          "url": "https://visitfaroeislands.com/en/whatson/places/place/tutl-faroese-label-and-music-store0",
          "note": "Faroe Islands visitor authority identifies the label and the shop’s public record selection."
        },
        {
          "title": "TUTL Records: shop hours and contact",
          "url": "https://www.tutlrecords.com/contact/",
          "note": "The label’s current shop hours and exact address."
        }
      ],
      "reviewBy": "2027-02-09",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "torshavn-follow-a-mark-in-the-national-museum": {
    "access": "Use Brekkutún 6 for the indoor National Museum. Winter hours are Thursday to Sunday from 13:00 to 17:00. Check holiday opening. The open-air museum is closed in winter.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.tjodsavnid.fo/en/plan-your-visit",
      "sources": [
        {
          "title": "Tjóðsavnið: plan your visit",
          "url": "https://www.tjodsavnid.fo/en/plan-your-visit",
          "note": "Museum gives distinct indoor and outdoor schedules and winter closure."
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
      "reviewBy": "2027-02-14",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "torshavn-follow-the-harbour-edge-through-tinganes": {
    "access": "Start from the public Tórshavn harbour and walk the open lanes into Tinganes. Follow local notices and give priority to residents and people at work in the buildings.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://visitfaroeislands.fo/en/whatson/places/place/old-town-in-torshavn-a-reyni?lang=en",
      "sources": [
        {
          "title": "Visit Faroe Islands: Old Town in Tórshavn",
          "url": "https://visitfaroeislands.fo/en/whatson/places/place/old-town-in-torshavn-a-reyni?lang=en",
          "note": "Faroe Islands tourism authority identifies the harbour walk and historic government setting."
        },
        {
          "title": "Visit Faroe Islands: Tórshavn city walk",
          "url": "https://visitfaroeislands.com/en/whatson/hiking/hike/torshavn-city-walk?lang=en",
          "note": "Public walking guide and city orientation."
        }
      ],
      "reviewBy": "2027-02-14",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "ubud-pound-a-paste-before-the-meal": {
    "access": "Arrange a confirmed Paon Bali slot in Laplapan. Use your confirmation for meeting place, time and transfer arrangements. Ask about the teaching language and any dietary requirements.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://www.paon-bali.com/",
      "sources": [
        {
          "title": "Paon Bali: class and booking information",
          "url": "https://www.paon-bali.com/",
          "note": "The school’s public cooking programme and enquiry route."
        },
        {
          "title": "Jurnal Kepariwisataan Indonesia: Balinese women in gastronomic tourism",
          "url": "https://ejournal.kemenpar.go.id/index.php/jki/article/download/1861/136/6414#page=7",
          "note": "Research describes teaching about base genep at the Laplapan programme."
        }
      ],
      "reviewBy": "2027-01-31",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "uji-cross-the-river-by-the-small-islands": {
    "access": "Follow the public Uji Park route from Byōdō-in towards the river islands. Check the signed bridges on arrival. Temple admission and boat trips are separate stops.",
    "guideReview": {
      "scope": "public_observation",
      "accessUrl": "https://www.pref.kyoto.jp/koen-annai/uji.html",
      "sources": [
        {
          "title": "Kyoto Prefecture: Uji Park",
          "url": "https://www.pref.kyoto.jp/koen-annai/uji.html",
          "note": "Kyoto prefecture identifies the river park and public paths."
        },
        {
          "title": "Ministry of Land, Infrastructure, Transport and Tourism: Uji River",
          "url": "https://www.mlit.go.jp/sogoseisaku/region/infratourism/en/pickup/pdf/Amagase-Eng.pdf#page=3",
          "note": "Explains the riverside setting and the four bridges that let visitors link the banks and islands."
        }
      ],
      "reviewBy": "2027-02-20",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "uji-grind-tencha-and-whisk-the-matcha-yourself": {
    "access": "Reserve the stone-mill matcha format at Chazuna. Check the event name because the calendar also lists other matcha activities, including a special New Year programme. Use the arrival time on the booking.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://uji-chazuna.kyoto/en/event/",
      "sources": [
        {
          "title": "Chazuna: public experiences",
          "url": "https://uji-chazuna.kyoto/en/event/",
          "note": "Chazuna’s event calendar distinguishes preparation workshops and one-off programmes."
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
      "reviewBy": "2027-02-08",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "vancouver-flyover-awaken-canada": {
    "access": "Choose a dated Awaken Canada showing at Flyover Vancouver and confirm the current rider height, movement conditions and arrival time. Check which film is included before buying.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-09",
      "accessUrl": "https://www.experienceflyover.com/vancouver/experience/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://www.experienceflyover.com/vancouver/experience/",
          "note": "Flyover’s public Vancouver listing identifies show options and the timed ticket route."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://www.experienceflyover.com/vancouver/plan-your-visit/faqs/",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    }
  },
  "vila-franca-follow-the-shelter-from-corpo-santo": {
    "access": "Walk public streets from Corpo Santo towards Marina da Vila. Check for waves or works by the promenade and return by the inland street if waterfront access is interrupted.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://cmvfc.pt/conhecer/zonas-balneares/",
      "sources": [
        {
          "title": "Vila Franca do Campo: Praia do Corpo Santo",
          "url": "https://cmvfc.pt/conhecer/zonas-balneares/",
          "note": "Municipality identifies the public waterfront and hamlet connections."
        },
        {
          "title": "Vila Franca do Campo: Marina da Vila",
          "url": "https://cmvfc.pt/viver/equipamentos/marina-da-vila/",
          "note": "Municipal marina information and the coastal setting."
        }
      ],
      "reviewBy": "2027-02-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "vila-franca-read-the-islet-from-the-hillside-steps": {
    "access": "Use the public road to the Nossa Senhora da Paz viewpoint. Check access works and cloud before going. Arrange a separate way down to the waterfront if you do not want the walk back.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://cmvfc.pt/conhecer/zonas-de-lazer-e-miradouros/",
      "sources": [
        {
          "title": "Vila Franca do Campo: viewpoints",
          "url": "https://cmvfc.pt/conhecer/zonas-de-lazer-e-miradouros/",
          "note": "Municipality identifies the hillside viewpoint and public approach."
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
      "reviewBy": "2027-02-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "vorumaa-follow-the-town-to-the-tamula-bridge": {
    "access": "Join the public Tamula promenade near Hotell Tamula and walk towards Roosisaare. Check the bridge and surface conditions if there is ice. Use the same town-side approach on the return.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://visitestonia.com/en/lake-tamula-beach-and-the-beach-promenade",
      "sources": [
        {
          "title": "Visit Estonia: Tamula beach promenade",
          "url": "https://visitestonia.com/en/lake-tamula-beach-and-the-beach-promenade",
          "note": "Visit Estonia locates public lake access and the promenade in Võru."
        },
        {
          "title": "Visit Võru: walking map",
          "url": "https://www.visitvoru.ee/files/jalutuskaik/Voru_linna_jalutuskaik_A3.pdf#page=2",
          "note": "Municipal visitor map of the shore and bridge."
        }
      ],
      "reviewBy": "2027-02-20",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "vorumaa-read-the-town-in-the-schoolhouse": {
    "access": "Use Katariina allee 11 for the museum. Its winter schedule lists Wednesday to Sunday from 10:00 to 17:00. Check public holiday closure and which rooms you can enter.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://vanavorumaamuuseumid.ee/kontaktid/",
      "sources": [
        {
          "title": "Vana-Võromaa Museums: contacts and hours",
          "url": "https://vanavorumaamuuseumid.ee/kontaktid/",
          "note": "Museum lists its city address, winter and summer opening, and holiday conditions."
        },
        {
          "title": "Museum Card: Võrumaa Museum",
          "url": "https://muuseumikaart.ee/en/museums/voru-county-museum/",
          "note": "Describes the Tamula, town history and Võro language exhibits."
        }
      ],
      "reviewBy": "2027-02-16",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "walk-inside-colour-at-inhotim": {
    "access": "Buy Inhotim admission and arrange transport to Brumadinho separately. Use the map and dated closure notices for the rooms you want. Confirm a language if you reserve a mediated visit. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-14",
      "accessUrl": "https://www.inhotim.org.br/visite/",
      "sources": [
        {
          "title": "Inhotim: visiting",
          "url": "https://www.inhotim.org.br/visite/",
          "note": "The institute identifies public exhibitions and visitor hours."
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
    }
  },
  "watch-kinetic-sculpture-find-its-pace-in-new-plymouth": {
    "access": "Choose Len Lye: Energies at Govett-Brewster. Its published run is 5 December 2026 to 26 April 2027, with the gallery closed Christmas Day, Boxing Day and New Year’s Day. Ask which sculptures are operating on your visit.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2027-02-13",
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
          "note": "Gallery publishes the dated exhibition and holiday access."
        },
        {
          "title": "Gallery visitor information",
          "url": "https://govettbrewster.com/visit/plan-your-visit",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "xochimilco-ask-what-grows-in-the-shade": {
    "access": "Use the public Cuemanco plant market at Canal Nacional 2000. Confirm the market’s listed daytime hours and use a signed crossing from the ecological park. You can visit and look without making a purchase.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://mexicocity.cdmx.gob.mx/venues/cuemanco-plants-and-flowers-market/?lang=en",
      "sources": [
        {
          "title": "Mexico City visitor office: Cuemanco plant and flower market",
          "url": "https://mexicocity.cdmx.gob.mx/venues/cuemanco-plants-and-flowers-market/?lang=en",
          "note": "Mexico City’s visitor authority identifies the plant and flower market and entrance."
        },
        {
          "title": "Mexico City environment department: Ejidos de Xochimilco",
          "url": "https://proyectos.sedema.cdmx.gob.mx/anp/assets/pages/ejidosX.php",
          "note": "Locates the plant market within the wider protected landscape."
        }
      ],
      "reviewBy": "2027-02-10",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "xochimilco-find-the-birds-at-the-reed-edge": {
    "access": "Use the public entrance off Periférico Oriente and confirm the ecological park hours. Its city listings have differed, so leave a visit window in mid-morning. Follow signs if water or maintenance affects access to the reed edge.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://proyectos.sedema.cdmx.gob.mx/anp/assets/pages/reglas.php",
      "sources": [
        {
          "title": "Mexico City environment department: protected-area access",
          "url": "https://proyectos.sedema.cdmx.gob.mx/anp/assets/pages/reglas.php",
          "note": "Environmental authority describes the ecological park and public entrance."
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
      "reviewBy": "2027-02-08",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "xochimilco-open-a-tlapique-at-the-market": {
    "access": "Go to the central Xochimilco market and ask at a cooked-food stall for tlapique de pescado. The dish depends on the vendor and the day. Find out what was cooked in a wrapper if no tlapique is available.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://mexicocity.cdmx.gob.mx/e/delicias-chilangas/xochimilco-manjares-lacustres/",
      "sources": [
        {
          "title": "Mexico City visitor office: Manjares lacustres",
          "url": "https://mexicocity.cdmx.gob.mx/e/delicias-chilangas/xochimilco-manjares-lacustres/",
          "note": "Official city visitor entry for the public Xochimilco market."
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
      "reviewBy": "2027-02-01",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "yarra-follow-the-waterworks-into-a-garden": {
    "access": "Use the signed Maroondah Reservoir Park entry outside Healesville. Check the Parks Victoria gate schedule and closures. Follow the open visitor routes around the gardens and waterworks.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.parks.vic.gov.au/places-to-see/parks/maroondah-reservoir-park",
      "sources": [
        {
          "title": "Parks Victoria: Maroondah Reservoir Park",
          "url": "https://www.parks.vic.gov.au/places-to-see/parks/maroondah-reservoir-park",
          "note": "Parks Victoria lists seasonal public vehicle gates, parking and closures."
        },
        {
          "title": "Heritage Council of Victoria: Maroondah Reservoir",
          "url": "https://vhdstaging.heritagecouncil.vic.gov.au/places/115518/download-report",
          "note": "The dam’s use and the historic design of the surrounding public grounds."
        }
      ],
      "reviewBy": "2027-02-18",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "yarra-make-a-chocolate-bar-near-yarra-glen": {
    "access": "Choose a maker session at Yarra Valley Chocolaterie, 35 Old Healesville Road. The chocolaterie and its booked workshops have different hours. Confirm the age conditions and what you can take home.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://www.yvci.com.au/event-type/workshops/",
      "sources": [
        {
          "title": "Yarra Valley Chocolaterie: published workshops",
          "url": "https://www.yvci.com.au/event-type/workshops/",
          "note": "Operator’s public workshop and calendar separate from the store opening."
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
      "reviewBy": "2027-02-07",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "yogyakarta-taste-the-sweet-heat-of-gudeg": {
    "access": "Visit the gudeg counter at No. 167 Wijilan by the palace square. Check the day’s opening and ask what the counter serves with its jackfruit. Other counters nearby make their own versions.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://visitingjogja.jogjaprov.go.id/7946/gudeg-yu-djum/",
      "sources": [
        {
          "title": "Yogyakarta Tourism Department: Gudeg Yu Djum",
          "url": "https://visitingjogja.jogjaprov.go.id/7946/gudeg-yu-djum/",
          "note": "Public Yogyakarta tourism listing describes gudeg and the named Wijilan address."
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
      "reviewBy": "2027-02-09",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "york-compare-the-two-sides-of-the-city-wall": {
    "access": "Choose an open section of York’s walls during daylight. The council lists earlier closing in winter and sometimes closes sections for conservation. Check the gate schedule for your route and use street level if needed.",
    "guideReview": {
      "scope": "public_observation",
      "accessUrl": "https://www.york.gov.uk/york-city-centre/city-walls/2",
      "sources": [
        {
          "title": "City of York, City Walls access",
          "url": "https://www.york.gov.uk/york-city-centre/city-walls/2",
          "note": "Council publishes opening and closing times and route notices."
        },
        {
          "title": "City of York, City Walls gates",
          "url": "https://www.york.gov.uk/york-city-centre/city-walls/3",
          "note": "Daylight operating windows and reasons sections may close."
        }
      ],
      "reviewBy": "2027-02-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "york-follow-mallards-streamlined-outline": {
    "access": "Use the current National Railway Museum entrance from Leeman Road. Book free public entry ahead if it fits your day. The museum closes from 24 to 26 December. Check the display notice for Mallard.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.railwaymuseum.org.uk/visit",
      "sources": [
        {
          "title": "National Railway Museum visit",
          "url": "https://www.railwaymuseum.org.uk/visit",
          "note": "Museum confirms free entry tickets, festive closing and separate display availability."
        },
        {
          "title": "National Railway Museum Great Hall",
          "url": "https://www.railwaymuseum.org.uk/whats-on/great-hall",
          "note": "Displays, former engine shed and Mallard listing."
        }
      ],
      "reviewBy": "2027-02-17",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "aarhus-dokk1-public-library-tour": {
    "access": "Use the public Dokk1 hours for a self-guided library visit. If you want a tour, choose a dated library listing and check whether it is in Danish or English. A small group tour can be cancelled if too few people book.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-06",
      "accessUrl": "https://www.aakb.dk/hovedbiblioteket/rundvisning-pa-dokk1",
      "sources": [
        {
          "title": "Aarhus Libraries public tours",
          "url": "https://www.aakb.dk/hovedbiblioteket/rundvisning-pa-dokk1",
          "note": "Public Aarhus library offers named tours with confirmation and language options."
        },
        {
          "title": "Dokk1 visitor information",
          "url": "https://www.dokk1.dk/english",
          "note": "Opening and building functions for an independent visit."
        }
      ]
    }
  },
  "amsterdam-eye-what-is-film": {
    "access": "At Eye Filmmuseum, use a film or exhibition ticket for What is Film? Eye lists the permanent exhibition daily from 10:00 to 19:00. Check the date’s museum calendar before you travel.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-19",
      "accessUrl": "https://www.eyefilm.nl/en/permanent-exhibition",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://www.eyefilm.nl/en/permanent-exhibition",
          "note": "Current official What is Film? exhibition hours and eligible ticket."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://www.eyefilm.nl/en/plan-your-visit",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    }
  },
  "amsterdam-rijksmuseum-weekend-drawing-lab": {
    "access": "Use general Rijksmuseum admission for weekend Drawing Lab. Check the named session and current age guidance. Children join with an adult. Ask staff for the next space at the lab.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-10",
      "accessUrl": "https://www.rijksmuseum.nl/en/whats-on/families-children/drawing-lab",
      "sources": [
        {
          "title": "Rijksmuseum Drawing Lab",
          "url": "https://www.rijksmuseum.nl/en/whats-on/families-children/drawing-lab",
          "note": "The museum lists Drawing Lab as a weekend visitor activity."
        },
        {
          "title": "Rijksmuseum visitor information",
          "url": "https://www.rijksmuseum.nl/en/visit",
          "note": "Museum tickets, visiting hours and access."
        }
      ]
    }
  },
  "bali-john-hardy-customisation": {
    "access": "Request John Hardy’s public craft session in Bali and confirm the workshop and venue in your booking. The operator asks for reservations two days before. Ask what part of the design or making you can try.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-06",
      "accessUrl": "https://johnhardy.com/en-sg/pages/visit-us-in-bali",
      "sources": [
        {
          "title": "Primary distinct products, locations and reservations",
          "url": "https://johnhardy.com/en-sg/pages/visit-us-in-bali",
          "note": "Operator presents public appointments, workshop and advance booking."
        },
        {
          "title": "Independent discovery/context, not authority for exact current inclusions",
          "url": "https://silverkris.singaporeair.com/guide/indonesia/dps/do-bali/john-hardy-workshop-tour-and-jewellery-masterclasses/",
          "note": "Independent discovery/context, not authority for exact current inclusions."
        }
      ]
    }
  },
  "bangkok-clay-circle-wheel": {
    "access": "Select a beginner wheel class at Clay Circle and confirm the booked duration. Ask about firing, collection and the finished size before choosing the pottery to make.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-30",
      "accessUrl": "https://claycirclebkk.com/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://claycirclebkk.com/",
          "note": "Studio publishes public pottery lesson formats and booking information."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://claycirclebkk.com/wheel-throwing/",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    }
  },
  "bangkok-yunomori-sukhumvit-baths": {
    "access": "Choose Yunomori’s Sukhumvit 26 branch on the booking or ticket page. Check which baths your admission includes. Massage and additional treatments have separate arrangements.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-10",
      "accessUrl": "https://www.yunomorionsen.com/sukhumvit/onsen/",
      "sources": [
        {
          "title": "Yunomori Sukhumvit baths",
          "url": "https://www.yunomorionsen.com/sukhumvit/onsen/",
          "note": "The operator distinguishes Bangkok branches and gives branch visitor arrangements."
        },
        {
          "title": "Yunomori branch contacts",
          "url": "https://www.yunomorionsen.com/contact-us/",
          "note": "Official branch identification and contact route for current entry, access and bathing rules."
        }
      ]
    }
  },
  "barcelona-port-olimpic-light-sailing": {
    "access": "Request the public sailing class through Centre Municipal de Vela at Port Olímpic. Confirm the departure, instructor and fitness or swimming requirements. Ask what happens if wind cancels the session.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-02",
      "accessUrl": "https://agenda500.barcelona.cat/en/detall/activitats-nautiques-al-port-olimpic-passeig-en-veler_99400354408.html",
      "sources": [
        {
          "title": "Barcelona municipal sailing listing",
          "url": "https://agenda500.barcelona.cat/en/detall/activitats-nautiques-al-port-olimpic-passeig-en-veler_99400354408.html",
          "note": "Municipal listing identifies the publicly offered sailing visit, guidance and booking contact."
        },
        {
          "title": "Centre Municipal de Vela",
          "url": "https://www.velabarcelona.com/",
          "note": "Operator information and contact for current departures."
        }
      ]
    }
  },
  "basel-paper-mill-pull-a-sheet": {
    "access": "Use the Basel Paper Mill public museum ticket and ask which hands-on stations are open. Watching a demonstration and taking a group workshop have separate arrangements.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-15",
      "accessUrl": "https://www.baslerpapiermuehle.ch/en/home-2/",
      "sources": [
        {
          "title": "Basler Papiermühle museum",
          "url": "https://www.baslerpapiermuehle.ch/en/home-2/",
          "note": "Museum explains public admission, hours and separate practical programmes."
        },
        {
          "title": "Basler Papiermühle programmes",
          "url": "https://www.baslerpapiermuehle.ch/en/programs-events/",
          "note": "Demonstrations, public activities and separately arranged visits."
        }
      ]
    }
  },
  "bathe-among-hundertwassers-curves-in-styria": {
    "access": "Choose the day or evening thermal ticket with Rogner Bad Blumau and wait for confirmation. Use the ticket’s latest arrival and included pools. A hotel stay or treatment has separate arrangements. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-14",
      "accessUrl": "https://www.blumau.com/en/our-services/thermal-spa-reservation.html",
      "sources": [
        {
          "title": "Rogner Bad Blumau: thermal reservation",
          "url": "https://www.blumau.com/en/our-services/thermal-spa-reservation.html",
          "note": "Operator’s day and evening admissions and reservation requirements."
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
    }
  },
  "berlin-liquidrom-underwater-sound": {
    "access": "Choose a time for Liquidrom and confirm which rooms are included. Check the dated Sound Sessions calendar if you want a DJ programme. The venue lists a recurring last-Wednesday session from January 2027.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-07",
      "accessUrl": "https://www.liquidrom-berlin.de/en/index.php",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://www.liquidrom-berlin.de/en/index.php",
          "note": "Operator posts public timed entry and names separate Sound Sessions."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://www.visitberlin.de/en/liquidrom",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    }
  },
  "bilbao-guggenheim-matter-of-time": {
    "access": "Use Guggenheim Bilbao admission and confirm The Matter of Time is on view before paying. Walking along the river costs no admission and is a separate part of the visit.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-17",
      "accessUrl": "https://www.guggenheim-bilbao.eus/en/plan-your-visit",
      "sources": [
        {
          "title": "Guggenheim Bilbao visitor information",
          "url": "https://www.guggenheim-bilbao.eus/en/plan-your-visit",
          "note": "Museum visitor page describes general and multi-venue tickets. Use collection listing for Richard Serra’s work."
        },
        {
          "title": "Richard Serra’s The Matter of Time",
          "url": "https://pro.guggenheim-bilbao.eus/en/the-collection/works/the-matter-of-time",
          "note": "Collection record and the role of walking through the installation."
        }
      ]
    }
  },
  "bogota-tropicario-glasshouses": {
    "access": "Check Bogotá Botanical Garden’s current tariff and last admission. The 2026 resolution lists public Tropicario access in the visitor admission arrangements. Check the new tariff before planning a January visit.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-26",
      "accessUrl": "https://jbb.gov.co/servicios/tropicario-circuito-de-invernaderos/",
      "sources": [
        {
          "title": "Tropicario at Bogotá Botanical Garden visitor information",
          "url": "https://jbb.gov.co/servicios/tropicario-circuito-de-invernaderos/",
          "note": "Garden publishes the 2026 tariff resolution and current visitor terms."
        },
        {
          "title": "Tropicario at Bogotá Botanical Garden programme context",
          "url": "https://jbb.gov.co/category/tropicario/",
          "note": "Additional published programme or visitor context."
        }
      ]
    }
  },
  "brooklyn-royal-palms-shuffleboard": {
    "access": "Small groups can sign up for shuffleboard at Royal Palms in Brooklyn. Ask about the wait and check the age rules. A reserved group cabana uses different terms. No EA booking or commission.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-05",
      "accessUrl": "https://www.royalpalmsbrooklyn.com/faqs",
      "sources": [
        {
          "title": "Royal Palms Shuffleboard visitor information",
          "url": "https://www.royalpalmsbrooklyn.com/faqs",
          "note": "The venue’s FAQ confirms walk-in court limits and different group arrangements."
        },
        {
          "title": "Royal Palms Brooklyn",
          "url": "https://www.royalpalmsbrooklyn.com/",
          "note": "Venue information and calendar."
        }
      ]
    }
  },
  "budapest-rudas-dome-rooftop": {
    "access": "Choose the Rudas ticket that covers both the historic bath and wellness area. Read the current mixed-session timetable and check which pools are included. Night bathing requires a separate online ticket.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-09",
      "accessUrl": "https://www.rudasfurdo.hu/en/pools-and-saunas",
      "sources": [
        {
          "title": "Rudas pools and saunas",
          "url": "https://www.rudasfurdo.hu/en/pools-and-saunas",
          "note": "Operator distinguishes standard and night tickets, and bath areas."
        },
        {
          "title": "Rudas current opening schedule",
          "url": "https://www.rudasfurdo.hu/en/opening-hours",
          "note": "Current gender-specific and co-ed time windows, closure notices and final entry conditions."
        }
      ]
    }
  },
  "build-test-and-rebuild-in-billund": {
    "access": "Buy the Experience Zones ticket for LEGO House on Ole Kirks Plads in Billund. Check the calendar and date conditions. Restaurant or Academy bookings have separate arrangements. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-19",
      "accessUrl": "https://legohouse.com/en-gb/explore/experiences/blue-zone",
      "sources": [
        {
          "title": "LEGO House: Blue Zone",
          "url": "https://legohouse.com/en-gb/explore/experiences/blue-zone",
          "note": "LEGO House lists current public ticket types, date calendar and entry."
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
    }
  },
  "bundeena-jibbon-headland-boardwalk": {
    "access": "Start at the public Bundeena village approach and use the signed path to Jibbon boardwalk. Check national park alerts and confirm the return ferry separately. Observe cultural boundaries at the site.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-01",
      "accessUrl": "https://www.visitsutherlandshire.com.au/explore/nature-and-outdoors/walking-trails/jibbon-loop-track/",
      "sources": [
        {
          "title": "Sutherland Shire Jibbon walk",
          "url": "https://www.visitsutherlandshire.com.au/explore/nature-and-outdoors/walking-trails/jibbon-loop-track/",
          "note": "Sutherland Shire’s visitor guide identifies the public route from Bundeena and the ferry approach."
        },
        {
          "title": "Royal National Park current visitor information",
          "url": "https://www.nationalparks.nsw.gov.au/visit-a-park/parks/royal-national-park/visitor-info",
          "note": "Official park rules and access to alerts."
        }
      ]
    }
  },
  "cacheuta-termas-mendoza-spa": {
    "access": "Choose the TermaSpa day product at Cacheuta. The thermal park and hotel use separate admissions. Confirm the age conditions, meal or treatment inclusion and transport for the option you choose.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-11",
      "accessUrl": "https://termascacheuta.com/todos-nuestros-servicios/",
      "sources": [
        {
          "title": "Termas Cacheuta day products",
          "url": "https://termascacheuta.com/todos-nuestros-servicios/",
          "note": "Operator’s dated day products and public ticket distinctions."
        },
        {
          "title": "Termas Cacheuta operator overview",
          "url": "https://termascacheuta.com/",
          "note": "Published spa and visitor information."
        }
      ]
    }
  },
  "cape-town-gold-djembe-before-dinner": {
    "access": "Book a named dinner with GOLD. Ask whether the public pre-dinner drumming session is included and which time to arrive. Confirm dietary needs before paying.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-05",
      "accessUrl": "https://goldrestaurant.co.za/",
      "sources": [
        {
          "title": "GOLD Restaurant programme and bookings",
          "url": "https://goldrestaurant.co.za/",
          "note": "Restaurant describes optional drumming in relation to the dinner programme."
        },
        {
          "title": "GOLD Restaurant venue brochure",
          "url": "https://wetu.com/iBrochure/en/Information/8008_16856/gold_restaurant/Spaces",
          "note": "Destination context for the staged meal and music experience."
        }
      ]
    }
  },
  "cape-town-rollercade-first-laps": {
    "access": "Reserve a two-hour Rollercade session at Table Bay Mall, Entrance 1. Include spectators in the booking and confirm shoe size for everyone skating. The operator lists skates and protective gear with the skating ticket.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-12",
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
          "note": "Rink’s ticket policy covers group size, skate sizes and protective gear."
        }
      ]
    }
  },
  "choose-lisbon-by-the-fish-inside-the-tin": {
    "access": "Use the public shop at Rua dos Bacalhoeiros. Check opening and ask at the counter about the fish and preparation in each tin. No table or tasting session is included with an ordinary purchase.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-15",
      "accessUrl": "https://www.lojascomhistoria.pt/lojas/conserveira-de-lisboa",
      "sources": [
        {
          "title": "Lisbon Shops with History: Conserveira de Lisboa",
          "url": "https://www.lojascomhistoria.pt/lojas/conserveira-de-lisboa",
          "note": "Lisbon’s municipal directory verifies the historic shop location and public retail."
        },
        {
          "title": "ConVida: Conserveira de Lisboa",
          "url": "https://convida.pt/lisboa/conserveira-de-lisboa/",
          "note": "Independent current city-guide corroboration of the Bacalhoeiros shop, not verification of stock or food quality."
        }
      ]
    }
  },
  "climb-a-buenos-aires-building-written-like-a-poem": {
    "access": "Book a named daytime Palacio Barolo visit and confirm the ascent, stairs and amount of time inside the upper rooms. Check the starting time and the operator’s cancellation rules in the confirmation.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-04",
      "accessUrl": "https://palaciobarolotours.com.ar/visitas-guiadas-diurnas/",
      "sources": [
        {
          "title": "Palacio Barolo Tours: daytime visits",
          "url": "https://palaciobarolotours.com.ar/visitas-guiadas-diurnas/",
          "note": "The operator gives public tours, booking times and cancellation deadlines."
        },
        {
          "title": "Palacio Barolo: official building site",
          "url": "https://palaciobarolo.com.ar/?lang=en",
          "note": "Building identity and architectural context, separate from live ticket availability."
        }
      ]
    }
  },
  "cognac-hennessy-cellars": {
    "access": "Choose a Hennessy cellar visit that is listed for your date. The short Flash Tour is a separate seasonal product. Ask what cellar or tasting access the current option includes.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-28",
      "accessUrl": "https://us.hennessy.com/en-int/experiences",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://us.hennessy.com/en-int/experiences",
          "note": "The cognac house distinguishes visitor products and links to current reservations."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://www.destination-cognac.com/en/wine-tourism/cognac/visits-to-trading-houses-distilleries-and-vineyards/hennessy/",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    }
  },
  "compare-buildings-on-foot-at-the-vitra-campus": {
    "access": "Book the Vitra Campus Architecture Tour through Vitra Design Museum. Confirm the meeting point in the ticket before making the cross-border journey from Basel. Other exhibitions or studios have separate access. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-15",
      "accessUrl": "https://www.design-museum.de/en/education/guided-tours.html",
      "sources": [
        {
          "title": "Vitra Design Museum: guided tours",
          "url": "https://www.design-museum.de/en/education/guided-tours.html",
          "note": "First-party visitor campus and architecture tour options."
        },
        {
          "title": "Vitra: architecture tour reservations",
          "url": "https://design-museum.reservix.de/tickets/kalender/reihe/architecture-tours-2h-de-en-fr/514781",
          "note": "Public ticket calendar linked by the museum, with language-specific departures."
        }
      ]
    }
  },
  "copenhagen-tivoli-garden-play": {
    "access": "Use Tivoli’s calendar to pick an operating season and then a date. Buy admission and check the separately priced rides you want. Confirm seasonal closure if you are travelling in January.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-29",
      "accessUrl": "https://www.tivoli.dk/en/plan-your-visit",
      "sources": [
        {
          "title": "Primary calendar and tickets",
          "url": "https://www.tivoli.dk/en/plan-your-visit",
          "note": "Tivoli lists different seasons, variable opening and separate ride products."
        },
        {
          "title": "Primary rules",
          "url": "https://www.tivoli.dk/en/practical-information/faq",
          "note": "Operator rules for admission and participation."
        }
      ]
    }
  },
  "dearborn-ford-rouge-assembly": {
    "access": "Buy the Ford Rouge Factory Tour ticket and follow the transfer instructions from The Henry Ford. Review the current production notice. A public tour does not guarantee that the assembly line will be operating during the visit.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-07",
      "accessUrl": "https://www.thehenryford.org/visit/venues/ford-rouge-factory-tour",
      "sources": [
        {
          "title": "Ford Rouge Factory Tour",
          "url": "https://www.thehenryford.org/visit/venues/ford-rouge-factory-tour",
          "note": "The operator describes transfer, active assembly conditions and maintenance."
        },
        {
          "title": "Ford Rouge visitor map",
          "url": "https://www.thehenryford.org/visit/plan-your-visit/maps/ford-rouge-factory-tour-map",
          "note": "Official spatial context for the multi-part visit and final-assembly viewing route."
        }
      ]
    }
  },
  "dessau-bauhaus-building-workshop-wing": {
    "access": "Choose the Bauhaus Building in Dessau and check the Foundation’s winter tour schedule. Ask about language and which rooms are accessible on the tour. Standard public admission and a guided tour use separate tickets.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-10",
      "accessUrl": "https://bauhaus-dessau.de/en/visit/guided-tours/",
      "sources": [
        {
          "title": "Bauhaus Dessau guided tours",
          "url": "https://bauhaus-dessau.de/en/visit/guided-tours/",
          "note": "Foundation distinguishes public building admission and guided access to additional spaces."
        },
        {
          "title": "Dessau world heritage visitor information",
          "url": "https://www.visitdessau.com/en/world-heritage/bauhaus/",
          "note": "Individual entry and the location of the separate Bauhaus sites."
        }
      ]
    }
  },
  "doha-national-museum-desert-rose": {
    "access": "Check the National Museum of Qatar’s visitor calendar and the gallery closure notice. Last entry is 45 minutes before close. Café access does not confirm that a particular gallery is open.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-20",
      "accessUrl": "https://nmoq.org.qa/en/visit/",
      "sources": [
        {
          "title": "National Museum of Qatar visitor information",
          "url": "https://nmoq.org.qa/en/visit/",
          "note": "Museum lists last entry and potential closures during gallery enhancement."
        },
        {
          "title": "National Museum galleries",
          "url": "https://nmoq.org.qa/en/visit/galleries/",
          "note": "Permanent rooms, themes and notices about unavailable galleries."
        }
      ]
    }
  },
  "fabriano-paper-sheet": {
    "access": "Book a public papermaking workshop with the Museo della Carta in Fabriano. Confirm the date and language. Buying a museum ticket for the demonstrations does not reserve a place to make paper.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-11",
      "accessUrl": "https://museodellacarta.com/en/index.html",
      "sources": [
        {
          "title": "Primary hands-on offer",
          "url": "https://museodellacarta.com/en/index.html",
          "note": "Museum provides current opening, workshop reservations and contacts for language arrangements."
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
    }
  },
  "find-the-handmade-work-behind-the-screen-in-wellington": {
    "access": "Book Wētā Workshop Wellington and check in at Wētā Cave in Miramar. The Auckland experience is separate. Use the confirmation for arrival and confirm the language before travel.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-20",
      "accessUrl": "https://www.wetaworkshop.com/tours/wellington/experiences/tour",
      "sources": [
        {
          "title": "Wētā: Wellington tour",
          "url": "https://www.wetaworkshop.com/tours/wellington/experiences/tour",
          "note": "Operator confirms the Wellington meeting location and approximate tour length."
        },
        {
          "title": "WellingtonNZ: Wētā Workshop Experiences",
          "url": "https://www.wellingtonnz.com/visit/see-and-do/weta-workshop-experiences-and-weta-cave",
          "note": "Destination corroboration and creative-industry context."
        }
      ]
    },
    "duration": "The workshop tour takes about 90 minutes. Allow more time if you want to look around the Cave."
  },
  "fingal-peninsula-bath-house": {
    "access": "Reserve the Bath House admission and check age and time rules. Some add-ons and other parts of Peninsula Hot Springs use separate tickets. The bathhouse listing identifies what is included.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-09",
      "accessUrl": "https://www.peninsulahotsprings.com/bathe/bath-house",
      "sources": [
        {
          "title": "Peninsula Hot Springs Bath House",
          "url": "https://www.peninsulahotsprings.com/bathe/bath-house",
          "note": "Facility publishes ordinary admission, included areas and privately booked extras."
        },
        {
          "title": "Peninsula Hot Springs terms",
          "url": "https://www.peninsulahotsprings.com/terms-and-conditions",
          "note": "Entry, guests and booking conditions."
        }
      ]
    }
  },
  "follow-a-gardener-through-an-edible-landscape-near-paarl": {
    "access": "Book the public Babylonstoren garden walk and confirm where you meet. Pay for admission according to the host’s terms and organise the journey to the farm separately. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-05",
      "accessUrl": "https://babylonstoren.com/visit-our-garden",
      "sources": [
        {
          "title": "Babylonstoren: garden visit",
          "url": "https://babylonstoren.com/visit-our-garden",
          "note": "Estate publishes garden visitor information and current public programme."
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
    }
  },
  "follow-a-story-around-the-next-bend-at-efteling": {
    "access": "Buy Efteling admission for the date in Kaatsheuvel and follow the reservation rule for the ticket. Check opening and maintenance for the stories or rides you want to see. No EA package, priority access or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-15",
      "accessUrl": "https://www.efteling.com/en/park/attractions/fairytale-forest",
      "sources": [
        {
          "title": "Efteling: Fairytale Forest",
          "url": "https://www.efteling.com/en/park/attractions/fairytale-forest",
          "note": "Operator publishes the crowd and opening calendar and lists closing attractions separately."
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
    }
  },
  "geneva-bains-des-paquis-sauna": {
    "access": "Check Bains des Pâquis’ current winter sauna timetable and last admission. The published season sets Tuesday aside for women. Check the towel, swimwear and session rules before going.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-03",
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
          "note": "Geneva visitor information identifies the baths and the winter programme."
        }
      ]
    }
  },
  "ghent-design-museum-new-wing": {
    "access": "Walk into the inner courtyard and public spaces in Design Museum Gent’s new wing during opening hours. Reserve a dated ticket for collection rooms and temporary exhibitions. Check holiday and Wednesday hours first.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-17",
      "accessUrl": "https://designmuseumgent.be/en/visit",
      "sources": [
        {
          "title": "Design Museum Gent visitor information",
          "url": "https://designmuseumgent.be/en/visit",
          "note": "Museum confirms free entry to the courtyard and new wing spaces and separate gallery tickets."
        },
        {
          "title": "The new wing",
          "url": "https://designmuseumgent.be/en/de-nieuwe-vleugel",
          "note": "Details the reopening, design team and material approach."
        }
      ]
    }
  },
  "give-amsterdam-a-seat-beside-the-jazz-stage": {
    "access": "Choose a concert from BIMHUIS’ own calendar at Piet Heinkade 3. Check doors and start time for your ticket. Some public events are free and dining or other Muziekgebouw concerts have separate entry.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-12",
      "accessUrl": "https://www.bimhuis.nl/en/calendar",
      "sources": [
        {
          "title": "BIMHUIS: live calendar",
          "url": "https://www.bimhuis.nl/en/calendar",
          "note": "The venue posts dated events, rooms and public booking routes."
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
    }
  },
  "give-kyoto-an-ordinary-bathhouse-evening": {
    "access": "Use the Funaoka Onsen public bath at 82-1 Murasakino Minamifunaoka-chō. Check the bathhouse union listing and any opening notice. Follow bathing rules or ask staff before trying an unfamiliar facility. No EA reservation or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-11",
      "accessUrl": "https://1010.kyoto/spot/funaokaonsen/",
      "sources": [
        {
          "title": "Kyoto bathhouse union: Funaoka Onsen, Japanese listing",
          "url": "https://1010.kyoto/spot/funaokaonsen/",
          "note": "Kyoto bathhouse union identifies the public branch, address and ordinary bath access."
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
    }
  },
  "goyang-motorstudio-car-safety-design": {
    "access": "Reserve the experiential exhibition at Hyundai Motorstudio Goyang. The building hours and exhibition schedule are different. Check the age and language guidance and book a ride or drive separately if offered.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-13",
      "accessUrl": "https://motorstudio.hyundai.com/goyang/cotn/at/utzInfo.do?lang=en&strgCd=01",
      "sources": [
        {
          "title": "Hyundai Motorstudio Goyang visitor information",
          "url": "https://motorstudio.hyundai.com/goyang/cotn/at/utzInfo.do?lang=en&strgCd=01",
          "note": "Operator distinguishes site hours, exhibition reservation and other activities."
        },
        {
          "title": "Korea Tourism Organization Motorstudio listing",
          "url": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=112797",
          "note": "Documents the Goyang visitor centre and exhibition format."
        }
      ]
    }
  },
  "hanmer-springs-thermal-rock-pools": {
    "access": "Check the Hanmer Springs pool map and opening before paying. Some basins can be closed temporarily. Use the public bathing ticket and ask which sections are running on your date.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-04",
      "accessUrl": "https://hanmersprings.co.nz/thermal-pools",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://hanmersprings.co.nz/thermal-pools",
          "note": "Pool operator posts visitor access, current map and conditions."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://hanmersprings.co.nz/opening-hours",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    }
  },
  "hanoi-bat-trang-old-quarter-clay": {
    "access": "Confirm a pottery session at the Old Quarter venue on 115 Hàng Gai. Ask for the firing and collection window before booking. The Bát Tràng village site uses a separate location.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-30",
      "accessUrl": "https://authenticbattrang.vn/class.html",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://authenticbattrang.vn/class.html",
          "note": "Provider offers a public pottery class and distinct studio locations."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://authenticbattrang.vn/",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    }
  },
  "hear-ghent-played-from-above-the-square": {
    "access": "Check Ghent’s Belfry visitor page for the current carillon schedule. Choose a public place around the tower to listen. A tower ticket and an indoor concert use separate terms.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_observation",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-09",
      "accessUrl": "https://visit.gent.be/en/see-do/ghent-belfry",
      "sources": [
        {
          "title": "Visit Gent: Ghent Belfry",
          "url": "https://visit.gent.be/en/see-do/ghent-belfry",
          "note": "City tourism identifies the Belfry and its public listening context."
        },
        {
          "title": "Ghent Historic Houses: the carillon",
          "url": "https://historischehuizen.stad.gent/de/belfried/geschich-te-und-geschich-ten/das-carillon",
          "note": "Municipal heritage context for the bells and mechanism, not confirmation of an individual future session."
        }
      ]
    }
  },
  "hear-nashville-through-a-recording-room": {
    "access": "Reserve Historic RCA Studio B through Country Music Hall of Fame and Museum. The required museum admission and the tour’s departure time are listed in the confirmation. Check the meeting point before leaving.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-18",
      "accessUrl": "https://www.countrymusichalloffame.org/experiences/studio-b/tour-studio-b",
      "sources": [
        {
          "title": "Country Music Hall of Fame: tour Studio B",
          "url": "https://www.countrymusichalloffame.org/experiences/studio-b/tour-studio-b",
          "note": "Museum handles the studio tour and publishes its ticket and transfer arrangements."
        },
        {
          "title": "Country Music Hall of Fame: Historic RCA Studio B",
          "url": "https://www.countrymusichalloffame.org/experiences/studio-b",
          "note": "Studio context and official public visitor offer."
        }
      ]
    }
  },
  "hear-reykjavik-from-inside-harpas-concert-hall": {
    "access": "Choose a dated Iceland Symphony Orchestra concert that lists Harpa and confirm the hall before paying. Use the orchestra’s official ticket link and leave time for arrival at Austurbakki 2. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-13",
      "accessUrl": "https://en.sinfonia.is/concerts-tickets/",
      "sources": [
        {
          "title": "Iceland Symphony: concerts",
          "url": "https://en.sinfonia.is/concerts-tickets/",
          "note": "Orchestra publishes dated concerts and linked Harpa tickets."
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
    }
  },
  "humlebaek-louisiana-sculpture-coast": {
    "access": "Visit Louisiana in Humlebæk and check museum hours for your date. It usually closes Monday and has later opening on several weekdays. Check sculpture park conditions and plan the trip back separately.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-16",
      "accessUrl": "https://louisiana.dk/en/museum/park/",
      "sources": [
        {
          "title": "Louisiana sculpture park",
          "url": "https://louisiana.dk/en/museum/park/",
          "note": "Museum posts contemporary opening, ticket and sculpture park information."
        },
        {
          "title": "Louisiana opening hours",
          "url": "https://louisiana.dk/en/plan-your-visit/opening-hours/",
          "note": "Current museum visiting schedule and holiday exceptions."
        }
      ]
    }
  },
  "ilhavo-vista-alegre-porcelain-painting": {
    "access": "Request the Vista Alegre porcelain activity through the museum. Check whether it takes place in the Creche education centre or needs a weekend arrangement. Confirm firing and collection before travelling to Ílhavo.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-11",
      "accessUrl": "https://montebelohotels.com/parador-casa-insua/en/experiences/vista-alegre-workshops",
      "sources": [
        {
          "title": "Vista Alegre painting workshops",
          "url": "https://montebelohotels.com/parador-casa-insua/en/experiences/vista-alegre-workshops",
          "note": "Museum lists its visitor and booking details for educational workshops."
        },
        {
          "title": "Center of Portugal: Vista Alegre Museum",
          "url": "https://www.centerofportugal.com/entity/vista-alegre-museum",
          "note": "Regional context for the museum and porcelain-making site in Ílhavo."
        }
      ]
    }
  },
  "karuizawa-tombo-no-yu-forest-bath": {
    "access": "Use public day admission at Tombo-no-yu and check the bath’s current hours and tattoo-cover rules. An overnight stay in the Hoshino area and other bathing products have separate admission.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-15",
      "accessUrl": "https://www.hoshino-area.jp/en/tombo-no-yu/",
      "sources": [
        {
          "title": "Tombo no Yu visitor information",
          "url": "https://www.hoshino-area.jp/en/tombo-no-yu/",
          "note": "Operator describes day bathing, current conditions and opening."
        },
        {
          "title": "Tombo no Yu Japanese facility guide",
          "url": "https://www.hoshino-area.jp/tombo-no-yu/",
          "note": "Japanese operating information and tattoo-cover conditions."
        }
      ]
    }
  },
  "kepong-frim-forest-skywalk": {
    "access": "Book the Forest Skywalk from Kepong Botanic Gardens. Check the separate ages for the ordinary walkway and the observation tower. Arrange group entry ahead and verify weather on the day.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-07",
      "accessUrl": "https://www.frim.gov.my/attractions/nature-activities/forest-skywalk/",
      "sources": [
        {
          "title": "Forest Skywalk operating information",
          "url": "https://www.frim.gov.my/attractions/nature-activities/forest-skywalk/",
          "note": "FRIM lists tickets, the physical route, minimum ages and group terms."
        },
        {
          "title": "Skywalk booking site",
          "url": "https://skywalk.frim.gov.my/",
          "note": "FRIM’s public ticketing route."
        }
      ]
    }
  },
  "laguardia-ysios-vineyard-tasting": {
    "access": "Choose Viñedo Carravacas y Cata on Ysios’ catalogue. Confirm whether the selected departure is in Spanish and ask for an English departure if needed. A private tour or wine bar visit is a different product.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-04",
      "accessUrl": "https://visits.bodegasysios.com/enoexperiencia/?vinedo-carravacas-cata",
      "sources": [
        {
          "title": "Carravacas vineyard and tasting",
          "url": "https://visits.bodegasysios.com/enoexperiencia/?vinedo-carravacas-cata",
          "note": "Winery’s bookable tour catalogue gives the named vineyard visit."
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
    }
  },
  "learn-to-read-the-water-before-standing": {
    "access": "Choose Manly on the school’s adult group-lesson booking page. Check conditions, lesson level and the meeting point, and allow time for equipment before your slot.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-12",
      "accessUrl": "https://manlysurfschool.com/lessons/adult-group-lesson/",
      "sources": [
        {
          "title": "Manly Surf School: adult group lessons",
          "url": "https://manlysurfschool.com/lessons/adult-group-lesson/",
          "note": "School publishes selectable group lessons and seasonal booking terms."
        },
        {
          "title": "Manly Surf School: current booking notice",
          "url": "https://manlysurfschool.com/",
          "note": "Operator confirms Manly Beach as a public lesson location."
        }
      ]
    }
  },
  "lift-a-sheet-of-paper-from-a-taipei-rooftop-vat": {
    "access": "Choose the paper-making activity at the Suho Paper Memorial Museum. Follow the ticket route in the current listing and check arrival at 68 Section 2, Chang’an East Road. Gallery entry and a hands-on place have separate capacity.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-13",
      "accessUrl": "https://www.suhopaper.org.tw/index.php?route=information/information&information_id=98",
      "sources": [
        {
          "title": "Suho Paper Museum: making experience",
          "url": "https://www.suhopaper.org.tw/index.php?route=information/information&information_id=98",
          "note": "Museum lists activity tickets, timed entry and limited places."
        },
        {
          "title": "Suho Paper Museum: current visitor information",
          "url": "https://www.suhopaper.org.tw/index.php?route=information/information&information_id=88",
          "note": "Opening days, companion admission and recording restrictions."
        }
      ]
    }
  },
  "lima-central-ecosystems-menu": {
    "access": "Use Central’s official reservation page for its tasting menu in Lima. The other visitor formats have separate itineraries. Check the current offer and confirm dietary restrictions before paying.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-11",
      "accessUrl": "https://centralrestaurante.com.pe/reservations",
      "sources": [
        {
          "title": "Central reservations and tasting menus",
          "url": "https://centralrestaurante.com.pe/reservations",
          "note": "Restaurant separates tasting-menu reservations and other programmes."
        },
        {
          "title": "Central’s research initiative",
          "url": "https://materiniciativa.com/",
          "note": "Context for the ingredients and landscape research connected to the restaurant."
        }
      ]
    }
  },
  "lima-maido-nikkei-menu": {
    "access": "Choose public Maido dining through maido.pe. Tables are released on the first of the month, two months ahead. Confirm the party size and current calendar. The private Maido Hub uses separate terms.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-13",
      "accessUrl": "https://maido.pe/?lang=en",
      "sources": [
        {
          "title": "Maido official menu and reservations",
          "url": "https://maido.pe/?lang=en",
          "note": "Maido confirms monthly release, party-size booking and separate Hub."
        },
        {
          "title": "PROMPERÚ gastronomic guide",
          "url": "https://www.peru.travel/peru-gourmet-guide/maido",
          "note": "Independent tourism confirmation of chef, address and Nikkei identity. Older hours and prices are not used."
        }
      ]
    }
  },
  "locarno-lido-lake-thermal-pool": {
    "access": "Use Lido Locarno’s current calendar and book or buy the product that covers the thermal pool. Check which indoor and outdoor services are operating. Lake access and fitness have separate opening.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-14",
      "accessUrl": "https://www.lidolocarno.ch/it/orari-prezzi",
      "sources": [
        {
          "title": "Lido Locarno hours and prices",
          "url": "https://www.lidolocarno.ch/it/orari-prezzi",
          "note": "Operator’s admission and facility information distinguishes the visitor pools and fitness."
        },
        {
          "title": "Lido Locarno pool guide",
          "url": "https://www.lidolocarno.ch/it/centro-balneare",
          "note": "Public pool areas and the thermal pool."
        }
      ]
    }
  },
  "london-cafe-oto-open-ears": {
    "access": "Choose the particular Cafe OTO event in Dalston and read its ticket format. Seating is limited and can be on arrival. If you need access help, check the venue’s current guidance before buying. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-16",
      "accessUrl": "https://www.cafeoto.co.uk/",
      "sources": [
        {
          "title": "Cafe OTO programme",
          "url": "https://www.cafeoto.co.uk/",
          "note": "The venue posts event-specific tickets, names and programme arrangements."
        },
        {
          "title": "Cafe OTO visitor information",
          "url": "https://www.cafeoto.co.uk/info/",
          "note": "Seating, entry confirmation, access arrangements and under-18 policy."
        }
      ]
    }
  },
  "london-f1-arcade-first-simulator-race": {
    "access": "Select the St Paul’s arcade and a named public simulator session. Check group size, age and the evening admission rules. Special race watch parties can use different tickets. No EA booking.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-07",
      "accessUrl": "https://f1arcade.com/uk/london",
      "sources": [
        {
          "title": "F1 Arcade London racing",
          "url": "https://f1arcade.com/uk/london",
          "note": "London venue lists simulator products and separately ticketed social events."
        },
        {
          "title": "F1 Arcade London FAQ",
          "url": "https://f1arcade.com/uk/london/faqs",
          "note": "Age, movement, session and booking rules."
        }
      ]
    }
  },
  "look-out-from-inside-romes-city-wall": {
    "access": "Use Museo delle Mura’s public entrance at Via di Porta San Sebastiano 18. Individual admission is limited by capacity. Organised groups have a separate reservation route. Follow the museum’s posted open sections. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-16",
      "accessUrl": "https://www.museodellemuraroma.it/en/informazioni_pratiche/biglietti",
      "sources": [
        {
          "title": "Museo delle Mura: admission",
          "url": "https://www.museodellemuraroma.it/en/informazioni_pratiche/biglietti",
          "note": "Municipal museum visitor information explains free individual entry and group rules."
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
    }
  },
  "medellin-botanical-garden-orquideorama": {
    "access": "Check Jardín Botánico de Medellín’s public hours and visitor registration. Ask whether events or installations restrict the Orquideorama. Garden admission does not guarantee entry into an event.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-12",
      "accessUrl": "https://www.botanicomedellin.org/vivenos/llegar-es-facil/horarios-de-visita/",
      "sources": [
        {
          "title": "Medellín Botanical Garden hours",
          "url": "https://www.botanicomedellin.org/vivenos/llegar-es-facil/horarios-de-visita/",
          "note": "Garden publishes access and dated visitor schedules."
        },
        {
          "title": "Visit the botanical garden",
          "url": "https://www.botanicomedellin.org/vivenos/",
          "note": "Public experiences and changes to the visit."
        }
      ]
    }
  },
  "melbourne-attica-native-ingredients": {
    "access": "Reserve Attica dinner through its own calendar. Check release times, deposit and party-size terms. Include every diner in the booking and confirm dietary needs with the restaurant.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-15",
      "accessUrl": "https://www.attica.com.au/reservations",
      "sources": [
        {
          "title": "Attica reservations",
          "url": "https://www.attica.com.au/reservations",
          "note": "Restaurant explains public reservations, per-party fees, children and dietary arrangements."
        },
        {
          "title": "Attica",
          "url": "https://www.attica.com.au/",
          "note": "Primary source for the restaurant, Australian ingredients and changing menu imagery."
        }
      ]
    }
  },
  "mexico-city-sona-listening": {
    "access": "Choose a named Sona listening session from the Mexico City calendar. Check the room, programme and arrival details for your date rather than assuming a specific album will be played.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-11",
      "accessUrl": "https://sona.mx/en",
      "sources": [
        {
          "title": "Primary current programme",
          "url": "https://sona.mx/en",
          "note": "Sona posts listening events and its direct public booking."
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
    }
  },
  "milan-triennale-italian-design": {
    "access": "Use the Museo del Design Italiano visitor page at Triennale Milano for the permanent collection. Check the current dates and ask about an extra ticket if you want to add a temporary exhibition or tour.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-20",
      "accessUrl": "https://triennale.org/eventi/museo-design",
      "sources": [
        {
          "title": "Museo del Design Italiano",
          "url": "https://triennale.org/eventi/museo-design",
          "note": "Triennale identifies public Italian design collection and separate events."
        },
        {
          "title": "Triennale visitor information",
          "url": "https://triennale.org/visita/organizza-la-tua-visita",
          "note": "Venue, admission and practical options."
        }
      ]
    }
  },
  "montreal-casa-del-popolo-concert": {
    "access": "Choose a listing that names Casa del Popolo in Montréal. Match the address to the ticket and check doors and age before booking. Other venues in the calendar have different entrances.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-06",
      "accessUrl": "https://casadelpopolo.com/en/events/casa-del-popolo",
      "sources": [
        {
          "title": "Casa del Popolo listings",
          "url": "https://casadelpopolo.com/en/events/casa-del-popolo",
          "note": "Current public date listings and venue-specific tickets."
        },
        {
          "title": "Suoni Per Il Popolo calendar",
          "url": "https://suoniperilpopolo.org/program/calendar",
          "note": "The festival calendar shows how the room is used in the wider Montréal music circuit."
        }
      ]
    }
  },
  "nairobi-kazuri-bead-bar": {
    "access": "Reserve the Bead Bar with Kazuri and confirm where to meet in Karen. Check whether a workshop tour is included and ask about the piece you finish before travel.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-11",
      "accessUrl": "https://kazuri.co.ke/pages/beading-workshops",
      "sources": [
        {
          "title": "Kazuri Bead Bar visitor information",
          "url": "https://kazuri.co.ke/pages/beading-workshops",
          "note": "Kazuri identifies its guided bead-making encounter and studio."
        },
        {
          "title": "Kazuri Bead Bar programme context",
          "url": "https://kazuri.co.ke/pages/our-factory",
          "note": "Additional published programme or visitor context."
        }
      ]
    }
  },
  "nice-follow-a-colour-through-the-matisse-collection": {
    "access": "Use the Arènes garden entrance for Musée Matisse in Nice. Check the Tuesday and holiday closures. Find the final ticket time and have a confirmed reservation for a group.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.musee-matisse-nice.org/fr/informations-pratiques/",
      "sources": [
        {
          "title": "Musée Matisse visitor information",
          "url": "https://www.musee-matisse-nice.org/fr/informations-pratiques/",
          "note": "City museum publishes timed entry, group booking and regular closure."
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
      "reviewBy": "2027-02-20",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "nice-two-shores-from-castle-hill": {
    "access": "Take an open public route to Castle Hill. Check the city’s hours for the season and allow time for the descent while there is daylight. The lift and the footpaths do not always have the same access.",
    "guideReview": {
      "scope": "public_observation",
      "accessUrl": "https://www.nice.fr/lieux/parc-de-la-colline-du-chateau/",
      "sources": [
        {
          "title": "Nice public parks: Colline du Château",
          "url": "https://www.nice.fr/lieux/parc-de-la-colline-du-chateau/",
          "note": "Municipal visitor information identifies the park and season-dependent opening."
        },
        {
          "title": "Nice Côte d’Azur visitor office",
          "url": "https://www.explorenicecotedazur.com/en/culture/parc-de-la-colline-du-chateau/",
          "note": "The hill’s setting, viewpoints and seasonal entry."
        }
      ],
      "reviewBy": "2027-02-20",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "osaka-maishima-waste-plant-tour": {
    "access": "Request a Maishima public waste-plant tour through Osaka’s environmental facilities association. Check language and meeting instructions in the reply and arrange transport to the correct entrance.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-08",
      "accessUrl": "https://yoyaku.osaka-env-paa.jp/tour/?lang=en",
      "sources": [
        {
          "title": "Maishima Incineration Plant visitor information",
          "url": "https://yoyaku.osaka-env-paa.jp/tour/?lang=en",
          "note": "Official association provides public advance-request system for facility tours."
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
    }
  },
  "oslo-ekeberg-woodland": {
    "access": "Walk into Ekebergparken on an open public path. Check the site for individual art works and indoor spaces, which can keep their own hours. Check the return tram before starting out.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-18",
      "accessUrl": "https://ekebergparken.com/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://ekebergparken.com/",
          "note": "Park operator lists public access and separate programmes."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://ekebergparken.com/om-ekebergparken",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    }
  },
  "oslo-toyenbadet-public-pool": {
    "access": "Use the Oslo bath’s current timetable, including different weeks over Christmas and New Year. Check the pool or area you want specifically. The outdoor and indoor facilities have separate operating conditions.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-09",
      "accessUrl": "https://www.oslo.kommune.no/natur-kultur-og-fritid/svommehaller-i-oslo/toyenbadet/",
      "sources": [
        {
          "title": "City of Oslo Tøyenbadet",
          "url": "https://www.oslo.kommune.no/natur-kultur-og-fritid/svommehaller-i-oslo/toyenbadet/",
          "note": "Municipal page publishes weekly pool access, holiday dates and individual facility schedule."
        },
        {
          "title": "City of Oslo opening report",
          "url": "https://aktuelt.oslo.kommune.no/det-nye-toyenbadet-er-apent",
          "note": "Documents the public building and its role in the neighbourhood."
        }
      ]
    }
  },
  "otake-simose-movable-galleries": {
    "access": "Use the Simose Art Museum entrance at Ōtake. It lists 09:30 to 17:00 with last admission at 16:30. Check the calendar and which pavilions the current exhibitions use.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-20",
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
          "note": "Official museum hours, admission at reception and gallery conditions."
        },
        {
          "title": "Primary photographs",
          "url": "https://simose-museum.jp/en/",
          "note": "Official photography provides context for the site and layout."
        }
      ]
    }
  },
  "otways-fly-treetop-walk": {
    "access": "Choose the Otway Fly Treetop Walk ticket near Weeaproinah. Check last admission and whether all sections are open. Zipline tickets use a separate booking.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-09",
      "accessUrl": "https://otwayfly.com.au/",
      "sources": [
        {
          "title": "Otway Fly Treetop Adventures",
          "url": "https://otwayfly.com.au/",
          "note": "Operator lists the public walkway hours and separate zipline product."
        },
        {
          "title": "Otway Fly planning information",
          "url": "https://otwayfly.com.au/plan-your-day/",
          "note": "Official preparation, opening and practical visitor information."
        }
      ]
    }
  },
  "paint-a-piece-for-everyday-use-in-copenhagen": {
    "access": "Reserve a table at Creative Space Indre By on Vendersgade 5. The studio lists two-hour sessions. Check the price of your object and when you can collect it after firing. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-16",
      "accessUrl": "https://creative-space.dk/en/pages/indre-by",
      "sources": [
        {
          "title": "Creative Space: Indre By",
          "url": "https://creative-space.dk/en/pages/indre-by",
          "note": "Studio distinguishes sculpting and bisque painting and gives table time and booking."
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
    }
  },
  "panama-biomuseo-panamarama": {
    "access": "Buy Biomuseo’s public ticket and check the date’s hours. Start in Panamarama when it is on view and ask about any maintenance or event closures.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-20",
      "accessUrl": "https://biomuseo.org/permanentes/",
      "sources": [
        {
          "title": "Primary gallery content",
          "url": "https://biomuseo.org/permanentes/",
          "note": "Biomuseo’s site describes public admission and galleries."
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
    }
  },
  "panama-city-metropolitan-park-cedro": {
    "access": "Use the official Metropolitan Natural Park entrance in Panama City. Check trail conditions and last entry before walking the signed Mono Tití route. The visitor centre can direct you to open alternatives if necessary.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-30",
      "accessUrl": "https://parquemetropolitano.org/mono-titi/",
      "sources": [
        {
          "title": "Mono Tití trail",
          "url": "https://parquemetropolitano.org/mono-titi/",
          "note": "Park authority identifies public admission and individual route access."
        },
        {
          "title": "Metropolitan Natural Park visitor information",
          "url": "https://parquemetropolitano.org/atractivos/",
          "note": "Public trail access and park context."
        }
      ]
    }
  },
  "papenburg-meyer-shipbuilding-view": {
    "access": "Book the Papenburg visitor centre’s self-arrival tour. Follow the date’s arrival instructions and check what is visible from the public route. The premium bus tour and a city exhibition are separate ticket options.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-05",
      "accessUrl": "https://besucherzentrum-meyerwerft.de/",
      "sources": [
        {
          "title": "MEYER WERFT visitor centre",
          "url": "https://besucherzentrum-meyerwerft.de/",
          "note": "Meyer Werft visitor centre publishes timed visitor tour choices and distinct combinations."
        },
        {
          "title": "Visitor-centre FAQ",
          "url": "https://besucherzentrum-meyerwerft.de/faq/",
          "note": "Differences between self-arrival, guided and Premium bus formats, with access conditions."
        }
      ]
    }
  },
  "poitiers-futuroscope-motion-images": {
    "access": "Choose a dated Futuroscope visit and use the park’s calendar for opening and scheduled work. Aquascope needs separate admission. Check the posted programme for the motion rides you want.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-16",
      "accessUrl": "https://www.futuroscope.com/en/xperiences/futuroscope",
      "sources": [
        {
          "title": "Futuroscope experiences",
          "url": "https://www.futuroscope.com/en/xperiences/futuroscope",
          "note": "Operator lists park products, separate water-park options and dated winter offers."
        },
        {
          "title": "Futuroscope practical FAQ",
          "url": "https://www.futuroscope.com/en/practical-information/faq",
          "note": "Ticket scope, access conditions and practical preparation for the park."
        }
      ]
    }
  },
  "pringy-gruyere-dairy": {
    "access": "Visit La Maison du Gruyère in Pringy. Check the dairy’s production window if you want to watch the cheesemakers and allow time before the exhibition. The two schedules are separate.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-12",
      "accessUrl": "https://www.lamaisondugruyere.ch/useful-information/opening-hours/",
      "sources": [
        {
          "title": "Production and opening times",
          "url": "https://www.lamaisondugruyere.ch/useful-information/opening-hours/",
          "note": "Dairy gives public visitor hours and separate production information."
        },
        {
          "title": "Switzerland Tourism visitor listing",
          "url": "https://www.myswitzerland.com/fr-ch/decouvrir/la-maison-du-gruyere-aop/",
          "note": "Context for the viewing gallery, tasting and visit length."
        }
      ]
    }
  },
  "read-seville-from-paddle-height": {
    "access": "Arrange the Seville guided kayak outing directly. Confirm the meeting point by Pabellón de la Navegación and the time, equipment and weather rules for your departure. No EA booking or partnership is implied.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-04",
      "accessUrl": "https://kayaksevilla.com/",
      "sources": [
        {
          "title": "Kayak Sevilla: guided city tour",
          "url": "https://kayaksevilla.com/",
          "note": "Operator publishes timed public tours with conditions that can vary by departure."
        },
        {
          "title": "Kayak Sevilla: contact and launch",
          "url": "https://kayaksevilla.com/contacto/",
          "note": "Current operator contact and Jardín Americano meeting location."
        }
      ]
    }
  },
  "riehen-beyeler-look-again": {
    "access": "Check Fondation Beyeler’s current exhibitions and ticket in Riehen. The collection changes by date. Verify which work is shown if it is your main reason for travelling.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-19",
      "accessUrl": "https://www.fondationbeyeler.ch/en/visit",
      "sources": [
        {
          "title": "Fondation Beyeler visit",
          "url": "https://www.fondationbeyeler.ch/en/visit",
          "note": "Foundation identifies the collection and current exhibition programme."
        },
        {
          "title": "Current exhibitions and collection",
          "url": "https://www.fondationbeyeler.ch/en/exhibitions",
          "note": "Shows rotating collection and temporary exhibitions."
        }
      ]
    }
  },
  "salford-rhs-bridgewater": {
    "access": "Use the RHS Bridgewater public garden ticket and check the seasonal opening or last admission. Show or event admissions have different conditions from an ordinary visit.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-17",
      "accessUrl": "https://www.rhs.org.uk/gardens/bridgewater/",
      "sources": [
        {
          "title": "Primary visitor offer",
          "url": "https://www.rhs.org.uk/gardens/bridgewater/",
          "note": "RHS publishes public garden tickets, dated hours and conditions."
        },
        {
          "title": "Primary areas and photographs",
          "url": "https://www.rhs.org.uk/gardens/bridgewater/garden-highlights",
          "note": "Primary areas and photographs."
        }
      ]
    }
  },
  "san-francisco-dandelion-cacao": {
    "access": "Reserve a named factory tour at Dandelion Chocolate’s 16th Street location and confirm dietary requirements before paying. Other shops and the café are separate visits.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-07",
      "accessUrl": "https://www.dandelionchocolate.com/pages/16th-street-factory",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://www.dandelionchocolate.com/pages/16th-street-factory",
          "note": "Maker identifies factory location and different public visit and tasting products."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://www.dandelionchocolate.com/pages/experiences",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    }
  },
  "sao-paulo-sesc-pompeia-evening": {
    "access": "Choose the event that lists Sesc Pompeia and check gallery or room access separately from the show. Confirm which ticket each attendee needs and what evidence is required for a discounted price.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-04",
      "accessUrl": "https://www.sescsp.org.br/servicos-sesc-pompeia/",
      "sources": [
        {
          "title": "Sesc Pompeia visitor services",
          "url": "https://www.sescsp.org.br/servicos-sesc-pompeia/",
          "note": "Sesc lists public box office and event ticketing for Pompeia."
        },
        {
          "title": "Sesc Pompeia programme",
          "url": "https://www.sescsp.org.br/unidades/pompeia/ansehen/",
          "note": "Official location-specific programme for selecting a dated event rather than assuming a daily show."
        }
      ]
    }
  },
  "echizen-forge-santoku-knife": {
    "access": "Book the named santoku class with Takefu Knife Village and confirm the interpreter and collection arrangements. The public workshop, observation route and sharpening lesson have separate bookings.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-05",
      "accessUrl": "https://en.takefu-knifevillage.jp/lesson",
      "sources": [
        {
          "title": "Takefu Knife Village lessons",
          "url": "https://en.takefu-knifevillage.jp/lesson",
          "note": "The official village page lists the public kitchen-knife course and its booking distinction."
        },
        {
          "title": "Fukui Tourism: Takefu Knife Village",
          "url": "https://www.fuku-e.com/en/attractions/detail_2031.html",
          "note": "Regional tourism confirmation of the working blade-making site and visitor context."
        }
      ]
    }
  },
  "leave-the-city-noise-outside-a-berlin-sauna": {
    "access": "Choose the Berlin location on the vabali reservation page. Check dated holiday prices and the session’s terms for robes, towels and time. Some multi-visit tickets do not cover weekends or holidays. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-14",
      "accessUrl": "https://www.vabali.de/en/berlin/",
      "sources": [
        {
          "title": "vabali: Berlin",
          "url": "https://www.vabali.de/en/berlin/",
          "note": "The Berlin spa lists different ticket products, limits and seasonal conditions."
        },
        {
          "title": "vabali: FAQ",
          "url": "https://www.vabali.de/en/faq/",
          "note": "Textile-free rules, age, phones, reservations and timed admission."
        }
      ]
    }
  },
  "let-a-tasting-menu-change-your-expectations-in-barcelona": {
    "access": "Reserve directly at Disfrutar on Villarroel 163. Use the waiting list if the venue offers it for your date. Confirm which menu and dietary options are available for the time you reserve. No EA reservation or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_hospitality",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-12",
      "accessUrl": "https://www.disfrutarbarcelona.com/",
      "sources": [
        {
          "title": "Disfrutar: menus and reservations",
          "url": "https://www.disfrutarbarcelona.com/",
          "note": "The restaurant publishes its own public reservation and menu information."
        },
        {
          "title": "Michelin: Disfrutar",
          "url": "https://guide.michelin.com/es/es/catalunya/barcelona/restaurante/disfrutar",
          "note": "Independent location and culinary-format corroboration."
        }
      ]
    }
  },
  "let-the-caller-bring-you-into-the-dance": {
    "access": "Choose the public Friday Night Ceilidh at Sloans and confirm the actual date, entry time and age rules. Use the live-band ceilidh ticket instead of a private hire booking. No EA partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-11",
      "accessUrl": "https://www.sloansglasgow.co.uk/ceilidh",
      "sources": [
        {
          "title": "Sloans: Friday Night Ceilidh",
          "url": "https://www.sloansglasgow.co.uk/ceilidh",
          "note": "Sloans lists Friday public dancing, tickets and event inclusions."
        },
        {
          "title": "Sloans: ceilidh tickets",
          "url": "https://www.sloansglasgow.co.uk/book-ceilidh-tickets",
          "note": "Official route to dated Friday tickets. Check the selected event’s conditions."
        }
      ]
    }
  },
  "see-table-mountain-from-a-kayak": {
    "access": "Confirm the Granger Bay departure and check-in for the Cape Town route. Use the meeting point from the ticket and ask about weather and equipment before leaving. Hout Bay has a separate route. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-05",
      "accessUrl": "https://kayakadventures.capetown/cape-town-kayaking",
      "sources": [
        {
          "title": "Kayak Adventures: Cape Town kayaking",
          "url": "https://kayakadventures.capetown/cape-town-kayaking",
          "note": "Operator’s public Sea Point and Granger Bay kayak tour and meeting information."
        },
        {
          "title": "Kayak Adventures: participation questions",
          "url": "https://kayakadventures.capetown/faqs",
          "note": "Operator FAQ covers weather, cancellations and practical conditions."
        }
      ]
    }
  },
  "seoul-hikr-kpop-playground": {
    "access": "Visit HiKR Ground in central Seoul. The national visitor listing gives free admission and separate floor schedules. Check whether the K-pop floor is open on the date. The airport’s HiKR Station is separate.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-13",
      "accessUrl": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=31124",
      "sources": [
        {
          "title": "Visit Korea: HiKR Ground",
          "url": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=31124",
          "note": "Korea Tourism distinguishes the Seoul venue, floors and public hours."
        },
        {
          "title": "Visit Korea: inside HiKR Ground",
          "url": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=248208",
          "note": "Additional official context and photographs of the immersive visitor spaces."
        }
      ]
    }
  },
  "seoul-lotte-world-indoor-outdoor": {
    "access": "Choose the Lotte World Adventure ticket that covers your area and check the operator’s closures page. Indoor and outdoor rides have individual restrictions and operating conditions.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-07",
      "accessUrl": "https://adventure.lotteworld.com/price/price",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://adventure.lotteworld.com/price/price",
          "note": "The park lists separate access, dated operations and ride-specific information."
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
    }
  },
  "seoul-magok-botanic-park-glasshouse": {
    "access": "Buy the themed garden and greenhouse ticket for Seoul Botanic Park in Magok. It has shorter winter hours, and its indoor and themed areas close on Mondays. Check the latest ticket time and notice.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-14",
      "accessUrl": "https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=175819",
      "sources": [
        {
          "title": "Korea Tourism Organization Seoul Botanic Park",
          "url": "https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=175819",
          "note": "Korea Tourism confirms shorter winter timetable and distinct garden zones."
        },
        {
          "title": "Seoul Botanic Park official English guide",
          "url": "https://botanicpark.seoul.go.kr/front/eng/img/English_Guide%202024.pdf",
          "note": "Park layout and greenhouse zones."
        }
      ]
    }
  },
  "seoul-myeongdong-nanta": {
    "access": "Choose the Myeongdong venue and a dated NANTA show. Check collection and age conditions on the specific ticket. Other theatres can show the same production.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-11",
      "accessUrl": "https://www.nanta.co.kr/en/show/reserve.php?id=1",
      "sources": [
        {
          "title": "Myeongdong NANTA visitor information",
          "url": "https://www.nanta.co.kr/en/show/reserve.php?id=1",
          "note": "NANTA’s own page lists the performance venue, date and cancellation conditions."
        },
        {
          "title": "Myeongdong theatre and show",
          "url": "https://www.nanta.co.kr/en/show/detail.php?id=1",
          "note": "Show and venue details."
        }
      ]
    }
  },
  "seoul-seongsu-vinyl-listening": {
    "access": "Find the Seongsu branch on Vinyl’s official location list. Check the time limit, cover and whether a drink is included before you enter. Branches can use different rules.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-30",
      "accessUrl": "https://vinylclub.co.kr/locations/",
      "sources": [
        {
          "title": "Vinyl official locations",
          "url": "https://vinylclub.co.kr/locations/",
          "note": "The operator gives branch-specific public access and location."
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
    }
  },
  "singapore-bukit-timah-rail-corridor": {
    "access": "Use NParks’ current Rail Corridor map and an open Bukit Timah access. The section between Henderson Road and Spooner Road is closed for work. Look at the signed bypass and allow daylight for the outing.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-12",
      "accessUrl": "https://railcorridor.nparks.gov.sg/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://railcorridor.nparks.gov.sg/",
          "note": "NParks publishes the phase-two closure and the location of open approaches."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://www.ura.gov.sg/land-planning/shaping-our-city/identity-corridors/rail-corridor/",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    }
  },
  "singapore-red-dot-compare-design-objects": {
    "access": "Use the public Red Dot Design Museum ticket for the waterfront gallery. Check the current exhibition. The shop and café can be used separately from a gallery visit.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-17",
      "accessUrl": "https://museum.red-dot.sg/pages/visit-the-museum",
      "sources": [
        {
          "title": "Red Dot Design Museum visitor information",
          "url": "https://museum.red-dot.sg/pages/visit-the-museum",
          "note": "Museum lists its current admission, hours and areas."
        },
        {
          "title": "World of Design visitor FAQ",
          "url": "https://museum.red-dot.sg/pages/world-of-design-faq",
          "note": "Exhibition admission and practical visitor information."
        }
      ]
    }
  },
  "stockholm-fasching-live-set": {
    "access": "Choose one dated Fasching performance and check whether your ticket gives a seat or a standing place. Use the door and start time for your event.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-15",
      "accessUrl": "https://www.fasching.se/samling/english/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://www.fasching.se/samling/english/",
          "note": "Venue’s concert calendar and event-specific ticket links."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://www.fasching.se/en/how-to-buy-tickets/",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    }
  },
  "stockholm-frantzen-house-menu": {
    "access": "Use Frantzén’s booking calendar for the specific evening. Check dietary terms and the available menus for the party you are bringing.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-08",
      "accessUrl": "https://www.visitstockholm.se/o/frantzen/",
      "sources": [
        {
          "title": "Visit Stockholm restaurant listing",
          "url": "https://www.visitstockholm.se/o/frantzen/",
          "note": "Official Stockholm guide identifies the restaurant and direct booking contact."
        },
        {
          "title": "Michelin Guide Stockholm",
          "url": "https://guide.michelin.com/en/stockholm-region/stockholm/restaurant/frantzen",
          "note": "Context on the townhouse and sequence of the meal."
        }
      ]
    }
  },
  "stockholm-radhuset-underground-boule": {
    "access": "Book a pétanque court at Boulebar Rådhuset and confirm whether your ticket includes a meal or instruction. Stockholm’s other branches have their own reservations.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-15",
      "accessUrl": "https://www.boulebar.se/sthlm-radhuset",
      "sources": [
        {
          "title": "Boulebar Rådhuset",
          "url": "https://www.boulebar.se/sthlm-radhuset",
          "note": "Venue page identifies Rådhuset courts and options."
        },
        {
          "title": "Boulebar booking",
          "url": "https://ob.boulebar.se/online-booking",
          "note": "Operator’s booking route for the available options."
        }
      ]
    }
  },
  "stretch-the-dough-before-tasting-naples": {
    "access": "Book the AVPN amateur class at Via Capodimonte 19a. The school lists morning and afternoon sessions by reservation. Confirm the date, clothing requirements and language with the teaching venue.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-10",
      "accessUrl": "https://www.pizzanapoletana.org/en/pizzaiolo_napoletano_per_un_giorno",
      "sources": [
        {
          "title": "AVPN: Neapolitan Pizza Maker for one day",
          "url": "https://www.pizzanapoletana.org/en/pizzaiolo_napoletano_per_un_giorno",
          "note": "AVPN confirms the publicly bookable session, dates and practical boundaries."
        },
        {
          "title": "AVPN: training courses and Naples school",
          "url": "https://www.pizzanapoletana.org/en/corsi",
          "note": "Distinguishes amateur and professional courses and confirms Via Capodimonte 19a."
        }
      ]
    },
    "duration": "The standard session is about three hours."
  },
  "take-a-watch-movement-apart-in-geneva": {
    "access": "Choose Initium’s introductory watchmaking course in Geneva. Purchase alone does not settle the date and language. Follow the appointment confirmation before travelling. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-07",
      "accessUrl": "https://initium.swiss/en/produit/3-hour-introductory-workshop-on-watchmaking/",
      "sources": [
        {
          "title": "Initium: three-hour introductory course",
          "url": "https://initium.swiss/en/produit/3-hour-introductory-workshop-on-watchmaking/",
          "note": "Operator gives the Geneva booking request and course arrangements."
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
    }
  },
  "teshima-art-museum-water": {
    "access": "Check the Benesse opening calendar and Teshima ferry before travelling. The online ticket site has a maintenance notice. If it is still suspended, the operator directs visitors to the facility ticket counter. Check winter closing days.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-25",
      "accessUrl": "https://benesse-artsite.jp/en/art/teshima-artmuseum.html",
      "sources": [
        {
          "title": "Teshima Art Museum visitor information",
          "url": "https://benesse-artsite.jp/en/art/teshima-artmuseum.html",
          "note": "Museum gives the current public route, ticket requirements and winter hours."
        },
        {
          "title": "Teshima Art Museum programme context",
          "url": "https://benesse-artsite.jp/en/general-information.html",
          "note": "Additional published programme or visitor context."
        },
        {
          "title": "Benesse: Naoshima and Teshima calendar",
          "url": "https://benesse-artsite.jp/en/calendar/",
          "note": "The operator publishes Teshima’s weekday closures in winter separately from the maintenance at Naoshima."
        }
      ]
    }
  },
  "tilcajete-paint-wooden-nahual": {
    "access": "Arrange the public painting visit at Jacobo y María Ángeles and confirm the age conditions, language and object you will paint. Ask how much time to allow for the visit and the work to dry.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-03",
      "accessUrl": "https://www.jacoboymariaangeles.com/visita-guiada",
      "sources": [
        {
          "title": "Jacobo y María Ángeles visitor programme",
          "url": "https://www.jacoboymariaangeles.com/visita-guiada",
          "note": "Workshop site gives public cultural visitor contact and programme."
        },
        {
          "title": "Taller Jacobo y María Ángeles",
          "url": "https://www.jacoboymariaangeles.com/",
          "note": "Primary studio context and projects, with the makers’ own account of their work."
        }
      ]
    }
  },
  "tokyo-kakimori-ink": {
    "access": "Reserve the Kakimori Inkstand through its current booking link. Check the time, number of participants and ink collection conditions before travelling.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-11",
      "accessUrl": "https://kakimori.com/en/pages/inkstand-by-kakimori",
      "sources": [
        {
          "title": "Primary format and process",
          "url": "https://kakimori.com/en/pages/inkstand-by-kakimori",
          "note": "Kakimori directs visitors to the official Inkstand booking route."
        },
        {
          "title": "Current primary booking read in browser",
          "url": "https://www.jicoo.com/t/LzFMdIozws2v/e/reserve_inkstand",
          "note": "Current primary booking read in browser."
        }
      ]
    }
  },
  "tokyo-mori-mariko-mori-all-that-shines": {
    "access": "Choose the Mori Art Museum ticket for All That Shines, listed through 28 March 2027. Check the Tuesday schedule and last entry. Tokyo City View is available separately or with a combo ticket.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-16",
      "accessUrl": "https://www.mori.art.museum/en/exhibitions/marikomori/index.html",
      "sources": [
        {
          "title": "Mariko Mori: All That Shines",
          "url": "https://www.mori.art.museum/en/exhibitions/marikomori/index.html",
          "note": "Museum confirms the exhibition dates, exhibition entry and City View options."
        },
        {
          "title": "Mori Art Museum visitor information",
          "url": "https://art-view.roppongihills.com/en/info/",
          "note": "Entry, access and venue information."
        }
      ]
    }
  },
  "tokyo-origami-kaikan-mini": {
    "access": "Ask Origami Kaikan about the next English mini session before travelling. The listing gives same-day sign-up, subject to the session taking place. Check the current language and opening first.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-30",
      "accessUrl": "https://origamikaikan.co.jp/lp/index.php?lpid=87",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://origamikaikan.co.jp/lp/index.php?lpid=87",
          "note": "Centre describes basic paper folds and its public no-reservation mini session."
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
    }
  },
  "tokyo-spo-dori-batting-cages": {
    "access": "Check hours and ticketing for Spo-Dori! at Tokyo Dome City. Ask for the beginner batting setting and confirm what equipment you need at the counter.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-19",
      "accessUrl": "https://www.tokyo-dome.co.jp/en/spo-dori/?lang=en",
      "sources": [
        {
          "title": "Spo-Dori at Tokyo Dome City",
          "url": "https://www.tokyo-dome.co.jp/en/spo-dori/?lang=en",
          "note": "Official venue gives current hours and payment for the batting facilities."
        },
        {
          "title": "Spo-Dori hours and fees",
          "url": "https://www.tokyo-dome.co.jp/en/spo-dori/information/?lang=en",
          "note": "Operating hours and practical fee information."
        }
      ]
    }
  },
  "toulouse-airbus-a350": {
    "access": "Reserve the Airbus visit through Manatour and follow the Blagnac aeroscopia check-in instructions. Check the deadline, original ID and step-free rules for your party before buying. The museum itself uses separate admission.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-09",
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
          "note": "Toulouse visitor authority confirms public advance booking and separate museum tickets."
        }
      ]
    }
  },
  "toulouse-cite-espace-scale": {
    "access": "Check Cité de l’espace opening for the date. Use the current programme for the shows or exhibits you want and allow time for any separate entry or activity.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-08",
      "accessUrl": "https://www.toulouse-tourisme.com/activite/cite-de-lespace/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://www.toulouse-tourisme.com/activite/cite-de-lespace/",
          "note": "Toulouse’s official visitor guide identifies attraction opening and the short-notice film and demonstration schedule."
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
    }
  },
  "uster-greifensee-barrel-sauna": {
    "access": "Check Uster’s published sauna season from October to March at Strandbad Uster. The operator currently admits ordinary walk-ins, with different opening by weekday and weekend. Check weather and lake access separately.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-13",
      "accessUrl": "https://sauna-am-see.ch/",
      "sources": [
        {
          "title": "Sauna am See Uster",
          "url": "https://sauna-am-see.ch/",
          "note": "Operator posts current winter timing and walk-in access."
        },
        {
          "title": "Herzkern Uster local visitor guide",
          "url": "https://www.herzkern-uster.ch/sport-fitness/sauna-am-see-uster/",
          "note": "Local context for the Greifensee site and its visitor offer."
        }
      ]
    }
  },
  "vancouver-pacific-spirit-forest-trails": {
    "access": "Use Metro Vancouver’s map for Pacific Spirit Regional Park from an open public UBC-side access. Check trail designations and closures for walking, cycling or dogs. Plan the return around daylight.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-17",
      "accessUrl": "https://metrovancouver.org/services/regional-parks/park/pacific-spirit-regional-park",
      "sources": [
        {
          "title": "Metro Vancouver Pacific Spirit Regional Park",
          "url": "https://metrovancouver.org/services/regional-parks/park/pacific-spirit-regional-park",
          "note": "Regional park manager provides trail map and current notices."
        },
        {
          "title": "Pacific Spirit Regional Park trail map",
          "url": "https://metrovancouver.org/services/regional-parks/Documents/pacific-spirit-regional-park-map.pdf",
          "note": "Signed trails and designated uses."
        }
      ]
    }
  },
  "venice-olivetti-scarpa": {
    "access": "Buy Negozio Olivetti admission from FAI and inspect the programme for the current opening. Confirm stair access if you want to go upstairs in Scarpa’s shop.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-14",
      "accessUrl": "https://fondoambiente.it/luoghi/negozio-olivetti",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://fondoambiente.it/luoghi/negozio-olivetti",
          "note": "FAI describes the public Scarpa visit and ordinary admission."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://fondoambiente.it/luoghi/negozio-olivetti/visita",
          "note": "Programme or location context for planning this particular experience."
        }
      ]
    }
  },
  "vezac-marqueyssac-boxwood-walk": {
    "access": "Choose a daytime garden ticket for Marqueyssac in Vézac. Check earlier winter last admission and the Christmas and New Year schedule. Allow time to reach the village and leave the garden before it closes.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-19",
      "accessUrl": "https://www.marqueyssac.com/?lang=en",
      "sources": [
        {
          "title": "Marqueyssac visitor information",
          "url": "https://www.marqueyssac.com/?lang=en",
          "note": "Official garden publishes seasonal and specific December opening and last admission."
        },
        {
          "title": "Marqueyssac 2026 visitor leaflet",
          "url": "https://www.marqueyssac.com/wp-content/uploads/2026/02/Depliant-MARQUEYSSAC-2026-2.pdf",
          "note": "Current-year official visitor leaflet, used to distinguish normal admission from seasonal activities."
        }
      ]
    }
  },
  "wales-bounce-below": {
    "access": "Prebook Bounce Below itself. Verify the age, footwear and arrival requirements for the underground nets. Zip-line and other underground products require their own tickets.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-07",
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
          "note": "Zip World separates the public Bounce Below product and general terms."
        }
      ]
    }
  },
  "watch-a-miniature-airport-come-to-life-in-hamburg": {
    "access": "Book Miniatur Wunderland at the published time and leave room for the route through the displays. Check the date’s hours and ask whether the airport is running on the day. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-17",
      "accessUrl": "https://www.miniatur-wunderland.com/visiting/extras/faq",
      "sources": [
        {
          "title": "Miniatur Wunderland: visitor FAQ",
          "url": "https://www.miniatur-wunderland.com/visiting/extras/faq",
          "note": "Museum posts dated entry and its operating schedule."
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
    }
  },
  "wolfsburg-autostadt-car-tower": {
    "access": "Reserve Autostadt’s Tour und Turm. Confirm departure, language and what the tower portion includes. Check the operator’s access rules before taking the trip to Wolfsburg.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-09",
      "accessUrl": "https://www.autostadt.de/en/w/tour-und-turm",
      "sources": [
        {
          "title": "Autostadt Tour and Tower",
          "url": "https://www.autostadt.de/en/w/tour-und-turm",
          "note": "Autostadt identifies the public tour and car-tower ticket."
        },
        {
          "title": "Autostadt guided tours",
          "url": "https://medienportal.autostadt.de/en/web/guest/explore/guided-tours/guided-tours-for-adults",
          "note": "Distinguishes the tower visit from other operator programmes."
        }
      ]
    }
  },
  "lausanne-olympic-park-steps-from-the-lake": {
    "access": "Approach the Olympic Park from Quai d’Ouchy in Lausanne. Begin by the lake and use the public park paths. The indoor museum has its own admission. Check the visitor notice before relying on a particular stair route.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_observation",
      "reviewBy": "2027-02-05",
      "accessUrl": "https://www.lausanne-tourisme.ch/fr/decouvrir/le-musee-olympique/",
      "sources": [
        {
          "title": "Lausanne Tourisme: Musée Olympique",
          "url": "https://www.lausanne-tourisme.ch/fr/decouvrir/le-musee-olympique/",
          "note": "Identifies the Olympic Park and sculpture grounds alongside the museum."
        },
        {
          "title": "Lausanne Tourisme: Quais d’Ouchy",
          "url": "https://www.lausanne-tourisme.ch/fr/decouvrir/quais-douchy/",
          "note": "Identifies public lakeside approaches."
        },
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
    }
  },
  "let-the-band-open-the-dance-floor": {
    "access": "Use Vermilionville’s calendar. The public listing names Ray Thibodeaux & Allons Danser on 20 December from 13:00 to 16:00. Choose a newer dated listing once that dance has passed. No EA booking or commission.",
    "guideReview": {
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
    }
  },
  "look-for-wetland-birds-beside-buenos-airess-lago-lugano": {
    "access": "Use the public Lago Lugano entrance listed by Buenos Aires at Avenida Escalada 4950 or by Puente Olímpico. Check the gate notice before travelling. Different city pages have listed different hours, so choose a daytime visit within the overlap.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_observation",
      "reviewBy": "2027-01-28",
      "accessUrl": "https://buenosaires.gob.ar/gcaba_historico/vicejefatura/ambiente/reservasecologicas/reserva-ecologica-lago-lugano/la-reserva",
      "sources": [
        {
          "title": "Lago Lugano reserve access and visitor lookouts",
          "url": "https://buenosaires.gob.ar/gcaba_historico/vicejefatura/ambiente/reservasecologicas/reserva-ecologica-lago-lugano/la-reserva",
          "note": "City identifies the Lago Lugano reserve, habitat and public visitor entrance."
        },
        {
          "title": "Buenos Aires notices and opening hours for green spaces",
          "url": "https://buenosaires.gob.ar/gcaba_historico/vicejefatura/ambiente/dias-y-horarios-de-visitas-los-espacios-verdes-de-la-subsecretaria-de",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "paddle-bilbaos-river-through-the-former-industrial-city": {
    "access": "Select a guided public kayak departure at Muelle Ramón de la Sota. Confirm the hour, language and provided life jacket. Routes and cancellations vary, and the published evening trip uses separate conditions.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2027-01-24",
      "accessUrl": "https://bilbaogazte.bilbao.eus/es/servicio/actividades-en-la-ria/",
      "sources": [
        {
          "title": "Bilbao municipal watersports directory",
          "url": "https://bilbaogazte.bilbao.eus/es/servicio/actividades-en-la-ria/",
          "note": "Municipal listing identifies public outings on the river."
        },
        {
          "title": "Bilbobentura activity and contact listing",
          "url": "https://aktiba.eus/empresa/bilbobentura/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        },
        {
          "title": "Guided kayak ticket information",
          "url": "https://ayuda.civitatis.com/es/bilbao/tour-nocturno-kayak-bilbao/",
          "note": "Named provider’s public booking listing locates the pier and describes the guided format and duration."
        }
      ]
    }
  },
  "watch-one-wooden-ring-become-a-line-of-toy-animals-in-seiffen": {
    "access": "Look for Reifendrehen at the Erzgebirgisches Freilichtmuseum in Seiffen. The winter visitor calendar posts the published demonstration windows. Check the midday break and the date’s closure before setting out.",
    "guideReview": {
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "scope": "public_programme",
      "reviewBy": "2027-02-05",
      "accessUrl": "https://seiffen.de/wp-content/uploads/2026/10/seiffen.de-downloads-gaestezeitung-november-dezember-januar-2026-27.pdf#page=4",
      "sources": [
        {
          "title": "Seiffen: November to January calendar",
          "url": "https://seiffen.de/wp-content/uploads/2026/10/seiffen.de-downloads-gaestezeitung-november-dezember-januar-2026-27.pdf#page=4",
          "note": "The 2026–27 visitor calendar distinguishes the winter demonstration and museum hours."
        },
        {
          "title": "Public events calendar, Seiffen",
          "url": "https://seiffen.de/calendar/",
          "note": "Provides background, itinerary or practical details for the visit described here."
        }
      ]
    }
  },
  "accra-taste-waakye-before-mixing-the-sides": {
    "access": "Use Buka in Osu and ask about waakye before planning lunch around it. Confirm the menu and the time the kitchen serves the dish. It may sell out or be offered on particular days.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://bukarestaurant.com/menu.php",
      "sources": [
        {
          "title": "Buka: menu and visitor information",
          "url": "https://bukarestaurant.com/menu.php",
          "note": "Restaurant confirms the current menu route and public dining. Confirm waakye on the day."
        },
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
      "reviewBy": "2027-01-28",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "adelaide-compare-a-museum-seed-with-a-model": {
    "access": "Use Adelaide Botanic Garden’s public path to the Museum of Economic Botany. Check opening separately from the gardens. The museum’s current page includes the exhibition through 29 January and seasonal access notices.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.botanicgardens.sa.gov.au/visit/adelaide-botanic-garden/museum-of-economic-botany",
      "sources": [
        {
          "title": "Adelaide Botanic Garden: Museum of Economic Botany",
          "url": "https://www.botanicgardens.sa.gov.au/visit/adelaide-botanic-garden/museum-of-economic-botany",
          "note": "The official garden page identifies the museum, visitor hours and exhibition."
        },
        {
          "title": "History Trust of South Australia: Museum of Economic Botany",
          "url": "https://sahistoryhub.history.sa.gov.au/places/museum-of-economic-botany/",
          "note": "Places the collection and Schomburgk’s aims in the history of the city’s botanic garden."
        }
      ],
      "reviewBy": "2027-02-01",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "apia-follow-the-forest-path-up-mount-vaea": {
    "access": "Use the Vailima National Reserve approach for Mt Vaea. Check the trail signs and weather before heading from Apia. Allow daylight to get back and stay on the signed route to the summit.",
    "guideReview": {
      "scope": "public_observation",
      "accessUrl": "https://www.samoa.travel/plan-book/activities/mt-vaea",
      "sources": [
        {
          "title": "Samoa Tourism Authority: Mount Vaea",
          "url": "https://www.samoa.travel/plan-book/activities/mt-vaea",
          "note": "Samoa Tourism identifies the reserve entrance and the public walking trail."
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
      "reviewBy": "2027-01-29",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "apia-look-from-the-veranda-into-vailima": {
    "access": "Go to the Robert Louis Stevenson Museum at Vailima off Cross Island Road. Check Saturday and holiday opening with the museum before leaving. The summit trail is a separate visit.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.samoa.travel/plan-book/activities/robert-louis-stevenson-museum-rls-museum/",
      "sources": [
        {
          "title": "Samoa Tourism Authority: Robert Louis Stevenson Museum",
          "url": "https://www.samoa.travel/plan-book/activities/robert-louis-stevenson-museum-rls-museum/",
          "note": "Samoa Tourism identifies the house museum, grounds and separate trail."
        },
        {
          "title": "Robert Louis Stevenson literary resource: Vailima",
          "url": "https://robert-louis-stevenson.org/109-samoa-museum-western-samoa/",
          "note": "Documents the museum foundation, restoration and opening to the public in 1994."
        }
      ],
      "reviewBy": "2027-02-05",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "baku-ride-the-grade-above-the-boulevard": {
    "access": "Use the Baku Funicular’s lower station near the Boulevard and check the posted operating times and break before paying. Walking up to Highland Park is a separate option if the service is paused.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://b04-ep-media-prod.azureedge.net/pickerdocuments/ATB_Baku_City_Broshure_ENG_572681_original.pdf#page=12",
      "sources": [
        {
          "title": "Azerbaijan Tourism Board: Baku city guide",
          "url": "https://b04-ep-media-prod.azureedge.net/pickerdocuments/ATB_Baku_City_Broshure_ENG_572681_original.pdf#page=12",
          "note": "Azerbaijan Tourism’s brochure identifies the funicular and its waterfront connection."
        },
        {
          "title": "Inn.az: Baku funicular visitor guide",
          "url": "https://inn.az/en/blog/baku-funicular-ticket-prices-opening-hours-and-visitor-guide-for-2026",
          "note": "Corroborates station locations and operational access. Confirm the timetable on the day."
        }
      ],
      "reviewBy": "2027-01-28",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "bizerte-read-the-reeds-from-ichkeul-trail": {
    "access": "Use the signed visitor approach at Ichkeul National Park. Ask about the ecomuseum and which visitor paths are operating before committing to the ride from Bizerte. Remain outside restricted habitat.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.anpe.nat.tn/Fr/parcichkeul_11_186",
      "sources": [
        {
          "title": "Tunisia environment agency: Parc Ichkeul",
          "url": "https://www.anpe.nat.tn/Fr/parcichkeul_11_186",
          "note": "The environment agency identifies the public national park and protected visitor setting."
        },
        {
          "title": "UNESCO: Ichkeul National Park",
          "url": "https://whc.unesco.org/en/list/8/",
          "note": "Wetland habitat, salinity and migratory waterbird context."
        },
        {
          "title": "The Tunisia Guide: Ichkeul",
          "url": "https://www.thetunisiaguide.com/destinations/ichkeul-national-park/",
          "note": "Recent public visitor account of the route, entrance and nature context. Confirm ecomuseum access with park staff."
        }
      ],
      "reviewBy": "2027-01-27",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "brumadinho-compare-two-minas-bean-dishes-at-lunch": {
    "access": "Use Inhotim admission for Comedoria Oiticica. The operator’s hours page now lists Thursday to Sunday, 12:00 to 16:00. Ask about current bean dishes and the closing time before planning a museum visit around lunch.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://www.inhotim.org.br/visite/horarios/",
      "sources": [
        {
          "title": "Inhotim: hours, entry and food",
          "url": "https://www.inhotim.org.br/visite/horarios/",
          "note": "Publishes updated Comedoria Oiticica hours and separate institute entry."
        },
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
      "reviewBy": "2027-02-10",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "brumadinho-count-the-ridges-from-serra-da-moeda": {
    "access": "Use the signed road access to Mirante Topo do Mundo on Serra da Moeda. Check the current roadside access and weather before leaving Brumadinho. The walk is for the viewpoint and does not include flying.",
    "guideReview": {
      "scope": "public_observation",
      "accessUrl": "https://www.minasgerais.com.br/pt/atracoes/brumadinho/natureza/topo-do-mundo",
      "sources": [
        {
          "title": "Minas Gerais visitor authority: Topo do Mundo",
          "url": "https://www.minasgerais.com.br/pt/atracoes/brumadinho/natureza/topo-do-mundo",
          "note": "Identifies the viewpoint on Serra da Moeda and the public road approach."
        },
        {
          "title": "Brumadinho Tourism: visitor map",
          "url": "https://turismobrumadinho.com/wp-content/uploads/2021/12/2021.12.15_mapa.pdf#page=1",
          "note": "Places the lookout in the local network of routes and districts."
        }
      ],
      "reviewBy": "2027-01-29",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "busan-follow-the-suyeong-waterline-at-naru-park": {
    "access": "Join the public walk beside the Suyeong River from Centum towards APEC Naru Park. Follow the open park paths and check the district’s bridge or riverside works before extending the route.",
    "guideReview": {
      "scope": "public_observation",
      "accessUrl": "https://www.busan.go.kr/galmaetgil_eng/tour0802",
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
        },
        {
          "title": "Busan: Galmaetgil Route 8-2",
          "url": "https://www.busan.go.kr/galmaetgil_eng/tour0802",
          "note": "Identifies the public route along the Suyeong and through APEC Naru Park."
        },
        {
          "title": "Daily Busan: APEC Naru Park connections",
          "url": "https://www.busan.go.kr/bige/daily-busan/view?bbsNo=10&dataNo=72514&srchCl=Daily+Busan",
          "note": "City report on the pedestrian connection over the river."
        }
      ],
      "reviewBy": "2027-02-10",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "conaripe-follow-calafquen-from-the-town-shore": {
    "access": "Use the public town shore in Coñaripe for the Calafquén view. Keep to the open local waterfront sections and turn back on the same path if rain affects the shore.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://sietelagos.cl/localidades-y-atractivos/conaripe/",
      "sources": [
        {
          "title": "Panguipulli Sietelagos: Coñaripe",
          "url": "https://sietelagos.cl/localidades-y-atractivos/conaripe/",
          "note": "Municipal visitor guide identifies the lakeside village and local approach."
        },
        {
          "title": "Chilean Ministry of Public Works: Coñaripe waterfront",
          "url": "https://www.mop.gob.cl/archivos/2022/08/Informe_Final_PCI_Infraestructura_Turistica_Conaripe_Panguipulli.pdf#page=6",
          "note": "Public project detail and local community context."
        },
        {
          "title": "Municipality of Panguipulli: Coñaripe’s public beach",
          "url": "https://municipalidadpanguipulli.cl/archivos/46246",
          "note": "Records recent public use of the shore and events in Coñaripe."
        }
      ],
      "reviewBy": "2027-02-08",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "conaripe-hear-the-hosts-tell-pucuras-story": {
    "access": "Use the Fortín Mapuche contact from SERNATUR for Pucura. Confirm who is hosting, the available public format and whether the food component is offered. Do not travel without an agreed visit.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://serviciosturisticos.sernatur.cl/14761-agencia-fortin-mapuche",
      "sources": [
        {
          "title": "SERNATUR: Agencia Fortín Mapuche",
          "url": "https://serviciosturisticos.sernatur.cl/14761-agencia-fortin-mapuche",
          "note": "SERNATUR’s operator record names the visitor contact and location for Pucura."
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
      "reviewBy": "2027-01-27",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "conaripe-termas-geometricas": {
    "access": "Use Termas Geométricas’ official timed ticket and check the road from Coñaripe. Confirm the booked arrival window and age and access conditions before paying. Arrange travel separately.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-05",
      "accessUrl": "https://www.termasgeometricas.cl/compra.html",
      "sources": [
        {
          "title": "Termas Geométricas visitor information",
          "url": "https://www.termasgeometricas.cl/compra.html",
          "note": "Operator’s public timed admission and late-arrival or rebooking rules."
        },
        {
          "title": "Termas Geométricas",
          "url": "https://www.termasgeometricas.cl/",
          "note": "Facility photographs and local access information."
        }
      ]
    }
  },
  "dunedin-find-a-shop-front-on-wheels-at-toitu": {
    "access": "Enter Toitū from Queens Gardens and check the museum’s current opening. General admission is free. The museum publishes accessibility and its Christmas Day closing separately.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.toituosm.com/visit/plan-your-visit",
      "sources": [
        {
          "title": "Toitū visitor information",
          "url": "https://www.toituosm.com/visit/plan-your-visit",
          "note": "The museum’s visitor page gives access, free general admission and opening."
        },
        {
          "title": "Dunedin visitor information for Toitū",
          "url": "https://www.dunedinnz.com/visit/see-and-do/tours/heritage/toit-otago-settlers-museum",
          "note": "Municipal visitor profile and location for the transport displays."
        }
      ],
      "reviewBy": "2027-02-13",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "george-town-watch-a-house-use-its-open-sky": {
    "access": "Enter Pinang Peranakan Mansion at 29 Lebuh Gereja. Confirm public opening and the next guided visit in your language. Check whether a group needs advance arrangements.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.pinangperanakanmansion.com.my/",
      "sources": [
        {
          "title": "Pinang Peranakan Mansion visitor information",
          "url": "https://www.pinangperanakanmansion.com.my/",
          "note": "The mansion’s own page confirms its public visit and visitor entrance."
        },
        {
          "title": "Penang Tourism, George Town visitor map",
          "url": "https://www.mypenang.gov.my/uploads/downloads/PTM-ENG2026-1.pdf",
          "note": "District layout and official destination context."
        }
      ],
      "reviewBy": "2027-02-09",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "hear-the-church-before-you-climb": {
    "access": "Use Clérigos’ pipe organ programme entry and check the church time on your date. The ordinary tower ticket and an advertised church music session have different conditions. EA does not sell tickets or receive commission.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-08",
      "accessUrl": "https://www.torredosclerigos.pt/en/agenda/daily-pipe-organ-concerts/",
      "sources": [
        {
          "title": "Clérigos: daily pipe-organ concerts",
          "url": "https://www.torredosclerigos.pt/en/agenda/daily-pipe-organ-concerts/",
          "note": "Clérigos’ visitor listing distinguishes its advertised pipe-organ programme from the tower visit."
        },
        {
          "title": "Clérigos: the architectural complex",
          "url": "https://www.torredosclerigos.pt/en/clerigos-architectural-complex/",
          "note": "Official account of the church and its twin Iberian organs, restoration and daily use. Also identifies the interior photograph and photographer."
        }
      ]
    }
  },
  "kaohsiung-follow-the-port-tracks-across-hamasen": {
    "access": "Start at Hamasen station and use the open park route across the former goods tracks. Choose any indoor railway museum or short ride separately and confirm its hours first.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://khh.travel/en/attractions/detail/467/",
      "sources": [
        {
          "title": "Kaohsiung Travel: Hamasen Railway Park",
          "url": "https://khh.travel/en/attractions/detail/467/",
          "note": "December 2026 listing identifies the open park at the former railway terminus."
        },
        {
          "title": "Kaohsiung Travel: Hamasen Railway Cultural Park",
          "url": "https://khh.travel/zh-tw/attractions/detail/206/",
          "note": "Describes the former station and surviving rails, current access and the connection to Pier-2 and KW2."
        },
        {
          "title": "Kaohsiung Travel: the port by light rail",
          "url": "https://khh.travel/en/travel/lightrail-artery/",
          "note": "Locates the platforms and museums along the waterfront route, with practical transport connections."
        },
        {
          "title": "Pier-2 Art Center: Hamasen railway",
          "url": "https://pier2.khcc.gov.tw/en/CoastalRailway/",
          "note": "Establishes the former Takao station and public rails landscape."
        }
      ],
      "reviewBy": "2027-02-16",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "las-vegas-follow-a-quiet-phrase-at-reynolds-hall": {
    "access": "Choose a date in the Las Vegas Philharmonic listing and verify Reynolds Hall. The Smith Center lists January and February 2027 concerts. They use individual tickets and doors times.",
    "guideReview": {
      "scope": "public_programme",
      "accessUrl": "https://thesmithcenter.com/tickets/las-vegas-philharmonic/",
      "sources": [
        {
          "title": "The Smith Center: Las Vegas Philharmonic",
          "url": "https://thesmithcenter.com/tickets/las-vegas-philharmonic/",
          "note": "The concert series page gives named dated shows and official booking."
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
        },
        {
          "title": "Smith Center: February 2027 Main Hall event",
          "url": "https://thesmithcenter.com/tickets/2627/rachmaninoff/",
          "note": "Example of a dated public concert in Reynolds Hall with its own ticket."
        }
      ],
      "reviewBy": "2027-02-12",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "mindelo-read-the-port-in-the-museum-of-the-sea": {
    "access": "Check the Instituto do Património Cultural museum listing in Mindelo. The current schedule lists 09:00 to 18:00 weekdays and 09:00 to 13:00 Saturday. Sundays and holidays are closed. Confirm whether works affect access.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://ipc.cv/en/museus/museu-do-mar/",
      "sources": [
        {
          "title": "Instituto do Património Cultural: Museu do Mar",
          "url": "https://ipc.cv/en/museus/museu-do-mar/",
          "note": "The institute identifies the museum, weekday and Saturday hours and Sunday or holiday closing."
        },
        {
          "title": "Cabo Verde: Museu do Mar rehabilitation project",
          "url": "https://ugpe.gov.cv/uploads/TDR_Museu_do_MAR_EN_FINAL_763da0bd11.pdf",
          "note": "Public documentation on the building and planned works. Confirm current access with the museum."
        }
      ],
      "reviewBy": "2027-02-20",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "mumbai-find-the-turn-in-the-oval-facades": {
    "access": "Use the public perimeter of Oval Maidan near Churchgate and compare buildings from the open paths. Book an Art Deco Mumbai tour separately if you want interpretation.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://culture.gov.in/victorian-gothic-and-art-deco-ensembles-mumbai",
      "sources": [
        {
          "title": "India Ministry of Culture: Mumbai world heritage ensemble",
          "url": "https://culture.gov.in/victorian-gothic-and-art-deco-ensembles-mumbai",
          "note": "Identifies the public juxtaposition of buildings around the Oval Maidan."
        },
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
      "reviewBy": "2027-02-18",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "mumbai-taste-the-tart-berries-in-a-parsi-pulao": {
    "access": "Go to Britannia & Co. at Wakefield House in Ballard Estate. Check lunch service and whether berry pulao is available if that is your reason for visiting. Ask about current last orders and payment.",
    "guideReview": {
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
        },
        {
          "title": "Exploring Mumbai: Britannia & Co.",
          "url": "https://exploringmumbai.com/restaurant/britannia-co",
          "note": "Independent description of the current dining room and berry pulao."
        }
      ],
      "reviewBy": "2027-01-28",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "nantes-order-from-an-art-nouveau-brasserie": {
    "access": "Reserve at La Cigale, 4 Place Graslin, if your day depends on a lunch time. Check the menu for the current seasonal choice rather than treating an older set menu as fixed.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://www.lacigale.com/carte-menu-brasserie-nantes/",
      "sources": [
        {
          "title": "La Cigale menus and service",
          "url": "https://www.lacigale.com/carte-menu-brasserie-nantes/",
          "note": "Brasserie menu explains that the offer can change."
        },
        {
          "title": "Le Monde’s 2026 profile of La Cigale",
          "url": "https://www.lemonde.fr/series-d-ete/article/2026/08/02/a-nantes-une-escouade-de-fourmis-au-service-des-charmes-de-la-brasserie-la-cigale_6737255_3451060.html",
          "note": "Firsthand reporting on the room, producers and the classic fish and beurre blanc example."
        },
        {
          "title": "La Cigale: reservations and Place Graslin address",
          "url": "https://www.lacigale.com/contact/",
          "note": "Official public reservation channel and current address."
        }
      ],
      "reviewBy": "2027-02-16",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "oahu-read-hawaiian-hall-across-three-floors": {
    "access": "Choose Bishop Museum general admission at Bernice Street, Honolulu. Check what is open in Hawaiian Hall and whether the current entry options need a date. A guided programme is separate from looking across the floors.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://www.bishopmuseum.org/visit/",
      "sources": [
        {
          "title": "Bishop Museum visitor information",
          "url": "https://www.bishopmuseum.org/visit/",
          "note": "Bishop Museum’s public visit page describes its halls and ticketing."
        },
        {
          "title": "Bishop Museum signature galleries",
          "url": "https://www.bishopmuseum.org/exhibits-and-programs/galleries/",
          "note": "Describes Hawaiian Hall by floor, including Kai Ākea, Wao Kanaka and Wao Lani."
        },
        {
          "title": "Bishop Museum: tickets",
          "url": "https://www.bishopmuseum.org/visit/tickets/",
          "note": "Current ticket choices and date conditions."
        }
      ],
      "reviewBy": "2027-02-15",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "puebla-compare-moles-in-three-bites": {
    "access": "Reserve at El Mural de los Poblanos on 16 de Septiembre and ask whether you can taste three moles in one order. The restaurant’s menu has described that comparison. Ask which sauces are served that day.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://elmuraldelospoblanos.com/menu-qr.pdf#page=8",
      "sources": [
        {
          "title": "El Mural de los Poblanos: mole on the restaurant menu",
          "url": "https://elmuraldelospoblanos.com/menu-qr.pdf#page=8",
          "note": "Restaurant menu describes choosing up to three moles. Confirm price and current serving format."
        },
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
      "reviewBy": "2027-02-03",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "puebla-read-the-room-built-around-books": {
    "access": "Use the public Biblioteca Palafoxiana entrance on 5 Oriente. Check the state museum listing for the day’s hours and capacity before making a special trip.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://museospuebla.puebla.gob.mx/museos/item/11-biblioteca-palafoxiana",
      "sources": [
        {
          "title": "Puebla state museum service: Biblioteca Palafoxiana",
          "url": "https://museospuebla.puebla.gob.mx/museos/item/11-biblioteca-palafoxiana",
          "note": "Direct museum page for the public library visit and its historical collection."
        },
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
      "reviewBy": "2027-02-16",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "quebec-strom-riverside-baths": {
    "access": "Book the Vieux-Québec thermal experience at 515 boulevard Champlain. Standard thermal entry is for ages sixteen and up. Strøm says the thermal circuit is inaccessible to visitors with reduced mobility. The reception and restaurant have ramp access. Confirm the arrival window and holiday hours.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-10",
      "accessUrl": "https://www.stromspa.com/collections/experience-thermale-vieux-quebec",
      "sources": [
        {
          "title": "Strøm: Vieux-Québec thermal tickets",
          "url": "https://www.stromspa.com/collections/experience-thermale-vieux-quebec",
          "note": "Official admission products for the Québec City riverside location."
        },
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
    }
  },
  "queenstown-luge-gravity-track": {
    "access": "Book Queenstown’s gondola and luge combination for your date. The first run belongs in the 30-minute slot on the ticket. Leave time to reach the lower gondola terminal and check rider requirements.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-01-31",
      "accessUrl": "https://queenstown.skyline.co.nz/things-to-do/queenstown-luge/",
      "sources": [
        {
          "title": "Queenstown luge and booking conditions",
          "url": "https://queenstown.skyline.co.nz/things-to-do/queenstown-luge/",
          "note": "Operator’s current track and ticket instructions include first-ride time allocation."
        },
        {
          "title": "Luge safety",
          "url": "https://queenstown.skyline.co.nz/things-to-do/queenstown-luge/safety/",
          "note": "Riding controls, briefing, age and height requirements and safe conduct."
        }
      ]
    }
  },
  "take-a-sauna-break-inside-a-milan-tram": {
    "access": "Book QC Spa Milano and check which facilities are open on your day. The operator lists a sauna in the old Porta Romana tram. Confirm it is working before travelling specifically for it. No EA booking, treatment advice or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-08",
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
        },
        {
          "title": "QC: Milan tram sauna",
          "url": "https://www.qcterme.com/it/experiences",
          "note": "Operator’s current collection of public offerings includes the Porta Romana tram sauna."
        }
      ]
    }
  },
  "wilderness-touw-canoe": {
    "access": "Check Ebb-and-Flow reception for canoe availability on the Touw River. Follow the park’s guidance on water conditions, closed stretches and return time. Access to the camp and canoe hire may have different terms.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-03",
      "accessUrl": "https://www.sanparks.org/parks/garden-route/what-to-do/activities/water-sports",
      "sources": [
        {
          "title": "Primary canoe-hire and river route",
          "url": "https://www.sanparks.org/parks/garden-route/what-to-do/activities/water-sports",
          "note": "SANParks identifies the public canoe hire and river route."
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
    }
  },
  "asuncion-fit-an-old-house-into-a-changing-city": {
    "access": "Use Casa Viola in Manzana de la Rivera at Juan de Ayolas and El Paraguayo Independiente. Confirm the Museo Memoria de la Ciudad hours, which can differ from other parts of the complex.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://cultura.asuncion.gov.py/manzana",
      "sources": [
        {
          "title": "Municipalidad de Asunción: Museo Memoria de la Ciudad",
          "url": "https://www.asuncion.gov.py/cultura-turismo/museo-memoria-de-la-ciudad-ofrece-un-recorrido-por-la-historia-en-la-casa-viola-del-centro-cultural-de-la-ciudad-carlos-colombino-manzana-de-la-rivera",
          "note": "Official collection and public visit information for Casa Viola."
        },
        {
          "title": "Cultura y Turismo de Asunción: Manzana de la Rivera",
          "url": "https://cultura.asuncion.gov.py/manzana",
          "note": "Municipal culture site identifies Casa Viola as the public home of the city museum."
        },
        {
          "title": "Ahendu: current Asunción museum hours",
          "url": "https://ahendu.com.py/agenda/museos-y-centros-culturales-asuncion",
          "note": "Recent independent listing of access and hours by building."
        }
      ],
      "reviewBy": "2027-02-11",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "asuncion-follow-the-bay-from-the-costanera": {
    "access": "Use an open public section of the Costanera in Asunción and check current notices near Turista Róga. The tourism office describes a development project in the area. Plan to return by the same open public route.",
    "guideReview": {
      "scope": "public_admission",
      "accessUrl": "https://senatur.gov.py/informaciones-turisticas/",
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
        },
        {
          "title": "SENATUR: Costanera visitor project",
          "url": "https://senatur.gov.py/noticias/senatur-proyecta-un-nuevo-espacio-para-vivir-el-turismo-en-la-costanera/",
          "note": "The tourism authority identifies the location and explains ongoing project context."
        },
        {
          "title": "SENATUR: visitor information on the Costanera",
          "url": "https://senatur.gov.py/informaciones-turisticas/",
          "note": "Lists the Turista Róga public visitor office on the waterfront."
        }
      ],
      "reviewBy": "2027-01-28",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
  "broc-maison-cailler-chocolate-tasting": {
    "access": "Choose a named Maison Cailler visit in Broc. Check the language and date and use the last ticket sale listed by the operator. A chocolate workshop has separate capacity and booking.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-13",
      "accessUrl": "https://www.cailler.ch/fr/visite-maison-cailler",
      "sources": [
        {
          "title": "Maison Cailler: visit and admission",
          "url": "https://www.cailler.ch/fr/visite-maison-cailler",
          "note": "Current Broc public opening, location and last ticket sale."
        },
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
    }
  },
  "buenos-aires-costanera-sur-wetland": {
    "access": "Use open public gates at Costanera Sur. The city’s summer schedule through March lists Tuesday to Sunday and holidays from 08:00 to 19:00. Gates can close for poor weather. Check notices before setting out.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-13",
      "accessUrl": "https://buenosaires.gob.ar/vicejefatura/ambiente/reservas-ecologicas/reserva-ecologica-costanera-sur",
      "sources": [
        {
          "title": "Buenos Aires: Costanera Sur ecological reserve",
          "url": "https://buenosaires.gob.ar/vicejefatura/ambiente/reservas-ecologicas/reserva-ecologica-costanera-sur",
          "note": "City confirms the season’s hours and weather-related limitations."
        },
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
    }
  },
  "cape-town-boulders-penguin-boardwalk": {
    "access": "Use the SANParks Foxy Beach viewing boardwalk. Check its current hours and tariff. Keep within visitor barriers and treat access to swimming at Boulders as a separate choice.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-04",
      "accessUrl": "https://www.sanparks.org/parks/table-mountain/what-to-do/attractions/boulders-penguin-colony",
      "sources": [
        {
          "title": "Boulders penguin boardwalk visitor information",
          "url": "https://www.sanparks.org/parks/table-mountain/what-to-do/attractions/boulders-penguin-colony",
          "note": "SANParks identifies the colony’s public visitor route and different beach access."
        },
        {
          "title": "Boulders penguin boardwalk programme context",
          "url": "https://www.sanparks.org/wp-content/uploads/2024/02/boulders-brochure.pdf",
          "note": "Additional published programme or visitor context."
        }
      ]
    }
  },
  "london-ronnie-scotts-main-club": {
    "access": "Choose a dated Main Show at Ronnie Scott’s and reserve the listed set. The venue has other spaces and start times. Check seating and check-in for your show. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-12",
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
        },
        {
          "title": "Ronnie Scott’s: live show calendar",
          "url": "https://www.ronniescotts.co.uk/show-calendar",
          "note": "Official dated performances and Main Show labels."
        }
      ]
    }
  },
  "meet-the-trees-at-canopy-height-in-kew": {
    "access": "Buy Kew Gardens admission and check the Treetop Walkway opening for the date. Give yourself time to reach the walkway before its separate closing. Confirm lift operation if you need it. No EA booking or partnership.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-12",
      "accessUrl": "https://www.kew.org/kew-gardens/whats-in-the-gardens/treetop-walkway",
      "sources": [
        {
          "title": "Kew: Treetop Walkway",
          "url": "https://www.kew.org/kew-gardens/whats-in-the-gardens/treetop-walkway",
          "note": "Kew gives public walkway access and current opening advice."
        },
        {
          "title": "Kew: opening times",
          "url": "https://www.kew.org/kew-gardens/visit-kew-gardens/opening-and-closing-times",
          "note": "Separate attraction hours and seasonal changes."
        }
      ]
    }
  },
  "mexico-city-zinco-basement-jazz": {
    "access": "Check the official Zinco Jazz calendar for Motolinía 20. The club posts dates individually and lists a Christmas closure. Request the performance you want and wait for confirmation before travelling.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-05",
      "accessUrl": "https://zincojazz.com/events/lista/",
      "sources": [
        {
          "title": "Zinco Jazz Club: events",
          "url": "https://zincojazz.com/events/lista/",
          "note": "Operator lists named December sets and the venue on Motolinía."
        },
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
    }
  },
  "nairobi-karura-forest-trails": {
    "access": "Use the official Karura gate map and arrange the current payment method before going. Check last admission and the 19:00 departure deadline on the fee notice. Use marked public forest paths.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-07",
      "accessUrl": "https://friendsofkarura.org/essential-information/",
      "sources": [
        {
          "title": "Karura essential visitor information",
          "url": "https://friendsofkarura.org/essential-information/",
          "note": "Friends of Karura describes gate access and entry terms."
        },
        {
          "title": "Karura forest activities",
          "url": "https://friendsofkarura.org/forest-activities/",
          "note": "Official context for walking routes and permitted forest activities."
        },
        {
          "title": "Friends of Karura: 2027 fees and gate notice",
          "url": "https://friendsofkarura.org/wp-content/uploads/2026/03/KARURA-FEES-NOTICE-A3-2027_v8-3-1.pdf#page=1",
          "note": "The visitor notice gives the latest gate closing and public admission terms."
        }
      ]
    }
  },
  "shimamoto-yamazaki-monozukuri": {
    "access": "Use the Yamazaki Monozukuri booking procedure and check the lottery for the date you want. The distillery publishes released vacancies separately. The whisky museum ticket does not reserve a place in production.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-06",
      "accessUrl": "https://www.suntory.com/factory/yamazaki/news/detail/how_to_make_a_reservation.html",
      "sources": [
        {
          "title": "Current primary booking notice",
          "url": "https://www.suntory.com/factory/yamazaki/news/detail/how_to_make_a_reservation.html",
          "note": "Suntory’s updated Yamazaki booking procedure identifies the lottery and paid production experience."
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
    }
  },
  "singapore-crafune-cardholder": {
    "access": "Select the Cardholder Workshop at Crafune’s Haji Lane studio. Confirm the time and which wallet pattern you want. The workshop list also includes other objects at different prices.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-07",
      "accessUrl": "https://crafune.com/products/cardholder-workshop",
      "sources": [
        {
          "title": "Crafune: Haji Lane Cardholder Workshop",
          "url": "https://crafune.com/products/cardholder-workshop",
          "note": "Public product and options for the Haji Lane studio."
        },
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
    }
  },
  "tokyo-suntory-hall-concert": {
    "access": "Use Suntory Hall’s calendar for a dated performance labelled Main Hall. The ticket seller depends on the event. Confirm access at the door and the performance start time before making a trip.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-14",
      "accessUrl": "https://www.suntory.com/culture-sports/suntoryhall/",
      "sources": [
        {
          "title": "Official visitor information",
          "url": "https://www.suntory.com/culture-sports/suntoryhall/",
          "note": "The venue posts dated hall programming and separate event ticket routes."
        },
        {
          "title": "Programme and visitor context",
          "url": "https://en.japanphil.or.jp/forvisitor/",
          "note": "Programme or location context for planning this particular experience."
        },
        {
          "title": "Suntory Hall: example Main Hall concert in January",
          "url": "https://www.suntory.com/culture-sports/suntoryhall/schedule/detail/20270114_M_3.html",
          "note": "Dated main-hall listing and individual ticket conditions."
        }
      ]
    }
  },
  "turn-a-drawing-into-a-rug-in-singapore": {
    "access": "Book Tuft Club’s current rug format in Boat Quay. Its workshop list includes a 30 by 30 centimetre rug. Confirm the chosen size, completion or delivery and studio address in the confirmation.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-09",
      "accessUrl": "https://tuftclub.com/pages/workshops",
      "sources": [
        {
          "title": "Tuft Club: workshops",
          "url": "https://tuftclub.com/pages/workshops",
          "note": "Current public catalogue with 30 cm rug, studio and booking options."
        },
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
    }
  },
  "vienna-steirereck-seasonal-menu": {
    "access": "Reserve the main Steirereck restaurant in the Stadtpark from its own booking page. The Meierei uses separate reservations. Check holiday opening, dietary policies and the menu for your sitting.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-10",
      "accessUrl": "https://www.steirereck.at/steirereck-tisch.en.html",
      "sources": [
        {
          "title": "Steirereck: main restaurant reservation",
          "url": "https://www.steirereck.at/steirereck-tisch.en.html",
          "note": "Official reservation and winter notices for Steirereck and the separate Meierei."
        },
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
    }
  },
  "walk-into-lisbons-unheated-garden": {
    "access": "Use the municipal Estufa Fria entrance in Parque Eduardo VII. The December notice closes the garden on 23, 24, 25, 30 and 31 December and 1 January. Check ordinary Monday closing and the last ticket for your visit.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_admission",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-15",
      "accessUrl": "https://estufafria.lisboa.pt/visitar",
      "sources": [
        {
          "title": "Estufa Fria de Lisboa: visit",
          "url": "https://estufafria.lisboa.pt/visitar",
          "note": "Lisbon’s official visitor page confirms access and regular winter terms."
        },
        {
          "title": "City of Lisbon: Estufa Fria",
          "url": "https://www.lisboa.pt/espacos-e-servicos/detalhe/estufa-fria-de-lisboa",
          "note": "Park location and municipal garden with cold, hot and dry sections."
        },
        {
          "title": "Estufa Fria: holiday visitor notice",
          "url": "https://estufafria.lisboa.pt/",
          "note": "The municipal garden posts dated Christmas and New Year closures."
        }
      ]
    }
  },
  "yoichi-nikka-coal-fired-stills": {
    "access": "Reserve a Yoichi distillery tour on Nikka’s visitor page. The guide speaks Japanese. Check separate access to the museum, shop and restaurant and ask what equipment can be seen that day.",
    "guideReview": {
      "basis": "public_sources",
      "scope": "public_programme",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17",
      "reviewBy": "2027-02-08",
      "accessUrl": "https://www.nikka.com/en/distilleries/yoichi/visit/",
      "sources": [
        {
          "title": "Nikka: Yoichi visitor information",
          "url": "https://www.nikka.com/en/distilleries/yoichi/visit/",
          "note": "Official public reservation, tour language and separate visitor spaces."
        },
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
    }
  },
  "kingston-break-through-the-crust-of-a-patty": {
    "access": "Go to Devon House Bakery at 26 Hope Road and ask which patties are available that day. Buy at the bakery counter and take your patty to the courtyard if seating is open. Check the bakery’s hours separately from the mansion tour.",
    "guideReview": {
      "scope": "public_hospitality",
      "accessUrl": "https://www.devonhouseja.com/restaurantsandshops/devon-house-bakery-",
      "sources": [
        {
          "title": "Devon House: the bakery",
          "url": "https://www.devonhouseja.com/restaurantsandshops/devon-house-bakery-",
          "note": "The Devon House estate identifies the bakery and describes its patty service. The bakery and mansion use separate visitor arrangements."
        },
        {
          "title": "Jamaica Tourist Board: finding a patty in Jamaica",
          "url": "https://www.jtbonline.org/wp-content/uploads/Visit-Jamaica-Newsletter.pdf#page=6",
          "note": "Bureau context and Devon House Bakery listing."
        }
      ],
      "reviewBy": "2027-02-13",
      "basis": "public_sources",
      "requiresSpecialPermission": false,
      "checkedOn": "2026-12-17"
    }
  },
};
