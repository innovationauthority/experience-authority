import type { PublicExperience } from "./catalog";
import { guideImage } from "./media";
const records: Omit<
  PublicExperience,
  "id" | "status" | "demo" | "image" | "imageAlt"
>[] = [
  {
    field: "learn",
    title: "Step inside the horse that bows over the canal",
    place: "Falkirk, The Helix",
    summary:
      "Two horses mark the canal. Only one lets you see how the skin holds its shape.",
    kernel:
      "Find the horse with its head down. Follow the line of its jaw from the path, then join the guided walk into Duke and find the steelwork behind that curve.",
    rootedness:
      "Andy Scott took his cue from the heavy horses that worked the canals and fields. Here the animal that once pulled the load is made of structural steel.",
    shift: "A silhouette becomes a set of engineering decisions.",
    humanReturn: "Which part of the head was hardest to recognise from inside?",
    responsibility:
      "Stay with the guide. Park access alone does not include entry into the sculpture.",
    duration: "About 25 minutes for the guided tour, plus time in the park.",
    participation: "Join a guided walk.",
    access:
      "Pre-book a Kelpies Tour at The Helix. Check the meeting point, language and access arrangements for your slot.",
    slug: "falkirk-step-inside-the-horse-that-bows-over-the-canal",
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "falkirk",
    evidence:
      "The Helix and Andy Scott. The sculptor explains the working horses and the canal setting. Desk research only. Confirm arrangements before travelling.",
    guideReview: {
      scope: "public_programme",
      sources: [
        {
          title: "The Helix",
          url: "https://www.thehelix.co.uk/kelpies-tour/",
          note: "Tour format, duration and advance booking.",
        },
        {
          title: "Andy Scott",
          url: "https://www.andyscottsculptor.com/sculptures/the-kelpies",
          note: "The sculptor explains the working horses and the canal setting.",
        },
      ],
      accessUrl: "https://www.thehelix.co.uk/kelpies-tour/",
      checkedOn: "2026-12-27",
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
    },
  },
  {
    field: "witness",
    title: "Read a country house from its kitchen",
    place: "Falkirk, Callendar House",
    summary:
      "Start with the fireplace. How many people could work around it at once?",
    kernel:
      "In the Georgian kitchen, work out a route from the heat of the fire to the point where a dish could leave the room. Carry that distance in mind as you walk through the house.",
    rootedness:
      "Callendar Park frames a grand façade. The kitchen puts the scale of that estate into the hands of the people who fed it.",
    shift: "A room built for work can tell you the size of a household.",
    humanReturn: "How far would a hot plate have travelled?",
    responsibility:
      "Keep clear of working areas. A public visit does not guarantee a demonstration or tasting.",
    duration: "EA suggests 45 to 60 minutes.",
    participation: "Explore independently.",
    access:
      "Check the weekly calendar and kitchen access before travelling. Entry to the house is free and the usual closing day is Tuesday. Ask about lift availability if needed.",
    slug: "falkirk-read-a-country-house-from-its-kitchen",
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "falkirk",
    evidence:
      "Falkirk Council leisure service and Falkirk Council. Setting in the designed landscape of Callendar Park. Desk research only. Confirm arrangements before travelling.",
    guideReview: {
      scope: "public_admission",
      sources: [
        {
          title: "Falkirk Council leisure service",
          url: "https://www.falkirkleisureandculture.org/venues/callendar-house/",
          note: "House admission, kitchen and accessibility.",
        },
        {
          title: "Falkirk Council",
          url: "https://www.falkirk.gov.uk/arts-and-culture/callendar-house",
          note: "Setting in the designed landscape of Callendar Park.",
        },
      ],
      accessUrl:
        "https://www.falkirkleisureandculture.org/venues/callendar-house/",
      checkedOn: "2026-12-27",
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
    },
  },
  {
    field: "witness",
    title: "Find the collage that grew into a room",
    place: "Hannover, Sprengel Museum",
    summary:
      "Kurt Schwitters kept working on a collage until it surrounded him.",
    kernel:
      "Ask for the Merzbau reconstruction. Start at its edge and follow one sharp plane until it disappears behind another. See which recesses you can read from a second position.",
    rootedness:
      "Schwitters built the original in his Hannover studio. It was destroyed in 1943. Three surviving photographs helped reconstruct this space four decades later.",
    shift: "A photograph preserves a single view. A room asks you to move.",
    humanReturn:
      "What would you have left out if you had only three photographs?",
    responsibility:
      "Respect gallery boundaries. The reconstruction is a museum installation.",
    duration: "EA suggests 60 to 90 minutes.",
    participation: "View an installation at your own pace.",
    access:
      "Check gallery access before buying admission and ask specifically about the Merzbau. Usually closed Mondays. Tuesday normally offers later hours. Confirm holiday exceptions.",
    slug: "hannover-find-the-collage-that-grew-into-a-room",
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "hannover",
    evidence:
      "Sprengel Museum Hannover and Sprengel Museum collection. History of the reconstruction and the original studio. Desk research only. Confirm arrangements before travelling.",
    guideReview: {
      scope: "public_admission",
      sources: [
        {
          title: "Sprengel Museum Hannover",
          url: "https://www.sprengel-museum.de/besuch/",
          note: "Admission, hours and temporary room closures.",
        },
        {
          title: "Sprengel Museum collection",
          url: "https://www.sprengel-museum.de/sammlung/malerei-und-skulptur",
          note: "History of the reconstruction and the original studio.",
        },
      ],
      accessUrl: "https://www.sprengel-museum.de/besuch/",
      checkedOn: "2026-12-27",
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
    },
  },
  {
    field: "witness",
    title: "Look for a ring of blue stars in Malvern’s medieval glass",
    place: "Great Malvern, Great Malvern Priory",
    summary:
      "One church holds two very different ways of colouring daylight, five centuries apart.",
    kernel:
      "Find the Magnificat window in the north transept. Look for Mary inside a blue cloud of stars. Then head to St Giles’ Chapel and compare the light coming through the two millennium windows.",
    rootedness:
      "Henry VII gave the earlier window in 1501. The Friends of the Priory gave Thomas Denny’s pair in 2003. The same building lets you see what changed across those 502 years.",
    shift: "Two gifts of glass have become part of the light in the building.",
    humanReturn: "Which window changed the colour of the stone around it?",
    responsibility:
      "This is a working church. Give worshippers space and return later if a service is in progress.",
    duration: "EA suggests 30 to 45 minutes.",
    participation: "Visit independently between services.",
    access:
      "Check this week’s visiting hours at the priory before setting out for Church Street. A guided tour has a separate schedule.",
    slug: "malvern-look-for-a-ring-of-blue-stars-in-malvern-s-medieval-glass",
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "malvern",
    evidence:
      "Great Malvern Priory and Visit The Malverns. Visitor facilities, weekly hours and use as a parish church. Desk research only. Confirm arrangements before travelling.",
    guideReview: {
      scope: "public_observation",
      sources: [
        {
          title: "Great Malvern Priory",
          url: "https://www.greatmalvernpriory.org.uk/stained-glass",
          note: "Window locations, dates and makers.",
        },
        {
          title: "Visit The Malverns",
          url: "https://www.visitthemalverns.org/attraction/great-malvern-priory/",
          note: "Visitor facilities, weekly hours and use as a parish church.",
        },
      ],
      accessUrl: "https://www.greatmalvernpriory.org.uk/stained-glass",
      checkedOn: "2026-12-27",
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
    },
  },
  {
    field: "nature",
    title: "Walk from one side of the Malvern Hills to the other",
    place: "Malvern, Worcestershire Beacon circuit",
    summary:
      "One walk puts Herefordshire on one side and the Worcestershire Plain on the other.",
    kernel:
      "From Beacon Road follow the published circuit along the western slopes. Look across Herefordshire before climbing The Dingle. On the way down through Happy Valley, watch Great Malvern come into view.",
    rootedness:
      "The ridge separates two very different views. Near St Ann’s Well the town sits below the path, close enough to pick out individual streets on a clear day.",
    shift: "The change of county is easier to see than a line on a map.",
    humanReturn: "Where did the first view give way to the second?",
    responsibility:
      "Allow daylight for the climbs and descent. Take the route map and check weather and path notices. The circuit does not require a summit detour.",
    duration:
      "The published walk takes about 90 minutes. Allow more for stops.",
    participation: "Follow a moderate circular walk.",
    access:
      "Download the Worcestershire Beacon circular route before leaving. Start from Beacon Road car park at the Wyche Cutting. Check parking and local access separately.",
    slug: "malvern-walk-from-one-side-of-the-malvern-hills-to-the-other",
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "malvern",
    evidence:
      "Visit The Malverns and Visit Worcestershire. Published circuit, duration and route via The Dingle and St Ann’s Well. Desk research only. Confirm arrangements before travelling.",
    guideReview: {
      scope: "public_observation",
      sources: [
        {
          title: "Visit The Malverns",
          url: "https://www.visitthemalverns.org/things-to-do/walking/",
          note: "Walking access and the Beacon Road starting point.",
        },
        {
          title: "Visit Worcestershire",
          url: "https://visitworcestershire.org/itineraries/circular-walk-worcestershire-beacon",
          note: "Published circuit, duration and route via The Dingle and St Ann’s Well.",
        },
      ],
      accessUrl: "https://www.visitthemalverns.org/things-to-do/walking/",
      checkedOn: "2026-12-27",
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
    },
  },
  {
    slug: "seiffen-follow-one-figure-up-a-christmas-pyramid",
    field: "learn",
    title: "Follow one figure up a Christmas pyramid",
    place: "Seiffen, Erzgebirgisches Spielzeugmuseum",
    summary:
      "Seiffen builds a whole procession out of a handful of repeated shapes.",
    kernel:
      "Start at the foot of the tall wooden pyramid. Pick a figure with a distinctive outline and follow its likeness up through the tiers.",
    rootedness:
      "The ring turners of the Erzgebirge could cut many animals from one turned profile. Here you can see what makers did with repetition once the figures left the lathe.",
    shift:
      "Which tiny change makes two neighbours look like different characters?",
    humanReturn:
      "Seiffen builds a whole procession out of a handful of repeated shapes.",
    responsibility:
      "Use the public galleries. Ask before photographing the displays.",
    evidence:
      "The village describes the large pyramid in the toy collection. The turning demonstration is at a separate site.",
    duration: "EA suggests 45 to 60 minutes.",
    participation: "Museum or heritage visit.",
    access:
      "Visit the museum at Hauptstraße 73. The museum lists daily opening from 10am to 5pm with holiday exceptions. Check the date directly, especially around New Year.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.spielzeugmuseum-seiffen.de/oeffnungszeiten_spielzeugmuseum_seiffen.cfm",
      sources: [
        {
          title:
            "spielzeugmuseum-seiffen.de · Spielzeugmuseum, Hauptstraße 73, Seiffen",
          url: "https://www.spielzeugmuseum-seiffen.de/oeffnungszeiten_spielzeugmuseum_seiffen.cfm",
          note: "Visit the museum at Hauptstraße 73. The museum lists daily opening from 10am to 5pm with holiday exceptions. Check the date directly, especially around New Year.",
        },
        {
          title: "seiffen.de · Spielzeugmuseum, Hauptstraße 73, Seiffen",
          url: "https://seiffen.de/museum/erzgebirgisches-spielzeugmuseum/?wppa-album=21&wppa-cover=0&wppa-photo=348&wppa-slide=&wppa-woccur=1",
          note: "The village describes the large pyramid in the toy collection. The turning demonstration is at a separate site.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "seiffen",
  },
  {
    slug: "seiffen-walk-around-the-church-that-fits-on-a-mantelpiece",
    field: "witness",
    title: "Walk around the church that fits on a mantelpiece",
    place: "Seiffen, Bergkirche",
    summary:
      "Before looking at a miniature of Seiffen, count the sides of the original.",
    kernel:
      "Walk the public approach around the Bergkirche. At each turn look at the narrow face coming into view. Inside, find where the pulpit sits in relation to the pews.",
    rootedness:
      "The octagonal church on the hill gave the village’s woodworkers a silhouette they could reproduce at the scale of a toy.",
    shift:
      "How many sides would you need to draw for someone to recognise the church?",
    humanReturn:
      "Before looking at a miniature of Seiffen, count the sides of the original.",
    responsibility:
      "Give services priority and keep cameras away from worshippers.",
    evidence:
      "The parish describes the octagonal plan and a tour lasting about 25 minutes. Services can change access.",
    duration: "EA suggests 30 to 45 minutes.",
    participation: "Explore independently.",
    access:
      "Check the parish calendar. It lists a free tour with organ music at noon except Sundays and public holidays. Ask about language and step-free access before travelling.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.bergkirche-seiffen.de/",
      sources: [
        {
          title: "bergkirche-seiffen.de · Bergkirche Seiffen",
          url: "https://www.bergkirche-seiffen.de/",
          note: "Check the parish calendar. It lists a free tour with organ music at noon except Sundays and public holidays. Ask about language and step-free access before travelling.",
        },
        {
          title: "bergkirche-seiffen.de · Bergkirche Seiffen",
          url: "https://www.bergkirche-seiffen.de/bergkirche/",
          note: "The parish describes the octagonal plan and a tour lasting about 25 minutes. Services can change access.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "seiffen",
  },
  {
    slug: "kagawa-find-the-machinery-that-makes-it-snow-on-a-kabuki-stage",
    field: "witness",
    title: "Find the machinery that makes it snow on a kabuki stage",
    place: "Kotohira, Kanamaruza",
    summary: "In Kotohira a snowstorm starts above the actors.",
    kernel:
      "From the audience side, look for the path an actor takes through the seats. On the visitor route ask where paper snow can fall and how a performer can appear to fly.",
    rootedness:
      "Built in 1835, Kanamaruza preserves the working spaces of a theatre in a town where pilgrims also came for entertainment.",
    shift:
      "Follow the same entrance twice in your mind, once as the actor and once as the person in the nearest seat.",
    humanReturn: "In Kotohira a snowstorm starts above the actors.",
    responsibility:
      "Stay off working mechanisms and use only the areas open to visitors.",
    evidence:
      "Shikoku tourism describes the paper snow and overhead apparatus. Admission does not promise a performance or a demonstration.",
    duration: "EA suggests 40 to 60 minutes.",
    participation: "Museum or heritage visit.",
    access:
      "Check sightseeing dates with Kotohira tourism. The usual window is 9am to 5pm, subject to theatre use. Confirm language and mobility access in advance.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.kotohirakankou.jp/spot/see/entry-104.html",
      sources: [
        {
          title: "kotohirakankou.jp · Konpira Grand Theatre",
          url: "https://www.kotohirakankou.jp/spot/see/entry-104.html",
          note: "Check sightseeing dates with Kotohira tourism. The usual window is 9am to 5pm, subject to theatre use. Confirm language and mobility access in advance.",
        },
        {
          title: "shikoku-tourism.com · Konpira Grand Theatre",
          url: "https://shikoku-tourism.com/en/see-and-do/10100",
          note: "Shikoku tourism describes the paper snow and overhead apparatus. Admission does not promise a performance or a demonstration.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "kagawa",
  },
  {
    slug: "kagawa-climb-the-785-steps-to-the-main-hall-at-kotohira",
    field: "move",
    title: "Climb the 785 steps to the main hall at Kotohira",
    place: "Kotohira, Kotohira-gū",
    summary:
      "On the way up, a shopping street gradually becomes a pilgrimage route.",
    kernel:
      "Start at the foot of the approach. Notice where the last shopfront gives way to trees and where the stair changes pitch. Pause to one side before the final flight.",
    rootedness:
      "The main hall of Kotohira-gū is the destination at step 785. The higher inner shrine belongs to a much longer climb.",
    shift: "Which part of the street can you still pick out on the way down?",
    humanReturn:
      "On the way up, a shopping street gradually becomes a pilgrimage route.",
    responsibility:
      "This is a demanding return climb on stone steps. Allow daylight, avoid slippery conditions and give worshippers space.",
    evidence:
      "Kagawa tourism gives the step count to the main hall. No ritual participation or access beyond public areas is assumed.",
    duration: "EA suggests Two to three hours including the descent.",
    participation: "Explore independently.",
    access:
      "Check shrine notices before leaving. Entry for worship is free. Museum buildings have their own hours and fees. Ask the shrine about assistance if stairs are a barrier.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.konpira.or.jp/",
      sources: [
        {
          title: "konpira.or.jp · Kotohira-gū",
          url: "https://www.konpira.or.jp/",
          note: "Check shrine notices before leaving. Entry for worship is free. Museum buildings have their own hours and fees. Ask the shrine about assistance if stairs are a barrier.",
        },
        {
          title: "my-kagawa.jp · Kotohira-gū",
          url: "https://www.my-kagawa.jp/en/see-and-do/10078",
          note: "Kagawa tourism gives the step count to the main hall. No ritual participation or access beyond public areas is assumed.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "kagawa",
  },
  {
    slug: "blaenau-ffestiniog-read-a-quarry-town-in-the-pavement",
    field: "learn",
    title: "Read a quarry town in the pavement",
    place: "Blaenau Ffestiniog, High Street",
    summary:
      "A line of Welsh verse runs through the town that supplied the slate beneath it.",
    kernel:
      "Look down as you enter the town centre between the stone pillars. Follow a band of lettering and see where a term from the quarry gives way to a line of poetry.",
    rootedness:
      "In Blaenau Ffestiniog the artist Howard Bowcott worked with local poets and schoolchildren to carry the language of slate into public space.",
    shift:
      "Read a line aloud and listen for the point at which the paving interrupts it.",
    humanReturn:
      "A line of Welsh verse runs through the town that supplied the slate beneath it.",
    responsibility:
      "Stay on the public pavement and keep doorways clear. The old workings are outside this walk.",
    evidence:
      "The artist documents the lettering and poets. The photograph shows the town setting, rather than a particular inscription.",
    duration: "EA suggests 20 to 30 minutes.",
    participation: "Explore independently.",
    access:
      "Start in the town centre in daylight. Allow for wet slate and crossings. A Welsh speaker can help with the words, but there is no scheduled reading.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.howardbowcott.co.uk/blaenau-ffestiniog",
      sources: [
        {
          title: "howardbowcott.co.uk · Blaenau Ffestiniog, High Street",
          url: "https://www.howardbowcott.co.uk/blaenau-ffestiniog",
          note: "Start in the town centre in daylight. Allow for wet slate and crossings. A Welsh speaker can help with the words, but there is no scheduled reading.",
        },
        {
          title: "visitwales.com · Blaenau Ffestiniog, High Street",
          url: "https://www.visitwales.com/destinations/north-wales/eryri-snowdonia-mountains-and-coast/insiders-guide-blaenau-ffestiniog",
          note: "The artist documents the lettering and poets. The photograph shows the town setting, rather than a particular inscription.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "blaenau-ffestiniog",
  },
  {
    slug: "blaenau-ffestiniog-build-a-breakfast-beside-the-slate-railway",
    field: "taste",
    title: "Build a breakfast beside the slate railway",
    place: "Tanygrisiau, Lakeside Café",
    summary:
      "There is time for breakfast here even after a morning underground.",
    kernel:
      "Ask which items are on the all-day breakfast menu. From the public lakeside after eating, trace the railway along the hillside above the water.",
    rootedness:
      "The reservoir and the narrow railway tell two different stories about work around Blaenau Ffestiniog. One stores water and the other once carried slate towards the coast.",
    shift:
      "Where would you put a track on a slope with so little level ground?",
    humanReturn:
      "There is time for breakfast here even after a morning underground.",
    responsibility:
      "Keep away from the track and water’s edge. Ask the kitchen about allergens before ordering.",
    evidence:
      "The café lists all-day breakfasts and the regional visitor guide locates it by the reservoir. The photograph is taken from the railway. No table view or passing train is assured.",
    duration: "EA suggests 45 to 60 minutes.",
    participation: "Order at the café.",
    access:
      "Check kitchen hours with the café before travelling to Tanygrisiau. Arrange the return to Blaenau Ffestiniog separately.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://lakesidecafetanygrisiau.wordpress.com/",
      sources: [
        {
          title:
            "lakesidecafetanygrisiau.wordpress.com · Lakeside Café, Tanygrisiau",
          url: "https://lakesidecafetanygrisiau.wordpress.com/",
          note: "Check kitchen hours with the café before travelling to Tanygrisiau. Arrange the return to Blaenau Ffestiniog separately.",
        },
        {
          title: "visitsnowdonia.info · Lakeside Café, Tanygrisiau",
          url: "https://www.visitsnowdonia.info/lakeside-cafe",
          note: "The café lists all-day breakfasts and the regional visitor guide locates it by the reservoir. The photograph is taken from the railway. No table view or passing train is assured.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "blaenau-ffestiniog",
  },
  {
    slug: "wadi-rum-draw-a-turn-in-the-red-sand-of-wadi-rum",
    field: "play",
    title: "Draw a turn in the red sand of Wadi Rum",
    place: "Wadi Rum, red sand dunes",
    summary: "A first run leaves a line you can read on the walk back up.",
    kernel:
      "Ask the guide to choose a gentle permitted slope. Start with a short glide and compare the width of the trail before and after a turn.",
    rootedness:
      "The red dunes collect against sandstone outcrops in Wadi Rum. On foot the difference between the two surfaces is felt with every step uphill.",
    shift: "Where does the board begin to sink as the slope levels out?",
    humanReturn: "A first run leaves a line you can read on the walk back up.",
    responsibility:
      "Confirm instruction, equipment, age limits and heat conditions first. Follow the guide’s route and leave undisturbed slopes alone.",
    evidence:
      "The organiser lists two hours on enquiry. A short sandboarding stop on a vehicle tour is a different offer. The image shows the terrain.",
    duration: "Allow Two hours for the listed session.",
    participation: "Join a guided activity.",
    access:
      "Request the separate sandboarding session and agree a meeting point and return with the guide. Confirm a beginner option before paying.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://wadirumoriginality.viaviiplus.com/en/experience/sandboarding-in-the-desert-of-wadi-rum",
      sources: [
        {
          title: "wadirumoriginality.viaviiplus.com · Wadi Rum, pješčane dine",
          url: "https://wadirumoriginality.viaviiplus.com/en/experience/sandboarding-in-the-desert-of-wadi-rum",
          note: "Request the separate sandboarding session and agree a meeting point and return with the guide. Confirm a beginner option before paying.",
        },
        {
          title: "wadi-rum.com · Wadi Rum, pješčane dine",
          url: "https://www.wadi-rum.com/wadi-rum-2-hour-jeep-tour/",
          note: "The organiser lists two hours on enquiry. A short sandboarding stop on a vehicle tour is a different offer. The image shows the terrain.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Jordan",
    countrySlug: "jordan",
    regionSlug: "wadi-rum",
  },
  {
    slug: "wadi-rum-frame-a-strip-of-sky-beneath-um-fruth",
    field: "nature",
    title: "Frame a strip of sky beneath Um Fruth",
    place: "Wadi Rum, Um Fruth",
    summary:
      "The shape of a stone bridge changes with a few steps across the sand.",
    kernel:
      "On a guided desert circuit ask to stop below Um Fruth. Walk sideways with your guide until the strip of sky closes at one end. Look back at the thickness of the stone above it.",
    rootedness:
      "Wind and weather have left several natural bridges in Wadi Rum. This one can be studied from the valley floor on a half-day circuit.",
    shift: "Which edge looked thinnest when the vehicle first stopped?",
    humanReturn:
      "The shape of a stone bridge changes with a few steps across the sand.",
    responsibility:
      "Remain on the ground, follow protected-area rules and avoid standing under climbers.",
    evidence:
      "One operator names the bridge on its half-day itinerary. A second describes the formation. Stops can change with conditions.",
    duration: "Allow Half a day for the vehicle circuit.",
    participation: "Join a guided activity.",
    access:
      "Reserve a guided route explicitly including Um Fruth. Confirm the return time, park entry and seating arrangements. Check the camp itinerary for duplication first.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://seewadirum.com/4x4-tours/half-day/",
      sources: [
        {
          title: "seewadirum.com · Umm Fruth, Wadi Rum",
          url: "https://seewadirum.com/4x4-tours/half-day/",
          note: "Reserve a guided route explicitly including Um Fruth. Confirm the return time, park entry and seating arrangements. Check the camp itinerary for duplication first.",
        },
        {
          title: "wadirumnomads.com · Umm Fruth, Wadi Rum",
          url: "https://www.wadirumnomads.com/3-most-popular-rock-bridges/",
          note: "One operator names the bridge on its half-day itinerary. A second describes the formation. Stops can change with conditions.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Jordan",
    countrySlug: "jordan",
    regionSlug: "wadi-rum",
  },
  {
    slug: "hannover-find-the-straight-shore-and-the-wandering-one",
    field: "restore",
    title: "Find the straight shore and the wandering one",
    place: "Hannover, Maschsee",
    summary:
      "From the north end of the Maschsee, Hannover seems to have drawn the same lake twice.",
    kernel:
      "Start on the northern promenade. Look along the eastern edge, then walk west until you lose sight of the next section of bank.",
    rootedness:
      "The long straight eastern shore and the bends on the west give this city lake two quite different relationships with the streets behind it.",
    shift: "Where does the city disappear first at eye level?",
    humanReturn:
      "From the north end of the Maschsee, Hannover seems to have drawn the same lake twice.",
    responsibility:
      "Keep cycle paths clear. Stay on the public promenade and off the ice in winter.",
    evidence:
      "The visitor guide covers access to the promenade and the city describes the shoreline. This route covers only the northern end.",
    duration: "EA suggests 30 to 45 minutes.",
    participation: "Explore independently.",
    access:
      "Use the north shore for a short out-and-back walk. Check local diversions and daylight. The walk needs no boat connection.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.visit-hannover.com/Kultur-Sehensw%C3%BCrdigkeiten/Sehensw%C3%BCrdigkeiten/Der-Maschsee",
      sources: [
        {
          title: "visit-hannover.com · Maschsee, Hannover",
          url: "https://www.visit-hannover.com/Kultur-Sehensw%C3%BCrdigkeiten/Sehensw%C3%BCrdigkeiten/Der-Maschsee",
          note: "Use the north shore for a short out-and-back walk. Check local diversions and daylight. The walk needs no boat connection.",
        },
        {
          title: "hannover.de · Maschsee, Hannover",
          url: "https://www.hannover.de/UNESCO-City-of-Music/Media/01-DATA-Neu/Facetten/Landeshauptstadt/Tag-des-offenen-Denkmals-F/Maschsee",
          note: "The visitor guide covers access to the promenade and the city describes the shoreline. This route covers only the northern end.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "hannover",
  },
  {
    slug: "ilhavo-find-the-painting-on-a-working-boat",
    field: "witness",
    title: "Find the painting on a working boat",
    place: "Ílhavo, Museu Marítimo",
    summary:
      "One of the most colourful surfaces in Ílhavo belongs to a boat built to gather plants.",
    kernel:
      "Find a moliceiro in the museum. Follow its raised end down to the working space and look for the line where painted decoration gives way to plain timber.",
    rootedness:
      "On the Ria de Aveiro these boats gathered vegetation once spread on fields. Their high panels also gave painters room for stories.",
    shift:
      "How much of the picture could another boatman have seen from across the water?",
    humanReturn:
      "One of the most colourful surfaces in Ílhavo belongs to a boat built to gather plants.",
    responsibility:
      "View the boats from the gallery floor unless staff invite you aboard.",
    evidence:
      "The local collection documents lagoon craft. The photograph shows a painted detail inside the museum.",
    duration: "EA suggests 60 to 90 minutes.",
    participation: "Museum or heritage visit.",
    access:
      "Check the maritime museum’s opening periods and midday break. Avoid Monday and check separate admission for the ship at Jardim Oudinot.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.23milhas.pt/en/detail-espaco/museu-maritimo-de-ilhavo/",
      sources: [
        {
          title: "23milhas.pt · Museu Marítimo de Ílhavo",
          url: "https://www.23milhas.pt/en/detail-espaco/museu-maritimo-de-ilhavo/",
          note: "Check the maritime museum’s opening periods and midday break. Avoid Monday and check separate admission for the ship at Jardim Oudinot.",
        },
        {
          title: "riadeaveiro.pt · Museu Marítimo de Ílhavo",
          url: "https://riadeaveiro.pt/pois/museu-maritimo-de-ilhavo/",
          note: "The local collection documents lagoon craft. The photograph shows a painted detail inside the museum.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Portugal",
    countrySlug: "portugal",
    regionSlug: "ilhavo",
  },
  {
    slug: "ilhavo-follow-the-catch-through-a-cod-trawler",
    field: "learn",
    title: "Follow the catch through a cod trawler",
    place: "Ílhavo, Jardim Oudinot",
    summary: "The deck is only the first room in the story of a catch.",
    kernel:
      "Board Santo André and follow the visitor arrows from the exposed deck towards the working spaces below. Compare the room for handling fish with the room for living.",
    rootedness:
      "The trawler is moored at Jardim Oudinot, away from the main museum. Its steel hull belongs to the ocean side of Ílhavo’s fishing history.",
    shift: "Where would one watch have had to squeeze past the next?",
    humanReturn: "The deck is only the first room in the story of a catch.",
    responsibility:
      "Check gangway and stair access. Stay within the public route on board.",
    evidence:
      "The ship museum identifies the trawler and its working spaces. Access to every compartment is unconfirmed.",
    duration: "EA suggests 45 to 60 minutes.",
    participation: "Museum or heritage visit.",
    access:
      "Travel separately to Jardim Oudinot and check ship opening and final boarding. Avoid Monday. Confirm which compartments are accessible that day.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.23milhas.pt/detail-espaco/navio-museu-santo-andre/",
      sources: [
        {
          title: "23milhas.pt · Navio Museu Santo André",
          url: "https://www.23milhas.pt/detail-espaco/navio-museu-santo-andre/",
          note: "Travel separately to Jardim Oudinot and check ship opening and final boarding. Avoid Monday. Confirm which compartments are accessible that day.",
        },
        {
          title: "discoveraveiro.pt · Navio Museu Santo André",
          url: "https://www.discoveraveiro.pt/pt-pt/navio-museu-santo-andre",
          note: "The ship museum identifies the trawler and its working spaces. Access to every compartment is unconfirmed.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Portugal",
    countrySlug: "portugal",
    regionSlug: "ilhavo",
  },
  {
    slug: "asturias-read-the-tide-by-the-staircases-of-san-lorenzo",
    field: "restore",
    title: "Read the tide by the staircases of San Lorenzo",
    place: "Gijón, Paseo de San Lorenzo",
    summary:
      "A numbered staircase can tell you how much beach the sea has left.",
    kernel:
      "Start at La Escalerona. Walk towards San Pedro and count how many steps stay dry at each opening in the sea wall. Stay on the promenade.",
    rootedness:
      "Gijón has numbered the ways down to its city beach. That makes it possible to find the same patch of sand again when the tide has turned.",
    shift: "Which stair would you choose as a meeting point at high water?",
    humanReturn:
      "A numbered staircase can tell you how much beach the sea has left.",
    responsibility:
      "Follow wave warnings and keep off exposed sections in rough seas. No descent to the beach is needed.",
    evidence:
      "The promenade and beach access points are documented. The amount of visible sand depends on tide and weather.",
    duration: "EA suggests 30 to 45 minutes.",
    participation: "Explore independently.",
    access:
      "Check local coastal alerts first. Start on the city side of the promenade and turn inland if spray reaches the walkway.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.visitagijon.es/poi/la-escalerona/",
      sources: [
        {
          title: "visitagijon.es · Paseo de San Lorenzo, Gijón",
          url: "https://www.visitagijon.es/poi/la-escalerona/",
          note: "Check local coastal alerts first. Start on the city side of the promenade and turn inland if spray reaches the walkway.",
        },
        {
          title: "visitagijon.es · Paseo de San Lorenzo, Gijón",
          url: "https://www.visitagijon.es/rutas/ruta-accesible-san-lorenzo-cervigon/",
          note: "The promenade and beach access points are documented. The amount of visible sand depends on tide and weather.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Spain",
    countrySlug: "spain",
    regionSlug: "asturias",
  },
  {
    slug: "asturias-find-the-old-cuts-in-the-crowns-of-el-tragamon",
    field: "nature",
    title: "Find the old cuts in the crowns of El Tragamón",
    place: "Gijón, Jardín Botánico Atlántico",
    summary: "Several trunks seem to begin halfway up these Asturian oaks.",
    kernel:
      "Follow the garden signs for the Carbayera. Look for an oak that divides into thick arms at a single height. Find a second tree with the same outline.",
    rootedness:
      "This part of the Atlantic garden preserves an oak wood shaped by generations of cutting and regrowth. The old working height is still visible in the canopy.",
    shift:
      "What looks like a fork from a distance can be a whole ring of branches.",
    humanReturn: "Several trunks seem to begin halfway up these Asturian oaks.",
    responsibility:
      "Remain on marked paths and follow any closures around old trees.",
    evidence:
      "Garden information identifies the grove. The photograph shows the botanical garden, without identifying a specific pollarded tree.",
    duration: "EA suggests 60 to 90 minutes.",
    participation: "Museum or heritage visit.",
    access:
      "Use the botanical garden entrance. Check seasonal closing time and access to the grove. Plan for Tuesday through Sunday.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.visitagijon.es/poi/jardin-botanico-atlantico/",
      sources: [
        {
          title: "visitagijon.es · Carbayera de El Tragamón, Gijón",
          url: "https://www.visitagijon.es/poi/jardin-botanico-atlantico/",
          note: "Use the botanical garden entrance. Check seasonal closing time and access to the grove. Plan for Tuesday through Sunday.",
        },
        {
          title: "naturalezadeasturias.es · Carbayera de El Tragamón, Gijón",
          url: "https://naturalezadeasturias.es/espacios/visita/destinos/MN-carbayera-de-el-tragamon.html",
          note: "Garden information identifies the grove. The photograph shows the botanical garden, without identifying a specific pollarded tree.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Spain",
    countrySlug: "spain",
    regionSlug: "asturias",
  },
  {
    slug: "hanmer-springs-see-where-the-waiau-narrows-to-a-bridge",
    field: "learn",
    title: "See where the Waiau narrows to a bridge",
    place: "Hanmer Springs, Waiau Ferry Bridge",
    summary:
      "On the approach to Hanmer Springs, a river that spreads across gravel suddenly fits between two walls.",
    kernel:
      "Pull into the designated stopping area before looking for the crossing. From a permitted viewpoint trace the gravel towards the point where rock closes around the river.",
    rootedness:
      "The name Waiau Ferry Bridge keeps an older way of crossing alive at the entrance to the gorge.",
    shift: "If the bridge disappeared, where would you try to put a landing?",
    humanReturn:
      "On the approach to Hanmer Springs, a river that spreads across gravel suddenly fits between two walls.",
    responsibility:
      "Keep off the road and away from the drop. Leave if there is no safe legal stopping place.",
    evidence:
      "The heritage record locates the crossing and the local account describes the approach. The photograph is an earlier view.",
    duration: "EA suggests 15 to 20 minutes.",
    participation: "Explore independently.",
    access:
      "Plan the stop on the road into Hanmer Springs. Check road conditions and signed access. No adventure activity is required.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.heritage.org.nz/list-details/269/listing",
      sources: [
        {
          title: "heritage.org.nz · Waiau Ferry Bridge, Hanmer Springs",
          url: "https://www.heritage.org.nz/list-details/269/listing",
          note: "Plan the stop on the road into Hanmer Springs. Check road conditions and signed access. No adventure activity is required.",
        },
        {
          title: "tripideas.nz · Waiau Ferry Bridge, Hanmer Springs",
          url: "https://www.tripideas.nz/place/waiau-ferry-bridge",
          note: "The heritage record locates the crossing and the local account describes the approach. The photograph is an earlier view.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "New Zealand",
    countrySlug: "new-zealand",
    regionSlug: "hanmer-springs",
  },
  {
    slug: "hanmer-springs-climb-the-zigzags-above-hanmer-springs",
    field: "move",
    title: "Climb the zigzags above Hanmer Springs",
    place: "Hanmer Springs, Conical Hill",
    summary:
      "The first turn hides the village. The last gives it back in miniature.",
    kernel:
      "Follow the signed walking track through the forest to the lookout. Find the flat strip of settlement and trace its edge until the ground starts to rise.",
    rootedness:
      "The hill above Hanmer Springs lifts the walker roughly 200 metres above the village, enough to see how tightly the mountains frame the basin.",
    shift: "Pick one street to follow back into town with your eyes.",
    humanReturn:
      "The first turn hides the village. The last gives it back in miniature.",
    responsibility:
      "Check track notices and footing, take water and return in daylight. Allow time for the descent.",
    evidence:
      "The district describes the zigzag ascent. Walking time depends on conditions and stops.",
    duration: "EA suggests 60 to 90 minutes return.",
    participation: "Explore independently.",
    access:
      "Use the signed Conical Hill approach from the village. Check for forestry closures and distinguish the short ascent from longer forest loops.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://visithurunui.co.nz/listings/conical-hill-and-heritage-forest",
      sources: [
        {
          title: "visithurunui.co.nz · Conical Hill, Hanmer Springs",
          url: "https://visithurunui.co.nz/listings/conical-hill-and-heritage-forest",
          note: "Use the signed Conical Hill approach from the village. Check for forestry closures and distinguish the short ascent from longer forest loops.",
        },
        {
          title: "weconnect.nz · Conical Hill, Hanmer Springs",
          url: "https://weconnect.nz/experiences/conical-hill-and-heritage-forest/",
          note: "The district describes the zigzag ascent. Walking time depends on conditions and stops.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "New Zealand",
    countrySlug: "new-zealand",
    regionSlug: "hanmer-springs",
  },
  {
    slug: "ironbridge-find-a-carpenters-joint-in-an-iron-bridge",
    field: "learn",
    title: "Find a carpenter’s joint in an iron bridge",
    place: "Ironbridge, River Severn",
    summary:
      "Look between the great ribs of the Iron Bridge for a much smaller invention.",
    kernel:
      "From the riverside path look at how the uprights meet the curved ribs. Cross on foot and look again for joints you might expect to see in a timber frame.",
    rootedness:
      "The builders working across the Severn used familiar ways of fitting pieces together in an unfamiliar material. The joints make that transition visible.",
    shift: "Which detail would be easiest to copy with two pieces of wood?",
    humanReturn:
      "Look between the great ribs of the Iron Bridge for a much smaller invention.",
    responsibility:
      "Use public paths and respect closures along the river. Keep clear of the parapet edge.",
    evidence:
      "The heritage account describes the construction. Visibility of the joints varies by viewpoint and river conditions.",
    duration: "EA suggests 25 to 40 minutes.",
    participation: "Explore independently.",
    access:
      "Check pedestrian access before setting out. The Tollhouse has its own opening arrangements and is unnecessary for the crossing.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.english-heritage.org.uk/visit/places/iron-bridge/",
      sources: [
        {
          title: "english-heritage.org.uk · The Iron Bridge",
          url: "https://www.english-heritage.org.uk/visit/places/iron-bridge/",
          note: "Check pedestrian access before setting out. The Tollhouse has its own opening arrangements and is unnecessary for the crossing.",
        },
        {
          title: "nationaltrust.org.uk · The Iron Bridge",
          url: "https://www.nationaltrust.org.uk/visit/shropshire-staffordshire/ironbridge-gorge",
          note: "The heritage account describes the construction. Visibility of the joints varies by viewpoint and river conditions.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "ironbridge",
  },
  {
    slug: "ironbridge-stand-inside-a-roofless-line-of-arches",
    field: "witness",
    title: "Stand inside a roofless line of arches",
    place: "Ironbridge, Buildwas Abbey",
    summary:
      "In the nave at Buildwas you can see exactly where the sky took over from the roof.",
    kernel:
      "Stand on the open visitor route at one end of the nave. Move sideways until the arches overlap, then count how many openings you can still see.",
    rootedness:
      "The stonework of this former Cistercian abbey offers a much earlier solution to spanning space along the Severn than the ironwork downriver.",
    shift: "How thick does a support need to look before you trust it?",
    humanReturn:
      "In the nave at Buildwas you can see exactly where the sky took over from the roof.",
    responsibility:
      "Stay off masonry. Uneven ground and wet grass can limit access.",
    evidence:
      "English Heritage lists the visitor arrangements and describes the surviving architecture. Access to individual areas can vary.",
    duration: "EA suggests 40 to 60 minutes.",
    participation: "Museum or heritage visit.",
    access:
      "Arrange a separate journey to Buildwas. Check English Heritage’s winter schedule and holiday closures before leaving Ironbridge.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.english-heritage.org.uk/visit/places/buildwas-abbey/",
      sources: [
        {
          title: "english-heritage.org.uk · Buildwas Abbey",
          url: "https://www.english-heritage.org.uk/visit/places/buildwas-abbey/",
          note: "Arrange a separate journey to Buildwas. Check English Heritage’s winter schedule and holiday closures before leaving Ironbridge.",
        },
        {
          title: "english-heritage.org.uk · Buildwas Abbey",
          url: "https://www.english-heritage.org.uk/learn/story-of-england/medieval/architecture/",
          note: "English Heritage lists the visitor arrangements and describes the surviving architecture. Access to individual areas can vary.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "ironbridge",
  },
  {
    slug: "mornington-peninsula-watch-the-swell-break-against-black-rock-at-cape-schanck",
    field: "nature",
    title: "Watch the swell break against black rock at Cape Schanck",
    place: "Mornington Peninsula, Cape Schanck",
    summary:
      "From above the cape, white water draws the edge of a vanished flow of lava.",
    kernel:
      "Take the open upper route near the lighthouse. Compare the same stretch of dark rock from two signed lookouts as successive waves roll in.",
    rootedness:
      "On this side of the Mornington Peninsula the volcanic coast faces the open ocean. A sheltered bay walk gives little warning of the exposure here.",
    shift: "Where does the foam remain after the rest of the water has gone?",
    humanReturn:
      "From above the cape, white water draws the edge of a vanished flow of lava.",
    responsibility:
      "Respect barriers, weather alerts and track closures. Skip the lower shore and any exposed lookout in dangerous conditions.",
    evidence:
      "The park lists the visitor area and lookouts. Neither a lighthouse tour nor access to the lower boardwalk is assumed.",
    duration: "EA suggests 30 to 45 minutes.",
    participation: "Explore independently.",
    access:
      "Check Parks Victoria alerts on the day. Use only open paths from the visitor area. Lighthouse admission is separate.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.parks.vic.gov.au/places-to-see/sites/cape-schanck-day-visitor-area",
      sources: [
        {
          title: "parks.vic.gov.au · Cape Schanck, Mornington Peninsula",
          url: "https://www.parks.vic.gov.au/places-to-see/sites/cape-schanck-day-visitor-area",
          note: "Check Parks Victoria alerts on the day. Use only open paths from the visitor area. Lighthouse admission is separate.",
        },
        {
          title: "mornpen.vic.gov.au · Cape Schanck, Mornington Peninsula",
          url: "https://www.mornpen.vic.gov.au/Services/Communities/Community-Directory/Cape-Schanck-Lighthouse",
          note: "The park lists the visitor area and lookouts. Neither a lighthouse tour nor access to the lower boardwalk is assumed.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Australia",
    countrySlug: "australia",
    regionSlug: "mornington-peninsula",
  },
  {
    slug: "mornington-peninsula-walk-the-distance-between-the-quarantine-buildings",
    field: "witness",
    title: "Walk the distance between the quarantine buildings",
    place: "Mornington Peninsula, Point Nepean",
    summary:
      "The gaps between the buildings at Point Nepean were part of the design.",
    kernel:
      "Start at the public orientation map. Locate the landing side and trace the route towards the hospital buildings. Notice where a new arrival would have been separated from others.",
    rootedness:
      "At the entrance to Port Phillip, buildings and open land were used together to organise quarantine for arriving passengers.",
    shift: "How far apart do the wards feel once you have walked between them?",
    humanReturn:
      "The gaps between the buildings at Point Nepean were part of the design.",
    responsibility:
      "Respect restricted buildings and heritage fabric. Stay on designated paths.",
    evidence:
      "Public interpretation identifies the station layout. Entry to specific interiors depends on the day.",
    duration: "EA suggests 60 to 90 minutes.",
    participation: "Explore independently.",
    access:
      "Check Point Nepean park access and gate hours. Plan a separate road transfer and use the outdoor route if buildings are shut.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.parks.vic.gov.au/places-to-see/parks/point-nepean-national-park/attractions/quarantine-station",
      sources: [
        {
          title: "parks.vic.gov.au · Quarantine Station, Point Nepean",
          url: "https://www.parks.vic.gov.au/places-to-see/parks/point-nepean-national-park/attractions/quarantine-station",
          note: "Check Point Nepean park access and gate hours. Plan a separate road transfer and use the outdoor route if buildings are shut.",
        },
        {
          title:
            "visitmorningtonpeninsula.org · Quarantine Station, Point Nepean",
          url: "https://www.visitmorningtonpeninsula.org/Things-To-Do/Walks-Hiking/View/5f3b4140b67b73445e6d1113/quarantine-station-walk-point-nepean-national-park",
          note: "Public interpretation identifies the station layout. Entry to specific interiors depends on the day.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Australia",
    countrySlug: "australia",
    regionSlug: "mornington-peninsula",
  },
  {
    slug: "nishinomiya-find-osaka-bay-between-the-masts",
    field: "restore",
    title: "Find Osaka Bay between the masts",
    place: "Nishinomiya, Shin Nishinomiya Yacht Harbor",
    summary:
      "From the first stretch of boardwalk the harbour looks almost solid.",
    kernel:
      "Stay on the public waterfront and walk parallel to the moorings. Stop where an aisle between the boats opens all the way to the bay.",
    rootedness:
      "On this stretch of the Hanshin coast the view south is organised by long straight lines of berths. A few steps change the apparent width of the water.",
    shift: "How many gaps give you an uninterrupted view beyond the harbour?",
    humanReturn:
      "From the first stretch of boardwalk the harbour looks almost solid.",
    responsibility:
      "Stay off private pontoons and skip the waterfront during wind or storm warnings.",
    evidence:
      "The harbour information identifies public visitor areas. Berth occupancy and sightlines change.",
    duration: "EA suggests 20 to 35 minutes.",
    participation: "Explore independently.",
    access:
      "Confirm current promenade access and the connection from the station. No boat access, sailing lesson or marina membership is included.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://sinnisi-yh.co.jp/eng",
      sources: [
        {
          title: "sinnisi-yh.co.jp · Shin Nishinomiya Yacht Harbor",
          url: "https://sinnisi-yh.co.jp/eng",
          note: "Confirm current promenade access and the connection from the station. No boat access, sailing lesson or marina membership is included.",
        },
        {
          title: "hyogo-tourism.jp · Shin Nishinomiya Yacht Harbor",
          url: "https://www.hyogo-tourism.jp/fcnet/location/detail_1207.html",
          note: "The harbour information identifies public visitor areas. Berth occupancy and sightlines change.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "nishinomiya",
  },
  {
    slug: "nishinomiya-trace-the-turns-beyond-the-gate-of-nishinomiya-shrine",
    field: "witness",
    title: "Trace the turns beyond the gate of Nishinomiya Shrine",
    place: "Nishinomiya, Nishinomiya Shrine",
    summary:
      "The approach famous for a sprint rewards a slow walk on an ordinary day.",
    kernel:
      "Begin outside the gate and follow the public path at walking pace. Notice how often trees and walls hide the next section of the approach.",
    rootedness:
      "Nishinomiya’s opening of the gates draws runners on a particular festival morning. The bends are easier to understand without a crowd.",
    shift: "At what point can you first see your destination?",
    humanReturn:
      "The approach famous for a sprint rewards a slow walk on an ordinary day.",
    responsibility:
      "Walk quietly, leave worshippers space and observe local photography rules. Do not stage a race.",
    evidence:
      "Shrine and visitor information support a public visit. The photograph shows a smaller shrine within the grounds.",
    duration: "EA suggests 30 to 45 minutes.",
    participation: "Explore independently.",
    access:
      "Check the shrine calendar and gate hours. Choose an ordinary visiting day. Festival entry and ceremonies have separate rules.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.hyogo-tourism.jp/world/spot/detail_1032.html",
      sources: [
        {
          title: "hyogo-tourism.jp · Nishinomiya Shrine",
          url: "https://www.hyogo-tourism.jp/world/spot/detail_1032.html",
          note: "Check the shrine calendar and gate hours. Choose an ordinary visiting day. Festival entry and ceremonies have separate rules.",
        },
        {
          title: "odekake.hankyu.co.jp · Nishinomiya Shrine",
          url: "https://odekake.hankyu.co.jp/spots/51",
          note: "Shrine and visitor information support a public visit. The photograph shows a smaller shrine within the grounds.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "nishinomiya",
  },
  {
    slug: "genoa-find-the-seam-between-a-painted-ceiling-and-a-real-room",
    field: "witness",
    title: "Find the seam between a painted ceiling and a real room",
    place: "Genoa, Palazzo Rosso",
    summary:
      "The architecture of Palazzo Rosso continues above the plaster line.",
    kernel:
      "Choose an open room on the state floor. Start at the corner of a wall and follow the painted architecture upwards until it gives way to sky or figures.",
    rootedness:
      "In the Brignole Sale family palace on Strada Nuova, the ceiling was another surface on which to display the scale of the household.",
    shift: "Move towards a doorway. Does the illusion still work from there?",
    humanReturn:
      "The architecture of Palazzo Rosso continues above the plaster line.",
    responsibility: "Follow gallery barriers and step aside before looking up.",
    evidence:
      "The city lists museum admission and the visitor guide describes the decorated rooms. The route can change.",
    duration: "EA suggests 60 to 75 minutes.",
    participation: "Museum or heritage visit.",
    access:
      "Check the Musei di Strada Nuova ticket and which rooms are open at Palazzo Rosso. Allow for last entry.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.comune.genova.it/vivere-il-comune/luoghi/musei-di-strada-nuova",
      sources: [
        {
          title: "comune.genova.it · Palazzo Rosso, Genova",
          url: "https://www.comune.genova.it/vivere-il-comune/luoghi/musei-di-strada-nuova",
          note: "Check the Musei di Strada Nuova ticket and which rooms are open at Palazzo Rosso. Allow for last entry.",
        },
        {
          title: "visitgenoa.it · Palazzo Rosso, Genova",
          url: "https://www.visitgenoa.it/it/palazzo-di-francesco-e-ridolfo-brignole-palazzo-rosso",
          note: "The city lists museum admission and the visitor guide describes the decorated rooms. The route can change.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "genoa",
  },
  {
    slug: "genoa-walk-the-length-of-a-genoese-galley",
    field: "learn",
    title: "Walk the length of a Genoese galley",
    place: "Genoa, Galata Museo del Mare",
    summary:
      "The distance between one rowing bench and the next is easier to grasp on foot.",
    kernel:
      "Find the galley reconstruction in the museum and follow its length from the public route. Compare the narrow spacing of the benches with the space needed for a stroke.",
    rootedness:
      "The Galata occupies part of Genoa’s former arsenal. A vessel inside the building gives the old shipyard back its scale.",
    shift:
      "How many people would have to move together to keep those oars apart?",
    humanReturn:
      "The distance between one rowing bench and the next is easier to grasp on foot.",
    responsibility:
      "Follow the permitted route and ask staff about alternatives to stairs.",
    evidence:
      "The museum documents the galley and its setting. Boarding the reconstruction is subject to gallery rules.",
    duration: "EA suggests 60 to 90 minutes.",
    participation: "Museum or heritage visit.",
    access:
      "Check museum admission and gallery access before travelling to the harbour. The submarine is a separate visit and is not required.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.galatamuseodelmare.it/visite/",
      sources: [
        {
          title: "galatamuseodelmare.it · Galata Museo del Mare",
          url: "https://www.galatamuseodelmare.it/visite/",
          note: "Check museum admission and gallery access before travelling to the harbour. The submarine is a separate visit and is not required.",
        },
        {
          title: "galatamuseodelmare.it · Galata Museo del Mare",
          url: "https://www.galatamuseodelmare.it/museo/attrazioni/arsenale-la-galea-sullo-scalo/",
          note: "The museum documents the galley and its setting. Boarding the reconstruction is subject to gallery rules.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "genoa",
  },
  {
    slug: "ottawa-climb-the-canal-in-eight-steps-above-the-ottawa-river",
    field: "learn",
    title: "Climb the canal in eight steps above the Ottawa River",
    place: "Ottawa, Rideau Canal locks",
    summary:
      "Eight chambers take a boat up a hill in the middle of the capital.",
    kernel:
      "Start at the public river end when the path is open. Follow the lock flight uphill and compare the water on opposite sides of each gate.",
    rootedness:
      "The first eight locks on the Rideau Canal carry boats between the river and the higher canal through Ottawa. The steepest part of the journey is right beside downtown.",
    shift: "How many chambers can you see at once from the top?",
    humanReturn:
      "Eight chambers take a boat up a hill in the middle of the capital.",
    responsibility:
      "Keep off gates and equipment. Follow ice, construction and waterside restrictions.",
    evidence:
      "Parks Canada describes the flight and walking route. No lock operation is guaranteed during a visit.",
    duration: "EA suggests 30 to 45 minutes.",
    participation: "Explore independently.",
    access:
      "Check Parks Canada notices for the Ottawa lockstation. Use public paths only. Boat passages depend on navigation season and traffic.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://parks.canada.ca/lhn-nhs/on/rideau/visit/posteeclusage-lockstation/ecluse-lock-ottawa?wbdisable=true",
      sources: [
        {
          title: "parks.canada.ca · Ottawa Locks, Rideau Canal",
          url: "https://parks.canada.ca/lhn-nhs/on/rideau/visit/posteeclusage-lockstation/ecluse-lock-ottawa?wbdisable=true",
          note: "Check Parks Canada notices for the Ottawa lockstation. Use public paths only. Boat passages depend on navigation season and traffic.",
        },
        {
          title: "parks.canada.ca · Ottawa Locks, Rideau Canal",
          url: "https://www.parks.canada.ca/lhn-nhs/on/rideau/activ/sentier-trail/ottawa",
          note: "Parks Canada describes the flight and walking route. No lock operation is guaranteed during a visit.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Canada",
    countrySlug: "canada",
    regionSlug: "ottawa",
  },
  {
    slug: "ottawa-break-a-hot-pastry-at-the-edge-of-byward-market",
    field: "taste",
    title: "Break a hot pastry at the edge of ByWard Market",
    place: "Ottawa, ByWard Market",
    summary: "The thinnest part of a BeaverTail cools first.",
    kernel:
      "At the George Street kiosk ask for a cinnamon and sugar version if offered. Let it cool, then compare the crisp edge with the softer middle.",
    rootedness:
      "The flat stretched pastry has become a familiar Ottawa street snack. The market kiosk makes a useful stop between the Mint and the canal.",
    shift:
      "Where does the sugar stay dry and where does it melt into the dough?",
    humanReturn: "The thinnest part of a BeaverTail cools first.",
    responsibility:
      "Check ingredients, shared fryers and allergens. Keep the queue clear.",
    evidence:
      "The location listing identifies the kiosk. The archive photograph shows an earlier appearance of the stand.",
    duration: "EA suggests 15 to 25 minutes.",
    participation: "Order at the café.",
    access:
      "Check the kiosk at 69 George Street for current opening and menu. Allow extra time for a queue and do not assume indoor seating.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://beavertails.com/stores/byward-market",
      sources: [
        {
          title: "beavertails.com · BeaverTails, ByWard Market",
          url: "https://beavertails.com/stores/byward-market",
          note: "Check the kiosk at 69 George Street for current opening and menu. Allow extra time for a queue and do not assume indoor seating.",
        },
        {
          title: "ottawatourism.ca · BeaverTails, ByWard Market",
          url: "https://ottawatourism.ca/en/ottawa-insider/a-taste-of-canadiana-in-ottawa",
          note: "The location listing identifies the kiosk. The archive photograph shows an earlier appearance of the stand.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Canada",
    countrySlug: "canada",
    regionSlug: "ottawa",
  },
];
export const guideBatch85: PublicExperience[] = records.map((guide) => ({
  ...guide,
  id: guide.slug,
  status: "public_guide",
  demo: false,
  ...guideImage(guide.slug),
}));
