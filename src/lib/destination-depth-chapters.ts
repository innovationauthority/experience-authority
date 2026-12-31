import type { CityChapter } from "./city-chapters";

export const destinationDepthChapters: readonly CityChapter[] = [
  {
    slug: "toronto",
    name: "Toronto",
    country: "canada",
    regions: ["toronto"],
    title: "A station, a market lunch and the view back from Ward’s Island",
    intro:
      "Read the city’s railway entrance, have a market lunch, then cross the harbour for a view of the same skyline.",
    pace: "Tuesday through Sunday usually overlaps with South Market service. The ferry decides how long you can stay out.",
    planning:
      "Start at Union Station after the commuter peak. Go east on Front Street to South Market for an early lunch, then south to Jack Layton Ferry Terminal. Before buying a ferry ticket, match the outgoing Ward’s sailing to a usable return. Leave a buffer on the island and check weather and seasonal facilities. If sailings are suspended, keep both indoor stops and use the downtown waterfront for a short public walk if conditions permit.",
    stops: [
      {
        slug: "toronto-great-hall-to-the-concourse",
        moment: "Morning on Front Street",
        why: "Notice when a formal arrival hall turns into a set of practical decisions.",
      },
      {
        slug: "toronto-taste-peameal-at-the-south-market",
        moment: "Early lunch in South Market",
        why: "Taste the peameal while the roll is still warm.",
      },
      {
        slug: "cross-to-wards-island-and-let-toronto-recede",
        moment: "Afternoon across the harbour",
        why: "Let the city become a skyline, with time in hand for the return ferry.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "portland",
    name: "Portland",
    country: "united-states",
    regions: ["portland"],
    title: "A hill by tram, a garden on foot and a rink on wheels",
    intro:
      "Use three very different ways to move through a day in Portland, from a quick lift over the city to an evening public skate.",
    pace: "Match a public skate to a day when the tram and garden are open. Give each neighbourhood its own travel window.",
    planning:
      "Take the tram from South Waterfront in the morning. Allow a separate trip to Washington Park and arrange lunch before or after the Japanese Garden, keeping its last admission time in view. End at Oaks Park in Sellwood only after checking that the rink lists a public session for that date. Allow another journey across town, and leave time for rentals and rink orientation. The areas are separate and do not form one continuous walk.",
    stops: [
      {
        slug: "portland-rise-from-the-waterfront-in-a-tram",
        moment: "Morning from South Waterfront",
        why: "Use the route of a working hospital connection to understand the height of the city.",
      },
      {
        slug: "portland-slow-your-step-in-the-tea-garden",
        moment: "Late morning or early afternoon in Washington Park",
        why: "Let the pace of the garden give the day room between two moving stops.",
      },
      {
        slug: "portland-oaks-park-public-roller-skate",
        moment: "At the public skate session in Sellwood",
        why: "Finish with a shared floor and a different way of moving.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "nagoya",
    name: "Nagoya",
    country: "japan",
    regions: ["nagoya"],
    title: "From a moving loom to a railway hall, with eel in Atsuta",
    intro:
      "Follow the making of cloth in the morning. Break the day for Nagoya’s grilled eel before seeing what changed between steam and maglev.",
    pace: "Wednesday through Sunday gives the simplest overlap. Confirm the restaurant’s lunch window and each museum’s current hours.",
    planning:
      "Start with the early textile machinery demonstrations at the Toyota Commemorative Museum. Allow a separate trip to Atsuta for an early lunch at Jinguten. Leave room for the queue. Continue to SCMaglev and Railway Park near Kinjō-futō. The Aonami Line runs from Nagoya Station, so plan the journey from lunch and check final admission before setting off. If the lunch wait absorbs the afternoon, give the railway museum its own visit.",
    stops: [
      {
        slug: "nagoya-watch-a-loom-at-toyotas-old-mill",
        moment: "Morning in the textile hall",
        why: "See how several small movements have to fall into sequence for the loom to work.",
      },
      {
        slug: "nagoya-eat-hitsumabushi-three-ways",
        moment: "Early lunch in Atsuta",
        why: "Keep enough eel and rice for the serving you want to repeat.",
      },
      {
        slug: "compare-the-outline-of-steam-and-maglev-in-nagoya",
        moment: "Afternoon at Kinjō-futō",
        why: "Compare how machines from different rail eras handle the air in front of them.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "koyasan",
    name: "Kōyasan",
    country: "japan",
    regions: ["koyasan"],
    title: "Stones, cedars and a night in Kōyasan",
    intro:
      "Start in a temple garden, walk beneath cedars in daylight and leave the evening to the temple accommodation you actually booked.",
    pace: "Reserve a temple stay first. Check when it expects guests to arrive, then fit both public visits around that time.",
    planning:
      "Begin at Kongōbu-ji, leaving time for a quiet visit to the garden. Have lunch in town and take the longer Okunoin approach in early afternoon only if the paths and daylight allow. Leave room for the journey back to your booked shukubō before check-in and dinner. At both public stops, follow posted worship and photography rules. Check the operator’s meal, arrival and morning schedule independently.",
    stops: [
      {
        slug: "koyasan-follow-the-stones-at-banryutei",
        moment: "Morning at Kongōbu-ji",
        why: "Read how the same group of stones changes when you move a few steps along the visitor route.",
      },
      {
        slug: "koyasan-walk-okunoin-before-the-last-bridge",
        moment: "Early afternoon on the Okunoin approach",
        why: "Use daylight for the cedar walk and observe the rules when you reach the sacred boundary.",
      },
      {
        slug: "spend-the-night-in-a-temple-town",
        moment: "Late afternoon and evening at your booked shukubō",
        why: "Arrive before your host’s check-in deadline and give the rest of the day its own pace.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "salzburg",
    name: "Salzburg",
    country: "austria",
    regions: ["salzburg"],
    title:
      "A view from the loft, a chocolate on the square and a brewery in Maxglan",
    intro:
      "Read the old centre from above before turning to two things made in Salzburg, a layered chocolate and a bottle of beer.",
    pace: "Choose a day with a confirmed brewery departure and an open cathedral loft. Wednesday or Thursday is a practical starting point.",
    planning:
      "Start at DomQuartier at 10:00 and check the loft’s access just before you enter. On a day with the 13:00 English brewery tour, leave the old centre early enough to stop at Fürst, reach Maxglan and check in. Put lunch after the brewery if the middle of the day is tight. Confirm the tour language and any service or production changes before booking. The single chocolate is a short tasting stop.",
    stops: [
      {
        slug: "salzburg-look-from-the-cathedral-loft",
        moment: "Morning by Residenzplatz",
        why: "See the line of the nave before the loft closes for any midday service.",
      },
      {
        slug: "unwrap-salzburg-one-chocolate-layer-at-a-time",
        moment: "Short stop at Alter Markt",
        why: "Taste the layers separately while you are still in the old town.",
      },
      {
        slug: "salzburg-follow-beer-from-brewhouse-to-bottle",
        moment: "Booked visit in Maxglan",
        why: "Use the historic filler to understand what a production line has to repeat.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "brno",
    name: "Brno",
    country: "czechia",
    regions: ["brno"],
    title: "Glass, brick and an evening sky in Brno",
    intro:
      "Begin in an open modernist interior, go below ground to see a space built for water, then finish the day under a dome on Kraví hora.",
    pace: "Book Villa Tugendhat first and choose an observatory event you can follow. Then fit the reservoirs into the gap.",
    planning:
      "Once the villa and planetarium tickets are confirmed, set aside the morning for the villa and a separate lunch and journey to Žlutý kopec. Aim to enter the water tanks well ahead of last admission and allow a separate transfer to Kraví hora. Check the language of both timed visits. If there is no suitable public programme, keep the first two stops and leave the dome for another day.",
    stops: [
      {
        slug: "trace-the-glass-wall-around-brnos-onyx-living-room",
        moment: "Booked morning in Černá Pole",
        why: "Watch a living room open to the slope and the city.",
      },
      {
        slug: "brno-read-the-arches-in-the-water-tanks",
        moment: "Afternoon under Yellow Hill",
        why: "Go from an interior designed to be seen to one built out of sight.",
      },
      {
        slug: "brno-find-the-sky-inside-kravi-hora",
        moment: "Booked evening on Kraví hora",
        why: "Find a point you can keep in view as the projected sky moves.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "linz",
    name: "Linz",
    country: "austria",
    regions: ["linz"],
    title: "The hill, the screen and two galleries by the Danube",
    intro:
      "Ride above Linz before seeing what scale can do indoors, from the image inside Deep Space to a work you need to stand close to at Lentos.",
    pace: "Choose an Ars Electronica programme that fits your visit. Check both institutions’ published hours and leave room for the tram.",
    planning:
      "Start at Hauptplatz and take line 50 up the hill in the morning. Return towards the centre and have lunch before crossing to the Ars Electronica Center for your scheduled Deep Space session. Cross the Danube again for Lentos and check its last admission, especially on days with an early centre session or shorter museum hours. When the best Deep Space slot is late, visit Lentos before crossing north.",
    stops: [
      {
        slug: "linz-ride-line-50-up-postlingberg",
        moment: "Morning from Hauptplatz",
        why: "Read the city’s gradient from the window and get your bearings above the Danube.",
      },
      {
        slug: "linz-ars-deep-space",
        moment: "Scheduled programme after lunch",
        why: "Use a large shared image to think about scale from up close.",
      },
      {
        slug: "linz-find-two-ways-of-seeing-the-body-at-lentos",
        moment: "Afternoon on the south bank",
        why: "Choose two works whose effect depends on standing in front of them.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "aachen",
    name: "Aachen",
    country: "germany",
    regions: ["aachen"],
    title: "An octagon, two front pages and a warm pool in Aachen",
    intro:
      "Spend the day in three spaces that ask you to slow down for different reasons, from a cathedral to a newspaper collection and finally the city’s bathing waters.",
    pace: "Tuesday through Saturday generally gives the best overlap. Check cathedral services and any holiday bath hours.",
    planning:
      "Visit the Octagon outside worship times. Pause for lunch in the centre and continue on foot to the newspaper museum on Pontstraße. Finish at Carolus Thermen, allowing a separate journey to the eastern side of the centre and time for a longer bath. Choose the thermal area and check the age and accompaniment rules for your group. If the cathedral blocks public visits for a service, put the museum first.",
    stops: [
      {
        slug: "aachen-stand-inside-the-palace-chapel",
        moment: "Morning at the cathedral",
        why: "Let your eyes adjust, then find the structural centre of the octagon.",
      },
      {
        slug: "aachen-read-two-front-pages-in-pontstrasse",
        moment: "Early afternoon on Pontstraße",
        why: "Follow how two front pages draw the eye across the paper.",
      },
      {
        slug: "take-time-between-aachens-warm-mineral-pools",
        moment: "Late afternoon at the baths",
        why: "Leave enough time between pools to rest.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "dunedin",
    name: "Dunedin",
    country: "new-zealand",
    regions: ["dunedin"],
    title: "A train in the floor, a bus in the museum and a swim over the sea",
    intro:
      "Begin on the station tiles, see how people used to move through Dunedin and finish in the seasonal pool above St Clair beach.",
    pace: "Use a day during the pool’s published season and check weather as well as both indoor venues.",
    planning:
      "Start at the railway station, then walk to Toitū near Queens Gardens. Leave time for lunch in the centre before taking a separate ride south to St Clair. Check the outdoor pool’s opening and stair access. The 2026–27 season is scheduled to end 31 March. If an exposed outdoor swim is a poor fit, keep the indoor stops and use the public esplanade only if the conditions are suitable.",
    stops: [
      {
        slug: "dunedin-find-a-train-on-the-station-floor",
        moment: "Morning at the railway station",
        why: "Find the locomotive hiding in the floor rather than looking for it on the tracks.",
      },
      {
        slug: "dunedin-find-a-shop-front-on-wheels-at-toitu",
        moment: "Late morning at Toitū",
        why: "See how an ordinary trolleybus could fill the street with a moving image.",
      },
      {
        slug: "swim-in-heated-salt-water-above-dunedins-st-clair-beach",
        moment: "Afternoon in St Clair",
        why: "Choose the pool’s protected reach as the sea moves beyond the wall.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "santos",
    name: "Santos",
    country: "brazil",
    regions: ["santos"],
    title:
      "Coffee in the centre, port equipment in Macuco and shade near the sea",
    intro:
      "Start where coffee was traded, visit an ordinary port collection and leave time for the trees that grow near the beachfront.",
    pace: "Choose a day when the Coffee Museum and the port museum both admit visitors. Tuesday to Saturday generally overlaps with the park.",
    planning:
      "Start in the historic centre with the coffee exchange visit and a cup. Arrange a separate journey to Macuco and go through the public cultural complex without relying on access to operating terminals. Take a lunch break before heading separately towards Praça Washington. Leave enough time for the Orquidário before its ticket window closes. Rain and traffic can change the pace, so use the park only if entry and conditions work.",
    stops: [
      {
        slug: "santos-coffee-exchange-cup",
        moment: "Morning in the historic centre",
        why: "Put the cup in its local trading context before you leave the exchange.",
      },
      {
        slug: "santos-read-a-tool-at-the-port-museum",
        moment: "Late morning or early afternoon in Macuco",
        why: "Find the part of a port tool you can imagine somebody working with.",
      },
      {
        slug: "santos-notice-the-forest-beside-the-beach",
        moment: "Afternoon in José Menino",
        why: "Finish with a walk in shade just inland from the seafront.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "new-plymouth",
    name: "New Plymouth",
    country: "new-zealand",
    regions: ["new-plymouth"],
    title:
      "Moving sculpture, volcanic ground and a bridge that frames the mountain",
    intro:
      "Watch a work of metal find its rhythm, learn to read the ground at Puke Ariki and finish on foot at Te Rewa Rewa.",
    pace: "Start with a confirmed Len Lye activation. Keep the bridge stop for daylight and check coastal conditions.",
    planning:
      "Begin at the Govett-Brewster and Len Lye Centre, allowing time for the published activation. Walk to Puke Ariki after lunch or reverse the museums to fit the programme. If the weather holds, travel separately to Lake Rotomanu for the short walk to the bridge. Start at Fitzroy only when you have time for a longer return on the shared path. The mountain view depends on cloud.",
    stops: [
      {
        slug: "watch-kinetic-sculpture-find-its-pace-in-new-plymouth",
        moment: "Scheduled morning in the city centre",
        why: "Stay with a work long enough to sense how it gathers and releases movement.",
      },
      {
        slug: "new-plymouth-read-the-rock-at-puke-ariki",
        moment: "Around lunchtime at Puke Ariki",
        why: "Put one piece of the mountain in a local geological and cultural account.",
      },
      {
        slug: "new-plymouth-look-through-te-rewa-rewa",
        moment: "Afternoon over the Waiwhakaiho",
        why: "See how the bridge shifts the view between the river and the mountain.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "kobarid",
    name: "Kobarid",
    country: "slovenia",
    regions: ["kobarid"],
    title:
      "The valley on a map, a waterfall in the rock and dinner in Staro Selo",
    intro:
      "Spend a morning with Kobarid’s accounts of the valley, use daylight for its side gorge and leave the evening for a booked tasting menu.",
    pace: "Plan this combination during the Kozjak entrance season. Reserve the restaurant first and choose an open, dry trail day.",
    planning:
      "Start at Kobarid Museum and take lunch in town. Use the afternoon for the shorter marked Kozjak approach from the visitor parking area if the route is open. Leave time to return and change before travelling separately to Staro Selo for Hiša Franko. Check the restaurant’s age and dietary requirements and arrange the onward journey in advance. If the gorge is closed, leave the walk out of the day.",
    stops: [
      {
        slug: "kobarid-follow-the-valley-across-a-museum-map",
        moment: "Morning in Kobarid",
        why: "Place one account you read against the valley and ridges.",
      },
      {
        slug: "kobarid-walk-into-the-limestone-room-at-kozjak",
        moment: "Daylight at the waterfall",
        why: "Follow the water into a small rock chamber after seeing the valley from above on a map.",
      },
      {
        slug: "kobarid-hisa-franko",
        moment: "Booked dinner in Staro Selo",
        why: "Leave the tasting menu the time it needs, with a plan for getting back afterwards.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "puebla",
    name: "Puebla",
    country: "mexico",
    regions: ["puebla"],
    title: "A room of books, a plate of moles and a piece of painted Talavera",
    intro:
      "Put three kinds of careful work side by side in Puebla, on the shelf, at the table and on a ceramic surface.",
    pace: "Use the confirmed Talavera session as the fixed point. Check public hours for the library and reserve a table if needed.",
    planning:
      "Start near the Zócalo in the Biblioteca Palafoxiana. The restaurant is on 16 de Septiembre nearby, making a lunch there easy to combine with the library. Then allow time for a separate journey to the Talavera session at the venue named in the guide. If its available slot is in the morning, put the workshop first and use the library after lunch only if there is enough time before it closes.",
    stops: [
      {
        slug: "puebla-read-the-room-built-around-books",
        moment: "Morning near the Zócalo",
        why: "Find the point where the shelving, tables and windows make sense together.",
      },
      {
        slug: "puebla-compare-moles-in-three-bites",
        moment: "Lunch in the historic centre",
        why: "Use the three sauces to understand variation within one local food tradition.",
      },
      {
        slug: "paint-a-talavera-piece-in-puebla",
        moment: "Reserved Talavera session",
        why: "Get a sense of the patience involved in one painted line.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "lucerne",
    name: "Lucerne",
    country: "switzerland",
    regions: ["lucerne"],
    title: "A painted winter, a lake crossing and a railway in miniature",
    intro:
      "Start inside a circle of painted snow, return to the real lake and finish by seeing how a railway found a way through the mountains.",
    pace: "Use the lake timetable first. Pick a sailing that leaves enough time to reach the rail hall during opening hours.",
    planning:
      "Visit the Bourbaki Panorama in the morning and have lunch before heading to the public boat pier. Use an ordinary Lake Lucerne sailing with a return or onward leg suited to your day. If your boat calls at Verkehrshaus-Lido, that can put you close to the transport museum. Otherwise use the documented bus or rail connection from the city after returning. Check winter departure intervals and last museum entry.",
    stops: [
      {
        slug: "lucerne-find-the-seam-of-the-bourbaki-panorama",
        moment: "Morning at Löwenplatz",
        why: "Find where paint and actual objects meet.",
      },
      {
        slug: "read-lake-lucerne-from-a-working-passenger-boat",
        moment: "Booked or walk-up sailing, subject to the timetable",
        why: "Use the public route to see which hills separate the towns from each other.",
      },
      {
        slug: "lucerne-follow-a-mountain-railway-without-leaving-the-room",
        moment: "Afternoon at the Verkehrshaus",
        why: "Get close enough to compare a route in miniature with the scale of the locomotive.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "busan",
    name: "Busan",
    country: "south-korea",
    regions: ["busan"],
    title: "A wire factory, a river walk and an afternoon in the hot rooms",
    intro:
      "Start among the long rooms of a former wire works. After lunch, use the Suyeong River for a slower approach to Centum and give the rest of the day to the baths.",
    pace: "Confirm Spa Land admission and the indoor places you want to enter. The river can be shortened or left for a dry day.",
    planning:
      "Start at F1963 in Mangmi. Have lunch and travel separately across to the Centum side of the Suyeong. Use the river path at APEC Naru Park as a loop, keeping time in hand for Spa Land in Shinsegae Centum City. Check the operator’s admission, age and clothing rules before buying. If the hot rooms are busy or the park is closed, adjust the time at each place rather than stretching the walk.",
    stops: [
      {
        slug: "busan-read-the-wire-factory-at-f1963",
        moment: "Morning in Mangmi",
        why: "Follow the scale of the old factory through its new public spaces.",
      },
      {
        slug: "busan-follow-the-suyeong-waterline-at-naru-park",
        moment: "Early afternoon by the Suyeong",
        why: "Let the far bank put the towers and bridges back in proportion.",
      },
      {
        slug: "spend-an-hour-between-the-hot-rooms",
        moment: "Afternoon in Centum",
        why: "Leave room for the baths, changing and an unhurried rest.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "queenstown",
    name: "Queenstown",
    country: "new-zealand",
    regions: ["queenstown"],
    title: "Queenstown from the track, the engine and the shore",
    intro:
      "Start above the town, watch the machinery on the lake and use the gardens peninsula to bring the two views together.",
    pace: "Reserve a named Earnslaw departure first and check Skyline’s operating conditions. Keep time for the garden loop before sunset.",
    planning:
      "Go to Skyline in the morning and allow time for both gondola trips, the safety briefing and any queues at the luge. Return to town for lunch and walk to Steamer Wharf for your booked departure. Check in as requested by the operator. End at Te Kararo for the garden peninsula loop when the paths are clear. Check weather separately for the luge, sailing and shore.",
    stops: [
      {
        slug: "queenstown-luge-gravity-track",
        moment: "Morning at Skyline",
        why: "Give the track and its braking points your attention before looking out over the lake.",
      },
      {
        slug: "queenstown-watch-the-earnslaw-engines-turn",
        moment: "Afternoon sailing from Steamer Wharf",
        why: "See what drives the boat before going back out to read the shoreline.",
      },
      {
        slug: "queenstown-walk-the-shore-both-ways",
        moment: "Late afternoon at Te Kararo",
        why: "Use the smaller headland to get your bearings from the water’s edge.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "grasse",
    name: "Grasse",
    country: "france",
    regions: ["grasse"],
    title: "An old house, a picture in the cathedral and a scent mixed by hand",
    intro:
      "Start with things from a Provençal home, see a local painter in a working church and leave time to make a scent out of a few deliberate choices.",
    pace: "Reserve the perfume workshop first. Match it with a museum opening and a public cathedral window outside services.",
    planning:
      "Use the morning for the museum on rue Mirabeau and the cathedral if it is open. Leave time for lunch in the old centre before making a separate trip to Galimard at 5 route de Pégomas. The studio address differs from the factory and the Èze workshop. Allow check-in time and confirm the language and age requirements. If worship closes the cathedral, take a longer look at the museum and keep the workshop slot.",
    stops: [
      {
        slug: "grasse-read-a-provence-table-through-ceramics",
        moment: "Morning on rue Mirabeau",
        why: "Read a painted rim as part of a table rather than as an isolated object.",
      },
      {
        slug: "grasse-look-for-fragonard-in-the-cathedral",
        moment: "Late morning by the cathedral",
        why: "Look for how Fragonard gives a small gesture weight in a big room.",
      },
      {
        slug: "build-a-scent-one-decision-at-a-time",
        moment: "Reserved studio session",
        why: "Finish by making a few choices in a perfume studio yourself.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "york",
    name: "York",
    country: "united-kingdom",
    regions: ["york"],
    title: "Steam, stone and a chocolate made after lunch",
    intro:
      "Look at a machine built to move fast, a wall built to hold a line and a local food you make slowly enough to notice its texture.",
    pace: "Use the wall in daylight and anchor the afternoon around the chocolate workshop. Check both the railway museum approach and any city-wall closures.",
    planning:
      "Start at the National Railway Museum when it opens, then allow time for the journey towards Monk Bar and lunch in the centre. If the wall gates have an early winter cutoff, walk that stretch before lunch. Choose the afternoon Chocolate Story time that actually includes the making described in the guide. If the wall is closed for weather or works, take the permitted pavement route past a gate and keep the two indoor stops.",
    stops: [
      {
        slug: "york-follow-mallards-streamlined-outline",
        moment: "Morning at the Great Hall",
        why: "Follow the roofline first and then look for the exposed moving parts.",
      },
      {
        slug: "york-compare-the-two-sides-of-the-city-wall",
        moment: "Daylight between Monk Bar and Layerthorpe",
        why: "Find the point where a tower changes what you can see of the city.",
      },
      {
        slug: "taste-york-before-decorating-the-chocolate",
        moment: "Reserved time after lunch",
        why: "Use one tasting comparison as context for the piece you finish.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "aswan",
    name: "Aswan",
    country: "egypt",
    regions: ["aswan"],
    title: "A line in granite, the Nubian Museum and shade on the Nile",
    intro:
      "Begin beside a stone that stayed in the quarry. Then follow the museum’s account of the river into a daylight sailing and a walk among the island trees.",
    pace: "Check the garden and museum hours and choose a boat that confirms a landing and return. Visit the quarry while the day is cooler.",
    planning:
      "Start at the Unfinished Obelisk, then travel a short distance separately to the Nubian Museum. Allow an early lunch after the museum and give the rest of the day to the river. Ask a local operator which daylight sail can land at Botanical Island. Agree the landing, island time and practical return before boarding so you make one river outing. Keep the two land stops if weather or boat conditions make the island impractical.",
    stops: [
      {
        slug: "aswan-look-for-the-cut-that-stopped-an-obelisk",
        moment: "Morning at the quarry",
        why: "Look at where the monument still sits against the granite.",
      },
      {
        slug: "read-nubia-before-the-sail-opens",
        moment: "Late morning at the museum, then the river",
        why: "Give the museum time before setting out on the Nile.",
      },
      {
        slug: "aswan-follow-the-shade-across-botanical-island",
        moment: "Afternoon landing, if included in the outing",
        why: "Make time for the trees and leave a margin to reach the boat back.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "rotorua",
    name: "Rotorua",
    country: "new-zealand",
    regions: ["rotorua"],
    title:
      "Landscapes at Te Puia, local stories in the gardens and a long bathing pause",
    intro:
      "Use an early visit to see living craft and geothermal ground. Get back to town for the guided garden walk when the times fit, then rest by the lake.",
    pace: "The museum walk has a posted 11:00 start. Check whether a Te Rā departure actually leaves enough room to get back into town before booking both.",
    planning:
      "If the earliest Te Rā tour and the transfer give you generous time before 11:00, do that visit first. Otherwise start with the guided Government Gardens walk at 11:00, have lunch and book Te Rā early enough in the afternoon to return to the lake. Save the Pavilion Pools for later. Check its age rules and entry time, and avoid rushing between a paid tour and the baths.",
    stops: [
      {
        slug: "rotorua-walk-the-museums-story-outside",
        moment: "At the 11:00 garden walk",
        why: "Use the grounds to learn one local story while the galleries are closed.",
      },
      {
        slug: "rotorua-see-which-cuts-come-first-at-te-puia",
        moment: "Booked slot at Te Puia",
        why: "Find something about the work you can understand from a cut still visible in the timber.",
      },
      {
        slug: "leave-room-between-rotoruas-warm-pools",
        moment: "Late afternoon near the lake",
        why: "Keep time to rest between baths.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "jaipur",
    name: "Jaipur",
    country: "india",
    regions: ["jaipur"],
    title: "A shadow, a filled pastry and one blue line",
    intro:
      "Read an instrument built from stone, taste an ordinary Jaipur snack and spend the remaining part of the day with a brush and ceramic plate.",
    pace: "Reserve the blue-pottery session before setting the day. Check the route across town and use a daylight window for Jantar Mantar.",
    planning:
      "Begin at the observatory while the ground is cooler. Plan a separate ride to Rawat at Sindhi Camp for a late-morning snack, and leave time for a meal if needed. Allow two to three hours for the separately booked pottery session and check its actual address and traffic that day. Agree afterwards how the piece will be fired, collected or shipped. Reverse the morning stops if the observatory opens later than expected.",
    stops: [
      {
        slug: "jaipur-read-time-in-a-sundials-shadow",
        moment: "Morning at Jantar Mantar",
        why: "Look for where the stone edge puts the shadow.",
      },
      {
        slug: "jaipur-break-open-a-pyaaz-kachori",
        moment: "Late morning at Sindhi Camp",
        why: "Try the shell and filling before adding chutney.",
      },
      {
        slug: "draw-a-blue-pottery-pattern-in-jaipur",
        moment: "Booked studio session",
        why: "Put your own line on a curve and leave time to agree what happens after firing.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "leipzig",
    name: "Leipzig",
    country: "germany",
    regions: ["leipzig"],
    title: "Printed lines, individual instruments and a live orchestra",
    intro:
      "Start in a printing workshop, listen to instruments one at a time in the centre and finish by trying the same attention inside a whole orchestra.",
    pace: "Pick a concert date first, ideally Wednesday to Sunday outside the printing museum’s published closures.",
    planning:
      "Start at the Museum für Druckkunst in Plagwitz and check whether a demonstration fits your visit. Have lunch and travel to Thomaskirchhof for the Bach Museum before its last admission. Give yourself a real break before the evening concert, with dinner early enough to reach the Gewandhaus before doors close. The printing museum closes from 21 December 2026 through 3 January 2027, so choose a different day for the complete sequence.",
    stops: [
      {
        slug: "leipzig-follow-paper-through-a-printing-press",
        moment: "Morning in Plagwitz",
        why: "See how several small movements have to fall into sequence for the press to work.",
      },
      {
        slug: "hear-one-instrument-at-a-time-at-leipzigs-bach-museum",
        moment: "Afternoon near St Thomas Church",
        why: "Find one sound you want to be able to pick out later.",
      },
      {
        slug: "leipzig-follow-a-sound-through-the-gewandhaus",
        moment: "Booked evening on Augustusplatz",
        why: "Listen for the moment your chosen instrument becomes part of something larger.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "sharjah",
    singleDay: true,
    name: "Sharjah",
    country: "united-arab-emirates",
    regions: ["sharjah"],
    title: "A sky in a museum, rain indoors and real water at Wasit",
    intro:
      "Look up inside a former souq, walk through a room of falling water and take the afternoon to see how a real wetland holds water and wildlife.",
    pace: "Choose a day when the museum and reserve open in time for the complete sequence. Book Rain Room first.",
    planning:
      "Start at the Museum of Islamic Civilisation during its morning public hours. Leave time to reach the Rain Room for the booked slot and follow its early arrival instructions. Have lunch before a separate journey to Wasit. Confirm the reserve is open and what hides are accessible, and give yourself room to leave before closing. On days with an afternoon-only museum opening, give the wetland its own morning or use a different day.",
    stops: [
      {
        slug: "sharjah-follow-the-sky-from-astrolabe-to-dome",
        moment: "Morning in Al Majarrah",
        why: "Connect the marks on one scientific instrument with the way the sky is set overhead.",
      },
      {
        slug: "sharjah-rain-room-slow-walk",
        moment: "Reserved slot before lunch",
        why: "Feel how the installation depends on how quickly you move.",
      },
      {
        slug: "sharjah-read-the-waterline-from-a-wasit-hide",
        moment: "Afternoon at the wetland",
        why: "Watch a patch of the real waterline without stepping into the habitat.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "bordeaux",
    name: "Bordeaux",
    country: "france",
    regions: ["bordeaux"],
    title: "Market oysters and two kinds of scale in Bacalan",
    intro:
      "Start at a seafood counter in the Capucins. Spend the afternoon seeing how the north of Bordeaux brings a wine collection and large-format art into two very different buildings.",
    pace: "Choose Tuesday to Sunday and check the market counter and each ticket window. Book whichever of the two afternoon visits has less flexibility.",
    planning:
      "Use the market in late morning so you can eat before the early afternoon closing. Move separately to Bacalan and leave time for the permanent visit at the Cité du Vin and the included experience in your selected ticket. Then allow time to reach Bassins des Lumières and check in for its current programme. Reverse the museum order if a specific projection time requires it. Take the oyster tasting without wine if you already plan to taste at the Cité.",
    stops: [
      {
        slug: "bordeaux-taste-the-basin-at-the-capucins",
        moment: "Late morning at the Capucins",
        why: "Give one oyster enough attention to describe its texture and water.",
      },
      {
        slug: "bordeaux-cite-du-vin-tasting",
        moment: "Early afternoon at the Cité du Vin",
        why: "Use the permanent exhibition to give a final glass or tasting choice context.",
      },
      {
        slug: "bordeaux-read-the-concrete-behind-the-projection",
        moment: "Later in the former submarine base",
        why: "See how dimensions built for a different use shape the current exhibition.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "delft",
    name: "Delft",
    country: "netherlands",
    regions: ["delft"],
    title: "From the crooked tower to a line in Delft blue",
    intro:
      "Read a line in the city’s skyline, follow light through a painted room and spend the afternoon putting one deliberate brushstroke on a tile.",
    pace: "Tuesday through Friday gives the most reliable overlap. Book the Royal Delft workshop before setting the rest of the day.",
    planning:
      "Start in the old centre when the church opens. Walk to the Vermeer Centrum and allow an hour or more with the reproductions. Eat in the centre and leave in time to reach Royal Delft at Rotterdamseweg 196 for its published afternoon workshop. Allow extra time for the journey out of the old centre and check shipping if you live outside the Netherlands.",
    stops: [
      {
        slug: "delft-find-the-lean-in-the-oude-kerk",
        moment: "Late morning at the Oude Kerk",
        why: "Find a real vertical to compare with the tower.",
      },
      {
        slug: "delft-follow-the-light-in-vermeers-rooms",
        moment: "Before lunch on Voldersgracht",
        why: "Look for the same light source doing different work in two interiors.",
      },
      {
        slug: "give-delft-blue-a-line-of-your-own",
        moment: "Afternoon at Royal Delft",
        why: "Try to keep one brushstroke as clear as the one you had in mind.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "johannesburg",
    name: "Johannesburg",
    country: "south-africa",
    regions: ["johannesburg"],
    title: "A museum at Wits, a working garden and a night in Newtown",
    intro:
      "Start with how a university museum reads rock art, find what is growing in a former industrial yard and leave the evening to one local performance.",
    pace: "Choose a weekday with a suitable public performance at Market Theatre. Book the show first.",
    planning:
      "Bring identification for the Wits campus entrance and spend the morning at Origins Centre. Have lunch and travel to Victoria Yards during its weekday garden sale hours. Leave a separate transfer to Newtown and allow time to find the room on your ticket. Plan how you will travel back after the show.",
    stops: [
      {
        slug: "learn-to-look-at-rock-art-in-johannesburg",
        moment: "Morning at Origins Centre",
        why: "Read one panel carefully before comparing it with the museum’s interpretation.",
      },
      {
        slug: "johannesburg-buy-in-season-at-victoria-yards",
        moment: "Early afternoon in Lorentzville",
        why: "Ask what is ready to harvest or buy this week.",
      },
      {
        slug: "johannesburg-hear-a-live-voice-in-newtown",
        moment: "Evening in Newtown",
        why: "Give one performance your full attention.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "brasilia",
    name: "Brasília",
    country: "brazil",
    regions: ["brasilia"],
    title: "Cerrado shade, two domes and a concert on the Eixo",
    intro:
      "Walk a surprising stretch of the Cerrado first, then spend time inside the capital’s most recognisable silhouette and finish with live music on the same axis.",
    pace: "Friday or the weekend often overlaps with the public tours and the garden. Anchor the day to a confirmed concert and an available Congress slot.",
    planning:
      "Give the botanical garden a morning of its own. Leave enough time for the journey from the garden to the Praça dos Três Poderes, a meal and the Congress security check. Choose an afternoon visit if you want to walk the longer trail. Later, travel along the Eixo Monumental to the Clube do Choro with your ticket. Choose a listed choro set if that is what you want to hear.",
    stops: [
      {
        slug: "brasilia-follow-the-cerrado-out-of-the-open",
        moment: "Morning at the botanical garden",
        why: "Compare the feel of open Cerrado with the suddenly denser growth around water.",
      },
      {
        slug: "brasilia-compare-the-two-houses-under-the-domes",
        moment: "Afternoon at the National Congress",
        why: "Connect the outside curves to the route through the public rooms.",
      },
      {
        slug: "brasilia-clube-do-choro-live",
        moment: "Evening at the Clube do Choro",
        why: "Follow which instrument answers the one holding the tune.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "dubrovnik",
    name: "Dubrovnik",
    country: "croatia",
    regions: ["dubrovnik"],
    title: "What kept Dubrovnik fed, sheltered and at sea",
    intro:
      "Walk the walls, read the grain reserves beneath the floor at Rupe, then take what you have learned back to the Old Port.",
    pace: "Monday or Thursday through Sunday typically overlaps with both museums. Take the walls early when conditions make them comfortable.",
    planning:
      "Check the walls operator before setting out. Walk the circuit in the morning. Continue to Rupe and take time for the ground-floor pits before lunch in the Old Town. Reach Fort St John with at least an hour before the winter museum closing time. The plan stays within and alongside the old walls. It includes stairs, slopes and uneven stone.",
    stops: [
      {
        slug: "walk-dubrovnik-between-rooftops-and-sea",
        moment: "Morning on the walls",
        why: "Compare the sheltered city side with the open sea side.",
      },
      {
        slug: "dubrovnik-find-the-grain-holes-at-rupe",
        moment: "Late morning uphill at Rupe",
        why: "See the physical scale of the Republic’s grain reserve.",
      },
      {
        slug: "dubrovnik-compare-a-ships-tools-at-st-john",
        moment: "Afternoon at the Old Port",
        why: "Compare the tools in the museum with the harbour outside.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "beppu",
    name: "Beppu",
    country: "japan",
    regions: ["beppu"],
    title: "One day with bamboo, steam and hot sand",
    intro:
      "Shape bamboo in the morning, see geothermal steam become lunch in Kannawa and end with the sand-bath tradition in central Beppu.",
    pace: "Book the morning bamboo workshop first. Check the kitchen’s monthly closure and take a flexible approach to the sand-bath queue.",
    planning:
      "Start at the crafts centre and allow a bus or taxi journey onward to Kannawa. Leave time for the steam kitchen to assign you a chamber, then eat before travelling back to central Beppu. Ask at Takegawara for the next available sand-bath slot while there is still time before last entry. Keep a second afternoon window in hand for waits and use the bathhouse’s published restrictions.",
    stops: [
      {
        slug: "beppu-tuck-the-last-strip-into-a-flower-basket",
        moment: "Morning at the bamboo centre",
        why: "Work the strips until the small basket starts to hold.",
      },
      {
        slug: "beppu-cook-lunch-over-kannawas-steam",
        moment: "Lunch in Kannawa",
        why: "See the spring heat become part of a meal.",
      },
      {
        slug: "beppu-takegawara-hot-sand-bath",
        moment: "Afternoon at Takegawara",
        why: "Use the public bathhouse format to experience that heat in a different material.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "ravenna",
    name: "Ravenna",
    country: "italy",
    regions: ["ravenna"],
    title: "Look at a mosaic, make one, then see what a port left behind",
    intro:
      "Start in San Vitale, try the decisions behind a small mosaic and leave the centre for the older port landscape explained at Classis.",
    pace: "Use a confirmed morning or midday workshop slot. A late start makes the last public entry at Classis too tight.",
    planning:
      "Allow forty-five minutes or more at San Vitale before heading to the studio on Via di Roma. Give the two-hour class its full time. Take an early lunch break and use the train or bus towards Classe, leaving enough time to enter Classis well before last admission. Check the return journey to Ravenna as well.",
    stops: [
      {
        slug: "ravenna-follow-the-turn-in-san-vitales-gold",
        moment: "Morning at San Vitale",
        why: "Find one line in the vault that changes with the light.",
      },
      {
        slug: "set-a-small-mosaic-in-ravenna",
        moment: "Late morning or midday at the studio",
        why: "Use the direction of the pieces to give a small surface a deliberate rhythm.",
      },
      {
        slug: "ravenna-read-classe-from-the-sugar-works",
        moment: "Afternoon in Classe",
        why: "Give both the port story and the former factory a look.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "george-town",
    name: "George Town",
    country: "malaysia",
    regions: ["george-town"],
    title: "A courtyard, a bowl of chendul and a market in a bus depot",
    intro:
      "See how an old merchant house brings in light, cool down with chendul on Lebuh Keng Kwee and finish with the makers and stalls at Hin.",
    pace: "Choose Saturday or Sunday for the public market at Hin. Carry time for a queue and a rain break.",
    planning:
      "Start on Church Street before the warmest part of the day. Head towards Lebuh Keng Kwee after the mansion and have something more substantial before or after the cold dessert if you need lunch. Continue towards Jalan Gurdwara and aim to reach Hin well before the market ends. The exhibition space and private workshops follow their own times.",
    stops: [
      {
        slug: "george-town-watch-a-house-use-its-open-sky",
        moment: "Morning on Church Street",
        why: "Compare the filtered daylight in two parts of one house.",
      },
      {
        slug: "let-the-ice-change-a-penang-spoonful",
        moment: "After lunch on Lebuh Keng Kwee",
        why: "Let a cold spoonful change texture in its own time.",
      },
      {
        slug: "george-town-find-materials-at-hin-bus-depot",
        moment: "Afternoon at Hin",
        why: "Ask a maker one question about the thing that stopped you at their table.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "minneapolis",
    name: "Minneapolis",
    country: "united-states",
    regions: ["minneapolis"],
    title: "The flour mill, the crossing and a local bill",
    intro:
      "Read the work inside the mill, see the river it needed and finish in the smaller room that gave local bands a stage of their own.",
    pace: "Check the museum’s current public days and choose an overlapping 7th St Entry show with tickets. Use river conditions to time the walk.",
    planning:
      "Go to the Mill City Museum first so you can ask for a Flour Tower time at the desk. Walk the Stone Arch Bridge when the light and footing are good. Leave a separate meal break and travel downtown for doors at the Entry, allowing more time if an evening event is also drawing people into the area.",
    stops: [
      {
        slug: "minneapolis-mill-city-flour-tower",
        moment: "Morning at Mill City Museum",
        why: "Read what happened between a mill floor and the riverbank.",
      },
      {
        slug: "minneapolis-cross-with-the-falls-in-view",
        moment: "In daylight above the Mississippi",
        why: "Trace the same industrial story across the water.",
      },
      {
        slug: "minneapolis-hear-the-next-band-at-the-entry",
        moment: "Evening at 7th St Entry",
        why: "Hear the local scene from the opening act onwards.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "istria",
    name: "Northern Istria",
    country: "croatia",
    regions: ["istria"],
    title: "Forest truffles, letters in stone and a Buzet cellar",
    intro:
      "Spend the morning with a truffle handler, take the quieter road through two Glagolitic stops and finish at a working distillery in Buzet.",
    pace: "Book the Paladini forest outing and the cellar separately. Keep the road stops for daylight and arrange a non-drinking driver or transport.",
    planning:
      "Start at Paladini for the booked outing and tasting. Confirm whether it is enough for lunch. Travel to Roč and make selected stops on the road to Hum, using the visitor map and safe parking. Return to Buzet for the confirmed cellar appointment. Leave any roadside stop out if weather or traffic makes it a poor choice.",
    stops: [
      {
        slug: "let-the-dog-read-the-forest",
        moment: "Morning near Paladini",
        why: "Watch what changes when the handler lets the dog set the pace.",
      },
      {
        slug: "istria-read-a-letter-between-roc-and-hum",
        moment: "Early afternoon between Roč and Hum",
        why: "Compare the size of a monument with the small marks on the Lapidarium wall.",
      },
      {
        slug: "istria-follow-a-herbal-brandy-through-buzet",
        moment: "Late afternoon in Buzet",
        why: "Compare what two different base spirits do with their local ingredients.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "fez",
    name: "Fez",
    country: "morocco",
    regions: ["fez"],
    title: "A tile, a carved balcony and the water outside the medina",
    intro:
      "Work with geometry at a zellige session, trace another material through an old inn and leave time for the water and shade in Jnan Sbil.",
    pace: "Anchor the day to a confirmed workshop time and check the museum and garden opening locally.",
    planning:
      "Book the morning workshop and confirm its meeting point with the operator. Allow time for it to finish and for lunch. Use the Nejjarine museum’s public entrance for the timber galleries, then leave the medina towards the garden. If the workshop is in the afternoon, start at Nejjarine and keep the garden for whichever daylight window the workshop leaves. Use a short local ride if the walk or heat becomes too much.",
    stops: [
      {
        slug: "cut-the-first-piece-of-a-pattern",
        moment: "Morning at the booked zellige workshop",
        why: "Notice what changes when a line has to be cut rather than drawn.",
      },
      {
        slug: "fez-follow-the-wood-around-nejjarine",
        moment: "Early afternoon at Nejjarine",
        why: "Compare patterns at the scale of a balcony and a hand-held object.",
      },
      {
        slug: "fez-follow-the-water-into-jnan-sbil",
        moment: "Later among the garden channels",
        why: "Find a line that carries water and a path that follows it.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "cambridge",
    name: "Cambridge",
    country: "united-kingdom",
    regions: ["cambridge"],
    title: "Old screens, a view from the Cam and a bell of your own",
    intro:
      "Start by trying a physical control on an old computer, travel back to central Cambridge for the river and see how a bell rope changes what you can hear.",
    pace: "Wednesday to Friday generally overlaps with the computing museum and ringing centre. Choose a punt time around your confirmed ringing slot.",
    planning:
      "Give the computing centre the first part of the morning and allow a separate journey to central Cambridge. Have lunch and check in for a punt in a daylight window before or after your 14:00 to 15:00 ringing-centre slot. In early winter, favour a late-morning or midday punt so the session at St Clement’s can remain last. If the river closes, keep both indoor stops.",
    stops: [
      {
        slug: "cambridge-move-the-cursor-on-an-old-screen",
        moment: "Morning near Coldhams Road",
        why: "Try an old control and see how much it leaves to you.",
      },
      {
        slug: "cambridge-see-the-backs-from-river-height",
        moment: "Around midday on the River Cam",
        why: "Recognise a bridge from below before you see it at street level.",
      },
      {
        slug: "set-one-bell-in-motion",
        moment: "Afternoon on Bridge Street",
        why: "Try how one action can join a shared sound.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "tartu",
    name: "Tartu",
    country: "estonia",
    regions: ["tartu"],
    title: "Make a sheet, pause by the university and read a museum object",
    intro:
      "Work with paper in a former factory, find a pause at a university café and let one object in the national museum carry you much further afield.",
    pace: "Book the TYPA workshop first and choose an overlapping day at the national museum, usually Tuesday to Sunday.",
    planning:
      "Agree a morning slot and collection arrangements for your sheets at TYPA. Continue to the café near the university and have a separate meal if you are stopping only for coffee and cake. Leave time for the journey to Raadi. Use the museum’s public entrance for Echo of the Urals and give the exhibition at least an hour before closing.",
    stops: [
      {
        slug: "lift-a-sheet-of-paper-from-water-in-tartu",
        moment: "Morning at TYPA",
        why: "Feel what changes when a sheet has to come out of the pulp in one piece.",
      },
      {
        slug: "tartu-choose-a-pastry-across-from-the-university",
        moment: "Around lunch on Ülikooli",
        why: "Make time for one slice and a conversation or a few pages.",
      },
      {
        slug: "tartu-read-a-garment-across-the-urals",
        moment: "Afternoon at the national museum",
        why: "Read an object in the geography and language that belong to it.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "memphis",
    name: "Memphis",
    country: "united-states",
    regions: ["memphis"],
    title: "A Stax studio, ribs two ways and a live set on Beale",
    intro:
      "Start in the space where records were made. Try a Memphis barbecue comparison at lunch, then hear musicians make decisions in a room in real time.",
    pace: "Choose a Tuesday through Sunday with the Stax Museum open and a Beale Street performance confirmed.",
    planning:
      "Go to Stax on East McLemore first and leave 90 minutes for the museum. Take a separate ride downtown to the East Butler barbecue counter for lunch. Leave the afternoon open for South Main or a break. Beale Street is a separate, short downtown leg. Check the music start, seat policy and cover before committing to the evening.",
    stops: [
      {
        slug: "follow-a-memphis-soul-session-through-the-reconstruction-of-studio-a",
        moment: "Morning on East McLemore",
        why: "Get a sense of the working distance from microphone to mixing room.",
      },
      {
        slug: "memphis-taste-the-ribs-with-and-without-sauce",
        moment: "Lunch on East Butler",
        why: "Give the two sides of the same order time to register.",
      },
      {
        slug: "memphis-hear-the-band-take-up-a-phrase-on-beale",
        moment: "Early evening on Beale",
        why: "Hear a phrase pass across the band.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "oahu",
    name: "Oʻahu",
    country: "united-states",
    regions: ["oahu"],
    title: "A fishpond workday, Hawaiian Hall and a native garden in Honolulu",
    intro:
      "Start with a task set by the people who care for the fishpond. Spend the afternoon with a Hawaiian museum collection and a short walk beside a stream.",
    pace: "Build the day around a confirmed Heʻeia public workday. Leave room for travel from the windward coast to Honolulu.",
    planning:
      "Register with Paepae o Heʻeia before arranging the rest. Leave the whole morning for briefing and work. Bring what the organisers request and break for lunch before visiting Bishop Museum. Keep garden entry before the published cutoff. If museum and garden timing gets tight, give Hawaiian Hall the afternoon and move the short garden visit to another day.",
    stops: [
      {
        slug: "move-the-stone-that-holds-the-water",
        moment: "Morning at Heʻeia",
        why: "Do the task assigned and notice what it takes to care for a working fishpond.",
      },
      {
        slug: "oahu-read-hawaiian-hall-across-three-floors",
        moment: "Early afternoon in Kalihi",
        why: "Move through the three floors in the museum’s own order.",
      },
      {
        slug: "oahu-stop-beside-the-stream-at-liliuokalani-garden",
        moment: "Late afternoon near Nuʻuanu",
        why: "Slow down by the water and stay with one plant.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "kigali",
    name: "Kigali",
    country: "rwanda",
    regions: ["kigali"],
    title: "Sisal in Nyamirambo, coffee in Gishushu and a wetland at day’s end",
    intro:
      "Start by making a small woven object. Use an afternoon coffee class to connect a taste to its crop, then walk a short loop through Kigali’s restored wetland.",
    pace: "Both teaching sessions need a confirmed slot. Try a morning weaving workshop and an early afternoon coffee booking, with enough time left before Nyandungu closes.",
    planning:
      "Arrange the Nyamirambo session first and ask when lunch will end. Check a coffee slot in Gishushu that leaves time for traffic across the city and the full two-hour class. Nyandungu is a separate ride and a short walk works better than a long one late in the day. The park publishes a 6 pm close. If timing slips, keep both bookings and visit the wetland the next morning.",
    stops: [
      {
        slug: "kigali-coil-sisal-at-the-nyamirambo-womens-centre",
        moment: "Morning and lunch in Nyamirambo",
        why: "Give the first coil time to come together.",
      },
      {
        slug: "kigali-taste-a-coffee-before-making-your-blend",
        moment: "Early afternoon in Gishushu",
        why: "Compare coffees and make one choice you can explain.",
      },
      {
        slug: "kigali-nyandungu-wetland",
        moment: "Late afternoon at Nyandungu",
        why: "Leave room for a short path back from the water.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "nantes",
    name: "Nantes",
    country: "france",
    regions: ["nantes"],
    title: "A biscuit mould, lunch on Place Graslin and a working press",
    intro:
      "Read a tool at the château, sit down in a historic brasserie and end with the movement of a printing press.",
    pace: "Try Tuesday to Saturday while the museum offers its afternoon demonstration. In July and August use a weekday.",
    planning:
      "Start at the Château des ducs de Bretagne when the city museum opens. Head towards Place Graslin for an early lunch and leave time to pay before walking to the printing museum for the 14:30 demonstration. The Grand Éléphant ride is outside this route and is suspended through 26 February 2027 for maintenance.",
    stops: [
      {
        slug: "nantes-trace-a-biscuit-back-to-a-metal-mould",
        moment: "Morning at the château",
        why: "See how a factory repeats one familiar outline.",
      },
      {
        slug: "nantes-order-from-an-art-nouveau-brasserie",
        moment: "Early lunch on Place Graslin",
        why: "Read the room while you choose from the current menu.",
      },
      {
        slug: "nantes-watch-a-press-pull-an-image-into-paper",
        moment: "14:30 near the Jacques-Demy Médiathèque",
        why: "Watch a working machine put its marks onto paper.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "adelaide",
    name: "Adelaide",
    country: "australia",
    regions: ["adelaide"],
    title: "A market counter, a seed model and an afternoon of hot glass",
    intro:
      "Start at Lucia’s, study a plant enlarged for teaching and try to hold a shape as hot glass cools.",
    pace: "Choose a Saturday when the market is trading and JamFactory has a confirmed afternoon class. Set aside four hours for the studio.",
    planning:
      "Start with espresso at Lucia’s in Adelaide Central Market. Save the pasta for another visit if the kitchen is still on breakfast service. Reach the Museum of Economic Botany for its 10 am opening. Leave by 11 am for an early bite and the trip to Morphett Street. For a 12.30 pm workshop, be in the atrium before class and keep the afternoon free until 4.30 pm. Recheck all three opening times against your booking.",
    stops: [
      {
        slug: "adelaide-order-pasta-at-a-market-counter",
        moment: "Early Saturday at Adelaide Central Market",
        why: "Watch the first orders cross the counter and find the family’s sauces in the market.",
      },
      {
        slug: "adelaide-compare-a-museum-seed-with-a-model",
        moment: "At opening in Adelaide Botanic Garden",
        why: "Compare a real specimen with a model built to explain it.",
      },
      {
        slug: "shape-hot-glass-with-an-artist-in-adelaide",
        moment: "Booked afternoon on Morphett Street",
        why: "Use the artist’s guidance to see when and how hot glass changes shape.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "tbilisi",
    name: "Tbilisi",
    country: "georgia",
    regions: ["tbilisi"],
    title: "Silk in Didube, khinkali on Atoneli and the baths in old Tbilisi",
    intro:
      "See a fabric take shape in a former research station, compare two dumplings at lunch and end with the thermal water old Tbilisi was built around.",
    pace: "Use a day when the museum opens and reserve an afternoon bath. Leave the time around lunch uncommitted.",
    planning:
      "Start at the State Silk Museum in Didube and allow a separate ride back towards Atoneli Street. Have lunch before continuing through central Tbilisi to Abanotubani. Check in ahead of the chosen bath time. Keep a buffer between the meal and bath, and leave time to look around the public streets beside the domes.",
    stops: [
      {
        slug: "tbilisi-follow-silk-from-cocoon-to-cloth",
        moment: "Morning on Giorgi Tsabadze Street",
        why: "Follow silk across specimens, thread and finished cloth.",
      },
      {
        slug: "tbilisi-try-khinkali-with-and-without-herbs",
        moment: "Lunch on Atoneli Street",
        why: "Taste the difference between two familiar city orders.",
      },
      {
        slug: "book-a-short-sulphur-bath-under-tbilisis-brick-domes",
        moment: "At an afternoon booking in Abanotubani",
        why: "Finish where the city’s water is part of the buildings.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "kaohsiung",
    name: "Kaohsiung",
    country: "taiwan",
    regions: ["kaohsiung"],
    title:
      "A city wetland, the old harbour railway and seafood across the ferry",
    intro:
      "Read a restored wetland in the morning. Move across the city to the old freight yard, then cross the part of the harbour it overlooked.",
    pace: "Choose a wetland opening day and check for rain or storm notices. Give the move to Gushan and the crossing their own time.",
    planning:
      "Begin at Chouchai and register for the environmental education area if you want to enter it. Break for a short lunch if the wetland or the cross-city transfer takes longer. Visit the old Hamasen tracks in the afternoon and then walk to Gushan Ferry Pier. Plan for a late lunch or early dinner on Cijin and confirm the return ferry before ordering.",
    stops: [
      {
        slug: "walk-into-kaohsiungs-restored-chouchai-wetland",
        moment: "Morning at Chouchai",
        why: "Notice what restoration keeps behind a boundary and what there is room to see.",
      },
      {
        slug: "kaohsiung-follow-the-port-tracks-across-hamasen",
        moment: "Early afternoon in Gushan",
        why: "Follow the track fan from the old station towards the historic port.",
      },
      {
        slug: "kaohsiung-choose-a-seafood-lunch-on-cijin",
        moment: "Late lunch or early dinner on Cijin",
        why: "Cross from Gushan and order at a counter where you understand the choice.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "apia",
    name: "Apia",
    country: "samoa",
    regions: ["apia"],
    title: "An umu in Apia, a house in Vailima and the forest above it",
    intro:
      "Watch the preparation of a public umu meal near Apia’s waterfront. Spend the afternoon from the verandas of Vailima to the path above them.",
    pace: "The cultural village lists Tuesday to Friday. Choose a dry day with enough daylight for the forest walk.",
    planning:
      "Arrive for the cultural village’s published morning programme on Beach Road and stay for the umu lunch. Take a separate ride to Vailima and visit the house first. Check with staff how much daylight and usable trail time remains. If the upper trail is wet or time is short, use the lower botanical garden paths if open and dry enough, or keep the museum and return down to Apia.",
    stops: [
      {
        slug: "see-lunch-built-from-fire-stone-and-leaves",
        moment: "Late morning and lunch on Beach Road",
        why: "See how heat is managed from the stones to the wrapped meal.",
      },
      {
        slug: "apia-look-from-the-veranda-into-vailima",
        moment: "Early afternoon at Vailima",
        why: "Read the sheltered rooms and open verandas together.",
      },
      {
        slug: "apia-follow-the-forest-path-up-mount-vaea",
        moment: "Later afternoon in the reserve",
        why: "Use the forest path only while the conditions and daylight allow.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "uji",
    name: "Uji",
    country: "japan",
    regions: ["uji"],
    title: "A giant controller, a stone tea mill and the small bridges of Uji",
    intro:
      "Start by coordinating with a second player on a giant controller. Change the scale at a tea mill and finish by reading the current between the bridges.",
    pace: "Build around the confirmed Nintendo slot first. Book Chazuna with enough time to travel from Ogura to central Uji and still see the river in daylight.",
    planning:
      "For a morning Nintendo booking, allow enough time for both exhibition levels and a separate trip to central Uji. Take lunch near the river before the tea session. Leave the final short walk flexible around weather. An afternoon Nintendo slot can work by starting at Chazuna and walking the river before lunch and the move to Ogura.",
    stops: [
      {
        slug: "play-a-familiar-game-with-a-giant-controller-in-uji",
        moment: "At your Nintendo booking in Ogura",
        why: "Find out what happens to play when a controller needs two people.",
      },
      {
        slug: "uji-grind-tencha-and-whisk-the-matcha-yourself",
        moment: "At a separate Chazuna booking",
        why: "Turn the stone slowly enough to notice the tea change.",
      },
      {
        slug: "uji-cross-the-river-by-the-small-islands",
        moment: "In daylight along the Uji River",
        why: "Leave time to stop at one small bridge and look back.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "stuttgart",
    name: "Stuttgart",
    country: "germany",
    regions: ["stuttgart"],
    title: "A factory booking, Stirling’s gallery and the vines above Uhlbach",
    intro:
      "Begin with a working factory, compare how two eras of the city meet in one gallery, then walk above a village that still grows wine.",
    pace: "Start with a confirmed weekday factory tour. Work backwards from sunset for the walk and from the gallery’s closing time for the indoor visit.",
    planning:
      "For a morning tour, leave time to travel from Zuffenhausen to the centre and eat near the gallery. Continue by regional transit to Uhlbach. In short winter daylight use any later gallery opening to bring the vineyard walk forward. The factory has production breaks. Check the published closure dates and make the other two stops independently if you cannot book the factory.",
    stops: [
      {
        slug: "stuttgart-porsche-factory-walk",
        moment: "At the booked time in Zuffenhausen",
        why: "Look for a point where an operation depends on the one before it.",
      },
      {
        slug: "stuttgart-read-a-curve-between-two-galleries",
        moment: "In the city centre",
        why: "Walk from the old gallery’s straight lines into Stirling’s curve.",
      },
      {
        slug: "stuttgart-follow-the-vine-rows-up-from-uhlbach",
        moment: "In daylight above Uhlbach",
        why: "Follow the public path and read the pattern of the rows.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "pittsburgh",
    name: "Pittsburgh",
    country: "united-states",
    regions: ["pittsburgh"],
    title:
      "From a casting model to the riverside furnaces and a working cable car",
    intro:
      "Follow three different ways Pittsburgh worked, each at a different scale. Leave time for a lunch in the neighbourhood where the first stop begins.",
    pace: "Choose a day with a confirmed Carrie Blast Furnaces tour. The site has a seasonal schedule. Start with the booked time and work around it.",
    planning:
      "For a midday or early afternoon tour, start inside the History Center. Walk up Penn Avenue for an early lunch in the Strip. Allow a separate transfer to the tour’s designated entrance. After the tour, travel to the Duquesne Incline and leave time for both the machinery and the view. Outside the furnace season, keep the museum and incline with a longer Strip lunch. S&D Polish Deli lists potato and cheddar pierogi with butter and onions. Check hot pickup and opening times if you want to stop there.",
    stops: [
      {
        slug: "pittsburgh-follow-iron-into-a-casting-mould",
        moment: "Morning in the Strip District",
        why: "Start with the model that gives the district’s foundry work a visible scale.",
      },
      {
        slug: "trace-the-old-path-of-iron-at-carrie-blast-furnaces",
        moment: "At your reserved seasonal tour",
        why: "See how far materials had to move when the furnaces worked.",
      },
      {
        slug: "pittsburgh-watch-the-cable-drive-at-duquesne",
        moment: "Late afternoon at the incline",
        why: "Watch the gear before stepping out to look over the city.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "mendoza",
    name: "Mendoza",
    country: "argentina",
    regions: ["mendoza"],
    title:
      "A buried town hall, art under the square and shade by Mendoza’s lake",
    intro:
      "Spend a city day looking below street level, first at an excavation and then at a modern-art gallery. Finish above ground at the edge of a planned lake.",
    pace: "Midweek gives the most flexibility. Check both municipal museums before setting a date and walk the park while there is daylight.",
    planning:
      "Start at Plaza Pedro del Castillo. Allow a transfer towards the centre and lunch around Las Heras or the Mercado Central before descending into Plaza Independencia’s gallery. Continue west to the park. In hot weather, reserve the lake for the cooler end of the day. Cacheuta lies outside this city route and is worth keeping for a separate, booked day by the river.",
    stops: [
      {
        slug: "mendoza-read-the-ground-beneath-the-cabildo",
        moment: "Morning at the excavation",
        why: "Distinguish the old civic site from the working uses that came after it.",
      },
      {
        slug: "mendoza-go-below-plaza-independencia-for-art",
        moment: "Early afternoon under Plaza Independencia",
        why: "Notice what a current exhibition does with the space below the square.",
      },
      {
        slug: "mendoza-find-the-edge-of-a-lake-built-in-dry-land",
        moment: "Late afternoon at the lake",
        why: "Find where the planted shade meets the water and the path.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "accra",
    name: "Accra",
    country: "ghana",
    regions: ["accra"],
    title: "A brass weight, waakye for lunch and the coast of Osu",
    intro:
      "Start with a small object at the National Museum. Go to Osu for a Ghanaian lunch and use the afternoon to understand a building on the coast.",
    pace: "Choose a date when the museum and a public guided castle visit are confirmed. Keep the timing of the food and transfers flexible.",
    planning:
      "Begin in Adabraka. Allow for cross-city traffic before lunch in Osu and get to Buka before mid-afternoon. Visit Osu Castle only with same-day confirmation. If the public tour is closed, use the museum and grounds at the Kwame Nkrumah Memorial Park as a separate transfer, after checking public hours. For a live-music evening, pick a current ticketed date from a local venue. The Omar Sterling show listed in the earlier EA guide was dated 4 December 2026.",
    stops: [
      {
        slug: "accra-read-a-goldweight-at-the-national-museum",
        moment: "Morning in Adabraka",
        why: "Find the scale of an object that was once used to make a measure.",
      },
      {
        slug: "accra-taste-waakye-before-mixing-the-sides",
        moment: "Lunch in Osu",
        why: "Build one bite with and one without the side you chose.",
      },
      {
        slug: "accra-read-a-courtyard-at-osu-castle",
        moment: "At a confirmed afternoon tour",
        why: "Use the public route to see how movement inside the building changed over time.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "brumadinho",
    name: "Brumadinho",
    country: "brazil",
    regions: ["brumadinho"],
    title: "Colour at Inhotim, a Minas lunch and the view over Serra da Moeda",
    intro:
      "Use the morning for a work of art in a landscape. Taste how Minas cooks the same ingredient in two ways, then see the shape of the country outside the museum.",
    pace: "Choose an Inhotim opening day with lunch service and a clear forecast. Arrange the separate road transfer and check daylight before committing to the hill.",
    planning:
      "Go to Inhotim near opening and focus on a short gallery route with the installation from the guide. Take lunch onsite. Leave by early afternoon for the drive to the lookout, allowing a buffer for roads and visibility. If the ridge is clouded in or storms are forecast, spend the afternoon on open museum routes or at the galleries that remain accessible.",
    stops: [
      {
        slug: "walk-inside-colour-at-inhotim",
        moment: "Morning inside Inhotim",
        why: "Give a single work enough time for its colour to change the way you see the space.",
      },
      {
        slug: "brumadinho-compare-two-minas-bean-dishes-at-lunch",
        moment: "Lunch at Comedoria Oiticica",
        why: "Taste two preparations before you combine them with their sides.",
      },
      {
        slug: "brumadinho-count-the-ridges-from-serra-da-moeda",
        moment: "In daylight on Serra da Moeda",
        why: "Read the nearest ridge against the one it hides.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "kamakura",
    name: "Kamakura",
    country: "japan",
    regions: ["kamakura"],
    title: "A ridge, a harbour lunch and a cut in Kamakura lacquerware",
    intro:
      "Spend the morning among the wooded ridges, take the Enoden to a fishing port and finish with the feel of a carving tool following the grain.",
    pace: "Book the carving class before choosing the day. Check the trail, the port-side restaurant’s closing day and the local catch.",
    planning:
      "Start at Kita-Kamakura on a dry morning and finish the trail on the Hase side. Leave time to visit the Great Buddha if the booked class allows. Ride towards Koshigoe for lunch and give the return ride to central Kamakura its own buffer. When wood carving is booked in the morning, do it first, then use the Hase side for a shorter afternoon walk. Close the day before the trail loses daylight.",
    stops: [
      {
        slug: "kamakura-cross-the-spur-behind-the-great-buddha",
        moment: "In morning daylight",
        why: "Walk up from one valley and return on a different side of the ridge.",
      },
      {
        slug: "kamakura-choose-how-the-shirasu-reaches-the-bowl",
        moment: "Lunch by Koshigoe port",
        why: "Ask what preparation and local fish are available that day.",
      },
      {
        slug: "cut-a-simple-carved-motif-in-kamakura",
        moment: "At the booked time in central Kamakura",
        why: "Make a short cut and see where the direction of the grain changes it.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "yogyakarta",
    name: "Yogyakarta",
    country: "indonesia",
    regions: ["yogyakarta"],
    title: "A line in wax, a plate of gudeg and the shadow screen",
    intro:
      "Begin with a simple textile line and a local lunch. End by giving your attention to a moving shape and the sound behind it.",
    pace: "Reserve the workshop and pick the museum performance date before planning the day. The shortened wayang has its own published hours.",
    planning:
      "Keep the first part of the day around the Batik Museum. Leave a transfer to Jalan Wijilan and have gudeg near the palace square. Sonobudoyo is just north of the square. Take a proper break before the evening performance and check where doors and tickets are handled. When the museum has no suitable performance, its public exhibits can fill part of the afternoon with normal admission.",
    stops: [
      {
        slug: "draw-a-line-in-wax-at-yogyakartas-batik-museum",
        moment: "At the booked Batik Museum session",
        why: "See how one line of wax keeps its edge.",
      },
      {
        slug: "yogyakarta-taste-the-sweet-heat-of-gudeg",
        moment: "Lunch on Jalan Wijilan",
        why: "Separate the jackfruit and krecek before trying them together.",
      },
      {
        slug: "yogyakarta-follow-a-puppet-through-the-lit-screen",
        moment: "At the confirmed evening programme",
        why: "Pick one shadow and follow it as the music changes.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "hoi-an",
    name: "Hội An",
    country: "vietnam",
    regions: ["hoi-an"],
    title:
      "A merchant house, market noodles and an afternoon working with bamboo",
    intro:
      "Read the Old Town from inside one house. Try the texture of a local noodle and give the rest of the day to a material you can handle yourself.",
    pace: "Book the workshop in Cẩm Thanh first. Check the Old Town ticket and local weather before arranging the transfer.",
    planning:
      "With an afternoon workshop, start at Tấn Ký and walk to the market while lunch counters are operating. Give the trip to Cẩm Thanh its own time and confirm the workshop meeting point. With a morning workshop, travel straight there and return to the market before visiting the house. Heavy rain or local flooding can interrupt both approaches.",
    stops: [
      {
        slug: "hoi-an-follow-the-light-through-tan-ky",
        moment: "Morning in the Old Town",
        why: "Follow the light from the front room towards the middle of the house.",
      },
      {
        slug: "hoi-an-taste-cao-lau-for-the-noodles-first",
        moment: "Lunch at the market",
        why: "Try the noodle before the herbs, broth and crisp pieces change it.",
      },
      {
        slug: "make-a-small-bamboo-object-in-hoi-an",
        moment: "At the chosen workshop time in Cẩm Thanh",
        why: "Shape one small object and ask how the maker decides where to cut.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "ubud",
    name: "Ubud",
    country: "indonesia",
    regions: ["ubud"],
    title: "A walk on the ridge, a wax print and time at the cooking mortar",
    intro:
      "Take some daylight outside before using a copper stamp and later following a spice paste into a shared meal.",
    pace: "Space the bookings. Confirm a Batik Cap start that allows the full class and a separate trip to an afternoon cooking slot.",
    planning:
      "Walk the ridge first if the weather is good. Arrange transport to Widya in Tegallantang for a morning or late-morning booking. Add time for lunch and for traffic to Laplapan. If the class time overlaps cooking, keep one booked workshop plus the ridge and arrange the second activity for another day.",
    stops: [
      {
        slug: "ubud-follow-the-campuhan-ridge-between-the-valleys",
        moment: "Early on the Campuhan ridge",
        why: "Read where the two valleys fall away from the narrow path.",
      },
      {
        slug: "repeat-a-copper-stamp-across-batik-in-ubud",
        moment: "At the booked Batik Cap class",
        why: "Notice how a repeated line changes with the pressure of your hand.",
      },
      {
        slug: "ubud-pound-a-paste-before-the-meal",
        moment: "At the separately booked afternoon cooking class",
        why: "Find where the same spice paste changes several dishes.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "las-vegas",
    name: "Las Vegas",
    country: "united-states",
    regions: ["las-vegas"],
    title: "A desert spring, a pinball playfield and an orchestra downtown",
    intro:
      "Spend daylight at the edge of the valley, play a short session on a mechanical machine and spend the evening listening across a live stage.",
    pace: "Reserve the concert first. Check Red Spring conditions and keep a separate buffer for the drive back into the city.",
    planning:
      "Take the boardwalk in the coolest part of the morning and return to town before lunch. Allow time for food and a short game session at the Pinball Hall of Fame. Go downtown with time to find dinner and reach the hall before the venue’s published doors. If the boardwalk is closed or weather is unsuitable, keep the indoor stops and spend the morning somewhere sheltered.",
    stops: [
      {
        slug: "las-vegas-find-green-at-red-spring",
        moment: "Morning in Calico Basin",
        why: "Follow the line where sandstone and wet ground meet.",
      },
      {
        slug: "las-vegas-pinball-hall-machines",
        moment: "Afternoon on Las Vegas Boulevard",
        why: "Choose one machine and get to know how its layout responds.",
      },
      {
        slug: "las-vegas-follow-a-quiet-phrase-at-reynolds-hall",
        moment: "At the booked concert in Symphony Park",
        why: "Listen for the phrase that crosses the stage.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "sacred-valley",
    name: "Sacred Valley",
    country: "peru",
    regions: ["sacred-valley"],
    title:
      "From dyed wool in Chinchero to the contours of Moray and the pans of Maras",
    intro:
      "Follow one textile process with the weavers, take lunch on the way and see two different ways people have worked with the shape of the high valley.",
    pace: "Start at Chinchero and confirm the weaving visit and both admissions. Allow separate road transfers, time at altitude and room to finish before the sites close.",
    planning:
      "Book or confirm the morning observation through CTTC. Continue by road to Moray and take lunch in or near Maras if the time and confirmed opening hours allow. Finish at Salineras rather than walking between the sites on unfamiliar paths. If rain or altitude disrupts the day, cut one outdoor stop and give the other the time it needs.",
    stops: [
      {
        slug: "follow-the-colour-back-to-the-wool",
        moment: "Morning in Chinchero",
        why: "Follow one textile from the fibre to the tension of the backstrap loom.",
      },
      {
        slug: "sacred-valley-read-the-rings-at-moray",
        moment: "Late morning or early afternoon at Moray",
        why: "Use the public viewpoint to read the terraces a level at a time.",
      },
      {
        slug: "sacred-valley-follow-brine-into-the-maras-pans",
        moment: "In afternoon daylight at the Salineras",
        why: "Follow a small watercourse only with your eyes to see how it feeds a pan.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "xochimilco",
    name: "Xochimilco",
    country: "mexico",
    regions: ["xochimilco"],
    title: "Reed beds, nursery aisles and a lunch wrapped in a husk",
    intro:
      "A day on land in Xochimilco, from a wetland edge through a working plant market to the kitchens of the borough centre.",
    pace: "Tuesday through Sunday during daytime. Give yourself the morning in Cuemanco and take a separate transfer into the centre for lunch.",
    planning:
      "Start when the park is open and stay outdoors by the lake. The Flor de Chinampa museum is closed for works. Cross with care or take a short ride to the plant market. Leave before the lunch stalls in central Xochimilco begin to sell through their cooked dishes. Walk the streets around the market after eating if time and conditions allow. Keep the existing canal and farm outing for a separate day.",
    stops: [
      {
        slug: "xochimilco-find-the-birds-at-the-reed-edge",
        moment: "Morning at the ecological park",
        why: "Watch the reeds and open water from one public viewing point.",
      },
      {
        slug: "xochimilco-ask-what-grows-in-the-shade",
        moment: "Late morning in Cuemanco",
        why: "Find out what local sellers tell people about growing a plant in a particular place.",
      },
      {
        slug: "xochimilco-open-a-tlapique-at-the-market",
        moment: "Lunch in central Xochimilco",
        why: "Ask what came off the heat wrapped in a husk.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "swakopmund",
    name: "Swakopmund",
    country: "namibia",
    regions: ["swakopmund"],
    title: "Dune tracks, a wagon from the port and fish at the jetty",
    intro:
      "Follow three local kinds of knowledge, from where a dune guide reads the sand to how cargo went inland and what a coastal kitchen cooks.",
    pace: "Book the morning dune visit first and reserve dinner separately. The afternoon is at walking pace along the waterfront.",
    planning:
      "Confirm the guide’s pickup and return directly. Break for lunch and some time out of the sun before going to the waterfront museum. Walk the promenade from the Mole towards the jetty for the dinner booking. If the dune tour cannot go ahead, keep the museum and dinner and use one short seafront walk if weather permits.",
    stops: [
      {
        slug: "read-the-desert-at-ground-level",
        moment: "Morning in the dune belt",
        why: "With the guide, notice the signs wildlife leaves behind.",
      },
      {
        slug: "swakopmund-trace-the-wagon-out-of-the-port",
        moment: "Afternoon at the Mole",
        why: "Look for the traces of people and goods that moved inland.",
      },
      {
        slug: "swakopmund-taste-kabeljou-at-the-jetty",
        moment: "Dinner beside the old jetty",
        why: "Ask what is available from the Atlantic and choose the preparation.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "modena",
    name: "Modena",
    country: "italy",
    regions: ["modena"],
    title: "An ageing room, a bowl of pasta and engines out of their cars",
    intro:
      "Go from the wooden barrels of a Modenese acetaia to a covered-market lunch and finish in the old Ferrari workshop.",
    pace: "Choose a morning tasting slot and a day when the daytime market counters are open. Give yourself a transfer into Modena before lunch.",
    planning:
      "Book the morning tasting with Giusti at the confirmed address and arrange a separate ride back into central Modena. Browse Albinelli around lunch, walk towards the railway station and continue to the old workshop. Check the last entry for the Modena museum. If the tasting only has a late slot, reverse the museum and tasting and keep the market in its daytime trading window.",
    stops: [
      {
        slug: "taste-balsamico-before-it-meets-the-plate",
        moment: "Morning at Casa Giusti",
        why: "Notice the wood and the waiting before tasting two samples.",
      },
      {
        slug: "modena-compare-fresh-pasta-at-albinelli",
        moment: "Around lunch in the old centre",
        why: "Compare forms and fillings and ask what the kitchen is serving.",
      },
      {
        slug: "modena-compare-engines-in-the-old-workshop",
        moment: "Afternoon on Via Paolo Ferrari",
        why: "Follow the landmarks of two engines without their bodywork.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "parma",
    name: "Parma",
    country: "italy",
    regions: ["parma"],
    title: "A dairy before lunch and two ways to build a theatre",
    intro:
      "See a working cheese dairy while it is making wheels, then compare the court theatre and the opera house in central Parma.",
    pace: "Start with a confirmed morning dairy visit and choose a date on which both city theatres receive visitors.",
    planning:
      "Book the morning visit in San Prospero and arrange the return to central Parma separately. Leave time for lunch before the Pilotta and then walk to the Regio at the confirmed tour time. If both city ticket times make it easier, visit the Regio first. If rehearsals close the tour, spend the rest of the afternoon at the Pilotta or check the city’s Casa della Musica opening hours.",
    stops: [
      {
        slug: "taste-the-age-of-a-parmigiano-wheel",
        moment: "Confirmed morning tour in San Prospero",
        why: "See what happens before a wheel is ready to age.",
      },
      {
        slug: "parma-read-the-wood-and-depth-at-farnese",
        moment: "Early afternoon at the Pilotta",
        why: "Look for how wooden tiers make a court spectacle visible.",
      },
      {
        slug: "parma-read-the-boxes-at-teatro-regio",
        moment: "At the confirmed Regio tour",
        why: "Find out who could see the stage and who could see the audience.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "girona",
    name: "Girona",
    country: "spain",
    regions: ["girona"],
    title: "Old moving images, a working garden and a long table",
    intro:
      "Spend time with the devices of the Cinema Museum, walk beside the city’s growing plots and give a reserved meal its own evening.",
    pace: "Use the restaurant’s confirmed dinner slot as the anchor if you have one. The museum and hortes work as a daytime visit on their own.",
    planning:
      "Visit the Cinema Museum after opening, then break for lunch before walking the garden route from Santa Eugènia. Leave time to return, change and take the short separate trip to the confirmed table at El Celler de Can Roca. The waiting list cannot anchor a trip. If you have a confirmed lunch table instead, move the hortes to another day unless there is ample daylight after the meal.",
    stops: [
      {
        slug: "girona-follow-light-into-a-moving-picture",
        moment: "Morning at Museu del Cinema",
        why: "Find out how a shadow became a picture someone could share.",
      },
      {
        slug: "girona-follow-water-through-the-hortes",
        moment: "Afternoon on the western edge",
        why: "Follow the irrigation past working plots and back along the public path.",
      },
      {
        slug: "taste-the-roca-brothers-girona",
        moment: "At the confirmed dinner",
        why: "Give the restaurant’s sequence the time it needs.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "sinj",
    name: "Sinj",
    country: "croatia",
    regions: ["sinj"],
    title: "Clay from the hill, the Alka ring and the view across the plain",
    intro:
      "Use two collections with different stories, then put the town in its landscape from the hill above it.",
    pace: "Choose a weekday or check that both museums are open before travelling. Keep the uphill walk in daylight.",
    planning:
      "Visit the Museum of the Cetina Region first since its public hours are shorter. Break for lunch in the centre and continue to the Alka Museum and public course. Leave enough daylight to walk up to Grad and return. A live Alka has its own official dates and arrangements. On a wet day, give the two museums more room and keep your walk on the lower public streets.",
    stops: [
      {
        slug: "sinj-follow-a-clay-pipe-back-to-grad",
        moment: "Morning at the Museum of the Cetina Region",
        why: "Start with small things brought down from the fortress.",
      },
      {
        slug: "read-the-ring-before-the-horse-runs",
        moment: "Late morning or early afternoon at the Alka Museum",
        why: "See how the ring, the course and years of practice fit together.",
      },
      {
        slug: "sinj-see-the-cetina-plain-from-grad",
        moment: "Afternoon at Stari Grad",
        why: "Look back across the town from the old hilltop.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "asuncion",
    name: "Asunción",
    country: "paraguay",
    regions: ["asuncion"],
    title: "A city walk, a house of maps and a short return to the bay",
    intro:
      "Start with a local public walking programme, look at the city through its collection and go back to the water when the light softens.",
    pace: "Aim for a weekday with the public walk confirmed. Leave time to eat in the centre before returning to the waterfront in daylight.",
    planning:
      "Confirm the walking club’s departure and what part of the centre it covers. Continue to Casa Viola after lunch if its galleries are still open, or visit before lunch if they close early. Return to the waterfront near Turista Róga for the open public section. On a hot or stormy day, keep the indoor museum and shorten the waterfront walk.",
    stops: [
      {
        slug: "walk-where-terere-is-everyday-language",
        moment: "At the confirmed morning departure",
        why: "Let a local walking programme set the first route.",
      },
      {
        slug: "asuncion-fit-an-old-house-into-a-changing-city",
        moment: "At Casa Viola in the central block",
        why: "Find one street you recognise in a map or photograph.",
      },
      {
        slug: "asuncion-follow-the-bay-from-the-costanera",
        moment: "Afternoon in daylight by the bay",
        why: "Walk one open waterfront section and see where water and city meet.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "jeju",
    name: "Jeju",
    country: "south-korea",
    regions: ["jeju"],
    title: "The real coast, a bowl of abalone and a landscape made of light",
    intro:
      "Compare the shore at Aewol with an indoor landscape composed of light, with a meal from the island in between.",
    pace: "Start at the coast while the weather is settled. Allow a separate inland transfer to the ARTE Museum.",
    planning:
      "Walk from Handam towards Gwakji in daylight and come back to the Aewol entrance for lunch. Take a separately arranged ride inland to the Jeju branch of ARTE Museum. Leave an hour or more before its 19:00 last admission. If the sea is rough, stay on open paths away from the rocks or keep the meal and museum.",
    stops: [
      {
        slug: "jeju-follow-the-black-shore-at-handam",
        moment: "Morning beside the sea",
        why: "Follow the line where rock interrupts the water.",
      },
      {
        slug: "jeju-taste-abalone-porridge-in-aewol",
        moment: "Lunch near the trailhead",
        why: "Try abalone in a way that lets the rice carry its flavour.",
      },
      {
        slug: "jeju-arte-immersive-nature",
        moment: "Afternoon inland at ARTE Museum",
        why: "Watch how a different landscape reaches from wall to floor.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "naoshima",
    name: "Naoshima",
    country: "japan",
    regions: ["naoshima"],
    title: "Two ferry shelters, a house of clocks and daylight below ground",
    intro:
      "Read the island through the places it has built for boats, a work housed in an old home and an art gallery built largely underground.",
    pace: "Run this day only when both art sites are open and you have a Chichu slot. The museum’s published closure is 12 January to 19 March 2027.",
    planning:
      "From Miyanoura, compare the architecture on arrival and take the town bus to Honmura for Kadoya. Allow a lunch break there and see the smaller ferry shelter. Leave sufficient time for the signed route or the relevant local bus and transfer towards Chichu. Use Benesse’s opening calendar together with the ferry operator’s live schedule. Return to the correct port well before the last boat. While Chichu is closed, do the ports and Kadoya only on days when Kadoya is open.",
    stops: [
      {
        slug: "naoshima-watch-a-ferry-port-under-one-roof",
        moment: "First on arrival and again in Honmura",
        why: "Compare what the roofs tell a passenger about where to go.",
      },
      {
        slug: "naoshima-follow-the-time-displays-inside-kadoya",
        moment: "Late morning in Honmura",
        why: "Spend time with the different rates of counting in the restored house.",
      },
      {
        slug: "naoshima-chichu-daylight",
        moment: "At the reserved Chichu entry",
        why: "Notice how daylight supplies part of the visit.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "yarra-valley",
    name: "Yarra Valley",
    country: "australia",
    regions: ["yarra-valley"],
    title: "Waterworks, a still room and a chocolate piece you made",
    intro:
      "Move between a public garden near Healesville and two places that show visitors how ingredients become finished food and drink.",
    pace: "Use the confirmed class and 14:00 distillery tour to choose a date. The ordinary Four Pillars tour runs Monday to Thursday.",
    planning:
      "On a weekday with a morning making slot, start near Yarra Glen, drive to the open public paths below the Maroondah dam and break for lunch in Healesville before the still-room appointment. If your workshop is in the afternoon, start in the park and use the 14:00 distillery tour only if you have time for the separate drive back to Yarra Glen. Check fire and park notices. Arrange a driver who is not tasting alcohol.",
    stops: [
      {
        slug: "yarra-make-a-chocolate-bar-near-yarra-glen",
        moment: "At the booked workshop",
        why: "Make a piece and compare the ingredients while it sets.",
      },
      {
        slug: "yarra-follow-the-waterworks-into-a-garden",
        moment: "A daylight break near Healesville",
        why: "Look at the garden paths, dam and trees from the public areas.",
      },
      {
        slug: "healesville-four-pillars-distillery-tour",
        moment: "At the confirmed weekday tour",
        why: "See how botanicals and stills contribute to the flavour.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "county-clare",
    name: "County Clare",
    country: "ireland",
    regions: ["county-clare"],
    title: "A forge, the Burren’s stone and a session after dinner",
    intro:
      "Spend the day on three different scales of Clare, from a room made for work to a limestone landscape and a public music session.",
    pace: "Plan this as three stops across the county, with separate rural transfers. In winter choose a weekend with a confirmed live session.",
    planning:
      "Start at Bunratty near opening, break for lunch on the way north and walk the short Burren loop early enough to leave ample daylight. Continue to Doolin and eat before or during public service. Confirm the session directly before relying on a late return or an overnight stay. If rain makes the limestone slippery, spend longer indoors and keep the evening as its own stop.",
    stops: [
      {
        slug: "clare-compare-the-hearths-at-bunratty",
        moment: "Morning at Bunratty Folk Park",
        why: "Compare the form of a forge and a rural dwelling.",
      },
      {
        slug: "clare-read-the-burren-between-the-cracks",
        moment: "Early afternoon at Gortlecka",
        why: "Take the short White Route while the footing and daylight are on your side.",
      },
      {
        slug: "stay-for-the-session",
        moment: "At the confirmed session in Doolin",
        why: "Listen for how the room gives the next tune space.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "jerez-de-la-frontera",
    name: "Jerez de la Frontera",
    country: "spain",
    regions: ["jerez-de-la-frontera"],
    title: "A city in a lens, a cellar in the cool and flamenco after supper",
    intro:
      "Start above the roofs, go under them to see how sherry is kept, then listen inside one of the city’s small tabancos.",
    pace: "All three are in the historic centre. Book the cellar and evening table first, then match the morning to the Alcázar.",
    planning:
      "Enter the Alcázar in the morning and ask when the next camera obscura session runs. Choose a booked Tío Pepe cellar visit with room around lunch. If the camera is paused by poor visibility, spend the time in the palace grounds and mill. For the evening, use the public flamenco times at El Pasaje. Call for a solo table, or arrive early if you plan to listen from the bar. A seated menu includes food and alcohol-free options.",
    stops: [
      {
        slug: "jerez-watch-the-city-move-in-a-dark-room",
        moment: "Morning in the Alcázar",
        why: "See how a live street comes into view inside a palace tower.",
      },
      {
        slug: "read-the-cellar-before-tasting-jerez",
        moment: "Around lunch in the bodega",
        why: "Look at the cellar before comparing the wines.",
      },
      {
        slug: "jerez-listen-for-the-answer-at-a-tabanco",
        moment: "At the evening performance",
        why: "Let the interplay in a small room finish the day.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "bucharest",
    name: "Bucharest",
    country: "romania",
    regions: ["bucharest"],
    title:
      "A swim at the edge, a house inside a museum and a concert under the dome",
    intro:
      "Begin beside the water in Balotești, then spend time with the museum’s rooms before an evening performance back in the centre.",
    pace: "Pick a concert night from Wednesday through Sunday and start early. The morning includes a return journey outside the city.",
    planning:
      "Book the evening Athenaeum seat first. Choose a morning Palm entry with time to change and travel back, and check the number 442 bus timetable or arrange separate transport. Get lunch back near Kiseleff and aim for the 14:30 museum entry. Its 16:00 admission can work if the concert and transfer leave enough time. Eat before the concert and follow its entry time. When the morning gets delayed, keep the museum and concert slots.",
    stops: [
      {
        slug: "bucharest-therme-palm",
        moment: "Morning in Balotești",
        why: "Give the water and light a quiet stretch before returning to town.",
      },
      {
        slug: "bucharest-read-the-house-inside-the-museum",
        moment: "Afternoon on Kiseleff",
        why: "Compare two rooms in the permanent collection.",
      },
      {
        slug: "bucharest-hear-the-hall-after-the-first-note",
        moment: "At the booked concert",
        why: "Hear the hall as part of the performance.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "biarritz",
    name: "Biarritz",
    country: "france",
    regions: ["biarritz"],
    title: "A rally, a fish-market lunch and the coastline from above",
    intro:
      "Try the angles of the pelota wall, eat at the fish hall and get high enough to see the coast change shape.",
    pace: "Confirm pelota first and pick a lighthouse opening day. In winter that usually means a weekend or school holiday.",
    planning:
      "Take a morning Jai Alai initiation if offered. Leave time to get back into the centre for the fish hall before it closes at 14:00. Continue north along open public streets or use local transport to Pointe Saint-Martin. Check wind and the last entrance at the lighthouse. If the pelota start is later, visit the market first and keep the lighthouse only when its schedule allows.",
    stops: [
      {
        slug: "play-the-wall-in-biarritz",
        moment: "At the confirmed pelota session",
        why: "Compare what changes when the ball is caught or struck in three different ways.",
      },
      {
        slug: "biarritz-taste-what-the-fish-hall-has-today",
        moment: "Early lunch at Les Halles",
        why: "Match the day’s dish to what you saw at the counter.",
      },
      {
        slug: "biarritz-watch-the-coast-change-from-the-light",
        moment: "Afternoon on Pointe Saint-Martin",
        why: "Read the line between long beaches and rock from the lighthouse.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "lausanne",
    name: "Lausanne",
    country: "switzerland",
    regions: ["lausanne"],
    title: "From a timber stair to a gallery, then down to the lake",
    intro:
      "Spend the morning above the city, look closely at a few works at Beaulieu and finish with the Olympic steps in Ouchy.",
    pace: "Leave two cross-town transfers and a lunch stop. Choose a gallery opening day with enough daylight at both ends.",
    planning:
      "Go to Sauvabelin in the morning. If the stair is closed, follow the open forest paths and then head down to Beaulieu. Enter the gallery after 11:00 and break for lunch before or after it. Use public transport towards the lakeshore. Walk the Olympic Park from its lower paths and leave time to linger or eat in Ouchy. Check park hours and daylight, especially in winter.",
    stops: [
      {
        slug: "lausanne-follow-the-two-spirals-at-sauvabelin",
        moment: "Morning above the city",
        why: "Watch the trees pass between the timber posts.",
      },
      {
        slug: "lausanne-follow-a-repeat-in-the-art-brut-collection",
        moment: "Midday near Beaulieu",
        why: "Read one repeated detail before moving to another work.",
      },
      {
        slug: "lausanne-olympic-park-steps-from-the-lake",
        moment: "Afternoon at the lakeshore",
        why: "Read the host cities at walking pace and end in Ouchy.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "mclaren-vale",
    name: "McLaren Vale",
    country: "australia",
    regions: ["mclaren-vale"],
    title:
      "An old railway ride, your own Shiraz blend and the coast beyond the vines",
    intro:
      "Follow the route of a railway in the morning, work on a blend after lunch and finish with the old line of timber at Port Willunga.",
    pace: "Book the blending session and plan a separate drive with a sober driver or arranged transport. Keep the cycling first.",
    planning:
      "Start on the Shiraz Trail early and ride towards Willunga. On Saturdays, the farmers market at the high school closes at noon, so give it time if you stop for food. Return any hired bike before a lunch break and the afternoon session at d’Arenberg. Continue to Port Willunga by arranged transport, leaving daylight for the lookout and checking for any coastal closures.",
    stops: [
      {
        slug: "mclaren-vale-ride-the-line-between-two-towns",
        moment: "Morning on the Shiraz Trail",
        why: "Follow the grade of the former railway out between the vines.",
      },
      {
        slug: "make-your-own-shiraz-blend-in-mclaren-vale",
        moment: "At the booked afternoon session",
        why: "Take the vineyards into the room and compare the blends you make.",
      },
      {
        slug: "port-willunga-trace-the-jetty-to-the-sea",
        moment: "Late afternoon by the coast",
        why: "Find the old shipping line from a public lookout.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "tirana",
    name: "Tirana",
    country: "albania",
    regions: ["tirana"],
    title: "A market breakfast, the Dajti lift and an evening xhiro",
    intro:
      "From a morning market to the mountain edge and back into town for the hour when people come out to walk.",
    pace: "Pick a day when the cable car is running and build in separate travel to Linzë and back.",
    planning:
      "Start at Pazari i Ri while most food sellers are out. Get lunch before or after going up Dajti and confirm the last descent on arrival. Back in the city, walk a public xhiro route around dusk. Check local notices and use the Grand Park alternative whenever there are demonstrations or access restrictions in the centre. If the cable car pauses, keep the morning and evening as separate stops.",
    stops: [
      {
        slug: "tirana-pick-a-morning-bite-at-the-new-bazaar",
        moment: "Morning at Pazari i Ri",
        why: "Choose something you can ask a seller about.",
      },
      {
        slug: "tirana-watch-the-grid-fall-away-on-the-dajti-lift",
        moment: "Early afternoon on Dajti",
        why: "Find the point where mountain replaces city in the window.",
      },
      {
        slug: "let-the-city-take-its-evening-walk",
        moment: "After returning to Tirana",
        why: "Join the public walk at its own pace.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "alboraya",
    name: "Alboraya",
    country: "spain",
    regions: ["alboraya"],
    title:
      "A chufa horchata, a path through the huerta and a look at the coast",
    intro:
      "Start in Alboraya, see the fields beside the Carraixet and finish where the built waterfront opens onto the Mediterranean.",
    pace: "Allow a lunch break and separate transport between the centre and the coast if needed. Pick a dry day for the channel.",
    planning:
      "Start at Daniel’s Alboraya branch once open. Keep lunch in town or plan it for Port Saplaya. Walk the marked Carraixet route only if it is open and there is no rain alert. For the last stop use the public promenade at Port Saplaya. Check an open walking connection or arrange a separate transfer rather than assuming the river mouth is crossable.",
    stops: [
      {
        slug: "dip-a-farton-into-alborayas-horchata",
        moment: "Late morning in Alboraya",
        why: "See what changes when the pastry first meets the chufa drink.",
      },
      {
        slug: "alboraya-follow-the-carraixet-out-of-the-fields",
        moment: "After lunch by the huerta",
        why: "Follow the public path in the direction of the sea.",
      },
      {
        slug: "alboraya-see-where-the-port-joins-the-square",
        moment: "Late afternoon at Port Saplaya",
        why: "Compare the sheltered marina entrance with open water.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "santa-fe",
    name: "Santa Fe",
    country: "united-states",
    regions: ["santa-fe"],
    title: "Two ways to look at a house, with New Mexican chile in between",
    intro:
      "Spend the morning with O’Keeffe’s way of looking at rooms, taste red and green chile, then follow your own route inside the House of Eternal Return.",
    pace: "Choose a day when both ticketed stops and The Shed are open. Check the museum’s Wednesday closure and The Shed’s Sunday closure.",
    planning:
      "Reserve for Johnson Street at opening, then walk to The Shed on East Palace Avenue and queue early for lunch. If that timing is tight, choose a later Meow Wolf entry and leave more time for lunch. Allow a cross-town trip to Rufina Circle and at least two hours inside. Check the installation’s sensory notes if bright effects or extensive sound affect your visit.",
    stops: [
      {
        slug: "santa-fe-follow-the-shadow-into-an-adobe-courtyard",
        moment: "Morning on Johnson Street",
        why: "Look for the details at Abiquiú that became part of the work.",
      },
      {
        slug: "santa-fe-ask-for-red-and-green-on-one-plate",
        moment: "Lunch near the Plaza",
        why: "Give red and green a fair comparison with the same dish.",
      },
      {
        slug: "santa-fe-meow-wolf-house",
        moment: "At the booked afternoon entry",
        why: "Find what a very different kind of house does with your curiosity.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "nacka",
    name: "Nacka",
    country: "sweden",
    regions: ["nacka"],
    title: "A lake path, a sauna and a workshop turned culture house",
    intro:
      "Follow the shore in daylight, warm up at Hellasgården and finish in the old Dieselverkstaden workshop in Sickla.",
    pace: "Confirm the sauna and gallery hours first. Save the daylight for the lake, especially in winter.",
    planning:
      "Walk the marked lake route in the morning. Cut it short if ice, daylight or your sauna time calls for it. Take lunch at Hellasgården before or after a reserved public session and follow the host’s cooling and shower rules. Allow separate transport to Sickla for Dieselverkstaden and the gallery. If the gallery closes early, put it first and walk a shorter stretch of lake afterwards.",
    stops: [
      {
        slug: "nacka-follow-the-yellow-marks-around-kalltorpssjon",
        moment: "Morning at Källtorpssjön",
        why: "See how rock, trees and wind change the path at the edge of the lake.",
      },
      {
        slug: "give-a-stockholm-day-a-sauna-pause-at-hellasgarden",
        moment: "At the booked sauna time",
        why: "Stay long enough to make it an actual pause.",
      },
      {
        slug: "nacka-find-the-crane-above-the-culture-house",
        moment: "At gallery opening in Sickla",
        why: "Read the old crane above a floor now used by the public.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "ahmedabad",
    name: "Ahmedabad",
    country: "india",
    regions: ["ahmedabad"],
    title: "A stepwell, a Gujarati thali and the logic of cloth",
    intro:
      "Follow stone underground in Asarwa, slow down over a thali and let the Calico Museum bring the afternoon back to cloth.",
    pace: "Set the date from the booked 14:30 Chauk Galleries tour. Leave separate travel time between neighbourhoods.",
    planning:
      "Start at Bai Harir in Asarwa during public opening. Go to Lal Darwaja for an early booked lunch and leave promptly for Shahibaug. Arrive in the Calico Museum’s 14:15 to 14:30 entry window with the booking confirmation. Use the museum’s rules for children, belongings and photography. If the tour is full, keep the day flexible with the first two stops and the old city.",
    stops: [
      {
        slug: "ahmedabad-look-up-through-the-levels-at-asarwa",
        moment: "Morning in Asarwa",
        why: "Watch lines of carved stone turn into a route towards water.",
      },
      {
        slug: "ahmedabad-find-the-order-inside-a-gujarati-thali",
        moment: "Early lunch in Lal Darwaja",
        why: "Try the bowls individually before putting them together.",
      },
      {
        slug: "compare-the-structure-of-two-indian-textiles-in-ahmedabad",
        moment: "Afternoon at the booked Calico tour",
        why: "Ask what holds a repeated pattern in the cloth.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "mumbai",
    name: "Mumbai",
    country: "india",
    regions: ["mumbai"],
    title: "Two sides of the Oval, a Parsi lunch and a room of city stories",
    intro:
      "Start with Mumbai’s facades, taste one dish tied to its Irani restaurants and read the city through a museum object.",
    pace: "Keep to South Mumbai. Confirm lunchtime service first and give yourself room for separate walks or short transfers.",
    planning:
      "Start near Churchgate and read the two sides of the Oval in daylight. Go to Ballard Estate early enough for lunch at Britannia & Co. Leave the afternoon for CSMVS and its Mumbai Gallery, checking last admission and any closure. If a separate NCPA programme fits the evening, use its live calendar and book it on its own.",
    stops: [
      {
        slug: "mumbai-find-the-turn-in-the-oval-facades",
        moment: "Morning at Oval Maidan",
        why: "Look across the open space to see what changes in the roofs and windows.",
      },
      {
        slug: "mumbai-taste-the-tart-berries-in-a-parsi-pulao",
        moment: "Lunch in Ballard Estate",
        why: "Taste the rice before adding a bite with the berry.",
      },
      {
        slug: "mumbai-read-a-city-story-in-the-mumbai-gallery",
        moment: "Afternoon in Fort",
        why: "Bring the scale of the city back down to one family object.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "luang-prabang",
    name: "Luang Prabang",
    country: "laos",
    regions: ["luang-prabang"],
    title:
      "Breakfast at Talad Sao, the pools at Kuang Si and colour from a garden",
    intro:
      "Make an early start for a market bite, a waterfall walk and a hands-on class on the road back to town.",
    pace: "Confirm an afternoon dye class first. A reliable return vehicle leaves enough time to eat before the class.",
    planning:
      "Start at the market around breakfast. Leave early by road for Kuang Si, stay with the lower path and arrange to turn back by late morning. Stop for lunch before the confirmed afternoon class at the Living Crafts Centre. If road conditions or class timing make the falls impractical, keep the market and class and take the riverside at a slower pace.",
    stops: [
      {
        slug: "luang-prabang-find-the-food-morning-starts-with",
        moment: "Early in the old town",
        why: "Choose something you can eat while it is fresh.",
      },
      {
        slug: "luang-prabang-follow-one-pool-into-the-next",
        moment: "Midmorning at Kuang Si",
        why: "Give each tier a little time before heading back to town.",
      },
      {
        slug: "colour-before-cloth",
        moment: "Afternoon at the Living Crafts Centre",
        why: "Make dye in the booked session and see how it changes the thread.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "samarkand",
    name: "Samarkand",
    country: "uzbekistan",
    regions: ["samarkand"],
    title:
      "A ruler’s observatory, lunch from the kazan and paper made from bark",
    intro:
      "See how three kinds of Samarkand knowledge travel through a working object, from the arc to the pot to the sheet.",
    pace: "Start north of the centre. Get lunch while the batch is available and confirm the mill’s visitor window before leaving.",
    planning:
      "Begin at the observatory and do the museum and trench together. Take a short ride to Ibn Sino Street and arrive early for plov. Arrange a return car for the excursion to Konigil and ask the mill when visitors can see the work. Leave the ancient city sites and Registan for a different day.",
    stops: [
      {
        slug: "samarkand-read-the-arc-under-kuhak-hill",
        moment: "Morning above the Afrasiyab hills",
        why: "Use the model to work out where the surviving arc fits.",
      },
      {
        slug: "samarkand-order-plov-before-the-pot-empties",
        moment: "Early lunch on Ibn Sino Street",
        why: "Try the layers while they are still distinct.",
      },
      {
        slug: "follow-a-sheet-back-to-the-mulberry-branch",
        moment: "Afternoon in Konigil",
        why: "Follow mulberry bark from the pile towards a finished sheet.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "garden-route",
    name: "Garden Route",
    country: "south-africa",
    regions: ["garden-route"],
    title: "A flower bed in George, steam machinery and the Touw River",
    intro:
      "Spend the morning around George and the afternoon at water level on the one short coastal drive to Wilderness.",
    pace: "Monday to Friday makes the museum hours easiest. Ask Ebb-and-Flow about hire and river conditions before leaving George.",
    planning:
      "Walk the garden early, then allow an hour or more with the locomotives before lunch in George. Drive to Wilderness after lunch and leave extra travel time for the N2 works. Set out from Ebb-and-Flow only with the park’s agreement on conditions and the return deadline. If the canoe outing is unavailable, use a short signed day-visitor walk that staff say is open.",
    stops: [
      {
        slug: "garden-route-find-a-flower-built-for-visitors",
        moment: "Early at the foot of the mountains",
        why: "Pick one native plant to look at closely.",
      },
      {
        slug: "garden-route-follow-the-wheels-under-a-steam-engine",
        moment: "Late morning in George",
        why: "Follow the wheels before looking up at the chassis.",
      },
      {
        slug: "wilderness-touw-canoe",
        moment: "Afternoon at Ebb-and-Flow",
        why: "Notice how the trees and river change with the view from the water.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "reunion",
    name: "Réunion",
    country: "france",
    regions: ["reunion"],
    title:
      "Vanilla at Grand Hazier, a working coast and the falls at Sainte-Suzanne",
    intro:
      "Use one corner of northern Réunion to see how land, trade and weather shape different parts of the same town.",
    pace: "Book the vanilla tour first. Leave the two outdoor stops flexible around weather and road access.",
    planning:
      "Take a morning slot at La Vanilleraie if available. Head into Sainte-Suzanne for lunch. Walk the open part of the coast from Bel-Air in the early afternoon and go inland to the Niagara viewing area before the light goes. Reverse the outdoor stops if the weather is better earlier inland. In dangerous rain or swell, keep the indoor tour and leave the exposed stops for a clear day.",
    stops: [
      {
        slug: "sainte-suzanne-follow-reunion-vanilla",
        moment: "Morning at Grand Hazier",
        why: "See what happens to the pods after they are picked.",
      },
      {
        slug: "reunion-follow-the-coast-from-bel-air-light",
        moment: "Afternoon at Bel-Air",
        why: "Follow the shoreline from the public lighthouse grounds.",
      },
      {
        slug: "reunion-watch-niagara-appear-beyond-the-cane",
        moment: "Later inland",
        why: "Stay on land and look for lava rock where the cane ends.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "ashanti-region",
    name: "Ashanti Region",
    country: "ghana",
    regions: ["ashanti-region"],
    title: "A royal room in Kumasi, a print at Ntonso and the looms of Bonwire",
    intro:
      "Read an object at Manhyia, then follow two different textile traditions into the Ashanti Region’s working villages.",
    pace: "Confirm both craft appointments before choosing the day. Do the two villages with one planned car or driver and allow for traffic.",
    planning:
      "Start at the public Manhyia Palace Museum when it opens. Continue to Ntonso for the workshop you have confirmed, breaking for lunch before the journey to Bonwire. Ask ahead whether the looms you will visit will be in use. If the appointments only work in reverse, switch the two craft stops instead of shortening the visit. Keep maker time unhurried.",
    stops: [
      {
        slug: "ashanti-follow-a-royal-object-through-manhyia",
        moment: "Morning in Kumasi",
        why: "Ask about an object that connects the palace to work elsewhere.",
      },
      {
        slug: "ashanti-stamp-an-adinkra-print-at-ntonso",
        moment: "Midday near Ntonso",
        why: "Take time to understand the stamp before printing.",
      },
      {
        slug: "follow-kente-one-strip-at-a-time",
        moment: "Afternoon in Bonwire",
        why: "Follow the edge of a strip towards the finished cloth.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "vorumaa",
    name: "Võrumaa",
    country: "estonia",
    regions: ["vorumaa"],
    title: "Võro words, the shore at Tamula and the smoke saunas of Haanja",
    intro:
      "Start in Võru and follow a local story out into the hills where the materials and methods can still be seen.",
    pace: "Check the museum days and book Mooska first. The afternoon is easier with a planned car transfer.",
    planning:
      "Start at Võrumaa Museum when it opens. Follow the promenade to Roosisaare as far as conditions allow and have lunch in town. Head to Haanja for the agreed farm walk at Mooska. In winter, shorten the shore visit rather than hurry over ice or arrive late to the farm.",
    stops: [
      {
        slug: "vorumaa-read-the-town-in-the-schoolhouse",
        moment: "Morning on Katariina allee",
        why: "Start with the names, maps and language that still shape the town.",
      },
      {
        slug: "vorumaa-follow-the-town-to-the-tamula-bridge",
        moment: "Midday by Lake Tamula",
        why: "Follow the town’s line to the water.",
      },
      {
        slug: "read-a-smoke-sauna-before-the-heat",
        moment: "Afternoon in Haanja",
        why: "Read the preparation and materials in the old timber rooms.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "lofoten",
    name: "Lofoten",
    country: "norway",
    regions: ["lofoten"],
    title: "A winter parish, the cod at SKREI and a harbour between islands",
    intro:
      "Spend a compact day around Kabelvåg and Henningsvær. Read the scale of the fishery in the places that had to accommodate it.",
    pace: "Use the light for the harbour and the indoor museum around it. Check the museum calendar, the road and your bus connections.",
    planning:
      "Begin at the church if daylight and conditions allow, then visit the Otolith at SKREI in late morning. The other three museum venues close in December and January. Take a lunch break in Kabelvåg or Henningsvær and leave the afternoon for the harbour. In midwinter walk the harbour during the light and put SKREI last if the closing time works. Park only in places marked for visitors or use the bus.",
    stops: [
      {
        slug: "lofoten-see-why-a-church-needed-so-many-seats",
        moment: "Morning in Kabelvåg",
        why: "Stand back for the relationship between a village and its big winter church.",
      },
      {
        slug: "the-fish-behind-the-islands",
        moment: "Around midday at SKREI",
        why: "Go into the Otolith and follow one fishery story all the way through.",
      },
      {
        slug: "lofoten-follow-a-harbour-built-between-islands",
        moment: "Daylight in Henningsvær",
        why: "Watch the difference a sheltered channel makes to boat and street.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "takaoka",
    name: "Takaoka",
    country: "japan",
    regions: ["takaoka"],
    title: "A temple in a straight line, merchant walls and a bowl in tin",
    intro:
      "Start with how Takaoka put buildings together, then find out what space does in a mould you help prepare.",
    pace: "Set the afternoon workshop first. The two morning stops are in central Takaoka. The foundry requires a separate transfer.",
    planning:
      "Start at Zuiryūji when it opens. Cross back through the station area for the Yamachōsuji walk and lunch. Leave generous travel time to the outlying Nousaku factory for the reserved casting session. Confirm the ninety-minute format before choosing the day.",
    stops: [
      {
        slug: "takaoka-follow-three-gates-into-a-courtyard",
        moment: "Morning south of the railway",
        why: "Take the side corridor after reading the central approach.",
      },
      {
        slug: "takaoka-find-the-firebreak-in-a-street-wall",
        moment: "Late morning in the old centre",
        why: "Compare two pairs of windows before lunch.",
      },
      {
        slug: "give-sand-the-shape-of-a-tin-bowl",
        moment: "Afternoon at Nousaku",
        why: "Leave time to make the shape in sand.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "bettys-bay",
    name: "Betty’s Bay",
    country: "south-africa",
    regions: ["bettys-bay"],
    title: "A penguin colony, a dune line and the garden below the mountains",
    intro:
      "Stay in one coastal settlement and see the difference between its working shoreline, public beach and mountain plants.",
    pace: "Start with the reserve and fit the dry-sand walk to weather. Allow time for lunch and the botanical garden’s last admission.",
    planning:
      "Go to Stony Point early and spend time on one stretch of the viewing boardwalk. Use signed Main Beach access for a short daytime walk, then have lunch locally. In the afternoon, take one current lower route in Harold Porter garden. In high wind, shorten or drop the beach visit and spend longer among the sheltered garden beds.",
    stops: [
      {
        slug: "bettys-bay-watch-the-penguins-own-the-shore",
        moment: "Morning at Stony Point",
        why: "Look for how birds pass between rock and cover.",
      },
      {
        slug: "bettys-bay-follow-the-dry-side-of-the-dunes",
        moment: "Late morning near Main Beach",
        why: "Read the line of dunes from their open side.",
      },
      {
        slug: "read-the-change-from-coastal-fynbos-to-mountain-shade-above-bettys-bay",
        moment: "Afternoon at Harold Porter",
        why: "Compare the sheltered ground with the exposed coast.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "new-providence",
    name: "Nassau",
    country: "the-bahamas",
    regions: ["new-providence"],
    title: "Limestone, Bahamian art and how Junkanoo gets its shape",
    intro:
      "Spend a daylight day in central Nassau around materials that reveal different parts of the city’s history.",
    pace: "Tuesday through Friday gives the easiest overlap. Confirm the Educulture time and group format before planning around it.",
    planning:
      "Start at the lower end of the Queen’s Staircase. Head west for Villa Doyle and spend time in one exhibition, then break for lunch. Keep the confirmed Educulture tour as the afternoon anchor, or switch the last two stops if the booking is earlier. Use busy streets and arrange transport if you are walking back late.",
    stops: [
      {
        slug: "nassau-see-how-a-carved-passage-changes-the-city",
        moment: "Morning on Elizabeth Avenue",
        why: "Look at the walls around the stairs before climbing.",
      },
      {
        slug: "nassau-pick-a-bahamian-artist-and-go-back",
        moment: "Late morning at Villa Doyle",
        why: "Start with one artist and follow a detail into the next work.",
      },
      {
        slug: "follow-cardboard-toward-bay-street",
        moment: "Afternoon at Educulture",
        why: "See what work goes into a costume before the parade arrives.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "bizerte",
    name: "Bizerte",
    country: "tunisia",
    regions: ["bizerte"],
    title: "An old port, a wetland and clay on the north coast",
    intro:
      "Start in Bizerte, then take the roads west for a marked wetland visit and a reserved pottery session.",
    pace: "Plan it as a driving day. Book the clay session first and check Ichkeul’s open visitor route before leaving.",
    planning:
      "Start at the old harbour in Bizerte. Drive to the park, stay on an open short visitor route and leave time for a lunch break before going farther west. The late stop is the confirmed pottery workshop at Sidi Mechreg. If it is only offered in the morning, start with the booking and visit the park and harbour on the return.",
    stops: [
      {
        slug: "bizerte-read-the-vieux-port-from-the-bridge",
        moment: "Morning in Bizerte",
        why: "Get a view both ways across the basin.",
      },
      {
        slug: "bizerte-read-the-reeds-from-ichkeul-trail",
        moment: "Late morning at Ichkeul",
        why: "Trace the reeds and water without leaving the trail.",
      },
      {
        slug: "let-the-clay-keep-the-fingerprints",
        moment: "Afternoon near Sidi Mechreg",
        why: "Let the maker decide which steps a visitor can try.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "molinos",
    name: "Molinos",
    country: "argentina",
    regions: ["molinos"],
    title: "Adobe walls, a clay oven and the light rooms at Colomé",
    intro:
      "Spend the first part of the day in Molinos and give the booked drive and museum at Colomé their own time.",
    pace: "Build around the museum reservation and road conditions. Avoid the unpaved approach after dark.",
    planning:
      "Start at the church and the old lanes in Molinos. Stop for lunch at Hacienda de Molinos as service opens, then take the reserved afternoon visit at Colomé. Check the road with the estate and bring the museum slot forward if daylight is short. With a morning slot, do the church and lunch on return.",
    stops: [
      {
        slug: "molinos-read-the-thick-walls-at-san-pedro",
        moment: "Morning in Molinos",
        why: "Read the walls and openings from the public route.",
      },
      {
        slug: "molinos-try-a-saltena-pastry-from-an-earthen-oven",
        moment: "Early lunch in the old village",
        why: "Try something from the clay oven.",
      },
      {
        slug: "colome-james-turrell-light",
        moment: "Afternoon at Colomé",
        why: "Give the light rooms time after the drive.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "sao-lourenco",
    name: "São Lourenço",
    country: "brazil",
    regions: ["sao-lourenco"],
    title: "A train to Soledade, bread with coffee and the spring pavilions",
    intro:
      "Stay in the water towns of southern Minas for a railway return, a local snack and time in the spring park.",
    pace: "Build around a confirmed departure from São Lourenço. Keep the two city stops flexible.",
    planning:
      "Take a morning train that returns before lunch. Have lunch in town and leave time for pão de queijo and coffee. Go to Parque das Águas well before closing and follow two open pavilions. With an afternoon service, do the park and café before boarding. The train and park have separate admissions.",
    stops: [
      {
        slug: "sao-lourenco-go-by-steam-into-the-mantiqueira",
        moment: "Morning at the station",
        why: "See how the railway leaves the town and follows the valley.",
      },
      {
        slug: "sao-lourenco-order-cheese-bread-with-the-coffee",
        moment: "Midday in town",
        why: "Try the cheese bread while it is warm.",
      },
      {
        slug: "walk-between-the-mineral-water-pavilions-in-sao-lourenco",
        moment: "Afternoon at Parque das Águas",
        why: "Give two open springs time to show their different settings.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "kingston",
    name: "Kingston",
    country: "jamaica",
    regions: ["kingston"],
    title: "Hope Gardens, a Devon House patty and the rooms of Tuff Gong",
    intro:
      "Give Kingston a quiet start, a local lunch and a closer look at how its music is recorded.",
    pace: "Book Tuff Gong first. Use arranged daytime transport, especially between the Hope Road area and Marcus Garvey Drive.",
    planning:
      "Start at Hope Gardens while it is cooler and stop at Devon House Bakery for lunch. Use a door-to-door transfer for the confirmed Tuff Gong session at 220 Marcus Garvey Drive. Check current area advisories and avoid unrelated walks in areas your local host advises against. If only a morning studio tour is available, reverse the plan and go to the garden before it closes.",
    stops: [
      {
        slug: "kingston-walk-a-green-place-on-old-hope-road",
        moment: "Morning at Hope Gardens",
        why: "Start with the view from the main garden and walk along the shade.",
      },
      {
        slug: "kingston-break-through-the-crust-of-a-patty",
        moment: "Lunch at Devon House",
        why: "Ask which patty has come out warm.",
      },
      {
        slug: "follow-a-record-from-room-to-groove-in-kingston",
        moment: "Afternoon at Tuff Gong",
        why: "Follow one piece of equipment from recording to pressing.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "sao-tome",
    name: "São Tomé",
    country: "sao-tome-and-principe",
    regions: ["sao-tome"],
    title: "A fort above the bay, the living waterfront and cacao in the city",
    intro:
      "See how the city relates to the sea and finish with a booked visit that follows a local product inside a working factory.",
    pace: "Try a weekday with the museum open. Confirm the chocolate visit first and leave time for the waterfront’s current access.",
    planning:
      "Start at the fort and choose one museum room to spend time in. Use a confirmed open stretch of the central Marginal, and have lunch in town before the Cloçon Téla appointment. If there are closures on the shore, use a short transfer and keep the time for the museum and booked factory visit.",
    stops: [
      {
        slug: "sao-tome-read-a-defence-from-the-museum-court",
        moment: "Morning at the fort",
        why: "Pick one object and ask about its place in the city’s history.",
      },
      {
        slug: "sao-tome-follow-the-bay-from-the-public-marginal",
        moment: "Midday beside Ana Chaves Bay",
        why: "Read the curve of the harbour from a safe public path.",
      },
      {
        slug: "taste-the-distance-from-pod-to-bar",
        moment: "Afternoon at the chocolate factory",
        why: "Use the public tasting to follow cacao through different stages.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "lafayette-louisiana",
    name: "Lafayette",
    country: "united-states",
    regions: ["lafayette-louisiana"],
    title: "Boudin for breakfast, timber houses at noon and a Sunday dance",
    intro:
      "Follow three ordinary ways Acadiana holds on to a place: food, building and a room full of dancers.",
    pace: "Choose a Sunday with a named Bal du Dimanche. Start downtown and allow a short drive or ride to Vermilionville.",
    planning:
      "Go to The French Press downtown for an early brunch. Use the late morning for Vermilionville’s public buildings, with time for the Maison Broussard yard. Have a light break if you need one before the 13:00 dance. Confirm the museum and music admission arrangements separately.",
    stops: [
      {
        slug: "lafayette-break-a-boudin-biscuit-downtown",
        moment: "Start with boudin",
        why: "Try the biscuit before the brunch queue grows.",
      },
      {
        slug: "lafayette-read-the-joins-at-vermilionville",
        moment: "Midday at the houses",
        why: "Visit the timber buildings while their public interiors are open.",
      },
      {
        slug: "let-the-band-open-the-dance-floor",
        moment: "Afternoon on the dance floor",
        why: "Listen first and take your cues from the regular dancers.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "baku",
    name: "Baku",
    country: "azerbaijan",
    regions: ["baku"],
    title: "Carpet borders, the city on a slope and a night of mugham",
    intro:
      "Read Baku in close-up, at the scale of its bay, and inside a room where musicians take a melody somewhere unexpected.",
    pace: "Choose a current public mugham performance first. Then confirm that the carpet museum and funicular operate that day.",
    planning:
      "Start in the carpet museum near the boulevard. Have lunch in town before taking the funicular when service resumes. Check the exact venue on the event ticket. If you are attending at the International Mugham Center, return to the boulevard with time to spare. Leave a separate transfer for performances elsewhere.",
    stops: [
      {
        slug: "baku-follow-a-carpet-to-its-edges",
        moment: "Morning inside the carpet museum",
        why: "Trace the border of one piece before seeing the rest.",
      },
      {
        slug: "baku-ride-the-grade-above-the-boulevard",
        moment: "Afternoon above the bay",
        why: "Use the funicular and a public viewpoint while there is daylight.",
      },
      {
        slug: "listen-for-the-turn-inside-mugham",
        moment: "Evening with a live ensemble",
        why: "Choose a ticketed performance and listen for the handover between instruments.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "kopavogur",
    name: "Kópavogur",
    country: "iceland",
    regions: ["kopavogur"],
    title:
      "Geology in town, a coastal turn and warm water at the end of Kársnes",
    intro:
      "Begin indoors with the island’s geology, walk the shore in daylight and leave a warm-water pause for after the path.",
    pace: "Reserve Sky Lagoon first. Use a Saturday late morning or a weekday when the Natural History Museum is open.",
    planning:
      "Start at the Natural History Museum and have lunch before heading west to Kársnes. If daylight is short, take an out-and-back on the public path and use a short transfer to the lagoon. Confirm age, booking and changing arrangements before buying the lagoon pass.",
    stops: [
      {
        slug: "kopavogur-read-an-island-in-rock",
        moment: "Morning at the museum",
        why: "Take one geological detail out into the rest of the day.",
      },
      {
        slug: "kopavogur-follow-the-karsnes-shore",
        moment: "Afternoon on the coast",
        why: "Find the change of view where the peninsula turns.",
      },
      {
        slug: "kopavogur-sky-lagoon",
        moment: "Late afternoon in warm water",
        why: "Give yourself time to sit with the horizon.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "los-rios",
    name: "Coñaripe",
    country: "chile",
    regions: ["los-rios"],
    title:
      "Lake Calafquén, a family-led stop in Pucura and warm water in the ravine",
    intro:
      "Use Coñaripe as a base for three different ways to understand the lake country: a walk, a hosted story and geothermal water.",
    pace: "Book the pools and confirm the Pucura visit before setting off. Arrange a driver or use your own vehicle.",
    planning:
      "Start on the public lakeshore in Coñaripe. Drive west for the confirmed family visit in Pucura and have lunch there if offered. Return through town for a timed entry at Termas Martini, formerly Termas Geométricas. Eat before the drive if the restaurant is still closed. Allow extra daylight for the unpaved approach and check the pools operator’s road guidance after rain or snow.",
    stops: [
      {
        slug: "conaripe-follow-calafquen-from-the-town-shore",
        moment: "Morning by the lake",
        why: "Walk an open public section and look across Calafquén.",
      },
      {
        slug: "conaripe-hear-the-hosts-tell-pucuras-story",
        moment: "Midday in Pucura",
        why: "Use the visit and food the hosts confirm.",
      },
      {
        slug: "conaripe-termas-geometricas",
        moment: "Afternoon at the thermal pools",
        why: "Follow the operator’s road and admission instructions.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "sao-vicente",
    name: "Mindelo",
    country: "cabo-verde",
    regions: ["sao-vicente"],
    title:
      "The produce hall, a harbour museum and live music at a Mindelo table",
    intro:
      "Let an ordinary market, one maritime story and a real evening bill show you different parts of Mindelo.",
    pace: "Choose an evening with live music and confirm that the Museu do Mar opens that day. A weekday gives the broadest window.",
    planning:
      "Start on Rua Lisboa while produce traders are in place, then have lunch in the centre. Visit the Museu do Mar on the waterfront before the posted closing time. On Saturdays, visit the museum before lunch. Reserve the evening table if required and go by the actual music programme.",
    stops: [
      {
        slug: "mindelo-read-the-island-by-the-market-counter",
        moment: "Morning in the produce hall",
        why: "Ask where one ingredient arrived from.",
      },
      {
        slug: "mindelo-read-the-port-in-the-museum-of-the-sea",
        moment: "Early afternoon beside the harbour",
        why: "Find one maritime object and its job.",
      },
      {
        slug: "let-the-room-introduce-mindelo",
        moment: "Evening in a live-music room",
        why: "Follow the night’s public programme rather than expecting one genre.",
      },
    ],
    publishedOn: "2026-12-04",
  },
  {
    slug: "island-wide",
    name: "Barbados",
    country: "barbados",
    regions: ["island-wide"],
    title:
      "The Garrison, a south-coast walk and the first fish plates at Oistins",
    intro:
      "Follow a Friday from a historic courtyard to a public shoreline and finish at the food stalls of a fishing town.",
    pace: "Choose a Friday when the museum is open. Leave time for the south-coast road and arrange your evening return.",
    planning:
      "Start at the Barbados Museum in the Garrison and break for lunch. Walk an open section of the boardwalk from Hastings while there is daylight. Take local transport or an arranged ride to Oistins in time for dinner. If a public road-tennis event is actually listed, allow separate time for it.",
    stops: [
      {
        slug: "barbados-read-a-prison-yard-at-the-garrison",
        moment: "Morning at the Garrison",
        why: "Read one story inside the museum before returning to the courtyard.",
      },
      {
        slug: "barbados-follow-the-south-coast-at-hastings",
        moment: "Afternoon beside the sea",
        why: "Use the open path and look back at the coastline.",
      },
      {
        slug: "barbados-ask-what-is-on-the-grill-at-oistins",
        moment: "Evening at Bay Gardens",
        why: "Ask what is available on the grill before you order.",
      },
    ],
    publishedOn: "2026-12-04",
  },
];
