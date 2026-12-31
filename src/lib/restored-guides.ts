import type { PublicExperience } from "./catalog";

export const restoredGuides: Readonly<
  Record<string, Partial<PublicExperience>>
> = {
  "follow-the-water-through-a-medina-garden": {
    access:
      "Enter Le Jardin Secret at 121 Rue Mouassine in the Marrakech medina. Standard garden admission covers the water paths. The tower costs extra. Check the seasonal closing time and confirm Ramadan hours directly with the garden.",
    responsibility:
      "Your ticket allows one entry. Leave bulky bags in the cloakroom. The garden limits ordinary visitor photography to handheld equipment for private use. Visitors with reduced mobility can reach the garden paths, but the tower and one café have access restrictions.",
    evidence:
      "Le Jardin Secret publishes the admission rules and explains the surviving water system. EA has not visited or inspected the restoration. The photograph comes from a separately licensed visitor image.",
    kernel:
      "Pick a channel in the planted courtyard and follow it as far as the path allows. Where does the water disappear from view? Look for the pipes and reservoirs that once distributed water from the khettara, an underground tunnel, to the garden, fountains and household.",
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-01-28",
      accessUrl:
        "https://www.lejardinsecretmarrakech.com/en/essential-information/",
      sources: [
        {
          title: "Le Jardin Secret: essential information",
          url: "https://www.lejardinsecretmarrakech.com/en/essential-information/",
          note: "Admission, address, hours and separate tower access.",
        },
        {
          title: "Le Jardin Secret: water",
          url: "https://www.lejardinsecretmarrakech.com/en/element/water/6/",
          note: "Institutional explanation of the garden's water design.",
        },
      ],
    },
  },
  "let-the-lateen-sail-read-lamus-water": {
    access:
      "Select Sunrise/Sunset Dhow Cruise on Kijani Hotel’s activities form and book ahead. Ask how the ‘4 Pax’ listing applies to your party, what the trip costs and where to board. The two-hour moonlight cruise is a separate choice. No EA booking or commission.",
    responsibility:
      "Confirm lifejackets for everyone, boarding assistance, return arrangements and weather cancellation terms before paying. Follow the skipper’s directions and stay clear of moving ropes. Wind and tide may change how much of the trip takes place under sail.",
    evidence:
      "Kijani lists the mangrove cruise and its duration. Magical Kenya describes lateen-rigged dhows around Lamu. EA has not taken this trip. The 2022 photograph shows another dhow near Lamu.",
    kernel:
      "Watch the mangrove edge from a seat clear of the rigging. If the crew raises the lateen sail, pick a point on the bank and watch how the angle of the sail changes as the boat passes it. A small adjustment can be easier to see against a fixed point on shore.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-03-01",
      accessUrl: "https://www.kijani-lamu.com/activities/",
      sources: [
        {
          title: "Kijani Hotel: Lamu activities",
          url: "https://www.kijani-lamu.com/activities/",
          note: "Operator’s activity selector, cruise duration, mangrove setting and advance booking. The listing gives no definition of ‘4 Pax’.",
        },
        {
          title: "Magical Kenya: sail Lamu by dhow",
          url: "https://domino-140.magicalkenya.com/default.nsf/doc21/4YMS72FZEI2?e=2&l=1&opendocument=&p=y&s=3",
          note: "Official destination context for dhow sailing and Lamu's maritime life. It does not review the selected operator.",
        },
        {
          title: "Wikimedia Commons: traditional dhow in Lamu",
          url: "https://commons.wikimedia.org/wiki/File:Traditional_dhow_sailboat_in_Lamu,_Kenya.jpg",
          note: "Image record identifying Elena Laps's 2022 photograph and documenting its CC BY-SA 4.0 licence.",
        },
      ],
    },
    duration:
      "90 minutes at sunrise or sunset. Confirm the departure time with Kijani.",
  },
  "read-a-city-from-the-waterline": {
    access:
      "Use Brunei Tourism’s map to choose one section of the Kampong Peramu trail. At the Bandar Seri Begawan waterfront, agree on the fare, landing and return with the water-taxi driver before boarding. Check locally which walkways are open and whether the Cultural and Tourism Gallery is receiving visitors. No EA booking or commission.",
    responsibility:
      "Ask for a life jacket and follow the driver’s boarding instructions. Leave room for residents on narrow bridges. Turn back at damaged or closed sections. Keep off private jetties and ask permission before photographing residents.",
    evidence:
      "Brunei Tourism describes the river crossing and maps the walking routes. The map cannot establish today’s bridge conditions. EA has not walked the route. The photograph records a boat passage in 2014.",
    kernel:
      "On the crossing, pick out a jetty and look for the path that leads away from it. From the public walkway in Kampong Peramu, look back towards the river. Notice how a boat can draw up close to a house that takes several turns to reach on foot.",
    guideReview: {
      basis: "public_sources",
      scope: "public_observation",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-03-02",
      accessUrl: "https://www.bruneitourism.com/places/kampong-ayer/",
      sources: [
        {
          title: "Brunei Tourism: Kampong Ayer",
          url: "https://www.bruneitourism.com/places/kampong-ayer/",
          note: "Current official destination guide recommending a Brunei River boat ride, wooden paths and the Cultural and Tourism Gallery.",
        },
        {
          title: "Brunei Tourism: Kampong Peramu walking trail",
          url: "https://www.bruneitourism.com/wp-content/uploads/2025/03/Kg-Ayer-Walking-Trail_compressed_2.pdf",
          note: "Official mapped walking trail with public route orientation and named points of interest. Its publication age does not prove present walkway condition.",
        },
        {
          title: "Wikimedia Commons: Kampong Ayer by boat",
          url: "https://commons.wikimedia.org/wiki/File:Kampong_Ayer_(18403648148).jpg",
          note: "Image record identifying Jorge Láscar's 2014 Kampong Ayer photograph and documenting its Creative Commons Attribution 2.0 licence.",
        },
      ],
    },
    rootedness:
      "In Kampong Ayer, a bridge can serve the same purpose as a street and a jetty can be the way home. The mapped trail passes through a working neighbourhood. A path beside a front door may be the last few steps of someone’s private journey.",
  },
  "watch-flowers-enter-the-paper": {
    access:
      "Contact Aux Bougainvillées in Ambalavao to ask when the makers will be working and which stages you can watch. The workshop lists 7.30–11.30 am and 1.30–5 pm Monday to Saturday, with an 8 am–1 pm window on Sundays and holidays. Confirm any fee and the language of the visit.",
    responsibility:
      "Give the makers room to lift and drain each frame. Keep hands away from tools, wet sheets and loose flowers. Ask before photographing anyone at work.",
    evidence:
      "Aux Bougainvillées lists opening hours and contacts. Petit Futé describes the process but gives different hours. EA has not visited. The Ambalavao photograph documents flower placement without identifying the workshop.",
    kernel:
      "Look at the surface of an unfinished sheet. At what point will it hold a petal? If the makers are draining a frame, watch how the beaten avoha fibre settles on the cloth as water runs out. The flowers go on while the paper is still damp.",
    guideReview: {
      basis: "public_sources",
      scope: "public_observation",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-03-03",
      accessUrl:
        "https://www.hotel-ambalavao.com/en/the-antemoro-paper-workshop",
      sources: [
        {
          title: "Aux Bougainvillées: Antemoro paper workshop",
          url: "https://www.hotel-ambalavao.com/en/the-antemoro-paper-workshop",
          note: "First-party page naming the Ambalavao workshop and publishing current opening hours, telephone numbers and email. It does not clearly promise a visitor class.",
        },
        {
          title: "Wikimedia Commons: Antemoro paper in Ambalavao",
          url: "https://commons.wikimedia.org/wiki/File:Antaimoro-papier,_Ambalavao_03.JPG",
          note: "CC BY-SA photograph documenting fresh-flower placement during paper production in Ambalavao. It does not prove the current named workshop or visitor access.",
        },
        {
          title: "Petit Futé — Fabrique de papier Antemoro",
          url: "https://www.petitfute.com/v57495-ambalavao/c1173-visites-points-d-interet/c976-archeologie-artisanat-science-et-technique/c978-artisanat/369610-fabrique-de-papier-antemoro.html",
          note: "Independent description of the Ambalavao workshop, bark preparation, sheet formation and flower placement. Confirm hours with the workshop.",
        },
      ],
    },
    participation:
      "Observation during a workshop visit. No hands-on class is advertised.",
    duration:
      "Ask how long you can observe production when arranging the visit.",
  },
  "cook-beyond-the-postcard": {
    access:
      "Choose The Bo-Kaap Cooking Tour Experience for the class. The two-hour Tour & Lunch skips the cooking lesson. The class needs at least four participants in total. Confirm that your departure will run and check the meeting time at Rose Corner Cafe, 100 Wale Street. The kitchen address is 46 Rose Street.",
    responsibility:
      "Children under ten cannot take part in the cooking class. Discuss allergies, dietary needs and mobility with the host before booking. Ask before taking photographs in the kitchen or on the walk.",
    evidence:
      "The operator lists the walk, cooking lesson, lunch and group rules. Cape Town Tourism provides neighbourhood history. EA has not attended. The photograph shows Cape Malay snacks being prepared elsewhere in South Africa.",
    kernel:
      "On the walk through Bo-Kaap, ask which ingredients you will use later. In the kitchen, follow one spice from the masala mix into the curry. As you roll a roti, watch how the cook judges the dough by touch. Over lunch, try to pick out the spice you followed.",
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-03-04",
      accessUrl: "https://www.bokaapcookingtour.co.za/our-services.html",
      sources: [
        {
          title: "The Bo-Kaap Cooking Tour Experience",
          url: "https://www.bokaapcookingtour.co.za/our-services.html",
          note: "Class format, starting point, minimum group size, child participation rules and booking link.",
        },
        {
          title: "The Bo-Kaap Cooking Tour: public class and booking route",
          url: "https://www.bokaapcookingtour.co.za/",
          note: "Current first-party description of the cultural and culinary walk, hands-on class, masala mixing, Bo-Kaap address and public booking link. It does not provide an independent quality review.",
        },
        {
          title: "Cape Town Tourism: Bo-Kaap neighbourhood",
          url: "https://www.capetown.travel/neighbourhood/bo-kaap/",
          note: "Neighbourhood history and Cape Malay cultural context.",
        },
      ],
    },
    duration: "3½ hours including the walk, cooking class and two-course lunch",
    participation:
      "Guided neighbourhood walk and hands-on Cape Malay cooking class",
    rootedness:
      "Cape Town Tourism traces Bo-Kaap’s history through the lives of people who endured slavery at the Cape. A cook’s way of mixing masala offers a more intimate history. Ask which parts of the recipe have changed in the family and which have stayed the same.",
  },
  "leave-room-for-devotion": {
    access:
      "Check the tourism bureau’s route notices and the weather before setting out from the Daimon-zaka parking lot bus stop. The stone staircase has 267 steps over about 600 metres. At the top, decide whether to continue uphill to the shrine and temple.",
    responsibility:
      "Leave space for pilgrims to pass and keep voices low. Stay on the marked trail, carry out litter and follow signs at sacred sites. Ask before photographing people. Allow extra time if the stones are wet.",
    evidence:
      "Tanabe City Kumano Tourism Bureau gives the stair count, walking estimates and etiquette guidance. EA has not walked this section or checked the footing on the day of your visit.",
    kernel:
      "At the foot of Daimon-zaka, look for the paired cedars known as Meitosugi. As you climb, listen for footsteps behind you and make room where the path widens. Near the top, watch for a first glimpse of Nachi Falls through the trees.",
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-03-05",
      accessUrl:
        "https://www.tb-kumano.jp/en/kumano-kodo/nakahechi/daimon-zaka/",
      sources: [
        {
          title: "Tanabe City Kumano Tourism Bureau: Daimon-zaka",
          url: "https://www.tb-kumano.jp/en/kumano-kodo/nakahechi/daimon-zaka/",
          note: "Public description of the short Daimon-zaka section, its route context and links to current route-planning information.",
        },
        {
          title:
            "Tanabe City Kumano Tourism Bureau: manners and trail etiquette",
          url: "https://www.tb-kumano.jp/en/2025/07/28/15578/",
          note: "Published guidance on respect for sacred sites, residents, trail conduct, photography and drones. It is not a guarantee of access or conditions.",
        },
      ],
    },
    duration:
      "About 30 minutes for the slope in good conditions, plus around 20 minutes uphill to the shrine complex. Allow extra time for stops and the return.",
  },
  "join-barcelonas-opera-audience-at-the-liceu": {
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-01-19",
      accessUrl: "https://liceubarcelona.cat/en/newseason",
      sources: [
        {
          title: "Gran Teatre del Liceu: new season",
          url: "https://liceubarcelona.cat/en/newseason",
          note: "Primary current programme. Select an actual production and date.",
        },
        {
          title: "Liceu: La bohème",
          url: "https://www.liceubarcelona.cat/en/boheme",
          note: "Example scheduled production and age-restricted special date, not a promise of availability.",
        },
        {
          title: "Liceu: accessibility and surtitles",
          url: "https://www.liceubarcelona.cat/es/liceu-apropa/accesibilidad",
          note: "The theatre’s accessibility options and information for visitors.",
        },
      ],
    },
    access:
      "Pick a performance on the Liceu calendar and open the seat plan before buying. The 3 January 2027 performance of La bohème is restricted to people under 35. Other dates have their own ticket allocations. No EA booking or partnership.",
    evidence:
      "The Liceu lists the season, individual performances and access arrangements. The photograph shows the auditorium on an earlier occasion. EA has not assessed the view from any seat.",
    responsibility:
      "Check the running time, language, surtitles and sightlines for your seat. Ask the theatre about accessible seating and the availability of individual subtitle screens before paying.",
  },
  "walk-through-a-day-in-recreated-old-osaka": {
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-03-02",
      accessUrl: "https://osaka-info.jp/experience/en/osaka/spot/241",
      sources: [
        {
          title: "OSAKA-INFO: Museum of Housing and Living",
          url: "https://osaka-info.jp/experience/en/osaka/spot/241",
          note: "Official destination description of the full-scale street, lighting and ordinary admission.",
        },
        {
          title: "Osaka Metro: Museum of Housing and Living",
          url: "https://metronine.osaka/en/spot-details/?spot_id=15609370675335",
          note: "Station access, regular Tuesday closure and holiday exceptions.",
        },
      ],
    },
    access:
      "Leave Tenjimbashisuji 6-chome station for the Osaka Museum of Housing and Living at 6-4-20 Tenjinbashi. Arrive before the 16:30 admission cutoff and leave at least an hour to explore. Check Tuesday and New Year closures.",
    evidence:
      "Osaka Metro and Osaka’s visitor guide describe the reconstructed street and the last admission time. EA has not checked the day’s displays in person.",
    responsibility:
      "Check the museum’s own notice for temporary closures and lift access. A kimono rental or special exhibition may have separate terms. Keep the narrow lanes clear when taking photographs.",
  },
  "let-breakfast-take-you-across-istanbul": {
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-02-16",
      accessUrl: "https://yummyistanbul.com/taste-of-two-continents-tour/",
      sources: [
        {
          title: "Yummy Istanbul: Taste of Two Continents",
          url: "https://yummyistanbul.com/taste-of-two-continents-tour/",
          note: "Current daytime route, advertised group format, inclusions and reservation link.",
        },
        {
          title: "Yummy Istanbul: FAQ",
          url: "https://yummyistanbul.com/faq/",
          note: "Detailed dietary limits, severe nut-allergy warning, transport, language and variable stops.",
        },
      ],
    },
    access:
      "Reserve Taste of Two Continents with Yummy Istanbul. Get the precise meeting point near the Spice Market from the confirmation. Plan for breakfast on the European side, a ferry crossing and a finish in Kadıköy. Leave the return crossing out of the tour time. No EA booking is included.",
    evidence:
      "The operator describes the crossing, food stops and dietary limitations. EA has not tasted the dishes. The photograph is an earlier market scene, not a promised stop.",
    responsibility:
      "The small group walks between stops. Confirm language, mobility needs and ferry arrangements. The operator says the tour is unsuitable for severe nut allergies. Discuss other dietary needs before paying. Ask before photographing diners.",
  },
  "give-lisbon-a-ten-minute-change-of-shore": {
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-03-03",
      accessUrl:
        "https://ttsl.pt/passageiros/horarios-de-ligacoes-fluviais/ligacao-cacilhas-cais-do-sodre/",
      sources: [
        {
          title: "TTSL: Cacilhas–Cais do Sodré timetable",
          url: "https://ttsl.pt/passageiros/horarios-de-ligacoes-fluviais/ligacao-cacilhas-cais-do-sodre/",
          note: "Current day-specific departures and ten-minute average crossing.",
        },
        {
          title: "TTSL: live departures and notices",
          url: "https://ttsl.pt/",
          note: "Current terminal and disruption notices, including the boarding-room change from 15 October.",
        },
        {
          title: "TTSL: electric fleet reporting",
          url: "https://ttsl.pt/ttsl-apresenta-maior-operacao-eletrica-do-mundo-no-tejo/",
          note: "Current fleet context, not a promise of a particular vessel or independently audited environmental performance.",
        },
      ],
    },
    access:
      "Choose the Cais do Sodré to Cacilhas direction on the TTSL timetable. Check the service notices and departure board at the terminal before joining the queue. Pick a return sailing separately. No EA booking is needed.",
    evidence:
      "TTSL gives ten minutes as the average time on the water. Waiting, boarding and the return journey are separate. EA has not checked a particular sailing.",
    duration:
      "About ten minutes each way on the water, plus boarding and waiting",
    responsibility:
      "Follow the signs for Cacilhas at the terminal. Check the last return, accessibility and fares. The operator can change the boarding gate or vessel. Stay out of the working area at the landing.",
  },
  "follow-istanbul-through-the-machines": {
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-03-04",
      accessUrl: "https://rmk-museum.org.tr/istanbul/en",
      sources: [
        {
          title: "Rahmi M. Koç Museum: Istanbul",
          url: "https://rmk-museum.org.tr/istanbul/en",
          note: "Current Istanbul branch, location, collection and separate activity links.",
        },
        {
          title: "Rahmi M. Koç Museum: visiting information",
          url: "https://rmk-museum.org.tr/istanbul/en/visit-us/hours-and-prices",
          note: "Current hours, Monday closure, admission and additional conditions.",
        },
      ],
    },
    access:
      "Choose the Istanbul museum in Hasköy at Rahmi M. Koç Caddesi 3. It closes on Mondays, 31 December and 1 January. Check religious holiday exceptions too. Ticket sales end 30 minutes before closing. No EA ticket or cruise is included.",
    evidence:
      "The Istanbul museum lists visiting hours, holiday closures and separately ticketed activities. EA has not checked which vehicles are open. The photograph records the collection in 2015.",
  },
  "walk-beneath-rios-imperial-palms": {
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-03-05",
      accessUrl:
        "https://www.gov.br/pt-br/servicos/visitar-o-jardim-botanico-do-rio-de-janeiro",
      sources: [
        {
          title: "Brazil government: visit Rio's botanical garden",
          url: "https://www.gov.br/pt-br/servicos/visitar-o-jardim-botanico-do-rio-de-janeiro",
          note: "Public arboretum admission, address, ticket channels and Wednesday hours.",
        },
        {
          title: "JBRJ: hours and visitor safety",
          url: "https://www.gov.br/jbrj/pt-br/assuntos/visitacao/horarios-e-ingressos",
          note: "Ordinary versus member access, weather procedures and plant and wildlife precautions. Stale July exception is not used as a current closure.",
        },
      ],
    },
    access:
      "Use the arboretum entrance at Rua Jardim Botânico 1008. On Wednesdays the public can enter from 11:00. The museum keeps a different schedule. Check the holiday notice for reduced hours on 31 December and closure on 1 January. No EA tour is included.",
    evidence:
      "The federal visitor service and garden list public entry times and ticket channels. EA has not walked the avenue or checked the day’s weather restrictions.",
    responsibility:
      "Check payment options before choosing the counter or online tickets. Follow staff instructions during strong winds and storms. Stay on open paths and leave plants and wildlife undisturbed.",
  },
  "place-gold-leaf-by-hand-in-kanazawa": {
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-02-17",
      accessUrl: "https://visitkanazawa.jp/en/activities/detail_1688.html",
      sources: [
        {
          title: "Visit Kanazawa: Hakuichi gold-leaf craft experience",
          url: "https://visitkanazawa.jp/en/activities/detail_1688.html",
          note: "Current exact branch, programme, duration, price range and booking detail.",
        },
        {
          title: "Hakuichi: gold-leaf experience",
          url: "https://enkanazawa.hakuichi.co.jp/experience/",
          note: "Operator confirmation of the two branches and their different course emphases.",
        },
      ],
    },
    access:
      "Choose Bikazari Asano in Higashi Chaya, at 1-8-3 Higashiyama. Reserve through Hakuichi and confirm the design and language before travelling. Some projects on the same page are available only at the main store. No EA booking is included.",
    evidence:
      "The city and Hakuichi describe the Higashiyama workshop. Follow the operator’s reservation instructions even if a visitor listing suggests walk-ins. The photograph shows local gold work, not the class itself.",
    responsibility:
      "Choose an item offered at this branch. Confirm the price, age requirements and working time. Follow staff instructions around the fragile leaf. This session covers applying gold to a surface, not beating metal into leaf.",
  },
  "shape-a-young-bonsai-in-tokyo": {
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-02-18",
      accessUrl: "https://kunio-kobayashi.com/en/kyoushitsu.html",
      sources: [
        {
          title: "Shunkaen: Bonsai Experience Class",
          url: "https://kunio-kobayashi.com/en/kyoushitsu.html",
          note: "Shared and private formats, current booking link and check-in location.",
        },
        {
          title: "GO TOKYO: Bonsai Workshop",
          url: "https://www.gotokyo.org/en/workshop/sd032/index.html",
          note: "Official city listing updated January 2026, supplied materials and guidance. Its price differs from the direct page.",
        },
      ],
    },
    access:
      "Choose the Shared Bonsai Experience on Shunkaen’s site and follow its Rakuten Travel link. Sessions are listed for Tuesdays, Thursdays and Saturdays at 10:00 and 14:00. Check in at the Reception Room, number 6 on the garden map.",
    evidence:
      "Shunkaen publishes the shared lesson timetable and distinguishes it from private instruction. GO TOKYO describes the workshop. EA has not taken a class.",
    duration: "60 minutes for the shared class, plus time in the garden",
    responsibility:
      "Confirm the language, tools and age requirements before booking. A lesson does not guarantee instruction by Kunio Kobayashi. Ask what happens to the plant afterwards and check import restrictions before taking a living tree home.",
  },
  "cycle-singapore-at-island-pace": {
    guideReview: {
      basis: "public_sources",
      scope: "public_admission",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-02-22",
      accessUrl: "https://pulau-ubin.nparks.gov.sg/visitubin/",
      sources: [
        {
          title: "NParks: visit Pulau Ubin",
          url: "https://pulau-ubin.nparks.gov.sg/visitubin/",
          note: "On-demand bumboats, separate bicycle arrangements and designated island access.",
        },
        {
          title: "NParks: nature-based recreation",
          url: "https://pulau-ubin.nparks.gov.sg/nature-based-recreation/",
          note: "Ordinary cycling distinguished from technical mountain-bike tracks and other activities.",
        },
        {
          title: "NParks: current island notices",
          url: "https://pulau-ubin.nparks.gov.sg/notices/",
          note: "Partial Coastal Loop closure, suspended guided wetlands tour and weather precautions checked, not ignored.",
        },
      ],
    },
    access:
      "Start at Changi Point Ferry Terminal. Confirm the return arrangement before taking a bumboat. Look for a rental in the main village and choose a short out-and-back ride on an open cycling route. The boat and bicycle are separate. No EA booking is included.",
    evidence:
      "NParks describes village rentals, cycling routes and current closures. EA has not checked bicycle availability or ridden the route.",
    responsibility:
      "Check brakes and tyres, wear a helmet and carry water. Leave a daylight return margin for the on-demand boat. Skip the technical Ketam trails and Chek Jawa boardwalks on this ride. Check NParks notices before setting out. Respect homes and leave wildlife alone.",
  },
  "see-london-between-the-riverbus-stops": {
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-03-06",
      accessUrl: "https://www.thamesclippers.com/plan-your-journey/route-map",
      sources: [
        {
          title: "Thames Clippers: current routes",
          url: "https://www.thamesclippers.com/plan-your-journey/route-map",
          note: "Tower to Greenwich example, service variations, zones and pier accessibility exceptions.",
        },
        {
          title: "Thames Clippers: ticket information",
          url: "https://www.thamesclippers.com/plan-your-journey/ticket-information",
          note: "Ticket products and conditions. A single journey is not a day pass.",
        },
        {
          title: "Thames Clippers · Weekday eastbound timetable",
          url: "https://www.thamesclippers.com/plan-your-journey/timetable/weekday-eastbound",
          note: "Compare the Tower and Greenwich columns for the same service. Weekend times differ.",
        },
      ],
    },
    access:
      "Find Tower Pier in the eastbound timetable. Choose a service that calls at Greenwich Pier, not North Greenwich. Buy a ticket covering the journey and check the departure board. No EA booking is included.",
    evidence:
      "The operator publishes its stopping patterns, zones and ticket conditions. EA has not timed a trip. Check the day’s service for a specific arrival.",
    duration: "One river bus journey, plus waiting and boarding",
  },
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
