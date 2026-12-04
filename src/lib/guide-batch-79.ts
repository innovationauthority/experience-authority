import type { GuideReview, PublicExperience } from "./catalog";
import { guideImage } from "./media";

type LocalGuide = Omit<
  PublicExperience,
  "id" | "status" | "demo" | "image" | "imageAlt" | "guideReview"
> & {
  guideReview: Pick<
    GuideReview,
    "scope" | "accessUrl" | "sources" | "reviewBy"
  >;
};

const records: LocalGuide[] = [
  // Additional reviewed destination guides.
  {
    slug: "toronto-taste-peameal-at-the-south-market",
    field: "taste",
    title: "Taste a peameal sandwich at Toronto’s South Market",
    place: "Toronto, St. Lawrence South Market",
    summary:
      "Try the crust and centre of a hot peameal sandwich, then look around the market that makes it an ordinary Toronto lunch.",
    kernel:
      "Order at Carousel Bakery on the upper level. Try the edge of the peameal bacon, then a bite where the roll has caught the juices. Step away from the queue while you eat. When you are done, follow the aisles and see what else people are taking home.",
    rootedness:
      "Carousel is a long-running counter at St. Lawrence Market. The sandwich puts a local pork preparation into a lunch that can be eaten between errands.",
    shift:
      "Notice what happens when the same ingredient is both a household food and a market lunch.",
    humanReturn:
      "Leave time to find one other thing you would buy here if you were cooking dinner.",
    responsibility:
      "The sandwich contains pork. Ask at the counter about ingredients and cross-contact. Keep room for shoppers around queues and counters.",
    evidence:
      "The public market lists the vendor, location and signature sandwich. The photograph shows the Carousel sandwich. EA has not assessed food or service on site.",
    duration: "Allow 30 to 45 minutes, with extra time at lunch.",
    participation: "Walk-up order at the market counter.",
    access:
      "Find Carousel on the South Market upper level at stall 42. The market normally closes on Mondays. Check separate holiday hours and allow for a queue.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://www.stlawrencemarket.com/vendors/vendor_detail/56",
      sources: [
        {
          title: "St. Lawrence Market vendor directory",
          url: "https://www.stlawrencemarket.com/vendors/vendor_detail/56",
          note: "Names the dish and the location on the upper level.",
        },
        {
          title: "St. Lawrence Market opening hours",
          url: "https://www.stlawrencemarket.com/pages/hours_parking/",
          note: "Separates South Market and Saturday Farmers Market hours and gives holiday exceptions.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Canada",
    countrySlug: "canada",
    regionSlug: "toronto",
  },
  {
    slug: "portland-rise-from-the-waterfront-in-a-tram",
    field: "move",
    title: "Rise from Portland’s waterfront in a working tram",
    place: "Portland, South Waterfront and Marquam Hill",
    summary:
      "Take the same aerial connection as hospital staff and patients. Watch the route change from riverfront blocks to a wooded hillside.",
    kernel:
      "Board at the lower terminal and use the first stretch to look back towards the river. As the cabin climbs, find the streets that stop making sense as a regular grid. Up top, make room for passengers. Look back downhill from the public station area before the return.",
    rootedness:
      "Portland’s aerial tram joins a hospital district on Marquam Hill with the South Waterfront. It is part of an everyday journey for workers, visitors and patients moving between campuses.",
    shift:
      "See what public transport can do when two sites are close on a map and far apart in elevation.",
    humanReturn:
      "Spot a journey you take at home where height matters more than distance.",
    responsibility:
      "The cabins serve a working hospital. Keep entry and exit clear and follow the staff’s directions. Check service disruptions before travelling.",
    evidence:
      "The city and the tram publish the route, public fare and terminal details. The photograph records the actual view from a cabin.",
    duration: "Allow 30 to 45 minutes for both directions and boarding.",
    participation: "Public transport round trip.",
    access:
      "Use the lower terminal in South Waterfront. Buy the same-day round trip online or by card at a terminal. Regular service runs Monday through Saturday, with holiday closures.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.portland.gov/transportation/portland-aerial-tram",
      sources: [
        {
          title: "Portland Bureau of Transportation",
          url: "https://www.portland.gov/transportation/portland-aerial-tram",
          note: "Public route, normal operating days and hours.",
        },
        {
          title: "Portland Aerial Tram fares",
          url: "https://www.gobytram.com/fare",
          note: "Same-day round trip, payment and fare conditions.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "portland",
  },
  {
    slug: "portland-slow-your-step-in-the-tea-garden",
    field: "restore",
    title: "Slow your step beside Portland’s Japanese tea garden",
    place: "Portland, Washington Park",
    summary:
      "Follow the stepping stones with your eye and see how a garden path can change your pace before you reach a door.",
    kernel:
      "Take an ordinary garden ticket and find the tea garden on the map. Notice the turn of the stone path and how little of the tea house can be seen at first. Stand out of the way and follow the arrangement without stepping into planted or roped areas. Compare that sense of approach with the openness elsewhere in the garden.",
    rootedness:
      "The Portland Japanese Garden describes this setting as a roji, a garden that helps mark the transition into a tea gathering. Its stones and lanterns give the approach a rhythm of its own.",
    shift:
      "Notice that a path can prepare a person for a room before they enter it.",
    humanReturn: "Choose a slower route back through the rest of the garden.",
    responsibility:
      "Stay on the visitor path. The tea house interior and particular demonstrations have separate access. Check the garden’s accessibility map and current paths. Wet stone and gradients can affect footings.",
    evidence:
      "The public garden identifies the tea garden, paths and tea house. The photograph shows this garden. EA has not taken part in a tea ceremony there.",
    duration: "Allow 60 to 90 minutes for the garden and time at this stop.",
    participation: "Self-guided visit with a garden ticket.",
    access:
      "Use the garden’s current hours and ticketing information before going to Washington Park. Check last admission and reserve in advance if your day depends on a particular entry.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://japanesegarden.org/",
      sources: [
        {
          title: "Portland Japanese Garden visitor information",
          url: "https://japanesegarden.org/",
          note: "Current entry hours and ticketing links.",
        },
        {
          title: "Portland Japanese Garden tea garden",
          url: "https://japanesegarden.org/garden-spaces/tea-garden/",
          note: "The tea garden’s physical setting and relationship to tea ceremony.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "portland",
  },
  {
    slug: "nagoya-watch-a-loom-at-toyotas-old-mill",
    field: "learn",
    title: "Follow a moving thread through Toyota’s old mill",
    place: "Nagoya, Toyota Commemorative Museum",
    summary:
      "Go to the textile hall first. See how a mechanism can bring order to a row of threads, one repeated movement at a time.",
    kernel:
      "Find a loom in the textile hall and ask which machines have a demonstration during your visit. Watch the thread rather than the person operating the loom. See if you can tell what must move before the next row is made. Then look for the way the original building holds the equipment.",
    rootedness:
      "The museum occupies an early Toyota Group plant in Nagoya. Spinning and weaving machinery preserve the industrial history that came before its cars.",
    shift:
      "Give a familiar company a second starting point, with cloth rather than a vehicle.",
    humanReturn:
      "Remember one small motion you could describe to someone who has never seen a loom.",
    responsibility:
      "Demonstrations and operating equipment depend on the posted schedule and staff. Observe from the designated area and follow instructions around the machines.",
    evidence:
      "The museum documents the original plant, the textile machinery and the demo programme. The image shows the actual textile hall.",
    duration: "Allow 75 to 100 minutes focused on textiles.",
    participation: "Workings of machines observed from the public floor.",
    access:
      "Buy a museum ticket and use its published demo timetable. Normal opening is 09:30 to 17:00, with last admission at 16:30 and regular Monday and year-end exceptions.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.tcmit.org/english/",
      sources: [
        {
          title: "Toyota Commemorative Museum",
          url: "https://www.tcmit.org/english/",
          note: "Admission, location and published demonstration timetable.",
        },
        {
          title: "Textile Machinery Pavilion",
          url: "https://www.tcmit.org/english/research/textile",
          note: "Original mill structure and the sequence of spinning and weaving machinery.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "nagoya",
  },
  {
    slug: "nagoya-eat-hitsumabushi-three-ways",
    field: "taste",
    title: "Eat Nagoya’s grilled eel three ways from one bowl",
    place: "Nagoya, Atsuta Horaiken Jinguten",
    summary:
      "Begin with eel and rice alone, then change the next serving with condiments and the next with broth.",
    kernel:
      "Serve a little from the wooden tub into the smaller bowl. Try the eel and rice plain first. Add condiments to the second portion, and use the broth on the third. Keep the final portion for the version you most enjoyed. Give the sequence a little time so heat and texture can change.",
    rootedness:
      "Hitsumabushi is associated with Nagoya. Atsuta Horaiken’s Jinguten branch serves the dish in Atsuta, where the small servings turn one order into a comparison.",
    shift:
      "Try different ways of eating a dish before settling on a favourite.",
    humanReturn:
      "Notice which part of the eel still holds its own after you add broth.",
    responsibility:
      "Ask about ingredients and cross-contact if needed. The kitchen uses eel and seasoned condiments. Check the branch’s current access, queues and service before committing to a tight connection.",
    evidence:
      "The restaurant documents the branch, dish and recommended servings. The photograph shows hitsumabushi in Nagoya and is used to illustrate the meal. EA has not verified the photographed restaurant.",
    duration: "Allow about an hour, plus any wait for a table.",
    participation: "Order a dish and serve small portions at the table.",
    access:
      "Use Jinguten at 2-10-26 Jingu and check its split lunch and dinner service. It normally closes Tuesdays and the second and fourth Mondays. Verify exceptions and queue arrangements before going.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://www.houraiken.com/sp/english/access.html",
      sources: [
        {
          title: "Atsuta Horaiken branch information",
          url: "https://www.houraiken.com/sp/english/access.html",
          note: "Separates Jinguten from the main restaurant and lists entry windows and closing days.",
        },
        {
          title: "Atsuta Horaiken, hitsumabushi",
          url: "https://www.houraiken.com/sp/english/",
          note: "Restaurant’s description of its Nagoya speciality and ways to serve it.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "nagoya",
  },
  {
    slug: "koyasan-follow-the-stones-at-banryutei",
    field: "witness",
    title: "Follow the stones in Kōyasan’s Banryūtei garden",
    place: "Koyasan, Kongōbu-ji",
    summary:
      "Use the edge of the veranda to see how carefully placed stones become a scene in the main temple’s garden.",
    kernel:
      "Start from the permitted indoor view and look for the largest grouping in the gravel. Shift to another place on the visitor route and see which stone disappears first. If the temple’s description helps you see its two dragons, follow their outline across the white ground. Give the rest of the complex time on your own terms.",
    rootedness:
      "Banryūtei is a rock garden at Kongōbu-ji, the main temple of Kōyasan Shingon Buddhism. The temple explains its design through the image of dragons appearing in clouds.",
    shift:
      "See how much a small shift in your point of view changes the garden.",
    humanReturn:
      "Carry some of that attention into the quieter places on your walk.",
    responsibility:
      "This is a working temple. Observe rules on shoes, photography, quiet and access. Stay on the designated route and check access needs directly before entering.",
    evidence:
      "The temple identifies Banryūtei in its visitor guide and explains the arrangement. The photograph shows the actual rock garden.",
    duration: "Allow 45 to 60 minutes for the public temple route.",
    participation: "Walk-up public temple visit with paid admission.",
    access:
      "Check Kongōbu-ji’s opening hours, last admission and service notices. Allow for temple rooms to have separate access rules.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.koyasan.or.jp/sp/en/kongobuji/jinai.html",
      sources: [
        {
          title: "Kōyasan, Kongōbu-ji temple guide",
          url: "https://www.koyasan.or.jp/sp/en/kongobuji/jinai.html",
          note: "Identifies the garden and explains its stones.",
        },
        {
          title: "Kōyasan Shingon Sect visitor guidance",
          url: "https://www.koyasan.or.jp/en/guidance/",
          note: "Applies local worship and visitor rules to temple grounds.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "koyasan",
  },
  {
    slug: "koyasan-walk-okunoin-before-the-last-bridge",
    field: "nature",
    title: "Walk to the sacred boundary of Kōyasan’s Okunoin",
    place: "Koyasan, Okunoin approach",
    summary:
      "Follow the cedar-lined approach and notice how the path asks you to leave different kinds of attention at each bridge.",
    kernel:
      "Begin at Ichinohashi if you want the longer approach. Keep to the path through the cedars and pay attention to the sound of your steps where the stone changes. At Gobyōbashi, pause and read the local rules before continuing. Give other people room to pass or pray, and turn back if the paths are becoming dark or slippery.",
    rootedness:
      "The cemetery approach leads to the mausoleum of Kōbō Daishi. The bridges mark changes in the character of the walk, with stricter observances beyond Gobyōbashi.",
    shift: "Let the place show you where looking becomes a responsibility.",
    humanReturn:
      "Take one recollection of the walk with you without reaching for a camera.",
    responsibility:
      "Observe the photography ban beyond Gobyōbashi. Avoid photographing worshippers or treating memorials as props. Use the marked path, and shorten the walk if weather or daylight make it difficult.",
    evidence:
      "The temple and local visitor guide document the approach and the sacred boundary. The photograph depicts a stone bridge along the earlier wooded approach.",
    duration: "Allow 75 to 110 minutes for the longer approach and return.",
    participation: "Self-guided walk on the public approach.",
    access:
      "Use the published access map and check local guidance for temple areas. If travelling by bus, check the last connection before walking in.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.koyasan.or.jp/en/guidance/",
      sources: [
        {
          title: "Kōyasan Shingon Sect visitor guidance",
          url: "https://www.koyasan.or.jp/en/guidance/",
          note: "Worship requirements and restrictions in designated sacred areas.",
        },
        {
          title: "Visit Koyasan visitor rules",
          url: "https://koyasan.net/discover-koyasan/sightseeing/general-rules/",
          note: "Spells out the conduct and photographic boundaries at Gobyōbashi.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "koyasan",
  },
  {
    slug: "salzburg-look-from-the-cathedral-loft",
    field: "witness",
    title: "Look down the length of Salzburg Cathedral from the organ loft",
    place: "Salzburg, DomQuartier",
    summary:
      "Start in the old state rooms. At the cathedral’s organ loft, see how one high point changes the space below.",
    kernel:
      "From the loft, send your eye along the nave. Look for the repeated openings on either side, then see where the central dome breaks their rhythm. When you get back outside, see if you can place the route you took among the surrounding squares.",
    rootedness:
      "The DomQuartier connects former rooms of the prince-archbishops with the cathedral and other sites in the old centre. The high view follows that built connection.",
    shift: "Read the same cathedral in terms of height as well as length.",
    humanReturn:
      "Pick another room on the route and notice how it directs your eye.",
    responsibility:
      "The cathedral is a place of worship. The loft closes for Music at Noon, some services and other events. The operator publishes partial access and current closure information.",
    evidence:
      "DomQuartier documents its circuit and the view from the organ gallery. The photograph shows cathedral organ pipes rather than the view from the loft.",
    duration: "Allow at least 90 minutes for the circuit.",
    participation: "Public museum circuit with paid admission.",
    access:
      "Enter through the Alte Residenz from Residenzplatz. Check the loft’s access notices before buying the ticket. Reserve enough time for the rest of the circuit if the loft is closed.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.domquartier.at/en/visit/ticket-prices-hours/",
      sources: [
        {
          title: "DomQuartier tickets and hours",
          url: "https://www.domquartier.at/en/visit/ticket-prices-hours/",
          note: "Latest published hours, duration and loft closure conditions.",
        },
        {
          title: "DomQuartier route",
          url: "https://www.domquartier.at/en/tour/",
          note: "Explains the connection between the state rooms and the cathedral loft.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Austria",
    countrySlug: "austria",
    regionSlug: "salzburg",
  },
  {
    slug: "salzburg-follow-beer-from-brewhouse-to-bottle",
    field: "learn",
    title: "Follow beer from the brewhouse towards the bottle in Salzburg",
    place: "Salzburg, Stiegl-Brauwelt, Maxglan",
    summary:
      "Compare the space used for making beer with the equipment needed to put the same product in a row of bottles.",
    kernel:
      "On the brewery tour, ask where making beer ends and packaging begins. Look at a machine’s repeated motion or ask the guide to explain it if the line is stopped. In the museum, look for a historic filler you can compare with today’s process.",
    rootedness:
      "Brauwelt keeps older brewery machinery at the Salzburg site while sharing parts of the working production area on guided tours. The two parts make manufacturing decisions visible.",
    shift:
      "See that brewing and bottling pose different problems even inside one brewery.",
    humanReturn:
      "Leave with one part of the production process you can explain.",
    responsibility:
      "The operator says the production route is not fully accessible. Ask about stairs, age conditions and alcohol-free options before booking. Working machinery may be stopped.",
    evidence:
      "Stiegl distinguishes the booked production visit from the self-guided museum. The photograph shows a historic filler in the exhibition.",
    duration: "Allow around two hours including check-in.",
    participation: "Guided public brewery tour with a tasting option.",
    access:
      "Book the Brewery Tour with production access. The provider normally lists English at 13:00. Check the specific departure and likely operation of the line.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.brauwelt.at/brewery-tour/",
      sources: [
        {
          title: "Stiegl guided brewery visit",
          url: "https://www.brauwelt.at/brewery-tour/",
          note: "Production visit scope and public English departure.",
        },
        {
          title: "Stiegl visit questions",
          url: "https://www.brauwelt.at/en/faqs/",
          note: "Booking details, accessibility and operator conditions.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Austria",
    countrySlug: "austria",
    regionSlug: "salzburg",
  },
  {
    slug: "brno-read-the-arches-in-the-water-tanks",
    field: "learn",
    title: "Look for the weight in Brno’s underground brick water tanks",
    place: "Brno, Žlutý kopec",
    summary:
      "Stand inside the 1894 reservoir and see how a grid of arches had to work out of sight of the city it served.",
    kernel:
      "Once your eyes adjust, pick a pillar and follow its brickwork into the vault. Shift so that one line breaks and another closes. Compare the room with the tanks built in 1874 and 1917. See what the material and spacing can tell you before returning to daylight.",
    rootedness:
      "The Yellow Hill reservoirs were part of Brno’s water infrastructure. The three chambers put several stages of city engineering under the same hill.",
    shift:
      "See an underground public utility on the scale at which it had to work.",
    humanReturn:
      "Find a detail you would have missed if the tank were still doing its job.",
    responsibility:
      "Check the operator’s access notices for the underground route and current lift operation. It can be cool and dim. Any concert or special event has its own admission.",
    evidence:
      "The operator identifies the three tanks and the visit formats. The photograph shows the 1894 chamber.",
    duration: "Allow 60 to 75 minutes.",
    participation:
      "Self-guided admission, with separately reserved guided tours.",
    access:
      "Use the Yellow Hill public tickets page. Normal hours are Tuesday through Sunday from 10:00, with last entry an hour before closing. Guided visits require advance reservation.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://vodojemybrno.cz/en/tickets/",
      sources: [
        {
          title: "Yellow Hill ticket and entry information",
          url: "https://vodojemybrno.cz/en/tickets/",
          note: "Walk-up and guided access, last entry and temporary changes.",
        },
        {
          title: "Brno’s Yellow Hill Water Tanks",
          url: "https://vodojemybrno.cz/en/",
          note: "Description and dates of the three reservoirs.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Czechia",
    countrySlug: "czechia",
    regionSlug: "brno",
  },
  {
    slug: "brno-find-the-sky-inside-kravi-hora",
    field: "witness",
    title: "Spend part of an evening under Brno’s planetarium dome",
    place: "Brno, Kraví hora",
    summary:
      "Pick a specific public programme on Cow Hill and see how a shared room helps you find a point in the sky.",
    kernel:
      "Reserve a programme that fits your language and age group. In the dome, choose a point you can keep track of while the projection turns. On the way outside, give your eyes a moment to adjust and see what the weather actually lets you find.",
    rootedness:
      "Brno’s public observatory and planetarium sit among the green spaces of Kraví hora. A visit gives you a different sense of that hill depending on whether you look towards the city or away into the projected sky.",
    shift: "See what orientation feels like before you get to real darkness.",
    humanReturn:
      "Leave with one part of the evening sky you would try to recognise again.",
    responsibility:
      "Read each event description for age, language and conditions. Dark or moving images may not suit every visitor. Outdoor telescope viewing is a separate, weather-dependent activity.",
    evidence:
      "The observatory publishes dated public programmes and ticket links. The photograph shows older domes on the site, viewed from outside.",
    duration: "Use the programme duration and allow time for check-in.",
    participation: "Ticketed public planetarium show.",
    access:
      "Choose a specific event through the official programme. Confirm language and arrival time before purchasing, including on weekends.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.hvezdarna.cz/en/",
      sources: [
        {
          title: "Brno Observatory and Planetarium",
          url: "https://www.hvezdarna.cz/en/",
          note: "Public event programme and ticket links.",
        },
        {
          title: "Brno Observatory programme",
          url: "https://www.hvezdarna.cz/?type=program",
          note: "Event details and opening times available by date.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Czechia",
    countrySlug: "czechia",
    regionSlug: "brno",
  },
  {
    slug: "linz-ride-line-50-up-postlingberg",
    field: "move",
    title: "Ride Linz’s line 50 from the square to the hill",
    place: "Linz, Hauptplatz to Pöstlingberg",
    summary:
      "Take an ordinary uphill tram and watch how a city line leaves the street grid and climbs towards a viewpoint.",
    kernel:
      "Board at Hauptplatz and choose a window if there is an available one. Watch how gradually streets give way to a hillside. At the top, use the public paths and check the return before you linger for the view. On the descent, look for the bend where Linz starts to feel like a river city again.",
    rootedness:
      "The Pöstlingbergbahn climbs from the centre of Linz to the hill that looks down over the Danube. Visitors use line 50 alongside passengers going about an ordinary day.",
    shift:
      "Let the gradient explain why this tram route looks so different from a line across town.",
    humanReturn:
      "Find the point where seeing the river helps you orient again.",
    responsibility:
      "Check the operator’s current service, ticket and boarding conditions. The paths around the upper stop have gradients and may be slippery in winter.",
    evidence:
      "Linz AG publishes the service and fares. Linz Tourism identifies the route and hillside setting. The photograph shows a tram interior on the line.",
    duration: "Allow about an hour for both journeys and time outside.",
    participation: "Round trip on public tram line 50.",
    access:
      "Start at Hauptplatz, use a tram ticket valid for the Pöstlingbergbahn, and check the current timetable and any diversions.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.linzag.at/portal/de/privatkunden/freizeit/poestlingbergbahn/poestlingbergbahn_englisch",
      sources: [
        {
          title: "Linz AG line 50 information",
          url: "https://www.linzag.at/portal/de/privatkunden/freizeit/poestlingbergbahn/poestlingbergbahn_englisch",
          note: "Operating windows and the fare for the hill route.",
        },
        {
          title: "Linz Tourism Pöstlingberg tram",
          url: "https://www.linztourismus.at/en/leisure/discover-linz/activities/round-tours/poestlingbergbahn",
          note: "Public route from the centre and hillside context.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Austria",
    countrySlug: "austria",
    regionSlug: "linz",
  },
  {
    slug: "linz-find-two-ways-of-seeing-the-body-at-lentos",
    field: "witness",
    title: "Compare two ways of seeing a body at Lentos in Linz",
    place: "Linz, Lentos Kunstmuseum",
    summary:
      "Take one question into the collection beside the Danube. Where does a figure feel observed, and where does it show you how it feels from within?",
    kernel:
      "Choose one figure in the current collection. Find another in a different medium whose outline or posture makes you look again. Let the differences do the work before you consult the labels. If one room is closed, follow the comparison using an installation or photograph in the rooms you can enter.",
    rootedness:
      "The Lentos permanent collection was recast in 2026. Its mix of Austrian and international modern and contemporary work gives room to compare depictions made in different periods and media.",
    shift: "Notice when you stop reading a picture mainly as a likeness.",
    humanReturn:
      "Describe the difference between your two choices before leaving the gallery.",
    responsibility:
      "Check what is actually on view. Observe rules for photography and temporary exhibitions, and consult the museum’s barrier-free access information.",
    evidence:
      "Lentos publishes its current collection remit and opening hours. The photograph identifies the riverside museum after dark and depicts no artwork.",
    duration: "Allow 60 to 90 minutes.",
    participation: "Self-guided paid gallery visit.",
    access:
      "Use the museum’s visitor information for tickets and latest hours. The museum normally closes Mondays. Check current gallery access on arrival.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.lentos.at/en/exhibitions/the-collection",
      sources: [
        {
          title: "Lentos current collection",
          url: "https://www.lentos.at/en/exhibitions/the-collection",
          note: "New collection presentation, range of artists and published hours.",
        },
        {
          title: "Lentos museum information",
          url: "https://www.lentos.at/en/museum/sammlung",
          note: "Collection scope and visitor links.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Austria",
    countrySlug: "austria",
    regionSlug: "linz",
  },
  {
    slug: "aachen-stand-inside-the-palace-chapel",
    field: "witness",
    title: "Find the octagon inside Aachen’s cathedral",
    place: "Aachen, Aachen Cathedral",
    summary:
      "Stand beneath the octagon, then let the upper arches tell you how much of the room was designed to be seen from above.",
    kernel:
      "Follow the public route into the octagon. As space allows, pause long enough to count around the enclosure and find where the upper openings line up with the supports below. If you have booked the guided route, compare that view with what you see from the upper level. Let a service or prayer take precedence over a closer look.",
    rootedness:
      "The cathedral preserves the octagonal core of Charlemagne’s chapel, built over a site with a long history of Roman baths. Its upper level was part of the arrangement of a palace church.",
    shift:
      "Pick out an early structure inside a building that has continued to grow and change.",
    humanReturn:
      "Carry one architectural detail to the square and see if its outline matches what you imagined inside.",
    responsibility:
      "Follow the cathedral’s rules on quiet, worship and photography. Observe staff directions. The choir and upper level are part of guided access only.",
    evidence:
      "The cathedral publishes the ordinary entrance route, tour scope and current church rules. The photograph shows the chapel during normal visitor activity.",
    duration:
      "Allow 30 to 45 minutes for basic entry and more for a separate guided tour.",
    participation:
      "Public cathedral access around services, with optional paid guided entry.",
    access:
      "Check the cathedral’s hours for that week. Use the public entrance for basic access. Book through the cathedral information office if you want the guided option.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.aachenerdom.de/en/a-place-to-visit/",
      sources: [
        {
          title: "Aachen Cathedral visitor information",
          url: "https://www.aachenerdom.de/en/a-place-to-visit/",
          note: "Ordinary access, guided tours and changes for services.",
        },
        {
          title: "Aachen Cathedral visitor questions",
          url: "https://www.aachenerdom.de/en/a-place-to-visit/faqs/",
          note: "Explains the octagon and distinguishes areas available with a guide.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "aachen",
  },
  {
    slug: "aachen-read-two-front-pages-in-pontstrasse",
    field: "learn",
    title: "Read a news story twice in Aachen’s newspaper museum",
    place: "Aachen, Internationales Zeitungsmuseum",
    summary:
      "Compare how a front page gives a story its weight through placement, type and the room left around a photograph.",
    kernel:
      "Inside the museum, choose two displayed pages with a different look. Try looking first only at the size and position of the headlines. Then read what you can and ask how far the first layout prepared you to interpret the story. Use the exhibition material where language makes a comparison harder.",
    rootedness:
      "Aachen’s International Newspaper Museum keeps a collection of newspapers from many places and periods inside a historic house on Pontstraße. It lets you see the medium at the scale at which a reader originally met it.",
    shift:
      "See how design can make the same reader approach two stories differently.",
    humanReturn:
      "Try looking at tomorrow’s front page for a moment before you read the headline.",
    responsibility:
      "Exhibits rotate and items can be sensitive or multilingual. Check current visitor information for language support and access. Guided visits can have their own schedule.",
    evidence:
      "The municipal museum publishes opening and exhibition information. The photograph shows its entrance on Pontstraße, rather than a particular page.",
    duration: "Allow 50 to 75 minutes.",
    participation: "Self-guided public museum visit.",
    access:
      "Use the public entrance on Pontstraße and consult the visitor page for posted hours, tickets and holiday exceptions. The museum normally closes Mondays.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://izm.de/visit/?lang=en",
      sources: [
        {
          title: "International Newspaper Museum visit",
          url: "https://izm.de/visit/?lang=en",
          note: "Hours, admission and tour options.",
        },
        {
          title: "International Newspaper Museum visitor information",
          url: "https://izm.de/visit/visitor-information/?lang=en",
          note: "Lists routine closure and group access details.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "aachen",
  },
  {
    slug: "dunedin-find-a-train-on-the-station-floor",
    field: "learn",
    title: "Find the train worked into Dunedin’s station floor",
    place: "Dunedin, Railway Station",
    summary:
      "Look down in a building that usually makes visitors look up. The railway appears again in the pattern underfoot.",
    kernel:
      "When the public booking hall is open, look for a locomotive worked into its mosaic. Move to the edge of the floor to see how the smaller borders frame it. Then go back outside and find a detail in the building that works at the opposite scale.",
    rootedness:
      "Dunedin’s railway station was built to be a civic arrival point as well as a working place. Its booking hall gives the railway a presence in ceramic detail as well as architecture.",
    shift: "Read the building in two sizes, tile and whole station.",
    humanReturn:
      "Notice a small device that lets a public building name its purpose.",
    responsibility:
      "Leave passage for people boarding or making enquiries. Keep to public areas and check accessible entrances. Excursion tickets and platform access are separate.",
    evidence:
      "The station and local visitor material identify the booking hall. The image shows the actual tiled floor and the locomotive design.",
    duration: "Allow 20 to 35 minutes.",
    participation: "Self-guided look at the public station interior.",
    access:
      "Use the Railway Station entrance from Anzac Square while the hall is open. Check station access separately from the train timetable.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://dunedinrailwaystation.co.nz/about/contact-us",
      sources: [
        {
          title: "Dunedin Railway Station visitor information",
          url: "https://dunedinrailwaystation.co.nz/about/contact-us",
          note: "Station location and current visitor information routes.",
        },
        {
          title: "Dunedin Railway Station description",
          url: "https://exploredunedin.nz/dunedin-railway-station/",
          note: "Identifies the decorated booking hall and tilework.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "New Zealand",
    countrySlug: "new-zealand",
    regionSlug: "dunedin",
  },
  {
    slug: "dunedin-find-a-shop-front-on-wheels-at-toitu",
    field: "witness",
    title: "Find a Dunedin street advertisement on wheels",
    place: "Dunedin, Toitū Otago Settlers Museum",
    summary:
      "Look for the Tiger Tea trolleybus at Toitū and see how a shop-shelf brand took up the whole side of a public vehicle.",
    kernel:
      "Go to the transport galleries and find the vehicle if it is on view. Stand along its side and look at which parts of the lettering are still recognisable from a few metres away. Compare its body with another public vehicle nearby and imagine which surfaces you would have seen from the kerb.",
    rootedness:
      "Toitū’s displays connect people’s daily lives with how they moved around Dunedin. A trolleybus turns that account into a person-sized object with an ordinary city route behind it.",
    shift:
      "See public transport as a moving part of the street, including what was printed on it.",
    humanReturn: "Take a closer look at the next bus you see in the city.",
    responsibility:
      "Displays may change. Stay behind barriers and only board a vehicle when the museum explicitly permits it.",
    evidence:
      "The museum publishes its access and transport galleries. The photograph identifies a Tiger Tea trolleybus in the collection.",
    duration:
      "Allow 60 to 75 minutes including the transport display and a second gallery.",
    participation: "Self-guided admission to the public museum.",
    access:
      "Start at the public entrance off Queens Gardens. Check the museum’s current hours. General admission is free, and the museum identifies wheelchair access to the galleries.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.toituosm.com/visit/plan-your-visit",
      sources: [
        {
          title: "Toitū visitor information",
          url: "https://www.toituosm.com/visit/plan-your-visit",
          note: "Public entry, opening hours and accessibility.",
        },
        {
          title: "Dunedin visitor information for Toitū",
          url: "https://www.dunedinnz.com/visit/see-and-do/tours/heritage/toit-otago-settlers-museum",
          note: "Municipal visitor profile and location for the transport displays.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "New Zealand",
    countrySlug: "new-zealand",
    regionSlug: "dunedin",
  },
  {
    slug: "santos-read-a-tool-at-the-port-museum",
    field: "learn",
    title: "Read a tool from Santos’s working port",
    place: "Santos, Museu do Porto, Macuco",
    summary:
      "Look closely at one piece of equipment in the port museum and see what kind of work it was designed to make repeatable.",
    kernel:
      "Ask which route through the collection is available that day. Pick one instrument or fitting and look for the part that has to move or connect. Look at an anchor or piece of a boat next. On your way out, see if the scale of the tools helps you imagine the scale of the jobs.",
    rootedness:
      "The harbour authority preserves the objects in its cultural complex in Macuco. Its exhibits connect the machines and tools used on the waterfront with the people who worked them.",
    shift:
      "Connect the history of a port to a single thing somebody had to handle.",
    humanReturn:
      "Choose one operation you can now picture when you see cargo on a quay.",
    responsibility:
      "Stay in the public museum complex and follow staff directions. The visit does not enter active port work areas. Ask about language and access before travelling if needed.",
    evidence:
      "The port authority and municipality describe the public museum and examples in the collection. The photograph shows a piece of displayed equipment.",
    duration: "Allow around an hour for the museum.",
    participation:
      "Public museum visit. Confirm the guided format at the entrance.",
    access:
      "Go to the port authority’s cultural complex in Macuco. Check its current hours. The port’s operator has a separate form for groups larger than ten.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.portodesantos.com.br/comunidade-sustentabilidade/comunidade/complexo-cultural/museu/",
      sources: [
        {
          title: "Port Authority of Santos museum page",
          url: "https://www.portodesantos.com.br/comunidade-sustentabilidade/comunidade/complexo-cultural/museu/",
          note: "Public entry, location and group arrangements.",
        },
        {
          title: "Municipality of Santos profile of the port museum",
          url: "https://www.santos.sp.gov.br/?q=noticia/maior-porto-da-america-latina-tem-a-historia-preservada-em-museu-em-santos",
          note: "Guide and examples of displayed port equipment.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Brazil",
    countrySlug: "brazil",
    regionSlug: "santos",
  },
  {
    slug: "santos-notice-the-forest-beside-the-beach",
    field: "nature",
    title: "Look for different layers of shade at Santos’s Orquidário",
    place: "Santos, Praça Washington, José Menino",
    summary:
      "Leave the bright beachfront for a loop among trees and water, and see what changes in the first few metres.",
    kernel:
      "Walk slowly from the entrance until you can hear the pond before you see it. Find a place where there is light down low but shelter overhead. Compare that patch with a brighter opening. Leave any animal encounters to chance and use the planting and changes in shade as the focus of the visit.",
    rootedness:
      "Santos’s Orquidário is a public park with planting associated with the Atlantic Forest, and a pond and paths near José Menino. It occupies a very different strip of ground from the seafront.",
    shift: "Notice the size and depth of shade in a coastal city.",
    humanReturn:
      "On the way back out, see which plants are still legible from the street.",
    responsibility:
      "Stay on marked paths, keep distance from animals and never feed them. Avoid the visit in unsafe weather and check current path and park notices.",
    evidence:
      "The city and local visitor office document the Orquidário and its public location. The photograph shows part of the park. Any birds pictured are incidental.",
    duration: "Allow 60 to 90 minutes.",
    participation: "Self-guided urban park visit with public admission.",
    access:
      "Use the entrance on Praça Washington. Check the listed last entry and any closure. The park usually opens Tuesday to Sunday.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://turismosantos.com.br/pt-br/content/orquidario",
      sources: [
        {
          title: "Santos visitor directory",
          url: "https://turismosantos.com.br/pt-br/content/orquidario",
          note: "Park access and practical information.",
        },
        {
          title: "City of Santos, Orquidário",
          url: "https://www.santos.sp.gov.br/?q=local/orquidario",
          note: "Municipal listing for the park at José Menino.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Brazil",
    countrySlug: "brazil",
    regionSlug: "santos",
  },
  {
    slug: "new-plymouth-read-the-rock-at-puke-ariki",
    field: "learn",
    title: "Read a piece of Taranaki Maunga at Puke Ariki",
    place: "New Plymouth, Puke Ariki",
    summary:
      "Begin with one rock at the museum and work out what a local landscape can carry from underground to the surface.",
    kernel:
      "Find the Taranaki Maunga touchstone in Whakarūaumoko. First look for differences between its surfaces. Compare it with another rock identified in the room. Follow the exhibition’s local stories and see what they add to a physical description of the mountain. Touch only the objects the museum designates.",
    rootedness:
      "Puke Ariki brings accounts of Taranaki’s volcanic ground into a museum on the waterfront. The exhibition places Māori knowledge alongside earth science.",
    shift:
      "Read the mountain as part of the place where people live, with its own stories and materials.",
    humanReturn:
      "Look for the mountain later in the day without depending on a clear view.",
    responsibility:
      "Follow the museum’s guidance for taonga and for touchable objects. Confirm the exhibition is open before visiting.",
    evidence:
      "Puke Ariki’s current exhibition details identify the touchstone and approach. The photograph shows the public building.",
    duration: "Allow 45 to 60 minutes for the gallery.",
    participation: "Self-guided public museum visit.",
    access:
      "Enter Puke Ariki from the waterfront and check the opening hours for the museum. Its library and individual services keep separate hours.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://pukeariki.com/museum/exhibitions/current/whakaruaumoko-active-earth",
      sources: [
        {
          title: "Puke Ariki current exhibition",
          url: "https://pukeariki.com/museum/exhibitions/current/whakaruaumoko-active-earth",
          note: "Describes the touchstone, local accounts, gallery and public hours.",
        },
        {
          title: "Puke Ariki exhibitions",
          url: "https://pukeariki.com/museum/exhibitions",
          note: "Current museum galleries and public visitor route.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "New Zealand",
    countrySlug: "new-zealand",
    regionSlug: "new-plymouth",
  },
  {
    slug: "new-plymouth-look-through-te-rewa-rewa",
    field: "nature",
    title: "Look through Te Rewa Rewa Bridge to Taranaki Maunga",
    place: "New Plymouth, Waiwhakaiho River",
    summary:
      "Approach the white ribs on foot and see what the bridge frames before you step across the river.",
    kernel:
      "Join the shared path from Lake Rotomanu for a short approach, or walk from Fitzroy when you have more daylight. Move to a safe place out of the way and look through the ribs before walking across. When the mountain is hidden, follow the bend of the river instead and look back at the structure from the other side.",
    rootedness:
      "Te Rewa Rewa links the Coastal Walkway across the Waiwhakaiho River. Its approach can frame Taranaki Maunga and give the path a clear relationship to mountain and water.",
    shift: "See a bridge as a place where direction and landscape meet.",
    humanReturn:
      "On the return, choose a point at which the frame finally disappears.",
    responsibility:
      "Keep clear of cyclists on the shared path. Observe signs and do not enter restricted land near the historic pā. Check local weather and any walkway diversion.",
    evidence:
      "Taranaki’s visitor organisation documents the bridge, river, approach and mountain sightline. The image shows the actual frame on a clear day.",
    duration:
      "Allow 25 to 45 minutes from the Lake Rotomanu approach, or longer from Fitzroy.",
    participation: "Self-guided public walkway.",
    access:
      "Use the Lake Rotomanu approach or an open section of the Coastal Walkway. Check that the crossing and access are open before travelling out.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.taranaki.co.nz/visit/everything-to-see-and-do/walking-and-hiking/listing/te-rewa-rewa-bridge",
      sources: [
        {
          title: "Taranaki visitor information for Te Rewa Rewa",
          url: "https://www.taranaki.co.nz/visit/everything-to-see-and-do/walking-and-hiking/listing/te-rewa-rewa-bridge",
          note: "Names the Lake Rotomanu approach and the view towards the mountain.",
        },
        {
          title: "New Plymouth Coastal Walkway",
          url: "https://www.taranaki.co.nz/visit/everything-to-see-and-do/walking-and-hiking/listing/new-plymouth-coastal-walkway",
          note: "Public route, shared use and Fitzroy approach.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "New Zealand",
    countrySlug: "new-zealand",
    regionSlug: "new-plymouth",
  },
  {
    slug: "kobarid-follow-the-valley-across-a-museum-map",
    field: "witness",
    title: "Find the shape of the Soča valley inside Kobarid Museum",
    place: "Kobarid, Gregorčičeva ulica",
    summary:
      "Use the museum’s relief maps to understand why the valley and its ridges mattered so much to people caught on the Isonzo Front.",
    kernel:
      "Find Kobarid on the museum’s relief representation of the front. Trace a line from the valley floor to a ridge. Then read one person’s account or a display of their belongings. Keep the physical distance and the individual account in mind together as you leave.",
    rootedness:
      "Kobarid sits in the Soča valley beneath steep terrain. The town’s museum interprets the Isonzo Front through landscape, documents and the experiences of people affected by it.",
    shift:
      "See how far a mark on a map can be from the way a person lives through a place.",
    humanReturn: "Look at the valley floor again when you step out into town.",
    responsibility:
      "The museum deals with war and death. The heritage building has no lift for the upper galleries. Ask the museum about the ground-floor exhibition and film if stairs are an issue. Follow its photography rules.",
    evidence:
      "The museum documents the exhibition and its publicly available access route. The photograph shows the museum building.",
    duration: "Allow 60 to 90 minutes.",
    participation:
      "Self-guided admission. A guided visit is reserved separately.",
    access:
      "Use the entrance on Gregorčičeva ulica. The museum usually opens daily, with season-dependent hours. Check the current schedule and plan parking separately.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.kobariski-muzej.si/en/visit/entry-fee-and-opening-hours/",
      sources: [
        {
          title: "Kobarid Museum admission and hours",
          url: "https://www.kobariski-muzej.si/en/visit/entry-fee-and-opening-hours/",
          note: "Schedules, reservations and stairs or ground-floor alternatives.",
        },
        {
          title: "Kobarid Museum permanent exhibition",
          url: "https://www.kobariski-muzej.si/en/exhibition/permanent-exhibition/",
          note: "Maps, personal records and historical context for the visit.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Slovenia",
    countrySlug: "slovenia",
    regionSlug: "kobarid",
  },
  {
    slug: "kobarid-walk-into-the-limestone-room-at-kozjak",
    field: "nature",
    title: "Walk to the limestone room around Kobarid’s Kozjak waterfall",
    place: "Kobarid, Kozjak stream",
    summary:
      "Follow the stream into its enclosed chamber and see why the temperature and sound can change before the waterfall is even visible.",
    kernel:
      "Begin at the signed public approach beyond Napoleon’s Bridge. Follow the maintained route from the parking area, and pause before the last view to notice how much of the sky the gorge has taken away. Use the designated viewing place and turn back on the same path.",
    rootedness:
      "The Kozjak stream drops through limestone above the Soča. Only two of its waterfalls are publicly accessible. The chamber around Veliki Kozjak gives Kobarid a different scale from the open valley.",
    shift:
      "Read the gorge by what it changes first, the sound, the light or the air.",
    humanReturn:
      "Compare the enclosed waterfall with the open river when you get back.",
    responsibility:
      "This is a protected site. Do not enter the pool or cross a closure. Wet rock, high water or ice can affect the approach. Check the current trail status before setting out.",
    evidence:
      "The Soča Valley visitor authority documents the managed trail, viewpoints and seasonal entry. The photograph shows the actual chamber.",
    duration:
      "Allow 75 to 100 minutes from the visitor parking area, including stops.",
    participation: "Self-guided walk with seasonal managed admission.",
    access:
      "The managed entrance normally operates April through October. Check the dated season and daily hours. Plan a different outing if the public route is closed.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.soca-valley.com/en/in-search-of-adventure/nature/2020122809482088/kozjak-waterfalls/",
      sources: [
        {
          title: "Soča Valley, Kozjak access and hours",
          url: "https://www.soca-valley.com/en/in-search-of-adventure/nature/2020122809482088/kozjak-waterfalls/",
          note: "Managed season, public approach, walking estimate and no-swimming rule.",
        },
        {
          title: "Kobarid Museum historical trail",
          url: "https://www.kobariski-muzej.si/en/guided-tours/the-kobarid-historical-trail/",
          note: "Locates the waterfall on a longer local route, which is a separate choice.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Slovenia",
    countrySlug: "slovenia",
    regionSlug: "kobarid",
  },
  {
    slug: "puebla-read-the-room-built-around-books",
    field: "witness",
    title: "Read the room Puebla built around a library",
    place: "Puebla, Biblioteca Palafoxiana",
    summary:
      "Stand among the wooden shelves of the former Colegio de San Juan and look for the way the room encourages a reader to find their place.",
    kernel:
      "From the public route, follow the shelves up to the later levels. Notice what the central light does for the height and depth of the room. Find a point from which the shelves, vault and reading tables make sense as one setting. Leave the books themselves to the library’s separate consultation arrangements.",
    rootedness:
      "Juan de Palafox y Mendoza donated his library in Puebla in the seventeenth century with provision for people who wanted to read and study. The room still gives that collection a physical address.",
    shift:
      "Notice the difference between planning a room to hold books and making one people can use.",
    humanReturn:
      "Look for a comparable place to read when you get back to the streets around the Zócalo.",
    responsibility:
      "Follow the library’s limits on group size, flash and access. Historic rooms may have steps. Check any access needs independently. The public visit does not include examining rare books.",
    evidence:
      "The state museum service documents the room and the original donation. The photograph shows the reading room and shelving.",
    duration: "Allow 30 to 45 minutes, plus possible entry wait.",
    participation:
      "Public museum visit. Rare-book consultation uses a separate process.",
    access:
      "Use the state museum directory for current public hours at 5 Oriente. Check capacity and any closure before heading over.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://museospuebla.puebla.gob.mx/museos",
      sources: [
        {
          title: "Museos Puebla visitor directory",
          url: "https://museospuebla.puebla.gob.mx/museos",
          note: "Public hours and access listing for the Biblioteca Palafoxiana.",
        },
        {
          title: "Mexico’s cultural information service",
          url: "https://sic.cultura.gob.mx/ficha.php?table=museo&table_id=1664",
          note: "Federal description of the library, address and the collection.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Mexico",
    countrySlug: "mexico",
    regionSlug: "puebla",
  },
  {
    slug: "puebla-compare-moles-in-three-bites",
    field: "taste",
    title: "Compare three Pueblan moles on one plate",
    place: "Puebla, Centro Histórico",
    summary:
      "Taste the sauce before the filling and work out what changes from one mole to the next.",
    kernel:
      "At El Mural de los Poblanos, ask which sauces come with the enchiladas tres moles when you order. Taste a little of each before returning to the fillings. Choose the difference you can describe most clearly, whether it comes through texture, seasonings or the heat a sauce leaves behind.",
    rootedness:
      "The restaurant serves regional recipes near the Puebla cathedral. Its plate opens a small comparison inside one meal, rather than reducing a set of sauces to a single signature flavour.",
    shift: "Start to hear the plural in moles while you are still eating.",
    humanReturn:
      "Keep something to compare with the next preparation you try in Puebla.",
    responsibility:
      "Ask about nuts, seeds, animal fat and other ingredients, especially where restrictions matter. The plate and sauces depend on service. Verify current menu and table availability before booking.",
    evidence:
      "The restaurant’s booking service identifies the venue and the Michelin guide identifies the dish. The photograph illustrates mole in Puebla and is not presented as this restaurant’s three-sauce plate.",
    duration: "Allow 60 to 90 minutes for a table meal.",
    participation: "Public restaurant service. Tables can be reserved.",
    access:
      "Find El Mural de los Poblanos at 16 de Septiembre 506. Use the current booking route and ask whether the three-sauce plate is available.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl:
        "https://www.opentable.com.mx/el-mural-de-los-poblanos?lang=en",
      sources: [
        {
          title: "El Mural de los Poblanos reservation listing",
          url: "https://www.opentable.com.mx/el-mural-de-los-poblanos?lang=en",
          note: "Carries the restaurant’s menu and live reservation route.",
        },
        {
          title: "Michelin Guide, Mural de los Poblanos",
          url: "https://guide.michelin.com/mx/es/puebla/heroica-puebla-de-zaragoza_2015740/restaurante/mural-de-los-poblanos",
          note: "Names the three-mole plate and locates the restaurant near the cathedral.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Mexico",
    countrySlug: "mexico",
    regionSlug: "puebla",
  },
  {
    slug: "lucerne-follow-a-mountain-railway-without-leaving-the-room",
    field: "learn",
    title: "Trace a mountain railway in Lucerne’s transport museum",
    place: "Lucerne, Swiss Museum of Transport",
    summary:
      "Follow the Gotthard landscape in miniature, then turn to a full-size locomotive built to meet the demands of Swiss railways.",
    kernel:
      "Use the model to find a place where the mountains force the line to gain height slowly. See how the track returns to familiar ground at a new level. Find the Köfferli locomotive in the rail hall if it is on view and look at the body and running gear. Ask what had to be built into the machine as well as into the mountainside.",
    rootedness:
      "The Verkehrshaus preserves vehicles and a long model of the Gotthard route. The model was expanded for the Swiss Railway Experience. It lets the mountains and the rail vehicles be read at different scales under one roof.",
    shift:
      "Think about the railway as something fitted into a landscape, from the track to the engine.",
    humanReturn: "Look at the land next time a train climbs or doubles back.",
    responsibility:
      "Use only visitor areas around the displays. Keep clear of moving exhibits and confirm whether a model or demonstration has a schedule.",
    evidence:
      "The museum identifies the model and lists the Köfferli locomotive on display. The photograph is an archival image of that engine and does not show the current display.",
    duration: "Allow 75 to 100 minutes focused on the rail hall.",
    participation: "Self-guided admission to the transport museum.",
    access:
      "Use a museum ticket at Haldenstrasse 44. Verify the hours and exhibit notices. Film and planetarium admissions are separate.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.verkehrshaus.ch/en/your-visit/museum/rail-transport",
      sources: [
        {
          title: "Swiss Museum of Transport, rail transport",
          url: "https://www.verkehrshaus.ch/en/your-visit/museum/rail-transport",
          note: "Names the renewed model and the particular locomotive in the rail hall.",
        },
        {
          title: "Swiss Museum of Transport opening times",
          url: "https://www.verkehrshaus.ch/en/your-visit/plan-a-visit/opening-times",
          note: "Current public museum hours and separate programmes.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Switzerland",
    countrySlug: "switzerland",
    regionSlug: "lucerne",
  },
  {
    slug: "lucerne-find-the-seam-of-the-bourbaki-panorama",
    field: "witness",
    title: "Find the seam between a painted winter and the room in Lucerne",
    place: "Lucerne, Bourbaki Panorama",
    summary:
      "Stand inside an old circular panorama and follow the snow from the painted crowd into the foreground you share with it.",
    kernel:
      "On the platform, choose part of the border scene and see where a figure stops belonging to the wall and a foreground object begins. Walk around until the illusion becomes easier to read. Spend time with the historical notes as well. The picture records people finding refuge, and the details matter more than being fooled by the technique.",
    rootedness:
      "Edouard Castres and other artists made the panorama in 1881. It depicts French soldiers seeking refuge in Switzerland at the end of the Franco-Prussian War. Today it occupies a purpose-built circular space in central Lucerne.",
    shift:
      "See how scale and real objects can pull a viewer into a painted account of an event.",
    humanReturn:
      "Find a point from which you can describe both the painted scene and its illusion.",
    responsibility:
      "The work deals with war, exhaustion and displacement. The building has stairs and the museum provides a staffed stair lift. Allow time if you need it.",
    evidence:
      "The museum describes the work, viewing platform and visit arrangements. The photograph records a section of the original painting.",
    duration: "Allow 45 to 75 minutes.",
    participation: "Self-guided viewing from the public platform.",
    access:
      "Go to Löwenplatz and use the museum’s visitor page for seasonal hours and entry. Ask about the stair lift if needed.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.bourbakipanorama.ch/en/museum/visit/",
      sources: [
        {
          title: "Bourbaki Panorama visitor information",
          url: "https://www.bourbakipanorama.ch/en/museum/visit/",
          note: "Opening hours, admission, viewing and stair-lift arrangements.",
        },
        {
          title: "Bourbaki Panorama work and medium",
          url: "https://www.bourbakipanorama.ch/en/",
          note: "Historical context and the use of paint, figures and objects.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Switzerland",
    countrySlug: "switzerland",
    regionSlug: "lucerne",
  },
  {
    slug: "queenstown-watch-the-earnslaw-engines-turn",
    field: "learn",
    title: "Watch the Earnslaw’s steam engines work on Lake Whakatipu",
    place: "Queenstown, Steamer Wharf",
    summary:
      "Spend part of the crossing watching the working machinery, then come back on deck to see what the same engine is moving through.",
    kernel:
      "Check that your departure names the TSS Earnslaw. Once aboard, find the designated engine viewing area and follow a part you can see moving through its cycle. Return to the deck and find the wake. See if watching the engine changes how you read the pace of the crossing.",
    rootedness:
      "The TSS Earnslaw has been part of Lake Whakatipu transport since 1912. Its coal-fired engines are part of the public crossing experience on the steamship.",
    shift:
      "Connect the motion of the lake around you with the parts doing the work inside the vessel.",
    humanReturn: "Listen for the rhythm again from the deck.",
    responsibility:
      "Use designated public areas and follow crew directions. Noise and coal smoke can be noticeable. Check step-free and boarding arrangements with the operator if needed.",
    evidence:
      "RealNZ describes the public lake return trip and the working engines. The photograph shows the engine-room well from the visitor side.",
    duration: "Approximately 90 minutes on the return cruise, plus check-in.",
    participation: "Ticketed return sailing with public engine-room viewing.",
    access:
      "Book the return TSS Earnslaw Lake Cruise from Steamer Wharf. Check that the selected departure specifies the steamship and reconfirm in case of maintenance or substitution.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.realnz.com/en/experiences/day-cruises/tss-earnslaw-lake-cruises/",
      sources: [
        {
          title: "RealNZ TSS Earnslaw Lake Cruise",
          url: "https://www.realnz.com/en/experiences/day-cruises/tss-earnslaw-lake-cruises/",
          note: "Vessel, departure route, duration and engine viewing.",
        },
        {
          title: "Queenstown to Walter Peak sailing information",
          url: "https://wharf.tidtabell.me/queenstown-walter-peak-ferry-timetable/",
          note: "Independent timetable context and differentiation from other vessels.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "New Zealand",
    countrySlug: "new-zealand",
    regionSlug: "queenstown",
  },
  {
    slug: "busan-read-the-wire-factory-at-f1963",
    field: "learn",
    title: "Read a wire factory in the rooms it left behind",
    place: "Busan, F1963, Suyeong-gu",
    summary:
      "Follow the bamboo at Sori Trail into a former Kiswire site. See how the old factory plan still sets the size of the rooms.",
    kernel:
      "Take the public route from Gurak-ro 123beon-gil. Notice how closely the bamboo is planted, then compare the long building spans with the scale of rooms made for reading and gathering. Find one point where the roof or frame still reveals the factory.",
    rootedness:
      "F1963 took over a former wire works in Mangmi. Its current uses give some of the original structure a new role while leaving the industrial plan visible.",
    shift:
      "See what a cultural space can inherit from production without repeating it.",
    humanReturn:
      "Take away one clue that would tell you this place held machinery.",
    responsibility:
      "The general site and the individual galleries, stores and programmes have separate hours. Check the venue you intend to enter and respect any closed rooms.",
    evidence:
      "Visit Busan and the district document the site and its public access. The Busan Tourism Archive names the author and licence of the exterior photograph.",
    duration: "Allow 60 to 90 minutes.",
    participation: "Self-guided visit to the public parts of F1963.",
    access:
      "Use the venue information for the Mangmi location. Check current exhibition access and individual hours. The general site visit does not require joining a programme.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.visitbusan.net/index.do?lang_cd=en&menuCd=DOM_000000301001001000&uc_seq=372",
      sources: [
        {
          title: "Visit Busan, F1963",
          url: "https://www.visitbusan.net/index.do?lang_cd=en&menuCd=DOM_000000301001001000&uc_seq=372",
          note: "Public site and visitor access in Suyeong-gu.",
        },
        {
          title: "Busan municipal account of F1963",
          url: "https://www.busan.go.kr/news/storyreport/view?dataNo=59763",
          note: "History of wire production, Sori Trail and public reuse.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "South Korea",
    countrySlug: "south-korea",
    regionSlug: "busan",
  },
  {
    slug: "busan-follow-the-suyeong-waterline-at-naru-park",
    field: "nature",
    title: "Follow the Suyeong River along Busan’s Naru Park",
    place: "Busan, APEC Naru Park, Centum",
    summary:
      "Take the park’s river path and watch how much of Centum’s skyline changes when you give it the width of the river.",
    kernel:
      "Join the river promenade near BEXCO. Stay on the park side of the water and choose one bridge as a reference. As you walk, look across the river and see which buildings move behind it and which come into view. Pause near the water before looping back into Centum.",
    rootedness:
      "APEC Naru Park follows the Suyeong riverfront beside the Centum district. Busan’s public park information connects the green strip with a longer river route and identifies some of the park’s trees and sculptures.",
    shift:
      "Read the fast-changing district at walking pace and with the river as a reference.",
    humanReturn:
      "Find a point from which you can recognise the same skyline again.",
    responsibility:
      "Walk on signed paths, give cyclists space and stay away from unprotected edges. Check for local closures or flood and wind conditions.",
    evidence:
      "Busan and the Haeundae district identify the public park and its riverside approach. The archive photograph shows Naru Park next to the river.",
    duration: "Allow 35 to 60 minutes for a short loop.",
    participation: "Self-guided public park walk.",
    access:
      "Approach from the BEXCO or Centum side and use open public paths. Shorten the route if conditions are wet or windy.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.busan.go.kr/park/parkinfo03",
      sources: [
        {
          title: "City of Busan park information",
          url: "https://www.busan.go.kr/park/parkinfo03",
          note: "Municipal profile and Suyeong river setting.",
        },
        {
          title: "Haeundae district, APEC Naru Park",
          url: "https://www.haeundae.go.kr/tour/board/view.do?boardId=BBS_0000103&dataSid=3000153&menuCd=DOM_000000301001000000",
          note: "Public access near BEXCO and current park identification.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "South Korea",
    countrySlug: "south-korea",
    regionSlug: "busan",
  },
  {
    slug: "queenstown-walk-the-shore-both-ways",
    field: "nature",
    title: "Walk around the point where Queenstown Bay meets Frankton Arm",
    place: "Queenstown, Te Kararo Queenstown Gardens",
    summary:
      "Use the public peninsula loop to see how quickly the lake opens in a different direction, only a short walk from town.",
    kernel:
      "Start by the lakefront at the entrance to the gardens. Notice the mountain and buildings across Queenstown Bay. Follow the marked loop round the point and see how the Frankton Arm opens on the other side. Take the inner gardens path on the way back and make the transition from the exposed shore to the shade part of the walk.",
    rootedness:
      "Te Kararo is a public garden on the peninsula separating Queenstown Bay from Frankton Arm. The route makes the shape of the lake easier to read without a boat or a climb.",
    shift:
      "Find the place where a change of shoreline gives you a different sense of the town.",
    humanReturn:
      "Look for the same point from the boat or hill later in the day.",
    responsibility:
      "Keep to the signed routes and leave room for other visitors. Check garden works and wind. The Frankton Track is a separate, longer route and can have closures.",
    evidence:
      "The district council documents the public garden and reserve development. The Department of Conservation describes the peninsula loop. The photograph shows the garden’s lakeside edge.",
    duration: "Allow about 40 minutes for the 2 km loop, longer with stops.",
    participation: "Self-guided public reserve walk.",
    access:
      "Start and finish at the town lakefront. Follow the current paths around the garden peninsula and obey posted detours.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.qldc.govt.nz/your-council/council-projects/te-kararo-queenstown-gardens",
      sources: [
        {
          title: "Queenstown Lakes District Council, Te Kararo",
          url: "https://www.qldc.govt.nz/your-council/council-projects/te-kararo-queenstown-gardens",
          note: "Public reserve, current development and changes to planting and access.",
        },
        {
          title: "Department of Conservation, Queenstown walking routes",
          url: "https://www.doc.govt.nz/globalassets/documents/parks-and-recreation/tracks-and-walks/otago/queenstown-day-walks-bike-trails-brochure.pdf#page=9",
          note: "Identifies the garden loop and distance.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "New Zealand",
    countrySlug: "new-zealand",
    regionSlug: "queenstown",
  },
  {
    slug: "grasse-read-a-provence-table-through-ceramics",
    field: "witness",
    title: "Read a Provençal table through one piece of painted earthenware",
    place: "Grasse, Musée d’Art et d’Histoire de Provence",
    summary:
      "Choose an object that would once have shared a table with people. Read its painted surfaces with that everyday use in mind.",
    kernel:
      "In the old house, choose a piece of tableware you can see well. Follow one repeated decoration to the rim and consider which parts would have been visible when a table was set. Let the historic rooms tell you how an object would have moved between use and display.",
    rootedness:
      "The Musée d’Art et d’Histoire de Provence brings everyday regional life into an old Grasse house. Its ceramics include both utilitarian and elaborately finished objects.",
    shift: "See how an object can carry a routine as well as a decoration.",
    humanReturn:
      "Pick one detail you would still notice if the same piece turned up at lunch.",
    responsibility:
      "The exhibition selection changes. Follow display and photo rules and check access to the historic floors if stairs would be difficult.",
    evidence:
      "The city and museum service describe the Provençal collections and visitor access. The photograph shows an eighteenth-century piece associated with the museum.",
    duration: "Allow 45 to 65 minutes.",
    participation: "Self-guided public museum visit.",
    access:
      "Use the museum at 2 rue Mirabeau. Confirm current hours and month-specific Monday closures.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.ville-grasse.fr/contacts/musee-dart-et-dhistoire-de-provence/",
      sources: [
        {
          title: "City of Grasse museum visitor information",
          url: "https://www.ville-grasse.fr/contacts/musee-dart-et-dhistoire-de-provence/",
          note: "Museum hours and published seasonal closures.",
        },
        {
          title: "Musées de Grasse, practical information",
          url: "https://musees.paysdegrasse.fr/infos-pratiques",
          note: "Current museum visits and exhibition information in Grasse.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "grasse",
  },
  {
    slug: "grasse-look-for-fragonard-in-the-cathedral",
    field: "witness",
    title: "Find a Fragonard with a quieter subject in Grasse Cathedral",
    place: "Grasse, Notre-Dame-du-Puy",
    summary:
      "Look for the painting of a simple gesture in the town’s cathedral, a different setting for an artist often seen in grander or more playful rooms.",
    kernel:
      "When the public nave is open outside worship, look for the local painter’s foot-washing scene if it is accessible. See where the light and the movement direct your eye. Take a moment to look at the stone and wood around it, then return to the painting with the setting still in mind.",
    rootedness:
      "The cathedral in Grasse holds a religious painting by Jean-Honoré Fragonard, who was born in the town. Its working church setting gives the subject another context beyond a collection of his paintings.",
    shift: "See how much a room can change the way a familiar artist reads.",
    humanReturn:
      "Describe the gesture before deciding what part of the picture draws your eye back.",
    responsibility:
      "The cathedral is active. Follow the parish’s timetable and staff instructions. Avoid interfering with worship and check display locations and photo rules.",
    evidence:
      "The parish publishes visitor hours. The regional tourist authority identifies the painting. The photograph shows the cathedral choir, with the work identified independently in the source.",
    duration: "Allow 20 to 35 minutes.",
    participation: "Self-guided cathedral visit outside worship.",
    access:
      "Use the parish’s current cathedral schedule. If access is closed for a service, continue to the museum and return if the public opening resumes.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://paroissegrasse.fr/wa_res/files/Horaires_eglises_Grasse_06-2026.pdf?t=b9d168be_0a1f_4017_9ca9_06efa4ea8855#page=1",
      sources: [
        {
          title: "Parish of Grasse, church hours",
          url: "https://paroissegrasse.fr/wa_res/files/Horaires_eglises_Grasse_06-2026.pdf?t=b9d168be_0a1f_4017_9ca9_06efa4ea8855#page=1",
          note: "Parish schedule for ordinary cathedral access and worship.",
        },
        {
          title: "Regional visitor authority, Notre-Dame-du-Puy",
          url: "https://provence-alpes-cotedazur.com/que-faire/culture-et-patrimoine/lieux/cathedrale-notre-dame-du-puy-de-grasse-grasse-fr-2856142/",
          note: "Inventory and local context for Fragonard’s painting in the cathedral.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "grasse",
  },
  {
    slug: "york-follow-mallards-streamlined-outline",
    field: "learn",
    title: "Follow Mallard’s shape from nose to wheels in York",
    place: "York, National Railway Museum",
    summary:
      "See how an engine designed for speed uses a smooth outline to cover an enormous arrangement of wheels and rods.",
    kernel:
      "Find Mallard on the public floor of the Great Hall, if it is on view. Start at the front. Walk to the side and look at which moving parts were left in sight. Then pick a nearby locomotive with a very different outline and compare the places where the eye catches on its surface.",
    rootedness:
      "Mallard belongs to York’s public railway collection. The Great Hall was an engine shed before it displayed locomotives, so the scale and layout of a working rail building remain visible around it.",
    shift:
      "Connect the shape of the body with what the machinery beneath it needs to do.",
    humanReturn:
      "Leave with one difference between engines that you could recognise from the platform.",
    responsibility:
      "Check that the engine is on view if it is the reason for your visit. Keep to public areas and observe access and photography rules. Modern museum entrances can change during construction.",
    evidence:
      "The Great Hall lists Mallard in its displays. The photograph shows the same locomotive at York Station in 1988, rather than today’s museum floor.",
    duration: "Allow 60 to 90 minutes in the Great Hall.",
    participation: "Self-guided admission to the Great Hall.",
    access:
      "Use the free public museum entry at Leeman Road. Advance tickets are recommended at busy times. Check the latest entrance directions and last admission.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.railwaymuseum.org.uk/visit",
      sources: [
        {
          title: "National Railway Museum visit",
          url: "https://www.railwaymuseum.org.uk/visit",
          note: "General opening, ticket options, entrances and current closures.",
        },
        {
          title: "National Railway Museum Great Hall",
          url: "https://www.railwaymuseum.org.uk/whats-on/great-hall",
          note: "Displays, former engine shed and Mallard listing.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "york",
  },
  {
    slug: "york-compare-the-two-sides-of-the-city-wall",
    field: "nature",
    title: "Walk between Monk Bar and Layerthorpe on York’s city wall",
    place: "York, eastern city walls",
    summary:
      "Follow a short stretch of the walkway and compare what the raised wall puts in front of you and what it leaves behind.",
    kernel:
      "Use a permitted gate near Monk Bar and take the section towards Layerthorpe if open. Look towards the city on one side and out past the slope on the other. See where a tower interrupts each view. Leave the wall at the next open access point. Stop at ground level if steps or exposed edges are a poor fit.",
    rootedness:
      "York’s historic walls give visitors a public raised route in places where the wall is continuous. Part of the experience is finding the difference between the line on the map and what survives on the ground.",
    shift:
      "Read the wall as a change in elevation and direction as well as a historic structure.",
    humanReturn:
      "Once you are back on the street, see whether the gate helps you orient again.",
    responsibility:
      "The walkway is stepped and some parts have unguarded edges. Supervise children, give people room and respect current scaffolding and closures. The council identifies accessible views near Multangular Tower.",
    evidence:
      "The city council publishes route access, steps, partial closures and seasonal gate times. The photograph shows the wall between Monk Bar and Layerthorpe.",
    duration: "Allow 35 to 55 minutes including entry and street approaches.",
    participation: "Self-guided public walkway.",
    access:
      "Check the council’s current opening and conservation notices. In November and December the council lists earlier closing activity. Do not rely on the wall as an evening route.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.york.gov.uk/york-city-centre/city-walls/2",
      sources: [
        {
          title: "City of York, City Walls access",
          url: "https://www.york.gov.uk/york-city-centre/city-walls/2",
          note: "Map, footholds, steps and access conditions.",
        },
        {
          title: "City of York, City Walls gates",
          url: "https://www.york.gov.uk/york-city-centre/city-walls/3",
          note: "Daylight operating windows and reasons sections may close.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "york",
  },
  {
    slug: "aswan-look-for-the-cut-that-stopped-an-obelisk",
    field: "learn",
    title: "Look for the fracture that stopped an obelisk in Aswan",
    place: "Aswan, northern granite quarry",
    summary:
      "The unfinished monument still lies alongside the stone it came from. Read the work around it and find where the job had to stop.",
    kernel:
      "From designated viewpoints, follow the outline of the shaft to the quarry channels beside it. Look for the places where the stone splits. Pause where you can look along the length of the piece and see how much rock is still part of the ground.",
    rootedness:
      "Aswan’s granite quarries supplied stone for ancient Egyptian monuments. The Ministry of Tourism and Antiquities identifies fissures in the material as the reason this very large obelisk was abandoned.",
    shift:
      "See a monument as an extraction problem before imagining it upright in a temple.",
    humanReturn:
      "Look at another stone monument later and see where you can recognise the same material.",
    responsibility:
      "The quarry is exposed and uneven. Bring water, use permitted routes and check current access, shadows and heat before going. Stay away from protective edges.",
    evidence:
      "Egypt’s Ministry of Tourism and Antiquities describes the quarry, unfinished work and public admission. The photograph shows the obelisk in the quarry.",
    duration: "Allow 35 to 55 minutes onsite.",
    participation: "Self-guided admission to the archaeological site.",
    access:
      "The ministry lists usual public hours from 07:00 to 16:00. Check current hours, tickets and site access before travelling.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://egymonuments.gov.eg/en/monuments/the-unfinished-obelisk/",
      sources: [
        {
          title:
            "Egypt Ministry of Tourism and Antiquities, Unfinished Obelisk",
          url: "https://egymonuments.gov.eg/en/monuments/the-unfinished-obelisk/",
          note: "Specifies the location, fissures in the rock and current public visitor hours.",
        },
        {
          title: "Ministry of Tourism and Antiquities, Aswan visitor guide",
          url: "https://egymonuments.gov.eg/media/8341/%D9%85%D8%B4%D8%B1%D9%88%D8%B9-%D8%AF%D9%84%D9%8A%D9%84-%D8%A3%D8%B3%D9%88%D8%A7%D9%86-%D8%A5%D9%86%D8%AC%D9%84%D9%8A%D8%B2%D9%8A.pdf#page=12",
          note: "Government guide putting the northern quarry in Aswan’s archaeological landscape.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Egypt",
    countrySlug: "egypt",
    regionSlug: "aswan",
  },
  {
    slug: "aswan-follow-the-shade-across-botanical-island",
    field: "nature",
    title: "Follow the shade across Aswan’s Botanical Island",
    place: "Aswan, Botanical Island",
    summary:
      "Step off the boat and notice how quickly the river light changes under trees planted for different uses.",
    kernel:
      "Find a path between the island’s taller trees and another part of the public garden where the vegetation is lower. The collections include ornamental, aromatic and timber species. Use the labels you find and spend longer in a place that lets you see the river through the planting.",
    rootedness:
      "Aswan’s Botanical Island houses a government garden and plant collections on a small stretch of the Nile. Its uses include public recreation and research. The public paths make those collections visible without entering the research facilities.",
    shift:
      "See the difference between the exposed bank and the sheltered ground a few steps into an island garden.",
    humanReturn:
      "Let the walk give you a closer sense of the plants you can see from a boat.",
    responsibility:
      "Stay on marked paths. Heat, access and boat conditions change. Before going, confirm entry and a return with an operator who can explain boarding, fare and life jackets.",
    evidence:
      "The Aswan government visitor portal and current local reporting describe the plant collections and ordinary public boat arrival. The photograph shows the actual island garden.",
    duration: "Allow 45 to 75 minutes on the island, plus the boat both ways.",
    participation:
      "Independent paid garden entry reached by a separately arranged boat.",
    access:
      "Check current garden entry before choosing a public landing point on the east bank. Agree the return, landing and total fare. An island stop can be part of a separately agreed sail when conditions allow.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://sonosoul.gov.eg/single-place.aspx?id=10",
      sources: [
        {
          title: "Aswan government visitor portal, Botanical Island",
          url: "https://sonosoul.gov.eg/single-place.aspx?id=10",
          note: "Identifies public boat access and the kinds of planting in the island garden.",
        },
        {
          title: "Masrawy interview with Botanical Island’s director",
          url: "https://www.masrawy.com/news/news_regions/details/2026/11/2/3072681",
          note: "Recent local corroboration of public visits, planted areas and the garden’s research role.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Egypt",
    countrySlug: "egypt",
    regionSlug: "aswan",
  },
  {
    slug: "rotorua-see-which-cuts-come-first-at-te-puia",
    field: "witness",
    title: "See which cuts come first in a carving at Te Puia",
    place: "Rotorua, Te Puia, Whakarewarewa",
    summary:
      "Use the Māori Arts and Crafts Institute stop to follow a work in progress. Look for the marks that still show how the work began.",
    kernel:
      "Choose the Te Rā guided visit and use the institute stop to compare a piece being shaped with a more finished surface. From the public viewing area, look for a mark you can connect with a tool or order of work. Ask the guide what staff and artists are comfortable discussing that day.",
    rootedness:
      "The New Zealand Māori Arts and Crafts Institute teaches carving and weaving in Rotorua. The Te Rā route also goes through the geothermal valley, putting the teaching site in its wider landscape.",
    shift:
      "Notice a visible choice by the maker before seeing the finished pattern.",
    humanReturn:
      "Leave with a clearer idea of the stage in the work you were allowed to observe.",
    responsibility:
      "The ordinary public visit is observation. Workshop work and demonstrations vary. Follow the guide’s rules on photography and contact. Stay strictly on designated paths in the geothermal valley.",
    evidence:
      "Te Puia and Tourism New Zealand identify the institute as part of the public tour. The photograph shows carving students at the institute and does not identify current participants.",
    duration: "The public tour is advertised as 90 minutes, plus check-in.",
    participation:
      "Booked public guided visit with a supervised institute stop.",
    access:
      "Book the Te Rā Guided Experience and arrive at least 15 minutes early. Check the exact route, language, mobility requirements and available sessions.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.tepuia.com/experiences/",
      sources: [
        {
          title: "Te Puia public experiences",
          url: "https://www.tepuia.com/experiences/",
          note: "Separates Te Rā, the guided institute stop and other formats.",
        },
        {
          title: "Tourism New Zealand, Te Rā Guided Experience",
          url: "https://www.newzealand.com/au/plan/business/te-puia/",
          note: "Documents ordinary visitor observation of carving and weaving in the institute.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "New Zealand",
    countrySlug: "new-zealand",
    regionSlug: "rotorua",
  },
  {
    slug: "rotorua-walk-the-museums-story-outside",
    field: "witness",
    title: "Follow Rotorua Museum’s story outside its walls",
    place: "Rotorua, Paepaehakumanu Motutara Government Gardens",
    summary:
      "Meet a museum volunteer outside and follow the buildings, paths and art the walking tour uses to tell the gardens’ story.",
    kernel:
      "Meet near the museum entrance and let the volunteer set the route. Choose one place where the explanation changes what you see, perhaps a building arranged for bathing or a path that connects two very different uses of the grounds. Keep the focus on things still visible from the public paths.",
    rootedness:
      "The tours run in Paepaehakumanu Motutara Government Gardens while the museum building is closed for strengthening and redevelopment. The setting allows the museum to share local history in the space people already walk through.",
    shift:
      "See how an outdoor collection can be read even when the galleries are closed.",
    humanReturn:
      "Choose a point in the gardens you want to look at again on your own.",
    responsibility:
      "Check weather, footings and current tour operation. The building is closed, and the outdoor public tour enters no private or construction areas.",
    evidence:
      "Rotorua Museum publishes the precise meeting point, time, duration and outdoor scope. The photograph shows the public gardens approaching the old bathhouse.",
    duration: "About 90 minutes according to the museum.",
    participation: "Free public guided outdoor tour with a museum volunteer.",
    access:
      "The museum lists daily departures at 11:00 outside the museum in Government Gardens. Check the current listing and meet on Oruawhata Drive.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://rotoruamuseum.co.nz/events/details/guided-tours-of-government-gardens/",
      sources: [
        {
          title: "Rotorua Museum Government Gardens tours",
          url: "https://rotoruamuseum.co.nz/events/details/guided-tours-of-government-gardens/",
          note: "Publishes schedule, meeting point and the fact the museum is closed.",
        },
        {
          title: "Rotorua Museum, museum project",
          url: "https://rotoruamuseum.co.nz/museum-project/",
          note: "Background on the closed bathhouse and redevelopment.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "New Zealand",
    countrySlug: "new-zealand",
    regionSlug: "rotorua",
  },
  {
    slug: "jaipur-read-time-in-a-sundials-shadow",
    field: "learn",
    title: "Read a moving shadow at Jaipur’s Jantar Mantar",
    place: "Jaipur, Jantar Mantar",
    summary:
      "Use the scale of the Samrat Yantra to see how masonry, an angle and sunlight can work together as an instrument.",
    kernel:
      "Start by finding the edge that casts a shadow. Look for its relation to the marked part of the instrument. Ask a guide which reading you can make safely from the ordinary visitor route. Once you understand the first instrument, choose one that answers a different astronomical question.",
    rootedness:
      "Jantar Mantar is the eighteenth-century observatory built in Jaipur under Sawai Jai Singh II. Its astronomical instruments work at the scale of structures you can walk around.",
    shift: "See time as the result of a physical alignment you can observe.",
    humanReturn:
      "Compare one other shadow across the street before you move on.",
    responsibility:
      "Stay on marked paths and follow site rules around steps and instruments. Cloud may make the reading unavailable. Plan for heat, water and limited shade.",
    evidence:
      "India’s tourism ministry and UNESCO identify the instruments and the public site. The photograph shows the Samrat Yantra at Jantar Mantar.",
    duration: "Allow 60 to 90 minutes.",
    participation: "Self-guided admission, with a guide available separately.",
    access:
      "Visit the central Jaipur site near City Palace. Check the current entry and ticket arrangements and choose daylight with suitable conditions.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.incredibleindia.gov.in/en/rajasthan/jaipur/jantar-mantar",
      sources: [
        {
          title: "Incredible India, Jantar Mantar visitor information",
          url: "https://www.incredibleindia.gov.in/en/rajasthan/jaipur/jantar-mantar",
          note: "Names the instruments, visitor options and site.",
        },
        {
          title: "UNESCO, The Jantar Mantar, Jaipur",
          url: "https://whc.unesco.org/en/list/1338/",
          note: "Explains the constructed astronomical instruments and heritage context.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "India",
    countrySlug: "india",
    regionSlug: "jaipur",
  },
  {
    slug: "jaipur-break-open-a-pyaaz-kachori",
    field: "taste",
    title: "Break open a pyaaz kachori in Jaipur",
    place: "Jaipur, Sindhi Camp",
    summary:
      "Try the shell before the onion filling, then see what a little chutney adds to the next bite.",
    kernel:
      "At the Rawat counter on Station Road, ask for a pyaaz kachori. Take a small bite of the outer pastry before you reach the centre. If the counter serves chutney, taste it with a second bite. Take time away from the queue to decide how the hot filling and crisp shell work together.",
    rootedness:
      "The onion-filled kachori has strong associations with Rajasthan. The Rawat shop near Jaipur’s Sindhi Camp bus station gives you an ordinary counter at which to order it among savoury snacks and sweets.",
    shift:
      "Notice the dish as a contrast of textures rather than treating it as one more thing to tick off.",
    humanReturn: "Carry that comparison to the next filled pastry you try.",
    responsibility:
      "Ask at the counter about frying, chutney ingredients and shared equipment. Service and availability can vary. Step aside to eat or take your snack to a suitable place nearby.",
    evidence:
      "The shop publishes the Station Road address and a live local listing names the onion kachori. The photograph shows a Rajasthani preparation, without claiming this stall.",
    duration: "Allow 20 to 35 minutes, plus possible waiting.",
    participation: "Ordinary counter order.",
    access:
      "Find the B9 Station Road branch at Sindhi Camp. Check current hours and product availability through the shop before relying on an early stop.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://rawatmisthanbhandar.in/contact.html",
      sources: [
        {
          title: "Rawat Misthan Bhandar shop information",
          url: "https://rawatmisthanbhandar.in/contact.html",
          note: "Official address and contact information for the exact Sindhi Camp branch.",
        },
        {
          title: "Rawat Mishthan Bhandar Sindhi Camp listing",
          url: "https://magicpin.in/Jaipur/Sindhi-Camp/Restaurant/Rawat-Mishthan-Bhandar/store/1c284",
          note: "Current menu listing names the pyaaz kachori and identifies the branch.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "India",
    countrySlug: "india",
    regionSlug: "jaipur",
  },
  {
    slug: "leipzig-follow-paper-through-a-printing-press",
    field: "learn",
    title: "Follow paper through a press in Leipzig’s printing museum",
    place: "Leipzig, Museum für Druckkunst, Plagwitz",
    summary:
      "Read a machine as a sequence of jobs. Find where the sheet comes in, where it meets ink and where it has to leave straight.",
    kernel:
      "Go to the working machine displays. If a demonstration is running, watch the sheet from a safe distance. Otherwise, follow a paper route with your eye and ask which part of the press held the image. Compare what you can see of the machine with a sheet produced by a different method.",
    rootedness:
      "Leipzig has a long history as a printing and publishing city. The workshop museum in Plagwitz keeps machinery and tools in the context in which people used them.",
    shift:
      "Connect the appearance of a printed surface with the mechanics that produced it.",
    humanReturn:
      "Look at the margins, ink and repetition of the next printed page you handle.",
    responsibility:
      "Ask which demonstrations are available before going. Keep hands away from machinery and follow staff directions. A normal museum ticket is separate from workshops and group reservations.",
    evidence:
      "The museum describes the working prints and machines, public hours and gallery access. The photograph shows a Rockstroh press in the museum.",
    duration: "Allow 60 to 90 minutes.",
    participation:
      "Self-guided admission. A demonstration depends on the public schedule and staff.",
    access:
      "Use the entrance at Nonnenstraße 38. Normal public opening is Wednesday to Sunday. The museum lists a winter closure from 21 December 2026 through 3 January 2027.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://druckkunst-museum.de/de/besuch.html",
      sources: [
        {
          title: "Museum für Druckkunst, hours and prices",
          url: "https://druckkunst-museum.de/de/besuch.html",
          note: "Published public opening, accessibility, seasonal closures and location.",
        },
        {
          title: "Museum of the Printing Arts, working collection",
          url: "https://druckkunst-museum.de/en/about-us.html",
          note: "Explains the working presses, museum roles and public access.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "leipzig",
  },
  {
    slug: "leipzig-follow-a-sound-through-the-gewandhaus",
    field: "gather",
    title: "Follow one instrument through the Gewandhaus orchestra",
    place: "Leipzig, Gewandhaus, Augustusplatz",
    summary:
      "Choose an orchestral programme and listen for the moment a sound you can pick out becomes part of the whole hall.",
    kernel:
      "Read the programme before taking your seat. Start by listening for one section you recognise. Wait for a passage where the sound moves elsewhere in the orchestra, then see how easy it is to pick up that first instrument again. Use the hall’s acoustic impression as part of the listening, rather than expecting the same result from every seat.",
    rootedness:
      "The Gewandhausorchester plays public concerts in the Great Hall at Augustusplatz. The regular Große Concerte series lets a listener choose an actual work, date and seat.",
    shift:
      "Move between listening to one line and hearing what the other players are doing with it.",
    humanReturn: "Choose a passage to hear again after the performance.",
    responsibility:
      "Book the exact programme and check its location, running time and arrival instructions. Observe rules on photography and recording. Ask the venue about assisted access and suitable seating as needed.",
    evidence:
      "The Gewandhaus publishes programmes and individual ticket arrangements. The photograph shows the building on Augustusplatz from the public square.",
    duration: "Use the running time of the selected performance.",
    participation: "Reserved seated orchestral concert.",
    access:
      "Select a public Großes Concert in the Großer Saal and use the concert’s own booking link. Check that the exact event names the programme you want.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.gewandhausorchester.de/en/grosse-concerte/",
      sources: [
        {
          title: "Gewandhaus, Große Concerte programme",
          url: "https://www.gewandhausorchester.de/en/grosse-concerte/",
          note: "Public programmes, venues and dated events.",
        },
        {
          title: "Gewandhaus ticket information",
          url: "https://www.gewandhausorchester.de/en/ticketinformation/",
          note: "Booking route and hall seat plans.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "leipzig",
  },
  {
    slug: "sharjah-follow-the-sky-from-astrolabe-to-dome",
    field: "learn",
    title: "Follow the sky from an astrolabe to a dome in Sharjah",
    place: "Sharjah, Museum of Islamic Civilisation, Al Majarrah",
    summary:
      "Start with one instrument made to be held. Then look for the way a much larger surface turns the same sky into a pattern overhead.",
    kernel:
      "Look for an astrolabe in the public galleries. Use the museum’s labels to find the marks that make it a working instrument. Then go to the central area and look up towards the celestial mosaic when the view is available. See what each surface needs to make positions legible.",
    rootedness:
      "The museum occupies Sharjah’s former Souq Al Majarrah. It holds scientific instruments along with manuscripts, ceramics and other material that situates their making and use in different places and periods.",
    shift:
      "Compare a sky you can measure with one you can recognise in a building.",
    humanReturn:
      "Notice a mark on the instrument you would otherwise have taken for decoration.",
    responsibility:
      "Objects and rooms can move or close. Follow dress and photography guidance, and use the museum’s visitor information if you need to plan access across floors.",
    evidence:
      "Sharjah Museums Authority documents the site, galleries and ordinary admission. Sharjah’s visitor authority identifies the astrolabes and dome mosaic. The photograph shows the museum’s interior hall.",
    duration: "Allow 70 to 100 minutes.",
    participation: "Self-guided admission to the museum.",
    access:
      "Check current hours before going to Al Majarrah. Friday has a later start and religious holidays or Ramadan can change entry.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.sharjahmuseums.ae/en-US/Museums/Sharjah-Museum-of-Islamic-Civilization",
      sources: [
        {
          title: "Sharjah Museums Authority, Museum of Islamic Civilisation",
          url: "https://www.sharjahmuseums.ae/en-US/Museums/Sharjah-Museum-of-Islamic-Civilization",
          note: "Official gallery information, access, fees and holiday arrangements.",
        },
        {
          title: "Visit Sharjah, Museum of Islamic Civilisation",
          url: "https://www.visitsharjah.com/en/activities/culture/sharjah-museum-of-islamic-civilization/",
          note: "Identifies the astrolabes and the ceiling mosaic in the former souq.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United Arab Emirates",
    countrySlug: "united-arab-emirates",
    regionSlug: "sharjah",
  },
  {
    slug: "sharjah-read-the-waterline-from-a-wasit-hide",
    field: "nature",
    title: "Read the waterline from a bird hide at Wasit",
    place: "Sharjah, Wasit Wetland Centre",
    summary:
      "Use the public viewing point to spend time with the edge of a wetland that sits within the city.",
    kernel:
      "Ask which public hide or viewing point is open. Choose a narrow patch where mud, shallow water and plants meet. Watch for movement there before looking farther out. Let a quiet visit be enough if few birds are visible.",
    rootedness:
      "Wasit protects a wetland with a mix of salt flats, pools and a lake. Its visitor centre gives people a way to look into the habitat while leaving space around the wildlife.",
    shift:
      "Find out how much changes at a single waterline when you stay still.",
    humanReturn:
      "Keep a detail of the wetland that you can recognise without seeing a particular bird.",
    responsibility:
      "Stay in designated visitor areas. Keep quiet and never feed, approach or handle birds. Check heat, hours and what viewing points are available. Wildlife is independent of the schedule.",
    evidence:
      "The UAE environment ministry and Sharjah’s visitor authority describe the reserve and public viewing. The photograph shows the actual wetland without promising a bird sighting.",
    duration:
      "Allow 45 to 80 minutes for visitor access and time at a viewing point.",
    participation:
      "Public reserve viewing from designated hides or the visitor centre.",
    access:
      "Use the Wasit Wetland Centre entry and check which facilities and hours apply on your date. Verify any booking requirements before leaving central Sharjah.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.moccae.gov.ae/ar/knowledge/ecotourism/wasit-nature-reserve",
      sources: [
        {
          title: "UAE Ministry of Climate Change and Environment, Wasit",
          url: "https://www.moccae.gov.ae/ar/knowledge/ecotourism/wasit-nature-reserve",
          note: "Official reserve information and visitor contact.",
        },
        {
          title: "Visit Sharjah, Wasit Nature Reserve",
          url: "https://www.visitsharjah.com/en/activities/nature-and-wildlife/wasit-nature-reserve/",
          note: "Names the visitor centre, hides and public visit conditions.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United Arab Emirates",
    countrySlug: "united-arab-emirates",
    regionSlug: "sharjah",
  },
  {
    slug: "bordeaux-taste-the-basin-at-the-capucins",
    field: "taste",
    title: "Taste Arcachon oysters at a Bordeaux market counter",
    place: "Bordeaux, Marché des Capucins",
    summary:
      "Order a few oysters at Chez Jean-Mi and see what one bite can tell you before you add lemon.",
    kernel:
      "Go to the counter while the market is trading. Ask what is available from the Arcachon basin and order a small plate you can eat on site. Try one plain. Notice what comes first, its texture or the taste of the water, before trying another with lemon if it is served.",
    rootedness:
      "The Capucins market gives Bordeaux a place to eat oysters from the nearby Atlantic basin amid its ordinary food trade. At Chez Jean-Mi, eating stands alongside shopping for seafood and vegetables.",
    shift:
      "Give the oyster’s place of origin attention before turning it into a familiar market lunch.",
    humanReturn: "Ask which part of the basin the next plate comes from too.",
    responsibility:
      "Ask about shellfish and cross-contact before ordering. Raw seafood may be unsuitable for some visitors. Check market and counter hours separately and leave space around the stall.",
    evidence:
      "The market and city tourism office identify the counter and the Arcachon oysters. The photograph shows oysters from Cap Ferret and does not depict Chez Jean-Mi’s serving.",
    duration: "Allow 35 to 55 minutes, plus possible waiting.",
    participation: "Walk-up market counter tasting.",
    access:
      "Use the public market at Place des Capucins. The market ordinarily opens Tuesday through Sunday and closes in the early afternoon. Confirm the counter’s service before making a special trip.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl:
        "https://marchedescapucins.com/commercants/chez-jean-mi-huitres-fruits-de-mer-copie/",
      sources: [
        {
          title: "Marché des Capucins, Chez Jean-Mi",
          url: "https://marchedescapucins.com/commercants/chez-jean-mi-huitres-fruits-de-mer-copie/",
          note: "Names the counter, its location and the Arcachon oysters.",
        },
        {
          title: "Bordeaux Tourism, where to taste oysters",
          url: "https://www.bordeaux-tourisme.com/deguster-huitres",
          note: "City visitor guidance on oyster service in the market and the local food context.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "bordeaux",
  },
  {
    slug: "bordeaux-read-the-concrete-behind-the-projection",
    field: "learn",
    title: "Read the concrete behind the projection at Bassins des Lumières",
    place: "Bordeaux, former submarine base",
    summary:
      "Start by noticing the thickness of the old basin walls. Inside, watch what projected light and sound do to the concrete and water.",
    kernel:
      "At the visitor entry, take a look at the building’s repeated bays. Follow the public route into the exhibition and stand in a designated spot where reflected light enters your view. Look for an edge that still belongs to the old structure when the image across it changes.",
    rootedness:
      "Bassins des Lumières fits an immersive exhibition into part of Bordeaux’s former wartime submarine base. The surviving concrete and water help determine the way the projections can be seen.",
    shift:
      "Use the building itself to understand why this projection would feel different in an ordinary cinema.",
    humanReturn:
      "See if the building looks a little different when you step back outside.",
    responsibility:
      "The interior can be dark, with reflected light, amplified sound and moving imagery. Follow safety signs near the basins and check access and suitability. The programme changes.",
    evidence:
      "The venue and Bordeaux tourism describe the public route and former base. The image is an archival exterior showing the basin bays, with no depiction of a current exhibition.",
    duration: "Allow 60 to 90 minutes.",
    participation: "Ticketed self-guided immersive exhibition.",
    access:
      "Choose a current exhibition and use the venue’s current hours and ticketing information. Check late entry and route closures before going to the base.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.bassins-lumieres.com/fr/visiter/informations-pratiques/horaires",
      sources: [
        {
          title: "Bassins des Lumières hours",
          url: "https://www.bassins-lumieres.com/fr/visiter/informations-pratiques/horaires",
          note: "Current public admission and programme schedules.",
        },
        {
          title: "Bordeaux Tourism, Bassins des Lumières",
          url: "https://www.bordeaux-tourisme.com/offre/les-bassins-des-lumieres",
          note: "Describes the converted base and immersive public format.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "bordeaux",
  },
  {
    slug: "delft-find-the-lean-in-the-oude-kerk",
    field: "learn",
    title: "Find the lean in Delft’s old church tower",
    place: "Delft, Oude Delft canal",
    summary:
      "Use the canal-side houses as a reference, then look inside the Oude Kerk for the much smaller traces left by the people buried there.",
    kernel:
      "Start on a public pavement along Oude Delft. Compare the tower with one or two nearby façades and see where a straight line stops matching it. Inside the church, look for the grave marker for Johannes Vermeer and spend a moment with its scale after the height of the tower.",
    rootedness:
      "The Oude Kerk has stood in Delft since the thirteenth century. Its crooked tower marks a bend in the city’s street view, while the church’s floor records people who worked in the same city.",
    shift:
      "Learn to use the buildings next to a landmark to see it more precisely.",
    humanReturn:
      "Look for where the tower comes back into view from a different stretch of canal.",
    responsibility:
      "Use the public pavement and give cyclists room. The church is an active place of worship. This visit stays at street and church floor level. Respect services and any closed areas.",
    evidence:
      "The church operator and Delft visitor office document the public visit, the leaning tower and the burials. The documentary photograph shows the Oude Kerk from the canal-side street.",
    duration: "Allow 35 to 60 minutes including the outside view.",
    participation:
      "Self-guided street observation followed by a ticketed church visit.",
    access:
      "Enter at Heilige Geestkerkhof 25. Check public hours before arrival. The church normally closes to visitors on Sundays and has shorter winter hours.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.oudeennieuwekerkdelft.nl/en",
      sources: [
        {
          title: "Oude and Nieuwe Kerk Delft",
          url: "https://www.oudeennieuwekerkdelft.nl/en",
          note: "Church operator and ticket information.",
        },
        {
          title: "Delft visitor office, Oude Kerk",
          url: "https://www.indelft.nl/en/locations/4194326291/old-church",
          note: "Tower, Vermeer’s burial, public entrance and winter schedule.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "delft",
  },
  {
    slug: "delft-follow-the-light-in-vermeers-rooms",
    field: "learn",
    title: "Follow the light through two of Vermeer’s rooms",
    place: "Delft, Voldersgracht",
    summary:
      "Compare two interiors at the Vermeer Centrum and see what a window lets you infer about an entire room.",
    kernel:
      "Choose two interiors in the chronological display of life-size reproductions. In each, look for the first place the light falls and the surface it leaves dark. Then use the studio display or included audio guide to test what you noticed about perspective and the position of the painter.",
    rootedness:
      "Delft was Vermeer’s home and workplace. The centre is on Voldersgracht, at the former site of the painters’ guild, and brings reproductions of work now dispersed across collections into one visit.",
    shift:
      "Come away able to compare a painter’s choices across rooms you can see at the same scale.",
    humanReturn:
      "Follow the canal after leaving and notice which real windows face the brighter sky.",
    responsibility:
      "Use reproductions for close comparison. The centre clearly identifies the exhibition works as reproductions. Its visitor page describes lift access and an accessible toilet.",
    evidence:
      "The centre documents the exhibition method, location and audio guide. The photograph shows the actual building on Voldersgracht.",
    duration: "Allow about 60 to 90 minutes.",
    participation: "Self-guided exhibition with an included audio tour.",
    access:
      "Buy an ordinary admission ticket online or at the door. The venue does not require timed entry for standard admission. The audio guide is offered in eight languages, including Dutch and English. Check holiday hours.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.vermeerdelft.nl/en/opening-hours",
      sources: [
        {
          title: "Vermeer Centrum, plan your visit",
          url: "https://www.vermeerdelft.nl/en/opening-hours",
          note: "Current hours, admissions, audio tour languages and accessibility.",
        },
        {
          title: "Vermeer Centrum, permanent exhibition",
          url: "https://www.vermeerdelft.nl/en/permanent-exhibition",
          note: "Exhibition layout and the focus on Vermeer’s studio and paintings.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "delft",
  },
  {
    slug: "johannesburg-buy-in-season-at-victoria-yards",
    field: "taste",
    title: "Buy what is growing at Victoria Yards",
    place: "Johannesburg, Lorentzville",
    summary:
      "Where workshops and studios share a former industrial site, ask what came out of the garden this week and see what is ready to buy.",
    kernel:
      "Use the public entrance and ask where garden purchases are made. Look for beds that have just been planted and beds that are already at harvest. If the gardener is available, ask about one fruit or vegetable before choosing what to take away.",
    rootedness:
      "The urban agriculture project sits between working buildings at Victoria Yards. It makes food cultivation and the selling of produce visible inside a former industrial site in Lorentzville.",
    shift:
      "Understand what a seasonal purchase looks like when you can see the beds that supply it.",
    humanReturn:
      "Take something you can use if there is a harvest for sale. Leave room for a lunch elsewhere.",
    responsibility:
      "Stay on marked public paths. Ask before photographing staff or stepping into a workspace. This is a working garden and any conversation or sale depends on who is on duty and what is in season.",
    evidence:
      "Victoria Yards lists weekday garden access and direct produce sales. The venue’s published history records the former laundry and the creation of the precinct. The photograph is the site’s own view of the actual garden.",
    duration: "Allow 30 to 50 minutes.",
    participation:
      "Self-guided precinct stop with optional direct produce purchase.",
    access:
      "Go on a weekday to 16 Viljoen Street. The precinct and garden publish slightly different opening hours. Aim for their overlap from 09:00 to 16:00 and check the office if making a special trip for produce.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://www.victoriayards.co.za/",
      sources: [
        {
          title: "Victoria Yards, public access and urban farming",
          url: "https://www.victoriayards.co.za/",
          note: "Garden sale hours, general precinct hours and address.",
        },
        {
          title: "Victoria Yards, history of the site",
          url: "https://www.victoriayards.co.za/about",
          note: "Industrial history and current mix of on-site activities.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "South Africa",
    countrySlug: "south-africa",
    regionSlug: "johannesburg",
  },
  {
    slug: "johannesburg-hear-a-live-voice-in-newtown",
    field: "gather",
    title: "Hear a live voice on a Newtown stage",
    place: "Johannesburg, Market Theatre",
    summary:
      "Choose a performance that speaks to you and hear it in a former market building where Johannesburg has made space for local theatre since 1976.",
    kernel:
      "Start with the listed writer or performer and the show description. Book for the evening that fits and find the exact room on your ticket. During the performance, pay attention to when a pause changes the way the audience listens.",
    rootedness:
      "The Market Theatre was established in a former market in Newtown. Its stages continue to support both established performers and early-career artists, including spoken-word and new theatre work.",
    shift:
      "Put a voice and a room alongside what you have learned about the city during the day.",
    humanReturn:
      "Leave time afterwards to talk about a sentence or a turn in the performance that stayed with you.",
    responsibility:
      "Each production sets its language, age guidance and duration. Check the listing and any late admission or recording policy. Arrange your return before the performance if you will leave after dark.",
    evidence:
      "The theatre and its ticket seller document public performances in Newtown. The photograph shows the actual building entrance. EA has not assessed any listed production in person.",
    duration: "Allow one listed performance and time for check-in.",
    participation: "Ticketed live-performance audience.",
    access:
      "Select a dated show in the theatre’s public listings. Follow the booking link, check the room and entrance, and use the programme for age and language guidance. Evening performances depend on the date.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://markettheatre.co.za/",
      sources: [
        {
          title: "Market Theatre, current programme",
          url: "https://markettheatre.co.za/",
          note: "Public event listings and access to the box office.",
        },
        {
          title: "Market Theatre, visitor directions",
          url: "https://markettheatre.co.za/contact/",
          note: "Public address, box-office opening and arrival directions.",
        },
        {
          title: "Market Theatre, December 2026 Majaivan listing",
          url: "https://markettheatre.co.za/lee-che-janecke-brings-majaivan-to-johannesburg-litchi-wadibusa/",
          note: "Example of a dated South African public performance and direct booking pathway.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "South Africa",
    countrySlug: "south-africa",
    regionSlug: "johannesburg",
  },
  {
    slug: "brasilia-follow-the-cerrado-out-of-the-open",
    field: "move",
    title: "Follow the Cerrado out of the open at Brasília’s botanical garden",
    place: "Brasília, Jardim Botânico",
    summary:
      "On the Trilha Ecológica, walk from exposed fields to the denser plants that mark the shade and water of the Cerrado.",
    kernel:
      "Ask at the botanical garden for the start of the Trilha Ecológica. Pay attention to where the grass gives way to tighter trees. Use the marked path to compare an open patch with the gallery forest and see how fast the sense of exposure changes. Leave wildlife sightings to chance.",
    rootedness:
      "The federal district’s botanical garden protects a surviving section of the Cerrado. The public route passes through several forms of the same biome and near a source feeding the Cabeça de Veado watercourse.",
    shift:
      "Read the Cerrado as a changing landscape rather than a single kind of open scrub.",
    humanReturn:
      "See whether you can describe the boundaries between the landscapes you just crossed.",
    responsibility:
      "About 3.5 km on a walking trail. Ask about weather, trail closures and footing, take water and sun protection, and stay on signed public routes. Do not enter waterways or leave the marked path.",
    evidence:
      "The botanical garden describes the current walking route, habitats and visitor rules. The photo records the Trilha Ecológica on an earlier visit and cannot show current conditions.",
    duration:
      "Allow 90 minutes to two hours on the trail, plus time from the public entrance.",
    participation: "Self-guided signed walking trail.",
    access:
      "Use the public Jardim Botânico entrance. General hours are Tuesday through Sunday from 09:00 to 17:00 with last entry at 16:30. Check the trail before starting. The route is for people on foot.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.jardimbotanico.df.gov.br/espacos-jbb/trilhas",
      sources: [
        {
          title: "Jardim Botânico de Brasília, public trails",
          url: "https://www.jardimbotanico.df.gov.br/espacos-jbb/trilhas",
          note: "Route length, habitats and walking-only access.",
        },
        {
          title: "Jardim Botânico de Brasília, hours and tickets",
          url: "https://www.jardimbotanico.df.gov.br/visitacao/horarios-e-ingressos",
          note: "Current admission times and rules.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Brazil",
    countrySlug: "brazil",
    regionSlug: "brasilia",
  },
  {
    slug: "brasilia-compare-the-two-houses-under-the-domes",
    field: "learn",
    title: "Compare the two houses beneath Brasília’s Congress domes",
    place: "Brasília, Praça dos Três Poderes",
    summary:
      "Follow the public route from Niemeyer’s exterior into the working buildings of Brazil’s two legislative chambers.",
    kernel:
      "Look at the pair of bowls and towers from the public approach before joining the tour. Ask how the rooms visited connect the two houses. Watch for what the guide points out about sight lines, seating and the route in from the public hall.",
    rootedness:
      "The building opened as the new capital took over the functions of the federal government in 1960. Its two domes make the presence of two legislative bodies visible from an unusually long way away.",
    shift:
      "Use the visit to connect the familiar silhouette with the different rooms it contains.",
    humanReturn:
      "Look back from the plaza and see which of the two curves you can now place in your mental map.",
    responsibility:
      "Use the official booking and check-in process. Bring the confirmation and government photo ID. The operator publishes weekday clothing requirements. Legislative activities or security can change rooms or cancel access.",
    evidence:
      "Both houses publish the ordinary visitor programme and the recent requirement to reserve online. The photograph shows the chamber itself at an earlier session. The tour does not guarantee access during a sitting.",
    duration: "Allow about an hour for a standard tour, plus check-in.",
    participation: "Pre-booked public guided visit.",
    access:
      "Reserve through the National Congress website and use its current calendar. Outside recess, general public visits are ordinarily Monday, Friday, Saturday, Sunday and public holidays. Confirm the language in the booking process. The Chamber publishes a separate English visitor page.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www2.congressonacional.leg.br/visite",
      sources: [
        {
          title: "Visit the National Congress, public booking",
          url: "https://www2.congressonacional.leg.br/visite",
          note: "Current schedule, route, public booking and notices.",
        },
        {
          title: "Chamber of Deputies, current visit policy",
          url: "https://www2.camara.leg.br/a-camara/conheca/visiteacamara",
          note: "Advance reservation and visitor access.",
        },
        {
          title: "Chamber of Deputies, English visitor information",
          url: "https://www2.camara.leg.br/english/visiting-the-chamber",
          note: "English-language visitor pathway and building context.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Brazil",
    countrySlug: "brazil",
    regionSlug: "brasilia",
  },
  {
    slug: "dubrovnik-find-the-grain-holes-at-rupe",
    field: "learn",
    title: "Look down into Dubrovnik’s old grain store",
    place: "Dubrovnik, Rupe granary",
    summary:
      "In a vaulted stone room above the Old Town, find the openings in the floor where the Dubrovnik Republic kept a reserve of grain.",
    kernel:
      "Begin on the ground floor of the Ethnographic Museum, where the grain storage is presented in place. Look from an opening to the walls and the height of the rooms. If the upper floors are open, compare the granary with the tools, textiles and dress displayed above.",
    rootedness:
      "The Dubrovnik Republic finished the Rupe granary in 1590. The pits and drying rooms served the city’s food reserves. The galleries now set that infrastructure alongside material from villages and islands of the surrounding region.",
    shift:
      "See how a fortified city made room to store food as carefully as it defended its walls.",
    humanReturn:
      "Look at the rise back down towards the harbour and picture the work required to move a cargo uphill.",
    responsibility:
      "Expect an uphill approach and potential stairs. Ask the museum about access to specific floors if needed. Observe the pits from the marked visitor area.",
    evidence:
      "The museum documents the ground-floor grain stores and permanent exhibitions. Its photograph shows the actual vaulted room and floor openings.",
    duration: "Allow 45 to 75 minutes.",
    participation: "Ticketed self-guided museum visit.",
    access:
      "Use the public entrance to the Ethnographic Museum in Rupe. It normally closes on Tuesdays. Check museum holidays and the final admission time.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://dumus.hr/en/ethnographic-museum/about-museum",
      sources: [
        {
          title: "Dubrovnik Museums, Ethnographic Museum",
          url: "https://dumus.hr/en/ethnographic-museum/about-museum",
          note: "Grain pits, building history and permanent upstairs displays.",
        },
        {
          title: "Dubrovnik Museums, opening hours",
          url: "https://www.dumus.hr/en/opening-hours",
          note: "Current seasonal and holiday public access.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Croatia",
    countrySlug: "croatia",
    regionSlug: "dubrovnik",
  },
  {
    slug: "dubrovnik-compare-a-ships-tools-at-st-john",
    field: "learn",
    title: "Compare a ship’s tools inside Fort St John",
    place: "Dubrovnik, Old Port",
    summary:
      "Go into the fort at the mouth of Dubrovnik’s Old Port and see how a model and a real instrument tell different parts of a voyage.",
    kernel:
      "In the Maritime Museum, choose a vessel model and look at the deck and rigging before reading its label. Then find a navigation instrument or piece of ship equipment that tells you something the model cannot. On your way out, look from the fort back into the port it helped protect.",
    rootedness:
      "The Maritime Museum occupies Fort St John on the outer edge of the Old Port. Its collections bring together the ships, equipment and records of a city whose maritime life extended far beyond the walls.",
    shift:
      "Link the harbour you can see to one practical decision a sailor had to make at sea.",
    humanReturn:
      "Choose the object you would use to explain Dubrovnik’s maritime history to someone standing at the quay.",
    responsibility:
      "The museum is inside a historic fort. Confirm floors and step-free options before arriving if needed. Displays and individual objects can change.",
    evidence:
      "Dubrovnik Museums documents the permanent visit and the ship equipment and navigation collections. The photograph shows the museum galleries at an earlier date.",
    duration: "Allow 45 to 75 minutes.",
    participation: "Ticketed self-guided museum visit.",
    access:
      "Use the Maritime Museum entrance at Fort St John. Wednesday is the usual closure. Winter hours are shorter. Confirm admission and check the museum’s holiday notices.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.dumus.hr/en/maritime-museum/",
      sources: [
        {
          title: "Dubrovnik Museums, Maritime Museum",
          url: "https://www.dumus.hr/en/maritime-museum/",
          note: "Official institution and the permanent maritime collection.",
        },
        {
          title: "Dubrovnik Museums, Maritime Museum collections",
          url: "https://www.dumus.hr/en/maritime-museum/collections/",
          note: "Related collections of models, ship equipment and instruments.",
        },
        {
          title: "Dubrovnik Museums, opening hours",
          url: "https://www.dumus.hr/en/opening-hours",
          note: "Public hours for the Fort St John museum.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Croatia",
    countrySlug: "croatia",
    regionSlug: "dubrovnik",
  },
  {
    slug: "beppu-tuck-the-last-strip-into-a-flower-basket",
    field: "make",
    title: "Tuck the last bamboo strip into a flower basket in Beppu",
    place: "Beppu, Traditional Bamboo Crafts Center",
    summary:
      "Try a small shikainami flower basket at a centre where the same material can become a kitchen tool or a piece of sculpture.",
    kernel:
      "Choose the shikainami session and follow the tutor through the first interlocking strips. Look for when a loose set of crossings starts to hold its shape. Leave time to visit the gallery and notice how much more variation comes from changing the width and direction of the weave.",
    rootedness:
      "Beppu grew a distinctive bamboo craft alongside its bathing economy. Woven vessels moved from practical uses in and around the hot springs to workshops and exhibitions of their own.",
    shift:
      "Feel where the flexibility of a bamboo strip becomes a source of strength.",
    humanReturn:
      "Look at the pattern you made from above and then from the side. The two views tell different stories about the construction.",
    responsibility:
      "The centre lists age restrictions for the flower basket. Check that the tutor can support your language and follow handling instructions. Museum admission and workshop availability are separate.",
    evidence:
      "Beppu’s crafts centre documents the class and the updated booking policy. The licensed image shows regional bamboo weaving displayed at Ōita Station, outside the centre, and serves as a close look at the material.",
    duration: "Allow about an hour for the basket plus time for the gallery.",
    participation: "Tutor-led introductory bamboo weaving.",
    access:
      "Use the centre’s booking form or telephone to secure a place. Its March 2026 notice says walk-ins may be accepted if staff and places are available and reservations take priority. Groups still book in advance. Check the flower basket’s age threshold before reserving.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://takezaikudensankaikan.jp/pages/1?b_id=1&detail=1&r_id=621",
      sources: [
        {
          title: "Beppu Bamboo Crafts Center, current class notice",
          url: "https://takezaikudensankaikan.jp/pages/1?b_id=1&detail=1&r_id=621",
          note: "Updated direct conditions for walk-ins, reservations and groups.",
        },
        {
          title: "Beppu Bamboo Crafts Center, public class formats",
          url: "https://takezaikudensankaikan.jp/pages/49/",
          note: "Flower basket and bamboo bell formats.",
        },
        {
          title: "Kyushu Tourism Organization, crafts centre",
          url: "https://www.visit-kyushu.com/en/see-and-do/spots/beppu-city-traditional-bamboo-crafts-center/",
          note: "Materials, location and age guidance for the introductory basket.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "beppu",
  },
  {
    slug: "beppu-cook-lunch-over-kannawas-steam",
    field: "taste",
    title: "Cook lunch over Kannawa’s geothermal steam",
    place: "Beppu, Kannawa",
    summary:
      "Put a basket into the steam at Jigokumushi Kobo and taste what changes when the heat comes straight from a hot spring.",
    kernel:
      "Choose an available ingredient basket and ask which steam chamber and timing the staff recommend. Follow their signals to put it in and take it out. Taste a vegetable while it is still warm and compare what the steam did to its inside and edges.",
    rootedness:
      "The Kannawa district has long put the steam from its springs to work in cooking. At this public kitchen the steam chambers bring the heat source and the timing into view.",
    shift:
      "See a hot spring as part of how a neighbourhood cooks, as well as how it bathes.",
    humanReturn:
      "Pick an ingredient you would like to try with steam again at home.",
    responsibility:
      "Steam and lids can burn. Put the basket in or take it out only as directed and use the provided protection. Ask about dietary needs, allergens and shared equipment.",
    evidence:
      "The city and tourism site confirm the public kitchen and equipment. Its photo library shows the actual steam chambers.",
    duration: "Allow 45 to 90 minutes including possible wait and time to eat.",
    participation:
      "Public geothermal steam-cooking experience with staff instruction.",
    access:
      "Check the municipal page before lunch for last reception, ingredient rules and periodic closures. Ask staff about availability on arrival. The meal and equipment can be priced separately.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://beppu-tourism.com/gourmet/jigokumushikouboukannawa/",
      sources: [
        {
          title: "Beppu Tabi: Jigokumushi Kobo Kannawa",
          url: "https://beppu-tourism.com/gourmet/jigokumushikouboukannawa/",
          note: "Municipal operator, current access, steam chamber details and buses.",
        },
        {
          title: "Beppu Tourism, Jigokumushi Kobo",
          url: "https://beppu-tourism.com/experience/jigokumushikouboukannawa/",
          note: "The public cooking experience, address and local context.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "beppu",
  },
  {
    slug: "ravenna-follow-the-turn-in-san-vitales-gold",
    field: "witness",
    title: "Follow the turn of the gold above San Vitale",
    place: "Ravenna, Basilica of San Vitale",
    summary:
      "Let your eye move from the small repeated leaves in a vault to the gold and blue that hold its full shape.",
    kernel:
      "Stand where the public route gives you a clear view of the presbytery. Find the lamb in the centre and follow a band of leaves away from that point. As you move through the accessible aisle, see which surfaces throw the light back at you. Keep space for other visitors while you look up.",
    rootedness:
      "San Vitale is part of Ravenna’s early Christian UNESCO group. The sixth-century decoration uses the building’s angles and curved surfaces as part of what you see.",
    shift:
      "Connect the direction of a small mosaic piece with the impression of a whole room.",
    humanReturn:
      "Take one pattern or change in light to the afternoon mosaic table.",
    responsibility:
      "Respect the basilica as a religious space. Check its current access, ticket bundling, dress and photography instructions. Stay within visitor areas.",
    evidence:
      "The City of Ravenna and monument operator document the mosaic, public access and current opening hours. The photograph shows the actual presbytery vault, credited from the Wiki Loves Monuments submission.",
    duration: "Allow 45 to 60 minutes at San Vitale.",
    participation: "Ticketed self-guided basilica visit.",
    access:
      "Use the monument operator’s timed or combined ticket options as shown for your date. Verify last admission. A visit to the nearby mausoleum can have separate reservation conditions.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.ravennapass.com/opening-hours/",
      sources: [
        {
          title: "Ravenna Pass, monument hours",
          url: "https://www.ravennapass.com/opening-hours/",
          note: "Operator opening hours and rules for the current visitor tickets.",
        },
        {
          title: "Ravenna Tourism, San Vitale",
          url: "https://www.turismo.ra.it/en/culture-and-history/religious-buildings/basilica-san-vitale/",
          note: "Basilica context, mosaic subjects and current visit details.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "ravenna",
  },
  {
    slug: "ravenna-read-classe-from-the-sugar-works",
    field: "learn",
    title: "Read the old port from inside Classe’s former sugar works",
    place: "Ravenna, Classe",
    summary:
      "Start with traces of a port on the Adriatic, then see who worked the building that now keeps its history.",
    kernel:
      "At Classis, find the part of the exhibition on Classe and Ravenna as a port. Use the displays to locate the water that once brought trade to this area. In the last room, leave time for the photographs or recorded testimony on the sugar works. Follow one visible part of the building back outside.",
    rootedness:
      "The town of Classe has held very different kinds of work. The museum tells the ancient story inside a former factory that employed people from the surrounding area in the twentieth century.",
    shift:
      "See that a building can be one of a museum’s exhibits as well as a space for the collection.",
    humanReturn:
      "Decide which layer made the route from present-day Ravenna more legible.",
    responsibility:
      "Use regular museum admission. The ancient port archaeological site has separate access and the visit planned here takes place inside Classis. Check the current accessibility and multimedia information.",
    evidence:
      "Classis and Ravenna Tourism confirm the displays and their setting in a converted sugar works. The photograph is from the museum’s promotional archive and shows the actual entrance.",
    duration: "Allow 75 to 100 minutes.",
    participation: "Ticketed self-guided museum visit.",
    access:
      "Use the entrance on Via Classense 29. Ravenna tourism lists bus line 4 from Ravenna station and walk-in access from Classe rail station. Check current services and the earlier last admission before leaving the centre.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://classisravenna.it/il-museo/",
      sources: [
        {
          title: "Classis Ravenna, museum and collections",
          url: "https://classisravenna.it/il-museo/",
          note: "Primary museum source on the former factory, historical testimony and exhibitions.",
        },
        {
          title: "Ravenna Tourism, Classis public visit",
          url: "https://www.turismo.ra.it/cultura-e-storia/musei-biblioteche/museo-classis-ravenna",
          note: "Current hours, transport from the centre, tickets and access.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "ravenna",
  },
  {
    slug: "george-town-watch-a-house-use-its-open-sky",
    field: "learn",
    title: "Watch a George Town house use its open sky",
    place: "George Town, Church Street",
    summary:
      "Stand at the edge of the mansion’s interior court and see how a shaft of daylight makes several rooms feel connected.",
    kernel:
      "Begin at the central court in the Pinang Peranakan Mansion. Notice how the light reaches the lower floor and where the veranda has deeper shade. Look for carved timber, cast iron and floor tiles in the same view. Ask the guide which parts are historic and which are later additions to the museum.",
    rootedness:
      "The mansion is a former merchant home on Church Street adapted into a museum of Peranakan material culture. Its courtyard and fittings link the ordinary work of admitting light and air with trade and display.",
    shift:
      "See how an enclosed street frontage can give way to a surprisingly open interior.",
    humanReturn:
      "Look for a second sign of light passing through a deep building as you walk through the historic centre.",
    responsibility:
      "Use the public route and follow photography instructions. It is an historic building with stairs. Ask the operator in advance about any mobility needs or tour language.",
    evidence:
      "The operator identifies the courtyard and period materials, and Penang’s public visitor map places the mansion within the historic district. The photograph shows the actual court.",
    duration: "Allow 60 to 75 minutes.",
    participation: "Ticketed heritage house and museum visit.",
    access:
      "Use the Church Street entrance at number 29 and check current hours in the operator’s visitor information. Ask at admission about the next public guided visit in your preferred language.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.pinangperanakanmansion.com.my/",
      sources: [
        {
          title: "Pinang Peranakan Mansion visitor information",
          url: "https://www.pinangperanakanmansion.com.my/",
          note: "Public museum, address, ticketing and building details.",
        },
        {
          title: "Penang Tourism, George Town visitor map",
          url: "https://www.mypenang.gov.my/uploads/downloads/PTM-ENG2026-1.pdf",
          note: "District layout and official destination context.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Malaysia",
    countrySlug: "malaysia",
    regionSlug: "george-town",
  },
  {
    slug: "george-town-find-materials-at-hin-bus-depot",
    field: "gather",
    title: "Follow one maker’s material through Hin Bus Depot",
    place: "George Town, Jalan Gurdwara",
    summary:
      "Spend part of the weekend market with one maker, then read the old bus depot around the stalls.",
    kernel:
      "Look for a table where an object invites a closer look. See whether you can find the maker and ask one question about a material or tool. Then move back into the former depot and compare what the temporary stalls need with the shape of the older industrial structure.",
    rootedness:
      "The former bus depot on Jalan Gurdwara now holds small arts businesses, shows and a weekend market. Contemporary making and the original building are visible in the same walk.",
    shift:
      "Connect something you can hold or look at closely to the person who made it and the space that supports the exchange.",
    humanReturn:
      "Take an object or an idea with you if it stays interesting after you have walked around.",
    responsibility:
      "Vendors and exhibitions rotate. Ask before photographing someone or entering a studio. Buy directly from the maker if you choose to purchase. Crafts and galleries can set separate access rules.",
    evidence:
      "The depot publishes public area, exhibition and market hours. Malaysia’s tourism office documents how the old depot is used. The photograph shows the interior in 2020.",
    duration: "Allow 60 to 90 minutes.",
    participation: "Open public market and self-guided venue visit.",
    access:
      "Use the entrance at 31A Jalan Gurdwara. Saturday and Sunday are the most reliable market days. The operator also lists a Friday market window. Exhibitions, workshops and vendors have their own hours.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://hinbusdepot.com/visitor-guide",
      sources: [
        {
          title: "Hin Bus Depot visitor guide",
          url: "https://hinbusdepot.com/visitor-guide",
          note: "Current public hours, market windows and separate outlet schedules.",
        },
        {
          title: "Tourism Malaysia, George Town",
          url: "https://www.malaysia.travel/explore/unravelling-the-rich-history-and-modern-charms-of-georgetown",
          note: "Historic depot reuse and the active arts and maker community.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Malaysia",
    countrySlug: "malaysia",
    regionSlug: "george-town",
  },
  {
    slug: "minneapolis-cross-with-the-falls-in-view",
    field: "move",
    title: "Cross Minneapolis with the falls in view",
    place: "Minneapolis, Mississippi riverfront",
    summary:
      "Follow the curved Stone Arch Bridge over the Mississippi and see why the river was once mechanically useful to both banks.",
    kernel:
      "Start near Mill Ruins Park and cross the walkway on the old railway line. Pause out of the flow of people to look upstream towards St. Anthony Falls. Compare the old mills and the height of the water on each bank. Continue to the public north-bank paths, or return the way you came.",
    rootedness:
      "The nineteenth-century railway bridge linked the mills and their routes to market. It now forms part of the public network of paths around the upper Mississippi in Minneapolis.",
    shift:
      "Understand the industrial city by looking at where the force of the water once met the transport of grain.",
    humanReturn:
      "Look across the water from ground level and decide what the higher view helped you understand.",
    responsibility:
      "Share the path with cyclists, stay behind railings and check ice, weather and public works notices. The path leads above a working river, with no access to the water or dam implied.",
    evidence:
      "MnDOT records completion of the rehabilitation, and the National Park Service and Minnesota Historical Society describe current visitor approaches. The photograph shows the actual bridge in summer.",
    duration: "Allow 40 to 65 minutes depending on the turnaround.",
    participation: "Self-guided public bridge and riverfront walk.",
    access:
      "Use the Mill Ruins Park approach or the Main Street landing. Consult the current park or bridge notices before visiting. Stop short if ice, high winds or a closure make the crossing unsuitable.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://home.nps.gov/miss/planyourvisit/stonarch.htm",
      sources: [
        {
          title: "National Park Service, Stone Arch Bridge",
          url: "https://home.nps.gov/miss/planyourvisit/stonarch.htm",
          note: "Public visitor setting, approaches and industrial context.",
        },
        {
          title: "MnDOT, Stone Arch Bridge rehabilitation",
          url: "https://www.dot.state.mn.us/metro/projects/stonearchbridge/",
          note: "Completion and current bridge access information.",
        },
        {
          title: "Minnesota Historical Society, riverfront connections",
          url: "https://www.mnhs.org/millcity/visit/area-attractions",
          note: "Walks and public connections around the Mill District.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "minneapolis",
  },
  {
    slug: "minneapolis-hear-the-next-band-at-the-entry",
    field: "gather",
    title: "Hear a Twin Cities band in the 7th St Entry",
    place: "Minneapolis, 7th St Entry",
    summary:
      "Choose a local bill in the smaller room at First Avenue and hear what a band does when the audience is a few steps away.",
    kernel:
      "Start with the listings marked Local Show and listen to one of the openers before booking. Find the Entry on your ticket when you arrive. Give the opening act your attention and see which sounds or voices fill the room before the headliner moves on stage.",
    rootedness:
      "The 7th St Entry opened in 1980 in a former Greyhound station café as a room for local groups. It still brings together touring and Twin Cities acts and has its own public programme.",
    shift:
      "Hear a scene through the people sharing a bill on an ordinary local night.",
    humanReturn: "Save the name of the act you would see in a second room.",
    responsibility:
      "The show listing controls age limits, doors and access conditions. Check whether a performance is standing or has seating, and bring ear protection if useful.",
    evidence:
      "First Avenue publishes the history, room and current programme. The archival image shows Billie Eilish at the Entry in 2018 and illustrates the room’s live setting. The act you hear depends on the date you choose.",
    duration: "Allow one listed show and time for doors and entry.",
    participation: "Ticketed live concert audience.",
    access:
      "Open the 7th St Entry programme, select a dated event and follow its linked ticket page. Check its door time, age rules and the room name before paying.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://first-avenue.com/venue/7th-st-entry/",
      sources: [
        {
          title: "First Avenue, 7th St Entry programme",
          url: "https://first-avenue.com/venue/7th-st-entry/",
          note: "Direct public tickets, room history and local-show listings.",
        },
        {
          title: "First Avenue, all shows",
          url: "https://first-avenue.com/shows/",
          note: "Current dates and cancellation notices across First Avenue venues.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "minneapolis",
  },
  {
    slug: "istria-read-a-letter-between-roc-and-hum",
    field: "witness",
    title: "Read a letter in stone between Roč and Hum",
    place: "Northern Istria, Glagolitic Lane",
    summary:
      "Follow a few stops on a short road where Istria’s writing tradition takes the size and shape of a landscape.",
    kernel:
      "Start by the pillar below Roč, which gives one Glagolitic letter the scale of a monument. Stop at the open-air Lapidarium in Brnobići if you can park safely. Compare its smaller carved inscriptions with the first pillar, then use Hum’s public lanes to finish the sequence.",
    rootedness:
      "Eleven monuments between Roč and Hum make a modern memorial to a script with a long role in this part of Istria. The Lapidarium brings copies of inscriptions from elsewhere in the region into one wall.",
    shift:
      "Let the size of one letter tell you something about what writing meant here.",
    humanReturn:
      "Find a shape that you can recognise in the carvings a second time.",
    responsibility:
      "The stops are spread along a public road with traffic. It is not a continuous protected footpath. Use suitable parking and cross only where visible and safe. Stay out of private land.",
    evidence:
      "The City of Buzet and local tourism board identify the locations, sculptor and purpose of the monuments. The photograph shows the public Lapidarium wall.",
    duration:
      "Allow 60 to 100 minutes for two or three stops and travel between them.",
    participation: "Self-guided open-air stops on the Roč to Hum road.",
    access:
      "Start at the foot of Roč and use the Buzet visitor map for individual stops. Choose daylight. Skip stops without safe parking and confirm road access if there are temporary works.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://tz-buzet.hr/en/culture/glagolitic-script/glagolitic-lane",
      sources: [
        {
          title: "Buzet Tourist Board, Glagolitic Lane",
          url: "https://tz-buzet.hr/en/culture/glagolitic-script/glagolitic-lane",
          note: "The monuments, individual stops and historical context.",
        },
        {
          title: "City of Buzet, heritage of Buzet and its surroundings",
          url: "https://www.buzet.hr/buzet/buzet-i-buzestina",
          note: "Public route between Roč and Hum, designers and origin of the monument project.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Croatia",
    countrySlug: "croatia",
    regionSlug: "istria",
  },
  {
    slug: "istria-follow-a-herbal-brandy-through-buzet",
    field: "taste",
    title: "Follow the scent of a herbal brandy into a Buzet cellar",
    place: "Buzet, Aura Distillery",
    summary:
      "Book a tasting in a former wine cellar and compare the way a fruit- or herb-led rakija carries its ingredients.",
    kernel:
      "Ask for two small tastes whose base and flavour differ. Smell each briefly before tasting and use the guide’s explanation to separate the base spirit from an ingredient left to steep in it. If you skip alcohol, ask ahead whether savoury or jam accompaniments are available during the tour.",
    rootedness:
      "Buzet is a centre for producers working with the fruits and herbs of inland Istria. Aura makes liqueurs and rakija in a former cellar with older barrels still in place.",
    shift:
      "Understand what the base spirit contributes before you try to identify the individual herbs.",
    humanReturn:
      "Bring back the name of one local ingredient rather than a list of drinks.",
    responsibility:
      "This is an alcohol tasting for adults. Arrange a driver who is not drinking, or separate transport. Inclusions and production access depend on the booked format. Confirm food ingredients and any accessibility needs.",
    evidence:
      "Aura publishes tours and tastings and describes its current production. Istria’s tourism office independently identifies the distillery and address. The photograph shows the actual stone cellar used for hospitality.",
    duration: "Allow around an hour, subject to the confirmed visit.",
    participation: "Booked public distillery tour and tasting.",
    access:
      "Use Aura’s inquiry form for the Buzet cellar at 2. istarske brigade 2/1. Confirm the hour, language, samples and any non-drinking option. The hands-on gin activity has separate terms.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://aura.hr/en/distillery",
      sources: [
        {
          title: "Aura Distillery, public tours and tastings",
          url: "https://aura.hr/en/distillery",
          note: "Primary booking inquiry, tasting scope and production context.",
        },
        {
          title: "Istria Tourism, gourmet addresses",
          url: "https://www.istra.hr/en/gourmet/gourmet-spots",
          note: "Independent location and regional food and drink context for Aura.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Croatia",
    countrySlug: "croatia",
    regionSlug: "istria",
  },
  {
    slug: "fez-follow-the-wood-around-nejjarine",
    field: "witness",
    title: "Follow carved timber around the Nejjarine courtyard",
    place: "Fez, Foundouk Nejjarine",
    summary:
      "Pause inside the former merchants’ inn and see what the carved rails tell you about the everyday work of the building.",
    kernel:
      "From the court, look up at a row of wooden screens before looking at objects in the galleries. Follow a repeated shape along the balcony. Compare that architectural use of wood with a piece of furniture or a tool in the museum and see where a different kind of precision was needed.",
    rootedness:
      "The funduq opened as an inn and warehouse in the eighteenth century. The restored building now houses a collection that links the woodworking of the medina to domestic, architectural and religious objects.",
    shift:
      "Read the carved gallery as part of how a building works, then recognise a related skill at the smaller scale of an object.",
    humanReturn:
      "Look at the canopy over the fountain outside and see where else the carving shapes a public place.",
    responsibility:
      "Expect a busy approach through the medina and stairs to some galleries. Check the museum’s current hours and photography rules, and ask about accessible areas before visiting.",
    evidence:
      "The Moroccan museum directory, Fez tourist board and Archnet identify the exact building and collection. The photograph shows the wooden galleries over the public courtyard.",
    duration: "Allow 45 to 75 minutes.",
    participation: "Ticketed self-guided museum visit.",
    access:
      "Use the public door on Place Nejjarine. Check the opening notice for your chosen day, including possible changes during Ramadan or holidays. Some public information about the museum hours differs.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.moroccomuseum.com/en/sites/musee-nejjarine-fes",
      sources: [
        {
          title: "Morocco Museum, Nejjarine",
          url: "https://www.moroccomuseum.com/en/sites/musee-nejjarine-fes",
          note: "Visitor access, collections and the inn’s conversion.",
        },
        {
          title: "Regional Tourist Council, Fez",
          url: "https://festourism.org/ficheitem.php?id=62&lang=en",
          note: "Local woodworking district and museum context.",
        },
        {
          title: "Archnet, Funduq al-Najjariyyin",
          url: "https://next.archnet.org/sites/1397",
          note: "Architecture and the relationship between timber galleries and courtyard.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Morocco",
    countrySlug: "morocco",
    regionSlug: "fez",
  },
  {
    slug: "fez-follow-the-water-into-jnan-sbil",
    field: "restore",
    title: "Follow the water lines inside the Jnan Sbil gardens",
    place: "Fez, Jnan Sbil",
    summary:
      "Leave the lanes of Fez for a public garden where channels, a waterwheel and patches of shade show how carefully water has been directed.",
    kernel:
      "Take an ordinary public path through the garden and look for where water would move even if a channel is dry. Compare the structure beside the noria with the quieter path around the basin. Give a shaded section a little time before heading back into the city.",
    rootedness:
      "The Jnan Sbil gardens sit between Fez el-Bali and Fez Jdid. A major restoration renewed channels, fountains and other parts of the old water system as well as the planting.",
    shift:
      "Notice where the comfort of a public garden comes from a practical system under the plants.",
    humanReturn:
      "Remember which places along the route felt cooler and what might explain it.",
    responsibility:
      "Use paths open to the public. Do not enter the channels or climb equipment. Fountains and water levels vary. Ask at the gate about opening, closed areas and access rather than assuming any device is operating.",
    evidence:
      "The restoration foundation documents the historic hydraulic system. Morocco Museum confirms free public access with local checks for hours. The photograph shows the garden basin on an earlier visit.",
    duration: "Allow 45 to 70 minutes.",
    participation: "Self-guided public garden walk.",
    access:
      "Use a signed Jnan Sbil garden entrance. No regular reservation is listed. Check opening locally before walking over, and leave this stop in daylight.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://fm6e.org/en/programme/jnane-sbil/",
      sources: [
        {
          title: "Mohammed VI Foundation, Jnan Sbil restoration",
          url: "https://fm6e.org/en/programme/jnane-sbil/",
          note: "Restored fountains, canals, water distributors and noria.",
        },
        {
          title: "Morocco Museum, Jnan Sbil visitor listing",
          url: "https://www.moroccomuseum.com/en/sites/jardin-jnan-sbil-fes",
          note: "Public access and advice to confirm opening locally.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Morocco",
    countrySlug: "morocco",
    regionSlug: "fez",
  },
  {
    slug: "cambridge-move-the-cursor-on-an-old-screen",
    field: "learn",
    title: "Move a cursor on an old screen in Cambridge",
    place: "Cambridge, Centre for Computing History",
    summary:
      "At the Centre for Computing History, try a public hands-on display and notice how much the controller asks you to do.",
    kernel:
      "Start at a playable exhibit marked for use. Make one movement and see what appears on the screen. Compare the controls with a different example or a machine on display. Ask yourself which job the computer leaves to the player. Some of the oldest machines are for looking only.",
    rootedness:
      "Cambridge has a history of university computing and a cluster of businesses that built personal machines. The centre houses both collections and working examples so visitors can compare what they remember with what they can actually try.",
    shift:
      "Notice how much of a device’s identity comes from the way your hands have to use it.",
    humanReturn:
      "Remember one interaction that felt more direct or more awkward than you expected.",
    responsibility:
      "Use only equipment identified as interactive. Exhibits rotate and areas can temporarily close for school groups. Check the venue’s accessibility notes and avoid blocking shared screens.",
    evidence:
      "The centre and University of Cambridge Museums describe the public collection and hands-on format. The photograph shows a historic television game at the actual centre on an earlier visit.",
    duration: "Allow 75 to 100 minutes.",
    participation:
      "Ticketed self-guided museum visit with marked hands-on exhibits.",
    access:
      "Use Rene Court off Coldhams Road and check the centre’s current hours before setting off. Regular admission is at the door. Events need their own booking and some weekday sessions close early.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.computinghistory.org.uk/pages/28568/Visit/",
      sources: [
        {
          title: "Centre for Computing History, visitor information",
          url: "https://www.computinghistory.org.uk/pages/28568/Visit/",
          note: "Public hands-on areas, current opening hours, admissions and venue access.",
        },
        {
          title: "University of Cambridge Museums, computing centre",
          url: "https://www.museums.cam.ac.uk/museums/centre-computing-history",
          note: "Local institutional context and visitor collection.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "cambridge",
  },
  {
    slug: "cambridge-see-the-backs-from-river-height",
    field: "move",
    title: "See the College Backs from water level",
    place: "Cambridge, River Cam",
    summary:
      "Take a shared punt on the Cam and see how river-height views rearrange the bridges, gardens and college walls of central Cambridge.",
    kernel:
      "Choose a shared chauffeured departure and use the meeting point on your confirmation. Once seated, pay attention to how a low stone bridge narrows the view and how quickly it opens again towards the gardens. Leave room to look back when you pass a landing or bridge.",
    rootedness:
      "The Cambridge punt works on a shallow river using a pole and a flat-bottomed boat. The College Backs show part of the city’s layout that can be difficult to piece together from street level.",
    shift: "Learn to recognise a college by the way it meets the river.",
    humanReturn:
      "See whether you can find one of the bridges again from a public path after returning.",
    responsibility:
      "The skipper makes decisions about river conditions. Check boarding arrangements if you have mobility needs and ask about flotation equipment for your party. In winter, weather or high water can suspend an otherwise bookable trip.",
    evidence:
      "The punt operator and Visit Cambridge document ordinary shared admission, departure points and the College Backs route. The photograph shows punting on the actual Cam near Clare Bridge.",
    duration: "Allow about an hour including check-in.",
    participation: "Ticketed shared punt with a chauffeur.",
    access:
      "Book a shared College Backs trip or check on the day. Follow the departure station on your ticket. Check river and daylight conditions and leave time to arrive before the announced departure.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.scudamores.com/chauffeured-punt-tours",
      sources: [
        {
          title: "Scudamore’s punt tours",
          url: "https://www.scudamores.com/chauffeured-punt-tours",
          note: "Ordinary shared and private College Backs booking options.",
        },
        {
          title: "Visit Cambridge, Scudamore’s",
          url: "https://www.visitcambridge.org/place/scudamores-punting-company-2/",
          note: "Local context, departure locations and what the river route passes.",
        },
        {
          title: "Scudamore’s winter service",
          url: "https://www.scudamores.com/winter-punting",
          note: "Weather and river-related suspension and same-day checks.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "cambridge",
  },
  {
    slug: "tartu-read-a-garment-across-the-urals",
    field: "learn",
    title: "Read a garment against its own map at the Estonian National Museum",
    place: "Tartu, Raadi",
    summary:
      "At Echo of the Urals, compare one piece of clothing with the place, language and daily work described beside it.",
    kernel:
      "Use the museum’s map to choose an area represented in the permanent exhibition. Start with one garment or household object and decide what its material might let its owner do. Read the museum’s account and compare it with your first guess. See which names and languages belong to that particular case.",
    rootedness:
      "The Estonian National Museum holds objects collected over a long period and sets them alongside maps, stories and contemporary accounts. Tartu gives the exhibition a starting point for looking further across distinct Uralic-speaking communities.",
    shift:
      "Move between a physical object and its label without assuming that two similar objects mean the same thing.",
    humanReturn:
      "Take away the name of a specific people or language you would like to know better.",
    responsibility:
      "Read the objects in the context the museum supplies. Avoid treating the display as evidence of one shared tradition or an invitation to reproduce an item. Objects and interpretation may rotate.",
    evidence:
      "The museum documents the permanent exhibition and its public interactive elements. The photograph shows a garment displayed in this museum on an earlier visit.",
    duration: "Allow 75 to 120 minutes.",
    participation: "Ticketed self-guided permanent exhibition.",
    access:
      "Use Entrance A at the Estonian National Museum, Muuseumi tee 2. The museum ordinarily lists Tuesday through Sunday from 10:00 to 18:00. Check current hours, accessibility and your preferred language before going.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.erm.ee/en/exhibitions/echo-of-the-urals/",
      sources: [
        {
          title: "Estonian National Museum, Echo of the Urals",
          url: "https://www.erm.ee/en/exhibitions/echo-of-the-urals/",
          note: "Permanent exhibition scope, clothing and household objects, public opening and entrance.",
        },
        {
          title: "Estonian National Museum, visitor information",
          url: "https://www.erm.ee/en/visit/",
          note: "Public museum visitor information and current notices.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Estonia",
    countrySlug: "estonia",
    regionSlug: "tartu",
  },
  {
    slug: "tartu-choose-a-pastry-across-from-the-university",
    field: "taste",
    title: "Choose a pastry across from Tartu’s university",
    place: "Tartu, Ülikooli Street",
    summary:
      "Pause over coffee and something from Werner’s cake counter in a café that has long been part of life around the university.",
    kernel:
      "Look at what the counter has that day. Choose a piece you can describe by texture, then take a seat if there is room. Read for a few minutes or use the pause to compare notes about the places you have visited.",
    rootedness:
      "Werner’s café opened near the university in 1895. Its Viennese-influenced pastry counter sits inside Tartu’s longer custom of using cafés as places to read, talk and meet.",
    shift:
      "Use a short stop to take part in an ordinary habit of a university city.",
    humanReturn:
      "Decide whether you would go back for the slice or the time you made for it.",
    responsibility:
      "Ask about allergens and alcohol in individual desserts. Availability and prices change. Leave tables free if the room is busy and you are finished.",
    evidence:
      "The operator and Visit Tartu document the café and confectionery tradition. The photograph by Esther-Maria Roos shows the actual display at the time of her visit.",
    duration: "Allow 30 to 50 minutes.",
    participation: "Ordinary public café visit.",
    access:
      "Use the café at Ülikooli 11. Check its current daily opening times and confirm availability at the counter. This visit can be used as a light or late break.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://www.werner.ee/",
      sources: [
        {
          title: "Werner Café, current hours and history",
          url: "https://www.werner.ee/",
          note: "Named public café, opening hours and confectionery tradition.",
        },
        {
          title: "Visit Tartu, Café Werner",
          url: "https://visittartu.com/objekt/cafe-werner/",
          note: "Public location, visitor hours and the café’s place in the city.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Estonia",
    countrySlug: "estonia",
    regionSlug: "tartu",
  },
  {
    slug: "memphis-taste-the-ribs-with-and-without-sauce",
    field: "taste",
    title: "Compare wet and dry ribs at a Memphis barbecue counter",
    place: "Memphis, South Main",
    summary:
      "Order half and half. Taste how a sauce changes the same slow-smoked cut you have just tried with the seasoning exposed.",
    kernel:
      "At Central BBQ on East Butler Avenue, ask what the kitchen currently offers half wet and half dry. Start with a rib from the dry side and notice the seasoning at the surface. Then try the sauced side while both are hot. Keep a little slaw between tastes if it comes with your order.",
    rootedness:
      "Central BBQ grew out of the regional barbecue competition circuit. The Southern Foodways Alliance recorded co-founder Craig Blondis describing how that competition style shaped the original restaurant in Memphis.",
    shift: "Read the wet-or-dry question through two bites of the same cut.",
    humanReturn:
      "See whether you can describe the difference before choosing a favourite.",
    responsibility:
      "This is a pork dish. Ask about ingredients and cross-contact before ordering if relevant. The kitchen and smoker are working areas.",
    evidence:
      "The downtown menu publishes wet, dry and half-and-half ribs. The oral history establishes the competition background. The photograph shows a Central BBQ cooker in Memphis in 2008. EA has not assessed food or service.",
    duration: "Allow 45 to 75 minutes and extra time at lunch.",
    participation: "A meal ordered off the public menu.",
    access:
      "Go to the East Butler Avenue location. Use its current hours and menu. Ask the counter how the comparison is offered on the day.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://eatcbq.com/pages/downtown",
      sources: [
        {
          title: "Central BBQ downtown menu",
          url: "https://eatcbq.com/pages/downtown",
          note: "Lists the East Butler location and the wet, dry and half-and-half rib options.",
        },
        {
          title: "Southern Foodways Alliance interview with Craig Blondis",
          url: "https://www.southernfoodways.org/interview/central-bbq/",
          note: "The co-founder’s account of Central BBQ, his competition years and the style the restaurant brought to Memphis.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "memphis",
  },
  {
    slug: "memphis-hear-the-band-take-up-a-phrase-on-beale",
    field: "gather",
    title: "Hear a band take up a phrase on Beale Street",
    place: "Memphis, Beale Street",
    summary:
      "Give a live set enough time for a voice, a guitar and the rhythm section to show how they listen to each other.",
    kernel:
      "At B.B. King’s Blues Club, choose a spot where you can hear the whole band. Follow a short sung line or guitar phrase until someone answers it. Stay for the change between songs if your table and timing allow. The people and the repertoire change with the listing.",
    rootedness:
      "The club opened on Beale Street in 1991. Its public music programme makes space for a rotating house band and regular Memphis acts, with blues, soul and other live styles sharing the room.",
    shift:
      "Listen for the musicians deciding what to repeat and what to change in front of you.",
    humanReturn: "Remember one phrase and the instrument that answered it.",
    responsibility:
      "Confirm cover, schedule, age policy and floor access before going. The room can be loud. Follow its rules for photography and recording.",
    evidence:
      "The venue and Memphis Tourism identify recurring live sets and the address. EA has not attended. The photograph shows the corner venue and its Beale Street entrance.",
    duration: "Allow 60 to 90 minutes plus the wait for a seat.",
    participation: "Audience member at a public live set.",
    access:
      "Check the live listing or contact the venue before planning. The venue lists evening seats after 5 pm on a first-come basis and a music cover.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.bbkings.com/memphis/music",
      sources: [
        {
          title: "B.B. King’s Blues Club Memphis music",
          url: "https://www.bbkings.com/memphis/music",
          note: "The venue identifies recurring musicians, cover and evening seating conditions.",
        },
        {
          title: "Memphis Tourism live music guide",
          url: "https://www.memphistravel.com/trip-ideas/places-to-hear-live-music-memphis",
          note: "Names the Beale Street address and explains how the house band and regular performers fit the local music circuit.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "memphis",
  },
  {
    slug: "oahu-read-hawaiian-hall-across-three-floors",
    field: "learn",
    title: "Read Hawaiian Hall from the sea to the realm of the chiefs",
    place: "Honolulu, Kalihi",
    summary:
      "Take the three floors in order. Notice how the museum moves from the sea and belief to everyday work and then the aliʻi.",
    kernel:
      "Begin at the lower floor of Hawaiian Hall. Let its own words introduce Kai Ākea. On the second level, stay with one object that explains a relationship with land or water. Then follow the museum’s route into Wao Lani and look for the way a display places the aliʻi in Hawaiʻi’s history.",
    rootedness:
      "Bishop Museum’s three-floor interpretation gives separate attention to belief and the sea, the realm of daily life, and the realm the museum calls Wao Lani. A visit gives time to learn the terms from the institution’s Hawaiian cultural framing.",
    shift:
      "Follow the organisation of the hall as closely as the display cases.",
    humanReturn:
      "Keep one Hawaiian term in mind and look again at what it described.",
    responsibility:
      "Follow museum guidance on photography, bags and access. Use the museum’s accessibility information to plan movement between the floors.",
    evidence:
      "Bishop Museum describes the layout and admission. The photograph is an inside view of the actual hall. The rotating contents of the cases can change.",
    duration: "Allow 75 to 100 minutes focused on Hawaiian Hall.",
    participation: "Self-guided gallery visit using ordinary museum admission.",
    access:
      "Enter via Bishop Museum on Bernice Street, Honolulu. Check current hours, gallery notices and ticket information.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.bishopmuseum.org/visit/",
      sources: [
        {
          title: "Bishop Museum visitor information",
          url: "https://www.bishopmuseum.org/visit/",
          note: "Visitor access, hours, location and facilities on the museum campus.",
        },
        {
          title: "Bishop Museum signature galleries",
          url: "https://www.bishopmuseum.org/exhibits-and-programs/galleries/",
          note: "Describes Hawaiian Hall by floor, including Kai Ākea, Wao Kanaka and Wao Lani.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "oahu",
  },
  {
    slug: "oahu-stop-beside-the-stream-at-liliuokalani-garden",
    field: "nature",
    title: "Stop beside the stream in Liliʻuokalani Botanical Garden",
    place: "Honolulu, Nuʻuanu",
    summary:
      "Leave the street for a small city garden devoted to Native Hawaiian plants. Use the stream to see how quickly the setting changes.",
    kernel:
      "Enter from North Kuakini Street. Follow the marked paths towards the stream and pause where you can see both the water and the garden around it. Find one plant label and compare that plant’s leaves or growth with the plants immediately beside it. Keep the visit small enough to notice the details.",
    rootedness:
      "Honolulu describes part of the site as land once used by Queen Liliʻuokalani and later given for public enjoyment. The city maintains the garden for Native Hawaiian plants.",
    shift:
      "Pay attention to a concrete plant and its setting instead of trying to learn every label.",
    humanReturn:
      "Keep the name of a plant you would otherwise have walked past.",
    responsibility:
      "Stay on marked paths and away from the stream edge in wet conditions. Check posted access if a closure or maintenance affects any path.",
    evidence:
      "The city lists the garden, native planting focus and public hours. The photograph shows the garden grounds. EA has not inspected current path conditions.",
    duration: "Allow 40 to 60 minutes.",
    participation: "Self-guided walk in a free public garden.",
    access:
      "Use the entrance at 123 North Kuakini Street. The city publishes a 4:30 pm last entry. Check holiday and maintenance notices.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.honolulu.gov/dpr/honolulu-botanical-gardens/liliuokalani-botanical-garden/",
      sources: [
        {
          title:
            "Honolulu Parks and Recreation: Liliʻuokalani Botanical Garden",
          url: "https://www.honolulu.gov/dpr/honolulu-botanical-gardens/liliuokalani-botanical-garden/",
          note: "Names the entrance, free admission, last entry and purpose of the native collection.",
        },
        {
          title: "Friends of Honolulu Botanical Gardens: gardens",
          url: "https://www.friendsofhonolulubotanicalgardens.org/gardens",
          note: "Independently describes the city gardens, their collections and visit information.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "oahu",
  },
  {
    slug: "kigali-coil-sisal-at-the-nyamirambo-womens-centre",
    field: "make",
    title: "Start a small sisal coil with a weaver in Nyamirambo",
    place: "Kigali, Nyamirambo",
    summary:
      "Feel what it takes to keep an edge even as the women who run the workshop show how fibre becomes basketry.",
    kernel:
      "At the Nyamirambo Women’s Center, let the instructor show the prepared fibre and needle before you begin. Watch how she holds the start of the coil and then try the same turn at a slower pace. Ask about one of the materials while you work. The centre’s published workshop finishes with a meal as part of the booking.",
    rootedness:
      "The Nyamirambo Women’s Center began with women from the neighbourhood. Its public workshop connects the preparation of sisal and the handwork of basketry with a project that supports local training and paid work.",
    shift:
      "See a basket as a series of small adjustments you can feel with your fingers.",
    humanReturn:
      "Find out which part of the coil you would need to practise again.",
    responsibility:
      "Book the published workshop. Follow the centre’s lead around the meal, its hosts and any photography. Ask about dietary, dexterity or access needs when arranging the visit.",
    evidence:
      "The centre explains the teaching and meal format, and the Rwanda Convention Bureau lists the workshop. The photograph shows the craft in Rwanda. EA has not joined the workshop.",
    duration:
      "Confirm the start and length with the centre. Leave the morning and lunch clear.",
    participation:
      "Guided beginner sisal work, with lunch in the published format.",
    access:
      "Arrange the visit before going to the centre on KN 7 Avenue. Ask for the current time, language and meal details. The centre advertises English, French and Kinyarwanda.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.nwc-umutima.org/tours.html",
      sources: [
        {
          title: "Nyamirambo Women’s Center workshop",
          url: "https://www.nwc-umutima.org/tours.html",
          note: "Describes the sisal preparation, small woven object, lunch and available teaching languages.",
        },
        {
          title: "Nyamirambo Women’s Center contact page",
          url: "https://www.nwc-umutima.org/contact.html",
          note: "Provides the neighbourhood address and the public contact route for arranging a session.",
        },
        {
          title: "RwandaLink: Nyamirambo Women’s Center",
          url: "https://www.rwandalink.com/attractions/nyamirambo-women-s-center",
          note: "Confirms the centre’s basketry programme and identifies the local organisation behind it.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Rwanda",
    countrySlug: "rwanda",
    regionSlug: "kigali",
  },
  {
    slug: "kigali-taste-a-coffee-before-making-your-blend",
    field: "taste",
    title: "Taste a Rwandan coffee before making your own blend",
    place: "Kigali, Gishushu",
    summary:
      "Compare aroma and flavour in a hands-on coffee class, then decide what to carry into a blend of your own.",
    kernel:
      "Join the booked coffee masterclass at the Gishushu centre. When the instructor introduces the coffees, smell first and use a word you actually recognise. Compare how two samples feel as they cool. The provider’s published format includes making a blend. Ask what is growing in the garden before counting on picking ripe cherries.",
    rootedness:
      "Question Coffee is a Kigali café and training centre connected to Sustainable Growers. The Rwanda Development Board identifies its role in showcasing coffees from women growers who have taken part in the training programme.",
    shift:
      "Link a choice in the cup to what happens earlier in growing, roasting or brewing.",
    humanReturn: "Put one difference you actually tasted into your own words.",
    responsibility:
      "The experience involves caffeine. Ask about handling needs, any substitutions and the workshop language ahead of time. Garden activity depends on the crop and programme.",
    evidence:
      "The provider publishes the seed-to-cup activity, tasting and blend format. The development board identifies the training relationship. The image is from the provider’s course page. EA has not attended.",
    duration: "Two hours in the published masterclass format.",
    participation: "Public guided tasting, explanation and blending.",
    access:
      "Reserve at least 24 hours ahead through the masterclass page. Confirm the Gishushu venue, time and language before travelling.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.questioncoffee.com/coffee-tours/masterclass/",
      sources: [
        {
          title: "Question Coffee masterclass",
          url: "https://www.questioncoffee.com/coffee-tours/masterclass/",
          note: "Lists the two-hour class, advance booking, tasting and blending and garden participation when available.",
        },
        {
          title: "Question Coffee visitor information",
          url: "https://www.questioncoffee.com/visit/",
          note: "Identifies the Gishushu coffee centre, address and the site’s public café hours.",
        },
        {
          title: "Rwanda Development Board tourism registry",
          url: "https://tourismregulation.rw/fr/entity/profile/1224/",
          note: "Identifies the registered venue, training role and its relationship with Sustainable Growers.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Rwanda",
    countrySlug: "rwanda",
    regionSlug: "kigali",
  },
  {
    slug: "nantes-trace-a-biscuit-back-to-a-metal-mould",
    field: "learn",
    title: "Trace a Nantes biscuit back to a metal mould",
    place: "Nantes, Château des ducs de Bretagne",
    summary:
      "Find the small decisions behind a biscuit shape in the city museum’s industrial collections.",
    kernel:
      "Enter the city museum through the château. In the industrial section, look for the biscuit tools and packaging. Start with a mould or its image and follow its edge and raised details. Compare what the tool repeats with what the maker can change on a tin or wrapper. Ask the gallery team which of the LU objects are on display.",
    rootedness:
      "The museum uses Nantes’s LU and BN biscuit makers to explain industrialisation alongside other city trades. A familiar object brings machinery, brand design and factory production into the same frame.",
    shift: "Read the familiar outline as the result of a repeatable tool.",
    humanReturn:
      "Find a manufactured shape you have handled all your life without thinking about its tool.",
    responsibility:
      "Display cases change. Use the museum’s route and ask staff about the specific objects if they are central to your visit.",
    evidence:
      "The museum identifies biscuit manufacturing in its permanent industrial section. The academy describes the cutter mould the photograph records. EA has not assessed the current arrangement in person.",
    duration:
      "Allow 60 to 90 minutes for the industrial section and the route into the château.",
    participation: "Self-guided visit under ordinary museum admission.",
    access:
      "Enter through the Château des ducs de Bretagne. The museum and courtyard have different hours. The museum generally closes on Monday outside its summer schedule.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.chateaunantes.fr/en/practical-information/opening-times-and-access/",
      sources: [
        {
          title: "Musée d’Histoire de Nantes visitor information",
          url: "https://www.chateaunantes.fr/en/practical-information/opening-times-and-access/",
          note: "The museum publishes entry hours separately from courtyard hours, along with access information.",
        },
        {
          title: "Musée d’Histoire de Nantes: industrial history",
          url: "https://www.chateaunantes.fr/le-musee/decouvrir-le-musee/",
          note: "Identifies the LU and BN biscuit makers within the public museum’s industrial collections.",
        },
        {
          title: "Académie de Nantes: learning from the LU collection",
          url: "https://pedagogie.ac-nantes.fr/medias/fichier/corpus-lu-vf-sg_1611927739598-pdf#page=3",
          note: "Explains the Petit-Beurre cutter as a historical manufacturing object, separate from the current display schedule.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "nantes",
  },
  {
    slug: "nantes-order-from-an-art-nouveau-brasserie",
    field: "taste",
    title: "Take a Loire lunch in an Art Nouveau brasserie",
    place: "Nantes, Place Graslin",
    summary:
      "Order from the current card at La Cigale and read the dining room while a Nantes brasserie goes about its ordinary service.",
    kernel:
      "At La Cigale on Place Graslin, look at the day’s menu before fixing on a dish. If the kitchen is serving fish with beurre blanc, notice what the sauce contributes to the fish. Alternatively, ask about the shellfish on the current card and where they come from. Once seated, pick out one of the painted panels or tiled details in the room.",
    rootedness:
      "La Cigale opened in the late nineteenth century on Place Graslin. Its decorated rooms and familiar brasserie formats connect a restaurant still used for meals with the public life around the theatre square.",
    shift:
      "Give the menu and the room equal time, so that one arrival makes sense in both place and taste.",
    humanReturn:
      "Choose a detail from the room and a detail from the plate to remember together.",
    responsibility:
      "Check ingredients and allergen information with the restaurant. Ask before photographing staff or nearby diners. The card changes and the placement of your table is assigned by the restaurant.",
    evidence:
      "The brasserie publishes its address and menus. Published coverage confirms the historical interior and the cooking offered there. The image shows the actual rooms. EA has not assessed service or food on site.",
    duration: "Allow 75 to 90 minutes for lunch.",
    participation: "Dine-in from the current public menu.",
    access:
      "Check the current lunch menu and reserve a table on Place Graslin if you need a predictable finish.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://www.lacigale.com/carte-menu-brasserie-nantes/",
      sources: [
        {
          title: "La Cigale menus and service",
          url: "https://www.lacigale.com/carte-menu-brasserie-nantes/",
          note: "Current menu route, service formats and the address on Place Graslin.",
        },
        {
          title: "Le Monde’s 2026 profile of La Cigale",
          url: "https://www.lemonde.fr/series-d-ete/article/2026/08/02/a-nantes-une-escouade-de-fourmis-au-service-des-charmes-de-la-brasserie-la-cigale_6737255_3451060.html",
          note: "Firsthand reporting on the room, producers and the classic fish and beurre blanc example.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "nantes",
  },
  {
    slug: "nantes-watch-a-press-pull-an-image-into-paper",
    field: "learn",
    title: "Watch a printing press put an image on paper",
    place: "Nantes, Musée-atelier de l’Imprimerie",
    summary:
      "Follow the movement from a prepared surface to a printed sheet during a live museum demonstration.",
    kernel:
      "Arrive before the guided demonstration and start by looking from the inked surface to the paper. When the operator moves to another machine, follow the order of the motions and watch how they keep parts in register. The museum also describes mechanical typesetting and stone lithography, so there is more than one way to see the same question answered.",
    rootedness:
      "The museum workshop preserves working machines and printing trades. A demonstration makes the equipment legible in a way that a still display cannot.",
    shift: "Look at the order of the work as closely as at the printed result.",
    humanReturn:
      "Remember which movement you would miss if you only saw the finished page.",
    responsibility:
      "Follow the operator’s directions around moving equipment. The public demonstration is observational. Ask the museum beforehand if you need language support or detailed access information.",
    evidence:
      "The museum publishes the demonstration time and terms. Nantes Métropole has documented the working collection. The image shows equipment at this museum, without promising an exact running order.",
    duration: "Keep the rest of the afternoon flexible for the guided circuit.",
    participation: "Public guided visit with working print demonstrations.",
    access:
      "Use the entrance by the Jacques-Demy Médiathèque. The museum lists a 14:30 demonstration on ordinary opening days without a reservation for individuals. Check public holidays and summer Saturday closures.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://musee-imprimerie.com/",
      sources: [
        {
          title: "Musée de l’Imprimerie public hours",
          url: "https://musee-imprimerie.com/",
          note: "Publishes normal opening days, the 14:30 demonstration and booking terms.",
        },
        {
          title: "Musée-atelier guided visits",
          url: "https://musee-imprimerie.com/musee/visites/",
          note: "Explains which working printing methods the guided visit can cover.",
        },
        {
          title: "Nantes Métropole reporting on the working collection",
          url: "https://metropole.nantes.fr/actualites/les-tresors-caches-du-musee-de-l-imprimerie-de-nantes",
          note: "Documents how the workshop keeps its presses and Linotype equipment operational.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "nantes",
  },
  {
    slug: "adelaide-compare-a-museum-seed-with-a-model",
    field: "learn",
    title: "Compare a preserved seed with something made by hand",
    place: "Adelaide, Adelaide Botanic Garden",
    summary:
      "Look at real specimens, then try to tell where the museum’s collection shifts from dried material to models.",
    kernel:
      "Start with a case of seeds at the Museum of Economic Botany. See how each is held and labelled. Walk over to the fruit or fungi models and look for the surface detail the maker chose to keep. Return to the specimens once, and see whether the two methods teach different things about the same kind of observation.",
    rootedness:
      "Richard Schomburgk established the museum in Adelaide Botanic Garden in the nineteenth century to show practical uses of plants. The permanent collections still bring models, specimens and made objects into the same small room.",
    shift:
      "Notice which features a specimen preserves and which a carefully made model can clarify.",
    humanReturn: "Choose a shape you would be able to draw from memory.",
    responsibility:
      "Keep food and drink outside the collections. The museum is volunteer-supported and can close at short notice. The garden publishes an accessible approach.",
    evidence:
      "The garden lists the free museum, the fruit and fungi models and current hours. History Trust of South Australia explains its original purpose. The photograph shows seeds at the museum.",
    duration:
      "Allow 45 to 60 minutes in the museum and time for the walk from the garden gates.",
    participation: "Self-guided visit to the permanent collection.",
    access:
      "Enter Adelaide Botanic Garden and follow the museum signs. The museum lists 10 am to 4 pm daily, with Christmas Day closure and occasional short-notice changes.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.botanicgardens.sa.gov.au/visit/adelaide-botanic-garden/museum-of-economic-botany",
      sources: [
        {
          title: "Adelaide Botanic Garden: Museum of Economic Botany",
          url: "https://www.botanicgardens.sa.gov.au/visit/adelaide-botanic-garden/museum-of-economic-botany",
          note: "Publishes the museum opening hours, free entry and the fruit and fungi model collections.",
        },
        {
          title: "History Trust of South Australia: Museum of Economic Botany",
          url: "https://sahistoryhub.history.sa.gov.au/places/museum-of-economic-botany/",
          note: "Places the collection and Schomburgk’s aims in the history of the city’s botanic garden.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Australia",
    countrySlug: "australia",
    regionSlug: "adelaide",
  },
  {
    slug: "adelaide-order-pasta-at-a-market-counter",
    field: "taste",
    title: "Have a bowl of pasta at Adelaide Central Market",
    place: "Adelaide, Adelaide Central Market",
    summary:
      "Order pasta at Lucia’s, then see how the family’s sauces made their way from the table to a second market stall.",
    kernel:
      "Start at the Pizza & Spaghetti Bar and ask what pasta they are serving that day. Notice how the sauce coats the pasta. After lunch, find the family’s Fine Foods stall and look for the sauces that were made to take home. The stall is a different business counter, even when the names and recipes make them feel close.",
    rootedness:
      "Lucia Rosella opened the first stall with her family in the 1950s. The market presents the bar and the later Fine Foods outlet separately, tracing how a southern Italian family kitchen found a regular place in Adelaide’s food market.",
    shift:
      "Follow one recipe between a plate at the counter and a jar prepared for somebody’s kitchen.",
    humanReturn:
      "Notice which part of the market visit you would build an ordinary lunch around.",
    responsibility:
      "Ask about allergens and shared preparation if they affect your order. Leave space for the queues and check separately when each stall will be open.",
    evidence:
      "The market publishes the bar hours and the separate range at Fine Foods. The bar publishes a public menu. The photograph shows the lettering at the actual bar. EA has not eaten there.",
    duration: "Allow 50 to 75 minutes between lunch and the Fine Foods stall.",
    participation: "Ordinary lunch service and a nearby public market stall.",
    access:
      "Use the market entrance on Gouger Street and find the bar at WR1–2. Confirm both stall hours, especially on optional Wednesday trading and around holiday closures.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl:
        "https://adelaidecentralmarket.com.au/traders/lucias-pizza-bar/",
      sources: [
        {
          title: "Adelaide Central Market: Lucia’s Pizza & Spaghetti Bar",
          url: "https://adelaidecentralmarket.com.au/traders/lucias-pizza-bar/",
          note: "Lists the restaurant counter, stall hours and the family’s relationship to the market.",
        },
        {
          title: "Adelaide Central Market: Lucia’s Fine Foods",
          url: "https://adelaidecentralmarket.com.au/traders/lucias-fine-foods/",
          note: "Identifies the separate stall and the take-home sauce range.",
        },
        {
          title: "Lucia’s dining and menu",
          url: "https://lucias.com.au/pages/dining",
          note: "The family’s dining page provides its public menu and booking contact.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Australia",
    countrySlug: "australia",
    regionSlug: "adelaide",
  },
  {
    slug: "tbilisi-follow-silk-from-cocoon-to-cloth",
    field: "learn",
    title: "Follow silk from cocoon to cloth in Tbilisi",
    place: "Tbilisi, State Silk Museum",
    summary:
      "Look at how the cocoons differ before you look for the material those differences eventually become.",
    kernel:
      "Begin with the museum’s permanent collection. Pick out a difference in the colour, size or shape of two cocoons. Follow the displays into raw thread, dye and fabric, and look back at the specimens once you have seen what is made from them. Allow a little time to look at the building, which was designed around the silk station’s work.",
    rootedness:
      "The museum grew out of the Caucasian Sericulture Station, founded in Tbilisi in 1887. Its collection makes room for specimens, technical knowledge and the textiles that came after them.",
    shift:
      "Connect the sheen of a familiar fabric with the stages that precede it.",
    humanReturn:
      "Find a small detail you could point out to someone who only knew the finished cloth.",
    responsibility:
      "Stay within the public galleries. Ask about paid guided formats, language and accessibility in advance if needed.",
    evidence:
      "The museum publishes the public hours and collections. Its Georgian collection notes describe the differences among cocoons. The image shows the actual museum exterior.",
    duration: "Allow 60 to 75 minutes for the permanent collection.",
    participation: "Ordinary admission to the permanent exhibition.",
    access:
      "Go to 6 Giorgi Tsabadze Street. Use the museum’s current hours and ticketing information. Check holiday notices if the day depends on entry.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://silkmuseum.ge/en/visit",
      sources: [
        {
          title: "State Silk Museum visitor information",
          url: "https://silkmuseum.ge/en/visit",
          note: "Publishes public admission, visiting hours, the address and directions.",
        },
        {
          title: "State Silk Museum cocoon collection",
          url: "https://www.silkmuseum.ge/collection/4/abreshumis-parkebi",
          note: "Describes variation in cocoon size, colour, shape and thread length in the museum’s collections.",
        },
        {
          title: "Georgia Travel: State Silk Museum",
          url: "https://georgia.travel/state-silk-museum",
          note: "Documents the sericulture station, the museum’s historical purpose and the setting.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Georgia",
    countrySlug: "georgia",
    regionSlug: "tbilisi",
  },
  {
    slug: "tbilisi-try-khinkali-with-and-without-herbs",
    field: "taste",
    title: "Taste khinkali with and without herbs in Tbilisi",
    place: "Tbilisi, Atoneli Street",
    summary:
      "Order two versions of the same Georgian dumpling and let a difference in the filling tell you why the names matter.",
    kernel:
      "At the Atoneli Street branch of Café Daphna, look for kalakuri and mtiuluri. The café lists beef and pork in both, with herbs in the kalakuri. When the dumplings are cool enough to handle, hold one by the pleated top, take a small bite at the side and sip the broth. Try the other filling while the first is still fresh in your memory.",
    rootedness:
      "Khinkali have roots in Georgia’s mountain cooking and a busy life in the city. At this Tbilisi dining room, the menu makes one of the ways the fillings differ easy to compare in a single meal.",
    shift:
      "Let a small difference in seasoning register before trying another kind.",
    humanReturn: "Keep track of which filling you would order again and why.",
    responsibility:
      "The dumplings can be very hot. The two versions include meat and wheat. Ask about stock, ingredients or cross-contact as needed.",
    evidence:
      "The official menu distinguishes the two fillings and identifies the Atoneli branch. The image shows the kitchen’s kalakuri dumplings as presented in its own menu. EA has not assessed food or service on site.",
    duration: "Allow 45 to 75 minutes.",
    participation: "Ordinary dine-in menu order.",
    access:
      "Go to 29 Giorgi Atoneli Street. Check the current menu and whether there is a queue at the branch. Ask about minimum quantities before ordering the comparison.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://daphna.ge/",
      sources: [
        {
          title: "Café Daphna: Tbilisi address and hours",
          url: "https://daphna.ge/",
          note: "Links the separate Tbilisi menu and lists the Atoneli address and daily opening times.",
        },
        {
          title: "Café Daphna: live Tbilisi menu",
          url: "https://menu.ps.me/l2azNuLR4EQ",
          note: "Describes the kalakuri and mtiuluri fillings and publishes the image of its kalakuri order.",
        },
        {
          title: "Geo Restaurants: Café Daphna in Tbilisi",
          url: "https://www.georestaurants.com/en/restaurants/cafe-daphna",
          note: "Identifies the restaurant’s Georgian food and the role of different khinkali fillings on the menu.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Georgia",
    countrySlug: "georgia",
    regionSlug: "tbilisi",
  },
  {
    slug: "kaohsiung-follow-the-port-tracks-across-hamasen",
    field: "learn",
    title: "Follow the old port tracks across Hamasen",
    place: "Kaohsiung, Gushan",
    summary:
      "Stand at the old platform and follow the lines that once carried freight towards the harbour.",
    kernel:
      "Start in the public Hamasen Railway Cultural Park by the former Takao station. From the platform, follow where the rails fan across the grass. Look towards the old wagon and locomotive displays. Use the signs and the position of the port warehouses to see why rail and sea freight met here.",
    rootedness:
      "The city’s tourism office traces the harbour railway back to the early twentieth century. Hamasen retains the open yard and tracks near the warehouses and the port, so the former route is still visible underfoot.",
    shift:
      "Let the space between the tracks explain an operation the city no longer runs there in the same way.",
    humanReturn:
      "Find a line you could still follow on foot by looking across the yard.",
    responsibility:
      "Keep to the public walking paths and respect active rail and staff barriers. Rides and ticketed rooms have separate schedules.",
    evidence:
      "Kaohsiung’s public information documents the former station, tracks and adjacent warehouses. The image shows the park from the platform in May 2026.",
    duration: "Allow 45 to 60 minutes for the outdoor park.",
    participation:
      "Independent walk from the former station towards the warehouse district.",
    access:
      "Use the public route from Hamasen station. Check the city’s notices if planning to enter a particular museum or take an optional ride.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://khh.travel/zh-tw/attractions/detail/206/",
      sources: [
        {
          title: "Kaohsiung Travel: Hamasen Railway Cultural Park",
          url: "https://khh.travel/zh-tw/attractions/detail/206/",
          note: "Describes the former station and surviving rails, current access and the connection to Pier-2 and KW2.",
        },
        {
          title: "Kaohsiung Travel: the port by light rail",
          url: "https://khh.travel/en/travel/lightrail-artery/",
          note: "Locates the platforms and museums along the waterfront route, with practical transport connections.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Taiwan",
    countrySlug: "taiwan",
    regionSlug: "kaohsiung",
  },
  {
    slug: "kaohsiung-choose-a-seafood-lunch-on-cijin",
    field: "taste",
    title: "Choose something for the kitchen on Cijin’s seafood street",
    place: "Kaohsiung, Cijin Island",
    summary:
      "Cross from Gushan and choose a cooked seafood lunch just beyond the ferry landing, one decision at a time.",
    kernel:
      "Walk along Miaoqian Road from the landing and compare a couple of seafood counters. At a public restaurant that offers cooked-to-order seafood, ask which fish or squid is available and whether it can be steamed or grilled. Confirm the portion and total price, including any preparation charge, before asking the kitchen to cook it.",
    rootedness:
      "Cijin’s market street runs between the harbour landing and the seafront. Taiwan’s tourism administration identifies the seafood dining rooms around the old street. Their location makes the crossing and the meal part of the same ordinary visit.",
    shift:
      "Turn a row of displays into a choice you understand before paying for it.",
    humanReturn:
      "Remember how the fish was cooked and something you learned by asking.",
    responsibility:
      "Ask about shellfish and cross-contact if allergies matter. Prices, catches and market hours vary by vendor. The historic photograph does not establish current prices or origin of the fish on the day.",
    evidence:
      "The tourism administration identifies the seafood street. The ferry operator publishes the crossing. The photograph shows a seafood counter on Cijin in 2005 and illustrates the display format only.",
    duration:
      "Allow 60 to 90 minutes on Cijin for comparison and lunch or early dinner, plus ferry waits.",
    participation: "Ordinary cooked seafood order at a public restaurant.",
    access:
      "Follow the Gushan–Cijin ferry and walk from the landing to Miaoqian Road. Confirm the return crossing and pick an open restaurant.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl:
        "https://eng.taiwan.net.tw/m1.aspx?id=A12-00072&sNo=0002121%2C0002121",
      sources: [
        {
          title: "Taiwan Tourism Administration: Qijin Old Street",
          url: "https://eng.taiwan.net.tw/m1.aspx?id=A12-00072&sNo=0002121%2C0002121",
          note: "Places the seafood restaurants on the old street close to Cijin Ferry Station.",
        },
        {
          title: "Kaohsiung City Shipping: Gushan–Cijin",
          url: "https://kcs.kcg.gov.tw/en/Content_List.aspx?n=832C80D391F0764A",
          note: "The municipal operator describes the public crossing, terminals and fare conditions.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Taiwan",
    countrySlug: "taiwan",
    regionSlug: "kaohsiung",
  },
  {
    slug: "apia-look-from-the-veranda-into-vailima",
    field: "learn",
    title: "Read the rooms and verandas of Vailima",
    place: "Vailima, near Apia",
    summary:
      "Walk through Stevenson’s former home and look for the way a room opens to the grounds and weather around it.",
    kernel:
      "Ask at the museum entrance about the next public tour. Look from an inner room towards its veranda and see how the two spaces are connected. Use the guide’s account of the house to place the objects and rooms in the time the Stevenson household spent in Samoa. Give the open sides of the house the same attention as the things on display.",
    rootedness:
      "Vailima was the Stevenson household’s home in Samoa in the 1890s. The restored house opened as a museum in 1994, with accounts of the household and the place it occupied in late nineteenth-century Samoa.",
    shift:
      "Notice how an apparently familiar house uses the edges of its rooms differently in this setting.",
    humanReturn:
      "Remember one view out of a room as well as an object you saw inside.",
    responsibility:
      "The museum asks visitors to remove their shoes and keep food outside. Ask about stairs, access and tour language before visiting if needed.",
    evidence:
      "Samoa Tourism lists the public tour, hours and house rules. The Stevenson literary resource records the restoration and opening. The photograph shows Vailima itself.",
    duration: "Allow about an hour, including room for the next tour to start.",
    participation:
      "Public house-museum visit, with tours arranged at the museum.",
    access:
      "Travel from Apia to Vailima on Cross Island Road. Samoa Tourism lists 9 am to 4:30 pm on weekdays, with shorter Saturday hours and Sunday closure.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.samoa.travel/plan-book/activities/robert-louis-stevenson-museum-rls-museum/",
      sources: [
        {
          title: "Samoa Tourism Authority: Robert Louis Stevenson Museum",
          url: "https://www.samoa.travel/plan-book/activities/robert-louis-stevenson-museum-rls-museum/",
          note: "Published hours, admission, contact and house rules for visiting Vailima.",
        },
        {
          title: "Robert Louis Stevenson literary resource: Vailima",
          url: "https://robert-louis-stevenson.org/109-samoa-museum-western-samoa/",
          note: "Documents the museum foundation, restoration and opening to the public in 1994.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Samoa",
    countrySlug: "samoa",
    regionSlug: "apia",
  },
  {
    slug: "apia-follow-the-forest-path-up-mount-vaea",
    field: "nature",
    title: "Follow the forest path above Vailima",
    place: "Vailima National Reserve, Upolu",
    summary:
      "Choose the longer trail up Mount Vaea and let the canopy and ground underfoot tell you where Apia gives way to forest.",
    kernel:
      "Check the trail at the Vailima base and take the longer path if it is open and dry enough. Pause away from narrow sections and look up towards the banyan. Continue to the tomb area only if you have time, sound footing and daylight for the descent. Use the same signed path to return.",
    rootedness:
      "Samoa Tourism places the trail in Vailima National Reserve, above the house and plant collection. The route also follows the landscape of the Road of Loving Hearts, associated with Robert Louis Stevenson’s burial on the mountain.",
    shift:
      "See the hillside as a different scale of the reserve from the garden below.",
    humanReturn:
      "Name one sign of the forest you would have missed from the road.",
    responsibility:
      "The path can become slippery and steep, especially after rain. Check local conditions and official weather warnings, wear shoes with grip and carry water. Turn back at any damaged or wet section.",
    evidence:
      "Samoa Tourism distinguishes the shorter steep path and the longer forest option. The photograph shows forest on the actual mountain. EA has not assessed current footing or trail conditions.",
    duration:
      "The authority estimates about 50 minutes up the longer path. Allow close to two hours for the round trip in good conditions.",
    participation: "Independent signed hike if open and conditions allow.",
    access:
      "Start by the Vailima reserve above Apia. Check route signage, weather and return daylight before setting off.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.samoa.travel/plan-book/activities/mt-vaea",
      sources: [
        {
          title: "Samoa Tourism Authority: Mount Vaea",
          url: "https://www.samoa.travel/plan-book/activities/mt-vaea",
          note: "Describes the two public routes, forest path, timing and wet-weather concerns.",
        },
        {
          title: "Samoa Tourism Authority: Vailima National Reserve",
          url: "https://www.samoa.travel/plan-book/activities/vailima-national-reserve/",
          note: "Locates the trail in the reserve and identifies the lower botanical garden as a separate visit.",
        },
        {
          title: "Samoa Meteorology Division",
          url: "https://www.mnre.gov.ws/?page_id=262",
          note: "Government source for weather warnings and forecast guidance before using the trail.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Samoa",
    countrySlug: "samoa",
    regionSlug: "apia",
  },
  {
    slug: "uji-grind-tencha-and-whisk-the-matcha-yourself",
    field: "make",
    title: "Grind tencha and whisk your own matcha in Uji",
    place: "Uji, Chazuna",
    summary:
      "Turn dried tea leaves into a fine green powder, then whisk a bowl with the matcha you have just made.",
    kernel:
      "Book the stone-mill session at Chazuna. With the instructor, notice the look of the tencha before it goes into the mill. Turn the stone at the pace the teacher shows. Watch the powder collect and then whisk and taste it. Ask what the tea would gain or lose if the grind were coarser.",
    rootedness:
      "Uji is closely associated with the production and teaching of Japanese tea. Chazuna uses a working stone mill to give visitors the sequence from tencha to a prepared bowl.",
    shift:
      "Relate the surface and texture of a finished bowl to a movement you have done yourself.",
    humanReturn:
      "Keep the feel of turning the mill and the taste after whisking together.",
    responsibility:
      "The tea contains caffeine. Confirm the teaching language and the specific session’s age and access conditions when reserving.",
    evidence:
      "The venue and Uji City describe the grinding and whisking programme. The image shows a working stone mill in Uji. EA has not assessed the class in person.",
    duration:
      "Allow about an hour for the session, with more time if your ticket includes the museum.",
    participation: "Booked public hands-on tea session with instruction.",
    access:
      "Find the stone-mill experience in Chazuna’s calendar and reserve before visiting. Use the venue’s directions from Keihan Uji and check the arrival time on the booking.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://uji-chazuna.kyoto/en/event/",
      sources: [
        {
          title: "Chazuna: public experiences",
          url: "https://uji-chazuna.kyoto/en/event/",
          note: "Direct public events and booking route, with availability by date.",
        },
        {
          title: "Uji City: hands-on Uji tea experiences",
          url: "https://www.city.uji.kyoto.jp/site/uji-cha/85199.html",
          note: "Explains the matcha process at Chazuna, from turning the stone to whisking and tasting.",
        },
        {
          title: "Kansai Tourism Bureau: Chazuna tea experience",
          url: "https://www.the-kansai-guide.com/en/directory/item/21509/",
          note: "Distinguishes the workshop from visits that include museum admission and directs readers to reserve with the venue.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "uji",
  },
  {
    slug: "uji-cross-the-river-by-the-small-islands",
    field: "nature",
    title: "Cross the Uji River by its small islands",
    place: "Uji, Kyoto Prefectural Uji Park",
    summary:
      "Follow the bridges in short stages and notice how the same current looks from the bank, the island and midstream.",
    kernel:
      "Start on the bank near Byōdō-in. Take Kisen Bridge to Tō-no-shima if the crossing is open, then follow the signed public path towards Tachibana Island and Asagiri Bridge. Pause out of the way on one crossing and look back along the river. Walk back along the open bank or retrace the bridges.",
    rootedness:
      "Kyoto Prefecture maintains Uji Park across the islands and linked banks. Its small spans make a series of crossings across a river that is also central to Uji’s public landscape.",
    shift:
      "See how several short bridges make a different walk from a single crossing.",
    humanReturn:
      "Remember how the current looked from one bridge and what changed from the next.",
    responsibility:
      "Use marked public routes and heed notices about high water, closures or slippery surfaces. Stay off the river edge in high water. Complete the walk with enough daylight to see the paths.",
    evidence:
      "Kyoto Prefecture and the national infrastructure ministry publish the islands and named bridges. The photograph shows the river from Kisen Bridge at dusk. EA has not checked an individual day’s conditions on site.",
    duration: "Allow 35 to 55 minutes at an unhurried pace.",
    participation: "Free public riverside walk when the bridges are open.",
    access:
      "Look for Uji Park and Kisen Bridge from the Byōdō-in side. Temple entry and any boat service are separate.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.pref.kyoto.jp/koen-annai/uji.html",
      sources: [
        {
          title: "Kyoto Prefecture: Uji Park",
          url: "https://www.pref.kyoto.jp/koen-annai/uji.html",
          note: "Official park page naming the islands and the connected public bridges.",
        },
        {
          title:
            "Ministry of Land, Infrastructure, Transport and Tourism: Uji River",
          url: "https://www.mlit.go.jp/sogoseisaku/region/infratourism/en/pickup/pdf/Amagase-Eng.pdf#page=3",
          note: "Explains the riverside setting and the four bridges that let visitors link the banks and islands.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "uji",
  },
  {
    slug: "stuttgart-read-a-curve-between-two-galleries",
    field: "learn",
    title: "Follow Stirling’s curve through the Staatsgalerie",
    place: "Stuttgart, Staatsgalerie",
    summary:
      "Start where the old gallery holds a straight line. Follow the new building’s curve until you are looking back across it.",
    kernel:
      "Stand first where the older façade is visible. Follow the public route into the new extension and look across the open rotunda. Follow the edges of the ramps and the changes in the railings with your eye. Enter the collection if time allows and compare the threshold of one older room and one in the extension.",
    rootedness:
      "The Staatsgalerie opened in 1843. James Stirling’s 1984 extension uses a different geometry and palette. Their join makes the city’s changes in taste unusually easy to read on foot.",
    shift:
      "Read the building as a route you can test by walking and looking back.",
    humanReturn:
      "Remember which detail first told you that you had entered a building from a different period.",
    responsibility:
      "Follow the signs for the current public route and ask staff for a step-free way between spaces if needed. The museum sometimes changes room access.",
    evidence:
      "The city and its tourism office describe the old building, the Stirling extension and public visiting hours. The photograph shows the extension itself.",
    duration:
      "Allow 45 minutes for the buildings and around 90 minutes if visiting part of the collection.",
    participation:
      "Independent architectural walk and optional public museum admission.",
    access:
      "Start at Konrad-Adenauer-Straße 30–32. The city lists Tuesday through Sunday and longer Thursday hours. Check the museum for hours, exhibitions and temporary access changes.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.stuttgart.de/en/tourismus/sehenswuerdigkeiten/staatsgalerie",
      sources: [
        {
          title: "City of Stuttgart: State Gallery",
          url: "https://www.stuttgart.de/en/tourismus/sehenswuerdigkeiten/staatsgalerie",
          note: "Documents the two museum buildings, address, opening hours and links to the museum.",
        },
        {
          title: "Stuttgart Marketing: Architecture in Stuttgart",
          url: "https://presse.stuttgart-tourist.de/en/kunst-und-kultur/architektur-in-stuttgart",
          note: "Places the extension in the city’s later architectural history.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "stuttgart",
  },
  {
    slug: "stuttgart-follow-the-vine-rows-up-from-uhlbach",
    field: "nature",
    title: "Follow vine rows uphill from Uhlbach",
    place: "Stuttgart, Uhlbach and the Götzenberg",
    summary:
      "Take the signed wine walk out of the village and see how a steep hillside rearranges the rows, paths and views.",
    kernel:
      "Start at Uhlbacher Platz and follow the public wine route uphill towards Rotenberg. Look back when the path lifts clear of the houses. Compare how two adjacent parcels fit their rows into the hillside. Turn back at a comfortable point while you still have daylight.",
    rootedness:
      "Uhlbach’s vineyards rise above the Neckar valley. The public wine walk crosses a landscape that is still in production, with cellar and cooperative activity around the village.",
    shift:
      "Notice the demands of producing a crop on ground that rewards a slow walk.",
    humanReturn:
      "Keep in mind one bend or break in the rows that explains the shape of the hill.",
    responsibility:
      "Use marked paths and give working vehicles room. Stay out of planted rows. The route ascends and offers limited shelter. Check the weather and allow extra care on wet surfaces.",
    evidence:
      "Stuttgart’s tourism office and the regional transport association publish the route. The photograph shows the Götzenberg vineyard slope above Uhlbach.",
    duration:
      "Allow 45 to 75 minutes for a short out-and-back section, plus transport.",
    participation: "Independent signed walk, with no tasting required.",
    access:
      "Check a regional transit connection to Uhlbach and use the city trail directions. Start in daylight and turn back before your return connection. A tasting or museum visit is separate and may require different opening hours.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.stuttgart-tourist.de/a-weinwanderweg-obertuerkheim-uhlbach-rotenberg-untertuerkheim/1",
      sources: [
        {
          title: "Stuttgart Tourism: Weinwanderweg",
          url: "https://www.stuttgart-tourist.de/a-weinwanderweg-obertuerkheim-uhlbach-rotenberg-untertuerkheim/1",
          note: "Public route through Uhlbach and Rotenberg.",
        },
        {
          title: "VVS: Stuttgart vineyard walk",
          url: "https://www.vvs.de/region-entdecken/alle-freizeitziele/detail/stuttgarter-weinwanderung-durch-edle-lagen",
          note: "Regional transport authority describes the signed trail and public-transport approach.",
        },
        {
          title: "Collegium Wirtemberg: Götzenberg",
          url: "https://www.collegium-weine.de/Goetzenberg/",
          note: "Local growers identify the slope and map a public walking route from Uhlbacher Platz.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "stuttgart",
  },
  {
    slug: "pittsburgh-watch-the-cable-drive-at-duquesne",
    field: "move",
    title: "Watch the gear that pulls the Duquesne Incline",
    place: "Pittsburgh, West Carson Street and Mount Washington",
    summary:
      "Ride a wooden cable car up Mount Washington and watch the machinery that makes its short journey possible.",
    kernel:
      "Start at the lower station if the stairs are suitable for you. Look down at the rails from the car as it climbs. At the top, ask staff about viewing the drive before stepping onto the public overlook. Match the slow turn of the cable drum to the steep route you just travelled.",
    rootedness:
      "The incline opened in 1877. Local residents helped restore it in 1963. Its wooden cars still tie a steep riverbank to the neighbourhood above it.",
    shift:
      "See how the movement of a car and the turn of a gear relate to one another over a distance.",
    humanReturn:
      "Think of the grade when you look back at the river and the city’s street grid.",
    responsibility:
      "The lower approach has many stairs. The operator publishes wheelchair access at the upper station and limits for the original cars. Ask staff about the separate view of the machinery.",
    evidence:
      "The incline operator publishes the station addresses, fare process and a description of public access to view the machinery. The photograph shows the actual cable drum and drive gear.",
    duration:
      "Allow 45 to 60 minutes for queues, the lookout and the return ride.",
    participation:
      "Public funicular ride and a look at the operating machinery when available.",
    access:
      "Take exact cash and pay on arrival. Use 1197 West Carson Street for the lower station or 1220 Grandview Avenue for the step-free upper approach. Check the operator for service changes.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.duquesneincline.org/",
      sources: [
        {
          title: "Duquesne Incline operator: public visit",
          url: "https://www.duquesneincline.org/",
          note: "Operating hours, cash fare, boarding, access conditions and public machinery view.",
        },
        {
          title: "Pittsburgh History & Landmarks Foundation archive",
          url: "https://phlf.org/wp-content/uploads/2015/05/167_PHLF_NEWS_2004_09.pdf#page=12",
          note: "Places the opening of the incline and its later preservation in the history of the city’s hillside transport.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "pittsburgh",
  },
  {
    slug: "pittsburgh-follow-iron-into-a-casting-mould",
    field: "learn",
    title: "Trace a casting inside Pittsburgh’s former ice warehouse",
    place: "Pittsburgh, Heinz History Center, Strip District",
    summary:
      "Start with a model of the Fort Pitt Foundry and follow the route a casting once took through this part of Pittsburgh.",
    kernel:
      "Ask at the museum entrance which floor holds A Tradition of Innovation. Find the model of the Fort Pitt Foundry and read the part of the display that explains how the casting was made. Look for how the arrangement of the work would change if the object doubled in size. On leaving, give the old warehouse and its loading side a second look.",
    rootedness:
      "The foundry worked in the Strip District. The History Center interprets its work in an old ice warehouse in the same neighbourhood. The river gave different industries a reason to operate close to each other.",
    shift:
      "Read the model as a sequence of work and the old warehouse as part of the setting that supported it.",
    humanReturn:
      "Pick one detail inside the building you can connect to an industrial job outside it.",
    responsibility:
      "Check the museum’s current notices, including construction updates. Ask staff about gallery access, photography and the temporary availability of the model.",
    evidence:
      "The History Center names the Fort Pitt Foundry model and identifies it as a Smithsonian loan. The museum’s own archive describes the former ice warehouse. The photograph is of the building, from the Strip District.",
    duration: "Allow 60 to 90 minutes for the exhibit and the nearby streets.",
    participation: "Public museum admission and self-paced visit.",
    access:
      "Enter from 1212 Smallman Street. The museum lists 10 am to 5 pm daily, with holiday closures. Check for temporary gallery changes before buying if the casting model is your main reason to go.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.heinzhistorycenter.org/whats-on/history-center/exhibits/pittsburgh-tradition-of-innovation/",
      sources: [
        {
          title: "Heinz History Center: A Tradition of Innovation",
          url: "https://www.heinzhistorycenter.org/whats-on/history-center/exhibits/pittsburgh-tradition-of-innovation/",
          note: "Identifies the scale model and its place in a public exhibition on the region’s industries.",
        },
        {
          title: "Heinz History Center: visitor information",
          url: "https://www.heinzhistorycenter.org/visit/heinz-history-center/",
          note: "Gives admission, hours, location and temporary construction notices.",
        },
        {
          title: "Heinz History Center archive: the Strip District",
          url: "https://www.heinzhistorycenter.org/blog/western-pennsylvania-history-oh-strip-district-where-art-thou/",
          note: "Documents the old warehouse and industry in the district.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "pittsburgh",
  },
  {
    slug: "mendoza-read-the-ground-beneath-the-cabildo",
    field: "witness",
    title: "Read the floor beneath Mendoza’s old Cabildo",
    place: "Mendoza, Museo del Área Fundacional",
    summary:
      "Look down into the excavation and see how a town hall, slaughterhouse and food market occupied the same ground at different times.",
    kernel:
      "Begin at the excavation inside the museum on Plaza Pedro del Castillo. Read one label and place its drawing against the exposed ground. Ask staff which physical details show the change from the Cabildo to the later reuse of the site. Leave with time to see the plaza above ground and the historic remains nearby from an open public route.",
    rootedness:
      "The old town hall stood here before the earthquake of 1861. A municipal slaughterhouse and then a market occupied the site. Excavation lets the museum tell those histories through the same patch of ground.",
    shift:
      "Use the preserved fabric to see the old city as several uses of a place over time.",
    humanReturn:
      "Remember one edge or change in level that made the order of those uses clearer.",
    responsibility:
      "Stay on museum walkways and check which sections are currently open. Independent access to the underground fountain chamber and the Jesuit ruins can differ from public access to the main museum.",
    evidence:
      "The city and the provincial education authority document the museum. An archaeological report describes the successive uses supported by the excavation. The photograph shows the actual excavated interior.",
    duration: "Allow 60 to 90 minutes for the museum and the plaza.",
    participation: "Public museum admission and self-paced visit.",
    access:
      "Enter from Plaza Pedro del Castillo. Use the city’s museum listing for the day’s hours and ask separately about access to the ruins or the fountain chamber.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://turismo.ciudaddemendoza.gob.ar/",
      sources: [
        {
          title: "City of Mendoza: official visitor information",
          url: "https://turismo.ciudaddemendoza.gob.ar/",
          note: "Includes the current municipal museum listing and contact channels for confirming a visit.",
        },
        {
          title: "Mendoza Education Directorate: Museo Área Fundacional",
          url: "https://recursos.mendoza.edu.ar/museo-area-fundacional/",
          note: "Identifies the excavations on view, the plaza and separate underground fountain chamber.",
        },
        {
          title:
            "Revista de Arqueología Histórica Argentina y Latinoamericana: site report",
          url: "https://www.rdahayl.org/index.php/rdahayl/article/download/28/491/2750?inline=1",
          note: "Documents the Cabildo, municipal slaughterhouse and produce market in the site’s sequence.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Argentina",
    countrySlug: "argentina",
    regionSlug: "mendoza",
  },
  {
    slug: "mendoza-go-below-plaza-independencia-for-art",
    field: "witness",
    title: "Go below Plaza Independencia to see Mendoza’s art",
    place: "Mendoza, Museo Municipal de Arte Moderno",
    summary:
      "Walk from the city’s central square into the rooms below it and follow one material or gesture across the museum’s current exhibition.",
    kernel:
      "Check the exhibition before arriving and choose a piece you have time to spend with. Enter from Plaza Independencia and notice the shift from the crossing paths above ground to the light and dimensions inside. Choose one decision the artist made about how the work sits in the room. Take the same route back to see the open square again.",
    rootedness:
      "The museum moved into the space beneath Plaza Independencia in 1991. It collects work from Mendoza and beyond, while the city uses its spaces to present new work from local artists, including media and installation.",
    shift:
      "Give an exhibition enough time for a choice about light, material or scale to become visible.",
    humanReturn: "Recall one work by the way it occupied the room.",
    responsibility:
      "Check the current location. The Anexo at Parque Central is a different building. Ask about photography and step-free entry for the current rooms.",
    evidence:
      "The municipal museum describes the underground site and its collection. The city’s dated programme shows how the galleries are used for changing exhibitions. The photograph is the actual Plaza Independencia entrance.",
    duration: "Allow 45 to 75 minutes if the gallery has a public exhibition.",
    participation:
      "Independent museum visit or a published optional public tour.",
    access:
      "Use the entrance in Plaza Independencia. City programme posts commonly list Wednesday to Sunday, with different weekend hours. Confirm the exhibition, admission and hours in the current agenda.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://espaciocultural.ciudaddemendoza.gob.ar/?page_id=202",
      sources: [
        {
          title: "Municipal Museum of Modern Art: Plaza Independencia",
          url: "https://espaciocultural.ciudaddemendoza.gob.ar/?page_id=202",
          note: "Museum history, collection, public access and contact details for the site below the plaza.",
        },
        {
          title: "City of Mendoza: current cultural agenda",
          url: "https://ciudaddemendoza.gob.ar/servicios/agenda-de-la-ciudad-de-mendoza/",
          note: "Date and site-specific listings, including public sessions when available.",
        },
        {
          title: "City of Mendoza: FLAT 2026 closing programme",
          url: "https://prensa.ciudaddemendoza.gob.ar/2026/12/02/el-flat-2026-cierra-dos-meses-de-arte-y-tecnologia-con-una-jornada-de-performances-y-musica-en-vivo/",
          note: "A recent example of a public art and technology event at the Plaza Independencia museum, rather than a standing booking.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Argentina",
    countrySlug: "argentina",
    regionSlug: "mendoza",
  },
  {
    slug: "mendoza-find-the-edge-of-a-lake-built-in-dry-land",
    field: "nature",
    title: "Find the edge of a lake built in dry land",
    place: "Mendoza, Parque General San Martín",
    summary:
      "Walk from the iron gates to the lakeshore. Notice how much visible water and shade it takes to make a park here.",
    kernel:
      "Start at the park’s main gates on the city side. Follow public paths towards the lake and use the waterside path where it is open. Pause on opposite-facing parts of the shore and compare the edges, the tree cover and the public space between them. Turn back towards the gates or continue to the Rosedal if conditions and time allow.",
    rootedness:
      "Parque General San Martín is part of a landscape made green through planned planting and irrigation in a dry region. The lake is artificial. That becomes easier to grasp when you have also seen the open channels along Mendoza’s streets.",
    shift:
      "Find a trace of water management in what first seems like a natural edge.",
    humanReturn:
      "Leave with a precise picture of where the shade begins and where it stops.",
    responsibility:
      "Stay on signed public footpaths and watch for unguarded open channels, traffic crossings and heat. It is an independent shore walk with no entry to the water. Check local path notices.",
    evidence:
      "Argentina’s tourism authority describes the park, lake and rose garden. CONICET research reported by El País explains the role and limits of water infrastructure. The photograph records the actual lake.",
    duration:
      "Allow 60 to 90 minutes from the gates, with time back to the city afterwards.",
    participation: "Independent park walk in daylight.",
    access:
      "Start on the eastern, city side. Follow signs for Lago and Rosedal. Pick a shorter route if heat or wind makes the full planned section uncomfortable.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.argentina.travel/actividades/parque-general-san-martin",
      sources: [
        {
          title: "Visit Argentina: Parque General San Martín",
          url: "https://www.argentina.travel/actividades/parque-general-san-martin",
          note: "Identifies the entry gates, rose garden, museum and park setting.",
        },
        {
          title: "Parque General San Martín: architectural guide and route map",
          url: "https://www.juntadeandalucia.es/fomentoyvivienda/estaticas/sites/consejeria/areas/arquitectura/fomento/guias_arquitectura/adjuntos_ga/mendoza_ex1x.pdf#page=91",
          note: "Maps the sequence from the park’s city-side entrance, planted avenues, fountain and lake.",
        },
        {
          title: "El País: Mendoza and its acequias",
          url: "https://elpais.com/america-futura/2024-11-29/mendoza-una-ciudad-bosque-en-el-desierto-gracias-a-las-acequias-urbanas.html",
          note: "Includes local researchers explaining how the city’s irrigation and tree canopy depend on river water.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Argentina",
    countrySlug: "argentina",
    regionSlug: "mendoza",
  },
  {
    slug: "accra-read-a-goldweight-at-the-national-museum",
    field: "witness",
    title: "Read a small goldweight in Ghana’s National Museum",
    place: "Accra, Adabraka",
    summary:
      "Look at the scale of a brass weight and think about how often it might have been lifted, set down and checked.",
    kernel:
      "Ask at the National Museum which case displays goldweights. Begin with the shape and the scale of an example. Use the label or an explanation from staff to understand what it measured, how it might have been handled and what a second shape adds to the same display.",
    rootedness:
      "Gold dust was weighed for trade in regions now part of Ghana. Akan goldweights used small casts in geometric and figurative forms. The museum’s wider collection lets you put one of those small objects alongside pottery, textile and instruments.",
    shift:
      "See how an object can carry both a measure and an aesthetic decision.",
    humanReturn:
      "Choose one detail you would still notice if you could fit the whole thing in your palm.",
    responsibility:
      "Ask before photographing cases and follow the museum’s instructions around objects. The guide describes a public collection visit. Which weights are on view can change.",
    evidence:
      "The Ghana Museums and Monuments Board identifies the National Museum and its public collection. The Met explains the use of Akan weights. The photograph shows a comparative Asante goldweight from the Art Institute of Chicago.",
    duration: "Allow 60 to 90 minutes for the museum.",
    participation:
      "Independent public collection visit, with optional guidance if available.",
    access:
      "Use the National Museum entrance on Barnes Road in Adabraka. Check the museum’s current hours, admission, and which galleries are open before you travel.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://gmmb.gov.gh/national-museum-of-ghana/",
      sources: [
        {
          title: "Ghana Museums and Monuments Board: National Museum",
          url: "https://gmmb.gov.gh/national-museum-of-ghana/",
          note: "Official collection and contact information for the National Museum in Adabraka.",
        },
        {
          title: "The Metropolitan Museum of Art: Gold in Asante Courtly Arts",
          url: "https://www.metmuseum.org/ja/essays/gold-in-asante-courtly-arts",
          note: "Explains the role and form of cast brass weights in measuring gold dust.",
        },
        {
          title: "Art Institute of Chicago: Asante goldweight",
          url: "https://www.artic.edu/artworks/54017",
          note: "Collection documentation for the comparable weight pictured here.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Ghana",
    countrySlug: "ghana",
    regionSlug: "accra",
  },
  {
    slug: "accra-taste-waakye-before-mixing-the-sides",
    field: "taste",
    title: "Taste waakye before mixing in the sides",
    place: "Accra, Osu",
    summary:
      "Try the rice and beans first. Then add sauce or another accompaniment and see how it changes a spoonful.",
    kernel:
      "Go for lunch at Buka in Osu and check which waakye options are being served. Start with a spoonful of the rice and beans. Add a little of one accompaniment before mixing anything else in. Ask what is in the sauce and pick a protein and sides with the staff.",
    rootedness:
      "Waakye turns rice and beans into a dish that can change from bite to bite. The base is a familiar Ghanaian meal, while accompaniments vary between homes, street counters and restaurants.",
    shift:
      "Understand which textures and flavours come from the base and which the sides add.",
    humanReturn:
      "Remember one side you would choose differently the next time.",
    responsibility:
      "Shito and some sauces can contain fish or shellfish. Ask about ingredients and cross-contact before ordering if this matters for your meal.",
    evidence:
      "Buka’s menu lists waakye and notes that availability is limited after 3 pm. Ghana’s contribution to a UN Tourism culinary guide describes the dish. The photograph shows a serving photographed in Ghana.",
    duration: "Give lunch about an hour, including time to order.",
    participation:
      "Public restaurant lunch. Use the operator’s reservation channel if needed.",
    access:
      "Use Buka’s 10th Street location in Osu and go before 3 pm for a better chance of availability. Confirm opening times and the dish before making a special trip.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl:
        "https://bukarestaurant.com/files/buka-food-drinks-menu.pdf#page=1",
      sources: [
        {
          title: "Buka: menu",
          url: "https://bukarestaurant.com/files/buka-food-drinks-menu.pdf#page=1",
          note: "Lists waakye, protein choices, allergen guidance and a note on later availability.",
        },
        {
          title: "Buka: Osu restaurant",
          url: "https://bukarestaurant.com/index.php/",
          note: "Contact and restaurant details for the 10th Street location.",
        },
        {
          title: "UN Tourism: A Tour of African Gastronomy, Ghana",
          url: "https://webunwto.s3-eu-west-1.amazonaws.com/2021-04/ghana.pdf#page=2",
          note: "Provides Ghanaian context for waakye and an example of serving it with stew and salad.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Ghana",
    countrySlug: "ghana",
    regionSlug: "accra",
  },
  {
    slug: "accra-read-a-courtyard-at-osu-castle",
    field: "witness",
    title: "Read the different uses of a courtyard at Osu Castle",
    place: "Accra, Osu",
    summary:
      "On a public guided visit, follow how a coastal fort organised movement and how the building was later used as a seat of government.",
    kernel:
      "Ask the guide to start by locating the courtyard within the building. Look for how the openings and stairs assign different routes to people. Ask how the movement of people changed as the building passed from a fort involved in the trade in enslaved people to government offices. Use the spaces the guide opens to connect those histories.",
    rootedness:
      "Christiansborg is one of Ghana’s historic forts and castles. Its location on the shore made it useful to European traders. Later it became the seat of government, including after Ghana gained independence.",
    shift:
      "Link the building’s layout to who controlled movement in its different periods.",
    humanReturn:
      "Remember one detail that the guide was able to place in a particular period.",
    responsibility:
      "Follow the public guide and any photography or identification rules. The site adjoins a security area. Guides can restrict entry to rooms and the programme can close at short notice.",
    evidence:
      "The Ghana Museums and Monuments Board and Ghana Tourism Authority document the history and ordinary public route. Their hours differ. EA has not confirmed an individual tour. The photograph shows the castle from its grounds.",
    duration: "Allow up to an hour, plus arrival and security checks.",
    participation:
      "Public guided visit only when the operator confirms it for your date.",
    access:
      "The tourism authority lists Friday daytime visits, while the museum board lists broader hours. Call the board before travelling and confirm your time, entry procedure and identification requirements.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://exploreghanaguide.com/things-to-do/osu-castle-christiansborg",
      sources: [
        {
          title: "Explore Ghana Guide: Osu Castle access",
          url: "https://exploreghanaguide.com/things-to-do/osu-castle-christiansborg",
          note: "Summarises the museum board’s broader published hours and security-zone limitations.",
        },
        {
          title: "Ghana Tourism Authority: Christiansborg Castle",
          url: "https://visitghana.com/christiansborg-osu-castle/",
          note: "Published visiting restrictions and Friday information for the security area.",
        },
        {
          title: "UNESCO World Heritage Centre: Ghana’s forts and castles",
          url: "https://whc.unesco.org/en/list/34/",
          note: "Provides the wider historical context of the coastal sites and their connections to trade and enslavement.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Ghana",
    countrySlug: "ghana",
    regionSlug: "accra",
  },
  {
    slug: "brumadinho-compare-two-minas-bean-dishes-at-lunch",
    field: "taste",
    title: "Compare two Minas Gerais bean dishes at lunch",
    place: "Brumadinho, Inhotim",
    summary:
      "At a buffet served by weight, put a spoonful of tutu beside a second bean dish and find what the different preparations bring out.",
    kernel:
      "Check the buffet list at Comedoria Oiticica. If both are on the day’s menu, start with tutu de feijão and feijão tropeiro. Try each separately, then add a little couve mineira to see what the greens change. If only one of those dishes is served, compare it with the plain beans.",
    rootedness:
      "Inhotim serves comida mineira a quilo as a public lunch option. The way the buffet is organised makes it possible to taste regional versions of the same ingredient on a single plate.",
    shift:
      "See how beans can become distinctly different dishes even when they are served together.",
    humanReturn:
      "Remember one preparation by its texture and one accompaniment that changed it.",
    responsibility:
      "Dishes can include pork, egg, wheat or other allergens. Ask the staff about ingredients and cross-contact. The menu rotates and substitutions are possible.",
    evidence:
      "Inhotim publishes the buffet format and a menu listing tutu, feijão tropeiro, plain beans and couve mineira. The photograph shows the actual dining room.",
    duration:
      "Allow an hour for lunch, and a short walk from your gallery route within Inhotim.",
    participation:
      "Pay-by-weight lunch at a restaurant inside the museum grounds.",
    access:
      "Enter Inhotim with the required admission. Comedoria Oiticica publishes lunch hours from Wednesday to Sunday. The Wednesday start is earlier than the other days. Confirm hours and the daily dishes on arrival.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://www.inhotim.org.br/visite/alimentacao/",
      sources: [
        {
          title: "Inhotim: alimentação",
          url: "https://www.inhotim.org.br/visite/alimentacao/",
          note: "Portuguese visitor page with accurate lunch hours and the regional buffet format.",
        },
        {
          title: "Comedoria Oiticica: published menu",
          url: "https://www.inhotim.org.br/wp-content/uploads/2026/07/Cardapio_Comedoria-Oiticica.pdf",
          note: "Lists the rotating Minas dishes, including tutu, tropeiro, plain beans and couve.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Brazil",
    countrySlug: "brazil",
    regionSlug: "brumadinho",
  },
  {
    slug: "brumadinho-count-the-ridges-from-serra-da-moeda",
    field: "nature",
    title: "Count the ridges from Serra da Moeda",
    place: "Brumadinho, Topo do Mundo",
    summary:
      "From a designated public viewpoint, trace where the close ridges end and the slopes on the other side of the valley begin.",
    kernel:
      "Stop at the visitor area of Topo do Mundo. Look for a near ridge and follow it to the point where it drops below a more distant one. Pick out a road or a built-up patch to give the view scale. If visibility is poor, leave the viewpoint for another day.",
    rootedness:
      "Serra da Moeda cuts across the municipality of Brumadinho at the inland edge of the metropolitan region. The ridge gives a view across a landscape that is easy to underestimate at road level.",
    shift:
      "See what the altitude does to the apparent size of a landscape you have just crossed.",
    humanReturn: "Remember one ridge by where it hides the next one.",
    responsibility:
      "Stay in designated visitor space and keep clear of the launch ramp, edge and restricted land. Avoid the exposed viewpoint in thunderstorms or heavy rain.",
    evidence:
      "Minas Gerais Tourism documents the viewpoint, road access and ordinary visiting hours. Its local tourism map identifies the stop in Brumadinho. The photograph shows the actual view under dramatic weather, which is not a condition to seek out.",
    duration: "Allow 30 to 50 minutes onsite and a separate road transfer.",
    participation:
      "Independent lookout visit within the designated public visitor area.",
    access:
      "Check daylight, weather, the opening on your date and the signed driving route before leaving Brumadinho. The lookout is reached by road via the BR-040 or the Piedade do Paraopeba approach.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.minasgerais.com.br/pt/atracoes/brumadinho/topo-do-mundo",
      sources: [
        {
          title: "Minas Gerais Tourism: Topo do Mundo",
          url: "https://www.minasgerais.com.br/pt/atracoes/brumadinho/topo-do-mundo",
          note: "State tourism listing identifying the viewpoint, public access directions and usual hours.",
        },
        {
          title: "Brumadinho Tourism: visitor map",
          url: "https://turismobrumadinho.com/wp-content/uploads/2021/12/2021.12.15_mapa.pdf#page=1",
          note: "Places the lookout in the local network of routes and districts.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Brazil",
    countrySlug: "brazil",
    regionSlug: "brumadinho",
  },
  {
    slug: "kamakura-cross-the-spur-behind-the-great-buddha",
    field: "nature",
    title: "Cross the wooded spur behind Kamakura’s Great Buddha",
    place: "Kamakura, Kuzuharaoka–Daibutsu trail",
    summary:
      "Climb out of the Kita-Kamakura valley on foot. Use the cut through the trees to see how quickly the city changes when you leave its roads.",
    kernel:
      "Start from Kita-Kamakura and take the signed route beside Jōchiji towards Kuzuharaoka. On a dry day, follow the path past Genjiyama towards the Daibutsu end. Pause at a safe widening and look across the ridges. Descend to the Hase end with time to spare and decide separately whether to enter Kōtoku-in.",
    rootedness:
      "Kamakura’s wooded ridges sit close above its valleys and railway. The visitor route puts Jōchiji, Genjiyama and the Great Buddha on one walk, giving the city a shape it is hard to see from the streets below.",
    shift:
      "Read the city as hollows and ridges before returning to the rail line.",
    humanReturn:
      "Recall where you first saw how the streets, wooded slopes and coast belong to the same city.",
    responsibility:
      "Roots, slopes and steps make some sections awkward in rain. Use marked trails, check closure notices and leave in daylight. Ask visitor information about an accessible alternative if needed.",
    evidence:
      "Kamakura tourism and the local park administration map the public route. The photograph was taken on the actual trail.",
    duration:
      "Allow 75 to 100 minutes walking from Kita-Kamakura to the Hase end, with extra time for the temple or a stop.",
    participation:
      "Independent signed woodland walk with optional separate temple admission.",
    access:
      "Enter beside Jōchiji from Kita-Kamakura. Follow the published route to the Hase side. Check trail status and forecast first and use town streets and rail when the trail is closed or wet.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.trip-kamakura.com/model_course/detail.php?id=45",
      sources: [
        {
          title: "Kamakura Tourism Association: Kuzuharaoka and Daibutsu trail",
          url: "https://www.trip-kamakura.com/model_course/detail.php?id=45",
          note: "Identifies the public route from Kita-Kamakura beside Jōchiji through Genjiyama towards Hase.",
        },
        {
          title: "Kamakura park administration: Genjiyama map",
          url: "https://www.kamakura-park.com/tekuteku/pdf/genjiyama2.pdf#page=2",
          note: "Shows track approaches, trees, roots, steeper ground and the link to Hase.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "kamakura",
  },
  {
    slug: "kamakura-choose-how-the-shirasu-reaches-the-bowl",
    field: "taste",
    title: "Choose how shirasu reaches the bowl in Koshigoe",
    place: "Kamakura, Koshigoe fishing port",
    summary:
      "Ask how the port’s tiny whitebait have been prepared and notice how much the texture changes when the fish are gently cooked.",
    kernel:
      "Go from the Enoden stop to Shirasuya near the harbour. Ask what has been landed and which preparations are available today. Try cooked kama-age shirasu on rice if offered, then taste the next bite with its seasoning. If the local boats have no shirasu, choose a local seasonal fish instead.",
    rootedness:
      "Koshigoe is Kamakura’s fishing port. Kanagawa describes how freshly landed shirasu may be cooked at the shore and sold directly, as well as a local season with a January to March closure.",
    shift:
      "Connect the preparation you order to how soon a delicate fish must be handled.",
    humanReturn:
      "Remember the difference a little heat made to its texture and to the way it sits on rice.",
    responsibility:
      "Ask about fish and other allergens, and choose a cooked preparation if that is right for you. The work harbour is separate. Follow public streets and stay outside operations.",
    evidence:
      "Kanagawa’s tourism programme names the port-side restaurant. The prefecture documents the fishery and closure period, which affects local availability. The photograph illustrates a comparable dish from neighbouring Enoshima.",
    duration: "Allow about an hour for lunch, more if a queue builds.",
    participation:
      "Ordinary public restaurant visit, based on the day’s service and catch.",
    access:
      "From Enoden Koshigoe, walk to the fishing port frontage. Check the restaurant’s opening day, the day’s catch and the local closure from January 1 to March 10.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://www.ne.jp/asahi/sirasu/kanhama/sirasuya.html",
      sources: [
        {
          title: "Shirasuya: Kanhama Suisan",
          url: "https://www.ne.jp/asahi/sirasu/kanhama/sirasuya.html",
          note: "Operator information for the fishing company’s port-side restaurant.",
        },
        {
          title: "Kanagawa Prefecture: Shirasuya in Koshigoe",
          url: "https://www.pref.kanagawa.jp/osirase/0602/feelshonan/gourmet/1344/index.html",
          note: "Gives location, access from the station, hours and likely alternatives outside shirasu season.",
        },
        {
          title: "Kanagawa Prefecture: Shirasu",
          url: "https://www.pref.kanagawa.jp/docs/mx7/cnt/f430693/zukan-shirasu.html",
          note: "Describes the local fish and January 1 to March 10 fishing closure.",
        },
        {
          title: "Enoshima Electric Railway: Koshigoe",
          url: "https://www.enoden.co.jp/en/train/station/koshigoe/",
          note: "Public rail stop and connections for the harbour area.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "kamakura",
  },
  {
    slug: "yogyakarta-follow-a-puppet-through-the-lit-screen",
    field: "gather",
    title: "Follow a moving shadow at Sonobudoyo",
    place: "Yogyakarta, Museum Sonobudoyo",
    summary:
      "Find one character in a wayang kulit performance and follow its figure until you can recognise it by how it moves.",
    kernel:
      "Book or confirm a public shadow-puppet performance at Sonobudoyo. Choose one profile on the screen. Listen for changes in the gamelan as the dhalang makes two figures answer each other. If staff open a view from the other side, compare the handmade figure and the shadow from the areas they allow visitors to use.",
    rootedness:
      "Sonobudoyo presents a shortened public format drawn from the much longer Javanese practice. The leather figures, music and voice keep different kinds of time across the screen.",
    shift:
      "Follow the exchange by watching and listening closely, even if you do not follow every line of dialogue.",
    humanReturn:
      "Remember one part of a character’s appearance or rhythm as a way to recognise it again.",
    responsibility:
      "Wayang kulit is a performance. Keep the screen and aisles clear, follow the venue’s photo rules and check whether any explanation or translation is provided.",
    evidence:
      "The museum publishes details of the shortened performances and a dated programme. Listings differ in their timing. The photograph is from an actual wayang kulit at Sonobudoyo.",
    duration:
      "Allow about 90 minutes to two hours on a night with a confirmed programme.",
    participation:
      "A ticketed or announced public performance on the museum’s current schedule.",
    access:
      "Use the dated museum calendar, not older daily listings. Confirm the performance type, ticketing and doors at the venue at Pangurakan No. 6. Recheck for public holidays.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://sonobudoyo.jogjaprov.go.id/id/acara",
      sources: [
        {
          title: "Sonobudoyo: current programme calendar",
          url: "https://sonobudoyo.jogjaprov.go.id/id/acara",
          note: "Dates and types of public performance. Check the listing for the exact date of your visit.",
        },
        {
          title: "Museum Sonobudoyo: pagelaran wayang",
          url: "https://sonobudoyo.jogjaprov.go.id/id/information",
          note: "The museum describes the space and its shortened public wayang format.",
        },
        {
          title: "Yogyakarta Culture Department: museum directory",
          url: "https://wkmdisbuddiy.jogjaprov.go.id/museum",
          note: "Lists the institution and distinguishes public performances from the museum galleries.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Indonesia",
    countrySlug: "indonesia",
    regionSlug: "yogyakarta",
  },
  {
    slug: "yogyakarta-taste-the-sweet-heat-of-gudeg",
    field: "taste",
    title: "Taste gudeg with and without krecek in Wijilan",
    place: "Yogyakarta, Jalan Wijilan",
    summary:
      "Try the young jackfruit first, then add a little of the spicy krecek that changes the balance of a Yogyakarta plate.",
    kernel:
      "Order gudeg at Yu Djum on Jalan Wijilan. Take a bite of the jackfruit on its own and then taste it with a little of the krecek if you eat it. Ask which other sides are available. Notice how the chew and heat of the side changes the softness of the jackfruit.",
    rootedness:
      "Yogyakarta’s provincial tourism office identifies Wijilan as a longstanding centre for gudeg. Yu Djum is one of its established names, with more than one shop in the city.",
    shift:
      "Learn to recognise the base preparation and the role of the sides rather than thinking of the whole plate as one taste.",
    humanReturn: "Keep a memory of the sweet and spicy parts separately.",
    responsibility:
      "Krecek commonly contains animal skin. The meal can include chicken, egg and other animal ingredients. Ask the counter about stocks, allergens and sides before ordering.",
    evidence:
      "Provincial tourism and the national tourism authority document the dish and its location. The photograph shows a serving from Wijilan, with no stall named in the photo source.",
    duration: "Allow 35 to 60 minutes for lunch.",
    participation: "Public counter meal with ordinary service.",
    access:
      "Use the Wijilan branch at No. 167, near the northern palace square. Check its current hours and the side dishes on offer. There are several other gudeg counters on the same street.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://visitingjogja.jogjaprov.go.id/7946/gudeg-yu-djum/",
      sources: [
        {
          title: "Yogyakarta Tourism Department: Gudeg Yu Djum",
          url: "https://visitingjogja.jogjaprov.go.id/7946/gudeg-yu-djum/",
          note: "Identifies the business, its Wijilan branch and the accompaniments to a full gudeg serving.",
        },
        {
          title: "Indonesia Ministry of Tourism: Sentra Gudeg Wijilan",
          url: "https://bob.kemenpar.go.id/274772-sentra-gudeg-wijilan-surga-nya-gudeg-di-jogja/",
          note: "Describes the neighbourhood, cooking of young jackfruit and the role of krecek.",
        },
        {
          title: "Indonesia Language Agency: Jejak Rasa dari Yogyakarta",
          url: "https://badanbahasa.kemendikdasmen.go.id/resource/doc/files/Jejak_Rasa_dari_Yogyakarta-Agustina_Dwi_Rahayu-Desember.pdf#page=43",
          note: "Records the Wijilan address and describes the local taste and accompaniments.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Indonesia",
    countrySlug: "indonesia",
    regionSlug: "yogyakarta",
  },
  {
    slug: "hoi-an-follow-the-light-through-tan-ky",
    field: "witness",
    title: "Follow the light through the Tấn Ký merchant house",
    place: "Hội An, Nguyễn Thái Học Street",
    summary:
      "Walk from a street-facing room towards the inner light and see how a narrow house makes space for both trade and family.",
    kernel:
      "Start at the public entrance and wait for the guide or staff directions if the rooms are busy. Find the timber frame in the front room and follow it to a permitted point where light enters from the middle. Ask how goods once moved to and from the riverside edge of the property.",
    rootedness:
      "The late eighteenth-century house preserves a merchant family’s narrow plot between Nguyễn Thái Học and the riverside. Its sequence of rooms and openings reflects a trading town still lived in today.",
    shift:
      "See how an interior connects a shopfront, a household and a river rather than viewing each room as a separate display.",
    humanReturn:
      "Remember the first point in the house where the quality of the light changed.",
    responsibility:
      "Use the public route only and avoid touching old timber or objects. Respect private spaces and check flood or storm notices in wet weather.",
    evidence:
      "Đà Nẵng’s official tourism portal describes the public visit and the merchant house. The heritage office explains the Old Town ticketing system. The photograph is from the actual house.",
    duration:
      "Allow about 30 to 45 minutes for arrival, the rooms and time to look from the street.",
    participation: "Public heritage visit under the Old Town admission system.",
    access:
      "Use No. 101 Nguyễn Thái Học and confirm the current Old Town ticket package and opening time. Flooding can affect the approach, including lower riverside streets.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://danangfantasticity.com/en/kien-truc/nha-co-tan-ky",
      sources: [
        {
          title: "Đà Nẵng Tourism: Tấn Ký Old House",
          url: "https://danangfantasticity.com/en/kien-truc/nha-co-tan-ky",
          note: "Identifies the address, historical use and public visiting conditions.",
        },
        {
          title: "Hội An Heritage: current Old Town ticket information",
          url: "https://hoianworldheritage.org.vn/vi/news/Du-lich-Hoi-An/cap-nhat-ve-tham-quan-khu-pho-co-hoi-an-hanh-trinh-cham-ve-nguyen-ban-giua-long-di-san-3033.hwh",
          note: "Explains the admission system and the managed pedestrian area.",
        },
        {
          title: "UNESCO World Heritage Centre: Hội An Ancient Town",
          url: "https://whc.unesco.org/en/list/948/",
          note: "Places the preserved buildings and urban pattern in the history of the port.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Vietnam",
    countrySlug: "vietnam",
    regionSlug: "hoi-an",
  },
  {
    slug: "hoi-an-taste-cao-lau-for-the-noodles-first",
    field: "taste",
    title: "Taste a strand of cao lầu before stirring the bowl",
    place: "Hội An, central market",
    summary:
      "Order cao lầu in the Old Town. Try the firm noodle first, then mix it with the herbs and the small amount of cooking liquid.",
    kernel:
      "Look for Bà Bé in the Hội An market food area during the public lunch period. Try a noodle before mixing and a second mouthful with a leaf or crisp piece. Look for how little liquid covers the bowl. If the stall is closed, choose another documented cao lầu counter in the Old Town and ask what the bowl contains.",
    rootedness:
      "Hội An’s heritage inventory places cao lầu in the everyday food of the Old Town. The rice noodles have their own preparation and the dish brings together textures from herbs, pork and crisp pieces.",
    shift:
      "See why the shape and chew of a noodle can carry the identity of a dish.",
    humanReturn:
      "Remember the difference between the bare noodle and the mixed bowl.",
    responsibility:
      "Cao lầu commonly contains pork and may contain fish or shellfish in seasoning. Ask about ingredients and sauces. Respect temporary closures after heavy rain.",
    evidence:
      "The municipal heritage inventory documents Bà Bé and the central market. The national cultural database describes the noodles and usual combination. The photograph is a bowl served by Bà Bé at this market in 2010.",
    duration:
      "Allow roughly 30 to 60 minutes for lunch and the market approach.",
    participation:
      "Walk-up order at a public market food counter when serving.",
    access:
      "Use the market entrance from Trần Phú Street. Check whether Bà Bé is operating and serving before making a special trip. The municipal inventory also lists Thanh at 26 Thái Phiên.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl:
        "https://hoianheritage.net/uploads/download/phieu_kiem_ke_nghe_cao_lau.pdf#page=8",
      sources: [
        {
          title: "Hội An municipal heritage inventory: cao lầu",
          url: "https://hoianheritage.net/uploads/download/phieu_kiem_ke_nghe_cao_lau.pdf#page=8",
          note: "Records central market counter Bà Bé and other named places serving cao lầu.",
        },
        {
          title: "Hội An Heritage: cao lầu phố Hội",
          url: "https://hoianheritage.danang.gov.vn/index.php/vi/trao-doi-chuyen-nganh/chuyen-de-nghien-cuu-trao-doi/cao-lau-pho-hoi-1137.html",
          note: "Municipal account of the dish’s history and role in local eating.",
        },
        {
          title: "National Digital Culture Database: cao lầu",
          url: "https://dt.gov.vn/data/cao-lau",
          note: "Documents the noodle preparation and the dish’s characteristic components.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Vietnam",
    countrySlug: "vietnam",
    regionSlug: "hoi-an",
  },
  {
    slug: "ubud-pound-a-paste-before-the-meal",
    field: "taste",
    title: "Pound the spice paste before a Balinese meal",
    place: "Ubud area, Laplapan",
    summary:
      "Pound a scoop of chopped spices until it starts to bind, then taste how the paste changes a dish you help make.",
    kernel:
      "Book the Laplapan session and check which menu is running. At the mortar ask the cook what each portion contributes before starting. Watch how the texture changes under the pestle. When the paste is added to a dish, follow the aroma and the point where the taste changes with heat.",
    rootedness:
      "The Laplapan programme uses a foundational spice paste in several dishes rather than treating each dish as a separate recipe. Local tourism researchers document how cook Puspawati teaches that relationship in the public class.",
    shift: "Recognise what unites dishes that might look unrelated on a menu.",
    humanReturn:
      "Remember how the smell changed between cut ingredients and the cooking pot.",
    responsibility:
      "Confirm allergy needs, any shrimp paste, knife and heat supervision, teaching language and age or access requirements. Visit a working market only with the group and on the confirmed morning programme.",
    evidence:
      "The operator describes the cooking and tasting, the afternoon start and the optional morning sequence. Indonesian tourism research confirms the teaching format. The photograph shows the same preparation from a separate published demonstration.",
    duration: "Reserve a half-day, including the meal and transfer.",
    participation: "Booked public hands-on cooking class with a shared meal.",
    access:
      "Use the Paon Bali booking contact. Confirm the Laplapan meeting point, exact schedule, teaching language and transport. The operator currently lists an afternoon start at 3:30 pm.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.paon-bali.com/",
      sources: [
        {
          title: "Paon Bali: class and booking information",
          url: "https://www.paon-bali.com/",
          note: "Public session details, menu choices and the spice base prepared with the group.",
        },
        {
          title:
            "Jurnal Kepariwisataan Indonesia: Balinese women in gastronomic tourism",
          url: "https://ejournal.kemenpar.go.id/index.php/jki/article/download/1861/136/6414#page=7",
          note: "Research describes teaching about base genep at the Laplapan programme.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Indonesia",
    countrySlug: "indonesia",
    regionSlug: "ubud",
  },
  {
    slug: "ubud-follow-the-campuhan-ridge-between-the-valleys",
    field: "nature",
    title: "Walk the Campuhan ridge between two river valleys",
    place: "Ubud, Campuhan",
    summary:
      "Leave the street for a short ridge walk and use the openings in the trees to work out where the valleys lie on either side.",
    kernel:
      "Take the signed route from Jalan Raya Campuhan. Walk slowly up onto the ridge, then pick one short open stretch where you can look to each side. Stay on the public path and turn back while it is still cool enough to enjoy the return.",
    rootedness:
      "The Campuhan ridge is bounded by the Oos and Cerik river valleys. The public route gives Ubud an outdoor threshold within reach of its central streets.",
    shift:
      "Recognise the relationship between the ridge path and the land you cannot see from town.",
    humanReturn:
      "Pick one turn where the sound of the road gives way to the valley.",
    responsibility:
      "Walk in daylight and turn back if rain, heat, slippery ground or a closure makes the route unsuitable. Keep to the public track and respect paths to homes and places of worship.",
    evidence:
      "Indonesia Travel identifies the route and direction signs. The national weather service provides Ubud forecasts. The photograph is from the actual Campuhan path.",
    duration: "Allow 50 to 80 minutes for a short out-and-back walk.",
    participation:
      "Independent signed public route in suitable daylight and weather.",
    access:
      "Start by the signed Campuhan access near Ibah, off Jalan Raya Ubud. Check entry and any closure at the entrance. The walk does not require entering temples or farmland.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.indonesia.travel/id/id/travel-ideas/adventure/15-destinasi-instagrammable-di-bali-yang-harus-sobat-pesona-kunjungi",
      sources: [
        {
          title: "Indonesia Travel: Campuhan route",
          url: "https://www.indonesia.travel/id/id/travel-ideas/adventure/15-destinasi-instagrammable-di-bali-yang-harus-sobat-pesona-kunjungi",
          note: "Names both rivers and locates the signed route from the town side.",
        },
        {
          title: "Indonesia Travel: Campuhan Ridge Walk visiting context",
          url: "https://www.indonesia.travel/gb/en/travel-ideas/adventure/bikin-budget-tetap-hemat-ini-dia-5-tempat-wisata-gratis-di-bali-untuk-liburan-bareng-keluarga",
          note: "Corroborates the public route from central Ubud.",
        },
        {
          title: "BMKG: Ubud forecast",
          url: "https://www.bmkg.go.id/cuaca/prakiraan-cuaca/51.04.05.1005",
          note: "Provides conditions to check before using the exposed ridge.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Indonesia",
    countrySlug: "indonesia",
    regionSlug: "ubud",
  },
  {
    slug: "las-vegas-find-green-at-red-spring",
    field: "nature",
    title: "Find the spring beneath the sandstone of Calico Basin",
    place: "Las Vegas, Red Spring in Calico Basin",
    summary:
      "Walk a short boardwalk and look for the narrow line where bare red sandstone gives way to a spring-fed meadow.",
    kernel:
      "Start at Red Spring Picnic Area and follow the boardwalk loop. Look for the changes in shade and vegetation as you approach the wet ground. Read the site sign about the spring. From the boardwalk, identify the dry rock above rather than stepping onto the marsh.",
    rootedness:
      "Red Spring feeds wet ground and ash trees tucked beneath the Calico Hills on the edge of the Las Vegas Valley. The boardwalk protects the soil and plant life around that transition.",
    shift:
      "See how quickly a desert habitat can change along one path when water reaches the surface.",
    humanReturn:
      "Remember one edge where the plants told you more about the water than the view from the car did.",
    responsibility:
      "Stay on the boardwalk and do not enter the spring, approach wildlife or pick plants. Check the weather, bring water and skip the exposed path during extreme heat or thunderstorms.",
    evidence:
      "The Bureau of Land Management maps the loop, accessible route and public entrance. The photograph shows Calico Basin’s sandstone from above. It shows the wider basin around Red Spring rather than the boardwalk itself.",
    duration:
      "Allow 35 to 55 minutes onsite, plus a separate road trip from the city.",
    participation:
      "Independent public boardwalk when the picnic area gate is open.",
    access:
      "Drive west on State Route 159 and take Calico Basin Road to Red Spring. The boardwalk entrance is separate from the timed Scenic Drive. Check the gate schedule, parking and closures before leaving.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.blm.gov/programs/national-conservation-lands/nevada/red-rock-canyon-national-conservation-area/planning-your-visit",
      sources: [
        {
          title: "Bureau of Land Management: Red Rock Canyon visit planning",
          url: "https://www.blm.gov/programs/national-conservation-lands/nevada/red-rock-canyon-national-conservation-area/planning-your-visit",
          note: "Defines the separate Red Spring access, its short boardwalk, facilities and natural features.",
        },
        {
          title: "Bureau of Land Management: 2026 visitor guide",
          url: "https://edit.blm.gov/sites/default/files/docs/2026-01/RRCKeystone_Jan2026.pdf#page=1",
          note: "Maps the separate approach and gives seasonal opening times and weather guidance.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "las-vegas",
  },
  {
    slug: "las-vegas-follow-a-quiet-phrase-at-reynolds-hall",
    field: "gather",
    title: "Follow a quiet orchestral phrase in Reynolds Hall",
    place: "Las Vegas, Symphony Park",
    summary:
      "Pick one short musical line in a Las Vegas Philharmonic concert and listen for where it reappears in another section.",
    kernel:
      "Choose a programmed orchestral performance in Reynolds Hall and read the repertoire before booking. Take one phrase as a starting point. Notice when it passes from one part of the stage to another and how a quieter sound sits against the whole ensemble.",
    rootedness:
      "Reynolds Hall houses the Las Vegas Philharmonic in Symphony Park. The building gives the city a recurring local programme for orchestral listening, and its balconies make the shape of the room visible from many seats.",
    shift:
      "Look at the room as a place for attentive listening and the orchestra as a group passing ideas between players.",
    humanReturn: "Remember one phrase and the section that answered it.",
    responsibility:
      "Check access sightlines, late seating, age rules and caption or hearing services for the chosen programme. Follow the venue’s performance photography policy.",
    evidence:
      "The Smith Center publishes the Philharmonic programme and the hall layout. Local reporting documents the orchestra’s use of the room. The photograph shows the actual auditorium, empty before a performance.",
    duration:
      "Allow an evening or matinee slot. Check the event’s running time and arrival instructions.",
    participation: "Ticketed public orchestral performance.",
    access:
      "Choose a confirmed Las Vegas Philharmonic date in Reynolds Hall from the Smith Center. The free architectural tour and other venues at the centre are separate.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://thesmithcenter.com/tickets/las-vegas-philharmonic/",
      sources: [
        {
          title: "The Smith Center: Las Vegas Philharmonic",
          url: "https://thesmithcenter.com/tickets/las-vegas-philharmonic/",
          note: "Current concert listing and tickets for the resident orchestra.",
        },
        {
          title: "The Smith Center: Reynolds Hall",
          url: "https://thesmithcenter.com/tickets/reynolds-hall/",
          note: "Identifies the venue, balconies and stage and provides a view of the auditorium.",
        },
        {
          title:
            "FOX5 Las Vegas: the Philharmonic in rehearsal and performance",
          url: "https://www.fox5vegas.com/2026/10/27/las-vegas-philharmonic-announces-holiday-concerts-with-handels-messiah-very-vegas-christmas/",
          note: "Recent reporting on the orchestra’s public programme in Reynolds Hall.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "las-vegas",
  },
  {
    slug: "sacred-valley-read-the-rings-at-moray",
    field: "witness",
    title: "Read the changes of level at Moray",
    place: "Maras district, Parque Arqueológico de Moray",
    summary:
      "From a signed viewpoint, follow the concentric walls in order and see how the builders used a natural hollow.",
    kernel:
      "Start at the public viewpoint and pick two levels, one just below you and one farther down. Look across the rings to where a terrace changes height or width. Read the site interpretation or ask an accredited guide how the proposed agricultural uses relate to the shape. Give yourself another perspective from a permitted point.",
    rootedness:
      "Moray’s terraces use several hollows in the high ground above Maras. The architecture is visible from the edge. Proposed agricultural functions appear in heritage interpretation and are more specific than the stonework alone can establish.",
    shift:
      "Notice the difference between what the shape shows you and what the interpretation helps explain.",
    humanReturn:
      "Remember one connection between the broader landscape and the work of shaping each level.",
    responsibility:
      "The site is at over 3,500 metres. Pace yourself, follow the permitted visitor circuit and do not descend onto closed terraces. Use the entrance viewpoint if the longer loop or altitude makes walking unsuitable.",
    evidence:
      "The Cusco cultural authority describes the site, access and layout. COSITUC identifies the ticket. The photograph shows the actual terraces, taken from above.",
    duration:
      "Allow about an hour onsite, with additional time for transfers and breaks.",
    participation:
      "Public archaeological visit from the managed route and viewpoints.",
    access:
      "Check the Cusco cultural authority for current access and pay for the appropriate Boleto Turístico through COSITUC or the listed ticket point. Confirm seasonal hours and road conditions before travelling.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.culturacusco.gob.pe/parques/moray/",
      sources: [
        {
          title: "Dirección Desconcentrada de Cultura de Cusco: Moray",
          url: "https://www.culturacusco.gob.pe/parques/moray/",
          note: "Site description, access route, location and visitor information.",
        },
        {
          title: "COSITUC: Boleto Turístico del Cusco",
          url: "https://cosituc.gob.pe/tarifario-2/",
          note: "Lists Moray on the partial Sacred Valley circuit as well as the full ticket.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Peru",
    countrySlug: "peru",
    regionSlug: "sacred-valley",
  },
  {
    slug: "sacred-valley-follow-brine-into-the-maras-pans",
    field: "work",
    title: "Follow the route of brine through the Maras salt pans",
    place: "Maras district, Salineras de Maras",
    summary:
      "From the visitors’ path, trace how narrow channels carry water into shallow pans and see where drying leaves a different surface.",
    kernel:
      "Use the public lookout route and find the small channel feeding a group of pans. Compare one filled surface with one where a crust shows. Ask at the visitor area how a pan is worked and how the work changes in the wet season. Stay on the signed visitor route.",
    rootedness:
      "The salt pans are worked by local families, with cooperation between Maras and Pichingoto. Each small pan belongs to a much larger shared water system.",
    shift:
      "See a landscape organised around the movement of brine and the patient work of evaporating it.",
    humanReturn:
      "Remember one channel and the small changes that turned it into several distinct surfaces.",
    responsibility:
      "The pools and dividing walls are working areas. Use public paths and railings and avoid salt collecting or photographing workers closely without asking. Wet weather affects what work can be seen.",
    evidence:
      "Peru’s tourism inventory documents the site, access and community use. Independent reporting describes harvesting and seasonal changes. The photograph records a worker at the actual pans and does not promise a harvest during a visit.",
    duration:
      "Allow 45 to 60 minutes from the visitor entrance and longer for the drive back out.",
    participation:
      "Public observation from signed visitor viewpoints. Ordinary arrival is separate from any private work access.",
    access:
      "Use the road from Maras and confirm latest entry timing and payment with the ticket point. The salt pans have a separate admission from the archaeological park ticket.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=1813",
      sources: [
        {
          title: "MINCETUR: Salineras de Maras inventory",
          url: "https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=1813",
          note: "Identifies the public road route and documents the brine, pans and customary production arrangements.",
        },
        {
          title: "Associated Press: harvesting at Maras",
          url: "https://apnews.com/article/56bf87bc07e62ecee0f5b64eb4b21e2e",
          note: "Reports how local salt workers use the pans and how rainfall changes production.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Peru",
    countrySlug: "peru",
    regionSlug: "sacred-valley",
  },
  {
    slug: "xochimilco-find-the-birds-at-the-reed-edge",
    field: "nature",
    title: "Watch the waterbirds at the reed edge in Xochimilco",
    place: "Xochimilco, Parque Ecológico",
    summary:
      "Pause where open water meets the reeds and watch which birds stay in cover and which risk the middle.",
    kernel:
      "Take the signed visitor trail to a quiet stretch of lake. Wait at a clear viewing point and look between the reed bases before scanning the open water. Try following one bird for a few minutes. Some feed out in the open while others keep returning to the same strip of cover.",
    rootedness:
      "The park preserves part of the wetland system south of the city. Resident and migratory birds use different parts of its shallow water and vegetation. The garden market across the road puts those wetland edges in the context of everyday life.",
    shift: "Learn to read the edge of a lake as several places at once.",
    humanReturn:
      "Look at the vegetation beside the next stretch of urban water you pass.",
    responsibility:
      "Watch from the trail. Keep food away from birds. Never call, follow or lure them for a photograph. After a storm or a city air-quality alert, check current conditions for outdoor visits.",
    evidence:
      "The city’s environment department documents the habitat, public paths and visitor rules. Its November notice separately closes the Flor de Chinampa museum for works. The photo shows one of the park lakes.",
    duration:
      "Allow 60 to 90 minutes from the entrance, with time at one or two viewing points.",
    participation:
      "Free public outdoor visit on open paths. No wildlife encounter is promised.",
    access:
      "Use the entrance on Periférico Oriente. The park usually opens Tuesday to Sunday. The city has published different hours on different pages, so plan for mid-morning and check current notices before setting out.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://proyectos.sedema.cdmx.gob.mx/anp/assets/pages/reglas.php",
      sources: [
        {
          title: "Mexico City environment department: protected-area access",
          url: "https://proyectos.sedema.cdmx.gob.mx/anp/assets/pages/reglas.php",
          note: "Public access days and rules for the park. Check current notices for precise hours.",
        },
        {
          title: "Mexico City protected-area profile",
          url: "https://proyectos.sedema.cdmx.gob.mx/anp/assets/pages/ejidosX.php",
          note: "Describes the wetland environment and places for public walking and bird observation.",
        },
        {
          title: "November 2026 notice: visitor-centre works",
          url: "https://www.sedema.cdmx.gob.mx/comunicacion/nota/inicia-sedema-trabajos-de-acondicionamiento-del-primer-centro-de-visitantes-en-el-parque-ecologico-de-xochimilco",
          note: "Announces the temporary closure of the Flor de Chinampa museum while it is converted into a visitor centre.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Mexico",
    countrySlug: "mexico",
    regionSlug: "xochimilco",
  },
  {
    slug: "xochimilco-ask-what-grows-in-the-shade",
    field: "nature",
    title: "Ask what grows in the shade at Cuemanco plant market",
    place: "Xochimilco, Mercado de Plantas y Flores de Cuemanco",
    summary:
      "Walk from the stalls for dry patios to the stalls for shade and hear what sellers tell people about keeping their plants alive.",
    kernel:
      "Start with something you recognise at Cuemanco. Follow the lanes until you see it beside plants sold for quite different light or moisture. If a seller has time, ask where that plant was grown and what they would tell someone taking it home. A short conversation can explain the arrangement better than a long inventory.",
    rootedness:
      "Cuemanco brings greenhouse production and plant care into a public market near the old growing landscape. Plants sold there come from different places. Sellers can help distinguish local production from a species that happens to be displayed in Xochimilco.",
    shift: "Read the market by growing conditions rather than by colour alone.",
    humanReturn: "Take home a care tip or a name to look up.",
    responsibility:
      "Ask before photographing people or working stalls. Avoid moving live plants or soil across borders without checking import rules.",
    evidence:
      "The city lists the market, sales of live plants and greenhouse products, and regular hours. The authorised photograph shows plants actually displayed in Cuemanco. A seller’s time and language depend on the visit.",
    duration:
      "Allow 45 to 90 minutes for several aisles and a conversation if the shop is quiet.",
    participation:
      "Walk-up market visit. Browsing is sufficient and purchases are optional.",
    access:
      "Find the market on Canal Nacional 2000. The city lists daily hours from 8:00 to 16:00. Use a marked crossing or arrange a short ride from the ecological park.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://mexicocity.cdmx.gob.mx/venues/cuemanco-plants-and-flowers-market/?lang=en",
      sources: [
        {
          title: "Mexico City visitor office: Cuemanco plant and flower market",
          url: "https://mexicocity.cdmx.gob.mx/venues/cuemanco-plants-and-flowers-market/?lang=en",
          note: "Records live-plant sales, address, opening hours and the access relationship to the ecological park.",
        },
        {
          title: "Mexico City environment department: Ejidos de Xochimilco",
          url: "https://proyectos.sedema.cdmx.gob.mx/anp/assets/pages/ejidosX.php",
          note: "Locates the plant market within the wider protected landscape.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Mexico",
    countrySlug: "mexico",
    regionSlug: "xochimilco",
  },
  {
    slug: "xochimilco-open-a-tlapique-at-the-market",
    field: "taste",
    title: "Open a fish tlapique at the Xochimilco market",
    place: "Xochimilco, Mercado de Xochimilco",
    summary:
      "Unwrap the hot husk at the market and taste the fish and herbs that cooked inside it.",
    kernel:
      "Ask at the cooked-food stalls if there is a fish tlapique today. Let the parcel cool briefly and open it out on the plate. Smell the herbs before you take a bite. If the cook has time, ask what they put inside the husk and what part of the preparation they do before it reaches the heat.",
    rootedness:
      "The borough traces its cooking to food grown and worked around the lakes. The corn husk gives a dish of fish and herbs a form familiar from other preparations while changing how the juices collect inside.",
    shift:
      "Learn what the wrapper does to the cooking as well as what it does to the serving.",
    humanReturn:
      "Notice when a leaf or husk on a plate is doing work you cannot see at first.",
    responsibility:
      "Check ingredients before ordering if you have an allergy and ask about fish bones. Vendors may cook only a small batch.",
    evidence:
      "The city’s local food guide identifies tlapique in this market. The borough documents the ingredients and method. The credited image shows an actual fish parcel at the market without making a claim about a present-day stall.",
    duration:
      "Allow 45 to 60 minutes including time to find the dish. Aim for late morning or lunch.",
    participation: "Walk-up market meal as availability permits.",
    access:
      "Use Mercado de Xochimilco in the borough centre. Ask for tlapique de pescado at the cooked-food stalls. If no one has it that day, ask what was wrapped or cooked there that morning.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl:
        "https://mexicocity.cdmx.gob.mx/e/delicias-chilangas/xochimilco-manjares-lacustres/",
      sources: [
        {
          title: "Mexico City visitor office: Manjares lacustres",
          url: "https://mexicocity.cdmx.gob.mx/e/delicias-chilangas/xochimilco-manjares-lacustres/",
          note: "Identifies traditional wrapped tlapique and specifically names Mercado de Xochimilco.",
        },
        {
          title: "Alcaldía Xochimilco: Tradición y sabor",
          url: "https://www.xochimilco.cdmx.gob.mx/que-comer/",
          note: "Documents local produce and customary dishes of the lake area.",
        },
        {
          title: "Mexico City visitor office: Mercado de Xochimilco",
          url: "https://mexicocity.cdmx.gob.mx/venues/mercado-xochimilco/?lang=en",
          note: "Market address and neighbourhood context.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Mexico",
    countrySlug: "mexico",
    regionSlug: "xochimilco",
  },
  {
    slug: "swakopmund-trace-the-wagon-out-of-the-port",
    field: "witness",
    title: "Read the load on an ox wagon at Swakopmund Museum",
    place: "Swakopmund, Swakopmund Museum at the Mole",
    summary:
      "Look down the length of an ox wagon and work out what a long journey away from this harbour meant for the people moving a load.",
    kernel:
      "In the museum at the Mole, start with the big transport objects. Look at where the wagon carries its weight, where a person would sit or walk, and how the cover fits the load. Ask museum staff if they can point you to the labels that place it in a period, route and community. Read the nearby objects before returning to the waterfront.",
    rootedness:
      "This coastline only explains part of Swakopmund’s history. The museum’s transport collection shows how people and goods moved inland and how different histories survive through selected objects and written labels.",
    shift:
      "Look at the same wagon first as a way to move and then as a trace of who was doing the work.",
    humanReturn:
      "From the seafront, imagine which goods once had to continue over land and who moved them.",
    responsibility:
      "The gallery presents more than one historical perspective. Give the objects and their sourcing room. Confirm current access needs with the museum and ask before photographing.",
    evidence:
      "The Scientific Society documents the transport exhibits, opening hours and guided options. The photograph shows the transport hall and an actual covered wagon.",
    duration:
      "Allow an hour for this part of the museum and longer if you book a guided visit.",
    participation:
      "Self-guided admission. A guided visit or signed interpretation can be arranged separately where available.",
    access:
      "Enter facing the sea at the Mole. The society regularly lists 10:00 to 17:00 daily. It asks for several days’ notice for a Namibian Sign Language guide.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://sciswk.com/public/swakopmund_museum",
      sources: [
        {
          title:
            "Scientific Society Swakopmund: museum hours and visitor information",
          url: "https://sciswk.com/public/swakopmund_museum",
          note: "Opening hours, location, accessibility and guided visit arrangements.",
        },
        {
          title: "Museums Association of Namibia: coastal museums",
          url: "https://www.museums.com.na/museums/coast",
          note: "Lists the institution and describes its historical and technical collections.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Namibia",
    countrySlug: "namibia",
    regionSlug: "swakopmund",
  },
  {
    slug: "swakopmund-taste-kabeljou-at-the-jetty",
    field: "taste",
    title: "Taste kabeljou at the foot of the old jetty",
    place: "Swakopmund, A. Schad Promenade",
    summary:
      "Walk to the place where the pier meets the shore, then see how a coastal kitchen prepares one of Namibia’s line fish.",
    kernel:
      "Book a table at The Tug near the shore end of the jetty and arrive with time to see the sea from the promenade. Ask if kabeljou is available and whether it can be grilled on the coals. Try a bite before adding sauce. On the way out see if you can recognise the wheelhouse incorporated into the building.",
    rootedness:
      "Kabeljou, also called kob, belongs to the Namibian coastal fishery. The Tug puts that fish in a dining room built around the wheelhouse of the Danie Hugo, a reminder that the shoreline has been a place of work as well as a view.",
    shift:
      "See a fish on a menu in the context of a real coast and a place that once worked on the water.",
    humanReturn:
      "Ask what else is available from the coast if kabeljou is sold out.",
    responsibility:
      "Fish may contain bones. Ask about allergies and sourcing as needed. Stay on open public paths by the jetty and keep back from rough water.",
    evidence:
      "The current menu identifies the fish, cooking option and conditional supply. A municipal document places the restaurant immediately beside the jetty. The credited photograph is the jetty on this shoreline.",
    duration: "Allow 75 to 90 minutes for dinner plus time on the promenade.",
    participation:
      "Public restaurant service. Advance table reservation recommended.",
    access:
      "Use The Tug’s direct reservation link. The restaurant usually opens in the evening, with Sunday and festive lunch exceptions. Confirm timing and ask about today’s fish when you book.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://www.the-tug.com/",
      sources: [
        {
          title: "The Tug: bookings and current operating hours",
          url: "https://www.the-tug.com/",
          note: "Direct reservation route, exact address and operating hours.",
        },
        {
          title: "The Tug seafood menu",
          url: "https://www.the-tug.com/menu/MENU.pdf#page=6",
          note: "Names kabeljou, the optional coals preparation and conditional availability.",
        },
        {
          title: "Council of Swakopmund: waterfront meeting agenda",
          url: "https://swakopmun.com/uploads/files/i1n34dkgz7elwh6.pdf#page=67",
          note: "Separately shows the public coastline between the restaurant and the jetty.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Namibia",
    countrySlug: "namibia",
    regionSlug: "swakopmund",
  },
  {
    slug: "modena-compare-engines-in-the-old-workshop",
    field: "work",
    title: "Compare Ferrari engines in the old Modena workshop",
    place: "Modena, Museo Enzo Ferrari",
    summary:
      "Look at two engines side by side and trace the difference in how they fit together.",
    kernel:
      "Go into the restored workshop beside the main gallery. Compare two engine assemblies and use their labels to identify their layouts and intended uses. Follow the path from an air intake to the cylinders with your eye. The part that would be hidden under a car’s body is the centre of this visit.",
    rootedness:
      "The historic space was the workshop of Enzo Ferrari’s father. Placing engines in that space puts years of mechanical choices inside the city where the story began.",
    shift: "Match a visible part to a problem a designer had to solve.",
    humanReturn:
      "When you return to the car gallery, look at how the shape leaves space for work going on beneath it.",
    responsibility:
      "Stay behind the display lines. The public ticket covers the museum in Modena. Factory tours, simulator sessions and seats in vehicles have separate terms.",
    evidence:
      "The Ministry of Culture describes the site and VisitModena lists admission. The credited photograph records engines in this workshop in 2019. Displays can rotate.",
    duration: "Allow 75 to 90 minutes including time in both museum buildings.",
    participation: "Self-guided admission to the Modena museum.",
    access:
      "Choose the Modena museum on Via Paolo Ferrari 85. Check current opening hours and coverage of the workshop on the day before you book.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.visitmodena.it/en/activities/ferrari-museums-tickets",
      sources: [
        {
          title: "VisitModena: Ferrari museums tickets and hours",
          url: "https://www.visitmodena.it/en/activities/ferrari-museums-tickets",
          note: "Current Modena access, hours, last entry, tickets and barrier-free ground-floor route.",
        },
        {
          title: "Italian Ministry of Culture: Museo Casa Enzo Ferrari",
          url: "https://cultura.gov.it/luogo/museo-casa-enzo-ferrari",
          note: "Official identity, address and the relationship between the site and Ferrari history.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "modena",
  },
  {
    slug: "modena-compare-fresh-pasta-at-albinelli",
    field: "taste",
    title: "Compare filled pasta at Modena’s Albinelli market",
    place: "Modena, Mercato Albinelli",
    summary:
      "Compare the size and fold of fresh pasta at the counters and find out which kind belongs in a bowl of broth.",
    kernel:
      "Visit the pasta stalls while the market is busy with shopping. Pick out the smallest filled shape and one larger one, then ask what the fillings and serving styles are. If you want to try some for lunch, look at the day’s menu at a cooked-food counter and ask which filled pasta they can serve.",
    rootedness:
      "Modena’s covered market brings together specialists who sell pasta for home cooking and counters that feed people on the spot. A small tortellino and larger shapes sit next to each other without doing the same job.",
    shift:
      "Learn to look at the seam in a pasta shape before you ask about the filling.",
    humanReturn:
      "Use the name of the shape you liked when you see it on a menu later.",
    responsibility:
      "Confirm filling, stock, dairy and gluten before ordering. Ask before photographing people at work and let shopping queues move.",
    evidence:
      "The market consortium lists fresh pasta specialists and operating food counters. The documented photograph shows actual pasta at Albinelli. Cooked preparations vary.",
    duration: "Allow 45 to 75 minutes, including an early lunch if desired.",
    participation: "Walk-up market and optional meal, purchased separately.",
    access:
      "Start at the Via Albinelli entrance during daytime market trading. Check the market hours and the restaurant opening pattern separately.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://mercatoalbinelli.it/",
      sources: [
        {
          title: "Mercato Albinelli: stalls, restaurants and current hours",
          url: "https://mercatoalbinelli.it/",
          note: "Current hours and the selection of fresh pasta and daytime dining.",
        },
        {
          title: "Mercato Albinelli: vendor directory",
          url: "https://mercatoalbinelli.it/cerca/",
          note: "Identifies fresh pasta specialists and current prepared-food counters.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "modena",
  },
  {
    slug: "parma-read-the-wood-and-depth-at-farnese",
    field: "witness",
    title: "Read the wooden theatre inside Parma’s Pilotta",
    place: "Parma, Teatro Farnese in the Pilotta",
    summary:
      "Stand inside the curve of the benches and see what timber made possible in a former armoury.",
    kernel:
      "At the Teatro Farnese stop at the public viewing point and follow the rise of the seating with your eye. Find where the proscenium pulls attention away from the length of the room. When the theatre galleries are open, look underneath the steps to see how that large curve is supported.",
    rootedness:
      "The Farnese court put this theatre inside the Pilotta with lightweight materials including timber and painted plaster. Its present form also tells a story of wartime damage and reconstruction.",
    shift:
      "Look past the ornament and see the physical decisions that made the spectacle work.",
    humanReturn:
      "Compare a public opera auditorium and its fixed boxes later in the day.",
    responsibility:
      "Some sections open on different hours. Follow the current route and museum guidance for access, photography and any works.",
    evidence:
      "The state museum describes the theatre, materials and former armoury. The photograph shows the rebuilt theatre seating from inside the room.",
    duration:
      "Allow 45 to 75 minutes for the theatre and any open spaces beneath it.",
    participation: "Self-guided admission as part of the Pilotta museum route.",
    access:
      "Enter through the Pilotta complex. Check the museum’s current hours and the guaranteed sections before buying your ticket.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://complessopilotta.it/orari/",
      sources: [
        {
          title: "Pilotta: current visiting hours and guaranteed routes",
          url: "https://complessopilotta.it/orari/",
          note: "Separates the opening hours and current access of the various rooms.",
        },
        {
          title: "Pilotta: Farnese Theatre",
          url: "https://complessopilotta.it/en/the-farnese-theatre/",
          note: "Explains the court’s commission, the original materials and the theatre’s reconstruction.",
        },
        {
          title: "Pilotta: the Theatre Gallery",
          url: "https://complessopilotta.it/en/the-farnese-theatre/theatre-gallery-the-invention-of-the-theatre/",
          note: "Describes the theatre in the armoury and related visitor interpretation.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "parma",
  },
  {
    slug: "parma-read-the-boxes-at-teatro-regio",
    field: "witness",
    title: "Read the opera boxes from the floor of Parma’s Regio",
    place: "Parma, Teatro Regio",
    summary:
      "Take the theatre’s short tour and see how a room for opera organises the audience around the stage.",
    kernel:
      "Join the daytime visit and compare the width of the foyer with the height of the auditorium. Look at where the boxes face the stage and where they also face one another. Ask the guide which parts date from the original theatre and which changed. Finish in the Ridotto when it forms part of the route.",
    rootedness:
      "The Teatro Regio belongs to Parma’s public opera life. The boxes give you a clear way to see the auditorium as a social room as well as a space for listening.",
    shift: "Notice where the audience itself is in the line of sight.",
    humanReturn:
      "If you return for music, pick a seat using what you now understand about the room.",
    responsibility:
      "Public tours can move or be suspended for rehearsals. Check directly and follow the guide on access and photographs.",
    evidence:
      "The theatre lists the three tour spaces, language, duration and access. The named photograph is the auditorium of the Teatro Regio in Parma.",
    duration:
      "The public tour lasts about 30 minutes. Leave additional time for ticketing and gathering.",
    participation:
      "Guided daytime visit in Italian or English, with a separate ticket for any performance.",
    access:
      "Check the live calendar at Teatro Regio on Strada Garibaldi for the day’s visit times, exceptions and current access.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://teatroregioparma.it/en/visit-us/guided-tours/",
      sources: [
        {
          title: "Teatro Regio di Parma: guided tours",
          url: "https://teatroregioparma.it/en/visit-us/guided-tours/",
          note: "The route, languages, timing, access, prices and rehearsal exceptions.",
        },
        {
          title: "Teatro Regio di Parma: public venue information",
          url: "https://teatroregioparma.it/vivi-il-regio/il-tuo-evento-al-regio/",
          note: "The foundation describes the spaces and their historical interiors.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "parma",
  },
  {
    slug: "girona-follow-light-into-a-moving-picture",
    field: "witness",
    title: "Follow light into a moving picture at Girona’s Cinema Museum",
    place: "Girona, Museu del Cinema",
    summary:
      "Start with a silhouette and follow the museum’s devices through to an image that moves on a screen.",
    kernel:
      "Find Sortint de les ombres, the section on shadow theatre. Look at where the light and figure would have to sit for someone to see a silhouette. Follow that relationship through one magic lantern and one early projection device. Try a visitor device when it is marked for handling and ask the museum staff if you want to understand what moves.",
    rootedness:
      "The Museu del Cinema grew out of the Catalan collector Tomàs Mallol’s study of moving images. The visit brings together distinct uses of projected light from different times and places.",
    shift:
      "Notice which part of the illusion lives in the device and which part your eyes assemble.",
    humanReturn:
      "Spot a version of that simple arrangement in a screen or window after you leave.",
    responsibility:
      "Some displays are dark by design. Use the museum’s accessible visitor guide if low light, labels or audio are an access concern. Only handle devices marked for public use.",
    evidence:
      "The museum publishes the sequence and the public admission hours. The Generalitat documents the collection’s origin. The licensed image shows the museum’s projection collection.",
    duration: "Allow 60 to 90 minutes for part of the permanent route.",
    participation:
      "Walk-up museum admission. Published guided tours are separate.",
    access:
      "Use the museum on Carrer de la Sèquia. Outside July and August it usually closes Monday, with shorter Sunday hours and holiday exceptions. Last admission is 45 minutes before close.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://museudelcinema.girona.cat/cat/museu_info.php",
      sources: [
        {
          title: "Museu del Cinema: visiting hours and tickets",
          url: "https://museudelcinema.girona.cat/cat/museu_info.php",
          note: "Seasonal hours, admission, exceptions and last entry.",
        },
        {
          title: "Museu del Cinema: permanent exhibition",
          url: "https://museudelcinema.girona.cat/cat/museu_exposicio.php?codi=1",
          note: "Names the shadow theatre, lanterns and moving-image sections.",
        },
        {
          title: "Generalitat de Catalunya: Museu del Cinema collection",
          url: "https://patrimoni.gencat.cat/es/coleccion/museo-del-cine",
          note: "Identifies Tomàs Mallol’s collection and the museum’s public role.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Spain",
    countrySlug: "spain",
    regionSlug: "girona",
  },
  {
    slug: "girona-follow-water-through-the-hortes",
    field: "move",
    title: "Follow an irrigation channel through Girona’s hortes",
    place: "Girona and Salt, Hortes de Santa Eugènia",
    summary:
      "Work out where the water goes on a short loop through the growing plots beyond the city streets.",
    kernel:
      "Take the signed municipal route from the southeast edge of the Hortes de Santa Eugènia. Follow Rec Traient towards Rec Monar and the old public washhouse. Notice where the channels run beside fields and where the route joins the Carrilet. Use the wetland stretch back or take the shorter return if the paths are wet.",
    rootedness:
      "Market gardens on Girona’s western edge were shaped by irrigation and small plots. Local growers still work here. The free walking route makes the agricultural edge understandable from shared paths.",
    shift: "Read the position of a garden by the water it can receive.",
    humanReturn:
      "Find an ordinary gap between a city’s housing and the land that has fed it.",
    responsibility:
      "Stay on marked paths. Plots are working ground. Watch for cyclists on the shared greenway and turn back if a path is flooded or closed.",
    evidence:
      "Girona publishes the route, maps the channels and describes current improvements. The licensed photograph shows the wetland margin at the start of the actual greenway.",
    duration:
      "Allow 60 to 90 minutes at walking pace for the shorter municipal loop.",
    participation: "Free public self-guided walking route.",
    access:
      "Use the town’s Hortes map and start in daylight. Check signs by the canals after heavy rain. Use the marked bypass if current work blocks the path.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://web.girona.cat/sostur/hortes/itinerari",
      sources: [
        {
          title: "Girona city: Hortes de Santa Eugènia and Deveses de Salt",
          url: "https://web.girona.cat/sostur/hortes/itinerari",
          note: "Municipal route descriptions and maps for the gardens and the River Ter.",
        },
        {
          title: "Girona city: map of the Hortes loop",
          url: "https://web.girona.cat/documents/d/guest/cat_ruta-les-hortesweb#page=1",
          note: "Names both irrigation channels, the washhouse, the Carrilet and wetland sections.",
        },
        {
          title: "Girona: public paths around the gardens",
          url: "https://web.girona.cat/animals/gossos/itineraris",
          note: "Shows signed public tracks bordering the protected area.",
        },
        {
          title: "Girona city: improvements to the greenway",
          url: "https://web.girona.cat/sostur/noticies/-/asset_publisher/4LWmN1UNNpBZ/content/l-ajuntament-finalitza-les-obres-de-millora-dels-trams-de-la-via-verda-situats-a-les-hortes-de-santa-eug%C3%A8nia-i-al-barri-de-sant-pon%C3%A7",
          note: "Documents completed improvements at the hortes and in the neighbouring Sant Ponç section.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Spain",
    countrySlug: "spain",
    regionSlug: "girona",
  },
  {
    slug: "sinj-follow-a-clay-pipe-back-to-grad",
    field: "witness",
    title: "Follow a clay object back to the fortress above Sinj",
    place: "Sinj, Muzej Cetinske krajine",
    summary:
      "Compare the marks on small clay finds from Grad and ask what they can tell us about the people using the fortress.",
    kernel:
      "Start at the Museum of the Cetina Region on Andrije Kačića Miošića. Ask which finds from Grad are on display. Look closely at the openings and marked surfaces of the clay pipes if they are visible that day. Compare them with another object whose material took a different journey into town.",
    rootedness:
      "Excavations at Grad recovered clay objects attributed to several places and traditions. The museum’s published collection makes the old fortress legible through ordinary things that people brought, made and left behind.",
    shift:
      "Read the hill above Sinj as a place where people lived and worked over time.",
    humanReturn:
      "Look again at the paths and openings when you walk up to the fortress.",
    responsibility:
      "The museum owns objects that may be in storage. Confirm display and access if a specific fragment matters. Follow museum photography guidance.",
    evidence:
      "The museum documents the Grad finds and the composition of its collections. Its official photograph shows objects from the clay-pipe collection.",
    duration:
      "Allow 45 to 75 minutes. Guided visits can be arranged separately where offered.",
    participation: "Public museum admission, with no collection handling.",
    access:
      "At Andrije Kačića Miošića 5, visitor hours are usually 08:30–15:30 weekdays and 09:00–13:00 Saturday. For Sunday, the museum asks for advance arrangement.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://mck-sinj.hr/kontakt/",
      sources: [
        {
          title: "Muzej Cetinske krajine: address and opening hours",
          url: "https://mck-sinj.hr/kontakt/",
          note: "Public visitor hours and location.",
        },
        {
          title: "Muzej Cetinske krajine: departments and collections",
          url: "https://mck-sinj.hr/odjeli/",
          note: "The collection account identifies the clay pipes, dates and excavation site.",
        },
        {
          title: "City of Sinj: public museums",
          url: "https://www.sinj.hr/gradske-javne-ustanove/",
          note: "Provides the local museum’s role and public collection context.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Croatia",
    countrySlug: "croatia",
    regionSlug: "sinj",
  },
  {
    slug: "sinj-see-the-cetina-plain-from-grad",
    field: "move",
    title: "Climb to Grad and look across the Cetina plain",
    place: "Sinj, Tvrđava Grad",
    summary:
      "Follow the public hill path from Sinj and look for the way the houses run down from the old walls towards the plain.",
    kernel:
      "From the lower end of the marked path, take the rise past the stations towards the old fortress called Grad. Pause outside the walls and follow the outline of the town and the plain. Save time to descend on the same waymarked route before daylight goes.",
    rootedness:
      "The old stronghold and the town grew around different elevations. The initiative to maintain the path makes it an ordinary public walk as well as a route people use for pilgrimage.",
    shift:
      "See where daily movement shifts from the slope to the flatter land around Sinj.",
    humanReturn: "Look for the hill again once you reach the centre.",
    responsibility:
      "Wear shoes with grip. Keep out of closed construction areas and away from unsupported wall edges. Give worshippers and processions space.",
    evidence:
      "The local and county tourist boards document Grad and the route from the town. The photograph shows the actual view from Stari Grad over Sinj.",
    duration: "Allow 60 to 90 minutes from the centre, with stops and descent.",
    participation: "Self-guided daylight walk on the marked public route.",
    access:
      "Follow the route for Tvrđava Grad, distinct from Kamičak. Check local notices if the ground is wet or parts of the site are temporarily closed.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.visitsinj.hr/hr/sto-vidjeti/znamenitosti/tvrdjava-grad",
      sources: [
        {
          title: "Visit Sinj: Tvrđava Grad",
          url: "https://www.visitsinj.hr/hr/sto-vidjeti/znamenitosti/tvrdjava-grad",
          note: "Locates the fortress and the public climb along the stations.",
        },
        {
          title: "Split-Dalmatia County Tourist Board: Fortress Grad",
          url: "https://www.dalmatia.hr/activities/tvrdava-grad/",
          note: "Regional confirmation of the site and relationship to settlement below it.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Croatia",
    countrySlug: "croatia",
    regionSlug: "sinj",
  },
  {
    slug: "asuncion-fit-an-old-house-into-a-changing-city",
    field: "witness",
    title: "Fit an old Asunción house into a changing city",
    place: "Asunción, Casa Viola and Manzana de la Rivera",
    summary:
      "Put the rooms of a surviving eighteenth-century house beside the maps and objects that explain a changing city.",
    kernel:
      "Start at Casa Viola inside the restored block. Choose a map or photograph of the old centre and look for a street you used that day. Step into the public courtyards afterwards and compare how light and circulation change between adjacent houses.",
    rootedness:
      "Casa Viola houses the municipal Museo Memoria de la Ciudad. The Manzana de la Rivera joins houses from different periods in a block that makes urban change visible in building scale.",
    shift:
      "Match a street plan to the experience of walking through a neighbourhood.",
    humanReturn:
      "Pick another building that looks older than the street pattern around it.",
    responsibility:
      "Follow current public opening and access signs. Exhibits can change and not all doors in the complex are public.",
    evidence:
      "The city describes the museum, its collection and the historic houses. Recent local coverage lists public access. The licensed image shows the actual Manzana de la Rivera interiors.",
    duration: "Allow 45 to 75 minutes for the museum and open courtyards.",
    participation:
      "Public museum visit in Casa Viola. Individual events within the block run separately.",
    access:
      "Use the public entrance at Juan de Ayolas and El Paraguayo Independiente. Check Casa Viola hours as they differ from some other rooms in the complex.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.asuncion.gov.py/cultura-turismo/museo-memoria-de-la-ciudad-ofrece-un-recorrido-por-la-historia-en-la-casa-viola-del-centro-cultural-de-la-ciudad-carlos-colombino-manzana-de-la-rivera",
      sources: [
        {
          title: "Municipalidad de Asunción: Museo Memoria de la Ciudad",
          url: "https://www.asuncion.gov.py/cultura-turismo/museo-memoria-de-la-ciudad-ofrece-un-recorrido-por-la-historia-en-la-casa-viola-del-centro-cultural-de-la-ciudad-carlos-colombino-manzana-de-la-rivera",
          note: "Official collection and public visit information for Casa Viola.",
        },
        {
          title: "Cultura y Turismo de Asunción: Manzana de la Rivera",
          url: "https://cultura.asuncion.gov.py/manzana",
          note: "Official guide to the different buildings, including Casa Viola.",
        },
        {
          title: "Ahendu: current Asunción museum hours",
          url: "https://ahendu.com.py/agenda/museos-y-centros-culturales-asuncion",
          note: "Recent independent listing of access and hours by building.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Paraguay",
    countrySlug: "paraguay",
    regionSlug: "asuncion",
  },
  {
    slug: "asuncion-follow-the-bay-from-the-costanera",
    field: "nature",
    title: "Read the bay edge from Asunción’s Costanera",
    place: "Asunción, Costanera José Asunción Flores",
    summary:
      "Walk the public promenade in daylight and look across the bay at the distance between reclaimed city ground and the water birds use.",
    kernel:
      "Start at the public stretch near Turista Róga. Take a short section of the promenade and move slowly enough to see the shallows beyond the shore. Check the city’s bird guide before leaving so you have two shapes in mind. The walk still works on a day without a notable sighting.",
    rootedness:
      "The promenade changed the shape of the bay as well as giving people a place to walk alongside it. The municipal bird guide explains how changes to habitat affect the birds that pass through.",
    shift:
      "Read an urban promenade and a wetland as adjoining spaces with different needs.",
    humanReturn:
      "Compare the view from the shore with a historic city image from Casa Viola.",
    responsibility:
      "Stay on the busy public promenade in daylight and check recent local conditions. Avoid the water and avoid disturbing or feeding birds. Bring water on warm days.",
    evidence:
      "The municipal bird guide documents habitat, change and bird records. The city places Turista Róga on this part of the promenade. The credited photograph records the actual Costanera from above.",
    duration: "Allow 45 to 60 minutes for a short public out-and-back walk.",
    participation:
      "Free public waterfront walk with optional bird observation.",
    access:
      "Arrange access to the open public section near Turista Róga. Check traffic, heat and current public closures. Return along the same busy stretch.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.asuncion.gov.py/cultura-turismo/paseo-de-la-guarania-se-erige-en-el-espacio-turista-roga-de-la-costanera-como-un-homenaje-al-creador-de-este-genero-musical-jose-asuncion-flores",
      sources: [
        {
          title: "Municipalidad de Asunción: Turista Róga and the Costanera",
          url: "https://www.asuncion.gov.py/cultura-turismo/paseo-de-la-guarania-se-erige-en-el-espacio-turista-roga-de-la-costanera-como-un-homenaje-al-creador-de-este-genero-musical-jose-asuncion-flores",
          note: "Identifies the public waterfront starting point.",
        },
        {
          title: "Municipalidad de Asunción: bird guide",
          url: "https://www.asuncion.gov.py/wp-content/uploads/2022/11/Gui%CC%81a-de-Aves.pdf#page=11",
          note: "Describes the bay habitats and the changes associated with the Costanera.",
        },
        {
          title: "Asunción City: Costanera route",
          url: "https://asuncioncity.com/en/place/costanera-de-asuncion/",
          note: "Describes the public promenade and the view across the bay.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Paraguay",
    countrySlug: "paraguay",
    regionSlug: "asuncion",
  },
  {
    slug: "jeju-follow-the-black-shore-at-handam",
    field: "move",
    title: "Follow the black shore from Handam to Gwakji",
    place: "Jeju, Handam Coastal Trail near Aewol",
    summary:
      "Walk between black volcanic rock and the sea on a kilometre of the coast that residents use in their own time.",
    kernel:
      "Start at Handam and take the coastal path towards Gwakji. Stop on the path where you can see both a ridge of dark rock and a calm pocket where the water collects. Compare that change with the coast at the beach. Return by the same way or check the current bus route before continuing.",
    rootedness:
      "The shore trail now forms a short stretch of Jeju Olle Route 15-B. It brings a landscape of dark volcanic rock within walking distance of two different waterfront settlements.",
    shift:
      "Recognise what an irregular shore looks like before the pavement aligns it.",
    humanReturn:
      "Think back to the real surface of the island when you see it depicted elsewhere.",
    responsibility:
      "Stay on the public path and keep off exposed rocks and wet ledges. Skip this stop if wind or swell sends water across the route.",
    evidence:
      "The national and Jeju visitor offices document both endpoints and the route length. The Jeju Olle Foundation photograph records this exact section.",
    duration:
      "About 1.2 km one way. Allow time to look and to walk back if needed.",
    participation: "Free public self-guided walk in daylight.",
    access:
      "Start by the Handam waterfront. Check local path and weather notices, particularly in strong wind. The route leads towards Gwakji Gwamul Beach.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.visitjeju.net/en/detail/view?contentsid=CNTS_000000000020159&menuId=DOM_000001817000000005",
      sources: [
        {
          title: "VisitJeju: Handam Coastal Trail",
          url: "https://www.visitjeju.net/en/detail/view?contentsid=CNTS_000000000020159&menuId=DOM_000001817000000005",
          note: "The island’s official description, endpoints and length.",
        },
        {
          title: "Korea Tourism Organization: Handam Coastal Trail",
          url: "https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=113111",
          note: "Public access context and route from Aewol to Gwakji.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "South Korea",
    countrySlug: "south-korea",
    regionSlug: "jeju",
  },
  {
    slug: "jeju-taste-abalone-porridge-in-aewol",
    field: "taste",
    title: "Taste abalone porridge beside the Handam trail",
    place: "Jeju, Aewol Eunhye Jeonbok",
    summary:
      "Try the Jeju preparation where finely cooked rice and abalone are tasted slowly, one warm spoonful at a time.",
    kernel:
      "Ask for jeonbok-juk at Aewol Eunhye Jeonbok. Try the porridge first, then take a little of the side dishes. If someone at the table orders another abalone preparation, compare how the bigger pieces show up differently from the ones in rice.",
    rootedness:
      "Jeju has several ways to prepare abalone. Porridge makes the rice carry the flavour and brings it into an ordinary meal near the coast. A restaurant menu does not establish how its abalone was harvested.",
    shift:
      "Compare a dish where the ingredient gives flavour to the whole bowl with one where you taste it in a separate piece.",
    humanReturn: "Remember the Korean name on other coastal menus.",
    responsibility:
      "This dish contains molluscs. Ask about allergens and preparation, and make no assumptions about wild or diver-harvested supply.",
    evidence:
      "The local and national visitor offices list abalone porridge and this exact restaurant. The credited photograph is a separate Jeju serving used to show the dish.",
    duration: "Allow 45 to 75 minutes. Add time around the lunch peak.",
    participation: "Walk-up restaurant meal, subject to availability.",
    access:
      "Use the Aewol main branch at 24-3 Aewol-ro 1-gil near Handam. Check last orders and confirm the porridge is available.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl:
        "https://www.visitjeju.net/en/detail/view?contentsid=CNTS_200000000012632",
      sources: [
        {
          title: "VisitJeju: Aewol Eunhye Jeonbok",
          url: "https://www.visitjeju.net/en/detail/view?contentsid=CNTS_200000000012632",
          note: "Lists the abalone preparations, location and visitor information.",
        },
        {
          title: "Korea Tourism Organization: Aewol food and coast",
          url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=182523",
          note: "Independently names the branch, abalone porridge and the nearby trail entrance.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "South Korea",
    countrySlug: "south-korea",
    regionSlug: "jeju",
  },
  {
    slug: "naoshima-watch-a-ferry-port-under-one-roof",
    field: "work",
    title: "Compare the two ferry shelters SANAA built on Naoshima",
    place: "Naoshima, Miyanoura and Honmura ports",
    summary:
      "See how the same architects made a thin horizontal roof at one port and a cluster of rounded forms at the other.",
    kernel:
      "At Miyanoura, stand in the public forecourt and see how a single wide roof gathers ticketing and waiting spaces. At Honmura, pause by the small passenger terminal and read it from the approach to the pier. Compare how easily you can identify the entrance from the street or from a boat.",
    rootedness:
      "Both shelters are used by people travelling to and from Naoshima. SANAA gave each port a form suited to the scale of its passage. On an island reached by boat, the first useful piece of architecture may be the place to wait.",
    shift:
      "Read the shape of the shelter through what it asks a passenger to do.",
    humanReturn:
      "Notice the next time a station tells you how to move before you see a sign.",
    responsibility:
      "Give commuters and boarding areas room. Stay on public approaches and check which port your own departure uses.",
    evidence:
      "The town and ferry operator identify the two passenger ports. Architectural publications document SANAA’s work and the differences between the buildings. The photograph shows the small Honmura terminal.",
    duration:
      "Allow 15 to 25 minutes at each port, with the time between them treated as a separate transfer.",
    participation:
      "Free public observation at boat terminals. Any passage is booked or bought separately.",
    access:
      "Start at the port for your confirmed ferry. Use the Naoshima town bus between Miyanoura and Honmura as needed. Check return departures before changing ports.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://naoshima.net/en/planning/",
      sources: [
        {
          title: "Naoshima Town Tourism Association: planning and ports",
          url: "https://naoshima.net/en/planning/",
          note: "Town bus and access planning, including the Miyanoura passenger facility.",
        },
        {
          title: "Shikoku Kisen: Naoshima ferry routes",
          url: "https://shikokukisen.com/en-routes/",
          note: "Separates Honmura and Miyanoura departures and current service notices.",
        },
        {
          title: "Shinkenchiku: Honmura terminal by SANAA",
          url: "https://data.shinkenchiku.online/en/projects/articles/SK_2017_06_094-0",
          note: "Project record for the small passenger building.",
        },
        {
          title: "The Japan Architect: Marine Station Naoshima",
          url: "https://backnumber.japan-architect.co.jp/english/2maga/ja/ja0064/work/07.html",
          note: "Separately identifies the Miyanoura ferry terminal as a 2006 SANAA building.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "naoshima",
  },
  {
    slug: "naoshima-follow-the-time-displays-inside-kadoya",
    field: "witness",
    title: "Watch different times pass inside Kadoya",
    place: "Naoshima, Honmura Art House Project",
    summary:
      "Step into the old house and spend a few minutes with the numbers flashing at different speeds over water.",
    kernel:
      "Use your Art House ticket to enter Kadoya. Let your eyes adjust, then follow three displays inside the water installation and see when their rhythms meet. On leaving, take a look at the building’s restored outer walls. Return to the lane slowly and notice that these houses are part of a working neighbourhood.",
    rootedness:
      "Kadoya introduced the Art House Project to Honmura in 1998. Tatsuo Miyajima made the installation in a restored house and involved local residents in setting the counts. Its scale belongs to a room that was already part of the village.",
    shift: "Notice how time can differ across a room without anyone moving.",
    humanReturn:
      "Give another quiet space time for your eyes to settle when you enter.",
    responsibility:
      "Follow the attendant’s visitor limits and photo rules. Respect neighbours and leave ordinary entrances free. Part of the interior is deliberately dark.",
    evidence:
      "Benesse documents Kadoya, the installation and the way local people participated. The archival photograph shows the actual restored exterior and the street rather than the protected artwork.",
    duration:
      "Allow 25 to 45 minutes for this one house, with time for ticketing and any queue.",
    participation:
      "Ticketed visit through the Art House Project. Look at current individual or multi-site admission.",
    access:
      "Start in Honmura and use the itinerary’s confirmed opening calendar. Some art houses close at different times for maintenance. Kadoya is a separate visit from a seat at Minamidera.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://benesse-artsite.jp/en/art/arthouse.html",
      sources: [
        {
          title: "Benesse Art Site Naoshima: Art House Project and Kadoya",
          url: "https://benesse-artsite.jp/en/art/arthouse.html",
          note: "Official description of the house, the installation and the public ticket options.",
        },
        {
          title: "Benesse Art Site Naoshima: a Honmura starting itinerary",
          url: "https://www.benesse-artsite.jp/en/plan/detail/05.html",
          note: "Places Kadoya in the Honmura visitor sequence.",
        },
        {
          title: "Benesse Art Site Naoshima: annual maintenance dates",
          url: "https://benesse-artsite.jp/en/news/20260630-3559.html",
          note: "January closure dates for most Art House sites, including the standard Kadoya schedule.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "naoshima",
  },
  {
    slug: "yarra-follow-the-waterworks-into-a-garden",
    field: "nature",
    title: "Walk from a garden to the foot of the Maroondah dam",
    place: "Yarra Valley, Maroondah Reservoir Park near Healesville",
    summary:
      "Follow the paths through mature trees and look at the wall that turns the Watts River catchment into a water supply.",
    kernel:
      "Start in the signed public garden below the dam. Walk until you can see both the planted trees and the straight line of the wall. Use the flat areas if the steps are wet or not suitable for your group. Make the circuit only on current public paths and ask the park staff if you want to carry on to the upper viewpoints.",
    rootedness:
      "The designed garden around the dam takes the workings of a water supply into view. It sits on Wurundjeri Country and reflects a later period when Melbourne’s water board built substantial infrastructure in the valley.",
    shift:
      "Read the same scene as a place for a quiet hour and as part of a city’s water supply.",
    humanReturn: "Find out where the next town you visit gets its water.",
    responsibility:
      "Check Parks Victoria alerts and current gate access. Stay away from closed paths and banks. The spillway may be dry and the path at the top may close. Do not feed wildlife.",
    evidence:
      "Parks Victoria documents the public grounds and walking choices. The state heritage register explains the waterworks and park design. The photograph shows the lower garden in front of the actual wall.",
    duration: "Allow 45 to 75 minutes on the open lower paths.",
    participation:
      "Free public park visit. The land inside the protected catchment is not public.",
    access:
      "Use the signed Maroondah Reservoir Park vehicle entry. Check seasonal gate times and closures before leaving Healesville.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.parks.vic.gov.au/places-to-see/parks/maroondah-reservoir-park",
      sources: [
        {
          title: "Parks Victoria: Maroondah Reservoir Park",
          url: "https://www.parks.vic.gov.au/places-to-see/parks/maroondah-reservoir-park",
          note: "Access, maintained grounds, trail options and alerts.",
        },
        {
          title: "Heritage Council of Victoria: Maroondah Reservoir",
          url: "https://vhdstaging.heritagecouncil.vic.gov.au/places/115518/download-report",
          note: "The dam’s use and the historic design of the surrounding public grounds.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Australia",
    countrySlug: "australia",
    regionSlug: "yarra-valley",
  },
  {
    slug: "yarra-make-a-chocolate-bar-near-yarra-glen",
    field: "make",
    title: "Make a chocolate bar in a working Yarra Valley chocolaterie",
    place: "Yarra Glen, Yarra Valley Chocolaterie",
    summary:
      "Choose a base and toppings, make a piece of chocolate to take away and taste how different decisions show up in the finished bite.",
    kernel:
      "Choose a current Taste & Create or Chocolate Discovery session that includes making. Follow the chocolatier’s order for combining the ingredients, then give your own piece time to set. Compare two samples while you wait. If you have time, see what is being made through the public viewing area.",
    rootedness:
      "The Yarra Glen kitchen is part of the valley’s visible food making. The chocolate is made and worked on site. Its cacao comes through a different supply chain from produce grown in the valley.",
    shift:
      "Taste the difference between sweetness alone and sweetness with crunch, contrast or a slower melt.",
    humanReturn: "Keep track of an ingredient choice you would make again.",
    responsibility:
      "Nut, milk and other allergen cross-contact is possible. Check minimum ages and whether an accompanying adult must participate. Some sessions are designed specifically for children.",
    evidence:
      "The chocolaterie and its booking calendar identify rotating offers with real making. The licensed image shows the actual site in Yarra Glen.",
    duration:
      "Usually 30 to 60 minutes for the activity, depending on the format booked.",
    participation:
      "Ticketed, hands-on making with the current public workshop.",
    access:
      "Check the published class calendar for a time that fits the day. Book the format you want and allow time for arrival at 35 Old Healesville Road.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.yvci.com.au/event-type/workshops/",
      sources: [
        {
          title: "Yarra Valley Chocolaterie: published workshops",
          url: "https://www.yvci.com.au/event-type/workshops/",
          note: "Public workshop formats with actual making and links to the current calendar.",
        },
        {
          title: "Yarra Valley Chocolaterie: public booking calendar",
          url: "https://yvci.simpletix.com/",
          note: "Shows specific classes, dates and availability or waitlists.",
        },
        {
          title: "The Chocolateries: summer workshops and eligibility",
          url: "https://www.yvci.com.au/blog/things-to-do-in-the-yarra-valley-these-school-holidays/",
          note: "Information for January 2027, including participation age and adult requirements.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Australia",
    countrySlug: "australia",
    regionSlug: "yarra-valley",
  },
  {
    slug: "clare-compare-the-hearths-at-bunratty",
    field: "witness",
    title: "Compare the rooms people worked in at Bunratty Folk Park",
    place: "County Clare, Bunratty Folk Park",
    summary:
      "Move between reconstructed or relocated buildings and see how a forge and a household solved different problems in small rooms.",
    kernel:
      "Use the park map and find the small forge and one rural dwelling open that day. Look at where the fire, doors and work space are placed. Read the building’s label for its place of origin before drawing a conclusion about life in County Clare. If a member of staff is interpreting the room, ask about one tool.",
    rootedness:
      "Bunratty brings together rural houses from several parts of Ireland and working buildings in a deliberately assembled nineteenth-century setting. Reading the details is a way to see the choices behind the reconstruction.",
    shift: "Look at a small window or door as a working feature.",
    humanReturn: "Pick a detail that would feel different on a wet Irish day.",
    responsibility:
      "Some interiors are seasonal or unavailable. Follow staff guidance around hearths, thresholds and tools. Book separately for special programmes.",
    evidence:
      "The public park records its rural houses and village buildings. County conservation material documents the forge. The credited photograph shows the actual forge at the park.",
    duration:
      "Allow 90 minutes or more for a deliberate comparison in the folk park.",
    participation:
      "General park admission. A staffed demonstration depends on the day.",
    access:
      "Check Bunratty’s daytime opening, holiday closure dates and route for the individual buildings.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.bunrattycastle.ie/plan-your-visit/",
      sources: [
        {
          title: "Bunratty Castle and Folk Park: plan your visit",
          url: "https://www.bunrattycastle.ie/plan-your-visit/",
          note: "Public admission, season and daily opening hours.",
        },
        {
          title:
            "Bunratty Castle and Folk Park: the rural and village environments",
          url: "https://www.bunrattycastle.ie/folk-park/",
          note: "Describes the collection of rural buildings and trades on the village street.",
        },
        {
          title: "Wexford County Council: A Living Tradition",
          url: "https://www.wexfordcoco.ie/sites/default/files/content/Planning/A-Living-Tradition.pdf#page=82",
          note: "Uses the actual Bunratty forge as a documented building example.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Ireland",
    countrySlug: "ireland",
    regionSlug: "county-clare",
  },
  {
    slug: "clare-read-the-burren-between-the-cracks",
    field: "nature",
    title: "Read the Burren’s limestone between the cracks",
    place: "County Clare, Burren National Park White Route",
    summary:
      "Take the short marked loop and see what changes in the open limestone, the grassland and the hazel shade.",
    kernel:
      "Start at the P1 trailhead near Gortlecka and follow the white markers. Find where a crack in the stone has enough soil for a plant and where bare rock continues into the open ground. Slow down on loose rock. In clear weather, look towards Lough Gealáin and Mullaghmore.",
    rootedness:
      "The Burren’s pavement, wet areas and pockets of soil create changes in habitat at walking pace. The National Parks and Wildlife Service keeps the route short enough to pay attention rather than treating it as a long summit walk.",
    shift: "See limestone as a set of small conditions that living things use.",
    humanReturn:
      "Look for another place where the edges between two surfaces do most of the work.",
    responsibility:
      "Wear shoes with grip and check daylight and weather. Leave the limestone, plants and fossils in place, avoid surfaces closed by park staff and stay on the official trail.",
    evidence:
      "The National Parks and Wildlife Service describes the exact White Route, terrain and views. The photograph shows the matching limestone, lake and hill inside the national park.",
    duration:
      "The moderate loop is 1.5 km. Allow 45 to 75 minutes on rough ground.",
    participation:
      "Free self-guided daylight walk. Guided walks have separate booking.",
    access:
      "Use the P1 starting point near Gortlecka. Check the park’s information for parking and the Corofin shuttle, which is seasonal.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.nationalparks.ie/burren/things-to-do/",
      sources: [
        {
          title: "Burren National Park: waymarked trails",
          url: "https://www.nationalparks.ie/burren/things-to-do/",
          note: "Official White Route, length, terrain and trailhead.",
        },
        {
          title: "The Burren Centre: national park trails",
          url: "https://burren.ie/places/burren-national-park-trails/",
          note: "Local visitor information for the P1 starting area and White Route.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Ireland",
    countrySlug: "ireland",
    regionSlug: "county-clare",
  },
  {
    slug: "jerez-watch-the-city-move-in-a-dark-room",
    field: "learn",
    title: "Watch Jerez move inside the Alcázar’s dark room",
    place: "Jerez de la Frontera, Palacio de Villavicencio",
    summary:
      "Go up the palace tower and watch a live image of the roofs, streets and people below. The picture comes in through daylight.",
    kernel:
      "Join the small guided session inside the tower. Once your eyes adjust, pick out a rooftop and hold your attention there until something in the image moves. Ask what the operator changes to bring a different stretch of the city into view. Outside, see if you can place the same roof against the skyline.",
    rootedness:
      "Jerez installed the camera obscura in the tower of the Villavicencio palace. Its mirrors and lenses use sunlight to carry a live, moving image of the city into the room.",
    shift:
      "Understand the city’s layout through something moving in it, without a screen feed.",
    humanReturn:
      "You could walk to one of the places you saw moving inside the picture.",
    responsibility:
      "The tower and dark room may involve stairs and low light. Ask the Alcázar about access and language if they determine whether you can join. Visibility depends on daylight and weather.",
    evidence:
      "The municipality documents the optics, guided format and group booking requirement. The photo shows the actual palace and the tower, seen from its gardens.",
    duration:
      "The guided session takes around 20 minutes. Leave additional time for the rest of the Alcázar.",
    participation:
      "Small guided optical demonstration at the city’s historic Alcázar.",
    access:
      "Ask at the entrance for the next camera session and the combined ticket. Times and languages depend on arrivals. Groups reserve in advance. Holiday hours can differ.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.jerez.es/webs-municipales/conjunto-monumental-del-alcazar/camara-oscura",
      sources: [
        {
          title: "Ayuntamiento de Jerez: Cámara Oscura",
          url: "https://www.jerez.es/webs-municipales/conjunto-monumental-del-alcazar/camara-oscura",
          note: "Explains the optics, capacity, duration and variable session languages.",
        },
        {
          title: "Ayuntamiento de Jerez: hours",
          url: "https://www.jerez.es/webs-municipales/conjunto-monumental-del-alcazar/informacion/horarios",
          note: "Current Alcázar schedule and seasonal exceptions.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Spain",
    countrySlug: "spain",
    regionSlug: "jerez-de-la-frontera",
  },
  {
    slug: "jerez-listen-for-the-answer-at-a-tabanco",
    field: "gather",
    title: "Listen for the answer at a Jerez tabanco",
    place: "Jerez de la Frontera, Calle Santa María",
    summary:
      "Take a place at a small public flamenco performance and listen for the moment the guitar, voice or feet answer another sound.",
    kernel:
      "Go to one of the announced performances at Tabanco El Pasaje. Pick a sound to follow for the first few minutes. Listen again for who takes over after the singer leaves a gap. The room is small enough that silence and audience response can feel as immediate as the music.",
    rootedness:
      "El Pasaje still follows the Jerez tabanco format of a public tavern with wine from casks. In this room the music shares a setting with people eating and talking before and after the performance.",
    shift: "Listen to flamenco as people answering one another in real time.",
    humanReturn:
      "Stay for the end of one full performance and give the last phrase time to settle.",
    responsibility:
      "The room may be crowded and loud. Ask about step-free access and seating before booking. Keep aisles free and ask before recording. The seated menu lists water and soft drinks.",
    evidence:
      "The venue lists public performance times and entry by table reservation or standing at the bar where space permits. The photograph shows the entrance to that room.",
    duration:
      "The advertised set is short. Allow around 60 to 90 minutes with arrival or a table.",
    participation:
      "Attend as an audience member. A table and menu can be reserved.",
    access:
      "Use the venue calendar for the actual date. Regular listed times are 14:00, 19:30 and 21:30. Contact the venue directly for a solo seated booking. Standing places at the bar are subject to capacity.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://tabancoelpasaje.com/en/faq/",
      sources: [
        {
          title: "Tabanco El Pasaje: public access",
          url: "https://tabancoelpasaje.com/en/faq/",
          note: "Performance times, standing access and arrangements for solo tables.",
        },
        {
          title: "Tabanco El Pasaje: calendar",
          url: "https://tabancoelpasaje.com/espectaculos/navidad-flamenca/",
          note: "Shows how special occasions may change the regular offering.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Spain",
    countrySlug: "spain",
    regionSlug: "jerez-de-la-frontera",
  },
  {
    slug: "bucharest-read-the-house-inside-the-museum",
    field: "witness",
    title: "Read the house inside Bucharest’s Peasant Museum",
    place: "Bucharest, Muzeul Național al Țăranului Român",
    summary:
      "Go upstairs to the reopened permanent exhibition. Start with “Casa-n casă” and see what the museum keeps around the form of a house.",
    kernel:
      "Follow the timed circuit into Rânduiala vieții. In the rooms on dwelling, choose one detail that a house needs, such as a threshold or a place to work. Compare it with the galleries on work, food and clothing. See how the museum invites those objects to give each other meaning.",
    rootedness:
      "The National Museum of the Romanian Peasant reopened the floor in 2026 after extensive building work. Horia Bernea and his team developed a way of exhibiting rural material culture through rooms and relationships.",
    shift:
      "Read the distance between an object behind glass and a detail you can place inside an ordinary day.",
    humanReturn:
      "Leave with a question about how the layout of a house directs its daily life.",
    responsibility:
      "Timed groups may move with museum staff. Keep to the route and follow photography rules. Ask about lifts or guided language if either determines whether you can go.",
    evidence:
      "The museum documents the reopened galleries and the entry circuit. The photograph shows the Neo-Romanian museum building from the street.",
    duration: "Allow 60 to 90 minutes plus the wait for the next admission.",
    participation: "Timed public admission to the permanent collection.",
    access:
      "Enter from Șoseaua Kiseleff 3. The museum lists permanent collection entries from Wednesday to Sunday at 10:00, 11:30, 13:00, 14:30 and 16:00. Check for changes and be there ahead of the slot.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.mntr.ro/viziteaz%C4%83",
      sources: [
        {
          title: "Muzeul Național al Țăranului Român: visit",
          url: "https://www.mntr.ro/viziteaz%C4%83",
          note: "Timed admission, two addresses and current visitor conditions.",
        },
        {
          title: "Museum reopening notice",
          url: "https://www.mntr.ro/w/redeschidem-etajul-expozi%C8%9Biei-permanente",
          note: "Names the renewed permanent upstairs rooms and explains the exhibition’s approach.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Romania",
    countrySlug: "romania",
    regionSlug: "bucharest",
  },
  {
    slug: "bucharest-hear-the-hall-after-the-first-note",
    field: "gather",
    title: "Hear Bucharest’s Athenaeum after the first note",
    place: "Bucharest, Romanian Athenaeum",
    summary:
      "Book a concert in the Philharmonic’s domed hall. Notice what comes back to you after a quiet phrase leaves the stage.",
    kernel:
      "Choose a public programme with enough time to arrive and take your seat. Before the musicians begin, see how closely the seats wrap the stage. In the first quiet passage, listen for a sustained note and what the room does after it stops.",
    rootedness:
      "The Athenaeum is home to the George Enescu Philharmonic. Its dome and close seating put the city’s symphonic season in a markedly different room from a modern rectangular hall.",
    shift: "Include the room in what you remember about the music.",
    humanReturn:
      "Look at the programme after the performance and mark the work you want to hear again.",
    responsibility:
      "Check the event’s late admission, age and accessibility rules. Silence your phone and follow the hall’s recording guidance. Programme and cast may change.",
    evidence:
      "The Philharmonic publishes the season, single-event tickets and the history of the building. The photograph shows the actual stage and organ during an earlier setup.",
    duration:
      "Many symphonic programmes take about two hours; follow the event listing.",
    participation: "Attend a booked public concert as an audience member.",
    access:
      "Select a date at the Romanian Athenaeum through the Philharmonic calendar. Daytime sightseeing and concert tickets are separate. Check the hall name, time and availability before setting out.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://filarmonicaenescu.ro/ro/eveniment/muzica",
      sources: [
        {
          title: "George Enescu Philharmonic: music calendar",
          url: "https://filarmonicaenescu.ro/ro/eveniment/muzica",
          note: "Current performances, times, hall and links to tickets.",
        },
        {
          title: "Philharmonic: history of the Athenaeum",
          url: "https://filarmonicaenescu.ro/ro/istoric-ateneul-roman",
          note: "Describes the hall, its construction and the organ.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Romania",
    countrySlug: "romania",
    regionSlug: "bucharest",
  },
  {
    slug: "biarritz-taste-what-the-fish-hall-has-today",
    field: "taste",
    title: "Taste what Biarritz’s fish hall has today",
    place: "Biarritz, Halle aux poissons",
    summary:
      "Ask what came in, then sit down for a small seafood lunch above the working counter at Les Halles.",
    kernel:
      "Walk one lap of the fish hall before ordering. Ask a counter which seafood is available to eat upstairs, and where that day’s choice comes from. Order something simple enough to compare with what you saw below. The selection can change with the season and the supply.",
    rootedness:
      "The fish hall was added to the market in 1921. The separate building still makes it possible to connect the way seafood is displayed and sold with what gets eaten at the same address.",
    shift:
      "Read the counter before reading lunch as a list of regional dishes.",
    humanReturn:
      "Remember one useful question about where a piece of fish was caught or grown.",
    responsibility:
      "Ask about shellfish and cross-contact. Take raw seafood only if appropriate for you, and ask about cooked options. Leave queues clear and ask before photographing people at work.",
    evidence:
      "Biarritz’s 2026 visitor guide identifies the public tasting area above the fish market. The photograph shows the actual counter. Stock and where it comes from depend on the day.",
    duration: "Allow 45 to 75 minutes before the market closes.",
    participation:
      "Walk through the fish hall and order where a counter serves food.",
    access:
      "The central covered market usually closes at 14:00. Go before the lunchtime rush and allow for different hours at individual counters and on holidays.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl:
        "https://www.biarritz.fr/l-agenda/evenement/marches-a-biarritz",
      sources: [
        {
          title: "City of Biarritz: markets",
          url: "https://www.biarritz.fr/l-agenda/evenement/marches-a-biarritz",
          note: "Current municipal listings for the covered and weekly markets.",
        },
        {
          title: "Destination Biarritz: 2026 visitor guide",
          url: "https://www.destination-biarritz.fr/app/uploads/2026/06/guide-en-poche-fr-en.pdf#page=20",
          note: "Confirms the upstairs tasting area and the market schedule.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "biarritz",
  },
  {
    slug: "biarritz-watch-the-coast-change-from-the-light",
    field: "nature",
    title: "Watch the coast change from the Biarritz lighthouse",
    place: "Biarritz, Pointe Saint-Martin",
    summary:
      "Climb above the point and compare the long beaches to the north with the rockier coastline that curves away to the south.",
    kernel:
      "Turn north first when you reach the viewing level. Follow the line of sand as far as the weather allows. Then look back over the built waterfront and the first rocky shapes of the Basque coast. Find where the view from town would have hidden that change.",
    rootedness:
      "The lighthouse was built on Pointe Saint-Martin in 1834. From above the point, the difference between the Landes shore and the Basque coast is unusually legible.",
    shift:
      "Use the height to connect the places you saw at street level with the shape of the whole shoreline.",
    humanReturn:
      "Choose one of the visible stretches to return to on foot in daylight.",
    responsibility:
      "There are 248 steps and limited space above. Check the weather and any closure before you go. Follow access limits and avoid exposed coastal paths during municipal wave alerts.",
    evidence:
      "Destination Biarritz documents the stair, sightlines and visitor schedule. The photo was taken from the lighthouse over the city.",
    duration:
      "The operator suggests around 20 minutes inside. Leave time for the queue and walk.",
    participation: "Ticketed self-guided lighthouse visit.",
    access:
      "Use the public entrance at Esplanade Élisabeth II. In November and December normal hours are 14:00 to 17:00 on weekends, with school-holiday changes. Last admission is 30 minutes before closing.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.destination-biarritz.fr/en/patrimoine-culturel/phare-de-biarritz/",
      sources: [
        {
          title: "Destination Biarritz: lighthouse admission",
          url: "https://www.destination-biarritz.fr/en/patrimoine-culturel/phare-de-biarritz/",
          note: "Published seasons, ticket route and weather closures.",
        },
        {
          title: "City of Biarritz: wave and submersion alerts",
          url: "https://www.biarritz.fr/cadre-de-vie-bizi-ingurunea/environnement/vagues-submersion",
          note: "Explains closure rules for exposed coastal locations.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "biarritz",
  },
  {
    slug: "lausanne-follow-a-repeat-in-the-art-brut-collection",
    field: "witness",
    title: "Follow a repeating detail at Lausanne’s Art Brut collection",
    place: "Lausanne, Château de Beaulieu",
    summary:
      "Choose a repeated mark, object or shape in the permanent galleries. See what an artist makes different each time it returns.",
    kernel:
      "Give one work several minutes. Find a detail you can pick out again, and compare what happens to it at the centre and the edge. In another room, look for a maker who repeats a material or shape for an entirely different effect.",
    rootedness:
      "Jean Dubuffet’s donation established the original collection in Lausanne. Works in the permanent galleries were made by people with very different relationships to art institutions and training.",
    shift:
      "Use the work’s structure as a way in before you find out how the artist has been classified.",
    humanReturn:
      "Choose an object or drawing you could describe by the rules it seems to follow.",
    responsibility:
      "Keep the usual gallery distance and follow any room-specific photography rules. Displays rotate. Ask the museum what is on view before travelling for an individual work.",
    evidence:
      "The collection publishes current hours, gallery descriptions and works. The photograph is of the Beaulieu entrance.",
    duration: "Allow 75 to 100 minutes.",
    participation: "Self-guided admission to the permanent collection.",
    access:
      "Start at Avenue des Bergières 11. The museum usually opens 11:00 to 18:00 Tuesday to Sunday. Confirm the day and check current exhibitions.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://artbrut.ch/en/hours-and-prices",
      sources: [
        {
          title: "Collection de l’Art Brut: opening hours",
          url: "https://artbrut.ch/en/hours-and-prices",
          note: "Public admission, regular opening days and visitor conditions.",
        },
        {
          title: "Collection de l’Art Brut: permanent exhibition",
          url: "https://artbrut.ch/en/events/permanent-exhibition",
          note: "Accounts for the permanent collection and its founding donation.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Switzerland",
    countrySlug: "switzerland",
    regionSlug: "lausanne",
  },
  {
    slug: "lausanne-follow-the-two-spirals-at-sauvabelin",
    field: "move",
    title: "Follow the two wooden spirals at Sauvabelin",
    place: "Lausanne, Bois de Sauvabelin",
    summary:
      "Climb through the trees on the tower’s wooden stair. Find where the separate routes up and down pass one another.",
    kernel:
      "Start by looking through the timber frame from the ground. On the way up, watch how new views appear between posts with each turn. Look for the descending stair as you circle. From above, find the lake and the city when visibility allows.",
    rootedness:
      "The tower was made with wood from the area, much of it Douglas fir from Lausanne’s forests. Its landings and railings put the material close enough to read as you climb.",
    shift:
      "Notice a piece of landscape twice, once as a forest and again as the material of a stair.",
    humanReturn:
      "When you come down, follow an open forest path for a different sense of height.",
    responsibility:
      "The tower has hundreds of steps and a limited platform. Use the marked direction, hold the handrail and turn back if conditions are unsafe. It can shut in poor weather. Some park paths are unlit after dusk.",
    evidence:
      "Lausanne Tourism documents the public tower, its timber and stair. City information confirms the woods and access arrangements. The photo shows one of the actual stair flights.",
    duration:
      "Allow about an hour for the tower and a short walk through the woods.",
    participation: "Free public climb when the tower is open.",
    access:
      "Check the tower’s latest hours before going up to Sauvabelin. Travel in daylight and use the level park paths if the stair is closed.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.lausanne-tourisme.ch/fr/decouvrir/tour-de-sauvabelin/",
      sources: [
        {
          title: "Lausanne Tourisme: Tour de Sauvabelin",
          url: "https://www.lausanne-tourisme.ch/fr/decouvrir/tour-de-sauvabelin/",
          note: "Public tower, opening information, timber and ascent.",
        },
        {
          title: "City of Lausanne: park lighting",
          url: "https://www-vali.lausanne.ch/vie-pratique/energies-et-eau/services-industriels/a-propos-sil/nos-activites/eclairage-public/eclairage-parcs.html",
          note: "Confirms after-dark lighting limits around Sauvabelin.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Switzerland",
    countrySlug: "switzerland",
    regionSlug: "lausanne",
  },
  {
    slug: "mclaren-vale-ride-the-line-between-two-towns",
    field: "move",
    title: "Ride the old railway line between McLaren Vale and Willunga",
    place: "McLaren Vale, Shiraz Trail",
    summary:
      "Start in McLaren Vale and ride towards Willunga. The vineyards gradually open around a gentle climb that once carried a railway.",
    kernel:
      "Join the signed path at Oxenberry Farm. Compare the long, easy turns in the former railway corridor with the roads crossing it. Find a safe place to stop beside the vines. At Willunga, look for the old railway station before riding back the way you came.",
    rootedness:
      "The Shiraz Trail uses roughly eight kilometres of the former railway corridor between McLaren Vale and Willunga. The shared trail still connects the two towns on a grade that can be felt from a saddle.",
    shift:
      "Read the railway in the slope and the way the path crosses the landscape.",
    humanReturn:
      "Keep the return ride open long enough to stop in the place that caught your attention.",
    responsibility:
      "Wear a helmet and carry water. Give way to walkers, take care at road crossings and check heat and fire conditions. Finish the ride before any wine tasting.",
    evidence:
      "The regional association and Rail Trails Australia document the route and the former railway. The photograph shows the shared path just north of Willunga.",
    duration:
      "Allow two hours or more for a relaxed return between the towns, or turn back earlier.",
    participation:
      "Independent cycling on a public shared path. Hire must be arranged separately.",
    access:
      "Start by the trail on Kangarilla Road or use a signed access in town. Reserve a bike at the local hire point if needed. No ticket is required for the trail.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://mclarenvale.info/shiraz-trail",
      sources: [
        {
          title: "McLaren Vale: Shiraz Trail",
          url: "https://mclarenvale.info/shiraz-trail",
          note: "Path, practical join points and route to Willunga.",
        },
        {
          title: "Rail Trails Australia: Coast to Vines",
          url: "https://www.railtrails.org.au/trails/coast-to-vines-rail-trail/",
          note: "Route details, former railway alignment and the surviving station.",
        },
        {
          title: "SA eBikes",
          url: "https://sa-ebikes.com.au/",
          note: "Current access to the hire desk and booking options.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Australia",
    countrySlug: "australia",
    regionSlug: "mclaren-vale",
  },
  {
    slug: "port-willunga-trace-the-jetty-to-the-sea",
    field: "nature",
    title: "Trace the old jetty line out from Port Willunga",
    place: "Port Willunga, the Esplanade",
    summary:
      "Look down the line of timber posts and imagine where the Southern Vales’ goods once left shore.",
    kernel:
      "Start from an open public lookout above the beach. Find the surviving timber and see how it aligns with the shore. In safe conditions you can use the signed beach access and see the same line from further back on the open sand. Watch the water rather than trying to reach the posts.",
    rootedness:
      "The local heritage register identifies surviving embankment and later boardwalk remains beside the site of the nineteenth-century jetty. The jetty helped carry the Southern Vales’ trade out by sea.",
    shift:
      "Look at the coast as an old working edge between farms and shipping.",
    humanReturn:
      "Remember how much a line of posts can tell you when the rest of the structure is gone.",
    responsibility:
      "Stay on marked access and clear of cliff tops, bases and caves. Follow council signs and local weather and tide advice. Do not enter the water for this visit or go out to the timbers.",
    evidence:
      "The council documents the surviving fabric and its connection to local exports. The regional visitor site confirms the public coastal stop. The long exposure shows the actual Port Willunga timbers.",
    duration: "Allow 30 to 60 minutes in daylight.",
    participation:
      "Independent coastal viewpoint and optional walk on an open beach section.",
    access:
      "Go to the public viewing area off the Esplanade. Only use signed beach access if it is open and conditions allow. Check warnings after a storm.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.mclarenvaleandfleurieucoast.com.au/port-willunga",
      sources: [
        {
          title: "McLaren Vale and Fleurieu Coast: Port Willunga",
          url: "https://www.mclarenvaleandfleurieucoast.com.au/port-willunga",
          note: "Locates the public coastal stop and the jetty remains.",
        },
        {
          title: "City of Onkaparinga: heritage listing",
          url: "https://www.onkaparingacity.com/Services/History-and-heritage/Built-heritage/Heritage-properties/Port-Willunga-Jetty-pylons-Port-Willunga",
          note: "Identifies surviving elements, dates and the export connection.",
        },
        {
          title: "City of Onkaparinga: cliff safety",
          url: "https://www.onkaparingacity.com/Council/Media/port-willunga-cliffs",
          note: "Records cliff fall hazards and tells visitors to observe posted restrictions.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Australia",
    countrySlug: "australia",
    regionSlug: "mclaren-vale",
  },
  {
    slug: "tirana-pick-a-morning-bite-at-the-new-bazaar",
    field: "taste",
    title: "Pick a morning bite at Tirana’s New Bazaar",
    place: "Tirana, Pazari i Ri",
    summary:
      "Walk through the produce stalls before choosing olives, cheese or a pastry from the businesses around the square.",
    kernel:
      "Start at the covered market by Avni Rustemi Square. Look at what is in season and ask a seller where one item comes from, when conversation allows. Buy a small portion you can eat that morning. Leave time to notice how the covered stalls, cafés and shops use the same neighbourhood differently.",
    rootedness:
      "Pazari i Ri became a distinct shopping district after the old bazaar was removed. Its present market keeps food stalls at the heart of a neighbourhood that was substantially redesigned.",
    shift:
      "Make a connection between something you buy and where it has come from.",
    humanReturn:
      "Bring a better question to the next local food counter you visit.",
    responsibility:
      "Ask about ingredients and where you can eat. Avoid obstructing stalls and ask before taking photographs of people. Check notices and stay clear of any demonstrations or cordons in central Tirana.",
    evidence:
      "The municipality documents the renewal and market role of Pazari i Ri. The national tourism agency confirms its public setting. The photograph shows the square and actual market.",
    duration: "Allow 45 to 75 minutes in the morning.",
    participation:
      "Independent market visit with optional purchases from public stalls and shops.",
    access:
      "Go to Avni Rustemi Square during the morning. Individual sellers set their hours and selection. There is no single guaranteed opening time for every stall.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://akt.gov.al/en/atraksionet/pazari-i-ri/",
      sources: [
        {
          title: "Albanian National Tourism Agency: New Bazaar",
          url: "https://akt.gov.al/en/atraksionet/pazari-i-ri/",
          note: "Public visitor setting and connection to Tirana’s market history.",
        },
        {
          title: "Municipality of Tirana: Pazari i Ri",
          url: "https://tirana.al/artikull/pazari-i-ri",
          note: "Explains the redevelopment and continued market use.",
        },
        {
          title: "UK travel advice for Albania",
          url: "https://www.gov.uk/foreign-travel-advice/albania/warnings-and-insurance",
          note: "Current notice about demonstrations in central Tirana.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Albania",
    countrySlug: "albania",
    regionSlug: "tirana",
  },
  {
    slug: "tirana-watch-the-grid-fall-away-on-the-dajti-lift",
    field: "move",
    title: "Watch Tirana’s streets fall away on the Dajti lift",
    place: "Tirana, Dajti Ekspres",
    summary:
      "Take the cable car from the city edge and look for the transition from streets and roofs to a wooded mountain.",
    kernel:
      "Board from the lower station near Linzë. On the way up, pick a road you can track through the city edge. As the woods fill the window, try to find it again farther down. At the top, give the open visitor area time before checking the next descent.",
    rootedness:
      "Tirana sits beside steep ground. The Dajti lift puts the climb between the city edge and the mountain station into one short continuous view.",
    shift: "See how quickly the city’s layout gives way to terrain.",
    humanReturn:
      "Try picking out the same stretch from a square in town when you return.",
    responsibility:
      "Cover up for colder mountain weather and ask about step-free boarding if required. Stay in open visitor areas and check wind or planned maintenance before travelling.",
    evidence:
      "The operator documents the cable car, lower station public access and regular closure. The photograph shows a Dajti cabin above the wooded slope.",
    duration:
      "Allow around two hours for the round trip, viewing time and queues, plus transport to the station.",
    participation: "Public cable-car round trip.",
    access:
      "Buy the ticket at the lower station unless the operator changes its policy. The usual closure is Tuesday, with holiday exceptions. Check service status and the last descent on your day.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://dajtiekspres.com/rates-and-opening-hours/",
      sources: [
        {
          title: "Dajti Ekspres: tickets and hours",
          url: "https://dajtiekspres.com/rates-and-opening-hours/",
          note: "Current ticket rules, weekly closure and seasonal opening times.",
        },
        {
          title: "Dajti Ekspres: plan your visit",
          url: "https://dajtiekspres.com/",
          note: "Lower station access and operator announcements.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Albania",
    countrySlug: "albania",
    regionSlug: "tirana",
  },
  {
    slug: "alboraya-follow-the-carraixet-out-of-the-fields",
    field: "nature",
    title: "Follow the Carraixet out of Alboraya’s fields",
    place: "Alboraya, Barranc del Carraixet",
    summary:
      "Follow a marked path from the cultivated plain towards the mouth of a watercourse that divides two stretches of Alboraya’s coast.",
    kernel:
      "Join the signed path at the bridge indicated on the municipal route. Follow the right bank and notice when the fields begin to open out towards the coast. At the mouth, turn to look back. See how the water, fields and strip of sand meet.",
    rootedness:
      "The Carraixet and the Turia helped form the plain that supports Alboraya’s huerta. The Carraixet’s final reach connects the agricultural landscape to the Mediterranean shore.",
    shift:
      "Place the fields behind a glass of horchata in the landscape that made them possible.",
    humanReturn: "Look at the plain again from the coast before you leave.",
    responsibility:
      "Stay on marked paths. Never enter the channel. Skip the walk during rain alerts, after flooding or when works close a section. Respect farm entrances and private land.",
    evidence:
      "The municipality documents the marked short route, agricultural setting and its seaward end. The photograph shows the Carraixet through Alboraya.",
    duration:
      "The marked section is about 2 km. Allow an hour, plus your return or onward transfer.",
    participation: "Independent daylight walk on the marked public bank path.",
    access:
      "Use the route map for the bridge and the right-bank section. Check closures and weather locally before committing to the route.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.turismoalboraya.es/es/experiencias/huerta/rutas-por-la-huerta/ruta-3-barranco-del-carraixet",
      sources: [
        {
          title: "Turismo Alboraya: Carraixet route",
          url: "https://www.turismoalboraya.es/es/experiencias/huerta/rutas-por-la-huerta/ruta-3-barranco-del-carraixet",
          note: "Exact route, markings and expected time.",
        },
        {
          title: "Turismo Alboraya: the huerta",
          url: "https://www.turismoalboraya.es/es/descubre/huerta",
          note: "Explains the landscape and the link to the mouth of the Carraixet.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Spain",
    countrySlug: "spain",
    regionSlug: "alboraya",
  },
  {
    slug: "alboraya-see-where-the-port-joins-the-square",
    field: "witness",
    title: "See where water joins the street at Port Saplaya",
    place: "Alboraya, Port Saplaya",
    summary:
      "Compare the open shore with the sheltered water around Port Saplaya’s public quays and squares.",
    kernel:
      "Start on the public promenade beside the south beach. Look across the entrance to see how its walls interrupt the open sea. Continue along the public side into the neighbourhood. Find a square that opens towards the water and notice which routes turn inland.",
    rootedness:
      "Port Saplaya was developed around a marina in the 1970s. The port entrance, public promenade and the residential squares create different relationships to the same shore.",
    shift:
      "Pay attention to where a town makes the sea open and where it makes water feel enclosed.",
    humanReturn:
      "Follow the public side back to the beach and find a place to sit outside the flow of people.",
    responsibility:
      "Stay on public quays and the promenade. Respect residents and marked private docks. Avoid exposed walls and areas closed for works or waves.",
    evidence:
      "The regional tourism authority confirms the marina, adjoining beach and promenade. A local operator documents the public layout. The photo records the real entrance from its protecting wall.",
    duration:
      "Allow about an hour for the public promenade, entrance and square.",
    participation: "Independent public walk along open routes.",
    access:
      "Enter by the signed Port Saplaya promenade. Check municipal notices for coastal access. No marina or boat ticket is needed for this route.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.comunitatvalenciana.com/es/valencia/alboraia-alboraya/playas/port-saplaya-1",
      sources: [
        {
          title: "Comunitat Valenciana: Port Saplaya",
          url: "https://www.comunitatvalenciana.com/es/valencia/alboraia-alboraya/playas/port-saplaya-1",
          note: "Public promenade and position of the beach in relation to the marina.",
        },
        {
          title: "Sea You Port Saplaya: local layout",
          url: "https://www.portsaplaya.com/sobre-nosotros.html",
          note: "Describes the port entrance and the two residential squares.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Spain",
    countrySlug: "spain",
    regionSlug: "alboraya",
  },
  {
    slug: "santa-fe-follow-the-shadow-into-an-adobe-courtyard",
    field: "witness",
    title: "Follow Georgia O’Keeffe’s eye into an adobe courtyard",
    place: "Santa Fe, Georgia O’Keeffe Museum",
    summary:
      "Look at how the edge of a shadow or a wall changes in O’Keeffe’s work after you slow down enough to see it.",
    kernel:
      "Go to the museum’s Johnson Street galleries. In Spaces of Becoming, look for a view of the Abiquiú patio, its angular shadow and the small opening in the wall. Find one detail from the house that O’Keeffe carried forward into her work. Compare it with something outside after you leave.",
    rootedness:
      "This exhibition in Santa Fe explores how her adobe home in Abiquiú, renovated by 1949 and changed over subsequent years, shaped her way of looking and working.",
    shift:
      "See a domestic space as something an artist can work with repeatedly.",
    humanReturn:
      "Find a shadow on your way back towards the Plaza and give it the same attention.",
    responsibility:
      "Follow the gallery’s current photography and access rules. Displays may change within the exhibition. The Abiquiú house has separate booking and is outside this Santa Fe day.",
    evidence:
      "The museum documents the exhibition and names works connecting the house to the studio. The photograph shows the entrance to the actual Santa Fe galleries.",
    duration: "Allow about 75 to 100 minutes.",
    participation: "Self-guided admission to the Johnson Street galleries.",
    access:
      "Reserve for 217 Johnson Street, especially on busy dates. Normal opening is 10:00 to 17:00, with Wednesday and holiday closures. The exhibition runs through 15 April 2028 on the current calendar.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.okeeffemuseum.org/exhibitions/spaces-of-becoming/",
      sources: [
        {
          title: "Georgia O’Keeffe Museum: Spaces of Becoming",
          url: "https://www.okeeffemuseum.org/exhibitions/spaces-of-becoming/",
          note: "Exhibition dates, illustrated works and focus on Abiquiú.",
        },
        {
          title: "Georgia O’Keeffe Museum: hours and addresses",
          url: "https://www.okeeffemuseum.org/hours-and-locations/",
          note: "Separates the gallery, house visit and archive and confirms public admission.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "santa-fe",
  },
  {
    slug: "santa-fe-ask-for-red-and-green-on-one-plate",
    field: "taste",
    title: "Ask for red and green chile on one plate in Santa Fe",
    place: "Santa Fe, The Shed near the Plaza",
    summary:
      "Order “Christmas” if offered and keep the first two bites separate. Find what the red sauce does that the green does differently.",
    kernel:
      "Ask which dish at The Shed can take both sauces and whether they can come side by side or on the side. Taste one with a bite from the same dish, then the other. See if the difference persists after the first hit of heat.",
    rootedness:
      "The choice between red and green chile is a well-established way of ordering in New Mexico. Having both in one meal lets the differences come through without changing the rest of the plate.",
    shift: "Order by flavour as well as by colour and heat.",
    humanReturn: "Leave with your own answer to the red-or-green question.",
    responsibility:
      "Ask about heat, dietary needs and shared equipment. Make time for queuing, especially at lunch.",
    evidence:
      "The Shed lists the two sauces and public dining conditions. Santa Fe’s municipal visitor material explains the local red-or-green question. The photograph shows an actual plate with both at The Shed.",
    duration: "Allow about an hour for lunch, plus any wait.",
    participation:
      "Walk-up lunch or dinner with advance reservations available.",
    access:
      "Use 113½ East Palace Avenue. The restaurant lists Monday to Saturday with walk-up lunch from 11:00 to 14:30. Call or stop in for dinner reservations, and check holiday hours.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://sfshed.com/",
      sources: [
        {
          title: "The Shed: current hours and booking",
          url: "https://sfshed.com/",
          note: "Current access, meals, queues and booking rules.",
        },
        {
          title: "The Shed: current menus",
          url: "https://sfshed.com/pages/menu",
          note: "Current lunch and dinner menus for dish choices.",
        },
        {
          title: "City of Santa Fe: local chile tradition",
          url: "https://santafenm.gov/media/files/SantaFamColorBook_Final.pdf#page=34",
          note: "Explains New Mexico’s well-known red-or-green question.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "santa-fe",
  },
  {
    slug: "nacka-follow-the-yellow-marks-around-kalltorpssjon",
    field: "nature",
    title: "Follow the yellow markers around Källtorpssjön",
    place: "Nacka, Nackareservatet",
    summary:
      "Take the signed lake loop and notice where the path moves from exposed rock to the shelter of the trees.",
    kernel:
      "Start at Hellasgården and use the current trail map to pick up the yellow Källtorpssjön route. Find a point where the water is clearly visible between the trees. Think about the wind there, then compare it with a more sheltered stretch as you continue.",
    rootedness:
      "Källtorpssjön is part of an ecologically sensitive landscape in Nacka. Forest paths and recreational facilities take very different forms around the same lake.",
    shift:
      "See how quickly the character of one lake changes as you go around it.",
    humanReturn: "Take a short rest by the water before the sauna stop.",
    responsibility:
      "Expect roots, rock and some uneven grades. Stay on open trails, take time in wet or icy conditions and respect seasonal wildlife restrictions. This is a land route. Keep off the ice.",
    evidence:
      "Hellasgården provides current walking information and the city’s route map identifies the approximately five-kilometre loop. The photograph records the actual yellow trail.",
    duration:
      "About 5 km. Allow one and a half to two hours on the loop, or turn back earlier.",
    participation: "Independent walking on signed reserve trails.",
    access:
      "Start from Hellasgården on Ältavägen. Check its current map and conditions, and leave enough useful daylight for the route.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://hellasgarden.se/en/aktiviteter/vandring/",
      sources: [
        {
          title: "Hellasgården: walking in the reserve",
          url: "https://hellasgarden.se/en/aktiviteter/vandring/",
          note: "Public entry and downloadable trail information.",
        },
        {
          title: "Stockholms stad: Nackareservaten map",
          url: "https://parker.stockholm/siteassets/parker-och-natur/naturreservat/foldrar-och-filer/nackareservatet/sparkarta-nackareservatet-2017.pdf#page=1",
          note: "Maps the five-kilometre lake loop.",
        },
        {
          title: "Nacka municipality: Källtorpssjön",
          url: "https://www.nacka.se/boende-miljo/natur-och-parker/sjoar-och-kustvatten/kalltorpssjon/",
          note: "Lake and ecological context.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Sweden",
    countrySlug: "sweden",
    regionSlug: "nacka",
  },
  {
    slug: "nacka-find-the-crane-above-the-culture-house",
    field: "learn",
    title: "Find the crane above Nacka’s culture house",
    place: "Nacka, Dieselverkstaden in Sickla",
    summary:
      "Go into the converted workshop and look above the public floor. The old lifting equipment makes the scale of the former work easier to read.",
    kernel:
      "Enter the open hall at Dieselverkstaden. Look for the red overhead crane and its load marking. Try to work out how it could move something across the hall. Then visit Nacka konsthall during gallery hours and compare how the public uses the space today.",
    rootedness:
      "Atlas Diesel’s former workrooms in Sickla are now a centre with art, performance, a library and rooms for making. The shell still contains visible traces of the old jobs it had to accommodate.",
    shift:
      "Read the old work from what the building had to carry, before taking in what happens there now.",
    humanReturn: "Find a similar object in a reused industrial space at home.",
    responsibility:
      "Stay in public areas. Check gallery and information desk hours separately. Use the venue’s accessibility information if you need a specific route or facility.",
    evidence:
      "The municipality documents the conversion and the culture house’s current entry. The photograph is of the actual public interior with the crane in view.",
    duration: "Allow 45 to 90 minutes depending on the gallery.",
    participation: "Public visit to the hall and to Nacka konsthall when open.",
    access:
      "Use Marcusplatsen 17 in Sickla. Check the gallery’s current opening hours and exhibitions. Courses and shows use separate tickets.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.nacka.se/valfard-samhallsservice/kulturhusetdieselverkstaden/om-dieselverkstaden/",
      sources: [
        {
          title: "Nacka municipality: Dieselverkstaden",
          url: "https://www.nacka.se/valfard-samhallsservice/kulturhusetdieselverkstaden/om-dieselverkstaden/",
          note: "Explains the history and current uses of the workshop building.",
        },
        {
          title: "Nacka municipality: visitor hours",
          url: "https://www.nacka.se/valfard-samhallsservice/kulturhusetdieselverkstaden/hitta-hit/",
          note: "Address, transport and opening hours for Nacka konsthall.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Sweden",
    countrySlug: "sweden",
    regionSlug: "nacka",
  },
  {
    slug: "ahmedabad-look-up-through-the-levels-at-asarwa",
    field: "learn",
    title: "Look up through the levels of Ahmedabad’s Asarwa stepwell",
    place: "Ahmedabad, Bai Harir ni Vav in Asarwa",
    summary:
      "Descend as far as public access allows and look for the way a strip of sky reaches through the stacked stone platforms.",
    kernel:
      "At Bai Harir ni Vav, stop at each open level rather than heading for the lowest point. Compare what you can see of the opening above and the carvings next to you. Looking back uphill makes it easier to understand the stonework as the structure that held a way down to water.",
    rootedness:
      "The stepwell is in Asarwa. Gujarat Tourism dates it to the late fifteenth century. Its carved columns, landings and shaft put a practical water system and its craft in the same place.",
    shift:
      "Read the steps as a changing route to a resource, with the sky getting narrower as you descend.",
    humanReturn:
      "Remember one joint or opening you could find again in a photograph.",
    responsibility:
      "Expect steep steps and changes in light. Keep behind barriers, stay out of any closed lower level and check footing in wet weather. Respect any separate rules at adjoining religious spaces.",
    evidence:
      "Gujarat Tourism documents the site at Asarwa and its levels. The photograph shows the actual shaft. Public access to each level can vary.",
    duration: "Allow 45 to 60 minutes and keep time for the uphill return.",
    participation: "Public visit to the open areas of the stepwell.",
    access:
      "Use the Asarwa entrance for Bai Harir ni Vav, also listed as Dada Harir. Check local opening and any access restrictions. The site is separate from Adalaj.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://gujarattourism.com/central-zone/ahmedabad/dada-harir-ni-vav.html",
      sources: [
        {
          title: "Gujarat Tourism: Bai Harir ni Vav",
          url: "https://gujarattourism.com/central-zone/ahmedabad/dada-harir-ni-vav.html",
          note: "Official site identification and its stepped levels.",
        },
        {
          title: "Ahmedabad tourism: Dada Harir Stepwell",
          url: "https://heritage.ahmedabadcity.gov.in/details/111/heritage_site/tourism-details/en",
          note: "Public visitor access, entry location and Asarwa context.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "India",
    countrySlug: "india",
    regionSlug: "ahmedabad",
  },
  {
    slug: "ahmedabad-find-the-order-inside-a-gujarati-thali",
    field: "taste",
    title: "Find the order inside an Ahmedabad Gujarati thali",
    place: "Ahmedabad, Agashiye at the House of MG",
    summary:
      "Sit down to a changing vegetarian thali. Start with small tastes and work out which parts you want to bring together.",
    kernel:
      "Ask which dishes are being served that day and how the first round usually arrives. Try a little of each before accepting refills. Pay attention to which greens, lentils or chutneys become more distinct alongside bread or rice.",
    rootedness:
      "Agashiye serves a Gujarati thali in a restored house in the old city. The changing meal is made of many small preparations, so a table can carry several styles of seasoning at once.",
    shift:
      "Notice the contrast and sequence of a meal that arrives in separate bowls.",
    humanReturn:
      "Pick two combinations you could describe to someone who has never ordered a thali.",
    responsibility:
      "Ask about dairy, wheat, nuts and cross-contact before agreeing to a menu. Check pricing and seating access beforehand. Take only the refills you will eat.",
    evidence:
      "The restaurant documents its public thali format and reservations. The photograph is a separate, documented example of the same kind of meal in Ahmedabad.",
    duration: "Allow 60 to 90 minutes for lunch, plus any wait.",
    participation:
      "Seated Gujarati vegetarian thali with advance booking available.",
    access:
      "Choose Agashiye at the House of MG, opposite the Sidi Saiyed mosque in Lal Darwaja. Confirm your serving time and reserve a table if the day has another fixed entry.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://houseofmg.com/eat/agashiye/",
      sources: [
        {
          title: "House of MG: Agashiye",
          url: "https://houseofmg.com/eat/agashiye/",
          note: "Current thali format, location, hours and booking.",
        },
        {
          title: "House of MG: dining options",
          url: "https://houseofmg.com/eat/",
          note: "Distinguishes the rooftop thali from the courtyard café’s menu.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "India",
    countrySlug: "india",
    regionSlug: "ahmedabad",
  },
  {
    slug: "mumbai-find-the-turn-in-the-oval-facades",
    field: "learn",
    title: "Find the turn in Mumbai’s Art Deco façades",
    place: "Mumbai, Oval Maidan and Churchgate",
    summary:
      "Start by Eros Cinema and compare the lines around the western edge of the Oval with the buildings across it.",
    kernel:
      "From a public pavement near Churchgate, find the curved corner and upright tower of the Eros. Continue along the west side of Oval Maidan. Look for another rounded corner or band of windows, then compare the narrower proportions and pointed openings on the other side of the open ground.",
    rootedness:
      "Oval Maidan separates two groups of buildings recognised by UNESCO for distinct phases in Mumbai’s civic and residential architecture. One short public walk makes both visible.",
    shift:
      "Compare how separate periods make their façades meet the same public space.",
    humanReturn:
      "Choose one narrow detail you can pick out again from across the ground.",
    responsibility:
      "Keep to the pavements and use signed crossings. Some buildings are private homes or working offices. There is no need to enter any of them.",
    evidence:
      "The UNESCO entry and the Art Deco Mumbai Trust document the exact ensemble and public route. The photograph shows the actual Eros tower.",
    duration:
      "Allow 45 to 75 minutes at your own pace. The Trust’s guided Oval walk runs separately.",
    participation:
      "Self-guided street-level architecture walk. Guided slots can be booked independently.",
    access:
      "Start near Churchgate and use the west side of Oval Maidan. Check the Trust’s calendar for a weekend guided option.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://whc.unesco.org/en/list/1480",
      sources: [
        {
          title: "UNESCO: Mumbai’s Victorian Gothic and Art Deco ensembles",
          url: "https://whc.unesco.org/en/list/1480",
          note: "Identifies the buildings on opposite sides of the Oval.",
        },
        {
          title: "Art Deco Mumbai Trust: Oval walk",
          url: "https://www.artdecomumbai.com/guided-tours/",
          note: "Optional public guided walk and route information.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "India",
    countrySlug: "india",
    regionSlug: "mumbai",
  },
  {
    slug: "mumbai-taste-the-tart-berries-in-a-parsi-pulao",
    field: "taste",
    title: "Taste the tart berries in a Mumbai Parsi pulao",
    place: "Mumbai, Britannia & Co. in Ballard Estate",
    summary:
      "Try a bite of rice on its own, then one with a tart berry. It is an easy way to see what the topping changes.",
    kernel:
      "Ask at lunch which berry pulao is available. Start with the rice and bring one of the berries into the next bite. When you taste the whole dish again, see how the crunchy and tart parts change the richer base.",
    rootedness:
      "At Britannia & Co., the dish draws on Iranian zereshk rice and the cooking of Mumbai’s Irani and Parsi restaurants. The Kohinoor family made its version a fixture of the Ballard Estate room.",
    shift:
      "Taste how one ingredient can carry a connection between two places.",
    humanReturn:
      "Remember the difference between the rice itself and the bite with a berry.",
    responsibility:
      "Ask about ingredients including nuts and whether the dish is available. Supply of imported berries can change. Respect posted photography rules.",
    evidence:
      "The restaurant’s menus identify berry pulao and the Ballard Estate address. Community and local reporting explain its background. The photograph shows the actual entrance.",
    duration: "Allow 60 to 90 minutes at lunchtime, including a possible wait.",
    participation: "Sit-down public lunch.",
    access:
      "Go to Wakefield House at 11 Sprott Road in Ballard Estate. Call ahead if timing is tight or the dish is the main reason you are going. Check payment arrangements and the last order.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl:
        "https://www.zomato.com/mumbai/britannia-co-restaurant-since-1923-fort/order",
      sources: [
        {
          title: "Britannia & Co.: menu listing",
          url: "https://www.zomato.com/mumbai/britannia-co-restaurant-since-1923-fort/order",
          note: "Actual restaurant address and menu supplied for the listing.",
        },
        {
          title: "FEZANA: community culinary history",
          url: "https://zoroastrians.net/wp-content/uploads/2012/12/fezana-silver-jubilee-eat-live-pray-a-celebration-of-zarathushti-culture-and-cuisine.pdf#page=32",
          note: "Documents the connection between the restaurant’s pulao and Iranian zereshk rice.",
        },
        {
          title: "Hindustan Times: sourcing of the berries",
          url: "https://www.hindustantimes.com/cities/mumbai-news/how-the-berry-pulao-is-being-hit-by-iran-stir-101768503981327.html",
          note: "Owner describes possible interruptions in availability of the imported berries.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "India",
    countrySlug: "india",
    regionSlug: "mumbai",
  },
  {
    slug: "mumbai-read-a-city-story-in-the-mumbai-gallery",
    field: "witness",
    title: "Read a family object as Mumbai history at CSMVS",
    place: "Mumbai, CSMVS in Fort",
    summary:
      "Go to the Mumbai Gallery and give a small object or portrait time to tell you what it has to do with the city outside.",
    kernel:
      "Take the public admission and find the Mumbai Gallery in the first-floor extension. Choose an item in the current display and read where it came from. Look for a link between the family, community or maker in the label and somewhere in the city you can place.",
    rootedness:
      "The Mumbai Gallery began in 2024 as a museum space for the city’s histories. Its exhibition about the Pathare Prabhu community places everyday life and migration within a wider story of the city’s development.",
    shift:
      "Connect Mumbai’s large streets and institutions to a smaller trace of city life.",
    humanReturn:
      "Leave with one object you could use to begin a conversation about the city.",
    responsibility:
      "Check for gallery closures before travelling and follow the museum’s photography rules. Allow time for security and ask for an accessible route if needed.",
    evidence:
      "The museum documents the Mumbai Gallery, the Pathare Prabhu exhibition and the public admission. The image shows the main building’s lobby.",
    duration:
      "Allow 60 to 90 minutes focused on the city gallery and nearby rooms.",
    participation:
      "Self-guided museum admission. Special activities and tours have separate conditions.",
    access:
      "Use the entrance on Mahatma Gandhi Road. Admission is usually 10:15 to 18:00 with the ticket counter closing at 17:45. Check the open galleries for your date.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.csmvs.in/visit-us.html",
      sources: [
        {
          title: "CSMVS: public museum admission",
          url: "https://www.csmvs.in/visit-us.html",
          note: "Lists hours, tickets and the museum’s general access rules.",
        },
        {
          title: "CSMVS: Roots of a City",
          url: "https://www.csmvs.in/roots-of-a-city.html",
          note: "Mumbai Gallery location, exhibition subject and public entry.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "India",
    countrySlug: "india",
    regionSlug: "mumbai",
  },
  {
    slug: "luang-prabang-find-the-food-morning-starts-with",
    field: "taste",
    title: "Find the food Luang Prabang wakes up to",
    place: "Luang Prabang, Morning Market",
    summary:
      "Follow the lane behind the old town’s tourist office for the fruits and cooked snacks Luang Prabang puts out early.",
    kernel:
      "Start on the Mekong side of the main street. Make a short first pass before buying. Look for fruit in season alongside something cooked for breakfast. Ask what is in it, buy a small portion and eat away from the busiest stall. Compare what comes ready to eat with what shoppers are taking home to cook.",
    rootedness:
      "This small morning market operates on an old-town lane while the night market takes over a different street and hour. The stalls show which foods people buy early, in portions small enough to try.",
    shift:
      "See a market through the difference between breakfast and supplies for later.",
    humanReturn:
      "Look at your own breakfast street the next time it is still setting up.",
    responsibility:
      "Ask before photographing people or handling produce. Choose freshly cooked food and ask about ingredients. Keep to familiar foods if you cannot establish what is being sold.",
    evidence:
      "The local tourism office lists the street, early hours and both ingredients and snacks. The photograph shows the fruits on a stall at this market. Offerings change.",
    duration: "30 to 45 minutes before breakfast service thins out.",
    participation: "Walk-up shopping and optional tasting from public stalls.",
    access:
      "Look for Talad Sao behind the tourism office. The office lists 06:00 to 10:30. Earlier is preferable. Bring small notes in kip.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl:
        "https://tourismluangprabang.org/things-to-do/shopping/#morning-market",
      sources: [
        {
          title: "Luang Prabang Tourism: Morning Market",
          url: "https://tourismluangprabang.org/things-to-do/shopping/#morning-market",
          note: "Lists location, hours and what vendors sell.",
        },
        {
          title: "Luang Prabang Tourism: city map",
          url: "https://tourismluangprabang.org/wp-content/uploads/2025/04/Luang-Prabang-City-Map-2024-for-website.pdf#page=1",
          note: "The official map puts the morning market and the river within the historic centre.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Laos",
    countrySlug: "laos",
    regionSlug: "luang-prabang",
  },
  {
    slug: "luang-prabang-follow-one-pool-into-the-next",
    field: "nature",
    title: "Follow one pool into the next at Kuang Si",
    place: "Luang Prabang area, Tat Kuang Si",
    summary:
      "Trace the water as it spills over low limestone lips below the main falls. Set aside time for the lower pools before heading for the big drop.",
    kernel:
      "Follow the public forest path and stop at two successive pools. Look at where water moves quickly over the lip and where it settles below. The foreground branches, limestone edges and shaded water make each pool read differently. Continue to the main falls only along the current signed route.",
    rootedness:
      "Kuang Si lies south of Luang Prabang. The lower terraces make it possible to see the repeated shape of the waterfall before the cascade itself comes into view.",
    shift:
      "See the waterfalls as a linked sequence of small changes in height and speed.",
    humanReturn:
      "Give the lower pools some of the time you would otherwise spend queuing for a single photo.",
    responsibility:
      "Keep to the path. Swim only where signs expressly permit it, obey closures and skip the water if flow or footing is poor. Avoid crowded, slippery banks and never climb over a barrier for a photograph.",
    evidence:
      "Luang Prabang’s tourism office documents public access, the waterfalls and swimming rules. The photo records lower pools at Kuang Si. Conditions and any permission to swim depend on the day.",
    duration:
      "Allow 60 to 90 minutes onsite and road travel in both directions.",
    participation:
      "Self-guided waterfall walk with an entry ticket. Swimming is optional where permitted.",
    access:
      "Use the main entrance and check current hours, fees and conditions with the tourism office. Arrange a return that suits any fixed afternoon booking in town.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://tourismluangprabang.org/things-to-do/nature/kuang-si-waterfall/",
      sources: [
        {
          title: "Luang Prabang Tourism: Kuang Si Waterfall",
          url: "https://tourismluangprabang.org/things-to-do/nature/kuang-si-waterfall/",
          note: "Publishes ticket changes, direction of travel and swimming guidance.",
        },
        {
          title: "Luang Prabang Tourism: the road to Kuang Si",
          url: "https://tourismluangprabang.org/recommended-trips/day-trips/the-way-to-kuangsi-water-fall-park/",
          note: "Places the falls on the road south of town.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Laos",
    countrySlug: "laos",
    regionSlug: "luang-prabang",
  },
  {
    slug: "samarkand-read-the-arc-under-kuhak-hill",
    field: "learn",
    title: "Read the arc under Samarkand’s Kuhak Hill",
    place: "Samarkand, Ulugh Beg Observatory",
    summary:
      "Start with a model of the building, then find the surviving part of the huge instrument sunk into the hill.",
    kernel:
      "Use the museum to see how the instrument fitted in the circular building. At the trench, trace the direction the stone arc takes down through the rock. Think of one measurement the astronomers could repeat at the same place on different days. Leave room at the viewing rail.",
    rootedness:
      "Ulugh Beg’s fifteenth-century observatory used a large fixed arc to support an astronomical programme. Most of the building is gone, but the underground section gives the scale of a tool made to observe the sky without a telescope.",
    shift:
      "Go from reading a date on a panel to imagining where a measurement began.",
    humanReturn:
      "Think about the advantage of making the same observation from the same point.",
    responsibility:
      "Stay at the viewing area and follow staff directions around steps and barriers. Ask staff about step-free access before buying a ticket if you need it.",
    evidence:
      "Uzbekistan Travel describes the observatory and instrument. The local listing confirms the ticketed complex. The image shows the entrance to the remaining arc.",
    duration: "Allow about an hour for the trench and museum.",
    participation: "Self-guided ticketed visit.",
    access:
      "Enter the Ulugh Beg Observatory complex north of central Samarkand. Check daily and holiday hours and ask separately about access to the museum rooms and surviving arc.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://uzbekistan.travel/en/o/ulugbek-observatory/",
      sources: [
        {
          title: "Uzbekistan Travel: Ulugh Beg Observatory",
          url: "https://uzbekistan.travel/en/o/ulugbek-observatory/",
          note: "Documents the building, instrument and observation programme.",
        },
        {
          title: "Samarkand local visitor directory: observatory",
          url: "https://sam.uz/en/places/ulugbek-rasadxonasi",
          note: "Locates the site and gives published admission information.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Uzbekistan",
    countrySlug: "uzbekistan",
    regionSlug: "samarkand",
  },
  {
    slug: "samarkand-order-plov-before-the-pot-empties",
    field: "taste",
    title: "Order Samarkand plov before the pot empties",
    place: "Samarkand, Ibn Sino Street",
    summary:
      "Go early to Osh Markazi No. 1 for the local way of layering rice, carrots and meat, then taste the parts before mixing them.",
    kernel:
      "Take a table early in the lunch window and ask what meat is in the batch. Start with a forkful of rice and then try some carrot with the meat. Side dishes are offered separately, so ask the server which ones are included and choose the ones you want.",
    rootedness:
      "Palov is eaten in households and served at gatherings across Uzbekistan. Samarkand’s layered presentation is one way of preparing it. At a busy osh centre, the size of the pot and the short serving window tell you how this familiar meal fits a working day.",
    shift:
      "Taste the preparation while the ingredients are still distinct on the plate.",
    humanReturn:
      "Notice which part of the dish you want in the second bite before mixing it together.",
    responsibility:
      "Ask about meat, fat, allergies and ingredients before ordering. Ask prices when accepting side dishes. Skip photography of other diners without permission.",
    evidence:
      "Two local listings document the address and plov service. One identifies the photograph as the dish at the named restaurant. Availability depends on the batch.",
    duration: "Allow 45 to 60 minutes and budget for a lunchtime queue.",
    participation: "Walk-up lunch, subject to availability.",
    access:
      "Find Osh Markazi No. 1 at 12 Ibn Sino Street. Aim for 11:30 to 12:30 after checking service. Sources differ on later hours, so do not rely on the afternoon.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://sam.uz/en/restaurants/samarqand-osh-markazi-1",
      sources: [
        {
          title: "Samarkand visitor directory: Samarqand Osh Markazi No. 1",
          url: "https://sam.uz/en/restaurants/samarqand-osh-markazi-1",
          note: "Confirms address, lunch handling and plov preparation.",
        },
        {
          title: "Safron Uzbekistan: Osh Markazi No. 1",
          url: "https://www.safron.uz/restaurants/osh-markazi-n-1-plov-centre-samarkand",
          note: "Confirms Ibn Sino Street and the short lunch service window.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Uzbekistan",
    countrySlug: "uzbekistan",
    regionSlug: "samarkand",
  },
  {
    slug: "garden-route-find-a-flower-built-for-visitors",
    field: "nature",
    title: "Find the pincushion flowers in George’s indigenous garden",
    place: "George, Garden Route Botanical Garden",
    summary:
      "Look closely at one flowering native plant, then compare the open beds with the garden’s shaded and wetland habitats.",
    kernel:
      "Follow the signed paths from the gate at the foot of the Outeniqua Mountains. Stop at a labelled plant in flower and look for the narrow parts that stand clear of its centre. Give it long enough to see whether insects visit. Then compare what grows in more shade and near the wetland. Ask at the gate what is in flower that week.",
    rootedness:
      "This public garden grows plants from the Garden Route, which lies within the Cape Floral Region. Its beds and adjacent conservation ground make it possible to compare coastal and mountain habitats without leaving George.",
    shift:
      "See a plant through the small details that change when you stop moving.",
    humanReturn:
      "Remember one labelled plant so you can recognise it again away from the garden.",
    responsibility:
      "Stay on marked paths. Leave flowers and seeds in place, keep distance from animals and let staff advise on path conditions and accessibility after rain.",
    evidence:
      "The Garden Route Botanical Garden documents the open grounds, habitats and native nursery. The photographer identifies the pincushion flower in the image as one from this garden.",
    duration: "Allow an hour for the paths and a brief pause at the beds.",
    participation:
      "Self-guided admission. The indigenous nursery has separate hours.",
    access:
      "Enter from 49 Caledon Street. The garden lists daily gate times of 07:30 to 17:30. Check the visitor information, any event and the current entry fee.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://botanicalgarden.org.za/",
      sources: [
        {
          title: "Garden Route Botanical Garden",
          url: "https://botanicalgarden.org.za/",
          note: "The trust describes habitats, address, gate times and its nursery.",
        },
        {
          title: "George Municipality: public gardens",
          url: "https://www.george.gov.za/community-services-2/parks-recreation/#botanical-gardens",
          note: "Confirms the garden location on municipal land and links to the operator.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "South Africa",
    countrySlug: "south-africa",
    regionSlug: "garden-route",
  },
  {
    slug: "garden-route-follow-the-wheels-under-a-steam-engine",
    field: "witness",
    title: "Follow the wheels under a steam engine in George",
    place: "George, Outeniqua Transport Museum",
    summary:
      "Stand alongside a preserved locomotive and trace how its wheels and moving parts fit under the long body.",
    kernel:
      "Start at a steam locomotive and look just above the rails for the rods and wheels. Follow the line of wheels from one end to the other. Compare their size and arrangement with another engine in the museum and ask the staff which vehicles can be approached or entered that day.",
    rootedness:
      "George’s transport museum keeps engines and carriages associated with South Africa’s railways alongside earlier road transport. It makes the mechanics of rail travel legible at the scale of a real machine.",
    shift: "See a locomotive as a set of ways to transfer weight and motion.",
    humanReturn:
      "The next time you pass a train, look under the carriage before looking at the windows.",
    responsibility:
      "Keep clear of tracks and machinery outside signed exhibit areas. Climb into vehicles only where staff allow it. A ride is a separate booking.",
    evidence:
      "Visit George confirms public entry to the museum and displays. The official activity guide lists normal hours. Bob Adams photographed the Class GO engine at this museum.",
    duration: "Allow 60 to 90 minutes.",
    participation: "Museum visit. No rail ride is included.",
    access:
      "Use 2 Mission Street in George. The tourism office lists Monday to Friday 08:00 to 16:30 and Saturday 08:00 to 14:00. Check holiday hours and which exhibits are accessible.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://visitgeorge.co.za/directory/transnet-transport-museum/",
      sources: [
        {
          title: "Visit George: Transnet Transport Museum",
          url: "https://visitgeorge.co.za/directory/transnet-transport-museum/",
          note: "Address, museum displays and access to selected vehicles.",
        },
        {
          title: "Visit George activity guide: Museums",
          url: "https://visitgeorge.co.za/wp-content/uploads/2026/10/GT-Guide-George-Activities.pdf#page=4",
          note: "Current printed hours and facilities for the museum.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "South Africa",
    countrySlug: "south-africa",
    regionSlug: "garden-route",
  },
  {
    slug: "reunion-follow-the-coast-from-bel-air-light",
    field: "move",
    title: "Follow Sainte-Suzanne’s coast from Bel-Air lighthouse",
    place: "Sainte-Suzanne, Bel-Air and Le Bocage",
    summary:
      "Start below the light that marked the coast for ships. Follow the public coastal path past vacoas and along the windward shore.",
    kernel:
      "Pause on the public grounds and look at the horizon in the direction a vessel would approach. Then follow the open section of the Sentier du Littoral Nord towards Le Bocage. Notice when the shapes of the vacoas and exposed rocks begin to interrupt the view. Turn back wherever coastal conditions or posted works require it.",
    rootedness:
      "The nineteenth-century Bel-Air light helped ships recognise this coast on the way towards Saint-Denis. From the path, the height of the promontory and the exposure to wind and swell give that job a setting.",
    shift:
      "Let the lighthouse show why the view from land and the view from a ship work differently.",
    humanReturn:
      "Keep one detail of the shore that helps you find the light again as you walk back.",
    responsibility:
      "Stay behind barriers and keep off the rocks during swell. Sea bathing is prohibited on this northern shore. Respect the boundary of the lighthouse renovation works.",
    evidence:
      "The northern tourism office documents public access to the grounds and coastal path. It lists the lighthouse interior as closed for renovation. The photograph shows the exterior.",
    duration: "Allow about an hour for a short out-and-back walk.",
    participation:
      "Public outdoor site with a walking path. No access to the tower interior during works.",
    access:
      "Use Rue du Phare near Sainte-Suzanne. The tourism office in the grounds can confirm which coastal sections are currently open. Check coastal weather before setting out.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.tourismenordreunion.re/a-voir-a-faire/culture-et-musees/le-phare-de-bel-air",
      sources: [
        {
          title: "OTI Nord: Le Phare de Bel-Air",
          url: "https://www.tourismenordreunion.re/a-voir-a-faire/culture-et-musees/le-phare-de-bel-air",
          note: "Current works, grounds access and visitor office.",
        },
        {
          title: "OTI Nord: Sainte-Suzanne",
          url: "https://www.tourismenordreunion.re/destination-nord/sainte-suzanne",
          note: "Connects the lighthouse and coastal path to Le Bocage.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "reunion",
  },
  {
    slug: "reunion-watch-niagara-appear-beyond-the-cane",
    field: "nature",
    title: "Watch Cascade Niagara appear beyond the cane",
    place: "Sainte-Suzanne, Cascade Niagara",
    summary:
      "Leave the bright cane fields for a short land-side view of water dropping onto dark volcanic rock.",
    kernel:
      "Follow the signed access from town and stay on the public approach. Pause where the basin comes into sight. Look at where vegetation holds on the rock above the water, and where the wall is bare from the flow. Sit above the waterline if the ground is dry and there is room.",
    rootedness:
      "The waterfall sits just inland from Sainte-Suzanne within the same small area as Grand Hazier and the coastal route. The change from cultivated land to a steep basalt wall is easier to appreciate when you arrive slowly.",
    shift:
      "Notice how abruptly a flat-looking agricultural landscape gives way to a river gorge.",
    humanReturn:
      "Take a moment to hear the falls from the land before returning to the cane fields.",
    responsibility:
      "This is a land-side visit. Do not enter the basin or approach the falls from the water. Skip the stop during heavy rain and heed access closures, poor footing and flood warnings. Keep out of working fields.",
    evidence:
      "OTI Nord’s recent visitor note identifies the public approach and free land access. The photograph shows Cascade Niagara at Sainte-Suzanne. Water levels and access can change.",
    duration: "Allow 30 to 50 minutes onsite.",
    participation: "Free public outdoor view from the land.",
    access:
      "Follow the Cascade Niagara signs from Sainte-Suzanne. Use the designated parking area only if open, and check the tourism office and weather for your date.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.tourismenordreunion.re/blog/2026/09/24/la-cascade-niagara",
      sources: [
        {
          title: "OTI Nord: Cascade Niagara",
          url: "https://www.tourismenordreunion.re/blog/2026/09/24/la-cascade-niagara",
          note: "Recent details on the public approach, parking and links with local stops.",
        },
        {
          title: "OTI Nord: outdoor routes and conditions",
          url: "https://www.tourismenordreunion.re/a-voir-a-faire/nature-et-randonnees",
          note: "Distinguishes coastal and river access and warns of sudden high water.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "reunion",
  },
  {
    slug: "ashanti-stamp-an-adinkra-print-at-ntonso",
    field: "make",
    title: "Ask what a stamp says before printing at Ntonso",
    place: "Ntonso, Adinkra Craft Village",
    summary:
      "Watch a craftsperson load a carved calabash stamp and ask about its meaning before trying a print where the workshop offers one.",
    kernel:
      "Begin at the visitor centre. Ask a guide which steps a maker is doing that day. Look for how much dye the stamp takes and how the first impression affects the way the others line up. If the host offers a practical session, ask which symbols are suitable, try one print and wait to see how it dries.",
    rootedness:
      "Adinkra stamps carry meanings often taught through proverbs as well as images. Ntonso’s stamping practice gives a different way into Asante textiles from the narrow strips woven on the looms at Bonwire.",
    shift:
      "Learn to read one symbol in context before seeing how it behaves on cloth.",
    humanReturn:
      "Leave with the name or meaning of one symbol the maker chose to explain.",
    responsibility:
      "Ask before photographing makers or copying symbols. Follow the host’s directions for dye and tools. Do not present ceremonial designs as available for unrestricted use.",
    evidence:
      "Ghana Tourism Authority documents guided visits and practical stages at the craft village. The Kumasi visitor guide corroborates the tradition and location. The photograph records a maker printing at Ntonso.",
    duration: "Allow 60 to 90 minutes if the centre confirms a session.",
    participation:
      "Guided craft visit. Hands-on stamping depends on the agreed programme.",
    access:
      "Contact the visitor centre or use a local guide with a confirmed appointment. Ask about fees, the language of instruction and which steps a visitor can try.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://visitghana.com/ntonso-adinkra-cloth-village/",
      sources: [
        {
          title: "Ghana Tourism Authority: Ntonso Adinkra Cloth Village",
          url: "https://visitghana.com/ntonso-adinkra-cloth-village/",
          note: "Documents the Ntonso visitor centre and guided stages of adinkra work.",
        },
        {
          title: "This Is Kumasi: Ntonso Adinkra Craft Village",
          url: "https://thisiskumasi.com/tourist-guide/ntonso-adinkra-craft-village/",
          note: "Local context, symbols and the village as a place to see the craft.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Ghana",
    countrySlug: "ghana",
    regionSlug: "ashanti-region",
  },
  {
    slug: "ashanti-follow-a-royal-object-through-manhyia",
    field: "witness",
    title: "Follow one royal object through the Manhyia Palace Museum",
    place: "Kumasi, Manhyia Palace Museum",
    summary:
      "Ask the museum guide about the role of one object in a room of royal possessions. Learn who used it and who was meant to see it.",
    kernel:
      "Start in the public museum and ask which room gives the clearest introduction to the Asantehene and the royal household. Choose one displayed object with the guide and ask how its setting or use changed over time. Stay for a brief pause outside before leaving.",
    rootedness:
      "The public museum interprets Asante royal history from a former residence. Objects, furniture and the rooms in which they are displayed allow a more grounded reading of authority than a list of kings alone.",
    shift:
      "See the difference between an impressive object in a case and the role it once served.",
    humanReturn:
      "Carry one exact detail into your later conversations with textile makers.",
    responsibility:
      "Dress with care and ask which grounds are open. Personal photography is prohibited inside the galleries. Follow the museum’s instructions in and around the palace complex.",
    evidence:
      "The museum publishes its public admissions and interior photography rules. Ghana Tourism Authority describes the former residence and collection. The image is the public museum exterior.",
    duration: "Allow about 60 to 90 minutes.",
    participation:
      "Ticketed public museum visit. Ask about the tour language on arrival.",
    access:
      "Enter the public Manhyia Palace Museum in Kumasi. The museum lists 09:00 to 17:00 each day and accepts walk-ins. Check the museum’s latest guidance around ceremonies and holidays.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://manhyiapalacemuseum.org/contact-us/",
      sources: [
        {
          title: "Manhyia Palace Museum: visitor FAQ",
          url: "https://manhyiapalacemuseum.org/contact-us/",
          note: "Current hours, how to visit and restrictions on photographs.",
        },
        {
          title: "Manhyia Palace Museum: tours",
          url: "https://manhyiapalacemuseum.org/book-a-tour/",
          note: "The museum’s admission and visitor tour categories.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Ghana",
    countrySlug: "ghana",
    regionSlug: "ashanti-region",
  },
  {
    slug: "vorumaa-read-the-town-in-the-schoolhouse",
    field: "witness",
    title: "Read Võru from inside the old Krümmer schoolhouse",
    place: "Võru, Võrumaa Museum",
    summary:
      "Find the town’s first streets, a Bronze Age settlement and the Võro language in the small museum above the lake.",
    kernel:
      "Begin with the exhibits on Tamula and Võru’s foundation. Follow the line from settlement to town on the museum’s maps, then listen for a place name or word you recognise in the Võro sections. Ask staff which displays have the best interpretation in the language you use.",
    rootedness:
      "The regional museum occupies the old Krümmer schoolhouse on Katariina allee. It tells the history of the town and the wider region through objects connected to farming, language, settlement and daily work.",
    shift:
      "See a regional language through the institutions and places that keep it visible.",
    humanReturn:
      "Take one place name down the hill to the shore and see what the map leaves out.",
    responsibility:
      "Check the open displays before making a special trip. Ask about access inside the historic building and follow its current photography rules.",
    evidence:
      "The Old Võromaa museum network documents public hours, the address and the collection. The image is the public approach to the museum.",
    duration: "Allow an hour for the regional displays.",
    participation: "Independent museum visit with ticket.",
    access:
      "Use Katariina allee 11. Normal public days are Wednesday to Sunday. The museum lists 10:00 to 17:00 from November to February and 10:00 to 18:00 from March to October. Closed on public holidays.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://vanavorumaamuuseumid.ee/kontaktid/",
      sources: [
        {
          title: "Vana-Võromaa Museums: contacts and hours",
          url: "https://vanavorumaamuuseumid.ee/kontaktid/",
          note: "Lists the Võrumaa Museum and its seasonal daily hours.",
        },
        {
          title: "Museum Card: Võrumaa Museum",
          url: "https://muuseumikaart.ee/en/museums/voru-county-museum/",
          note: "Describes the Tamula, town history and Võro language exhibits.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Estonia",
    countrySlug: "estonia",
    regionSlug: "vorumaa",
  },
  {
    slug: "vorumaa-follow-the-town-to-the-tamula-bridge",
    field: "move",
    title: "Follow Võru down to the Roosisaare bridge",
    place: "Võru, Lake Tamula",
    summary:
      "Walk from the old street toward the lake. Follow the public lakeside path to the bridge and take a look back at the town.",
    kernel:
      "Come down Katariina allee and use the promenade toward the Roosisaare bridge. Let the road and shoreline do the navigation. Along the way notice at least one spot where the old town gets hidden by trees or opens to the horizon again. End at the bridge or turn back sooner if it is icy.",
    rootedness:
      "Tamula is part of the daily landscape of Võru. The shore had settlement long before the modern town. The public walkway now links the urban shore to the bridge towards Roosisaare.",
    shift: "Read the town from the low line where its streets reach the water.",
    humanReturn:
      "Look back from the bridge and see if you can identify the street you came down.",
    responsibility:
      "Use the public route and check for ice or works. Treat this as a shore walk. Keep off the ice and follow posted lake and bridge restrictions.",
    evidence:
      "Visit Estonia and Võru’s own walking map document the promenade, bridge and public approach.",
    duration: "Allow 35 to 60 minutes including the trip back.",
    participation: "Self-guided public walk.",
    access:
      "Join the promenade at the town end near Hotell Tamula and follow it toward Roosisaare. The dedicated lakeside section is about 800 metres each way.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://visitestonia.com/en/lake-tamula-beach-and-the-beach-promenade",
      sources: [
        {
          title: "Visit Estonia: Tamula beach promenade",
          url: "https://visitestonia.com/en/lake-tamula-beach-and-the-beach-promenade",
          note: "Gives the route length, starting point and bridge.",
        },
        {
          title: "Visit Võru: walking map",
          url: "https://www.visitvoru.ee/files/jalutuskaik/Voru_linna_jalutuskaik_A3.pdf#page=2",
          note: "Municipal visitor map of the shore and bridge.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Estonia",
    countrySlug: "estonia",
    regionSlug: "vorumaa",
  },
  {
    slug: "lofoten-see-why-a-church-needed-so-many-seats",
    field: "witness",
    title: "See why Kabelvåg needed a church of this size",
    place: "Kabelvåg, Vågan Church",
    summary:
      "Read the doors, windows and unusually large timber church from the grounds of a fishing parish that once grew enormously each winter.",
    kernel:
      "Approach the church on the public grounds and look at the front. Walk around only where the approach is open and compare the width of the building with the height of the tower. If the parish has announced visitor access, ask what drove the number of seats inside. Otherwise use the exterior and read its seasonal story before leaving.",
    rootedness:
      "For centuries, fishing crews attended church around Kabelvåg. The building that opened in 1898 is far larger than the settlement might suggest because the winter fishery brought so many additional people to the parish.",
    shift:
      "Read a building’s capacity as a clue to a town’s seasonal population.",
    humanReturn:
      "Think about which public buildings in your town quietly admit that it changes size over the year.",
    responsibility:
      "Treat it as an active church and graveyard. Observe parish rules and avoid interrupting a service or funeral. Skip an icy path and keep to safe approaches from the road.",
    evidence:
      "The parish identifies the church and location. Visit Lofoten documents the fishery connection and limited interior access. Siri Wolland photographed the church in winter.",
    duration:
      "Allow 25 to 45 minutes for the exterior. Interior opening varies by season.",
    participation:
      "Public view from the grounds. Interior only during advertised access.",
    access:
      "Use the signed road access by Kjerkvågen east of Kabelvåg. Check the parish directly for visiting hours before planning an interior visit.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.lofotkatedralen.no/index.php",
      sources: [
        {
          title: "Church in Vågan: parish information",
          url: "https://www.lofotkatedralen.no/index.php",
          note: "Parish source for the wooden church, address and programme.",
        },
        {
          title: "Visit Lofoten: the Lofoten Cathedral",
          url: "https://visitlofoten.com/en/lofotkatedralen/",
          note: "Documents the building and seasonal fishing population. Verify visitor hours with the parish.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Norway",
    countrySlug: "norway",
    regionSlug: "lofoten",
  },
  {
    slug: "lofoten-follow-a-harbour-built-between-islands",
    field: "move",
    title: "Follow the sheltered side of Henningsvær",
    place: "Henningsvær, inner harbour",
    summary:
      "Walk the village’s public route by the inner harbour. See what fits in the narrow space between the quays, houses and boats.",
    kernel:
      "Park at the edge or use the bus. Walk across the public village streets from the bridgehead toward the inner harbour and pause for the long view down the water. Compare the sheltered channel with the exposed shoreline outside it. Give fishing vehicles room and leave working quays to the people using them.",
    rootedness:
      "Henningsvær’s shape has much to do with the shelter between its small islands. Boats, places of work and homes share the same surroundings. The main fishing season changes what you see at the harbour.",
    shift:
      "Understand the geography of a working fishing village before looking for a postcard view.",
    humanReturn:
      "Find the one corner where the water suddenly looks much calmer than the sea you saw on the way in.",
    responsibility:
      "Walk only on public streets and signed paths. Respect private quays and open driveways, yield to road traffic and do not touch fishing gear or drying fish. Ice, wind and limited daylight can shorten the walk.",
    evidence:
      "The Henningsvær community guidelines and Northern Norway’s visitor information document the fishing village, walking approach and visitor boundaries. The photograph shows the inner harbour.",
    duration: "Allow 45 to 75 minutes without a gallery visit.",
    participation: "Independent village walk.",
    access:
      "Use the public car park or a current bus from Kabelvåg or Svolvær. Check the last service before setting out. Follow local signs rather than entering the quays.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://aeco.no/guideline/community-and-research-station/henningsvaer-community-guidelines/",
      sources: [
        {
          title: "Henningsvær community visitor guidelines",
          url: "https://aeco.no/guideline/community-and-research-station/henningsvaer-community-guidelines/",
          note: "Current local boundaries, fishing activity and village context.",
        },
        {
          title: "Northern Norway: walk around Henningsvær",
          url: "https://arcticnorway.com/discover/coastal-culture/henningsvaer-fishing-village/",
          note: "Describes streets, bridgehead and the relationship between village and harbour.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Norway",
    countrySlug: "norway",
    regionSlug: "lofoten",
  },
  {
    slug: "takaoka-follow-three-gates-into-a-courtyard",
    field: "witness",
    title: "Follow Zuiryūji’s straight line from the gate to the hall",
    place: "Takaoka, Zuiryūji",
    summary:
      "Walk the central approach, then use a side corridor to see what the straight line through the temple leaves out.",
    kernel:
      "Follow the public approach in order. From the first gate, find the next roof on the same line. At the Buddha Hall, look back or step sideways into the permitted corridor. Compare the clear view along the axis with the partial views under the eaves.",
    rootedness:
      "The seventeenth-century complex is associated with the Maeda family and the founding of Takaoka. Its gate, Buddha Hall and Dharma Hall are aligned within the cloister.",
    shift:
      "See how a layout determines what you notice before you enter a room.",
    humanReturn:
      "Use the side path to see one detail you missed when walking straight ahead.",
    responsibility:
      "Keep to the public corridors, follow the temple’s signs and keep quiet around worship. Some areas and photography may be restricted.",
    evidence:
      "Toyama’s visitor office confirms the paid public visit. The national-treasure database identifies the building sequence. The image is the interior of the Buddha Hall.",
    duration: "45 to 75 minutes at the normal visitor pace.",
    participation: "Ticketed, self-guided visit.",
    access:
      "Enter Zuiryūji from the southern Takaoka Station side. The temple normally opens at 09:00 and closes earlier from 10 December through January. Check last admission and exceptional dates.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://visit-toyama-japan.com/en/places-to-go/21009",
      sources: [
        {
          title: "Visit Toyama: Zuiryūji Temple",
          url: "https://visit-toyama-japan.com/en/places-to-go/21009",
          note: "Current public admission, hours and historical setting.",
        },
        {
          title: "National Treasure Buildings database: Zuiryūji",
          url: "https://hosp.jp/kokuho/en/s/19.html",
          note: "Names the gate and two halls connected by covered corridors.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "takaoka",
  },
  {
    slug: "takaoka-find-the-firebreak-in-a-street-wall",
    field: "move",
    title: "Find the fireproof details on Yamachōsuji",
    place: "Takaoka, Yamachōsuji",
    summary:
      "Follow a short merchant street and see how thick walls, shutters and edges were built to resist another fire.",
    kernel:
      "Walk along the public pavement near the Mikurumayama Museum. Look for an earthen-wall storehouse, then compare the openings and thickness of its facade with the next building. Stay on the same side when the pavement is narrow and make the house exteriors the reliable part of the visit.",
    rootedness:
      "After the great Meiji-period fire, merchants used fire-resistant construction on Yamachōsuji. The preserved streetscape makes those decisions visible close to a working town centre.",
    shift:
      "See a row of attractive facades as a practical response to a danger.",
    humanReturn:
      "Find one element you could explain using the wall’s job rather than its age.",
    responsibility:
      "Use the public pavement and keep out of private thresholds. Confirm current public admission separately before planning to enter a designated house or museum.",
    evidence:
      "The regional tourism authority and city visitor map describe the storehouses and public approach.",
    duration: "35 to 60 minutes for the street.",
    participation: "Free public street walk. Building admission is separate.",
    access:
      "From Takaoka Station, follow the city map towards the Mikurumayama Museum and Yamachōsuji. Plan around snow or heavy rain.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://visit-toyama-japan.com/en/travel-inspiration/takaoka_history",
      sources: [
        {
          title: "Visit Toyama: historic Takaoka on foot",
          url: "https://visit-toyama-japan.com/en/travel-inspiration/takaoka_history",
          note: "Documents the storehouses, reason for the walls, Sugano residence and station approach.",
        },
        {
          title: "Takaoka city tourism map",
          url: "https://www.takaoka.or.jp/lsc/upfile/download/0000/0048/48_1_file.pdf#page=3",
          note: "Locates the district, temple and related visitor sights.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "takaoka",
  },
  {
    slug: "bettys-bay-watch-the-penguins-own-the-shore",
    field: "nature",
    title: "Watch the penguins choose their way around Stony Point",
    place: "Betty’s Bay, Stony Point Nature Reserve",
    summary:
      "Stand still on the visitor boardwalk and watch how African penguins move between the vegetation and rocks on a working coastal colony.",
    kernel:
      "Follow the signed boardwalk and find a place where you can stop without blocking other visitors. Look alternately at the rocks and the vegetation. If birds cross or pause, leave them the time and space to move on. Watch from the same spot rather than following an individual bird.",
    rootedness:
      "Stony Point is one of the African penguin’s land-based colonies. CapeNature’s day route gives visitors a place to watch while keeping the colony’s paths open.",
    shift:
      "Notice the tracks the birds use and how different they can look from a human route.",
    humanReturn:
      "Leave with one observation about the habitat rather than how close you got.",
    responsibility:
      "Remain on the public boardwalk. Never touch, feed, pursue or block wildlife. Follow staff guidance around closures, season and biosecurity. Use quiet observation and keep lenses at a respectful distance.",
    evidence:
      "CapeNature confirms the current ticketed facility and boardwalk. A licensed Derek Keats photograph records a bird at Stony Point.",
    duration:
      "Allow 45 to 75 minutes for the boardwalk, including time to pause.",
    participation: "Self-guided viewing from designated public areas.",
    access:
      "Use the CapeNature day visitor route from Porter Road. Check last entry and reserve closures. Card payment may be required.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.capenature.co.za/reserves/stony-point-nature-reserve",
      sources: [
        {
          title: "CapeNature: Stony Point Nature Reserve",
          url: "https://www.capenature.co.za/reserves/stony-point-nature-reserve",
          note: "Current public access, penguin colony and visitor infrastructure.",
        },
        {
          title: "CapeNature: 2026 Stony Point day visitor sheet",
          url: "https://www.capenature.co.za/uploads/files/Info-Sheet-Day-Visitors-Stony-Point-2026.pdf#page=1",
          note: "Detailed access, directions and visitor information.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "South Africa",
    countrySlug: "south-africa",
    regionSlug: "bettys-bay",
  },
  {
    slug: "bettys-bay-follow-the-dry-side-of-the-dunes",
    field: "move",
    title: "Read the dune line from Betty’s Bay Main Beach",
    place: "Betty’s Bay, Main Beach",
    summary:
      "Walk a short stretch of public sand and find where the ocean meets the plants that keep the dunes in place.",
    kernel:
      "Use a signed public entrance from the parking area. Stay on open sand and walk parallel to the shore until the wind, tide or footing asks you to turn around. Look back at the dune edge and the mountain outline rather than cutting across the vegetation.",
    rootedness:
      "At Betty’s Bay, the shore joins a strip of settlement to coastal habitat. The municipality and local conservancy channel foot traffic to established access routes through the dunes.",
    shift:
      "See how the dunes give the town a different edge from the road behind it.",
    humanReturn:
      "Use the short return walk to see the mountains from a different angle.",
    responsibility:
      "Go in daylight and stay on dry public sand. Avoid rough sea, isolated areas and restoration closures. Do not enter the water on this route. Stay out of dunes and keep clear of seals or other wild animals.",
    evidence:
      "Municipal records show the Main Beach access area and management of the dunes. The photograph is of the settlement and coast seen from Stony Point.",
    duration: "30 to 50 minutes, depending on weather and daylight.",
    participation: "Short public shore walk.",
    access:
      "Find signed Main Beach access near Myrica Road. Follow live local notices and ask locally if the main access is affected by works or wind.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.overstrand.gov.za/strategies-plans-and-frameworks/management-plan-for-the-bettys-bay-beach-final-draft/?layout=file#page=44",
      sources: [
        {
          title: "Overstrand Municipality: Betty’s Bay Main Beach access plan",
          url: "https://www.overstrand.gov.za/strategies-plans-and-frameworks/management-plan-for-the-bettys-bay-beach-final-draft/?layout=file#page=44",
          note: "Identifies public parking, signposted dune access and conservation areas.",
        },
        {
          title: "Betty’s Bay Conservancy: living in the biosphere",
          url: "https://bettysbayconservancy.co.za/wp-content/uploads/2024/12/BIOSPHERE-LIVING-ON-YOUR-HOLIDAY-IN-BETTYS-BAY-24-12-2024-Final-version.pdf#page=4",
          note: "Practical guidance for visitors, public areas and wildlife.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "South Africa",
    countrySlug: "south-africa",
    regionSlug: "bettys-bay",
  },
  {
    slug: "nassau-see-how-a-carved-passage-changes-the-city",
    field: "move",
    title: "Follow the cut in the limestone at Nassau’s Queen’s Staircase",
    place: "Nassau, Queen’s Staircase",
    summary:
      "Enter Nassau’s limestone passage at street level. Follow the tool-cut rock towards the old fort route, where the shape of the city changes.",
    kernel:
      "Start at the public entrance by Elizabeth Avenue. In the passage, look at the rock beside the stairs before looking up. The walls and the climb show the scale of work that made the shortcut. Stop at the foot if the steps are wet or if the upper works require it.",
    rootedness:
      "The passage was carved by enslaved labourers in the 1790s to connect Nassau to the Fort Fincastle area. Its later name honours Queen Victoria. The route and the name tell different parts of its history.",
    shift:
      "Notice the people whose work made the passage possible as well as the history it was later named for.",
    humanReturn:
      "Look at the rough face of the stone before turning back into the city.",
    responsibility:
      "Visit by daylight. Steps can be slippery, so follow barriers and turn back if the route is wet. Fort and water tower access are separate and may be restricted.",
    evidence:
      "The Bahamas Ministry of Tourism documents the entrance, stairway and labour history. The promotion board documents restoration. The photograph shows the public staircase.",
    duration: "20 to 40 minutes, longer if you stop for the history.",
    participation: "Public outdoor observation and optional stair climb.",
    access:
      "Enter from Elizabeth Avenue South. Check conditions locally before counting on the stairs or the connection beyond the top. Do not rely on access to the fort.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.bahamas.com/plan-your-trip/things-to-do/the-queens-staircase",
      sources: [
        {
          title: "The Bahamas: the Queen’s Staircase",
          url: "https://www.bahamas.com/plan-your-trip/things-to-do/the-queens-staircase",
          note: "Confirms location, limestone and the labour behind it.",
        },
        {
          title: "Nassau and Paradise Island: restoration",
          url: "https://www.nassauparadiseisland.com/press-media/nassau-paradise-island-promotion-board-announces-restoration-of-iconic-destination",
          note: "Documents the staircase restoration and its ongoing maintenance arrangements.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "The Bahamas",
    countrySlug: "the-bahamas",
    regionSlug: "new-providence",
  },
  {
    slug: "nassau-pick-a-bahamian-artist-and-go-back",
    field: "witness",
    title: "Look twice at one Bahamian artist in Villa Doyle",
    place: "Nassau, National Art Gallery of The Bahamas",
    summary:
      "Choose one work in the National Art Gallery. See how it changes after you have looked at the nearby voices the gallery puts it beside.",
    kernel:
      "Read the current exhibition titles on the way in. Choose one work and give it a first look before reading the label. Follow the label’s place or material into another work, then come back. Ask what the gallery is showing from the national collection on your date.",
    rootedness:
      "Villa Doyle now houses the national gallery. Its historic rooms and grounds are used for work by artists with a relationship to The Bahamas, including contemporary work that changes the picture a visitor sees outside.",
    shift:
      "Read Nassau through a Bahamian artist’s decision about colour, material or point of view.",
    humanReturn:
      "Take an artist’s name with you as a place to begin when you next encounter Bahamian art.",
    responsibility:
      "Follow gallery permissions. Personal non-flash photography and commercial reproduction have different rules. Some rooms may change during installation.",
    evidence:
      "The national gallery documents its public admission, exhibitions and photography. The photograph shows its historic Villa Doyle building.",
    duration: "Allow 60 to 90 minutes.",
    participation: "Independent ticketed gallery visit.",
    access:
      "Enter from West and West Hill Streets. The gallery normally closes on Mondays and public holidays. Check admission and whether the rooms you want are open.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://nagb.org.bs/admission/",
      sources: [
        {
          title: "National Art Gallery of The Bahamas: plan your visit",
          url: "https://nagb.org.bs/admission/",
          note: "Visitor information, location and access to Villa Doyle.",
        },
        {
          title: "National Art Gallery of The Bahamas: visitor FAQ",
          url: "https://nagb.org.bs/faqs/",
          note: "Photography rules, gallery spaces and other practical information.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "The Bahamas",
    countrySlug: "the-bahamas",
    regionSlug: "new-providence",
  },
  {
    slug: "bizerte-read-the-vieux-port-from-the-bridge",
    field: "move",
    title: "Read Bizerte’s old harbour from the small bridge",
    place: "Bizerte, Vieux Port and Ksiba",
    summary:
      "Follow the old basin from the public quays to the bridge. See how the boats, fortifications and town fit around the narrow water.",
    kernel:
      "Start on a public quay and find a clear route to the small bridge across the old harbour. Pause before and after the crossing to compare how much of the basin each side shows. Walk a short stretch of the outer quay if it is open and return through the public way.",
    rootedness:
      "Bizerte’s older harbour takes up a compact basin beneath the fortifications. The small craft and streets around it show how the water is part of the town rather than its outer boundary.",
    shift:
      "See a port’s shape through the routes it protects from the larger water beyond.",
    humanReturn:
      "Remember where the old walls first come into view by the boats.",
    responsibility:
      "Use public waterfront paths, keep away from restricted maritime and military structures, and do not enter working quays or photograph identifiable workers without asking.",
    evidence:
      "Discover Tunisia documents Bizerte’s old waterfront and history. The photograph records the actual old harbour.",
    duration: "30 to 50 minutes for the public quays and bridge.",
    participation: "Independent public walk.",
    access:
      "Head for Vieux Port in central Bizerte. Keep to open quays and walk by daylight.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://discovertunisia.com/decouvrir/de-bizerte-a-dougga",
      sources: [
        {
          title: "Discover Tunisia: from Bizerte to Dougga",
          url: "https://discovertunisia.com/decouvrir/de-bizerte-a-dougga",
          note: "National tourism context for the old port’s shape and role.",
        },
        {
          title: "Discover Tunisia visitor brochure: Bizerte and the north",
          url: "https://brochures.discovertunisia.com/Catalogue_ontt_brochure_generale/img/catalogue-brochure_generale.pdf#page=21",
          note: "Connects the old harbour with the region covered by the route.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Tunisia",
    countrySlug: "tunisia",
    regionSlug: "bizerte",
  },
  {
    slug: "bizerte-read-the-reeds-from-ichkeul-trail",
    field: "nature",
    title: "Read the edge of Lake Ichkeul from a marked trail",
    place: "Bizerte Governorate, Ichkeul National Park",
    summary:
      "Follow an open visitor trail and notice how the reeds, exposed banks and water describe what the lake is doing that season.",
    kernel:
      "Ask at the entrance which visitor path is open and where to stand for a long view. Use binoculars if birds are far from shore. Start at the lake edge and look for the line where reeds interrupt the water. Use the ecomuseum if open to see why water levels and salinity matter.",
    rootedness:
      "Ichkeul takes fresh water in the rainy season and has a link to the sea through the Bizerte lagoon system. Its seasonal shifts sustain a habitat used by migratory waterbirds.",
    shift: "See a bird stopover as a changing wetland with a wider catchment.",
    humanReturn:
      "Carry away the outline of one habitat rather than trying to get close to its birds.",
    responsibility:
      "Keep to the route open for visitors. Do not enter reed beds or disturb birds and their habitats. Ask the authority about permits before arranging a guided visit.",
    evidence:
      "Tunisia’s environment agency describes the park and its visitor arrangements. UNESCO documents its seasonal hydrology and bird habitat.",
    duration: "Allow about 60 to 90 minutes for an open visitor route.",
    participation:
      "Independent observation on marked public visitor trails. Guided visits can require authorization.",
    access:
      "Confirm park and ecomuseum opening before leaving Bizerte. Use the staffed park approach and ask which sections are accessible. Skip the stop if access is restricted.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.anpe.nat.tn/Fr/parcichkeul_11_186",
      sources: [
        {
          title: "Tunisia environment agency: Parc Ichkeul",
          url: "https://www.anpe.nat.tn/Fr/parcichkeul_11_186",
          note: "Official park, visitor and authorization details.",
        },
        {
          title: "UNESCO: Ichkeul National Park",
          url: "https://whc.unesco.org/en/list/8/",
          note: "Wetland habitat, salinity and migratory waterbird context.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Tunisia",
    countrySlug: "tunisia",
    regionSlug: "bizerte",
  },
  {
    slug: "molinos-read-the-thick-walls-at-san-pedro",
    field: "witness",
    title: "Read the thick walls around San Pedro Nolasco in Molinos",
    place: "Molinos, Iglesia de San Pedro Nolasco",
    summary:
      "Start in the old centre with the earthen walls and solid bell tower of the village church, then look at how they sit against the dry hills.",
    kernel:
      "Use the public approach in the historic core. Pause at the church and compare the width of the walls with the small openings. Ask locally whether it is open for visitors. If the church is closed, follow only the public lanes around the building and look back at the profile from the square.",
    rootedness:
      "The historic church and the former governor’s house face one another in this part of Molinos. Salta’s dry valleys give the local building materials and deep shelter a practical context.",
    shift:
      "See a monument as an answer to light, shade and available material.",
    humanReturn:
      "Look for another doorway in town that handles the sun differently.",
    responsibility:
      "Keep to the public approach. Follow instructions during worship and avoid restricted interiors and photography.",
    evidence:
      "Argentina’s tourism authority identifies the church as a national monument. Salta’s guide places it in the old centre. The image shows the actual church.",
    duration:
      "30 to 50 minutes in the public lanes, depending on any interior access.",
    participation:
      "Independent exterior heritage visit. Interior access varies.",
    access:
      "Follow the signs for the historic old centre in Molinos. Ask the local information office about any open hours when you arrive.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://visitsalta.ar/valles-calchaquies/molinos/",
      sources: [
        {
          title: "Visit Salta: Molinos",
          url: "https://visitsalta.ar/valles-calchaquies/molinos/",
          note: "Regional tourism information for the old village and church.",
        },
        {
          title: "Visit Argentina: Molinos",
          url: "https://www.argentina.travel/en/activities/molinos",
          note: "National tourism listing and historic monument context.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Argentina",
    countrySlug: "argentina",
    regionSlug: "molinos",
  },
  {
    slug: "molinos-try-a-saltena-pastry-from-an-earthen-oven",
    field: "taste",
    title: "Taste a clay-oven empanada in Molinos",
    place: "Molinos, Hacienda de Molinos restaurant",
    summary:
      "Order an empanada at the old hacienda and notice what its clay oven does to the folded edge.",
    kernel:
      "Ask which empanadas have come from the oven, then start with the browning at the pleat. Compare that crisp edge with the soft filling. If the local bread is available, try a piece and compare the crusts. Ask about the filling before ordering.",
    rootedness:
      "Hacienda de Molinos describes a kitchen that uses a clay oven for empanadas and bread. An empanada is a more direct way into the cooking of Salta than a long tasting list at this stop.",
    shift:
      "See how an oven changes the same basic idea of dough around a filling.",
    humanReturn:
      "Remember how the edge feels before choosing another empanada elsewhere in the valley.",
    responsibility:
      "Check ingredients and cross-contact before eating. The old house is a working hotel and restaurant. Use the public dining area only.",
    evidence:
      "The restaurant identifies its clay-oven empanadas and publishes service times. The photograph is of Salta-style clay-oven empanadas from a separate source.",
    duration: "Allow about an hour for lunch.",
    participation:
      "Public restaurant lunch. Confirm a table and the dish before travelling out of your way.",
    access:
      "Use the restaurant at Hacienda de Molinos on Abraham Cornejo. The venue lists lunch from 12:30 to 16:00 each day. Ask staff about that day’s service.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.haciendademolinos.com.ar.vcct2603.avnam.net/restaurante",
      sources: [
        {
          title: "Hacienda de Molinos: restaurant and hours",
          url: "https://www.haciendademolinos.com.ar.vcct2603.avnam.net/restaurante",
          note: "First-party description of the oven, dish and public lunch hours.",
        },
        {
          title: "Visit Argentina: Molinos",
          url: "https://www.argentina.travel/en/activities/molinos",
          note: "National visitor context for a day in Molinos and the valley.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Argentina",
    countrySlug: "argentina",
    regionSlug: "molinos",
  },
  {
    slug: "sao-lourenco-go-by-steam-into-the-mantiqueira",
    field: "move",
    title: "Ride the old railway from São Lourenço to Soledade",
    place: "São Lourenço and Soledade de Minas, Trem das Águas",
    summary:
      "Take the heritage train out of town. Use the stop at Soledade to see what a railway station still means to the villages of the Mantiqueira.",
    kernel:
      "Board at São Lourenço station and look at the change from streets to farmland once the train leaves town. At Soledade, follow the crew’s timing and look at the station and any stalls open on the platform. Keep a little time to find the return carriage.",
    rootedness:
      "Preserved by the Brazilian railway heritage association, the line links two towns in the mineral-water region. The journey is useful for seeing how the old route fits the valley and where it used to stop.",
    shift:
      "Connect the railway on the map with the stations and small changes in the terrain.",
    humanReturn: "Leave time at the platform before the return whistle.",
    responsibility:
      "Use the rail operator’s safety and boarding instructions. Never cross the tracks outside the authorized route. Check the current train formation and access before travelling.",
    evidence:
      "The preservation association publishes the route, round trip and current reservation instructions. The photograph shows the service at Soledade.",
    duration:
      "Allow about two hours plus check-in, subject to the published timetable.",
    participation: "Booked heritage rail return with a short station stop.",
    access:
      "Use the operator’s current timetable, often weekends and selected holidays. Book the departure from São Lourenço and confirm the traction, timings and any access requirement.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.tremdasaguas.tur.br/",
      sources: [
        {
          title: "ABPF: official Trem das Águas",
          url: "https://www.tremdasaguas.tur.br/",
          note: "Operator, journey and departure town.",
        },
        {
          title: "Trem das Águas: visitor information",
          url: "https://www.tremdasaguas.tur.br/informacoes/",
          note: "Current departures, reservations, return and practical timing.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Brazil",
    countrySlug: "brazil",
    regionSlug: "sao-lourenco",
  },
  {
    slug: "sao-lourenco-order-cheese-bread-with-the-coffee",
    field: "taste",
    title: "Break a warm pão de queijo before the first sip",
    place: "São Lourenço, Café da Mara",
    summary:
      "Take a coffee and a warm cheese bread together. Compare its soft centre with what the coffee does to the next bite.",
    kernel:
      "Ask for a pão de queijo from the current batch and order a locally available coffee. Try the crumb before drinking, then take the same bite after a sip. If the counter can tell you the coffee’s origin, check it rather than assuming it came from the nearest farm.",
    rootedness:
      "Pão de queijo is an everyday Minas Gerais food. In São Lourenço, pairing one with coffee connects a familiar café stop to two products you will see again around the Mantiqueira.",
    shift:
      "Read a regional pairing through the way the two tastes change each other.",
    humanReturn: "Make a note of the roast or brewing method you liked.",
    responsibility:
      "Ask about dairy, eggs and cross-contact. Keep tables available for other customers and check the current café hours.",
    evidence:
      "São Lourenço’s visitor bureau documents the café and menu. State tourism identifies the foods in the regional context. The photo documents the pairing elsewhere in Minas Gerais.",
    duration: "25 to 45 minutes for a café stop.",
    participation: "Order at a public café.",
    access:
      "Find Café da Mara via the local bureau’s current map and check service for your date. Pão de queijo and specific coffees depend on the day.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl:
        "https://saolourencocvb.com.br/perfil/cafe-da-mara-coffee-coffee/",
      sources: [
        {
          title: "São Lourenço visitors bureau: Café da Mara",
          url: "https://saolourencocvb.com.br/perfil/cafe-da-mara-coffee-coffee/",
          note: "Names the café, specialty coffee and pão de queijo.",
        },
        {
          title: "Minas Gerais visitor calendar: Mantiqueira food culture",
          url: "https://www.minasgerais.com.br/portal/assets/docs/Calendario%20de%20Eventos%20Tur%C3%ADsticos%20de%20MG%202021.pdf#page=101",
          note: "Regional context for cheese, coffee and pão de queijo. Not used for today’s hours.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Brazil",
    countrySlug: "brazil",
    regionSlug: "sao-lourenco",
  },
  {
    slug: "kingston-walk-a-green-place-on-old-hope-road",
    field: "restore",
    title: "Follow an open path through Hope Gardens",
    place: "Kingston, Hope Royal Botanic Gardens",
    summary:
      "Make room for a quieter start in Kingston. Walk the public garden and compare the long lawns with the shade gathered around their edges.",
    kernel:
      "Enter from Old Hope Road and choose a public garden route just off the main lawn. Look at how a walkway gives views back to the hills. Pause in an open, staffed part of the garden and ask what paths are open if you plan to continue.",
    rootedness:
      "Hope started as an experimental garden for crops including cane, coffee and cacao. It is now a public green space used by people from the surrounding city and universities.",
    shift:
      "See both the history of experiments with crops and the place the garden has in everyday Kingston.",
    humanReturn:
      "Give yourself time to sit rather than trying to cover every section.",
    responsibility:
      "Go by daylight, stick to open public areas and arrange transport between stops. Do not feed or approach animals. Ticketing and hours for the Chinese Garden and zoo are separate.",
    evidence:
      "The garden’s FAQ gives current opening and separates its facilities. Jamaica National Heritage Trust gives the address and experimental-garden context.",
    duration: "60 to 75 minutes on open paths.",
    participation: "Self-guided admission to the public botanical gardens.",
    access:
      "Use the Old Hope Road main entrance. The operator’s FAQ lists 06:00 to 18:00. Check for events, holiday changes and which entrances are open.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://hrbg.org.jm/faq/",
      sources: [
        {
          title: "Hope Royal Botanic Gardens: public visitor FAQ",
          url: "https://hrbg.org.jm/faq/",
          note: "Current hours and visitor arrangements for the garden and separate facilities.",
        },
        {
          title: "Jamaica National Heritage Trust: Hope Botanical Gardens",
          url: "https://www.jnht.gov.jm/site_hope_botanical_garden.php",
          note: "Historic context, address and the public use of the gardens.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Jamaica",
    countrySlug: "jamaica",
    regionSlug: "kingston",
  },
  {
    slug: "kingston-break-through-the-crust-of-a-patty",
    field: "taste",
    title: "Break a Jamaican patty at Devon House Bakery",
    place: "Kingston, Devon House Bakery",
    summary:
      "Pick one patty at the Devon House courtyard. Break the pastry edge first, then notice what the filling does to the bite.",
    kernel:
      "Ask what has come out warm and choose a filling. The bakery is known for both familiar patties and versions such as curry goat when in stock. Find an open seat in the courtyard or use the designated eating area.",
    rootedness:
      "The patty is a common Jamaican lunch and snack. Devon House Bakery serves versions of it in a working food courtyard shared with other shops.",
    shift:
      "Notice the relation between the flaky edge and the changing fillings.",
    humanReturn:
      "Take one detail you can compare with a patty elsewhere in Jamaica.",
    responsibility:
      "Ask about allergens and heat before buying. Avoid marking a table while in the queue. Go by daylight and travel between stops by arranged transport.",
    evidence:
      "Devon House describes the bakery and its walk-up patty service. The Jamaica Tourist Board corroborates the local context. Xaymacan’s photograph shows a curry goat patty from the actual bakery.",
    duration: "Allow 25 to 45 minutes, depending on the bakery queue.",
    participation: "Walk-up bakery order.",
    access:
      "Find Devon House Bakery at the complex on Hope Road. Check the current opening and the availability of the filling you want.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl:
        "https://www.devonhouseja.com/restaurantsandshops/devon-house-bakery-",
      sources: [
        {
          title: "Devon House: the bakery",
          url: "https://www.devonhouseja.com/restaurantsandshops/devon-house-bakery-",
          note: "First-party listing, courtyard setting and patty service.",
        },
        {
          title: "Jamaica Tourist Board: finding a patty in Jamaica",
          url: "https://www.jtbonline.org/wp-content/uploads/Visit-Jamaica-Newsletter.pdf#page=6",
          note: "Bureau context and Devon House Bakery listing.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Jamaica",
    countrySlug: "jamaica",
    regionSlug: "kingston",
  },
  {
    slug: "sao-tome-read-a-defence-from-the-museum-court",
    field: "witness",
    title: "Read São Sebastião Fort from the museum courtyard",
    place: "São Tomé city, São Sebastião Fort",
    summary:
      "Visit the National Museum inside the fort and use one object to put the old harbour into historical context.",
    kernel:
      "Start at the fort entrance and check which museum rooms are open. Give one object or room a full look. Ask the museum staff what it had to do with colonial trade, religion or daily life. On leaving, take a look at the fort’s position above the water.",
    rootedness:
      "The sixteenth-century São Sebastião Fort helped defend the colonial port. It now houses the National Museum. The objects and the older walls have different stories to tell about trade and the people who lived here.",
    shift:
      "See a building designed for control repurposed as a place to examine the past.",
    humanReturn:
      "Remember one object that gives a human scale to the stonework.",
    responsibility:
      "Use the public museum route only. Ask about photography and avoid restricted harbour areas. Do not climb the walls or ignore any works around the approach.",
    evidence:
      "The national tourism portal documents the fort and museum. A local tour operator confirms it as a visitor stop. The image records its museum courtyard.",
    duration: "Allow 45 to 75 minutes. Confirm day and hours.",
    participation:
      "Public museum visit. Interpretation depends on staff and available languages.",
    access:
      "Use the public approach to São Sebastião Fort. A weekday morning gives the clearest window, subject to local confirmation. Ask about open rooms, tickets and last admission.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://turismo.gov.st/en/northern-sao-tome",
      sources: [
        {
          title: "São Tomé and Príncipe Tourism: city and fort",
          url: "https://turismo.gov.st/en/northern-sao-tome",
          note: "Official listing for the National Museum and fort.",
        },
        {
          title: "Navetur: city and historical sites",
          url: "https://navetur.st/index.php/services/excursions/63-sightseeing/302-city-tour-introduction-to-the-colonial-history",
          note: "Corroborates museum as a public visitor stop on a city tour.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "São Tomé and Príncipe",
    countrySlug: "sao-tome-and-principe",
    regionSlug: "sao-tome",
  },
  {
    slug: "sao-tome-follow-the-bay-from-the-public-marginal",
    field: "move",
    title: "Follow Ana Chaves Bay from an open stretch of the Marginal",
    place: "São Tomé city, Avenida Marginal 12 de Julho",
    summary:
      "Take one open section of São Tomé’s waterfront and see how the bay joins the old trade harbour and the city’s daily routes.",
    kernel:
      "Ask locally which central path is open and start on the public waterfront in daylight. Look towards the old harbour line and the opposite side of the bay. Turn back at any works or closed paths and use the busy streets for the return. The walk is complete with one broad view from a safe, open section.",
    rootedness:
      "The bay shaped where goods were shipped and where the city joined the sea. The Marginal is still a shared city route and is being improved for coastal protection and safer movement.",
    shift:
      "Recognise what a capital city gained and what it needs to protect from the sea.",
    humanReturn: "Look back at how the street pattern bends with the water.",
    responsibility:
      "Stay on open public pavement and do not enter the shore or construction areas. Keep away from harbour operations and arrange a short transfer if paths are cut by works or heavy traffic.",
    evidence:
      "Planning documents identify the public waterfront and harbour history. The project supervisor confirms ongoing works. The photo depicts the bay rather than a current completed boardwalk.",
    duration: "25 to 45 minutes on a confirmed open section.",
    participation: "Public self-guided walk, subject to local works.",
    access:
      "Use a central open stretch of the Marginal close to the city centre, only if locally confirmed. Ask your hotel or the visitor office about closures and safe crossings.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.eib.org/attachments/registers/160030937.pdf#page=237",
      sources: [
        {
          title: "São Tomé Marginal environmental study",
          url: "https://www.eib.org/attachments/registers/160030937.pdf#page=237",
          note: "Describes the public waterfront, old port and historic trade along the bay.",
        },
        {
          title: "IRD Engineering: the Marginal works",
          url: "https://irdeng.com/2026/03/26/progress-at-the-agua-grande-coastal-protection-and-marginal-road-reconstruction-project/",
          note: "Identifies the actual works and the road’s current role.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "São Tomé and Príncipe",
    countrySlug: "sao-tome-and-principe",
    regionSlug: "sao-tome",
  },
  {
    slug: "lafayette-break-a-boudin-biscuit-downtown",
    field: "taste",
    title: "Break a boudin biscuit in downtown Lafayette",
    place: "Lafayette, The French Press Downtown",
    summary:
      "Try the Lafayette version of a breakfast biscuit, with rice-rich Cajun boudin, bacon and south Louisiana cane syrup on the same plate.",
    kernel:
      "Order the boudin biscuit sliders if they are available. Taste one bite before adding more syrup. Notice how the crisp boudin, soft biscuit and sweet cane build up separately. If you have tried a plain boudin link, compare what the biscuit does to the balance.",
    rootedness:
      "Boudin is a rice-and-meat sausage with deep ties to Cajun Country. The French Press serves it in a breakfast format. Steen’s cane syrup is made in nearby Abbeville and brings another part of Acadiana to the plate.",
    shift:
      "Notice how an everyday sausage becomes a different meal without losing its distinctive filling.",
    humanReturn:
      "Remember the difference between sweetness cooked into a dish and syrup added at the table.",
    responsibility:
      "Confirm ingredients, allergens and availability. The biscuits contain pork and wheat. Make room for a weekend queue and check which branch you are booking.",
    evidence:
      "The restaurant’s current menu lists the sliders and the downtown branch. Louisiana Endowment for the Humanities documents the boudin tradition. Tom Head’s image shows a Lafayette French Press breakfast built around those same ingredients.",
    duration: "Allow 45 to 75 minutes on a weekend.",
    participation: "Independent sit-down breakfast or brunch.",
    access:
      "Choose the downtown location on East Vermilion Street. Confirm Sunday hours and whether reservations are available.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://thefrenchpresslafayette.com/menu/",
      sources: [
        {
          title: "The French Press: breakfast menu",
          url: "https://thefrenchpresslafayette.com/menu/",
          note: "The current boudin biscuit preparation and venue contacts.",
        },
        {
          title: "The French Press: downtown location",
          url: "https://thefrenchpresslafayette.com/downtown/",
          note: "Confirms the downtown address and published hours.",
        },
        {
          title: "Louisiana Endowment for the Humanities: Boudin",
          url: "https://64parishes.org/entry/boudin",
          note: "Historical and regional context for rice-filled boudin.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "lafayette-louisiana",
  },
  {
    slug: "lafayette-read-the-joins-at-vermilionville",
    field: "witness",
    title: "Read the wooden joins in a Creole house yard",
    place: "Lafayette, Vermilionville",
    summary:
      "Walk through a reconstructed village and look closely at the timber framework that remained useful in Louisiana’s humid landscape.",
    kernel:
      "Find Maison Broussard on the public grounds. Compare its main structure and the small timber outbuilding. Look for exposed wooden joints and ask a costumed interpreter, if one is working nearby, about which materials were local and what residents used the smaller building for.",
    rootedness:
      "Vermilionville brings historic buildings and reconstructions together on one site. Maison Broussard dates to the early nineteenth century. Its buildings are a way to ask how Creole and Acadian households adapted construction and work to Louisiana.",
    shift:
      "Read the spaces where people worked as carefully as the rooms where they entertained.",
    humanReturn:
      "Leave with a detail you can recognise in another regional building.",
    responsibility:
      "Stay on the public visitor route and ask before photographing craftsmen or interpreters. Demonstrations and open interiors vary.",
    evidence:
      "The district identifies Maison Broussard and the site’s houses, and Lafayette Travel describes the heritage campus and visitor access. The photo documents the small timber structure at Maison Broussard.",
    duration: "Allow 60 to 90 minutes before the dance.",
    participation: "Public heritage visit. An interpreter may be on site.",
    access:
      "Confirm open buildings and admissions with Vermilionville before you go. Arrive in time to visit the houses before the scheduled Sunday music.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://bayouvermiliondistrict.org/homes/",
      sources: [
        {
          title: "Vermilionville: Historic homes",
          url: "https://bayouvermiliondistrict.org/homes/",
          note: "First-party identification and historical context for the houses.",
        },
        {
          title: "Lafayette Travel: Vermilionville",
          url: "https://www.lafayettetravel.com/listing/vermilionville-living-history-museum-%26-folklife-park/1393/",
          note: "Destination visitor information and setting.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "lafayette-louisiana",
  },
  {
    slug: "baku-follow-a-carpet-to-its-edges",
    field: "witness",
    title: "Follow the border of an Azerbaijani carpet in Baku",
    place: "Baku, Azerbaijan National Carpet Museum",
    summary:
      "Choose one woven piece at the Carpet Museum and let its border show you how the rest of the design holds together.",
    kernel:
      "Ask which pile and flat-weave textiles are currently on view. Choose one piece and follow the border around the corners. Then compare a single repeated form in the centre and the border. If a museum demonstration is running, watch how the maker approaches a change of colour.",
    rootedness:
      "Azerbaijani carpet weaving draws on distinct regional materials, forms and workshop histories. The museum’s collections put weaving tools, old pieces and the knowledge of making in the same visit.",
    shift: "See a border as a series of decisions made on a loom.",
    humanReturn: "Take one visual habit into another textile collection.",
    responsibility:
      "Ask about photography and current floor access. A weaving session requires separate confirmation. Some historic works are rotated for conservation.",
    evidence:
      "The museum publishes admission and visiting hours. Its Google Arts & Culture partnership documents the breadth of the collection. The photograph shows a carpet in the Baku museum from an earlier display.",
    duration: "Allow 60 to 90 minutes.",
    participation: "Self-guided public museum visit.",
    access:
      "Use the museum’s plan-your-visit page for opening, last admission and ticket arrangements. Check availability if you want to see a demonstration.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://azcarpetmuseum.az/plan-your-visit",
      sources: [
        {
          title: "Azerbaijan National Carpet Museum: plan your visit",
          url: "https://azcarpetmuseum.az/plan-your-visit",
          note: "First-party details for visiting the public museum.",
        },
        {
          title: "Google Arts & Culture: Azerbaijan National Carpet Museum",
          url: "https://artsandculture.google.com/partner/azerbaijan-carpet-museum",
          note: "Collection context supplied by the museum.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Azerbaijan",
    countrySlug: "azerbaijan",
    regionSlug: "baku",
  },
  {
    slug: "baku-ride-the-grade-above-the-boulevard",
    field: "move",
    title: "Ride the funicular up from the Caspian boulevard",
    place: "Baku, Baku Funicular",
    summary:
      "Board at the foot of the hill and watch how a few minutes on rails bring the coastline’s curve into view.",
    kernel:
      "Find the lower station near the boulevard and look back at the water before boarding. At the top, use the open public viewing paths to see how the hill, dense centre and Caspian shoreline meet. If both stations are open, ride back down or take a short walk on the marked paths.",
    rootedness:
      "The funicular links the low boulevard with Baku’s higher ground. It makes a difference in elevation visible that is easy to miss from the street.",
    shift: "Understand the city’s layers by moving between them.",
    humanReturn: "Remember a coastline by following it from a new height.",
    responsibility:
      "Check the last ride and any operational pause at the station. Path access and the view can be affected by wind. Keep to open public paths.",
    evidence:
      "The Azerbaijan Tourism Board identifies the funicular and the boulevard connection. A current local visitor guide documents the lower and upper stations. The photograph depicts the actual funicular cabin.",
    duration: "Allow 45 to 75 minutes including time at the viewpoint.",
    participation: "Public ticketed funicular and a self-guided viewpoint.",
    access:
      "Start at the lower station opposite the boulevard. Consult posted hours on arrival and leave room for a midday service break.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://b04-ep-media-prod.azureedge.net/pickerdocuments/ATB_Baku_City_Broshure_ENG_572681_original.pdf#page=12",
      sources: [
        {
          title: "Azerbaijan Tourism Board: Baku city guide",
          url: "https://b04-ep-media-prod.azureedge.net/pickerdocuments/ATB_Baku_City_Broshure_ENG_572681_original.pdf#page=12",
          note: "Official city route information on the funicular and public viewpoint.",
        },
        {
          title: "Inn.az: Baku funicular visitor guide",
          url: "https://inn.az/en/blog/baku-funicular-ticket-prices-opening-hours-and-visitor-guide-for-2026",
          note: "Corroborates station locations and operational access. Confirm the timetable on the day.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Azerbaijan",
    countrySlug: "azerbaijan",
    regionSlug: "baku",
  },
  {
    slug: "kopavogur-follow-the-karsnes-shore",
    field: "move",
    title: "Follow the shoreline around Kársnes",
    place: "Kópavogur, Kársnes coastal path",
    summary:
      "Walk the shore where a suburb meets two inlets and watch the view change as you round the peninsula.",
    kernel:
      "Start near Kópavogslaug and follow the public coastal route towards the headland. Pause where you can look across Fossvogur and again where the coast opens south. The full loop is an option if the weather and daylight are on your side. A shorter out-and-back is enough for the change in view.",
    rootedness:
      "Kársnes sits between two inlets in metropolitan Reykjavík. The coastal way links everyday neighbourhood walking routes with a view that takes in a wider stretch of the capital area.",
    shift:
      "Get your bearings through shoreline and wind rather than a list of neighbourhood names.",
    humanReturn:
      "Find one familiar feature on the horizon after the peninsula turns.",
    responsibility:
      "Check daylight, ice and wind. Stay on maintained public paths and leave space for people cycling. Use a short section if conditions are difficult.",
    evidence:
      "The Icelandic Tourist Board maps the public loop. Kópavogur identifies the municipal coastal area. The photo shows Fossvogur and the actual peninsula as a geographical point of reference.",
    duration:
      "Allow 75 to 105 minutes for the full loop in good conditions, or 30 to 45 minutes for a short section.",
    participation: "Self-guided public coastal walk.",
    access:
      "Use the official route map from Kópavogslaug and follow any temporary diversions. Check weather and local path conditions.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.ferdamalastofa.is/en/moya/routes/karsneshringur-kopavogslaug",
      sources: [
        {
          title: "Icelandic Tourist Board: Kársnes loop",
          url: "https://www.ferdamalastofa.is/en/moya/routes/karsneshringur-kopavogslaug",
          note: "Published route from Kópavogslaug.",
        },
        {
          title: "Út um allt: Kársnes loop",
          url: "https://utumallt.is/en/route/karsnes-loop-kopavogslaug",
          note: "Local route map, exact distance and walking conditions.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Iceland",
    countrySlug: "iceland",
    regionSlug: "kopavogur",
  },
  {
    slug: "kopavogur-read-an-island-in-rock",
    field: "witness",
    title: "Read the age of an island through its rocks",
    place: "Kópavogur, Natural History Museum",
    summary:
      "Start with a volcanic rock in Kópavogur’s natural history exhibition and use one specimen to make sense of the island outside.",
    kernel:
      "Go to the Fragments of Earth’s History exhibition. Compare a volcanic specimen with something shaped or deposited by water. Look for what the display says the two materials have in common. If the labels leave you puzzled, ask the museum which example is easiest to recognise on a shore walk.",
    rootedness:
      "The natural history museum connects Icelandic landscapes with minerals, wildlife and living environments. In the capital area, the Fossvogur deposits nearby are one record of how the sea and glaciers shaped the land.",
    shift: "Treat a rock as an object that records change.",
    humanReturn:
      "Carry a better question about how the ground beneath the city formed.",
    responsibility:
      "Follow the museum’s photography rules and use displays actively open to the public. Leave natural material in place on any separate walk.",
    evidence:
      "The municipal museum documents the exhibition and current visitor hours. Reykjavík documents the Fossvogur geological site. The photo illustrates local geology at that site, across the inlet, outside the museum.",
    duration: "Allow 45 to 60 minutes.",
    participation: "Self-guided museum visit.",
    access:
      "Use the museum’s main entrance and check current hours. The published timetable lists Saturday opening and Sunday closure.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://natkop.kopavogur.is/en",
      sources: [
        {
          title: "Natural History Museum of Kópavogur: visit",
          url: "https://natkop.kopavogur.is/en",
          note: "Municipal museum hours and general visitor information.",
        },
        {
          title: "Natural History Museum: Fragments of Earth’s History",
          url: "https://natkop.kopavogur.is/brot-ur-aevi-jardar",
          note: "Describes the geological exhibition.",
        },
        {
          title: "City of Reykjavík: Fossvogsbakkar",
          url: "https://reykjavik.is/en/fossvogsbakkar",
          note: "Documents local geological deposits on the shore across the inlet.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Iceland",
    countrySlug: "iceland",
    regionSlug: "kopavogur",
  },
  {
    slug: "conaripe-follow-calafquen-from-the-town-shore",
    field: "move",
    title: "Follow Lake Calafquén from Coñaripe’s public shore",
    place: "Coñaripe, Lago Calafquén",
    summary:
      "Walk a stretch of the town’s lakeshore and take in how quickly a small paved street gives way to a broad mountain lake.",
    kernel:
      "Start on the public waterfront at the eastern end of Lake Calafquén. Walk on an open section until the view across the water widens. Pause and look for the way the shore folds into the wooded hills. A view from a safe, open section is enough if paths are muddy or blocked.",
    rootedness:
      "Coñaripe sits on the eastern shore of a lake long used by Mapuche Huilliche communities. The public route through town lets you see the connection between the lake and the settlement without assuming access to private shore or community land.",
    shift: "Find out why the town takes its form from the lake.",
    humanReturn:
      "Carry a recognisable view of Coñaripe into the hills beyond it.",
    responsibility:
      "Use public paths only. Stay off marked works and respect culturally restricted spaces. This is a walk rather than a swim. Local beach flags and posted rules govern any separate water activity.",
    evidence:
      "Panguipulli describes Coñaripe and its location. Chile’s Ministry of Public Works documents the local lakeshore and community consultation. The photograph shows the eastern Calafquén shoreline at Coñaripe.",
    duration: "Allow 35 to 60 minutes for an open lakeside section.",
    participation: "Independent waterfront walk.",
    access:
      "Ask in Coñaripe for the currently open public waterfront path. Walk the available section and return the same way if conditions are wet.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://sietelagos.cl/localidades-y-atractivos/conaripe/",
      sources: [
        {
          title: "Panguipulli Sietelagos: Coñaripe",
          url: "https://sietelagos.cl/localidades-y-atractivos/conaripe/",
          note: "Municipal visitor guide to the town and the shore.",
        },
        {
          title: "Chilean Ministry of Public Works: Coñaripe waterfront",
          url: "https://www.mop.gob.cl/archivos/2022/08/Informe_Final_PCI_Infraestructura_Turistica_Conaripe_Panguipulli.pdf#page=6",
          note: "Public project detail and local community context.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Chile",
    countrySlug: "chile",
    regionSlug: "los-rios",
  },
  {
    slug: "conaripe-hear-the-hosts-tell-pucuras-story",
    field: "gather",
    title: "Hear the hosts tell Pucura’s story at Fortín Mapuche",
    place: "Pucura, Fortín Mapuche",
    summary:
      "Book a family-led visit a short drive from Coñaripe. Hear why the site matters to its hosts and ask what is available from the kitchen.",
    kernel:
      "Arrange the public visit directly. Walk the route the host offers and ask which parts of the site are restored. If the kitchen is open, ask about tortillas cooked in embers or preserves from the area. Keep the visit to the places and activities your hosts actively offer.",
    rootedness:
      "The Fortín Mapuche in Pucura is curated by a local family on a site they connect to Mapuche Huilliche history. The story is carried in how the host interprets the place, its materials and the food they choose to serve.",
    shift:
      "Listen to the history of the shore through a person who has worked to preserve part of it.",
    humanReturn: "Keep one detail about Pucura in the words your host used.",
    responsibility:
      "Confirm public access before travelling. Ask about language, walking surface, dietary needs and permission to photograph. Use only the visitor route and ask before approaching any monument or private area.",
    evidence:
      "SERNATUR registers the operator and its public itinerary describes the short circuit and family food. Chile’s public heritage archive records Angélica Chincolef Huenuman’s account of the visit she leads.",
    duration:
      "Allow 60 to 90 minutes if the visit and food are both available.",
    participation:
      "Small public visitor programme by arrangement, normally in Spanish unless confirmed otherwise.",
    access:
      "Use the contact listed by SERNATUR for Fortín Mapuche, sector Pucura. Confirm the guided visit and whether food is being served that day.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://serviciosturisticos.sernatur.cl/14761-agencia-fortin-mapuche",
      sources: [
        {
          title: "SERNATUR: Agencia Fortín Mapuche",
          url: "https://serviciosturisticos.sernatur.cl/14761-agencia-fortin-mapuche",
          note: "Official operator listing for Pucura.",
        },
        {
          title: "SERNATUR: Coñaripe to Pucura",
          url: "https://chileestuyo.cl/itinerarios/conecta-con-la-sabiduria-huilliche/",
          note: "Public visitor itinerary describes the family route and food service.",
        },
        {
          title: "Memorias del Siglo XX: Angélica Chincolef Huenuman",
          url: "https://memoriasdelsigloxx.cl/601/articles-124493_archivo.pdf#page=12",
          note: "First-person public account of the hosts’ work and public guiding.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Chile",
    countrySlug: "chile",
    regionSlug: "los-rios",
  },
  {
    slug: "mindelo-read-the-island-by-the-market-counter",
    field: "taste",
    title: "Read the islands from a produce counter in Mindelo",
    place: "Mindelo, Mercado Municipal",
    summary:
      "Pick one unfamiliar fruit or staple in the covered municipal market and ask which island it came from and what it is used for.",
    kernel:
      "Start in the central aisle. Look for an unfamiliar fruit or vegetable before asking a vendor in Portuguese, if you can, how it is eaten and where it came from. Buy a small amount if it suits the day. A stallholder’s answer is a more useful guide to origin than the location of the stall.",
    rootedness:
      "The municipal market concentrates produce arriving in Mindelo, with stalls selling goods from São Vicente and other islands. The upstairs view helps you see how the working space is set out.",
    shift:
      "Read the islands through the routes that keep a daily market supplied.",
    humanReturn:
      "Take one practical ingredient or season to recognise elsewhere in Cabo Verde.",
    responsibility:
      "Keep the aisle open and ask before photographing people or displays. Bring small-denomination cash and check market hours locally.",
    evidence:
      "Cabo Verde Airports identifies the municipal market and its city setting. A local Mindelo guide describes its produce and upstairs café. The photo documents the working hall.",
    duration: "Allow 35 to 60 minutes in the morning.",
    participation:
      "Independent shopping and conversation as vendors have time.",
    access:
      "Find Mercado Municipal on Rua Lisboa, also called Rua de Libertad d’Africa. Check opening locally, particularly on Sundays and holidays.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://capeverdeairports.com/pt/mindelo-sao-vicente/",
      sources: [
        {
          title: "Cabo Verde Airports: Mindelo",
          url: "https://capeverdeairports.com/pt/mindelo-sao-vicente/",
          note: "Destination information identifying the municipal market as a distinct town stop.",
        },
        {
          title: "Mindelo Host: Digital city guide",
          url: "https://mindelohost.com/en/digital-guide",
          note: "Local guidance identifying the produce hall and nearby services.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Cabo Verde",
    countrySlug: "cabo-verde",
    regionSlug: "sao-vicente",
  },
  {
    slug: "mindelo-read-the-port-in-the-museum-of-the-sea",
    field: "witness",
    title: "Read Mindelo’s port through an object at the Museum of the Sea",
    place: "Mindelo, Museu do Mar",
    summary:
      "Climb into the Museu do Mar and follow one fishing or seafaring object back to the harbour outside.",
    kernel:
      "Choose one tool, vessel model or excavated object in the public galleries. Ask which kind of work it relates to and try to recognise that same relationship to the water when you return to the waterfront. If staff direct you to a reduced route, spend more time on one open room.",
    rootedness:
      "The Museu do Mar is in Mindelo’s replica of the Torre de Belém. It interprets the part fishing, navigation and trade have played in the city, with Porto Grande outside the door.",
    shift: "See a busy harbour through the tools people used to work on it.",
    humanReturn:
      "Keep a concrete example of what it takes to bring something ashore.",
    responsibility:
      "Confirm room and stair access. Follow photography rules and keep outside the working port. Ask about interpretation and open rooms on arrival.",
    evidence:
      "The Instituto do Património Cultural lists the site, regular hours and exhibits. The Cabo Verde government procurement page documents planned rehabilitation. The institute’s photograph shows actual maritime objects in one museum room.",
    duration: "Allow 45 to 60 minutes when the galleries are open.",
    participation:
      "Self-guided public museum visit, with staff questions if available.",
    access:
      "Check the institute’s current information before visiting. The regular published timetable is Monday through Friday 09:00 to 18:00 and Saturday 09:00 to 13:00. Works can change access.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://ipc.cv/en/museus/museu-do-mar/",
      sources: [
        {
          title: "Instituto do Património Cultural: Museu do Mar",
          url: "https://ipc.cv/en/museus/museu-do-mar/",
          note: "First-party museum information, photographs and normal visiting hours.",
        },
        {
          title: "Cabo Verde: Museu do Mar rehabilitation project",
          url: "https://ugpe.gov.cv/uploads/TDR_Museu_do_MAR_EN_FINAL_763da0bd11.pdf",
          note: "Public documentation on the building and planned works. Confirm current access with the museum.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Cabo Verde",
    countrySlug: "cabo-verde",
    regionSlug: "sao-vicente",
  },
  {
    slug: "barbados-read-a-prison-yard-at-the-garrison",
    field: "witness",
    title: "Read a Garrison courtyard at the Barbados Museum",
    place: "Bridgetown, Barbados Museum & Historical Society",
    summary:
      "Walk into a former military prison and use a museum gallery to understand the people and institutions that shaped the island.",
    kernel:
      "Start in the courtyard and look for the old building’s logic before choosing a gallery. Spend time with one object linked to social history and compare what the gallery says with the building you entered. The museum’s own labels and staff make a better guide than the façade alone.",
    rootedness:
      "The Barbados Museum occupies part of the former military prison at the Garrison. Its collections use an inherited colonial space to tell additional histories of the island.",
    shift:
      "Read a courtyard as an institution and then see how the museum asks you to look beyond it.",
    humanReturn:
      "Keep one story from the collections alongside your memory of the building.",
    responsibility:
      "Ask before taking photographs in the galleries. Some rooms may have steps or a separate access route. The reading room may require an appointment.",
    evidence:
      "The museum confirms entry from the Garrison and lists the galleries and normal hours. UNESCO documents the building ensemble in Historic Bridgetown and its Garrison. David Stanley photographed the actual museum.",
    duration: "Allow 60 to 90 minutes.",
    participation: "Independent public museum visit.",
    access:
      "Use the Garrison entrance, St Michael. Published regular opening is Monday to Saturday. Recheck holidays, available galleries and last admission.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://barbmuse.org.bb/Visit",
      sources: [
        {
          title: "Barbados Museum & Historical Society: visit",
          url: "https://barbmuse.org.bb/Visit",
          note: "Current visitor information, galleries and opening arrangements.",
        },
        {
          title: "UNESCO: Historic Bridgetown and its Garrison",
          url: "https://whc.unesco.org/en/list/1376/",
          note: "World Heritage context for Bridgetown and the Garrison.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Barbados",
    countrySlug: "barbados",
    regionSlug: "island-wide",
  },
  {
    slug: "barbados-follow-the-south-coast-at-hastings",
    field: "move",
    title: "Follow the shoreline east from Hastings",
    place: "Hastings, Richard Haynes Boardwalk",
    summary:
      "Walk the public boardwalk where a busy south-coast neighbourhood opens onto the sea.",
    kernel:
      "Start at an open access point in Hastings. Follow the boardwalk at an ordinary walking pace and pause at one of the places where the shore opens into view. Keep going towards Rockley if the whole path is dry and open. A shorter out-and-back leaves time to reach Oistins.",
    rootedness:
      "The Richard Haynes Boardwalk provides public space along a developed stretch of the south coast. Its position between the neighbourhood and the sea makes it more than a view from a hotel window.",
    shift: "Notice where the public walking route makes the shore feel open.",
    humanReturn:
      "Remember one curve of the coastline on your way to the fish market.",
    responsibility:
      "Stay on marked public paths and check the sea state. If spray or surf reaches the boardwalk, choose an inland route. This guide is for walking only.",
    evidence:
      "The Barbados Tourism Marketing Inc. guide identifies the public boardwalk and its route. Its photograph shows the actual coastline. Coastal Zone Management provides context on public coastal projects and access.",
    duration: "Allow 35 to 60 minutes for a short public walk.",
    participation: "Independent visit on open stretches of boardwalk.",
    access:
      "Use an open public access at Hastings. Check local diversions and turn around if work or weather blocks the path.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.visitbarbados.org/richard-haynes-boardwalk",
      sources: [
        {
          title: "Visit Barbados: Richard Haynes Boardwalk",
          url: "https://www.visitbarbados.org/richard-haynes-boardwalk",
          note: "Official destination page and documentation of the coastal route.",
        },
        {
          title: "Barbados Coastal Zone Management Unit",
          url: "https://coastal.gov.bb/",
          note: "Public agency guidance and coastal management context.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Barbados",
    countrySlug: "barbados",
    regionSlug: "island-wide",
  },
  {
    slug: "barbados-ask-what-is-on-the-grill-at-oistins",
    field: "taste",
    title: "Ask what is on the grill at Oistins",
    place: "Oistins, Bay Gardens",
    summary:
      "Choose an Oistins fish plate by asking what the stall is grilling that evening and how each fish is served.",
    kernel:
      "Start at Bay Gardens around the beginning of dinner service. Pick a stall such as Pat’s Place and ask what is on the grill, what the sides are and whether the fish is local that day. Order one plate and use the time at the table to watch how the market changes pace once work on the water winds down.",
    rootedness:
      "Oistins is a fishing town and a public dinner gathering. Friday evenings bring food stalls and regulars together. The fish on the counter can come from different fisheries, and the menu can vary with supply.",
    shift:
      "Learn to ask where the fish on your plate came from before assuming from the setting.",
    humanReturn:
      "Remember a whole meal, including the sides that made it familiar to the people sharing the table.",
    responsibility:
      "Ask about allergens and bones. Respect queues, busy working areas and other guests. Ask before photographing a vendor, and arrange the return ride before staying late.",
    evidence:
      "Barbados Tourism identifies Pat’s Place and Oistins as public visitor stops. Caribbean Regional Fisheries Mechanism documents the relationship of the visitor fish fry and local fisheries, including changing sourcing. The Barbados Tourism Marketing Inc. photograph shows grilling at Oistins. The individual stall and dishes can vary.",
    duration: "Allow 60 to 120 minutes depending on dinner queues.",
    participation:
      "Walk-up public fish-stall dinner and shared seating when available.",
    access:
      "Use the public Bay Gardens entrance. Fridays offer the larger gathering, with Pat’s Place listing evening service. Check the stall’s hours and cash or card arrangements.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://www.visitbarbados.org/pats-place",
      sources: [
        {
          title: "Visit Barbados: Pat’s Place",
          url: "https://www.visitbarbados.org/pats-place",
          note: "Tourism information listing the stall, food and usual service.",
        },
        {
          title: "Visit Barbados: Oistins",
          url: "https://www.visitbarbados.org/whats-in-a-town-oistins",
          note: "Local geography and visitor context.",
        },
        {
          title:
            "Caribbean Regional Fisheries Mechanism: tourism and fisheries case studies",
          url: "https://www.crfm.int/~uwohxjxf/images/CRFM_Tech__Adv_Doc_No_2016-3_Caribbean_Case_Studies_on_Tourism__Fisheries_18_April_2016.pdf#page=38",
          note: "Fish-fry context. This older study does not identify the origin of any current catch.",
        },
      ],
      reviewBy: "2027-01-15",
    },
    country: "Barbados",
    countrySlug: "barbados",
    regionSlug: "island-wide",
  },
  // End additional destination guides.

  {
    slug: "nice-follow-a-colour-through-the-matisse-collection",
    field: "witness",
    title: "Follow a colour through the Musée Matisse",
    place: "Nice, Cimiez",
    country: "France",
    countrySlug: "france",
    regionSlug: "nice",
    summary:
      "Start with a patch of colour in a painting, then see what a print can do with the same edge in the villa above Nice.",
    kernel:
      "Pick a colour on entering the collection and follow it as far as the works on display allow. Where does a single edge make a body turn or a table acquire depth? Look at the change of scale between the picture and your own hand. Outside, give the ochre villa one last look among the olive trees.",
    rootedness:
      "The Musée Matisse occupies the Villa des Arènes in the Cimiez neighbourhood. Its collection ranges across media and follows the work over four levels. The changing selection gives a reason to return to a familiar artist.",
    shift:
      "Notice what happens when an artist lets a coloured shape do the work of an outline.",
    humanReturn: "Carry one colour comparison back down into the city.",
    responsibility:
      "The collection rotates. Follow the museum’s current floor and access information. The ordinary entrance uses stairs and the museum identifies a different step-free approach on the south side.",
    evidence:
      "The museum publishes its collection route and access rules. The city identifies the site in Cimiez. EA has not inspected the galleries. The photograph shows the villa exterior.",
    duration: "Allow 60 to 90 minutes.",
    participation: "Self-guided gallery visit.",
    access:
      "Enter via the Arènes garden. The museum usually closes on Tuesdays and specified holidays. Last tickets are sold 30 minutes before closing. Groups of ten or more must reserve.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.musee-matisse-nice.org/fr/informations-pratiques/",
      sources: [
        {
          title: "Musée Matisse visitor information",
          url: "https://www.musee-matisse-nice.org/fr/informations-pratiques/",
          note: "Ticketing, hours, group bookings and step-free approach.",
        },
        {
          title: "Musée Matisse collection route",
          url: "https://www.musee-matisse-nice.org/fr/exposition/la-collection-2/",
          note: "Collection scope and visitor route.",
        },
        {
          title: "City of Nice museum profile",
          url: "https://www.nice.fr/lieux/musee-matisse/",
          note: "Municipal account of the venue in Cimiez.",
        },
      ],
      reviewBy: "2027-01-15",
    },
  },
  {
    slug: "nice-two-shores-from-castle-hill",
    field: "nature",
    title: "See Nice’s two waterfronts from Castle Hill",
    place: "Nice, Colline du Château",
    country: "France",
    countrySlug: "france",
    regionSlug: "nice",
    summary:
      "Walk from a beach that opens in a long curve to a harbour with a narrow mouth, with the same park underfoot.",
    kernel:
      "Find the bay-facing lookout first. Use the line where water meets the pebbles to trace the curve of the city. Cross the park to a view of Port Lympia and pick out its narrow entrance. On your way down, see how soon the rooftops close over the view you just had.",
    rootedness:
      "Castle Hill sits between the old town and the port. The park brings the two shorelines into the same short walk. One opens towards the Baie des Anges while the other accommodates vessels entering a sheltered basin.",
    shift:
      "A seaside city can have two entirely different relationships to the water.",
    humanReturn:
      "Choose the shore you want to explore next while you can still see both.",
    responsibility:
      "The approaches include gradients and flights of steps. Check the city’s access notices before relying on a lift. Wind, wet stone and early winter closing can change which approaches are practical.",
    evidence:
      "The city and the metropolitan tourist office document public park access and its views. EA has not walked the route. The photograph looks towards the bay.",
    duration: "Allow 45 to 75 minutes, plus the climb or descent.",
    participation: "Self-guided public park walk.",
    access:
      "Use the public park entrances listed by the city. Check the seasonal closing time and leave room for the descent. Daylight gives the clearest comparison.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.nice.fr/lieux/parc-de-la-colline-du-chateau/",
      sources: [
        {
          title: "Nice public parks: Colline du Château",
          url: "https://www.nice.fr/lieux/parc-de-la-colline-du-chateau/",
          note: "Municipal access information and opening hours.",
        },
        {
          title: "Nice Côte d’Azur visitor office",
          url: "https://www.explorenicecotedazur.com/en/culture/parc-de-la-colline-du-chateau/",
          note: "The hill’s setting, viewpoints and seasonal entry.",
        },
      ],
      reviewBy: "2027-01-15",
    },
  },
  {
    slug: "toronto-great-hall-to-the-concourse",
    field: "learn",
    title: "Walk from Toronto’s Great Hall into its working station",
    place: "Toronto, Union Station",
    country: "Canada",
    countrySlug: "canada",
    regionSlug: "toronto",
    summary:
      "Start under the vaulted ceiling on Front Street, then follow a commuter sign until the building starts speaking a different language.",
    kernel:
      "Pause at the side of the Great Hall and look for the farthest point you can see along it. Pick a sign for a public commuter concourse. Notice where the long view breaks up into turns, levels and decisions. On your way back towards Front Street, find the spot where the old hall opens out again.",
    rootedness:
      "Union Station’s historic hall and its newer concourses bring two different eras of railway design under one roof. The city’s revitalisation project restored heritage spaces while expanding the station’s ability to carry present-day traffic.",
    shift:
      "Read a station as someone arriving in the city, then as someone trying to catch a train.",
    humanReturn:
      "Find your next connection by looking for the moment the signage becomes specific.",
    responsibility:
      "Give passengers room, especially during commuter peaks. Remain in public circulation areas. Ticketed platforms follow their operator’s conditions. Check the station map for step-free connections.",
    evidence:
      "Toronto documents the work on the station, and Union publishes visitor access information. EA has not surveyed the route. The photograph shows the Great Hall in May 2026.",
    duration: "Allow 20 to 35 minutes.",
    participation: "Self-guided architectural walk through a working station.",
    access:
      "Use the Front Street entrance at 65 Front Street West during public station hours. Allow extra time for lifts or temporarily redirected routes.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://torontounion.ca/faqs/",
      sources: [
        {
          title: "Union Station visitor FAQ",
          url: "https://torontounion.ca/faqs/",
          note: "Station hours, public amenities and visitor information.",
        },
        {
          title: "City of Toronto: history of Union Station",
          url: "https://www.toronto.ca/services-payments/venues-facilities-bookings/booking-city-facilities/union-station/history-of-union-station/",
          note: "Design, development and historic station context.",
        },
        {
          title: "City of Toronto revitalisation project",
          url: "https://www.toronto.ca/services-payments/venues-facilities-bookings/booking-city-facilities/union-station/union-station-revitalization-milestones/",
          note: "Scope of restoration and commuter concourse changes.",
        },
      ],
      reviewBy: "2027-01-15",
    },
  },
];

export const guideBatch79: PublicExperience[] = records.map(
  ({ guideReview, ...guide }) => ({
    ...guide,
    id: guide.slug,
    status: "public_guide",
    demo: false,
    ...guideImage(guide.slug),
    guideReview: {
      ...guideReview,
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-04",
    },
  }),
);
