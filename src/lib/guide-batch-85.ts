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
      "Visit Falkirk describes access inside one horse. Andy Scott explains the canal setting. EA has not checked the tour in person.",
    guideReview: {
      scope: "public_programme",
      sources: [
        {
          url: "https://visitfalkirk.com/businessdirectory/the-kelpies/",
          title: "Visit Falkirk · The Kelpies",
          note: "Location and visitor information at The Helix.",
        },
        {
          url: "https://visitfalkirk.com/itineraries/the-heart-of-falkirk/",
          title: "Visit Falkirk · The Heart of Falkirk",
          note: "The guided tour includes access inside one horse.",
        },
        {
          title: "Andy Scott",
          url: "https://www.andyscottsculptor.com/sculptures/the-kelpies",
          note: "The sculptor explains the working horses and the canal setting.",
        },
      ],
      accessUrl: "https://visitfalkirk.com/businessdirectory/the-kelpies/",
      checkedOn: "2026-12-28",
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
      "Check opening days, admission charges and kitchen access with Callendar House before travelling. Ask about the lift if you need step-free access.",
    slug: "falkirk-read-a-country-house-from-its-kitchen",
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "falkirk",
    evidence:
      "Visit Falkirk lists the Georgian kitchen and the council describes the estate. Confirm kitchen activities and any charges directly with the house.",
    guideReview: {
      scope: "public_admission",
      sources: [
        {
          url: "https://visitfalkirk.com/businessdirectory/callendar-house-park/",
          title: "Visit Falkirk · Callendar House and Park",
          note: "Georgian kitchen, location and visitor contact. Check fees directly with the house.",
        },
        {
          title: "Falkirk Council",
          url: "https://www.falkirk.gov.uk/arts-and-culture/callendar-house",
          note: "Setting in the designed landscape of Callendar Park.",
        },
      ],
      accessUrl:
        "https://visitfalkirk.com/businessdirectory/callendar-house-park/",
      checkedOn: "2026-12-28",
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
    duration: "EA suggests 120 to 180 minutes including the descent.",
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
      "The café lists all-day breakfasts and the regional visitor guide locates it by the reservoir. The photograph shows the nearby station. No table view or passing train is assured.",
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
          note: "The café lists all-day breakfasts and the regional visitor guide locates it by the reservoir. The photograph shows the nearby station. No table view or passing train is assured.",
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
    duration: "Allow two hours for the listed session.",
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
    duration: "Allow half a day for the vehicle circuit.",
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
      "Start on the northern promenade. Look along the eastern edge, then walk west until you lose sight of the next section of bank. Turn around at the first bend. Which shore still looks as if someone drew it with a ruler?",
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
      "Use the north shore for a short out-and-back walk. Check local diversions and daylight. The walk needs no boat connection. Keep the north end as your meeting point, particularly during Maschseefest when the lakeside fills with people.",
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
      "The location listing identifies the kiosk. The photograph illustrates three toppings. The kiosk menu can change.",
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
          note: "The location listing identifies the kiosk. The photograph illustrates three toppings. The kiosk menu can change.",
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
    slug: "waterford-find-the-prison-inside-a-viking-tower",
    field: "witness",
    title: "Climb past a prison cell in Reginald’s Tower",
    place: "Reginald's Tower",
    summary:
      "On the spiral stair, a nineteenth-century prison cell interrupts the story of Viking Waterford.",
    kernel:
      "Start on the quay and take in the thickness of the round tower. On the way up to the Viking displays, pause where the remains of a cell fit into the climb.",
    rootedness:
      "The Vikings built a wooden fort here. The Anglo-Normans built the stone tower, which later served as a mint and a store for weapons.",
    shift:
      "The most recent use of the tower may be the hardest to imagine. A family once lived here.",
    humanReturn: "Which detail would tell you this had ever been a home?",
    responsibility: "The upper floors involve narrow turns.",
    evidence:
      "Heritage Ireland gives the winter schedule and identifies the cell. The museum describes the Viking collection. EA has not assessed the stairs in person.",
    duration: "EA suggests 40 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Closed until 6 January 2027. In winter, visit Wednesday to Sunday from 9.30am. Last admission is at 4.15pm. Check the tower notice before setting out.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://heritageireland.ie/visit/places-to-visit/reginalds-tower/",
      sources: [
        {
          title: "heritageireland.ie · Reginald's Tower",
          url: "https://heritageireland.ie/visit/places-to-visit/reginalds-tower/",
          note: "The state heritage service distinguishes the wooden fort from the stone tower and posts winter admission dates.",
        },
        {
          title: "waterfordtreasures.com · Reginald's Tower",
          url: "https://waterfordtreasures.com/museum/reginalds-tower/",
          note: "The museum describes the Viking objects displayed inside the tower.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Ireland",
    countrySlug: "ireland",
    regionSlug: "waterford",
  },
  {
    slug: "waterford-catch-the-gold-in-a-medieval-stitch",
    field: "witness",
    title: "Catch the gold in a medieval stitch",
    place: "Medieval Museum, Waterford",
    summary:
      "A step to the left can make a gold figure disappear into the cloth.",
    kernel:
      "Move sideways in front of the vestments and watch which threads light up first. Step back until the gold resolves into a figure, then move in again to see what the stitching does to light.",
    rootedness:
      "Metal thread gave Waterford’s fifteenth-century church garments a brilliance that changes with the viewer.",
    shift:
      "Metal thread gave Waterford’s fifteenth-century church garments a brilliance that changes with the viewer.",
    humanReturn:
      "Move sideways in front of the vestments and watch which threads light up first.",
    responsibility: "Keep flash off around textiles.",
    evidence:
      "The linked sources describe Medieval Museum, Waterford and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Book the Medieval Museum separately and check gallery access. Ask for the cloth-of-gold vestments before buying a ticket if they are the reason for your visit.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://waterfordtreasures.com/museum/medieval-museum/",
      sources: [
        {
          title: "waterfordtreasures.com · Medieval Museum, Waterford",
          url: "https://waterfordtreasures.com/museum/medieval-museum/",
          note: "Book the Medieval Museum separately and check gallery access. Keep flash off around textiles.",
        },
        {
          title: "visitwaterford.com · Medieval Museum, Waterford",
          url: "https://visitwaterford.com/activities/medieval-museum",
          note: "Metal thread gave Waterford’s fifteenth-century church garments a brilliance that changes with the viewer.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Ireland",
    countrySlug: "ireland",
    regionSlug: "waterford",
  },
  {
    slug: "milwaukee-pull-up-a-stool-for-a-milwaukee-fish-fry",
    field: "taste",
    title: "Pull up a stool for a Milwaukee fish fry",
    place: "St. Paul Fish Company, Milwaukee Public Market",
    summary:
      "At a counter in the Third Ward, a Friday night in Wisconsin fits on a lunch tray.",
    kernel:
      "Break through the crust while the fish is hot and try the first bite before adding anything. Try a second piece with the usual accompaniments. Listen for the difference between the edge and the centre of the coating.",
    rootedness:
      "The public market brings a Wisconsin Friday supper tradition to a Third Ward counter.",
    shift:
      "The public market brings a Wisconsin Friday supper tradition to a Third Ward counter.",
    humanReturn:
      "Break through the crust while the fish is hot and try the first bite before adding anything.",
    responsibility: "Ask about fish species and shared fryers before ordering.",
    evidence:
      "The market confirms the location and the restaurant publishes the menu. A seat at the counter and a particular fish depend on the day.",
    duration: "EA suggests 45 minutes.",
    participation: "Order on site.",
    access:
      "Find the St. Paul counter inside Milwaukee Public Market. Ask which fish is frying today. The menu lists a walleye fry, the plate pictured here. Check the counter’s hours before heading over.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl:
        "https://milwaukeepublicmarket.org/vendors/st-paul-fish-company",
      sources: [
        {
          title:
            "milwaukeepublicmarket.org · St. Paul Fish Company, Milwaukee Public Market",
          url: "https://milwaukeepublicmarket.org/vendors/st-paul-fish-company",
          note: "Check the fish fry menu and counter hours. Ask about fish species and shared fryers before ordering.",
        },
        {
          title: "St. Paul Fish Company · Public Market menu",
          url: "https://www.stpaulfish.com/st-paul-fish-company-public-market/menu/",
          note: "The restaurant lists its fish fry choices, including walleye. The day’s catch may vary.",
        },
        {
          title:
            "theinfatuation.com · St. Paul Fish Company, Milwaukee Public Market",
          url: "https://www.theinfatuation.com/milwaukee/reviews/st-paul-fish-company",
          note: "The public market brings a Wisconsin Friday supper tradition to a Third Ward counter.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "milwaukee",
  },
  {
    slug: "milwaukee-look-behind-the-reception-rooms-at-pabst-mansion",
    field: "witness",
    title: "Look behind the reception rooms at Pabst Mansion",
    place: "Pabst Mansion",
    summary:
      "There are two houses here. One was designed to be seen, the other to keep the first one running.",
    kernel:
      "Trace the distance from a room made for entertaining to the nearest service door. Try drawing the route a plate would take to the table. Which door keeps most of that journey out of sight?",
    rootedness:
      "The brewing family’s house depended on a second pattern of movement almost invisible to guests.",
    shift:
      "The brewing family’s house depended on a second pattern of movement almost invisible to guests.",
    humanReturn:
      "Trace the distance from a room made for entertaining to the nearest service door.",
    responsibility: "Special tours have separate tickets.",
    evidence:
      "The linked sources describe Pabst Mansion and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Choose the regular house visit and confirm accessible floors. Ask which rooms the chosen tour enters. Plan around the tour start if you are walking over from downtown Milwaukee.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.pabstmansion.com/faqs-2/",
      sources: [
        {
          title: "pabstmansion.com · Pabst Mansion",
          url: "https://www.pabstmansion.com/faqs-2/",
          note: "Choose the regular house visit and confirm accessible floors. Special tours have separate tickets.",
        },
        {
          title: "travelwisconsin.com · Pabst Mansion",
          url: "https://www.travelwisconsin.com/things-to-do/culture-arts/museums-history/pabst-mansion",
          note: "The brewing family’s house depended on a second pattern of movement almost invisible to guests.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "milwaukee",
  },
  {
    slug: "cork-stand-where-the-prison-wings-meet",
    field: "witness",
    title: "Stand where the prison wings meet",
    place: "Cork City Gaol",
    summary: "How many doors can you see without turning your head?",
    kernel:
      "From the centre look along each gallery and find the doors visible from a single position. Now pick a doorway at the far end. How much of the same building could a person see from there?",
    rootedness:
      "The radial layout of Cork City Gaol made sightlines an instrument of supervision.",
    shift:
      "The radial layout of Cork City Gaol made sightlines an instrument of supervision.",
    humanReturn:
      "From the centre look along each gallery and find the doors visible from a single position.",
    responsibility: "Check language options and access to upper levels.",
    evidence:
      "The linked sources describe Cork City Gaol and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Choose guided or independent admission. If the galleries matter to you, ask which levels you can reach on the route you choose before paying.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://corkcitygaol.com/visit-us/",
      sources: [
        {
          title: "corkcitygaol.com · Cork City Gaol",
          url: "https://corkcitygaol.com/visit-us/",
          note: "Choose guided or independent admission. Check language options and access to upper levels.",
        },
        {
          title: "discoverireland.ie · Cork City Gaol",
          url: "https://www.discoverireland.ie/cork/cork-city-gaol-heritage-centre",
          note: "The radial layout of Cork City Gaol made sightlines an instrument of supervision.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Ireland",
    countrySlug: "ireland",
    regionSlug: "cork",
  },
  {
    slug: "cork-line-up-corks-cathedral-spires-from-the-fort",
    field: "witness",
    title: "Line up Cork’s cathedral spires from the fort",
    place: "Elizabeth Fort, Cork",
    summary:
      "The best map of Cork’s low ground might be the one you see over a battlement.",
    kernel:
      "Walk the open rampart and use the cathedral to orient yourself above the falling streets. Follow a single roofline downhill until another street cuts across it. Find the same junction again at street level.",
    rootedness:
      "Elizabeth Fort guarded the southern approach to a city built low along the Lee.",
    shift:
      "Elizabeth Fort guarded the southern approach to a city built low along the Lee.",
    humanReturn:
      "Walk the open rampart and use the cathedral to orient yourself above the falling streets.",
    responsibility:
      "A guided visit is a separate arrangement. Stay behind railings.",
    evidence:
      "The linked sources describe Elizabeth Fort, Cork and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Independent visit.",
    access:
      "Check opening and weather restrictions. The high walk is the point of this visit. Confirm the walls are open before making the climb up Barrack Street.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.corkcity.ie/en/elizabeth-fort",
      sources: [
        {
          title: "corkcity.ie · Elizabeth Fort, Cork",
          url: "https://www.corkcity.ie/en/elizabeth-fort",
          note: "Check opening and weather restrictions. A guided visit is a separate arrangement. Stay behind railings.",
        },
        {
          title: "discoverireland.ie · Elizabeth Fort, Cork",
          url: "https://www.discoverireland.ie/cork/elizabeth-fort",
          note: "Elizabeth Fort guarded the southern approach to a city built low along the Lee.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Ireland",
    countrySlug: "ireland",
    regionSlug: "cork",
  },
  {
    slug: "zaandam-follow-colour-through-a-windmill",
    field: "learn",
    title: "Follow colour through a windmill",
    place: "De Kat, Zaanse Schans",
    summary: "A Dutch windmill can give a painter a whole palette.",
    kernel:
      "Find the pigment barrels and trace the drive from the sails down to the grinding stones. Look for the point where turning motion changes direction. Imagine what would happen to the stones if the wind dropped.",
    rootedness:
      "At De Kat the Zaan’s industrial wind power turns raw material into painters’ colour.",
    shift:
      "At De Kat the Zaan’s industrial wind power turns raw material into painters’ colour.",
    humanReturn:
      "Find the pigment barrels and trace the drive from the sails down to the grinding stones.",
    responsibility:
      "Check operation and steep stair access. Keep clear of the machinery.",
    evidence:
      "The linked sources describe De Kat, Zaanse Schans and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Get mill admission separately. Look up Verfmolen De Kat specifically. Its regular day ends at 4.30pm and special hours can apply.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.verfmolendekat.com/nl/kom-langs/praktische-informatie/",
      sources: [
        {
          title: "verfmolendekat.com · De Kat, Zaanse Schans",
          url: "https://www.verfmolendekat.com/nl/kom-langs/praktische-informatie/",
          note: "Get mill admission separately. Check operation and steep stair access. Keep clear of the machinery.",
        },
        {
          title: "dezaanseschans.nl · De Kat, Zaanse Schans",
          url: "https://www.dezaanseschans.nl/molens/de-kat",
          note: "At De Kat the Zaan’s industrial wind power turns raw material into painters’ colour.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "zaandam",
  },
  {
    slug: "zaandam-find-a-wooden-cottage-inside-its-own-museum",
    field: "witness",
    title: "Find a wooden cottage inside its own museum",
    place: "Czaar Peterhuisje",
    summary:
      "In Zaandam, a building shelters a much smaller building with a surprisingly famous lodger.",
    kernel:
      "Stand between the two buildings and look up to see where the older roof stops. Follow a single wall down to its base. The gap around the house tells you how small the original rooms are.",
    rootedness:
      "The modest shipworker’s house where Peter the Great lodged in Zaandam acquired an entire protective building.",
    shift:
      "The modest shipworker’s house where Peter the Great lodged in Zaandam acquired an entire protective building.",
    humanReturn:
      "Stand between the two buildings and look up to see where the older roof stops.",
    responsibility: "Space around the cottage is tight.",
    evidence:
      "The linked sources describe Czaar Peterhuisje and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check Zaans Museum’s separate house calendar and holiday closures. The house is in Zaandam. Its usual Tuesday to Sunday opening makes Monday a poor choice for a detour from the mills.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://zaansmuseum.nl/en/tsar-peter-house/",
      sources: [
        {
          title: "zaansmuseum.nl · Czaar Peterhuisje",
          url: "https://zaansmuseum.nl/en/tsar-peter-house/",
          note: "Check Zaans Museum’s separate house calendar and holiday closures. Space around the cottage is tight.",
        },
        {
          title: "zaans.nl · Czaar Peterhuisje",
          url: "https://www.zaans.nl/en/locations/2582052081/tsar-peter-house",
          note: "The modest shipworker’s house where Peter the Great lodged in Zaandam acquired an entire protective building.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "zaandam",
  },
  {
    slug: "shanghai-follow-the-huangpu-around-a-miniature-shanghai",
    field: "learn",
    title: "Follow the Huangpu around a miniature Shanghai",
    place: "Shanghai Urban Planning Exhibition Center",
    summary:
      "Find a bend in the Huangpu indoors. Then go outside and see how much city fits inside that curve.",
    kernel:
      "Use the bend in the river to locate the old town, then try to pick out a street you know. Start at the Bund. Turn your back on the model and sketch the river bend before looking again.",
    rootedness:
      "The city model compresses the distance between Shanghai’s older core and the towers across the water.",
    shift:
      "The city model compresses the distance between Shanghai’s older core and the towers across the water.",
    humanReturn:
      "Use the bend in the river to locate the old town, then try to pick out a street you know.",
    responsibility: "The exhibition centre normally closes Wednesday.",
    evidence:
      "The linked sources describe Shanghai Urban Planning Exhibition Center and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 75 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check admission arrangements and model availability. The centre lists a 4pm last entry and normally closes on Wednesdays. Leave time to orient yourself before closing.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.supec.org.cn/index-en.html",
      sources: [
        {
          title: "supec.org.cn · Shanghai Urban Planning Exhibition Center",
          url: "https://www.supec.org.cn/index-en.html",
          note: "Check admission arrangements and model availability. The exhibition centre normally closes Wednesday.",
        },
        {
          title:
            "meet-in-shanghai.net · Shanghai Urban Planning Exhibition Center",
          url: "https://www.meet-in-shanghai.net/en/museums/shanghai-urban-planning-exhibition-center-296331/",
          note: "The city model compresses the distance between Shanghai’s older core and the towers across the water.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "China",
    countrySlug: "china",
    regionSlug: "shanghai",
  },
  {
    slug: "shanghai-hear-a-melody-change-hands-on-the-bund",
    field: "witness",
    title: "Hear a melody change hands on the Bund",
    place: "Jazz Bar, Fairmont Peace Hotel",
    summary:
      "Spend a set listening for the moment a hotel bar starts to sound like a ballroom.",
    kernel:
      "Follow the last few notes of one solo into the next instrument’s first phrase. At the next handover listen to the rhythm section instead. Which player signals that the conversation is moving on?",
    rootedness:
      "The Peace Hotel’s Old Jazz Band keeps a strand of Shanghai ballroom music audible in a hotel bar.",
    shift:
      "The Peace Hotel’s Old Jazz Band keeps a strand of Shanghai ballroom music audible in a hotel bar.",
    humanReturn:
      "Follow the last few notes of one solo into the next instrument’s first phrase.",
    responsibility:
      "Confirm musicians, minimum spend and age rules. Ask before recording.",
    evidence:
      "The linked sources describe Jazz Bar, Fairmont Peace Hotel and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 75 minutes.",
    participation: "Join a scheduled visit or session.",
    access:
      "Reserve for the named set. Ask the Peace Hotel for the musicians, start time and minimum spend. A table elsewhere in the hotel gives you a different evening.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.fairmont.com/en/hotels/shanghai/fairmont-peace-hotel/dining/the-jazz-bar.bar.html-0.html",
      sources: [
        {
          title: "fairmont.com · Jazz Bar, Fairmont Peace Hotel",
          url: "https://www.fairmont.com/en/hotels/shanghai/fairmont-peace-hotel/dining/the-jazz-bar.bar.html-0.html",
          note: "Reserve for the named set. Confirm musicians, minimum spend and age rules. Ask before recording.",
        },
        {
          title: "rachelgouk.com · Jazz Bar, Fairmont Peace Hotel",
          url: "https://www.rachelgouk.com/listings/the-jazz-bar-fairmont-peace-hotel/",
          note: "The Peace Hotel’s Old Jazz Band keeps a strand of Shanghai ballroom music audible in a hotel bar.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "China",
    countrySlug: "china",
    regionSlug: "shanghai",
  },
  {
    slug: "potsdam-compare-two-versions-of-afternoon-light",
    field: "witness",
    title: "Compare two versions of afternoon light",
    place: "Museum Barberini",
    summary: "Try to tell the time of day from the shadows in two paintings.",
    kernel:
      "Choose two Impressionist landscapes and compare the colour of the shadows before looking at the labels. Cover the bright part of each view with your hand at a distance. How much colour is left in the darkest passages?",
    rootedness:
      "Potsdam’s reconstructed riverside palace houses a collection especially rich in French Impressionism.",
    shift:
      "Potsdam’s reconstructed riverside palace houses a collection especially rich in French Impressionism.",
    humanReturn:
      "Choose two Impressionist landscapes and compare the colour of the shadows before looking at the labels.",
    responsibility:
      "Loans and individual works change. Usually closed Tuesday.",
    evidence:
      "The linked sources describe Museum Barberini and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 75 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Book museum admission and check the display list. Use the Barberini collection listings to find a painter you want to compare. Temporary shows may change the route.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.museum-barberini.de/de/besuch/692/besuch-planen",
      sources: [
        {
          title: "museum-barberini.de · Museum Barberini",
          url: "https://www.museum-barberini.de/de/besuch/692/besuch-planen",
          note: "Book museum admission and check the display list. Loans and individual works change. Usually closed Tuesday.",
        },
        {
          title: "potsdamtourismus.de · Museum Barberini",
          url: "https://www.potsdamtourismus.de/poi/museum-barberini",
          note: "Potsdam’s reconstructed riverside palace houses a collection especially rich in French Impressionism.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "potsdam",
  },
  {
    slug: "potsdam-climb-through-the-vines-at-sanssouci",
    field: "restore",
    title: "Climb through the vines at Sanssouci",
    place: "Sanssouci",
    summary:
      "Before you look up at the palace, look along a single row of vines.",
    kernel:
      "Follow the central axis up the terraces and turn at each landing to watch the garden widen. On the way down, follow one line of planting as it disappears behind the lip of each terrace.",
    rootedness:
      "The slope below Frederick’s palace was built as a terraced vineyard, with cultivation folded into the architecture.",
    shift:
      "The slope below Frederick’s palace was built as a terraced vineyard, with cultivation folded into the architecture.",
    humanReturn:
      "Follow the central axis up the terraces and turn at each landing to watch the garden widen.",
    responsibility: "The palace interior requires its own timed admission.",
    evidence:
      "The linked sources describe Sanssouci and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Independent visit.",
    access:
      "Check park access and step-free alternatives. Allow a separate time slot for the palace interior. For a garden walk, pick a return route before starting up the steps.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.spsg.de/schloesser-gaerten/objekt/schloss-sanssouci",
      sources: [
        {
          title: "spsg.de · Sanssouci",
          url: "https://www.spsg.de/schloesser-gaerten/objekt/schloss-sanssouci",
          note: "Check park access and step-free alternatives. The palace interior requires its own timed admission.",
        },
        {
          title: "potsdamtourismus.de · Sanssouci",
          url: "https://www.potsdamtourismus.de/poi/schloss-sanssouci",
          note: "The slope below Frederick’s palace was built as a terraced vineyard, with cultivation folded into the architecture.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "potsdam",
  },
  {
    slug: "wuppertal-look-for-an-industrial-city-in-its-paintings",
    field: "witness",
    title: "Look for an industrial city in its paintings",
    place: "Von der Heydt-Museum",
    summary:
      "Inside Elberfeld’s old town hall, try to see the city through its collectors’ eyes.",
    kernel:
      "Choose a street scene and compare its colours with the façades outside the old town hall. Pick a colour that seems exaggerated. Look for its nearest match in a reflection or a shop window in Elberfeld.",
    rootedness:
      "Elberfeld’s former seat of government became a gallery shaped by the valley’s collecting families.",
    shift:
      "Elberfeld’s former seat of government became a gallery shaped by the valley’s collecting families.",
    humanReturn:
      "Choose a street scene and compare its colours with the façades outside the old town hall.",
    responsibility:
      "Plan from Tuesday onwards without relying on a particular painting.",
    evidence:
      "The linked sources describe Von der Heydt-Museum and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check the current hang and ticket options. Ask which galleries currently show the collection. A temporary exhibition can change where you start this exercise.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://von-der-heydt-museum.de/besuchen/informationen/",
      sources: [
        {
          title: "von-der-heydt-museum.de · Von der Heydt-Museum",
          url: "https://von-der-heydt-museum.de/besuchen/informationen/",
          note: "Check the current hang and ticket options. Plan from Tuesday onwards without relying on a particular painting.",
        },
        {
          title: "nrw-tourismus.de · Von der Heydt-Museum",
          url: "https://www.nrw-tourismus.de/museen/von-der-heydt-museum",
          note: "Elberfeld’s former seat of government became a gallery shaped by the valley’s collecting families.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "wuppertal",
  },
  {
    slug: "wuppertal-cycle-from-a-viaduct-into-a-railway-tunnel",
    field: "move",
    title: "Cycle from a viaduct into a railway tunnel",
    place: "Nordbahntrasse, Wuppertal",
    summary:
      "A railway engineer has already done the hardest part of this cycle ride.",
    kernel:
      "Pick a signed section near Mirke and notice how little the gradient changes as the ground drops away. Look sideways at roof height, then back at the track ahead. The old railway makes the climb almost disappear.",
    rootedness:
      "Freight trains needed a level line across Wuppertal’s steep neighbourhoods. Cyclists inherited it.",
    shift:
      "Freight trains needed a level line across Wuppertal’s steep neighbourhoods. Cyclists inherited it.",
    humanReturn:
      "Pick a signed section near Mirke and notice how little the gradient changes as the ground drops away.",
    responsibility: "Check tunnel closures and yield on shared stretches.",
    evidence:
      "The linked sources describe Nordbahntrasse, Wuppertal and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 75 minutes.",
    participation: "Independent visit.",
    access:
      "Arrange a bike, lights and helmet separately. Choose your turning point before entering the first tunnel and leave enough daylight for the ride back to Mirke.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.naturparkbergischesland.de/tour/nordbahntrasse",
      sources: [
        {
          title: "naturparkbergischesland.de · Nordbahntrasse, Wuppertal",
          url: "https://www.naturparkbergischesland.de/tour/nordbahntrasse",
          note: "Arrange a bike, lights and helmet separately. Check tunnel closures and yield on shared stretches.",
        },
        {
          title: "nordbahntrasse.de · Nordbahntrasse, Wuppertal",
          url: "https://nordbahntrasse.de/service",
          note: "Freight trains needed a level line across Wuppertal’s steep neighbourhoods. Cyclists inherited it.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "wuppertal",
  },
  {
    slug: "hakone-compare-lake-ashi-with-a-painted-landscape",
    field: "witness",
    title: "Compare Lake Ashi with a painted landscape",
    place: "Narukawa Art Museum",
    summary:
      "At Lake Ashi, the view beyond the glass deserves as much time as the paintings.",
    kernel:
      "Look through the lounge window before choosing a landscape in the galleries. Compare where each horizon sits. Come back to the glass after seeing the paintings. Which part of the view would you leave outside your own frame?",
    rootedness:
      "The museum sets modern Japanese painting against a broad view across Hakone’s crater lake.",
    shift:
      "The museum sets modern Japanese painting against a broad view across Hakone’s crater lake.",
    humanReturn:
      "Look through the lounge window before choosing a landscape in the galleries. Compare where each horizon sits.",
    responsibility: "Visibility and displayed paintings vary.",
    evidence:
      "The linked sources describe Narukawa Art Museum and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check museum admission and transport from Moto-Hakone. From the Moto-Hakone sightseeing boat landing the museum lists a three-minute walk. Allow for the uphill approach.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.narukawamuseum.co.jp/en/about/access.html",
      sources: [
        {
          title: "narukawamuseum.co.jp · Narukawa Art Museum",
          url: "https://www.narukawamuseum.co.jp/en/about/access.html",
          note: "Check museum admission and transport from Moto-Hakone. Visibility and displayed paintings vary.",
        },
        {
          title: "hakonenavi.jp · Narukawa Art Museum",
          url: "https://www.hakonenavi.jp/international/en/spot/431",
          note: "The museum sets modern Japanese painting against a broad view across Hakone’s crater lake.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "hakone",
  },
  {
    slug: "hakone-see-how-a-road-could-be-watched-from-the-lake",
    field: "witness",
    title: "See how a road could be watched from the lake",
    place: "Hakone Checkpoint",
    summary:
      "What would an official have seen before a traveller even reached the gate?",
    kernel:
      "Trace the old road between the gates and find where a guard could see both land and water. Walk the same short stretch in reverse. Notice how early a traveller would have become visible from the post.",
    rootedness:
      "The reconstructed checkpoint recalls the controls on travel along the Tōkaidō through Hakone.",
    shift:
      "The reconstructed checkpoint recalls the controls on travel along the Tōkaidō through Hakone.",
    humanReturn:
      "Trace the old road between the gates and find where a guard could see both land and water.",
    responsibility:
      "The upper lookout involves steps. Use the lower route if needed.",
    evidence:
      "The linked sources describe Hakone Checkpoint and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 50 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check seasonal admission and last entry. Use the checkpoint calendar when planning around a lake boat. The last museum entry may determine which crossing to take.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.hakonesekisyo.jp/userguide/index.html",
      sources: [
        {
          title: "hakonesekisyo.jp · Hakone Checkpoint",
          url: "https://www.hakonesekisyo.jp/userguide/index.html",
          note: "Check seasonal admission and last entry. The upper lookout involves steps. Use the lower route if needed.",
        },
        {
          title: "visitkanagawa.jp · Hakone Checkpoint",
          url: "https://visitkanagawa.jp/destination/hakone-checkpoint/193",
          note: "The reconstructed checkpoint recalls the controls on travel along the Tōkaidō through Hakone.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "hakone",
  },
  {
    slug: "manchester-follow-daylight-along-a-gothic-reading-desk",
    field: "witness",
    title: "Follow daylight along a Gothic reading desk",
    place: "John Rylands Library",
    summary:
      "In the Historic Reading Room, the windows are as much a part of the desk as the woodwork.",
    kernel:
      "Look for the brightest seat in the historic reading room and follow the light back to its window.",
    rootedness:
      "Enriqueta Rylands founded the library in memory of her husband John. The building brings the scale of a Gothic church to a public reading room on Deansgate.",
    shift: "The best seat changes with the light.",
    humanReturn:
      "Where would you put a book to keep your writing hand from casting a shadow?",
    responsibility: "Respect readers and any limits on photography.",
    evidence:
      "The university gives two slightly different holiday windows. EA uses the later end date for visitors. Reading appointments have a separate timetable.",
    duration: "EA suggests 45 minutes.",
    participation: "Independent visit.",
    access:
      "Plan a public visit after 6 January 2027. The 4 January reopening is for registered readers by appointment. Usual free entry is Wednesday to Saturday, 10am to 5pm, with last entry at 4.40pm. Check room access on the day.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.library.manchester.ac.uk/rylands/visit/",
      sources: [
        {
          title: "library.manchester.ac.uk · John Rylands Library",
          url: "https://www.library.manchester.ac.uk/rylands/visit/",
          note: "Free public visiting days, opening hours and last entry.",
        },
        {
          title: "library.manchester.ac.uk · John Rylands Library",
          url: "https://www.library.manchester.ac.uk/rylands/visit/plan-your-visit/",
          note: "The university lists holiday closures and distinguishes reader appointments from general visiting.",
        },
        {
          title: "University of Manchester · Library history",
          url: "https://www.library.manchester.ac.uk/rylands/about/our-history/",
          note: "The founding of the library and its opening to the public.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "manchester",
  },
  {
    slug: "manchester-put-together-supper-under-a-former-meat-market-roof",
    field: "taste",
    title: "Put together supper under a former meat-market roof",
    place: "Mackie Mayor, Manchester",
    summary:
      "One roof, several kitchens. Agree on a table before anyone decides what to eat.",
    kernel:
      "Take a lap before ordering and compare the kitchens you can reach from one communal table. Ask one person to choose something to share while the others find seats. See which dishes arrive first.",
    rootedness:
      "The old Smithfield market building still gathers independent food traders under one span.",
    shift:
      "The old Smithfield market building still gathers independent food traders under one span.",
    humanReturn:
      "Take a lap before ordering and compare the kitchens you can reach from one communal table.",
    responsibility: "Shared seating depends on space.",
    evidence:
      "The linked sources describe Mackie Mayor, Manchester and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Order on site.",
    access:
      "Check each kitchen’s last orders and allergen information. Mackie Mayor normally closes on Monday. Look up individual traders before travelling for a particular plate.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://mackie-mayor.co.uk/",
      sources: [
        {
          title: "mackie-mayor.co.uk · Mackie Mayor, Manchester",
          url: "https://mackie-mayor.co.uk/",
          note: "Check each kitchen’s last orders and allergen information. Shared seating depends on space.",
        },
        {
          title: "manchester-list.com · Mackie Mayor, Manchester",
          url: "https://manchester-list.com/food-and-drink/the-best-food-halls-in-manchester/",
          note: "The old Smithfield market building still gathers independent food traders under one span.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "manchester",
  },
  {
    slug: "hague-try-to-walk-an-impossible-staircase",
    field: "learn",
    title: "Try to walk an impossible staircase",
    place: "Escher in Het Paleis",
    summary:
      "Walk up a real staircase before trying to make sense of one of Escher’s.",
    kernel:
      "Pick a route through an Escher print and follow every landing until the levels stop agreeing. Put your finger in the air where the first staircase ought to end. Try starting from the opposite corner.",
    rootedness:
      "A former royal palace in The Hague provides real stairs against which to test the artist’s invented ones.",
    shift:
      "A former royal palace in The Hague provides real stairs against which to test the artist’s invented ones.",
    humanReturn:
      "Pick a route through an Escher print and follow every landing until the levels stop agreeing.",
    responsibility:
      "Choose an available architectural print rather than counting on a named work.",
    evidence:
      "The linked sources describe Escher in Het Paleis and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check palace admission and displays. The palace normally opens Tuesday to Sunday. Leave time to return to the print that fooled you on the first pass.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.escherinhetpaleis.nl/bezoek/openingstijden",
      sources: [
        {
          title: "escherinhetpaleis.nl · Escher in Het Paleis",
          url: "https://www.escherinhetpaleis.nl/bezoek/openingstijden",
          note: "Check palace admission and displays. Choose an available architectural print rather than counting on a named work.",
        },
        {
          title: "escherinhetpaleis.nl · Escher in Het Paleis",
          url: "https://www.escherinhetpaleis.nl/het-paleis/geschiedenis",
          note: "A former royal palace in The Hague provides real stairs against which to test the artist’s invented ones.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "hague",
  },
  {
    slug: "hague-step-down-into-a-sculpture-museum-in-the-dunes",
    field: "witness",
    title: "Step down into a sculpture museum in the dunes",
    place: "Museum Beelden aan Zee",
    summary:
      "Leave the promenade and look for the museum tucked into the sand.",
    kernel:
      "From the promenade look for the entrance, then trace the return of daylight around the sculptures. Take one slow circuit of a figure. Watch where light from above separates a shoulder or a face from the background.",
    rootedness:
      "Beelden aan Zee fits galleries into the dune behind the busy Scheveningen seafront.",
    shift:
      "Beelden aan Zee fits galleries into the dune behind the busy Scheveningen seafront.",
    humanReturn:
      "From the promenade look for the entrance, then trace the return of daylight around the sculptures.",
    responsibility: "Allow for the journey from central The Hague.",
    evidence:
      "The linked sources describe Museum Beelden aan Zee and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 75 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check museum hours and terrace access. Plan for a Tuesday to Sunday visit in Scheveningen. On a windy day make the indoor galleries your starting point.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.beeldenaanzee.nl/tickets",
      sources: [
        {
          title: "beeldenaanzee.nl · Museum Beelden aan Zee",
          url: "https://www.beeldenaanzee.nl/tickets",
          note: "Check museum hours and terrace access. Allow for the journey from central The Hague.",
        },
        {
          title: "beeldenaanzee.nl · Museum Beelden aan Zee",
          url: "https://www.beeldenaanzee.nl/tickets/veelgestelde-vragen",
          note: "Beelden aan Zee fits galleries into the dune behind the busy Scheveningen seafront.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "hague",
  },
  {
    slug: "alexandria-compare-two-seas-from-the-walls-of-qaitbay",
    field: "witness",
    title: "Compare two seas from the walls of Qaitbay",
    place: "Qaitbay Citadel",
    summary:
      "Stand at the turn of the harbour and look along the line a ship would have to take.",
    kernel:
      "Find an opening facing the harbour and another facing open water. Compare the surface on each side. Find a place where the wall is thick enough to cut the sea into a narrow strip. From a secure spot, look for where the horizon vanishes.",
    rootedness:
      "At the end of the former island of Pharos the citadel marks a turning point on Alexandria’s waterfront.",
    shift:
      "At the end of the former island of Pharos the citadel marks a turning point on Alexandria’s waterfront.",
    humanReturn:
      "Find an opening facing the harbour and another facing open water. Compare the surface on each side.",
    responsibility: "Use permitted viewpoints away from exposed edges.",
    evidence:
      "The linked sources describe Qaitbay Citadel and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check monument tickets and open levels. Allow for the exposed approach at the end of the Corniche. Ask which seaward rooms are open before climbing.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://egymonuments.gov.eg/en/monuments/qaitbay-fort/",
      sources: [
        {
          title: "egymonuments.gov.eg · Qaitbay Citadel",
          url: "https://egymonuments.gov.eg/en/monuments/qaitbay-fort/",
          note: "Check monument tickets and open levels. Use permitted viewpoints away from exposed edges.",
        },
        {
          title: "sis.gov.eg · Qaitbay Citadel",
          url: "https://sis.gov.eg/en/media-center/news/tourism-ministry-inaugurates-new-visitor-centre-of-alexandrias-qaitbay-citadel/",
          note: "At the end of the former island of Pharos the citadel marks a turning point on Alexandria’s waterfront.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Egypt",
    countrySlug: "egypt",
    regionSlug: "alexandria",
  },
  {
    slug: "alexandria-follow-one-material-through-alexandrias-history",
    field: "learn",
    title: "Follow one material through Alexandria’s history",
    place: "Alexandria National Museum",
    summary:
      "Choose one object small enough to hold and follow it back to the Alexandria that made it.",
    kernel:
      "Pick glass, stone or metal and look for it in objects from two different periods. Look for a change in the way the material fits a hand. Does the shape suggest a different use?",
    rootedness:
      "A former private palace holds a collection spanning successive versions of the Mediterranean city.",
    shift:
      "A former private palace holds a collection spanning successive versions of the Mediterranean city.",
    humanReturn:
      "Pick glass, stone or metal and look for it in objects from two different periods.",
    responsibility: "Some galleries may be unavailable.",
    evidence:
      "The linked sources describe Alexandria National Museum and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 75 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Use the listing for the National Museum on Fouad Street. Other Alexandria collections have separate tickets and opening hours.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://egymonuments.gov.eg/en/museums/alexandria-national-museum",
      sources: [
        {
          title: "egymonuments.gov.eg · Alexandria National Museum",
          url: "https://egymonuments.gov.eg/en/museums/alexandria-national-museum",
          note: "Check ministry hours, tickets and open rooms. Some galleries may be unavailable.",
        },
        {
          title: "egymonuments.com · Alexandria National Museum",
          url: "https://egymonuments.com/en/locations/details/AlexandriaNationalMuseum",
          note: "A former private palace holds a collection spanning successive versions of the Mediterranean city.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Egypt",
    countrySlug: "egypt",
    regionSlug: "alexandria",
  },
  {
    slug: "christchurch-count-the-colours-on-new-regent-street",
    field: "witness",
    title: "Count the colours on New Regent Street",
    place: "New Regent Street, Christchurch",
    summary:
      "Two neighbouring shopfronts are enough to spot the rules behind a whole street.",
    kernel:
      "Compare two adjacent upper façades before stepping back to see the repeated pattern down the street. Pick out one window surround. Follow it along the block until a different colour makes the same moulding look deeper.",
    rootedness:
      "The Spanish Mission shopfronts were planned as an ensemble in Christchurch’s centre.",
    shift:
      "The Spanish Mission shopfronts were planned as an ensemble in Christchurch’s centre.",
    humanReturn:
      "Compare two adjacent upper façades before stepping back to see the repeated pattern down the street.",
    responsibility: "Shop interiors keep independent hours.",
    evidence:
      "The linked sources describe New Regent Street, Christchurch and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 25 minutes.",
    participation: "Independent visit.",
    access:
      "Stay clear of tram tracks and use public footways. Use the ends of the street for long views. Wait for a clear pavement before stopping to photograph the upper floors.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.heritage.org.nz/list-details/4385/Listing",
      sources: [
        {
          title: "heritage.org.nz · New Regent Street, Christchurch",
          url: "https://www.heritage.org.nz/list-details/4385/Listing",
          note: "Stay clear of tram tracks and use public footways. Shop interiors keep independent hours.",
        },
        {
          title: "openchch.nz · New Regent Street, Christchurch",
          url: "https://openchch.nz/buildings/new-regent-street/",
          note: "The Spanish Mission shopfronts were planned as an ensemble in Christchurch’s centre.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "New Zealand",
    countrySlug: "new-zealand",
    regionSlug: "christchurch",
  },
  {
    slug: "christchurch-step-into-another-climate-by-the-avon",
    field: "restore",
    title: "Step into another climate by the Avon",
    place: "Christchurch Botanic Gardens",
    summary:
      "A few steps through a glass door can change the climate of a Christchurch walk.",
    kernel:
      "Walk in from the riverside planting and pause just inside an open conservatory to feel the change in humidity. Find two leaves at eye level, one on either side of the door. Compare their thickness, sheen and size.",
    rootedness:
      "Christchurch’s garden uses glass to sustain plants that could hardly share a border outdoors.",
    shift:
      "Christchurch’s garden uses glass to sustain plants that could hardly share a border outdoors.",
    humanReturn:
      "Walk in from the riverside planting and pause just inside an open conservatory to feel the change in humidity.",
    responsibility: "Follow any plant hygiene notices.",
    evidence:
      "The linked sources describe Christchurch Botanic Gardens and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Independent visit.",
    access:
      "Check conservatory access separately from the grounds. Choose the glasshouse first if arriving late. Keep the riverside path for the part of the visit after the doors shut.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.gardens.org.nz/visit/christchurch-botanic-garden",
      sources: [
        {
          title: "gardens.org.nz · Christchurch Botanic Gardens",
          url: "https://www.gardens.org.nz/visit/christchurch-botanic-garden",
          note: "Check conservatory access separately from the grounds. Follow any plant hygiene notices.",
        },
        {
          title: "christchurchattractions.nz · Christchurch Botanic Gardens",
          url: "https://www.christchurchattractions.nz/botanic-gardens-tour/",
          note: "Christchurch’s garden uses glass to sustain plants that could hardly share a border outdoors.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "New Zealand",
    countrySlug: "new-zealand",
    regionSlug: "christchurch",
  },
  {
    slug: "casablanca-walk-a-ruler-straight-line-of-palms",
    field: "restore",
    title: "Walk a ruler-straight line of palms",
    place: "Parc de la Ligue Arabe, Casablanca",
    summary: "Follow one line of shade through the middle of Casablanca.",
    kernel:
      "Follow the water channels towards the former cathedral and notice where shade begins to cross the central axis. Walk one stretch under the palms and another beside the water. Notice where the paths fill up first.",
    rootedness:
      "The park makes an unusually long green corridor through central Casablanca.",
    shift:
      "The park makes an unusually long green corridor through central Casablanca.",
    humanReturn:
      "Follow the water channels towards the former cathedral and notice where shade begins to cross the central axis.",
    responsibility: "The walk does not require access to the former cathedral.",
    evidence:
      "The linked sources describe Parc de la Ligue Arabe, Casablanca and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Independent visit.",
    access:
      "Use public paths during opening hours. The city lists a 7am opening. Early light makes the spacing of the trunks easier to read across the paths.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://visitcasablanca.ma/en/pois/parc-de-la-ligue-arabe/",
      sources: [
        {
          url: "https://visitcasablanca.ma/en/pois/parc-de-la-ligue-arabe/",
          title: "Visit Casablanca · Parc de la Ligue Arabe",
          note: "Location and layout of the central park.",
        },
        {
          title: "madein.city · Parc de la Ligue Arabe, Casablanca",
          url: "https://www.madein.city/casablanca/fr/places/parc-de-la-ligue-arabe-p37mb3txnm88yp9leib1xhdf/",
          note: "Use public paths during opening hours. The walk does not require access to the former cathedral.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-28",
    },
    country: "Morocco",
    countrySlug: "morocco",
    regionSlug: "casablanca",
  },
  {
    slug: "casablanca-compare-the-arches-around-mohammed-v-square",
    field: "learn",
    title: "Compare the arches around Mohammed V Square",
    place: "Place Mohammed V, Casablanca",
    summary:
      "Step back for the shape of the square, then get close enough to see the work around a doorway.",
    kernel:
      "Use the fountain as a pivot and look for the same curve framed by different geometric borders. Trace one arch from spring to crown. Then look for the smallest version of it on a neighbouring building.",
    rootedness:
      "Casablanca’s civic buildings brought local decorative craft into a formal administrative square.",
    shift:
      "Casablanca’s civic buildings brought local decorative craft into a formal administrative square.",
    humanReturn:
      "Use the fountain as a pivot and look for the same curve framed by different geometric borders.",
    responsibility:
      "Avoid photographing security posts or entering official buildings.",
    evidence:
      "The linked sources describe Place Mohammed V, Casablanca and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 30 minutes.",
    participation: "Independent visit.",
    access:
      "Stay in the public square. The exercise works from the square. Leave entrances to the civic buildings clear and observe any restrictions on photography.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://visitcasablanca.ma/pois/place-mohammed-5/",
      sources: [
        {
          title: "visitcasablanca.ma · Place Mohammed V, Casablanca",
          url: "https://visitcasablanca.ma/pois/place-mohammed-5/",
          note: "Stay in the public square. Avoid photographing security posts or entering official buildings.",
        },
        {
          title: "casablancacity.ma · Place Mohammed V, Casablanca",
          url: "https://www.casablancacity.ma/fr/article/211/ville-art-deco",
          note: "Casablanca’s civic buildings brought local decorative craft into a formal administrative square.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Morocco",
    countrySlug: "morocco",
    regionSlug: "casablanca",
  },
  {
    slug: "warsaw-find-where-a-garden-becomes-a-library-roof",
    field: "witness",
    title: "Find where a garden becomes a library roof",
    place: "Ogród Biblioteki Uniwersyteckiej, Warszawa",
    summary:
      "A planted slope carries your eye from ground level to the roof of Warsaw University Library.",
    kernel:
      "From the lower planting look for the slope that seems to carry the garden up the building.",
    rootedness:
      "At Warsaw University Library a planted roof connects the reading rooms visually with the Vistula side of town.",
    shift:
      "A change in elevation turns a garden path into a view over the city.",
    humanReturn: "From below, where does the building seem to begin?",
    responsibility:
      "The upper garden closes for winter, normally November through March. Stay on open paths.",
    evidence:
      "The linked sources describe Ogród Biblioteki Uniwersyteckiej, Warszawa and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Independent visit.",
    access:
      "Free garden entry. The roof is closed from November through March. In winter use the lower garden between 8am and 3pm and check the library notice for exceptions.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.buw.uw.edu.pl/o-nas/o-bibliotece/budynek-i-ogrod/",
      sources: [
        {
          title: "buw.uw.edu.pl · Ogród Biblioteki Uniwersyteckiej, Warszawa",
          url: "https://www.buw.uw.edu.pl/o-nas/o-bibliotece/budynek-i-ogrod/",
          note: "The university publishes separate seasonal access rules for the garden and roof.",
        },
        {
          title: "go2warsaw.pl · Ogród Biblioteki Uniwersyteckiej, Warszawa",
          url: "https://go2warsaw.pl/en/warsaw-is-awash-with-greenery/",
          note: "City tourism describes green spaces across Warsaw.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Poland",
    countrySlug: "poland",
    regionSlug: "warsaw",
  },
  {
    slug: "warsaw-watch-two-photographs-become-one-deep-street",
    field: "witness",
    title: "Watch two photographs become one deep street",
    place: "Fotoplastikon Warszawski",
    summary:
      "In Warsaw you can still take a seat at a machine that gives a flat photograph depth.",
    kernel:
      "Take a seat around the wooden drum and wait for the next pair of images to click into place. Close one eye briefly, then reopen it. Watch the foreground separate from the rest of the street in a single instant.",
    rootedness:
      "Warsaw’s Fotoplastikon gives several people different views of the same rotating photographic programme.",
    shift:
      "Warsaw’s Fotoplastikon gives several people different views of the same rotating photographic programme.",
    humanReturn:
      "Take a seat around the wooden drum and wait for the next pair of images to click into place.",
    responsibility: "The depth effect depends on binocular vision.",
    evidence:
      "The linked sources describe Fotoplastikon Warszawski and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check the day’s subject, opening and ticketing. The Warsaw programme distinguishes the permanent show from changing exhibitions. Tuesday is normally closed.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://fotoplastikonwarszawski.pl/",
      sources: [
        {
          title: "fotoplastikonwarszawski.pl · Fotoplastikon Warszawski",
          url: "https://fotoplastikonwarszawski.pl/",
          note: "Check the day’s subject, opening and ticketing. The depth effect depends on binocular vision.",
        },
        {
          title: "fotoplastikonwarszawski.pl · Fotoplastikon Warszawski",
          url: "https://fotoplastikonwarszawski.pl/historia/?mo=8&yr=2026",
          note: "Warsaw’s Fotoplastikon gives several people different views of the same rotating photographic programme.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Poland",
    countrySlug: "poland",
    regionSlug: "warsaw",
  },
  {
    slug: "las-pinas-find-the-first-personal-detail-on-a-jeepney",
    field: "witness",
    title: "Find the first personal detail on a jeepney",
    place: "Sarao Motors, Las Piñas",
    summary:
      "A jeepney has room for a great deal of personality between its headlights.",
    kernel:
      "From the visitor area compare the repeated metal body with the first piece of decoration that belongs to one vehicle alone. Look for a point where a painted line meets a piece of folded metal. How much of the design follows the bodywork?",
    rootedness:
      "The Sarao works in Las Piñas helped make the jeepney a canvas for its owner’s choices.",
    shift:
      "The Sarao works in Las Piñas helped make the jeepney a canvas for its owner’s choices.",
    humanReturn:
      "From the visitor area compare the repeated metal body with the first piece of decoration that belongs to one vehicle alone.",
    responsibility:
      "Stay clear of active bays and ask before taking photographs.",
    evidence:
      "The linked sources describe Sarao Motors, Las Piñas and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Independent visit.",
    access:
      "Confirm weekday visitor access directly before travelling. Ask whether visitors can actually see work under way. Without confirmation, leave the factory out of your Las Piñas itinerary.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://laspinascity.gov.ph/lifestyle/21/index.html",
      sources: [
        {
          title: "laspinascity.gov.ph · Sarao Motors, Las Piñas",
          url: "https://laspinascity.gov.ph/lifestyle/21/index.html",
          note: "Confirm weekday visitor access directly before travelling. Stay clear of active bays and ask before taking photographs.",
        },
        {
          title: "manilatrips.com · Sarao Motors, Las Piñas",
          url: "https://www.manilatrips.com/city/manila/articles/chrome-horses-the-riotous-life-of-manila-s-jeepneys",
          note: "The Sarao works in Las Piñas helped make the jeepney a canvas for its owner’s choices.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Philippines",
    countrySlug: "philippines",
    regionSlug: "las-pinas",
  },
  {
    slug: "las-pinas-choose-a-fish-and-negotiate-its-trip-to-the-pan",
    field: "taste",
    title: "Choose a fish and negotiate its trip to the pan",
    place: "Seaside Dampa, Pasay",
    summary:
      "Your first decision is what to buy. Your second is what you want the kitchen to do with it.",
    kernel:
      "Agree on weight and price with the market seller, then ask a nearby kitchen how it would cook the catch. Ask whether you can split the catch between two preparations before you order. Taste the simpler one first.",
    rootedness:
      "Pasay’s dampa separates buying seafood from paying someone to prepare it.",
    shift:
      "Pasay’s dampa separates buying seafood from paying someone to prepare it.",
    humanReturn:
      "Agree on weight and price with the market seller, then ask a nearby kitchen how it would cook the catch.",
    responsibility: "Check which kitchens are open.",
    evidence:
      "The linked sources describe Seaside Dampa, Pasay and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 90 minutes.",
    participation: "Order on site.",
    access:
      "Confirm cooking charges, allergens and portions before handing over the purchase. Settle the seafood price and the kitchen fee separately. Ask what is included in each quote while you can still change the order.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://pasay.gov.ph/tourism-spots/seaside-dampa-macapagal/",
      sources: [
        {
          title: "pasay.gov.ph · Seaside Dampa, Pasay",
          url: "https://pasay.gov.ph/tourism-spots/seaside-dampa-macapagal/",
          note: "Confirm cooking charges, allergens and portions before handing over the purchase. Check which kitchens are open.",
        },
        {
          title: "primer.com.ph · Seaside Dampa, Pasay",
          url: "https://primer.com.ph/travel/new-dampa-seaside-macapagal",
          note: "Pasay’s dampa separates buying seafood from paying someone to prepare it.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Philippines",
    countrySlug: "philippines",
    regionSlug: "las-pinas",
  },
  {
    slug: "bristol-look-back-at-clifton-from-the-far-tower",
    field: "witness",
    title: "Look back at Clifton from the far tower",
    place: "Clifton Suspension Bridge",
    summary: "Follow a suspension chain until it disappears into the hillside.",
    kernel:
      "Cross on the pedestrian path and turn on the Leigh Woods side to see how the chains descend into the hillside. Pick out one vertical hanger halfway across. Compare its length with one nearer the tower as you return.",
    rootedness:
      "Bristol’s suspension bridge relies on the rock beyond the towers as much as the span above the Avon.",
    shift:
      "Bristol’s suspension bridge relies on the rock beyond the towers as much as the span above the Avon.",
    humanReturn:
      "Cross on the pedestrian path and turn on the Leigh Woods side to see how the chains descend into the hillside.",
    responsibility: "Use the signed crossing and keep clear of traffic.",
    evidence:
      "The linked sources describe Clifton Suspension Bridge and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Independent visit.",
    access:
      "Check path restrictions and visitor centre hours separately. Choose the Clifton end for a return walk from the village. Leave time on the far side if visiting the museum.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://cliftonbridge.org.uk/visit-explore/museum/",
      sources: [
        {
          title: "cliftonbridge.org.uk · Clifton Suspension Bridge",
          url: "https://cliftonbridge.org.uk/visit-explore/museum/",
          note: "Check path restrictions and visitor centre hours separately. Use the signed crossing and keep clear of traffic.",
        },
        {
          title: "cliftonbridge.org.uk · Clifton Suspension Bridge",
          url: "https://cliftonbridge.org.uk/visit-explore/",
          note: "Bristol’s suspension bridge relies on the rock beyond the towers as much as the span above the Avon.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "bristol",
  },
  {
    slug: "bristol-stand-where-the-waterline-should-be",
    field: "learn",
    title: "Stand where the waterline should be",
    place: "SS Great Britain, Bristol",
    summary: "Stand beneath the hull of an ocean liner without getting wet.",
    kernel:
      "Descend beside the hull and look towards the propeller from below the ship’s working waterline. Follow the curve of the plates back towards the bow. At what point does the ship begin to look like a building?",
    rootedness:
      "The dry dock in Bristol exposes the part of Brunel’s steamship that once did its work out of sight.",
    shift:
      "The dry dock in Bristol exposes the part of Brunel’s steamship that once did its work out of sight.",
    humanReturn:
      "Descend beside the hull and look towards the propeller from below the ship’s working waterline.",
    responsibility: "Confined spaces can be bypassed with staff guidance.",
    evidence:
      "The linked sources describe SS Great Britain, Bristol and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 90 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Book ship admission and check dry dock and lift access. Allow time for the lower route at the Bristol dockyard. Ask about the way back up before descending beside the ship.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.bristoldockyards.org/blog/things-to-do-in-bristol-when-it-rains",
      sources: [
        {
          title: "bristoldockyards.org · SS Great Britain, Bristol",
          url: "https://www.bristoldockyards.org/blog/things-to-do-in-bristol-when-it-rains",
          note: "Book ship admission and check dry dock and lift access. Confined spaces can be bypassed with staff guidance.",
        },
        {
          title: "bristoldockyards.org · SS Great Britain, Bristol",
          url: "https://www.bristoldockyards.org/access",
          note: "The dry dock in Bristol exposes the part of Brunel’s steamship that once did its work out of sight.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "bristol",
  },
  {
    slug: "salvador-listen-for-the-rooms-in-jorge-amados-stories",
    field: "witness",
    title: "Listen for the rooms in Jorge Amado’s stories",
    place: "A Casa do Rio Vermelho",
    summary: "Look past the books for what two writers chose to live with.",
    kernel:
      "Choose one room and match a detail from the projections to an object in the house. Follow that object into the next part of the story. Whose version of the house have you been following?",
    rootedness:
      "Jorge Amado and Zélia Gattai made this Rio Vermelho address both a home and a meeting place.",
    shift:
      "Jorge Amado and Zélia Gattai made this Rio Vermelho address both a home and a meeting place.",
    humanReturn:
      "Choose one room and match a detail from the projections to an object in the house.",
    responsibility: "Leave personal objects untouched.",
    evidence:
      "The linked sources describe A Casa do Rio Vermelho and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check the house calendar, projection languages and ticketing. Look for the Rio Vermelho address in Salvador. Ask which displays depend on spoken Portuguese if visiting without a speaker.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://visite.museus.gov.br/instituicoes/memorial-a-casa-do-rio-vermelho-jorge-amado-e-zelia-gattai/",
      sources: [
        {
          title: "visite.museus.gov.br · A Casa do Rio Vermelho",
          url: "https://visite.museus.gov.br/instituicoes/memorial-a-casa-do-rio-vermelho-jorge-amado-e-zelia-gattai/",
          note: "Check the house calendar, projection languages and ticketing. Leave personal objects untouched.",
        },
        {
          title: "atarde.com.br · A Casa do Rio Vermelho",
          url: "https://atarde.com.br/verao/casa-do-rio-vermelho-melhores-dias-horarios-e-o-que-ver-no-memorial-de-jorge-amado-1410930",
          note: "Jorge Amado and Zélia Gattai made this Rio Vermelho address both a home and a meeting place.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Brazil",
    countrySlug: "brazil",
    regionSlug: "salvador",
  },
  {
    slug: "salvador-hear-salvador-change-from-district-to-district",
    field: "witness",
    title: "Hear Salvador change from district to district",
    place: "Cidade da Música da Bahia",
    summary:
      "Pick a sound you want to hear again and find the part of Salvador it comes from.",
    kernel:
      "Pick two neighbourhoods at the listening stations and follow the percussion through both recordings. Replay the opening bars. Tap the pulse silently and see which sounds fall just ahead of it.",
    rootedness:
      "Cidade da Música da Bahia maps a city through sounds made in very different streets and gathering places.",
    shift:
      "Cidade da Música da Bahia maps a city through sounds made in very different streets and gathering places.",
    humanReturn:
      "Pick two neighbourhoods at the listening stations and follow the percussion through both recordings.",
    responsibility: "Live music is a separate programme.",
    evidence:
      "The linked sources describe Cidade da Música da Bahia and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 75 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check municipal museum admission and available listening stations. Allow extra time to repeat tracks. Ask about subtitles and listening equipment if you want to follow the spoken introductions.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://visite.museus.gov.br/instituicoes/museu-cidade-da-musica-da-bahia/",
      sources: [
        {
          title: "visite.museus.gov.br · Cidade da Música da Bahia",
          url: "https://visite.museus.gov.br/instituicoes/museu-cidade-da-musica-da-bahia/",
          note: "Check municipal museum admission and available listening stations. Live music is a separate programme.",
        },
        {
          title: "salvadordabahia.com · Cidade da Música da Bahia",
          url: "https://www.salvadordabahia.com/experiencias/cidade-da-musica-da-bahia/",
          note: "Cidade da Música da Bahia maps a city through sounds made in very different streets and gathering places.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Brazil",
    countrySlug: "brazil",
    regionSlug: "salvador",
  },
  {
    slug: "tunis-read-a-royal-hall-through-its-marble-headstones",
    field: "witness",
    title: "Read a royal hall through its marble headstones",
    place: "Tourbet El Bey, Tunis",
    summary:
      "In a city of busy lanes, a succession of quiet rooms holds a family history.",
    kernel:
      "From the edge of the chamber compare the carved tops of the tombs with the domes overhead. Look for a border that repeats above and below eye level. Let your eyes follow the carving without approaching the graves.",
    rootedness:
      "Tourbet El Bey gathers generations of Tunis’s ruling household into a sequence of burial rooms.",
    shift:
      "Tourbet El Bey gathers generations of Tunis’s ruling household into a sequence of burial rooms.",
    humanReturn:
      "From the edge of the chamber compare the carved tops of the tombs with the domes overhead.",
    responsibility: "Keep quiet and respect barriers and worship.",
    evidence:
      "The linked sources describe Tourbet El Bey, Tunis and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Confirm opening and accessible chambers before crossing the medina. Plan this as a quiet visit to a burial place. Ask before taking pictures and give anyone paying respects room to pass.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.patrimoinedetunisie.com.tn/fr/monuments/tourbet-el-bey-tunis/filecusersmsidesktoptourba01test20zied20tourbat2025042023html/",
      sources: [
        {
          title: "patrimoinedetunisie.com.tn · Tourbet El Bey, Tunis",
          url: "https://www.patrimoinedetunisie.com.tn/fr/monuments/tourbet-el-bey-tunis/filecusersmsidesktoptourba01test20zied20tourbat2025042023html/",
          note: "Confirm opening and accessible chambers before crossing the medina. Keep quiet and respect barriers and worship.",
        },
        {
          title: "routard.com · Tourbet El Bey, Tunis",
          url: "https://www.routard.com/fr/guide/afrique/tunisie/tunis/tourbet-el-bey",
          note: "Tourbet El Bey gathers generations of Tunis’s ruling household into a sequence of burial rooms.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Tunisia",
    countrySlug: "tunisia",
    regionSlug: "tunis",
  },
  {
    slug: "tunis-take-tea-on-the-mats-of-sidi-bou-said",
    field: "taste",
    title: "Take tea on the mats of Sidi Bou Saïd",
    place: "Café des Nattes, Sidi Bou Saïd",
    summary:
      "Order a drink in Sidi Bou Saïd and look down for the detail that named the café.",
    kernel:
      "Climb the steps and look at the woven surfaces along the walls before ordering tea. Look down the steps from your seat. The climb that seemed like an approach to a café is now part of its view.",
    rootedness:
      "The mats gave Café des Nattes its name. This is the village café at the top of the main street.",
    shift:
      "The mats gave Café des Nattes its name. This is the village café at the top of the main street.",
    humanReturn:
      "Climb the steps and look at the woven surfaces along the walls before ordering tea.",
    responsibility: "The stairs can limit access. No sea view is promised.",
    evidence:
      "The linked sources describe Café des Nattes, Sidi Bou Saïd and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Order on site.",
    access:
      "Check service on arrival and ask which teas are available. If the stairs present a barrier, check seating access before ordering. Ask about the tea preparation and price at the table.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl:
        "https://tunisie.co/article/10464/actus/actualites/le-petit-paradis-blanc-bleu-422724",
      sources: [
        {
          title: "tunisie.co · Café des Nattes, Sidi Bou Saïd",
          url: "https://tunisie.co/article/10464/actus/actualites/le-petit-paradis-blanc-bleu-422724",
          note: "Check service on arrival and ask which teas are available. The stairs can limit access. No sea view is promised.",
        },
        {
          title: "petitfute.com · Café des Nattes, Sidi Bou Saïd",
          url: "https://www.petitfute.com/v44419-sidi-bou-said-2026/c1169-s-amuser-sortir/c182-bar-cafe/138603-cafe-des-nattes.html",
          note: "The mats gave Café des Nattes its name. This is the village café at the top of the main street.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Tunisia",
    countrySlug: "tunisia",
    regionSlug: "tunis",
  },
  {
    slug: "sevres-look-down-the-old-axis-of-meudon",
    field: "witness",
    title: "Look down the old axis of Meudon",
    place: "Terrasse de l’Observatoire, Meudon",
    summary:
      "Find the point where the slope falls away and the view takes over.",
    kernel:
      "Stand on the public terrace and follow the long line of the former gardens towards the city beyond. Find a nearby tree that lines up with a distant building. Take five steps sideways and watch the alignment come apart.",
    rootedness:
      "The observatory occupies the heights of a royal estate with a commanding view of the Seine valley.",
    shift:
      "The observatory occupies the heights of a royal estate with a commanding view of the Seine valley.",
    humanReturn:
      "Stand on the public terrace and follow the long line of the former gardens towards the city beyond.",
    responsibility: "Research buildings are outside the visitor route.",
    evidence:
      "The linked sources describe Terrasse de l’Observatoire, Meudon and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Independent visit.",
    access:
      "Check terrace gates and weather. Aim for the public overlook. Entry to the observatory buildings is a separate matter and unnecessary for this walk.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://visitmeudon.com/fr/voir-et-faire/terrasse-observatoire/",
      sources: [
        {
          title: "visitmeudon.com · Terrasse de l’Observatoire, Meudon",
          url: "https://visitmeudon.com/fr/voir-et-faire/terrasse-observatoire/",
          note: "Check terrace gates and weather. Research buildings are outside the visitor route.",
        },
        {
          title:
            "destination.hauts-de-seine.fr · Terrasse de l’Observatoire, Meudon",
          url: "https://destination.hauts-de-seine.fr/les-terrasses-de-l-observatoire-meudon.html",
          note: "The observatory occupies the heights of a royal estate with a commanding view of the Seine valley.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "sevres",
  },
  {
    slug: "sevres-walk-the-drop-behind-a-great-cascade",
    field: "witness",
    title: "Walk the drop behind a great cascade",
    place: "Domaine national de Saint-Cloud",
    summary: "A hillside does much of the work in this garden’s water display.",
    kernel:
      "Descend between terraces and turn back to see how much height the water has to lose. Pick one basin as your turning point. Even with the fountains still, follow the route water would take down the slope.",
    rootedness:
      "At Saint-Cloud the hillside above the Seine is part of the engineering of the formal garden.",
    shift:
      "At Saint-Cloud the hillside above the Seine is part of the engineering of the formal garden.",
    humanReturn:
      "Descend between terraces and turn back to see how much height the water has to lose.",
    responsibility: "Water displays run on selected dates. Allow for slopes.",
    evidence:
      "The linked sources describe Domaine national de Saint-Cloud and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Independent visit.",
    access:
      "Check estate entrances and seasonal hours. The park gates close much earlier in winter. Check the gate you intend to leave by and budget for the climb back.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.domaine-saint-cloud.fr/visiter/informations-pratiques",
      sources: [
        {
          title: "domaine-saint-cloud.fr · Domaine national de Saint-Cloud",
          url: "https://www.domaine-saint-cloud.fr/visiter/informations-pratiques",
          note: "Check estate entrances and seasonal hours. Water displays run on selected dates. Allow for slopes.",
        },
        {
          title: "hauts-de-seine.fr · Domaine national de Saint-Cloud",
          url: "https://www.hauts-de-seine.fr/sortir-et-decouvrir/patrimoine-vert/les-grands-espaces-naturels/le-domaine-national-de-saint-cloud",
          note: "At Saint-Cloud the hillside above the Seine is part of the engineering of the formal garden.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "sevres",
  },
  {
    slug: "brentwood-bay-wait-for-a-butterfly-to-fold-its-colours-away",
    field: "nature",
    title: "Wait for a butterfly to fold its colours away",
    place: "Victoria Butterfly Gardens",
    summary: "Wait beside one leaf long enough to see what lands on it.",
    kernel:
      "Watch one resting insect until it opens its wings. Compare the pattern above with the camouflage below. Wait for the second opening. Which marking would have given away the butterfly’s position while the wings were folded?",
    rootedness:
      "The indoor habitat at Brentwood Bay lets visitors observe tropical species through a Vancouver Island winter.",
    shift:
      "The indoor habitat at Brentwood Bay lets visitors observe tropical species through a Vancouver Island winter.",
    humanReturn:
      "Watch one resting insect until it opens its wings. Compare the pattern above with the camouflage below.",
    responsibility:
      "Never touch butterflies and inspect clothing before leaving.",
    evidence:
      "The linked sources describe Victoria Butterfly Gardens and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check admission and humidity suitability. Leave time for a cool pause outside afterwards. If heat is a concern, ask the gardens about conditions inside before buying admission.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://butterflygardens.com/pages/faq",
      sources: [
        {
          title: "butterflygardens.com · Victoria Butterfly Gardens",
          url: "https://butterflygardens.com/pages/faq",
          note: "Check admission and humidity suitability. Never touch butterflies and inspect clothing before leaving.",
        },
        {
          title: "tourismvictoria.com · Victoria Butterfly Gardens",
          url: "https://www.tourismvictoria.com/things-to-do/attractions/victoria-butterfly-gardens",
          note: "The indoor habitat at Brentwood Bay lets visitors observe tropical species through a Vancouver Island winter.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Canada",
    countrySlug: "canada",
    regionSlug: "brentwood-bay",
  },
  {
    slug: "brentwood-bay-find-the-industrial-shoreline-of-tod-inlet",
    field: "nature",
    title: "Find the industrial shoreline of Tod Inlet",
    place: "Tod Inlet",
    summary:
      "A walk through trees ends at the remains of a working waterfront.",
    kernel:
      "Follow the forest trail towards the inlet and look for straight edges among the trees at the water. Try extending one of those lines in your mind. How far would it have run before reaching the inlet?",
    rootedness:
      "The quiet shore retains traces of the cement works connected to the quarry at nearby Butchart Gardens.",
    shift:
      "The quiet shore retains traces of the cement works connected to the quarry at nearby Butchart Gardens.",
    humanReturn:
      "Follow the forest trail towards the inlet and look for straight edges among the trees at the water.",
    responsibility:
      "Leave remains in place and respect sensitive shoreline habitat.",
    evidence:
      "The linked sources describe Tod Inlet and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 75 minutes.",
    participation: "Independent visit.",
    access:
      "Use the BC Parks trailhead and check conditions. Check the Tod Inlet approach in Gowlland Tod Park. Several trails share the park name and lead to very different walks.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://bcparks.ca/gowlland-tod-park/",
      sources: [
        {
          title: "bcparks.ca · Tod Inlet",
          url: "https://bcparks.ca/gowlland-tod-park/",
          note: "Use the BC Parks trailhead and check conditions. Leave remains in place and respect sensitive shoreline habitat.",
        },
        {
          title: "visitorinvictoria.ca · Tod Inlet",
          url: "https://visitorinvictoria.ca/tod-inlet-a-hidden-gem/?noamp=mobile",
          note: "The quiet shore retains traces of the cement works connected to the quarry at nearby Butchart Gardens.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Canada",
    countrySlug: "canada",
    regionSlug: "brentwood-bay",
  },
  {
    slug: "sinsheim-count-vineyard-rows-from-an-eight-sided-tower",
    field: "witness",
    title: "Count vineyard rows from an eight-sided tower",
    place: "Burg Steinsberg",
    summary:
      "How many turns does it take to walk around a tower with eight sides?",
    kernel:
      "Circle the keep and compare how the rows run across each slope below. Pick a single vineyard row. Follow it downhill until the next field changes direction and the pattern breaks.",
    rootedness:
      "Steinsberg’s octagonal tower rises above a vineyard landscape shaped by the hill itself.",
    shift:
      "Steinsberg’s octagonal tower rises above a vineyard landscape shaped by the hill itself.",
    humanReturn:
      "Circle the keep and compare how the rows run across each slope below.",
    responsibility:
      "Use the courtyard if the climb is closed. Stay out of the vines.",
    evidence:
      "The linked sources describe Burg Steinsberg and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Independent visit.",
    access:
      "Check tower opening and stair access. Use the castle circuit as a shorter option if the keep is closed. Check the return path to Weiler before dusk.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.sinsheim.de/rathaus-service/aktuelles-presse/pressemitteilungen/1120/burg-steinsberg",
      sources: [
        {
          title: "sinsheim.de · Burg Steinsberg",
          url: "https://www.sinsheim.de/rathaus-service/aktuelles-presse/pressemitteilungen/1120/burg-steinsberg",
          note: "Check tower opening and stair access. Use the courtyard if the climb is closed. Stay out of the vines.",
        },
        {
          title: "kraichgau-regional.de · Burg Steinsberg",
          url: "https://kraichgau-regional.de/ausflugsziele/burg-steinsberg",
          note: "Steinsberg’s octagonal tower rises above a vineyard landscape shaped by the hill itself.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "sinsheim",
  },
  {
    slug: "sinsheim-float-beneath-the-glass-roof-of-palmenparadies",
    field: "restore",
    title: "Float beneath the glass roof of Palmenparadies",
    place: "Palmenparadies, Sinsheim",
    summary:
      "Take an afternoon under palms without leaving the hills around Sinsheim.",
    kernel:
      "From the water follow the roof ribs over the palms to the point where the panels meet. Wait for the reflection to settle. Find the point where the roof grid seems to continue under the water.",
    rootedness:
      "Sinsheim’s bathing hall builds a sheltered palm garden around a warm lagoon.",
    shift:
      "Sinsheim’s bathing hall builds a sheltered palm garden around a warm lagoon.",
    humanReturn:
      "From the water follow the roof ribs over the palms to the point where the panels meet.",
    responsibility:
      "Normally 16 and over, with separate rules for small children and family dates. Check health restrictions.",
    evidence:
      "The linked sources describe Palmenparadies, Sinsheim and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 120 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Book the correct pool area. Check the date-specific age rules for Palmenparadies in Sinsheim before buying family tickets. Sauna access has separate conditions.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.badewelt-sinsheim.de/sinsheim/de/palmenparadies/",
      sources: [
        {
          title: "badewelt-sinsheim.de · Palmenparadies, Sinsheim",
          url: "https://www.badewelt-sinsheim.de/sinsheim/de/palmenparadies/",
          note: "Book the correct pool area. Normally 16 and over, with separate rules for small children and family dates. Check health restrictions.",
        },
        {
          title: "badewelt-sinsheim.de · Palmenparadies, Sinsheim",
          url: "https://www.badewelt-sinsheim.de/de/information/oeffnungszeiten-tarife.php",
          note: "Sinsheim’s bathing hall builds a sheltered palm garden around a warm lagoon.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "sinsheim",
  },
  {
    slug: "carson-ask-what-came-in-at-the-sea-urchin-counter",
    field: "taste",
    title: "Ask what came in at the sea urchin counter",
    place: "Quality Seafood, Redondo Beach",
    summary:
      "Ask what arrived at the pier before deciding whether today is a sea urchin day.",
    kernel:
      "Ask which urchins are available and how the counter prepares them. Compare the five orange sections in an opened shell. Try a small piece on its own first. Notice how quickly the firm edge gives way to a creamy centre.",
    rootedness:
      "At Redondo Beach the fish market and the place to eat share the pier.",
    shift:
      "At Redondo Beach the fish market and the place to eat share the pier.",
    humanReturn:
      "Ask which urchins are available and how the counter prepares them. Compare the five orange sections in an opened shell.",
    responsibility:
      "Check seafood allergies and raw food risks. The species photograph is illustrative.",
    evidence:
      "The linked sources describe Quality Seafood, Redondo Beach and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Order on site.",
    access:
      "Confirm availability, price and preparation. Sea urchin is a catch-dependent order. Ask for the price per shell and discuss shellfish allergies before the counter opens one.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://redondopier.com/directory/name/quality-seafood/",
      sources: [
        {
          title: "redondopier.com · Quality Seafood, Redondo Beach",
          url: "https://redondopier.com/directory/name/quality-seafood/",
          note: "Confirm availability, price and preparation. Check seafood allergies and raw food risks. The species photograph is illustrative.",
        },
        {
          title: "timeout.com · Quality Seafood, Redondo Beach",
          url: "https://www.timeout.com/los-angeles/restaurants/quality-seafood",
          note: "At Redondo Beach the fish market and the place to eat share the pier.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "carson",
  },
  {
    slug: "carson-read-a-working-ranch-from-its-courtyard",
    field: "learn",
    title: "Read a working ranch from its courtyard",
    place: "Dominguez Rancho Adobe Museum",
    summary:
      "Step inside a surviving piece of the ranch that once stretched across this part of Los Angeles County.",
    kernel:
      "On a house tour trace the route from the shaded veranda to the rooms where daily work happened. Look back through a doorway to see how far shade reaches into the house. Imagine doing the same walk at noon.",
    rootedness:
      "The adobe at Rancho Dominguez preserves an earlier pattern of land use in the Los Angeles basin.",
    shift:
      "The adobe at Rancho Dominguez preserves an earlier pattern of land use in the Los Angeles basin.",
    humanReturn:
      "On a house tour trace the route from the shaded veranda to the rooms where daily work happened.",
    responsibility:
      "Reserve Sunday visits. Arrange transport separately from Carson.",
    evidence:
      "The linked sources describe Dominguez Rancho Adobe Museum and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Join a scheduled visit or session.",
    access:
      "Confirm the tour language. Sunday tours require reservations. The museum also lists afternoon starts on Wednesdays and Saturdays, so check the date before driving over.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://dominguezrancho.org/visit-adobe-rancho-museum/",
      sources: [
        {
          title: "dominguezrancho.org · Dominguez Rancho Adobe Museum",
          url: "https://dominguezrancho.org/visit-adobe-rancho-museum/",
          note: "Confirm a Wednesday, Saturday or Sunday tour and language. Reserve Sunday visits. Arrange transport separately from Carson.",
        },
        {
          title: "dominguezrancho.org · Dominguez Rancho Adobe Museum",
          url: "https://dominguezrancho.org/about-dominguez-rancho-adobe-museum/",
          note: "The adobe at Rancho Dominguez preserves an earlier pattern of land use in the Los Angeles basin.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "carson",
  },
  {
    slug: "dortmund-look-out-from-a-former-beer-store",
    field: "witness",
    title: "Look out from a former beer store",
    place: "Dortmunder U",
    summary:
      "Start with a letter high above Dortmund and follow it into a former brewery.",
    kernel:
      "Follow the old brewery building upwards and pick out the rail lines from the highest open public level. Find the same rails again from street level. The change in height makes a useful map of central Dortmund.",
    rootedness:
      "The U on Dortmund’s skyline survived the conversion of a beer complex into a cultural centre.",
    shift:
      "The U on Dortmund’s skyline survived the conversion of a beer complex into a cultural centre.",
    humanReturn:
      "Follow the old brewery building upwards and pick out the rail lines from the highest open public level.",
    responsibility: "High winds can change terrace access.",
    evidence:
      "The linked sources describe Dortmunder U and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check exhibition hours and roof access separately. Avoid Monday for gallery visits. Choose an exhibition first if cloud or wind puts the view in doubt.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://dortmunder-u.de/oeffnungszeiten/",
      sources: [
        {
          title: "dortmunder-u.de · Dortmunder U",
          url: "https://dortmunder-u.de/oeffnungszeiten/",
          note: "Check exhibition hours and roof access separately. High winds can change terrace access.",
        },
        {
          title: "dortmund.de · Dortmunder U",
          url: "https://www.dortmund.de/themen/freizeit-und-kultur/dortmunder-u/",
          note: "The U on Dortmund’s skyline survived the conversion of a beer complex into a cultural centre.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "dortmund",
  },
  {
    slug: "dortmund-find-a-steel-converter-beside-a-lake",
    field: "witness",
    title: "Find a steel converter beside a lake",
    place: "Phoenix-See",
    summary:
      "Walk along a waterline that would have looked quite out of place in the steelworks.",
    kernel:
      "Walk the harbour edge until the Thomasbirne comes into view. Imagine the vessel tipping towards the works floor. Walk around the steel converter until its opening comes into view. What would it take to turn that weight?",
    rootedness:
      "Phoenix-See occupies ground once given over to steel production in Hörde.",
    shift:
      "Phoenix-See occupies ground once given over to steel production in Hörde.",
    humanReturn:
      "Walk the harbour edge until the Thomasbirne comes into view. Imagine the vessel tipping towards the works floor.",
    responsibility: "Keep outside industrial displays.",
    evidence:
      "The linked sources describe Phoenix-See and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Independent visit.",
    access:
      "Use signed lakeside paths and check diversions. Start at the harbour in Hörde. For a short visit, use the converter as the turning point instead of circling the lake.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.dortmund.de/themen/freizeit-und-kultur/parks-seen-und-zoo/phoenix-see/",
      sources: [
        {
          title: "dortmund.de · Phoenix-See",
          url: "https://www.dortmund.de/themen/freizeit-und-kultur/parks-seen-und-zoo/phoenix-see/",
          note: "Use signed lakeside paths and check diversions. Keep outside industrial displays.",
        },
        {
          title: "ruhrgebiet-industriekultur.de · Phoenix-See",
          url: "https://www.ruhrgebiet-industriekultur.de/phoenixsee/",
          note: "Phoenix-See occupies ground once given over to steel production in Hörde.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "dortmund",
  },
  {
    slug: "tin-shui-wai-follow-the-trail-to-the-old-police-station",
    field: "witness",
    title: "Follow the trail to the old police station",
    place: "Ping Shan Heritage Trail",
    summary:
      "Read the same stretch of hillside from the village lane and from the police station.",
    kernel:
      "Take a section of the marked heritage trail and look back from the former station towards the villages below. Pick one roof below you. See how long it takes to lose your bearings once you return to the lanes.",
    rootedness:
      "Ping Shan puts clan buildings and a colonial police post on the same walking map.",
    shift:
      "Ping Shan puts clan buildings and a colonial police post on the same walking map.",
    humanReturn:
      "Take a section of the marked heritage trail and look back from the former station towards the villages below.",
    responsibility:
      "Keep to public lanes and respect occupied homes and ancestral halls.",
    evidence:
      "The linked sources describe Ping Shan Heritage Trail and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Independent visit.",
    access:
      "Check the gallery calendar separately. Allow for the uphill section to the former police station. Use the seasonal gallery timetable if you want to go inside.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.amo.gov.hk/en/heritage-trails/ping-shan-heritage-trail/visitors-centre/index.html",
      sources: [
        {
          title: "amo.gov.hk · Ping Shan Heritage Trail",
          url: "https://www.amo.gov.hk/en/heritage-trails/ping-shan-heritage-trail/visitors-centre/index.html",
          note: "Check the gallery calendar separately. Keep to public lanes and respect occupied homes and ancestral halls.",
        },
        {
          title: "gohk.gov.hk · Ping Shan Heritage Trail",
          url: "https://www.gohk.gov.hk/en/spots/spot_detail.php?spot=Ping+Shan+Heritage+Trail",
          note: "Ping Shan puts clan buildings and a colonial police post on the same walking map.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Hong Kong",
    countrySlug: "hong-kong",
    regionSlug: "tin-shui-wai",
  },
  {
    slug: "tin-shui-wai-follow-the-carved-roofline-around-tai-fu-tai",
    field: "witness",
    title: "Follow the carved roofline around Tai Fu Tai",
    place: "Tai Fu Tai Mansion",
    summary:
      "Notice how many thresholds separate the street from a family’s formal rooms.",
    kernel:
      "Compare the open courtyard with the decorated shelter just inside the entrance. Turn back towards the light and find the smallest decorated surface you can see from the threshold.",
    rootedness:
      "The mansion in San Tin made status visible in the transition from plain open ground to richly finished rooms.",
    shift:
      "The mansion in San Tin made status visible in the transition from plain open ground to richly finished rooms.",
    humanReturn:
      "Compare the open courtyard with the decorated shelter just inside the entrance.",
    responsibility:
      "Avoid the 1pm to 2pm break. Allow travel from Tin Shui Wai.",
    evidence:
      "The linked sources describe Tai Fu Tai Mansion and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check heritage office hours and holidays. Tai Fu Tai closes between 1 and 2pm. Avoid arriving just before the break or on the listed holiday closures.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.amo.gov.hk/en/historic-buildings/monuments/new-territories/monuments_32/index.html",
      sources: [
        {
          title: "amo.gov.hk · Tai Fu Tai Mansion",
          url: "https://www.amo.gov.hk/en/historic-buildings/monuments/new-territories/monuments_32/index.html",
          note: "Check heritage office hours and holidays. Avoid the 1pm to 2pm break. Allow travel from Tin Shui Wai.",
        },
        {
          title: "amo.gov.hk · Tai Fu Tai Mansion",
          url: "https://www.amo.gov.hk/en/visitor-centre/opening-hours/index.html",
          note: "The mansion in San Tin made status visible in the transition from plain open ground to richly finished rooms.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Hong Kong",
    countrySlug: "hong-kong",
    regionSlug: "tin-shui-wai",
  },
  {
    slug: "sheffield-step-under-sheffields-timber-canopy",
    field: "restore",
    title: "Step under Sheffield’s timber canopy",
    place: "Sheffield Winter Garden",
    summary:
      "A shortcut through the centre of Sheffield can take you under a canopy of leaves.",
    kernel:
      "Walk from the street into the planted hall and notice how quickly the noise and air change. Stop halfway, close your eyes briefly and listen for the street. Repeat the test by the opposite entrance.",
    rootedness:
      "The Winter Garden turns a route through central Sheffield into a sheltered growing space.",
    shift:
      "The Winter Garden turns a route through central Sheffield into a sheltered growing space.",
    humanReturn:
      "Walk from the street into the planted hall and notice how quickly the noise and air change.",
    responsibility: "Keep paths clear for people crossing the centre.",
    evidence:
      "The linked sources describe Sheffield Winter Garden and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 25 minutes.",
    participation: "Independent visit.",
    access:
      "Check public opening and events. The garden lists a shorter Sunday, 10am to 5pm. Use it as a sheltered crossing while the doors are open.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.sheffield.gov.uk/parks-sport-recreation/public-spaces/winter-garden",
      sources: [
        {
          title: "sheffield.gov.uk · Sheffield Winter Garden",
          url: "https://www.sheffield.gov.uk/parks-sport-recreation/public-spaces/winter-garden",
          note: "Check public opening and events. Keep paths clear for people crossing the centre.",
        },
        {
          title: "welcometosheffield.co.uk · Sheffield Winter Garden",
          url: "https://www.welcometosheffield.co.uk/content/attractions/sheffield-winter-garden/",
          note: "The Winter Garden turns a route through central Sheffield into a sheltered growing space.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "sheffield",
  },
  {
    slug: "sheffield-trace-the-curve-of-a-victorian-glasshouse",
    field: "restore",
    title: "Trace the curve of a Victorian glasshouse",
    place: "Sheffield Botanical Gardens",
    summary:
      "Walk the length of the glass and notice what changes from one growing space to the next.",
    kernel:
      "Walk the length of the pavilions outside before comparing the planting under glass. Follow a single pane up to the roof, then look for the plant closest to touching it from inside.",
    rootedness:
      "The botanical gardens use a long glazed sweep to link growing spaces across the slope.",
    shift:
      "The botanical gardens use a long glazed sweep to link growing spaces across the slope.",
    humanReturn:
      "Walk the length of the pavilions outside before comparing the planting under glass.",
    responsibility: "An outdoor visit does not guarantee indoor access.",
    evidence:
      "The linked sources describe Sheffield Botanical Gardens and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Independent visit.",
    access:
      "Check pavilion hours separately from garden gates. Leave the open beds for afterwards. A walk through the grounds is still possible on some days when the glasshouses are shut.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.sbg.org.uk/opening-times",
      sources: [
        {
          title: "sbg.org.uk · Sheffield Botanical Gardens",
          url: "https://www.sbg.org.uk/opening-times",
          note: "Check pavilion hours separately from garden gates. An outdoor visit does not guarantee indoor access.",
        },
        {
          title: "sheffield.gov.uk · Sheffield Botanical Gardens",
          url: "https://www.sheffield.gov.uk/parks-sport-recreation/parks-gardens/botanical-gardens",
          note: "The botanical gardens use a long glazed sweep to link growing spaces across the slope.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "sheffield",
  },
  {
    slug: "houston-catch-a-fossil-skeleton-mid-stride",
    field: "witness",
    title: "Catch a fossil skeleton mid-stride",
    place: "Morian Hall of Paleontology, Houston",
    summary: "Try to work out which foot a dinosaur would put down next.",
    kernel:
      "Pick a raised foot and follow the angle of the hips to see where the animal’s weight would fall. Try matching that stance with your own feet. Which way would you need to lean before taking the next step?",
    rootedness:
      "Houston’s Morian Hall stages fossil mounts in motion, making posture part of the interpretation.",
    shift:
      "Houston’s Morian Hall stages fossil mounts in motion, making posture part of the interpretation.",
    humanReturn:
      "Pick a raised foot and follow the angle of the hips to see where the animal’s weight would fall.",
    responsibility: "Follow gallery barriers around mounts.",
    evidence:
      "The linked sources describe Morian Hall of Paleontology, Houston and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 75 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check permanent hall admission and final entry. Look for Morian Hall at the Houston Museum of Natural Science. Check that the ticket you select includes the permanent galleries.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.hmns.org/visit/",
      sources: [
        {
          title: "hmns.org · Morian Hall of Paleontology, Houston",
          url: "https://www.hmns.org/visit/",
          note: "Check permanent hall admission and final entry. Follow gallery barriers around mounts.",
        },
        {
          title: "hmns.org · Morian Hall of Paleontology, Houston",
          url: "https://www.hmns.org/exhibits/morian-hall-of-paleontology/",
          note: "Houston’s Morian Hall stages fossil mounts in motion, making posture part of the interpretation.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "houston",
  },
  {
    slug: "houston-listen-to-the-spaces-between-concrete-columns",
    field: "learn",
    title: "Listen to the spaces between concrete columns",
    place: "Buffalo Bayou Park Cistern",
    summary:
      "In a room built to hold water, listen to how long a single sound stays in the air.",
    kernel:
      "On a guided visit listen to the last syllable of the guide’s voice after the group falls silent. Count how long the sound takes to fade. Use the next turn to see how many rows of columns disappear into the gloom.",
    rootedness:
      "Buffalo Bayou Park’s former drinking water reservoir carries sound through a grid of columns.",
    shift:
      "Buffalo Bayou Park’s former drinking water reservoir carries sound through a grid of columns.",
    humanReturn:
      "On a guided visit listen to the last syllable of the guide’s voice after the group falls silent.",
    responsibility: "Sound performances have separate tickets.",
    evidence:
      "The linked sources describe Buffalo Bayou Park Cistern and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Join a scheduled visit or session.",
    access:
      "Reserve a history visit and confirm age, language and low-light access. Look for the history tour on the Cistern calendar. An art installation visit can have different sound, lighting and timing.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.buffalobayou.org/location/the-cistern/",
      sources: [
        {
          title: "buffalobayou.org · Buffalo Bayou Park Cistern",
          url: "https://www.buffalobayou.org/location/the-cistern/",
          note: "Reserve a history visit and confirm age, language and low-light access. Sound performances have separate tickets.",
        },
        {
          title: "buffalobayou.org · Buffalo Bayou Park Cistern",
          url: "https://www.buffalobayou.org/tours/",
          note: "Buffalo Bayou Park’s former drinking water reservoir carries sound through a grid of columns.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "houston",
  },
  {
    slug: "newcastle-find-the-industrial-north-east-in-a-gallery",
    field: "witness",
    title: "Find the industrial North East in a gallery",
    place: "Laing Art Gallery, Newcastle",
    summary:
      "Look for the industrial North East in a piece of glass as well as in a landscape.",
    kernel:
      "Choose a work in Northern Spirit and look for the local trade behind its materials or subject. Compare the artist’s treatment of the material with the way it appears in the gallery itself. Is it still in use?",
    rootedness:
      "The Laing brings decorative craft into the same account of Tyneside as painting and industry.",
    shift:
      "The Laing brings decorative craft into the same account of Tyneside as painting and industry.",
    humanReturn:
      "Choose a work in Northern Spirit and look for the local trade behind its materials or subject.",
    responsibility: "The pictured stained glass may not be on the day’s route.",
    evidence:
      "The linked sources describe Laing Art Gallery, Newcastle and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check gallery opening and current displays. The Laing normally opens Monday to Saturday. Ask for Northern Spirit at the desk if a particular work brought you here.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.northeastmuseums.org.uk/laing/visit",
      sources: [
        {
          title: "northeastmuseums.org.uk · Laing Art Gallery, Newcastle",
          url: "https://www.northeastmuseums.org.uk/laing/visit",
          note: "Check gallery opening and current displays. The pictured stained glass may not be on the day’s route.",
        },
        {
          title: "northeastmuseums.org.uk · Laing Art Gallery, Newcastle",
          url: "https://www.northeastmuseums.org.uk/laing/whats-on/northern-spirit",
          note: "The Laing brings decorative craft into the same account of Tyneside as painting and industry.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "newcastle",
  },
  {
    slug: "newcastle-look-for-newcastle-brown-ale-under-a-pastry-lid",
    field: "taste",
    title: "Look for Newcastle Brown Ale under a pastry lid",
    place: "Grainger Market, Newcastle",
    summary:
      "A familiar Newcastle drink turns up in an unexpected part of lunch.",
    kernel:
      "Ask a pie seller whether the beef and local ale filling is on today, then find a seat under the market roof. Let the first piece cool just enough to taste the gravy. Can you pick out the ale under the pastry?",
    rootedness:
      "Grainger Market brings a beer associated with the city into the lunch trade.",
    shift:
      "Grainger Market brings a beer associated with the city into the lunch trade.",
    humanReturn:
      "Ask a pie seller whether the beef and local ale filling is on today, then find a seat under the market roof.",
    responsibility: "Confirm alcohol and allergens. The filling can sell out.",
    evidence:
      "The linked sources describe Grainger Market, Newcastle and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Order on site.",
    access:
      "Check the trader directory and opening times. Check the baker’s own counter hours. Come early enough to choose a filling while there is still a choice.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://ourgraingermarket.co.uk/eat",
      sources: [
        {
          title: "ourgraingermarket.co.uk · Grainger Market, Newcastle",
          url: "https://ourgraingermarket.co.uk/eat",
          note: "Check the trader directory and opening times. Confirm alcohol and allergens. The filling can sell out.",
        },
        {
          title: "ourgraingermarket.co.uk · Grainger Market, Newcastle",
          url: "https://ourgraingermarket.co.uk/visit",
          note: "Grainger Market brings a beer associated with the city into the lunch trade.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "newcastle",
  },
  {
    slug: "san-diego-look-for-a-pilots-view-past-the-spirits-nose",
    field: "learn",
    title: "Look for a pilot’s view past the Spirit’s nose",
    place: "San Diego Air & Space Museum",
    summary:
      "Look for what a pilot could see from the cockpit of a plane built to cross the Atlantic.",
    kernel:
      "Stand beside the Spirit of St. Louis replica and trace a sightline from the cockpit towards the front of the aircraft. Step to one side and imagine trying to land from that seat. Where would you have to look instead?",
    rootedness:
      "San Diego built the original Spirit of St Louis. The museum’s replica makes the unusual forward view easier to understand.",
    shift:
      "San Diego built the original Spirit of St Louis. The museum’s replica makes the unusual forward view easier to understand.",
    humanReturn:
      "Stand beside the replica and trace a sightline from the cockpit towards the front of the aircraft.",
    responsibility: "No cockpit access is assumed.",
    evidence:
      "The linked sources describe San Diego Air & Space Museum and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check museum admission and display status. Ask for the Spirit of St. Louis when entering the Balboa Park museum. Displays can move between galleries.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://sandiegoairandspace.org/visit/",
      sources: [
        {
          title: "sandiegoairandspace.org · San Diego Air & Space Museum",
          url: "https://sandiegoairandspace.org/visit/",
          note: "Check museum admission and display status. No cockpit access is assumed.",
        },
        {
          title: "sandiegoairandspace.org · San Diego Air & Space Museum",
          url: "https://sandiegoairandspace.org/collection/item/nyp-3-spirit-of-st.-louis-flying-replica",
          note: "San Diego built the original Spirit of St Louis. The museum’s replica makes the unusual forward view easier to understand.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "san-diego",
  },
  {
    slug: "san-diego-listen-to-a-pipe-organ-in-the-open-air",
    field: "witness",
    title: "Listen to a pipe organ in the open air",
    place: "Spreckels Organ Pavilion",
    summary: "Hear the lowest note of an organ travel across an open square.",
    kernel:
      "Take a bench in the pavilion and hear how the lowest notes travel beyond the seating. Try the same piece near the back. Listen for the point where a sustained note starts to blend with the park.",
    rootedness:
      "Balboa Park makes a concert instrument usually enclosed by stone walls part of an outdoor public space.",
    shift:
      "Balboa Park makes a concert instrument usually enclosed by stone walls part of an outdoor public space.",
    humanReturn:
      "Take a bench in the pavilion and hear how the lowest notes travel beyond the seating.",
    responsibility: "Arrive early for seating and respect recording rules.",
    evidence:
      "The linked sources describe Spreckels Organ Pavilion and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Join a scheduled visit or session.",
    access:
      "Check the free Sunday recital calendar and weather. Look for the outdoor programme in Balboa Park. Arrive before the first piece if you want a choice of benches.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.sandiego.gov/park-and-recreation/parks/regional/balboa/spreckelsorgan",
      sources: [
        {
          title: "sandiego.gov · Spreckels Organ Pavilion",
          url: "https://www.sandiego.gov/park-and-recreation/parks/regional/balboa/spreckelsorgan",
          note: "Check the free Sunday recital calendar and weather. Arrive early for seating and respect recording rules.",
        },
        {
          title: "spreckelsorgan.org · Spreckels Organ Pavilion",
          url: "https://www.spreckelsorgan.org/history",
          note: "Balboa Park makes a concert instrument usually enclosed by stone walls part of an outdoor public space.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "san-diego",
  },
  {
    slug: "new-lanark-walk-upstream-to-corra-linn",
    field: "nature",
    title: "Walk upstream to Corra Linn",
    place: "Falls of Clyde, Corra Linn",
    summary: "Follow the mill’s power supply upstream until you can hear it.",
    kernel:
      "Follow the signed path from the mill towards the sound of the falls. Watch how the river narrows before dropping. Pause on the approach and put a distance to the sound. See how close you actually are when the falls appear.",
    rootedness:
      "The Clyde’s changing level helps explain why cotton machinery once crowded this stretch of valley.",
    shift:
      "The Clyde’s changing level helps explain why cotton machinery once crowded this stretch of valley.",
    humanReturn:
      "Follow the signed path from the mill towards the sound of the falls. Watch how the river narrows before dropping.",
    responsibility:
      "Check closures and footing. Stay behind viewpoint barriers.",
    evidence:
      "The linked sources describe Falls of Clyde, Corra Linn and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 70 minutes.",
    participation: "Independent visit.",
    access:
      "Allow 20 to 30 minutes each way plus stops. Turn back at Corra Linn for the shorter outing. Bonnington Linn is another 20 to 30 minutes farther each way.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://newlanark.org/your-visit/what-to-see/falls-of-clyde/",
      sources: [
        {
          title: "newlanark.org · Falls of Clyde, Corra Linn",
          url: "https://newlanark.org/your-visit/what-to-see/falls-of-clyde/",
          note: "Allow 20 to 30 minutes each way plus stops. Check closures and footing. Stay behind viewpoint barriers.",
        },
        {
          title: "visitlanarkshire.com · Falls of Clyde, Corra Linn",
          url: "https://visitlanarkshire.com/routes/new-lanark-falls-of-clyde/",
          note: "The Clyde’s changing level helps explain why cotton machinery once crowded this stretch of valley.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "new-lanark",
  },
  {
    slug: "new-lanark-follow-the-old-burgh-along-lanark-high-street",
    field: "witness",
    title: "Follow the old burgh along Lanark High Street",
    place: "The Tolbooth and High Street, Lanark",
    summary:
      "Walk uphill from the planned mill village to the much older town that gave it a name.",
    kernel:
      "Use the heritage map at the Tolbooth to locate the sites associated with William Wallace between today’s shops. Find where the modern shopfront ends and the older street line starts. What would someone following the trail miss at eye level?",
    rootedness:
      "Lanark’s burgh history predates the planned mill settlement down the hill.",
    shift:
      "Lanark’s burgh history predates the planned mill settlement down the hill.",
    humanReturn:
      "Use the heritage map at the Tolbooth to locate the sites associated with William Wallace between today’s shops.",
    responsibility:
      "The route uses public streets and includes local tradition as well as records.",
    evidence:
      "The linked sources describe The Tolbooth and High Street, Lanark and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Independent visit.",
    access:
      "Download the trail if the Tolbooth is shut. Keep a copy of the map on your phone. The street route works even when the building itself is closed.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.discoverlanark.co.uk/things-to-do/walking-leaflet-the-heritage-trail",
      sources: [
        {
          title: "discoverlanark.co.uk · The Tolbooth and High Street, Lanark",
          url: "https://www.discoverlanark.co.uk/things-to-do/walking-leaflet-the-heritage-trail",
          note: "Download the trail if the Tolbooth is shut. The route uses public streets and includes local tradition as well as records.",
        },
        {
          title:
            "southlanarkshire.gov.uk · The Tolbooth and High Street, Lanark",
          url: "https://www.southlanarkshire.gov.uk/local-family-history/lanark-kings-covenanters",
          note: "Lanark’s burgh history predates the planned mill settlement down the hill.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "new-lanark",
  },
  {
    slug: "phoenix-approach-hole-in-the-rock-from-behind",
    field: "nature",
    title: "Approach Hole-in-the-Rock from behind",
    place: "Hole-in-the-Rock, Papago Park",
    summary:
      "Give the opening in the rock a minute to turn the city into a picture.",
    kernel:
      "Follow the official trail around the sandstone and wait for the skyline to appear in the opening. Compare the slice of city you can see from the path with the view framed by the rock. Keep clear of the edge.",
    rootedness:
      "The eroded chamber in Papago Park turns a short climb into a frame for Phoenix.",
    shift:
      "The eroded chamber in Papago Park turns a short climb into a frame for Phoenix.",
    humanReturn:
      "Follow the official trail around the sandstone and wait for the skyline to appear in the opening.",
    responsibility:
      "Carry water, avoid exposed edges and skip the climb in heat or storms.",
    evidence:
      "The linked sources describe Hole-in-the-Rock, Papago Park and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Independent visit.",
    access:
      "Check heat closures and park notices. Choose a cool part of the day and carry water. Skip the climb if park alerts or hot rock make the approach unsafe.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.cityofphoenix.org/administration/departments/parks/activities-facilities/trails/papago-park.html",
      sources: [
        {
          title: "cityofphoenix.org · Hole-in-the-Rock, Papago Park",
          url: "https://www.cityofphoenix.org/administration/departments/parks/activities-facilities/trails/papago-park.html",
          note: "Check heat closures and park notices. Carry water, avoid exposed edges and skip the climb in heat or storms.",
        },
        {
          title: "tempetourism.com · Hole-in-the-Rock, Papago Park",
          url: "https://www.tempetourism.com/blog/take-a-hike-tempe/",
          note: "The eroded chamber in Papago Park turns a short climb into a frame for Phoenix.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "phoenix",
  },
  {
    slug: "phoenix-play-back-a-sound-from-the-instrument-galleries",
    field: "witness",
    title: "Play back a sound from the instrument galleries",
    place: "Musical Instrument Museum (Phoenix)",
    summary:
      "Pick an instrument you have never heard and listen before reading its label.",
    kernel:
      "Listen to one filmed performance and find a related instrument visitors can try in the Experience Gallery. Copy the simplest movement you saw in the film. Vary only the strength of the stroke and listen to what changes.",
    rootedness:
      "Phoenix’s instrument museum connects objects in cases to recordings of the people who play them.",
    shift:
      "Phoenix’s instrument museum connects objects in cases to recordings of the people who play them.",
    humanReturn:
      "Listen to one filmed performance and find a related instrument visitors can try in the Experience Gallery.",
    responsibility: "Play only the instruments marked for use.",
    evidence:
      "The linked sources describe Musical Instrument Museum (Phoenix) and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 120 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check admission and hands-on gallery hours. Try the public instruments marked for playing. Keep time for the geographical galleries before heading to the hands-on part.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://mim.org/plan-your-visit/",
      sources: [
        {
          title: "mim.org · Musical Instrument Museum (Phoenix)",
          url: "https://mim.org/plan-your-visit/",
          note: "Check admission and hands-on gallery hours. Play only the instruments marked for use.",
        },
        {
          title: "mim.org · Musical Instrument Museum (Phoenix)",
          url: "https://mim.org/galleries/experience-gallery/",
          note: "Phoenix’s instrument museum connects objects in cases to recordings of the people who play them.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "phoenix",
  },
  {
    slug: "boston-try-one-roasted-nut-two-ways",
    field: "taste",
    title: "Try one roasted nut two ways",
    place: "Q’s Nuts, Boston Public Market",
    summary:
      "Ask the roaster which flavour makes the most unexpected partner for a nut.",
    kernel:
      "Ask which nut is available in both a sweet and a savoury batch. Compare the first crunch before the seasoning takes over. Try the savoury one first. After the sweet one, go back to it and see whether the salt tastes stronger.",
    rootedness:
      "A family roaster sells its changing combinations at Boston Public Market.",
    shift:
      "A family roaster sells its changing combinations at Boston Public Market.",
    humanReturn:
      "Ask which nut is available in both a sweet and a savoury batch. Compare the first crunch before the seasoning takes over.",
    responsibility:
      "Confirm allergens and cross-contact. Purchase portions rather than expecting samples.",
    evidence:
      "The linked sources describe Q’s Nuts, Boston Public Market and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 25 minutes.",
    participation: "Order on site.",
    access:
      "Find the counter at 100 Hanover Street. Ask whether samples are available or buy two small bags to share. Check cross-contact with other nuts before tasting.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://bostonpublicmarket.org/vendors/qs-nuts/",
      sources: [
        {
          title: "bostonpublicmarket.org · Q’s Nuts, Boston Public Market",
          url: "https://bostonpublicmarket.org/vendors/qs-nuts/",
          note: "Find the counter at 100 Hanover Street. Confirm allergens and cross-contact. Purchase portions rather than expecting samples.",
        },
        {
          title: "qsnuts.com · Q’s Nuts, Boston Public Market",
          url: "https://qsnuts.com/locations/",
          note: "A family roaster sells its changing combinations at Boston Public Market.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "boston",
  },
  {
    slug: "boston-find-trinity-church-twice-in-copley-square",
    field: "witness",
    title: "Find Trinity Church twice in Copley Square",
    place: "Trinity Church, Copley Square",
    summary: "In Copley Square you can see a stone church twice from one spot.",
    kernel:
      "Line up the stone church with its reflection in the glass tower before walking inside. Find the same outline from a second corner of the square. How much of the church can one sheet of glass hold?",
    rootedness:
      "The contrast between Richardson’s masonry and the mirrored façade puts two eras of Boston on one square.",
    shift:
      "The contrast between Richardson’s masonry and the mirrored façade puts two eras of Boston on one square.",
    humanReturn:
      "Line up the stone church with its reflection in the glass tower before walking inside.",
    responsibility: "Stay in public areas and avoid photographing worshippers.",
    evidence:
      "The linked sources describe Trinity Church, Copley Square and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check visitor tickets and service times. The exterior comparison works even on a service day. For the interior, choose a visiting window on the Copley Square church calendar.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://trinitychurchboston.org/tours/",
      sources: [
        {
          title: "trinitychurchboston.org · Trinity Church, Copley Square",
          url: "https://trinitychurchboston.org/tours/",
          note: "Check visitor tickets and service times. Stay in public areas and avoid photographing worshippers.",
        },
        {
          title: "museumsofboston.org · Trinity Church, Copley Square",
          url: "https://museumsofboston.org/portfolio-item/trinity-church/",
          note: "The contrast between Richardson’s masonry and the mirrored façade puts two eras of Boston on one square.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "boston",
  },
  {
    slug: "morrison-join-three-dinosaur-footprints-into-a-stride",
    field: "learn",
    title: "Join three dinosaur footprints into a stride",
    place: "Dinosaur Ridge",
    summary:
      "A dinosaur walked across level ground. Why do the footprints climb a hillside today?",
    kernel:
      "On the exposed bed find three consecutive prints and compare the distance between left and right steps.",
    rootedness:
      "A tilted layer at Dinosaur Ridge preserves movement across what was once level ground.",
    shift:
      "A tilted layer at Dinosaur Ridge preserves movement across what was once level ground.",
    humanReturn:
      "On the exposed bed find three consecutive prints and compare the distance between left and right steps.",
    responsibility: "Never step on tracks.",
    evidence:
      "The linked sources describe Dinosaur Ridge and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "Allow 90 to 120 minutes for the guided walk.",
    participation: "Join a scheduled shuttle and guided walk.",
    access:
      "Check the walking tour calendar before setting out. The guide takes a shuttle with the group, then walks 1.5 miles back on a paved route. Designed for ages 10 and up. Confirm mobility needs with the visitor centre.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://dinoridge.org/visit-dinosaur-ridge/public-tours/walking-tour-of-dinosaur-ridge/",
      sources: [
        {
          url: "https://dinoridge.org/visit-dinosaur-ridge/public-tours/walking-tour-of-dinosaur-ridge/",
          title: "Dinosaur Ridge · guided walking tour",
          note: "The 1.5-mile paved route starts with a shuttle. Check dates and age guidance.",
        },
        {
          url: "https://www.colorado.com/businesses/dinosaur-ridge",
          title: "Colorado Tourism Office · Dinosaur Ridge",
          note: "Visitor centre location, telephone and site context.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-28",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "morrison",
  },
  {
    slug: "morrison-watch-the-foothills-rise-behind-bear-creek-lake",
    field: "nature",
    title: "Watch the foothills rise behind Bear Creek Lake",
    place: "Bear Creek Lake Park, Lakewood",
    summary:
      "Use the flat line of the lake to pick out the first folds of the foothills.",
    kernel:
      "Choose a short open trail and compare the skyline from the shore and a little higher up. Pick a ridge and keep it in sight as you climb. See which foreground features disappear first.",
    rootedness:
      "The Lakewood reservoir puts a strip of flat water right against the first folds of the Front Range.",
    shift:
      "The Lakewood reservoir puts a strip of flat water right against the first folds of the Front Range.",
    humanReturn:
      "Choose a short open trail and compare the skyline from the shore and a little higher up.",
    responsibility: "Carry water and avoid ridges during lightning.",
    evidence:
      "The linked sources describe Bear Creek Lake Park, Lakewood and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Independent visit.",
    access:
      "Check vehicle admission, trail status and storms. Choose your trail from the park’s current map. Budget for the return to your entrance and turn back early if weather changes.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.lakewoodco.gov/Local-Government/Departments/Community-Resources/Parks-Forestry-and-Open-Space/A-to-Z-Park-List/Bear-Creek-Lake-Park",
      sources: [
        {
          title: "lakewoodco.gov · Bear Creek Lake Park, Lakewood",
          url: "https://www.lakewoodco.gov/Local-Government/Departments/Community-Resources/Parks-Forestry-and-Open-Space/A-to-Z-Park-List/Bear-Creek-Lake-Park",
          note: "Check vehicle admission, trail status and storms. Carry water and avoid ridges during lightning.",
        },
        {
          title: "lakewoodco.gov · Bear Creek Lake Park, Lakewood",
          url: "https://www.lakewoodco.gov/Local-Government/Departments/Community-Resources/Parks-Forestry-and-Open-Space/A-to-Z-Park-List/Bear-Creek-Lake-Park/BCLP-Map-and-Trails?lang_update=639332913971537358",
          note: "The Lakewood reservoir puts a strip of flat water right against the first folds of the Front Range.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "morrison",
  },
  {
    slug: "vilnius-make-breakfast-from-the-stalls-at-hales",
    field: "taste",
    title: "Make breakfast from the stalls at Halės",
    place: "Halės turgus, Vilnius",
    summary:
      "On the walk from the station to the old town, leave room for breakfast under a steel roof.",
    kernel:
      "Follow the produce aisles until the first counters serving prepared food. Ask what has just come out warm. Take one warm item and one fresh ingredient back to the same table. Would you have put them together at home?",
    rootedness:
      "The steel-roofed market serves the stretch of Vilnius between the railway station and the old town.",
    shift:
      "The steel-roofed market serves the stretch of Vilnius between the railway station and the old town.",
    humanReturn:
      "Follow the produce aisles until the first counters serving prepared food. Ask what has just come out warm.",
    responsibility: "Check ingredients before ordering.",
    evidence:
      "The linked sources describe Halės turgus, Vilnius and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Order on site.",
    access:
      "Choose a Tuesday to Saturday morning and verify individual stall hours. The market opens from 7am on regular trading days. Sunday ends earlier, and a particular kitchen may keep different hours.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://halesturgaviete.lt/en/for-visitors/",
      sources: [
        {
          title: "halesturgaviete.lt · Halės turgus, Vilnius",
          url: "https://halesturgaviete.lt/en/for-visitors/",
          note: "Choose a Tuesday to Saturday morning and verify individual stall hours. Check ingredients before ordering.",
        },
        {
          title: "lithuania.travel · Halės turgus, Vilnius",
          url: "https://lithuania.travel/en/where-to-visit/major-cities/vilnius/top-10-places-beloved-by-locals-in-vilnius/hale-market-place",
          note: "The steel-roofed market serves the stretch of Vilnius between the railway station and the old town.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Lithuania",
    countrySlug: "lithuania",
    regionSlug: "vilnius",
  },
  {
    slug: "vilnius-find-a-writers-portrait-made-of-metal",
    field: "witness",
    title: "Find a writer’s portrait made of metal",
    place: "Literatų gatvė, Vilnius",
    summary:
      "A writer’s memorial in Vilnius can be small enough to miss at arm’s length.",
    kernel:
      "Choose one small object set into the wall and look for the name that explains its shape. Look along the next stretch for a completely different material doing the job of a portrait. Try reading it before finding the name.",
    rootedness:
      "Literatų Street remembers people connected to Lithuanian writing through individual works embedded in the masonry.",
    shift:
      "Literatų Street remembers people connected to Lithuanian writing through individual works embedded in the masonry.",
    humanReturn:
      "Choose one small object set into the wall and look for the name that explains its shape.",
    responsibility:
      "Leave the pieces untouched and keep residential doorways free.",
    evidence:
      "The linked sources describe Literatų gatvė, Vilnius and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 25 minutes.",
    participation: "Independent visit.",
    access:
      "Visit on foot in daylight. Enter the lane from the old town and step aside to read. Leave space by doorways along the narrower stretches.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.govilnius.lt/visit-vilnius/places/literatai-street2",
      sources: [
        {
          title: "govilnius.lt · Literatų gatvė, Vilnius",
          url: "https://www.govilnius.lt/visit-vilnius/places/literatai-street2",
          note: "Visit on foot in daylight. Leave the pieces untouched and keep residential doorways free.",
        },
        {
          title: "lithuania.travel · Literatų gatvė, Vilnius",
          url: "https://lithuania.travel/en/where-to-visit/major-cities/vilnius/top-10-places-to-visit-in-vilnius/literatai-street",
          note: "Literatų Street remembers people connected to Lithuanian writing through individual works embedded in the masonry.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Lithuania",
    countrySlug: "lithuania",
    regionSlug: "vilnius",
  },
  {
    slug: "guadalajara-change-the-direction-of-orozcos-falling-figure",
    field: "witness",
    title: "Change the direction of Orozco’s falling figure",
    place: "Museo Cabañas, Guadalajara",
    summary:
      "Stand beneath the dome and see what happens to a painted figure when you move.",
    kernel:
      "Look up from two sides of the chapel and see when the figure in flames seems to turn. Drop your gaze before crossing the floor, then look up again from the far side. Has the figure changed direction?",
    rootedness:
      "Orozco painted the curved surfaces of a former Guadalajara hospice, giving the viewer’s position an unusually active role.",
    shift:
      "Orozco painted the curved surfaces of a former Guadalajara hospice, giving the viewer’s position an unusually active role.",
    humanReturn:
      "Look up from two sides of the chapel and see when the figure in flames seems to turn.",
    responsibility: "Confirm chapel access and any guided language options.",
    evidence:
      "The linked sources describe Museo Cabañas, Guadalajara and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 75 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "The cultural register lists Tuesday to Sunday from 10am to 5pm. Ask for access to the Orozco murals when you arrive. Build in a few quiet minutes in the chapel before the last admission.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://sic.cultura.gob.mx/ficha.php?table=museo&table_id=1027",
      sources: [
        {
          title: "sic.cultura.gob.mx · Museo Cabañas, Guadalajara",
          url: "https://sic.cultura.gob.mx/ficha.php?table=museo&table_id=1027",
          note: "The cultural register lists Tuesday to Sunday from 10am to 5pm. Confirm chapel access and any guided language options.",
        },
        {
          title: "lugares.inah.gob.mx · Museo Cabañas, Guadalajara",
          url: "https://lugares.inah.gob.mx/es/node/6146",
          note: "Orozco painted the curved surfaces of a former Guadalajara hospice, giving the viewer’s position an unusually active role.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Mexico",
    countrySlug: "mexico",
    regionSlug: "guadalajara",
  },
  {
    slug: "guadalajara-order-carne-en-su-jugo-at-san-juan-de-dios",
    field: "taste",
    title: "Order carne en su jugo at San Juan de Dios",
    place: "Mercado San Juan de Dios, Guadalajara",
    summary:
      "At lunch in Guadalajara, pay as much attention to the broth as to the beef.",
    kernel:
      "Ask a cook which accompaniments go into the broth and which stay on the side. Taste before adding them. Keep one spoonful plain. Mix in one accompaniment at a time and decide which changes the aroma most.",
    rootedness:
      "This Jalisco beef dish makes the cooking juices the centre of the bowl.",
    shift:
      "This Jalisco beef dish makes the cooking juices the centre of the bowl.",
    humanReturn:
      "Ask a cook which accompaniments go into the broth and which stay on the side. Taste before adding them.",
    responsibility: "Menus vary.",
    evidence:
      "The linked sources describe Mercado San Juan de Dios, Guadalajara and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Order on site.",
    access:
      "Find an open food counter and confirm the dish, meat ingredients, allergens and price. Ask for the price of a single portion and the name of the broth. Recipes can differ even between neighbouring counters.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl:
        "https://tequiero.guadalajara.gob.mx/lugares/mercado-san-juan-de-dios",
      sources: [
        {
          title:
            "tequiero.guadalajara.gob.mx · Mercado San Juan de Dios, Guadalajara",
          url: "https://tequiero.guadalajara.gob.mx/lugares/mercado-san-juan-de-dios",
          note: "Find an open food counter and confirm the dish, meat ingredients, allergens and price. Menus vary.",
        },
        {
          title: "informador.mx · Mercado San Juan de Dios, Guadalajara",
          url: "https://www.informador.mx/jalisco/comida-de-tour-por-la-gastronomia-local-de-guadalajara-20260528-0001.html",
          note: "This Jalisco beef dish makes the cooking juices the centre of the bowl.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Mexico",
    countrySlug: "mexico",
    regionSlug: "guadalajara",
  },
  {
    slug: "belo-horizonte-read-a-weekend-house-from-the-garden",
    field: "learn",
    title: "Read a weekend house from the garden",
    place: "Casa Kubitschek, Belo Horizonte",
    summary:
      "See how a lakeside architect’s grand gestures work at the scale of a living room.",
    kernel:
      "Stand outside the living space and find the point where the roof starts to frame the planting. Move inside and look out along the same line. Does the garden seem closer from the chair or the doorway?",
    rootedness:
      "Pampulha’s modernism took a domestic turn at the house built for Juscelino Kubitschek.",
    shift:
      "Pampulha’s modernism took a domestic turn at the house built for Juscelino Kubitschek.",
    humanReturn:
      "Stand outside the living space and find the point where the roof starts to frame the planting.",
    responsibility: "Use the signed garden paths.",
    evidence:
      "The linked sources describe Casa Kubitschek, Belo Horizonte and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check municipal museum hours and open rooms. Use the Pampulha address when arranging transport. Check whether the house interior is included on the day you plan to visit.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://prefeitura.pbh.gov.br/fundacao-municipal-de-cultura/museus/casakubitschek",
      sources: [
        {
          title: "prefeitura.pbh.gov.br · Casa Kubitschek, Belo Horizonte",
          url: "https://prefeitura.pbh.gov.br/fundacao-municipal-de-cultura/museus/casakubitschek",
          note: "Check municipal museum hours and open rooms. Use the signed garden paths.",
        },
        {
          title: "prefeitura.pbh.gov.br · Casa Kubitschek, Belo Horizonte",
          url: "https://prefeitura.pbh.gov.br/fundacao-municipal-de-cultura/museus/casakubitschek/historico",
          note: "Pampulha’s modernism took a domestic turn at the house built for Juscelino Kubitschek.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Brazil",
    countrySlug: "brazil",
    regionSlug: "belo-horizonte",
  },
  {
    slug: "belo-horizonte-match-a-mineral-to-a-metal",
    field: "witness",
    title: "Match a mineral to a metal",
    place: "MM Gerdau, Belo Horizonte",
    summary:
      "Choose a mineral and follow it as far as a finished piece of metal.",
    kernel:
      "Pick a specimen and seek out its processed counterpart in the metals displays. Look at the surface that first caught your eye. Did the metal gain that shine in the ground or in a workshop?",
    rootedness:
      "In the capital of Minas Gerais the collection brings the state’s mining history inside a former government building.",
    shift:
      "In the capital of Minas Gerais the collection brings the state’s mining history inside a former government building.",
    humanReturn:
      "Pick a specimen and seek out its processed counterpart in the metals displays.",
    responsibility: "Special activities need separate confirmation.",
    evidence:
      "The linked sources describe MM Gerdau, Belo Horizonte and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 75 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check the MM Gerdau calendar and admission procedure. The museum lists a later Thursday session. Confirm the last entry for your chosen day at Praça da Liberdade.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://mmgerdau.org.br/visita-presencial/",
      sources: [
        {
          title: "mmgerdau.org.br · MM Gerdau, Belo Horizonte",
          url: "https://mmgerdau.org.br/visita-presencial/",
          note: "Check the MM Gerdau calendar and admission procedure. Special activities need separate confirmation.",
        },
        {
          title: "mmgerdau.org.br · MM Gerdau, Belo Horizonte",
          url: "https://mmgerdau.org.br/o-museu/",
          note: "In the capital of Minas Gerais the collection brings the state’s mining history inside a former government building.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Brazil",
    countrySlug: "brazil",
    regionSlug: "belo-horizonte",
  },
  {
    slug: "durban-ask-for-a-durban-curry-blend-by-dish",
    field: "taste",
    title: "Ask for a Durban curry blend by dish",
    place: "Victoria Street Market, Durban",
    summary:
      "Ask a spice seller which blend they would put into the dish you want to cook.",
    kernel:
      "Tell a spice merchant what you intend to cook and ask how the mix would change for a different main ingredient. Ask when the spices go into the pan and which go in last. Write the answer on the packet with the quantity for one pot.",
    rootedness:
      "The spice counters at Victoria Street Market keep Durban’s Indian Ocean food connections in everyday use.",
    shift:
      "The spice counters at Victoria Street Market keep Durban’s Indian Ocean food connections in everyday use.",
    humanReturn:
      "Tell a spice merchant what you intend to cook and ask how the mix would change for a different main ingredient.",
    responsibility:
      "Buy a labelled portion and verify import rules before carrying spices home.",
    evidence:
      "The linked sources describe Victoria Street Market, Durban and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Order on site.",
    access:
      "Check trading hours and ingredients. Agree on the amount before buying. If carrying spices home, check the import rules at your destination.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://www.victoriastreetmarket.co.za/",
      sources: [
        {
          title: "victoriastreetmarket.co.za · Victoria Street Market, Durban",
          url: "https://www.victoriastreetmarket.co.za/",
          note: "Check trading hours and ingredients. Buy a labelled portion and verify import rules before carrying spices home.",
        },
        {
          title: "victoriastreetmarket.co.za · Victoria Street Market, Durban",
          url: "https://www.victoriastreetmarket.co.za/category/spices/",
          note: "The spice counters at Victoria Street Market keep Durban’s Indian Ocean food connections in everyday use.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "South Africa",
    countrySlug: "south-africa",
    regionSlug: "durban",
  },
  {
    slug: "durban-walk-through-the-ribs-of-umhlanga-pier",
    field: "witness",
    title: "Walk through the ribs of uMhlanga Pier",
    place: "uMhlanga Pier",
    summary:
      "Walk above the surf on a structure with a second job beneath your feet.",
    kernel:
      "Follow the arching forms out towards the point where the beach disappears from your peripheral vision. Turn back and see how the arch nearest you frames the ones behind. Try the same view from the shore.",
    rootedness:
      "The pier turns part of the coast’s drainage infrastructure into a public walk above the surf.",
    shift:
      "The pier turns part of the coast’s drainage infrastructure into a public walk above the surf.",
    humanReturn:
      "Follow the arching forms out towards the point where the beach disappears from your peripheral vision.",
    responsibility: "Respect closures and avoid the pier in heavy seas.",
    evidence:
      "The linked sources describe uMhlanga Pier and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 30 minutes.",
    participation: "Independent visit.",
    access:
      "Use the promenade in daylight. Keep to the public walking route. If waves or a barrier close the pier, use the beachside view from the promenade.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://visitdurban.travel/space/umhlanga-pier",
      sources: [
        {
          title: "visitdurban.travel · uMhlanga Pier",
          url: "https://visitdurban.travel/space/umhlanga-pier",
          note: "Use the promenade in daylight. Respect closures and avoid the pier in heavy seas.",
        },
        {
          title: "timeout.com · uMhlanga Pier",
          url: "https://www.timeout.com/durban/things-to-do/the-best-free-activities-in-durban-and-kwazulu-natal",
          note: "The pier turns part of the coast’s drainage infrastructure into a public walk above the surf.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "South Africa",
    countrySlug: "south-africa",
    regionSlug: "durban",
  },
  {
    slug: "hondarribia-enter-hondarribia-beneath-its-coat-of-arms",
    field: "witness",
    title: "Enter Hondarribia beneath its coat of arms",
    place: "Puerta de Santa María, Hondarribia",
    summary:
      "Turn around just inside the gate to see what arriving in Hondarribia used to mean.",
    kernel:
      "Walk under the arch into Calle Mayor and turn around to compare the town side with the outer face. Look for a change in paving that tells you where the approach ends and the town begins.",
    rootedness:
      "Santa María compresses the transition between open ground and the old walled streets into a single doorway.",
    shift:
      "Santa María compresses the transition between open ground and the old walled streets into a single doorway.",
    humanReturn:
      "Walk under the arch into Calle Mayor and turn around to compare the town side with the outer face.",
    responsibility: "No access to internal defences is implied.",
    evidence:
      "The linked sources describe Puerta de Santa María, Hondarribia and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 25 minutes.",
    participation: "Independent visit.",
    access:
      "Use the public passage and keep clear of traffic. Follow the old town signs to the gate. If you have luggage, allow for the climb on Calle Mayor.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://hondarribiaturismo.com/el-casco-antiguo-de-hondarribia/",
      sources: [
        {
          title: "hondarribiaturismo.com · Puerta de Santa María, Hondarribia",
          url: "https://hondarribiaturismo.com/el-casco-antiguo-de-hondarribia/",
          note: "Use the public passage and keep clear of traffic. No access to internal defences is implied.",
        },
        {
          title: "turismo.euskadi.eus · Puerta de Santa María, Hondarribia",
          url: "https://turismo.euskadi.eus/es/rutas/puerta-de-santa-maria-puerta-de-san-nicolas/webtur00-content/es/",
          note: "Santa María compresses the transition between open ground and the old walled streets into a single doorway.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Spain",
    countrySlug: "spain",
    regionSlug: "hondarribia",
  },
  {
    slug: "hondarribia-find-the-fort-hidden-in-jaizkibel",
    field: "learn",
    title: "Find the fort hidden in Jaizkibel",
    place: "Fuerte de Guadalupe, Jaizkibel",
    summary:
      "Look for the place where a hillside starts to behave like a fortress.",
    kernel:
      "Follow a guide alongside the ditch and look for the earth above the storage rooms. Look back across the ditch and try to work out how much of the building someone approaching from higher ground would see.",
    rootedness:
      "Guadalupe was built to blend into high ground overlooking the borderlands near Hondarribia.",
    shift:
      "Guadalupe was built to blend into high ground overlooking the borderlands near Hondarribia.",
    humanReturn:
      "Follow a guide alongside the ditch and look for the earth above the storage rooms.",
    responsibility: "Stay with the tour.",
    evidence:
      "The linked sources describe Fuerte de Guadalupe, Jaizkibel and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 75 minutes.",
    participation: "Join a scheduled visit or session.",
    access:
      "Book with Arma Plaza and confirm dates, language, uneven surfaces and transport. Arrange the trip back down from Jaizkibel before committing to a start time. Use the meeting point on the booking.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.armaplaza-bisitak.eus/index.php/es/component/sppagebuilder/page/5",
      sources: [
        {
          title: "armaplaza-bisitak.eus · Fuerte de Guadalupe, Jaizkibel",
          url: "https://www.armaplaza-bisitak.eus/index.php/es/component/sppagebuilder/page/5",
          note: "Book with Arma Plaza and confirm dates, language, uneven surfaces and transport. Stay with the tour.",
        },
        {
          title: "turismo.euskadi.eus · Fuerte de Guadalupe, Jaizkibel",
          url: "https://turismo.euskadi.eus/es/patrimonio-cultural/fuerte-de-guadalupe/webtur00-content/es/",
          note: "Guadalupe was built to blend into high ground overlooking the borderlands near Hondarribia.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Spain",
    countrySlug: "spain",
    regionSlug: "hondarribia",
  },
  {
    slug: "laguiole-follow-the-still-inside-a-former-convent",
    field: "learn",
    title: "Follow the still inside a former convent",
    place: "Distillerie Twelve, Laguiole",
    summary:
      "Follow the copper pipework through rooms once used for a very different purpose.",
    kernel:
      "Ask the guide to trace the path from the heated vessel to the point where the spirit runs clear. Look for the first place the equipment cools after heating. Ask how the team decides which part to keep.",
    rootedness:
      "Twelve moved a distilling operation into the upper village of Laguiole beneath Saint-Matthieu.",
    shift:
      "Twelve moved a distilling operation into the upper village of Laguiole beneath Saint-Matthieu.",
    humanReturn:
      "Ask the guide to trace the path from the heated vessel to the point where the spirit runs clear.",
    responsibility: "Skip alcohol if driving.",
    evidence:
      "The linked sources describe Distillerie Twelve, Laguiole and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Join a scheduled visit or session.",
    access:
      "Reserve an individual place and confirm language and legal tasting age. The distillery lists a 45-minute tour below the church. Arrange a driver who will skip the tasting.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://whiskytwelve.fr/visites/",
      sources: [
        {
          title: "whiskytwelve.fr · Distillerie Twelve, Laguiole",
          url: "https://whiskytwelve.fr/visites/",
          note: "Reserve an individual place and confirm language and legal tasting age. Skip alcohol if driving.",
        },
        {
          title: "tourisme-en-aubrac.com · Distillerie Twelve, Laguiole",
          url: "https://www.tourisme-en-aubrac.com/commerce/twelve-distillerie-de-laguiole/",
          note: "Twelve moved a distilling operation into the upper village of Laguiole beneath Saint-Matthieu.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "laguiole",
  },
  {
    slug: "laguiole-climb-above-the-shopfronts-of-laguiole",
    field: "witness",
    title: "Climb above the shopfronts of Laguiole",
    place: "Esplanade de l’église, Laguiole",
    summary: "The climb to the church makes a compact village easier to read.",
    kernel:
      "Walk to the church esplanade and look back towards the lower roofs and countryside beyond. Follow the slope back down with your eyes. Can you trace your own route up from the centre between the buildings?",
    rootedness:
      "The climb reveals how tightly the old village gathered on higher ground above the Aubrac pastures.",
    shift:
      "The climb reveals how tightly the old village gathered on higher ground above the Aubrac pastures.",
    humanReturn:
      "Walk to the church esplanade and look back towards the lower roofs and countryside beyond.",
    responsibility:
      "The photograph looks towards private Oustrac grounds. No estate entry is included.",
    evidence:
      "The linked sources describe Esplanade de l’église, Laguiole and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Independent visit.",
    access:
      "Use public streets in daylight. Use the esplanade as your destination even if the church is closed. Leave the steeper descent for good light.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.tourisme-en-aubrac.com/patrimoine-culturel/visitez-laguiole-capitale-de-laubrac-et-des-couteaux/",
      sources: [
        {
          title: "tourisme-en-aubrac.com · Esplanade de l’église, Laguiole",
          url: "https://www.tourisme-en-aubrac.com/patrimoine-culturel/visitez-laguiole-capitale-de-laubrac-et-des-couteaux/",
          note: "Use public streets in daylight. The photograph looks towards private Oustrac grounds. No estate entry is included.",
        },
        {
          title: "rando-aubrac.fr · Esplanade de l’église, Laguiole",
          url: "https://www.rando-aubrac.fr/service/109740-Visitez-Laguiole%2C-capitale-de-l-Aubrac-et-des-couteaux",
          note: "The climb reveals how tightly the old village gathered on higher ground above the Aubrac pastures.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "laguiole",
  },
  {
    slug: "spilamberto-read-the-old-boundary-of-spilamberto",
    field: "witness",
    title: "Read the old boundary of Spilamberto",
    place: "Rocca Rangoni, Spilamberto",
    summary:
      "Find the line where an ordinary town walk meets the edge of a stronghold.",
    kernel:
      "Follow the open garden path beside the fortress and look for the point where defensive masonry meets town streets. Pick an angle of the wall and see how long it stays visible as you follow the curve of the garden.",
    rootedness: "Rocca Rangoni marked the edge of a settlement on the Panaro.",
    shift: "Rocca Rangoni marked the edge of a settlement on the Panaro.",
    humanReturn:
      "Follow the open garden path beside the fortress and look for the point where defensive masonry meets town streets.",
    responsibility: "This is an exterior visit.",
    evidence:
      "The linked sources describe Rocca Rangoni, Spilamberto and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 30 minutes.",
    participation: "Independent visit.",
    access:
      "Confirm seasonal park hours and restoration restrictions. The public park and the interior have different arrangements. Check the Comune’s notice for the garden gate on your date.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://artbonus.gov.it/rocca-rangoni-di-spilamberto.html",
      sources: [
        {
          title: "artbonus.gov.it · Rocca Rangoni, Spilamberto",
          url: "https://artbonus.gov.it/rocca-rangoni-di-spilamberto.html",
          note: "Confirm seasonal park hours and restoration restrictions. This is an exterior visit.",
        },
        {
          title: "castelliemiliaromagna.it · Rocca Rangoni, Spilamberto",
          url: "https://castelliemiliaromagna.it/it/s/spilamberto/13377-rocca-rangoni",
          note: "Rocca Rangoni marked the edge of a settlement on the Panaro.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "spilamberto",
  },
  {
    slug: "spilamberto-follow-a-painted-story-over-the-chapel-vault",
    field: "witness",
    title: "Follow a painted story over the chapel vault",
    place: "Rocca di Vignola",
    summary: "Leave the heavy walls behind for a painted story overhead.",
    kernel:
      "Choose one figure and follow its gaze across the ribs into the next panel. Return to the first face and try following the direction of a hand instead. Does the story travel the same way?",
    rootedness:
      "The Contrari family chapel gives Vignola’s fortified residence an unexpectedly intricate painted interior.",
    shift:
      "The Contrari family chapel gives Vignola’s fortified residence an unexpectedly intricate painted interior.",
    humanReturn:
      "Choose one figure and follow its gaze across the ribs into the next panel.",
    responsibility: "Observe light and photography restrictions.",
    evidence:
      "The linked sources describe Rocca di Vignola and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 50 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Watch for the midday interval at the fortress. Ask for the chapel before starting a longer circuit of the rooms.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.roccadivignola.it/info-e-orari/",
      sources: [
        {
          title: "roccadivignola.it · Rocca di Vignola",
          url: "https://www.roccadivignola.it/info-e-orari/",
          note: "Verify chapel access when choosing admission. Observe light and photography restrictions.",
        },
        {
          title: "visitvignola.it · Rocca di Vignola",
          url: "https://www.visitvignola.it/luoghi/la-rocca-di-vignola/",
          note: "The Contrari family chapel gives Vignola’s fortified residence an unexpectedly intricate painted interior.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "spilamberto",
  },
  {
    slug: "la-chaux-de-fonds-look-for-a-watchmakers-light-between-two-streets",
    field: "witness",
    title: "Look for a watchmaker’s light between two streets",
    place: "Urbanisme horloger, La Chaux-de-Fonds",
    summary: "Measure the width of a street in hours of useful daylight.",
    kernel:
      "Walk two parallel blocks and compare the width and position of the upper windows. Compare two floors of the same façade. Where would you put a bench for the finest work on a watch?",
    rootedness:
      "The regular plan of La Chaux-de-Fonds helped distribute daylight to watchmaking workspaces.",
    shift:
      "The regular plan of La Chaux-de-Fonds helped distribute daylight to watchmaking workspaces.",
    humanReturn:
      "Walk two parallel blocks and compare the width and position of the upper windows.",
    responsibility:
      "The aerial view shows the grid from above the walking route.",
    evidence:
      "The linked sources describe Urbanisme horloger, La Chaux-de-Fonds and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Independent visit.",
    access:
      "Stay on public streets and respect homes. Begin in daylight with the town plan. Keep to the pavement on the other side for a view of the top storeys.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.bls.ch/fr/freizeit-und-ferien/ausfluege/chaux-de-fonds",
      sources: [
        {
          title: "bls.ch · Urbanisme horloger, La Chaux-de-Fonds",
          url: "https://www.bls.ch/fr/freizeit-und-ferien/ausfluege/chaux-de-fonds",
          note: "Stay on public streets and respect homes. The aerial view shows the grid from above the walking route.",
        },
        {
          title: "bfh.ch · Urbanisme horloger, La Chaux-de-Fonds",
          url: "https://www.bfh.ch/fr/actualites/stories/2024/la-chaux-de-fonds-grande-flexibilite/",
          note: "The regular plan of La Chaux-de-Fonds helped distribute daylight to watchmaking workspaces.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Switzerland",
    countrySlug: "switzerland",
    regionSlug: "la-chaux-de-fonds",
  },
  {
    slug: "la-chaux-de-fonds-follow-daylight-into-the-art-museum",
    field: "witness",
    title: "Follow daylight into the art museum",
    place: "Musée des beaux-arts, La Chaux-de-Fonds",
    summary:
      "After a walk past watchmakers’ windows, see what a gallery does with the same light.",
    kernel:
      "Pause in the first gallery and locate the light source before choosing a painting to study. Look for the direction of light inside the picture. What happens when the two sources seem to agree?",
    rootedness:
      "The purpose-built museum offers another answer to a local question about getting even light indoors.",
    shift:
      "The purpose-built museum offers another answer to a local question about getting even light indoors.",
    humanReturn:
      "Pause in the first gallery and locate the light source before choosing a painting to study.",
    responsibility: "No particular painting is guaranteed.",
    evidence:
      "The linked sources describe Musée des beaux-arts, La Chaux-de-Fonds and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check exhibitions, closures and admission. The museum is a short walk from the railway station. Check the current hang before going for a particular artist.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.mbac.ch/visite/",
      sources: [
        {
          title: "mbac.ch · Musée des beaux-arts, La Chaux-de-Fonds",
          url: "https://www.mbac.ch/visite/",
          note: "Check exhibitions, closures and admission. No particular painting is guaranteed.",
        },
        {
          title: "mbac.ch · Musée des beaux-arts, La Chaux-de-Fonds",
          url: "https://www.mbac.ch/musee/",
          note: "The purpose-built museum offers another answer to a local question about getting even light indoors.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Switzerland",
    countrySlug: "switzerland",
    regionSlug: "la-chaux-de-fonds",
  },
  {
    slug: "chemnitz-look-for-an-otto-dix-face-in-a-former-bank",
    field: "witness",
    title: "Look for an Otto Dix face in a former bank",
    place: "Museum Gunzenhauser, Chemnitz",
    summary:
      "A former savings bank is a good place to come face to face with an Otto Dix portrait.",
    kernel:
      "Find a portrait in the current selection and study the hands before returning to the eyes.",
    rootedness:
      "The Gunzenhauser collection brought a substantial body of Dix’s work into a converted Chemnitz savings bank.",
    shift:
      "The Gunzenhauser collection brought a substantial body of Dix’s work into a converted Chemnitz savings bank.",
    humanReturn:
      "Find a portrait in the current selection and study the hands before returning to the eyes.",
    responsibility:
      "Check which works are on view and current gallery hours before buying a ticket.",
    evidence:
      "The linked sources describe Museum Gunzenhauser, Chemnitz and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "At Falkeplatz choose a Tuesday to Sunday. From 2027 the usual hours are 11am to 5pm. Confirm which Dix works are hanging and check holidays.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.kunstsammlungen-chemnitz.de/haeuser/museum-gunzenhauser/",
      sources: [
        {
          title: "kunstsammlungen-chemnitz.de · Museum Gunzenhauser, Chemnitz",
          url: "https://www.kunstsammlungen-chemnitz.de/haeuser/museum-gunzenhauser/",
          note: "Check which works are on view and current gallery hours before buying a ticket.",
        },
        {
          title: "chemnitz.travel · Museum Gunzenhauser, Chemnitz",
          url: "https://www.chemnitz.travel/poi/museum-gunzenhauser-kunstsammlungen-chemnitz",
          note: "The Gunzenhauser collection brought a substantial body of Dix’s work into a converted Chemnitz savings bank.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "chemnitz",
  },
  {
    slug: "chemnitz-match-the-windows-to-the-furniture-at-villa-esche",
    field: "learn",
    title: "Match the windows to the furniture at Villa Esche",
    place: "Villa Esche",
    summary:
      "Find a line in a window frame and see how far it travels into the furniture.",
    kernel:
      "Choose a curve in the joinery and follow its relatives through the furnishings and garden view. Try finding the smallest version of it. Does the shape still work when it has to fit a hand?",
    rootedness:
      "Henry van de Velde designed the Chemnitz textile manufacturer’s home as a continuous composition.",
    shift:
      "Henry van de Velde designed the Chemnitz textile manufacturer’s home as a continuous composition.",
    humanReturn:
      "Choose a curve in the joinery and follow its relatives through the furnishings and garden view.",
    responsibility: "Private events can restrict visits.",
    evidence:
      "The linked sources describe Villa Esche and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 50 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check house opening days, accessible rooms and tour languages. Confirm that Villa Esche itself is open. An admission time at another Chemnitz museum does not settle the villa schedule.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.kunstsammlungen-chemnitz.de/haeuser/henry-van-de-velde-museum/",
      sources: [
        {
          title: "kunstsammlungen-chemnitz.de · Villa Esche",
          url: "https://www.kunstsammlungen-chemnitz.de/haeuser/henry-van-de-velde-museum/",
          note: "Check house opening days, accessible rooms and tour languages. Private events can restrict visits.",
        },
        {
          title: "c3-chemnitz.de · Villa Esche",
          url: "https://www.c3-chemnitz.de/unsere-haeuser/villa-esche/museum",
          note: "Henry van de Velde designed the Chemnitz textile manufacturer’s home as a continuous composition.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "chemnitz",
  },
  {
    slug: "aubusson-locate-the-old-castle-above-the-weaving-town",
    field: "witness",
    title: "Locate the old castle above the weaving town",
    place: "Le Chapitre, Aubusson",
    summary:
      "Take in the town from the old castle site before losing the view in its lanes.",
    kernel:
      "Climb to Le Chapitre and use the fragments of wall to frame the roofs beside the Creuse. Locate the river crossing you used earlier or choose one for the walk down. See how much of it the roofs conceal.",
    rootedness:
      "The former stronghold offers a plan of Aubusson that disappears once you return to its narrow streets.",
    shift:
      "The former stronghold offers a plan of Aubusson that disappears once you return to its narrow streets.",
    humanReturn:
      "Climb to Le Chapitre and use the fragments of wall to frame the roofs beside the Creuse.",
    responsibility: "Avoid loose masonry and slippery steps.",
    evidence:
      "The linked sources describe Le Chapitre, Aubusson and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Independent visit.",
    access:
      "Check the public approach in daylight. Keep the climb for dry conditions and allow time for the descent. The riverside is the easier option if footing is poor.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.tourisme-creuse.com/offres/patrimoine-chateau-daubusson-aubusson-fr-770197/",
      sources: [
        {
          title: "tourisme-creuse.com · Le Chapitre, Aubusson",
          url: "https://www.tourisme-creuse.com/offres/patrimoine-chateau-daubusson-aubusson-fr-770197/",
          note: "Check the public approach in daylight. Avoid loose masonry and slippery steps.",
        },
        {
          title: "tourisme-creuse.com · Le Chapitre, Aubusson",
          url: "https://www.tourisme-creuse.com/toute-la-creuse/decouvrir/sites-a-visiter/villes-et-villages-de-caractere/aubusson/",
          note: "The former stronghold offers a plan of Aubusson that disappears once you return to its narrow streets.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "aubusson",
  },
  {
    slug: "aubusson-trace-the-dyers-route-to-water",
    field: "witness",
    title: "Trace the dyers’ route to water",
    place: "Pont de la Terrade, Aubusson",
    summary:
      "From the bridge, imagine getting a workshop’s worth of dyed yarn back up the bank.",
    kernel:
      "Look from the bridge towards the riverside houses and count how few steps separate a workshop wall from the current. Follow the bank with your eyes to the next bend. Where would a long piece of wet cloth have been easiest to handle?",
    rootedness:
      "The Terrade quarter links Aubusson’s weaving trade to the water its dyers needed.",
    shift:
      "The Terrade quarter links Aubusson’s weaving trade to the water its dyers needed.",
    humanReturn:
      "Look from the bridge towards the riverside houses and count how few steps separate a workshop wall from the current.",
    responsibility:
      "Riverside houses and workshops require their own invitation.",
    evidence:
      "The linked sources describe Pont de la Terrade, Aubusson and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 25 minutes.",
    participation: "Independent visit.",
    access:
      "Use the public crossing. Use the bridge to join the two banks on foot. Keep workshop entrances clear and treat the riverside houses as private.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.tourisme-creuse.com/offres/patrimoine-quartier-de-la-terrade-aubusson-fr-2774676/",
      sources: [
        {
          title: "tourisme-creuse.com · Pont de la Terrade, Aubusson",
          url: "https://www.tourisme-creuse.com/offres/patrimoine-quartier-de-la-terrade-aubusson-fr-2774676/",
          note: "Use the public crossing. Riverside houses and workshops require their own invitation.",
        },
        {
          title: "aubusson.fr · Pont de la Terrade, Aubusson",
          url: "https://www.aubusson.fr/transitions/tapisserie-et-patrimoine/",
          note: "The Terrade quarter links Aubusson’s weaving trade to the water its dyers needed.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "aubusson",
  },
  {
    slug: "orjan-look-along-the-ridges-from-ajloun-castle",
    field: "witness",
    title: "Look along the ridges from Ajloun Castle",
    place: "Ajloun Castle",
    summary:
      "Choose a ridge in the distance and follow it until the road drops out of sight.",
    kernel:
      "From an open terrace follow the valleys until the wooded slopes give way to cultivated ground. Pick one ridge and look for the easiest way across it. Move to a second opening to test your choice.",
    rootedness:
      "The castle’s high position made distant routes through northern Jordan visible to its defenders.",
    shift:
      "The castle’s high position made distant routes through northern Jordan visible to its defenders.",
    humanReturn:
      "From an open terrace follow the valleys until the wooded slopes give way to cultivated ground.",
    responsibility: "Stay within open terraces.",
    evidence:
      "The linked sources describe Ajloun Castle and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check seasonal opening, entry arrangements and stair access. Leave enough time to get back down before the site closes. Ask which viewpoints are accessible from the entrance that day.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.jordanpass.jo/Contents/Opening_Hours.aspx",
      sources: [
        {
          title: "jordanpass.jo · Ajloun Castle",
          url: "https://www.jordanpass.jo/Contents/Opening_Hours.aspx",
          note: "Check seasonal opening, entry arrangements and stair access. Stay within open terraces.",
        },
        {
          title: "ancientjordan.com · Ajloun Castle",
          url: "https://ancientjordan.com/travel-guide/ajloun-castle/",
          note: "The castle’s high position made distant routes through northern Jordan visible to its defenders.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Jordan",
    countrySlug: "jordan",
    regionSlug: "orjan",
  },
  {
    slug: "orjan-watch-an-oval-become-a-straight-street",
    field: "witness",
    title: "Watch an oval become a straight street",
    place: "Oval Plaza, Jerash",
    summary:
      "Walk from the curve of a colonnade into the straight line of a Roman street.",
    kernel:
      "Walk the curve of the colonnade until the columns align with the long street beyond. Turn towards the centre and work out where the next column ought to stand. Keep walking until the apparent spacing changes.",
    rootedness:
      "Jerash’s Oval Plaza joins two different directions in the ancient city without a sharp corner.",
    shift:
      "Jerash’s Oval Plaza joins two different directions in the ancient city without a sharp corner.",
    humanReturn:
      "Walk the curve of the colonnade until the columns align with the long street beyond.",
    responsibility: "Bring water and allow for exposed uneven paving.",
    evidence:
      "The linked sources describe Oval Plaza, Jerash and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 70 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Arrange separate archaeological admission and travel from Ajloun. Allow for the walk from the entrance to the plaza. Decide how far to follow the long street before heading back.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://jerash.visitjordan.com/en/page/10/Jerash-Visiting-Information",
      sources: [
        {
          title: "jerash.visitjordan.com · Oval Plaza, Jerash",
          url: "https://jerash.visitjordan.com/en/page/10/Jerash-Visiting-Information",
          note: "Arrange separate archaeological admission and travel from Ajloun. Bring water and allow for exposed uneven paving.",
        },
        {
          title: "international.visitjordan.com · Oval Plaza, Jerash",
          url: "https://international.visitjordan.com/wheretogo/jerash/",
          note: "Jerash’s Oval Plaza joins two different directions in the ancient city without a sharp corner.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Jordan",
    countrySlug: "jordan",
    regionSlug: "orjan",
  },
  {
    slug: "judique-follow-the-copper-pipes-at-glenora",
    field: "learn",
    title: "Follow the copper pipes at Glenora",
    place: "Glenora, Glenville",
    summary:
      "Follow a single copper bend to see how a Cape Breton still fits into its building.",
    kernel:
      "Ask where vapour leaves the still and where it becomes liquid again. Follow one pipe with your eyes until it disappears from view. Ask what the team can tell about the spirit at that point.",
    rootedness:
      "A working malt distillery in the Cape Breton valley gives a familiar island connection with Scotland a different expression.",
    shift:
      "A working malt distillery in the Cape Breton valley gives a familiar island connection with Scotland a different expression.",
    humanReturn:
      "Ask where vapour leaves the still and where it becomes liquid again.",
    responsibility: "Check age limits and leave tasting to non-drivers.",
    evidence:
      "The linked sources describe Glenora, Glenville and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Join a scheduled visit or session.",
    access:
      "Confirm the seasonal tour, usually offered in warmer months. The standard tour is listed at about 20 minutes. Confirm the last departure and arrange a non-tasting driver before visiting.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://glenoradistillery.com/distillery/",
      sources: [
        {
          title: "glenoradistillery.com · Glenora, Glenville",
          url: "https://glenoradistillery.com/distillery/",
          note: "Confirm the seasonal tour, usually offered in warmer months. Check age limits and leave tasting to non-drivers.",
        },
        {
          title: "glenoradistillery.com · Glenora, Glenville",
          url: "https://glenoradistillery.com/hours-of-operation/",
          note: "A working malt distillery in the Cape Breton valley gives a familiar island connection with Scotland a different expression.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Canada",
    countrySlug: "canada",
    regionSlug: "judique",
  },
  {
    slug: "judique-look-for-the-shelter-of-port-hood-island",
    field: "restore",
    title: "Look for the shelter of Port Hood Island",
    place: "Port Hood Station Provincial Park",
    summary:
      "The shape of the waves gives away the position of an island offshore.",
    kernel:
      "From the end of the boardwalk compare the water facing the island with the more exposed reach of shore. Watch where the smallest waves break and where they reach the beach intact. Try matching each pattern to the outline of the island.",
    rootedness:
      "The island changes the way waves reach this stretch of Cape Breton’s west coast.",
    shift:
      "The island changes the way waves reach this stretch of Cape Breton’s west coast.",
    humanReturn:
      "From the end of the boardwalk compare the water facing the island with the more exposed reach of shore.",
    responsibility:
      "The archive view shows the wider coast. No swimming or supervision is assumed.",
    evidence:
      "The linked sources describe Port Hood Station Provincial Park and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Independent visit.",
    access:
      "Check park season and boardwalk access. The comparison can be made from land. Check the status of the park entrance before committing to a coastal detour.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://novascotia.com/listing/port-hood-station-provincial-park/",
      sources: [
        {
          title: "novascotia.com · Port Hood Station Provincial Park",
          url: "https://novascotia.com/listing/port-hood-station-provincial-park/",
          note: "Check park season and boardwalk access. The archive view shows the wider coast. No swimming or supervision is assumed.",
        },
        {
          title: "porthoodcapebreton.ca · Port Hood Station Provincial Park",
          url: "https://porthoodcapebreton.ca/listings/provincial-day-park-boardwalk-2/",
          note: "The island changes the way waves reach this stretch of Cape Breton’s west coast.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Canada",
    countrySlug: "canada",
    regionSlug: "judique",
  },
  {
    slug: "limmared-find-the-open-grown-oaks-of-torpanaset",
    field: "nature",
    title: "Find the open-grown oaks of Torpanäset",
    place: "Torpanäset, Hofsnäs",
    summary:
      "Look for the tree that seems to have grown in a much more open landscape.",
    kernel:
      "Look across the water towards Torpa’s stone house before moving on to Hofsnäs. Pick out the oaks with branches spreading close to the ground.",
    rootedness:
      "Their broad crowns suggest how much space surrounded them before the woodland closed in.",
    shift:
      "Their broad crowns suggest how much space surrounded them before the woodland closed in.",
    humanReturn:
      "Look across the water towards Torpa’s stone house before moving on to Hofsnäs. Pick out the oaks with branches spreading close to the ground.",
    responsibility:
      "Torpa is a separate exterior stop. Check seasonal trail conditions.",
    evidence:
      "The linked sources describe Torpanäset, Hofsnäs and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 75 minutes.",
    participation: "Independent visit.",
    access: "Choose a signed short loop from Hofsnäs.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.vastsverige.com/en/svenljunga-tranemo/trails/hofsnas-nature-trails/?site=218500",
      sources: [
        {
          title: "vastsverige.com · Torpanäset, Hofsnäs",
          url: "https://www.vastsverige.com/en/svenljunga-tranemo/trails/hofsnas-nature-trails/?site=218500",
          note: "Choose a signed short loop from Hofsnäs. Torpa is a separate exterior stop. Check seasonal trail conditions.",
        },
        {
          title: "lansstyrelsen.se · Torpanäset, Hofsnäs",
          url: "https://www.lansstyrelsen.se/vastra-gotaland/besoksmal/naturreservat/torpanaset.html",
          note: "Their broad crowns suggest how much space surrounded them before the woodland closed in.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Sweden",
    countrySlug: "sweden",
    regionSlug: "limmared",
  },
  {
    slug: "limmared-find-a-six-sided-church-across-tranemosjon",
    field: "restore",
    title: "Find a six-sided church across Tranemosjön",
    place: "Tranemosjön, Tranemo",
    summary:
      "Keep the church in view as you walk and see how its outline changes across the lake.",
    kernel:
      "Take the lakeside path and watch how the visible faces of the church change with your position. Notice when the tower seems to slide free of the rest of the building. Mark that bend for the return walk.",
    rootedness:
      "The unusual plan of Tranemo’s church makes it a useful point of reference along the water.",
    shift:
      "The unusual plan of Tranemo’s church makes it a useful point of reference along the water.",
    humanReturn:
      "Take the lakeside path and watch how the visible faces of the church change with your position.",
    responsibility: "Allow longer for the complete circuit.",
    evidence:
      "The linked sources describe Tranemosjön, Tranemo and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Independent visit.",
    access:
      "Use a short return section of the 5.5 km route. A full circuit takes a different amount of time. Choose a bend you can reach and retrace before dark.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.vastsverige.com/svenljunga-tranemo/produkter/tranemosjon-runt/",
      sources: [
        {
          title: "vastsverige.com · Tranemosjön, Tranemo",
          url: "https://www.vastsverige.com/svenljunga-tranemo/produkter/tranemosjon-runt/",
          note: "Use a short return section of the 5.5 km route. Allow longer for the complete circuit.",
        },
        {
          title: "vastsverige.com · Tranemosjön, Tranemo",
          url: "https://www.vastsverige.com/svenljunga-tranemo/produkter/tranemo-kyrka/",
          note: "The unusual plan of Tranemo’s church makes it a useful point of reference along the water.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Sweden",
    countrySlug: "sweden",
    regionSlug: "limmared",
  },
  {
    slug: "tilburg-turn-above-tilburg-on-a-spiral-stair",
    field: "move",
    title: "Turn above Tilburg on a spiral stair",
    place: "Kempentoren, Tilburg",
    summary:
      "A climb in Spoorpark gives you a quick lesson in the size of Tilburg.",
    kernel:
      "Follow the open staircase and locate the rail corridor each time you come round to the same side. On the second turn look for the platform you started from. How many different pieces of railway can you now see?",
    rootedness:
      "The 37-metre Kempentoren makes the scale of Tilburg’s former railway land visible from inside the park.",
    shift:
      "The 37-metre Kempentoren makes the scale of Tilburg’s former railway land visible from inside the park.",
    humanReturn:
      "Follow the open staircase and locate the rail corridor each time you come round to the same side.",
    responsibility:
      "Entry is cashless. Avoid the exposed climb if heights or stairs are a concern.",
    evidence:
      "The linked sources describe Kempentoren, Tilburg and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 30 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check weather and opening hours. Closing times change with the season. Check the last climb and leave time to descend before the gate shuts.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://spoorparktilburg.nl/parkpartners/kempentoren/",
      sources: [
        {
          title: "spoorparktilburg.nl · Kempentoren, Tilburg",
          url: "https://spoorparktilburg.nl/parkpartners/kempentoren/",
          note: "Check weather and opening hours. Entry is cashless. Avoid the exposed climb if heights or stairs are a concern.",
        },
        {
          title: "visitbrabant.com · Kempentoren, Tilburg",
          url: "https://www.visitbrabant.com/nl/locaties/12525431/spoorpark-tilburg",
          note: "The 37-metre Kempentoren makes the scale of Tilburg’s former railway land visible from inside the park.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "tilburg",
  },
  {
    slug: "tilburg-find-the-locomotive-scale-inside-a-library",
    field: "witness",
    title: "Find the locomotive scale inside a library",
    place: "LocHal, Tilburg",
    summary:
      "Find a quiet reading spot in a room large enough for locomotives.",
    kernel:
      "Stand beside a reading desk and look up to see how far the old steel beams span beyond it. Find a second use for the same stretch of floor. How many reading spaces could fit beneath a single bay?",
    rootedness:
      "Tilburg’s LocHal keeps a railway workshop’s enormous volume in use as a library.",
    shift:
      "Tilburg’s LocHal keeps a railway workshop’s enormous volume in use as a library.",
    humanReturn:
      "Stand beside a reading desk and look up to see how far the old steel beams span beyond it.",
    responsibility:
      "Work quietly around readers and leave reserved meeting rooms alone.",
    evidence:
      "The linked sources describe LocHal, Tilburg and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Independent visit.",
    access:
      "Check library hours and public zones. Weekend hours differ, with a later start on Sundays. Keep calls and photographs away from occupied desks.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.infointilburg.com/nl/location/lochal",
      sources: [
        {
          title: "infointilburg.com · LocHal, Tilburg",
          url: "https://www.infointilburg.com/nl/location/lochal",
          note: "Check library hours and public zones. Work quietly around readers and leave reserved meeting rooms alone.",
        },
        {
          title: "mecanoo.nl · LocHal, Tilburg",
          url: "https://www.mecanoo.nl/Projects/project/221/LocHal-Library?d=0&t=1",
          note: "Tilburg’s LocHal keeps a railway workshop’s enormous volume in use as a library.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "tilburg",
  },
  {
    slug: "deruta-find-the-paired-windows-above-derutas-square",
    field: "witness",
    title: "Find the paired windows above Deruta’s square",
    place: "Piazza dei Consoli, Deruta",
    summary:
      "Start above the workshops and see where pottery enters the public life of the town.",
    kernel:
      "Start where the street widens and trace the paired openings across the civic building. Pick out one piece of ceramic decoration and see whether it follows the rhythm of the windows or interrupts it.",
    rootedness:
      "The old centre sits uphill from many of the pottery outlets that visitors see first.",
    shift:
      "The old centre sits uphill from many of the pottery outlets that visitors see first.",
    humanReturn:
      "Start where the street widens and trace the paired openings across the civic building.",
    responsibility:
      "Allow for steep paving. The exterior route needs no palace ticket.",
    evidence:
      "The linked sources describe Piazza dei Consoli, Deruta and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 25 minutes.",
    participation: "Independent visit.",
    access:
      "Visit the square on foot. Stay outside for this first reading of the square. Check separate hours for any museum or workshop you want to add.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://comune.deruta.pg.it/luoghi/2032436/borgo-storico",
      sources: [
        {
          title: "comune.deruta.pg.it · Piazza dei Consoli, Deruta",
          url: "https://comune.deruta.pg.it/luoghi/2032436/borgo-storico",
          note: "Visit the square on foot. Allow for steep paving. The exterior route needs no palace ticket.",
        },
        {
          title: "comune.deruta.pg.it · Piazza dei Consoli, Deruta",
          url: "https://comune.deruta.pg.it/luoghi/2032434/pinacoteca-comunale",
          note: "The old centre sits uphill from many of the pottery outlets that visitors see first.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "deruta",
  },
  {
    slug: "deruta-read-a-rescue-story-on-a-ceramic-tile",
    field: "witness",
    title: "Read a rescue story on a ceramic tile",
    place: "Madonna del Bagno, Casalina",
    summary:
      "On one small tile, a moment of danger and a rescue share the same frame.",
    kernel:
      "Look for a painted scene in which a small gesture explains what danger someone survived. Look at the size of the people beside the object or animal in the scene. Which detail carries the story?",
    rootedness:
      "The votive tiles at Madonna del Bagno put Deruta’s ceramic craft to a deeply personal use.",
    shift:
      "The votive tiles at Madonna del Bagno put Deruta’s ceramic craft to a deeply personal use.",
    humanReturn:
      "Look for a painted scene in which a small gesture explains what danger someone survived.",
    responsibility: "Leave private messages and worshippers unphotographed.",
    evidence:
      "The linked sources describe Madonna del Bagno, Casalina and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Independent visit.",
    access:
      "Check the sanctuary’s midday break and services. Leave the lunch interval free. Ask which painted offerings you can view and give worshippers priority in the smaller spaces.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.madonnadelbagno.it/orario-e-celebrazioni/",
      sources: [
        {
          title: "madonnadelbagno.it · Madonna del Bagno, Casalina",
          url: "https://www.madonnadelbagno.it/orario-e-celebrazioni/",
          note: "Check the sanctuary’s midday break and services. Leave private messages and worshippers unphotographed.",
        },
        {
          title: "comune.deruta.pg.it · Madonna del Bagno, Casalina",
          url: "https://comune.deruta.pg.it/luoghi/2032428/santuario-madonna-bagno",
          note: "The votive tiles at Madonna del Bagno put Deruta’s ceramic craft to a deeply personal use.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "deruta",
  },
  {
    slug: "easter-compton-walk-at-branch-height-in-bear-wood",
    field: "nature",
    title: "Walk at branch height in Bear Wood",
    place: "Bear Wood, Bristol Zoo Project",
    summary:
      "Look for signs of the animals that once shared British woodland with people.",
    kernel:
      "Follow the raised path and compare what is visible on the woodland floor with the screen of leaves above. Wait where the canopy thins. Listen for movement before trying to locate it among the branches, and let an empty stretch of forest be part of the walk.",
    rootedness:
      "The Bristol Zoo Project uses a surviving wood to explore species once found in British forests.",
    shift:
      "The Bristol Zoo Project uses a surviving wood to explore species once found in British forests.",
    humanReturn:
      "Follow the raised path and compare what is visible on the woodland floor with the screen of leaves above.",
    responsibility:
      "Check boardwalk access. No sightings, feeding or contact are promised.",
    evidence:
      "The linked sources describe Bear Wood, Bristol Zoo Project and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 75 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Reserve admission separately from surfing. Choose Bristol Zoo Project at Wild Place. Allow for a slow woodland circuit even if you have another timed activity nearby.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.visitbristol.info/things-to-do/bristol-zoo-project",
      sources: [
        {
          title: "visitbristol.info · Bear Wood, Bristol Zoo Project",
          url: "https://www.visitbristol.info/things-to-do/bristol-zoo-project",
          note: "Reserve admission separately from surfing. Check boardwalk access. No sightings, feeding or contact are promised.",
        },
        {
          title: "tdca.org.uk · Bear Wood, Bristol Zoo Project",
          url: "https://www.tdca.org.uk/case-studies/bear-wood-the-wild-place-project-bristol-zoo/",
          note: "The Bristol Zoo Project uses a surviving wood to explore species once found in British forests.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "easter-compton",
  },
  {
    slug: "easter-compton-walk-the-aisle-of-the-last-concorde-to-fly",
    field: "learn",
    title: "Walk the aisle of the last Concorde to fly",
    place: "Aerospace Bristol, Filton",
    summary:
      "Stand under Concorde at the airfield where its last flight ended.",
    kernel:
      "Compare the narrow cabin with the breadth of the wing visible from the hangar floor. From the aisle, imagine where the edge of that wing ought to be. Check your estimate once you are back beside Concorde.",
    rootedness:
      "The aircraft ended its flying life at Filton, where the Bristol aerospace industry helped build it.",
    shift:
      "The aircraft ended its flying life at Filton, where the Bristol aerospace industry helped build it.",
    humanReturn:
      "Compare the narrow cabin with the breadth of the wing visible from the hangar floor.",
    responsibility: "Boarding can be restricted.",
    evidence:
      "The linked sources describe Aerospace Bristol, Filton and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 90 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check Aerospace Bristol admission and onboard access, especially for mobility needs. Ask whether the aircraft is open for boarding on your date. Keep the hangar view in mind if the cabin is inaccessible.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://aerospacebristol.org/opening-times",
      sources: [
        {
          title: "aerospacebristol.org · Aerospace Bristol, Filton",
          url: "https://aerospacebristol.org/opening-times",
          note: "Check Aerospace Bristol admission and onboard access, especially for mobility needs. Boarding can be restricted.",
        },
        {
          title: "aerospacebristol.org · Aerospace Bristol, Filton",
          url: "https://aerospacebristol.org/visit",
          note: "The aircraft ended its flying life at Filton, where the Bristol aerospace industry helped build it.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "easter-compton",
  },
  {
    slug: "thalawathugoda-sit-at-water-level-beside-colombos-towers",
    field: "restore",
    title: "Sit at water level beside Colombo’s towers",
    place: "Diyatha Uyana, Battaramulla",
    summary: "Listen for the change in pace where the city meets the water.",
    kernel:
      "Find a public seat where leaves and the reflected skyline occupy the same strip of water. Pick out a reflected building and wait for a ripple to reach it. Watch how long the straight lines take to return.",
    rootedness:
      "Diyatha Uyana brings a busy urban edge right up to the wetlands of Battaramulla.",
    shift:
      "Diyatha Uyana brings a busy urban edge right up to the wetlands of Battaramulla.",
    humanReturn:
      "Find a public seat where leaves and the reflected skyline occupy the same strip of water.",
    responsibility: "The visit does not depend on an aquarium or market.",
    evidence:
      "The linked sources describe Diyatha Uyana, Battaramulla and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Independent visit.",
    access:
      "Use the public lakeside paths during opening hours. Choose the Battaramulla entrance for the park. Keep the water beside you on the way out for a simple return walk.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.lankapradeepa.com/2022/04/diyatha-uyana.html",
      sources: [
        {
          title: "lankapradeepa.com · Diyatha Uyana, Battaramulla",
          url: "https://www.lankapradeepa.com/2022/04/diyatha-uyana.html",
          note: "Use the public lakeside paths during opening hours. The visit does not depend on an aquarium or market.",
        },
        {
          url: "https://www.attractionsinsrilanka.com/travel-directory/diyatha-uyana/",
          title: "Attractions in Sri Lanka · Diyatha Uyana",
          note: "Location of the park beside the lake in Battaramulla.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-28",
    },
    country: "Sri Lanka",
    countrySlug: "sri-lanka",
    regionSlug: "thalawathugoda",
  },
  {
    slug: "thalawathugoda-step-into-the-shade-of-independence-memorial-hall",
    field: "witness",
    title: "Step into the shade of Independence Memorial Hall",
    place: "Independence Memorial Hall, Colombo",
    summary:
      "Step into the shade and follow a row of pillars all the way to the light.",
    kernel:
      "Walk the outside line of columns and watch the shadow change as the roof comes over you. Pick out a carving in full light and compare it with one along the shaded side. How does the depth change?",
    rootedness:
      "The commemorative hall draws on the open audience hall tradition of Kandy.",
    shift:
      "The commemorative hall draws on the open audience hall tradition of Kandy.",
    humanReturn:
      "Walk the outside line of columns and watch the shadow change as the roof comes over you.",
    responsibility: "The museum is a separate visit.",
    evidence:
      "The linked sources describe Independence Memorial Hall, Colombo and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Independent visit.",
    access:
      "Confirm access to the square and portico around official ceremonies. Keep to the public forecourt if the hall is in use. The museum below has its own admission arrangements.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.uda.gov.lk/uda-facilities/facility-10.html",
      sources: [
        {
          title: "uda.gov.lk · Independence Memorial Hall, Colombo",
          url: "https://www.uda.gov.lk/uda-facilities/facility-10.html",
          note: "Confirm access to the square and portico around official ceremonies. The museum is a separate visit.",
        },
        {
          title: "i-discoverasia.com · Independence Memorial Hall, Colombo",
          url: "https://i-discoverasia.com/walks/cinnamon-gardens/locations/independence-memorial-hall/",
          note: "The commemorative hall draws on the open audience hall tradition of Kandy.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Sri Lanka",
    countrySlug: "sri-lanka",
    regionSlug: "thalawathugoda",
  },
  {
    slug: "bad-wildbad-meet-the-same-tree-at-two-heights",
    field: "nature",
    title: "Meet the same tree at two heights",
    place: "Baumwipfelpfad Schwarzwald",
    summary:
      "Notice the first moment you are looking into the crown of a tree.",
    kernel:
      "Follow the rising ramp and compare the texture of a trunk near its base with the thinner branches at eye level higher up. Look across at the next tree and estimate how many turns it will take to reach the height of its crown.",
    rootedness:
      "The Black Forest walkway uses a gradual incline to move visitors through the layers of the Sommerberg.",
    shift:
      "The Black Forest walkway uses a gradual incline to move visitors through the layers of the Sommerberg.",
    humanReturn:
      "Follow the rising ramp and compare the texture of a trunk near its base with the thinner branches at eye level higher up.",
    responsibility: "The slide has separate conditions.",
    evidence:
      "The linked sources describe Baumwipfelpfad Schwarzwald and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 75 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check admission, path status and last return transport. Use the Sommerberg timetable for the return. Check special evening dates separately if you plan to stay past daylight.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.bad-wildbad.de/de/veranstaltungen/18306/",
      sources: [
        {
          title: "bad-wildbad.de · Baumwipfelpfad Schwarzwald",
          url: "https://www.bad-wildbad.de/de/veranstaltungen/18306/",
          note: "Check admission, path status and last return transport. The slide has separate conditions.",
        },
        {
          title: "treetop-walks.com · Baumwipfelpfad Schwarzwald",
          url: "https://treetop-walks.com/schwarzwald/baumwipfelpfad/",
          note: "The Black Forest walkway uses a gradual incline to move visitors through the layers of the Sommerberg.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "bad-wildbad",
  },
  {
    slug: "bad-wildbad-feel-the-slope-reverse-on-the-wildline",
    field: "move",
    title: "Feel the slope reverse on the WildLine",
    place: "WildLine, Bad Wildbad",
    summary:
      "Halfway across, the bridge itself changes how much of the other side you can see.",
    kernel:
      "Walk steadily towards the middle and notice when the deck starts to fall away again. Look out across the hollow and back towards the entrance. The high point is surprisingly hard to place when you are on it.",
    rootedness:
      "The suspension bridge rises towards its centre, changing the usual profile of a crossing over a valley.",
    shift:
      "The suspension bridge rises towards its centre, changing the usual profile of a crossing over a valley.",
    humanReturn:
      "Walk steadily towards the middle and notice when the deck starts to fall away again.",
    responsibility: "Skip if moving decks or exposure are unsuitable.",
    evidence:
      "The linked sources describe WildLine, Bad Wildbad and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Confirm separate entry, wind restrictions and rules for children. Allow for a pause on solid ground before returning. Check the bridge operator’s own cut-off, particularly on short winter days.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.bad-wildbad.de/de/wildline/",
      sources: [
        {
          title: "bad-wildbad.de · WildLine, Bad Wildbad",
          url: "https://www.bad-wildbad.de/de/wildline/",
          note: "Confirm separate entry, wind restrictions and rules for children. Skip if moving decks or exposure are unsuitable.",
        },
        {
          title: "bad-wildbad.de · WildLine, Bad Wildbad",
          url: "https://www.bad-wildbad.de/de/freizeiteinrichtungen/wildline-id_561/",
          note: "The suspension bridge rises towards its centre, changing the usual profile of a crossing over a valley.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "bad-wildbad",
  },
  {
    slug: "bad-ragaz-look-for-the-chores-behind-heidis-story",
    field: "witness",
    title: "Look for the chores behind Heidi’s story",
    place: "Heididorf, Maienfeld",
    summary:
      "Look for the work a child would have done before setting off into the mountains.",
    kernel:
      "In the village house find an everyday tool and work out which part of the day required it. Find the nearest door to the outside and imagine carrying the tool through it. Which part of the story suddenly looks like work?",
    rootedness:
      "Above Maienfeld the literary setting is interpreted through domestic life in an Alpine household.",
    shift:
      "Above Maienfeld the literary setting is interpreted through domestic life in an Alpine household.",
    humanReturn:
      "In the village house find an everyday tool and work out which part of the day required it.",
    responsibility:
      "This is an interpretation of fiction, not a documented childhood home.",
    evidence:
      "The linked sources describe Heididorf, Maienfeld and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check the seasonal calendar and ticketed buildings. Distinguish a walk to the village from a visit inside the house. Opening days change around the winter break.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.heididorf.ch/oeffnungszeiten/",
      sources: [
        {
          title: "heididorf.ch · Heididorf, Maienfeld",
          url: "https://www.heididorf.ch/oeffnungszeiten/",
          note: "Check the seasonal calendar and ticketed buildings. This is an interpretation of fiction, not a documented childhood home.",
        },
        {
          title: "graubuenden.ch · Heididorf, Maienfeld",
          url: "https://www.graubuenden.ch/en/attractions/heididorf-maienfeld-0?nordic-app=1",
          note: "Above Maienfeld the literary setting is interpreted through domestic life in an Alpine household.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Switzerland",
    countrySlug: "switzerland",
    regionSlug: "bad-ragaz",
  },
  {
    slug: "bad-ragaz-find-the-arch-across-the-tamina-from-the-trail",
    field: "nature",
    title: "Find the arch across the Tamina from the trail",
    place: "Taminabrücke, Pfäfers",
    summary:
      "Find the point on the path where you can see the full sweep of the arch.",
    kernel:
      "Choose a signed viewpoint on the Pfäfers to Wartenstein route and follow the arch down to its footing. Try drawing the curve in the air. Where does the rock first begin to hide the structure supporting the road?",
    rootedness:
      "The road crosses the gorge high above the water that shaped the valley below.",
    shift:
      "The road crosses the gorge high above the water that shaped the valley below.",
    humanReturn:
      "Choose a signed viewpoint on the Pfäfers to Wartenstein route and follow the arch down to its footing.",
    responsibility: "Use a short return section, never the road shoulder.",
    evidence:
      "The linked sources describe Taminabrücke, Pfäfers and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Independent visit.",
    access:
      "Check gradient, ice and trail closures. Choose the walking route before setting out. Roadside stops are a poor substitute for a marked viewpoint above the gorge.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.graubuenden.ch/en/attractions/tamina-bridge",
      sources: [
        {
          title: "graubuenden.ch · Taminabrücke, Pfäfers",
          url: "https://www.graubuenden.ch/en/attractions/tamina-bridge",
          note: "Check gradient, ice and trail closures. Use a short return section, never the road shoulder.",
        },
        {
          title: "graubuenden.ch · Taminabrücke, Pfäfers",
          url: "https://www.graubuenden.ch/en/tours/pfafers-wartenstein-taminabrucke",
          note: "The road crosses the gorge high above the water that shaped the valley below.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Switzerland",
    countrySlug: "switzerland",
    regionSlug: "bad-ragaz",
  },
  {
    slug: "kinosaki-pick-out-bathhouse-roofs-from-the-ropeway",
    field: "move",
    title: "Pick out bathhouse roofs from the ropeway",
    place: "Kinosaki Onsen Ropeway",
    summary:
      "From the ropeway, follow the line of the canal through the roofs of the bath town.",
    kernel:
      "Follow the canal from the cabin until the roofs merge into the rest of Kinosaki. Choose a bend and try to find it again from the top. On the descent, notice which building first gives the town its scale back.",
    rootedness:
      "The short ascent towards Mount Daishi reveals how the hot spring town fits into a narrow valley.",
    shift:
      "The short ascent towards Mount Daishi reveals how the hot spring town fits into a narrow valley.",
    humanReturn:
      "Follow the canal from the cabin until the roofs merge into the rest of Kinosaki.",
    responsibility: "Allow for steps at stations.",
    evidence:
      "The linked sources describe Kinosaki Onsen Ropeway and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Verify maintenance days, wind conditions and last descent. Read the separate ropeway timetable before fixing a bath reservation. Leave a margin for the queue on the way down.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.kinosaki-spa.gr.jp/en/news/30832/",
      sources: [
        {
          title: "kinosaki-spa.gr.jp · Kinosaki Onsen Ropeway",
          url: "https://www.kinosaki-spa.gr.jp/en/news/30832/",
          note: "Verify maintenance days, wind conditions and last descent. Allow for steps at stations.",
        },
        {
          title: "visitkinosaki.com · Kinosaki Onsen Ropeway",
          url: "https://visitkinosaki.com/things-to-do/ropeway/",
          note: "The short ascent towards Mount Daishi reveals how the hot spring town fits into a narrow valley.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "kinosaki",
  },
  {
    slug: "kinosaki-compare-two-directions-of-cooling-stone",
    field: "nature",
    title: "Compare two directions of cooling stone",
    place: "Genbudo Park, Toyooka",
    summary: "Compare the angle of two sets of stone columns in the same park.",
    kernel:
      "Stand at the marked viewpoints for Genbudo and Seiryudo and follow the bends in the basalt columns. Find the point where a fan of lines turns almost vertical. Compare it with the closest straight run of stone.",
    rootedness:
      "Cooling lava fractured into a pattern that now gives the Toyooka outcrop its distinctive geometry.",
    shift:
      "Cooling lava fractured into a pattern that now gives the Toyooka outcrop its distinctive geometry.",
    humanReturn:
      "Stand at the marked viewpoints for Genbudo and Seiryudo and follow the bends in the basalt columns.",
    responsibility:
      "The December notice limits access to these two sites with last entry at 4.30pm. Stay outside barriers.",
    evidence:
      "The linked sources describe Genbudo Park, Toyooka and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "A December rockfall notice closed the Byakkodō and both Suzakudo areas. Check the park map and today’s restrictions before travelling. Stay behind barriers. Confirm the last return connection.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://genbudo-park.jp/",
      sources: [
        {
          title: "genbudo-park.jp · Genbudo Park, Toyooka",
          url: "https://genbudo-park.jp/",
          note: "Check winter notices and return transport. The December notice limits access to these two sites with last entry at 4.30pm. Stay outside barriers.",
        },
        {
          title: "visitkinosaki.com · Genbudo Park, Toyooka",
          url: "https://visitkinosaki.com/things-to-do/genbudo-park/",
          note: "Cooling lava fractured into a pattern that now gives the Toyooka outcrop its distinctive geometry.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "kinosaki",
  },
  {
    slug: "saint-nazaire-read-a-submerged-world-from-two-dials",
    field: "witness",
    title: "Read a submerged world from two dials",
    place: "Sous-marin Espadon, Saint-Nazaire",
    summary:
      "Try to imagine two crew members passing each other in the narrowest passage.",
    kernel:
      "Follow the audio route aboard Espadon and look for instruments that stood in for a view outside. Pick a dial and listen for the moment the audio mentions its job. How could a crew member tell whether the submarine was turning?",
    rootedness:
      "The retired submarine in Saint-Nazaire lets visitors see how tightly navigation and living space fitted together.",
    shift:
      "The retired submarine in Saint-Nazaire lets visitors see how tightly navigation and living space fitted together.",
    humanReturn:
      "Follow the audio route aboard Espadon and look for instruments that stood in for a view outside.",
    responsibility:
      "Check audio language and clearance through narrow openings and high thresholds.",
    evidence:
      "The linked sources describe Sous-marin Espadon, Saint-Nazaire and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Reserve a timed entry. Use the address for the fortified lock when finding the boat. Ask about narrow passages and stairs before committing to a slot.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.saint-nazaire-tourisme.com/les-visites/les-sites-de-visite/espadon/",
      sources: [
        {
          title:
            "saint-nazaire-tourisme.com · Sous-marin Espadon, Saint-Nazaire",
          url: "https://www.saint-nazaire-tourisme.com/les-visites/les-sites-de-visite/espadon/",
          note: "Reserve a timed entry. Check audio language and clearance through narrow openings and high thresholds.",
        },
        {
          title: "pornichet.fr · Sous-marin Espadon, Saint-Nazaire",
          url: "https://www.pornichet.fr/le-sous-marin-espadon",
          note: "The retired submarine in Saint-Nazaire lets visitors see how tightly navigation and living space fitted together.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "saint-nazaire",
  },
  {
    slug: "saint-nazaire-find-monsieur-hulots-holiday-shoreline",
    field: "witness",
    title: "Find Monsieur Hulot’s holiday shoreline",
    place: "Saint-Marc-sur-Mer, plage de Monsieur Hulot",
    summary:
      "Stand on the beach and try to frame a scene from a Jacques Tati holiday.",
    kernel:
      "Use the film walk to match the buildings behind the beach to the angle of the promenade. Frame the same view from a few steps farther along. Which change makes the beach start to look like a stage set?",
    rootedness:
      "Saint-Marc-sur-Mer supplied the seaside village for Jacques Tati’s holiday comedy.",
    shift:
      "Saint-Marc-sur-Mer supplied the seaside village for Jacques Tati’s holiday comedy.",
    humanReturn:
      "Use the film walk to match the buildings behind the beach to the angle of the promenade.",
    responsibility: "Respect hotel guests and private terraces.",
    evidence:
      "The linked sources describe Saint-Marc-sur-Mer, plage de Monsieur Hulot and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Independent visit.",
    access:
      "Use public paths and check the tide before going near the sand. Follow the Saint-Marc markers from the promenade. There is no need to enter private buildings to recognise a scene.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.saint-nazaire-tourisme.com/offres/sur-les-pas-de-m-hulot-saint-nazaire-fr-2501128/",
      sources: [
        {
          title:
            "saint-nazaire-tourisme.com · Saint-Marc-sur-Mer, plage de Monsieur Hulot",
          url: "https://www.saint-nazaire-tourisme.com/offres/sur-les-pas-de-m-hulot-saint-nazaire-fr-2501128/",
          note: "Use public paths and check the tide before going near the sand. Respect hotel guests and private terraces.",
        },
        {
          title:
            "saint-nazaire-tourisme.com · Saint-Marc-sur-Mer, plage de Monsieur Hulot",
          url: "https://www.saint-nazaire-tourisme.com/offres/monsieur-hulot-decouvre-saint-marc-sur-mer-saint-nazaire-fr-3097620/",
          note: "Saint-Marc-sur-Mer supplied the seaside village for Jacques Tati’s holiday comedy.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "saint-nazaire",
  },
  {
    slug: "muharraq-sight-along-the-old-shore-from-arad-fort",
    field: "witness",
    title: "Sight along the old shore from Arad Fort",
    place: "Arad Fort, Muharraq",
    summary:
      "Face the water from a corner of the fort and try to place the older shoreline.",
    kernel:
      "Compare the views from two open corners and look for the line the fort once protected. Step away from the parapet and see how fast that long view shrinks to the size of a single opening.",
    rootedness:
      "Changing shorelines around Muharraq have altered the distance between its defences and the water.",
    shift:
      "Changing shorelines around Muharraq have altered the distance between its defences and the water.",
    humanReturn:
      "Compare the views from two open corners and look for the line the fort once protected.",
    responsibility: "Avoid peak heat and keep off parapets.",
    evidence:
      "The linked sources describe Arad Fort, Muharraq and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check seasonal opening and exposed stair access. Choose a cooler hour in Muharraq. Ask at the entrance which part of the wall is open on the day.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.bahrain.com/en/arad-fort",
      sources: [
        {
          title: "bahrain.com · Arad Fort, Muharraq",
          url: "https://www.bahrain.com/en/arad-fort",
          note: "Check seasonal opening and exposed stair access. Avoid peak heat and keep off parapets.",
        },
        {
          title: "yourbahrain.com · Arad Fort, Muharraq",
          url: "https://www.yourbahrain.com/arad-fort",
          note: "Changing shorelines around Muharraq have altered the distance between its defences and the water.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Bahrain",
    countrySlug: "bahrain",
    regionSlug: "muharraq",
  },
  {
    slug: "muharraq-find-the-mark-that-travelled-with-a-pot",
    field: "witness",
    title: "Find the mark that travelled with a pot",
    place: "Bahrain National Museum, Manama",
    summary:
      "A mark small enough to press into clay could travel a very long way.",
    kernel:
      "In the Dilmun galleries compare the scale of a seal with that of a vessel used to move goods. Look for a motif small enough to fit on your fingertip. Imagine using that mark to identify a whole shipment.",
    rootedness:
      "Small marks of ownership help explain Bahrain’s place in maritime exchange.",
    shift:
      "Small marks of ownership help explain Bahrain’s place in maritime exchange.",
    humanReturn:
      "In the Dilmun galleries compare the scale of a seal with that of a vessel used to move goods.",
    responsibility: "Display rotations affect individual objects.",
    evidence:
      "The linked sources describe Bahrain National Museum, Manama and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 75 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check museum admission and weekly closures before crossing to Manama. Ask for the Dilmun rooms by name if time is short. Keep the crossing back to Muharraq separate from gallery time.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.bahrain.com/en/bahrain-national-museum",
      sources: [
        {
          title: "bahrain.com · Bahrain National Museum, Manama",
          url: "https://www.bahrain.com/en/bahrain-national-museum",
          note: "Check museum admission and weekly closures before crossing to Manama. Display rotations affect individual objects.",
        },
        {
          url: "https://whc.unesco.org/en/list/1192/",
          title: "UNESCO · the ancient harbour of Dilmun",
          note: "Archaeological context for Bahrain’s trade connections. This is a separate site from the museum.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-28",
    },
    country: "Bahrain",
    countrySlug: "bahrain",
    regionSlug: "muharraq",
  },
  {
    slug: "corning-look-for-the-american-west-in-an-old-city-hall",
    field: "witness",
    title: "Look for the American West in an old city hall",
    place: "The Rockwell Museum, Corning",
    summary:
      "See how two artists choose to tell different stories about the American West.",
    kernel:
      "Choose two landscapes and compare whose presence the artists chose to show. Look for signs of use in the land, such as a path or a fence. Read the captions again to see whose story is named.",
    rootedness:
      "Corning’s former civic building now houses competing accounts of the American experience.",
    shift:
      "Corning’s former civic building now houses competing accounts of the American experience.",
    humanReturn:
      "Choose two landscapes and compare whose presence the artists chose to show.",
    responsibility: "School activities and group programmes are separate.",
    evidence:
      "The linked sources describe The Rockwell Museum, Corning and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "The Rockwell Museum has announced a renovation closure from 4 to 22 January 2027. Before making a special trip, confirm the reopening date, admission and which galleries you can visit.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://rockwellmuseum.org/visit/",
      sources: [
        {
          title: "rockwellmuseum.org · The Rockwell Museum, Corning",
          url: "https://rockwellmuseum.org/visit/",
          note: "Check individual tickets and current galleries. School activities and group programmes are separate.",
        },
        {
          title: "rockwellmuseum.org · The Rockwell Museum, Corning",
          url: "https://rockwellmuseum.org/",
          note: "Corning’s former civic building now houses competing accounts of the American experience.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "corning",
  },
  {
    slug: "corning-read-market-street-above-the-signs",
    field: "witness",
    title: "Read Market Street above the signs",
    place: "Market Street, Corning",
    summary:
      "Look above the shop signs for the street that earlier generations of shoppers knew.",
    kernel:
      "Pause along one block to study the rooflines, then return to the same shops at pavement level. Try to pair a doorway with a detail high above it. Where does the modern shopfront stop matching the older building?",
    rootedness:
      "The upper storeys preserve much of the character restored after flooding in Corning.",
    shift:
      "The upper storeys preserve much of the character restored after flooding in Corning.",
    humanReturn:
      "Walk a block looking only at rooflines, then return to the same shops at pavement level.",
    responsibility: "Cross at marked junctions and avoid private stairs.",
    evidence:
      "The linked sources describe Market Street, Corning and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Independent visit.",
    access:
      "Use public sidewalks in daylight. Pick two crossings as the limits of your walk. The upper façades are easiest to compare from the opposite pavement.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.fingerlakeswinecountry.com/travel-guide/small-town-travel-guide-corning-ny/",
      sources: [
        {
          title: "fingerlakeswinecountry.com · Market Street, Corning",
          url: "https://www.fingerlakeswinecountry.com/travel-guide/small-town-travel-guide-corning-ny/",
          note: "Use public sidewalks in daylight. Cross at marked junctions and avoid private stairs.",
        },
        {
          title: "planning.org · Market Street, Corning",
          url: "https://planning.org/greatplaces/streets/2013/marketstreet.htm",
          note: "The upper storeys preserve much of the character restored after flooding in Corning.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "corning",
  },
  {
    slug: "lahti-look-for-the-old-factory-inside-sibelius-hall",
    field: "witness",
    title: "Look for the old factory inside Sibelius Hall",
    place: "Sibelius Hall, Lahti",
    summary:
      "Look for the old industrial building inside a concert hall made for music.",
    kernel:
      "From the public foyer trace the line where brick gives way to large timber supports. Find a second junction where the materials meet. Stand beneath the roof and look for the path its weight takes to the ground.",
    rootedness:
      "The concert complex keeps a fragment of Lahti’s industrial waterfront inside its new structure.",
    shift:
      "The concert complex keeps a fragment of Lahti’s industrial waterfront inside its new structure.",
    humanReturn:
      "From the public foyer trace the line where brick gives way to large timber supports.",
    responsibility: "Auditorium tours and concerts need separate tickets.",
    evidence:
      "The linked sources describe Sibelius Hall, Lahti and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 30 minutes.",
    participation: "Independent visit.",
    access:
      "Confirm public foyer hours before travelling. A concert ticket and a visit to the public spaces follow different schedules. Ask about any event restrictions on the foyer.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.sibeliustalo.fi/sibeliustalo/kavijainfo/",
      sources: [
        {
          title: "sibeliustalo.fi · Sibelius Hall, Lahti",
          url: "https://www.sibeliustalo.fi/sibeliustalo/kavijainfo/",
          note: "Confirm public foyer hours before travelling. Auditorium tours and concerts need separate tickets.",
        },
        {
          title: "finnisharchitecture.fi · Sibelius Hall, Lahti",
          url: "https://www.finnisharchitecture.fi/projects/sibelius-hall",
          note: "The concert complex keeps a fragment of Lahti’s industrial waterfront inside its new structure.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Finland",
    countrySlug: "finland",
    regionSlug: "lahti",
  },
  {
    slug: "lahti-follow-a-broadcast-back-into-a-radio-cabinet",
    field: "learn",
    title: "Follow a broadcast back into a radio cabinet",
    place: "Radio and TV Museum Mastola",
    summary:
      "Follow a signal from the masts outside into the back of a radio set.",
    kernel:
      "Compare the space occupied by an older receiver with the equipment used to send a signal. Find the controls a listener would actually touch. What work had to happen elsewhere for a turn of that dial to produce a voice?",
    rootedness:
      "Mastola sits below the masts that made Lahti a familiar name on radio tuning scales.",
    shift:
      "Mastola sits below the masts that made Lahti a familiar name on radio tuning scales.",
    humanReturn:
      "Compare the space occupied by an older receiver with the equipment used to send a signal.",
    responsibility:
      "Historic equipment is for viewing unless staff indicate otherwise.",
    evidence:
      "The linked sources describe Radio and TV Museum Mastola and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check museum hours and gallery access. Use the Mastola listing for Radio Hill. Leave time for the uphill approach from central Lahti before the last admission.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.lahdenmastola.fi/en/visit-us/arrival-and-accessibility/",
      sources: [
        {
          title: "lahdenmastola.fi · Radio and TV Museum Mastola",
          url: "https://www.lahdenmastola.fi/en/visit-us/arrival-and-accessibility/",
          note: "Check museum hours and gallery access. Historic equipment is for viewing unless staff indicate otherwise.",
        },
        {
          title: "lahdenmastola.fi · Radio and TV Museum Mastola",
          url: "https://www.lahdenmastola.fi/en/",
          note: "Mastola sits below the masts that made Lahti a familiar name on radio tuning scales.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Finland",
    countrySlug: "finland",
    regionSlug: "lahti",
  },
  {
    slug: "goyang-compare-the-spines-of-two-living-barrels",
    field: "nature",
    title: "Compare the spines of two living barrels",
    place: "Goyang Cactus Botanical Garden, Ilsan",
    summary:
      "Two almost identical round plants look remarkably different up close.",
    kernel:
      "Look down between the ribs of neighbouring cacti and compare how the spines shade their surfaces. Pick one patch of sunlight and follow the fine bars of shadow towards the base. Compare a round specimen with a tall one.",
    rootedness:
      "A greenhouse beside Ilsan’s artificial lake houses plants adapted to an almost opposite water supply.",
    shift:
      "A greenhouse beside Ilsan’s artificial lake houses plants adapted to an almost opposite water supply.",
    humanReturn:
      "Look down between the ribs of neighbouring cacti and compare how the spines shade their surfaces.",
    responsibility: "Check holiday hours and keep hands away from spines.",
    evidence:
      "The linked sources describe Goyang Cactus Botanical Garden, Ilsan and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "The city lists 9.30am to 5.30pm on regular opening days, with Mondays closed. Look for the cactus house in Ilsan Lake Park. The city also lists closures on New Year’s Day and the days of Seollal and Chuseok.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.goyang.go.kr/park/park02/park02_3.jsp",
      sources: [
        {
          title: "goyang.go.kr · Goyang Cactus Botanical Garden, Ilsan",
          url: "https://www.goyang.go.kr/park/park02/park02_3.jsp",
          note: "The city lists 9.30am to 5.30pm except Monday. Check holiday hours and keep hands away from spines.",
        },
        {
          title: "goyangtca.or.kr · Goyang Cactus Botanical Garden, Ilsan",
          url: "https://goyangtca.or.kr/en/info/know/picks/108",
          note: "A greenhouse beside Ilsan’s artificial lake houses plants adapted to an almost opposite water supply.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "South Korea",
    countrySlug: "south-korea",
    regionSlug: "goyang",
  },
  {
    slug: "goyang-follow-the-path-towards-a-royal-mound",
    field: "witness",
    title: "Follow the path towards a royal mound",
    place: "Seooreung, Goyang",
    summary:
      "Watch how the path tells you when to slow down on the approach to a royal tomb.",
    kernel:
      "Start at the ceremonial gate and notice how the approach divides before reaching the buildings. Look for a change in paving that signals who would have walked where. Follow the visitor signs along the allowed route.",
    rootedness:
      "At Seooreung the layout of a Joseon royal burial site still directs the movement of visitors.",
    shift:
      "At Seooreung the layout of a Joseon royal burial site still directs the movement of visitors.",
    humanReturn:
      "Start at the ceremonial gate and notice how the approach divides before reaching the buildings.",
    responsibility:
      "Use the permitted side of paths and never climb burial mounds.",
    evidence:
      "The linked sources describe Seooreung, Goyang and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 75 minutes.",
    participation: "Independent visit.",
    access:
      "Check heritage admission and seasonal hours. The royal tombs use seasonal closing times. Leave enough daylight to walk back through the grounds and avoid entering restricted paths.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=94927",
      sources: [
        {
          title: "english.visitkorea.or.kr · Seooreung, Goyang",
          url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=94927",
          note: "Check heritage admission and seasonal hours. Use the permitted side of paths and never climb burial mounds.",
        },
        {
          title: "goyangtca.or.kr · Seooreung, Goyang",
          url: "https://goyangtca.or.kr/en/spot/history/9",
          note: "At Seooreung the layout of a Joseon royal burial site still directs the movement of visitors.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "South Korea",
    countrySlug: "south-korea",
    regionSlug: "goyang",
  },
  {
    slug: "bundeena-watch-the-sheltered-bay-open-from-a-ferry",
    field: "move",
    title: "Watch the sheltered bay open from a ferry",
    place: "Cronulla to Bundeena ferry",
    summary:
      "Take the passenger ferry from Cronulla and watch the moorings of Gunnamatta Bay give way to Port Hacking.",
    kernel:
      "Before boarding, find the last sailing back from Bundeena. As the ferry pulls away, look for the point where the gaps between boats give you a clear view of the opposite shore.",
    rootedness:
      "This short water link takes passengers between Cronulla and the edge of Royal National Park without a long detour by road.",
    shift: "The shape of the inlet makes more sense once you cross it.",
    humanReturn:
      "Which landmark would tell you that you were nearly back in Cronulla?",
    responsibility:
      "Confirm boarding access and service alerts directly. Leave time to return to the wharf after walking.",
    evidence:
      "Transport for NSW lists the passenger route. EA’s allowance excludes waiting and the return crossing. Check services for the day you travel.",
    duration: "EA suggests 35 minutes for one leg, excluding the wait.",
    participation: "Scheduled ferry passenger.",
    access:
      "Check both directions on the Transport for NSW timetable. Confirm the final departure from Bundeena before leaving Cronulla.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://transportnsw.info/routes/details/cronulla-ferries/bunc/04bun-c",
      sources: [
        {
          title: "Transport for NSW · Cronulla Bundeena Ferry",
          url: "https://transportnsw.info/routes/details/cronulla-ferries/bunc/04bun-c",
          note: "Select a travel date and direction for the current timetable.",
        },
        {
          title: "Sutherland Shire · Getting to Bundeena",
          url: "https://www.sutherlandshireaustralia.com.au/local-towns/bundeena/getting-to-bundeena/",
          note: "Local context for the ferry and road approaches to Bundeena.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Australia",
    countrySlug: "australia",
    regionSlug: "bundeena",
  },
  {
    slug: "bundeena-watch-a-tide-redraw-two-ocean-pools",
    field: "witness",
    title: "Watch a tide redraw two ocean pools",
    place: "Cronulla Ocean Pools",
    summary:
      "Wait for a wave to erase the boundary between the pool and the ocean.",
    kernel:
      "Stay on the dry promenade between the beaches and watch where a wave briefly erases the pool wall. Count a few waves to see whether the same section goes under each time. Notice when the still water inside begins to move.",
    rootedness:
      "Cronulla’s ocean pools hold a geometric edge against an irregular rock shelf.",
    shift:
      "Cronulla’s ocean pools hold a geometric edge against an irregular rock shelf.",
    humanReturn:
      "Stay on the dry promenade between the beaches and watch where a wave briefly erases the pool wall.",
    responsibility: "This is a shore walk without a water entry.",
    evidence:
      "The linked sources describe Cronulla Ocean Pools and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 30 minutes.",
    participation: "Independent visit.",
    access:
      "Check surf warnings and keep off wet rocks. This is a shore walk. If spray is crossing the promenade, stay well back and choose a sheltered route inland.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.nsw.gov.au/visiting-and-exploring-nsw/locations-and-attractions/cronulla-ocean-pools",
      sources: [
        {
          title: "nsw.gov.au · Cronulla Ocean Pools",
          url: "https://www.nsw.gov.au/visiting-and-exploring-nsw/locations-and-attractions/cronulla-ocean-pools",
          note: "Check surf warnings and keep off wet rocks. This is a shore walk without a water entry.",
        },
        {
          title: "visitsutherlandshire.com.au · Cronulla Ocean Pools",
          url: "https://www.visitsutherlandshire.com.au/explore/our-beaches-waterways/ocean-pools-and-netted-baths/",
          note: "Cronulla’s ocean pools hold a geometric edge against an irregular rock shelf.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Australia",
    countrySlug: "australia",
    regionSlug: "bundeena",
  },
  {
    slug: "ticino-walk-out-of-a-lane-into-lake-maggiore-light",
    field: "restore",
    title: "Walk out of a lane into Lake Maggiore light",
    place: "Ascona, Lungolago",
    summary: "A narrow lane ends in a sudden expanse of lake and sky.",
    kernel:
      "Choose a narrow lane opening onto Piazza Giuseppe Motta and watch the view widen in the last few steps. Turn back towards the lane from the water. Notice how small the entrance to the old town now looks against the façades.",
    rootedness:
      "Ascona’s waterfront puts a broad public space directly against the compressed streets of the village.",
    shift:
      "Ascona’s waterfront puts a broad public space directly against the compressed streets of the village.",
    humanReturn:
      "Choose a narrow lane opening onto Piazza Giuseppe Motta and watch the view widen in the last few steps.",
    responsibility: "No café purchase or boat ticket is required.",
    evidence:
      "The linked sources describe Ascona, Lungolago and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Independent visit.",
    access:
      "Use the public promenade in daylight. Start a block inland to get the full effect. Use the lakeside for your return if the lanes are crowded.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.ticino.ch/it/destinazioni/villaggi/ascona",
      sources: [
        {
          title: "ticino.ch · Ascona, Lungolago",
          url: "https://www.ticino.ch/it/destinazioni/villaggi/ascona",
          note: "Use the public promenade in daylight. No café purchase or boat ticket is required.",
        },
        {
          title: "ascona-locarno.com · Ascona, Lungolago",
          url: "https://www.ascona-locarno.com/it/commons/details/Ascona-il-borgo-affacciato-sul-lago/2803",
          note: "Ascona’s waterfront puts a broad public space directly against the compressed streets of the village.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Switzerland",
    countrySlug: "switzerland",
    regionSlug: "ticino",
  },
  {
    slug: "ticino-ride-above-the-roofs-of-locarno",
    field: "move",
    title: "Ride above the roofs of Locarno",
    place: "Madonna del Sasso Locarno funicular",
    summary:
      "Start at lake level and watch the town arrange itself below the carriage.",
    kernel:
      "Look back towards the lake and follow the retreating street grid as the carriage climbs to Orselina. Pick one rooftop as a marker. When it drops out of sight, look for the edge of the old town against the water.",
    rootedness:
      "The funicular connects the lakeside city with the hillside near Madonna del Sasso.",
    shift:
      "The funicular connects the lakeside city with the hillside near Madonna del Sasso.",
    humanReturn:
      "Face the lake and follow the retreating street grid as the carriage climbs to Orselina.",
    responsibility:
      "The ride includes neither sanctuary entry nor the onward cable car.",
    evidence:
      "The linked sources describe Madonna del Sasso Locarno funicular and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Confirm service, maintenance breaks and return fares. Check the uphill and downhill columns separately. Leave time for the walk from the upper station if visiting the sanctuary.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.funicolarelocarno.ch/orari-e-tariffe",
      sources: [
        {
          title: "funicolarelocarno.ch · Madonna del Sasso Locarno funicular",
          url: "https://www.funicolarelocarno.ch/orari-e-tariffe",
          note: "Confirm service, maintenance breaks and return fares. The ride includes neither sanctuary entry nor the onward cable car.",
        },
        {
          title: "ticino.ch · Madonna del Sasso Locarno funicular",
          url: "https://www.ticino.ch/en/service/funicolare-locarno-madonna-del-sasso/f06c8eb5-d1bb-48f4-8fd0-e144dd1f1e6d",
          note: "The funicular connects the lakeside city with the hillside near Madonna del Sasso.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Switzerland",
    countrySlug: "switzerland",
    regionSlug: "ticino",
  },
  {
    slug: "hokkaido-trace-a-herring-catch-from-yard-to-storehouse",
    field: "witness",
    title: "Trace a herring catch from yard to storehouse",
    place: "Former Fukuhara Herring Fishery, Yoichi",
    summary:
      "Follow the path of a catch through the buildings that once made herring a livelihood.",
    kernel:
      "Compare the scale of the work buildings with the rooms where people lived at the Fukuhara fishery.",
    rootedness:
      "Before whisky became a reason to stop in Yoichi, herring shaped the working shoreline.",
    shift:
      "Before whisky became a reason to stop in Yoichi, herring shaped the working shoreline.",
    humanReturn:
      "Compare the scale of the work buildings with the rooms where people lived at the Fukuhara fishery.",
    responsibility:
      "The city announces reopening on 10 April 2027. Verify the start date, Monday closures and holidays.",
    evidence:
      "The linked sources describe Former Fukuhara Herring Fishery, Yoichi and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Closed through 9 April 2027. The town plans to reopen on 10 April. Check Monday and post-holiday closures before arranging the train from Otaru.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.town.yoichi.hokkaido.jp/machi/syoukai/fukuharagyoba.html",
      sources: [
        {
          title:
            "town.yoichi.hokkaido.jp · Former Fukuhara Herring Fishery, Yoichi",
          url: "https://www.town.yoichi.hokkaido.jp/machi/syoukai/fukuharagyoba.html",
          note: "Closed for winter. The city announces reopening on 10 April 2027. Verify the start date, Monday closures and holidays.",
        },
        {
          title:
            "yoichi-kankoukyoukai.com · Former Fukuhara Herring Fishery, Yoichi",
          url: "https://yoichi-kankoukyoukai.com/kankouspot/%E6%97%A7%E4%BD%99%E5%B8%82%E7%A6%8F%E5%8E%9F%E6%BC%81%E5%A0%B4/",
          note: "Before whisky became a reason to stop in Yoichi, herring shaped the working shoreline.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "hokkaido",
  },
  {
    slug: "hokkaido-match-a-market-fish-to-a-rice-bowl",
    field: "taste",
    title: "Match a market fish to a rice bowl",
    place: "Sankaku Ichiba, Otaru",
    summary:
      "Choose breakfast by walking past the fish counters on the way to the kitchen.",
    kernel:
      "Walk the narrow aisle and pick out one ingredient you recognise on a kitchen menu before ordering. Look for the same ingredient on a second menu. Is the difference in the cut, the portion or the way it is cooked?",
    rootedness:
      "Sankaku Market brings fish sellers and breakfast counters together beside Otaru station.",
    shift:
      "Sankaku Market brings fish sellers and breakfast counters together beside Otaru station.",
    humanReturn:
      "Walk the narrow aisle and pick out one ingredient you recognise on a kitchen menu before ordering.",
    responsibility: "Allow time for the onward train.",
    evidence:
      "The linked sources describe Sankaku Ichiba, Otaru and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Order on site.",
    access:
      "Check individual kitchen hours, queues, raw ingredients and allergens. A market stall can be open before breakfast service. The market lists food counters from 7am with individual variations.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://otaru.gr.jp/shop/otarusankakuichiba",
      sources: [
        {
          title: "otaru.gr.jp · Sankaku Ichiba, Otaru",
          url: "https://otaru.gr.jp/shop/otarusankakuichiba",
          note: "Check individual kitchen hours, queues, raw ingredients and allergens. Allow time for the onward train.",
        },
        {
          title: "visit-hokkaido.jp · Sankaku Ichiba, Otaru",
          url: "https://www.visit-hokkaido.jp/en/spot/detail_10111.html",
          note: "Sankaku Market brings fish sellers and breakfast counters together beside Otaru station.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "hokkaido",
  },
  {
    slug: "karuizawa-find-the-separate-threads-of-shiraito-falls",
    field: "nature",
    title: "Find the separate threads of Shiraito Falls",
    place: "Shiraito Falls, Karuizawa",
    summary:
      "Look for the source of a waterfall that seems to start everywhere at once.",
    kernel:
      "Follow the low cliff with your eyes to find where individual streams emerge from the rock. Choose two threads of water and follow them down until they become part of the same pool. Try counting the gaps between them.",
    rootedness:
      "Water appears across the broad face of the forest slope rather than pouring from one high lip.",
    shift:
      "Water appears across the broad face of the forest slope rather than pouring from one high lip.",
    humanReturn:
      "Follow the low cliff with your eyes to find where individual streams emerge from the rock.",
    responsibility: "Expect slippery conditions in winter.",
    evidence:
      "The linked sources describe Shiraito Falls, Karuizawa and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check the bus from Karuizawa, roughly 25 minutes each way, plus the walk. Note the next return departure before leaving the bus stop. Use the Karuizawa timetable for this waterfall.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.town.karuizawa.lg.jp/site/kanko/1193.html",
      sources: [
        {
          title: "town.karuizawa.lg.jp · Shiraito Falls, Karuizawa",
          url: "https://www.town.karuizawa.lg.jp/site/kanko/1193.html",
          note: "Check the bus from Karuizawa, roughly 25 minutes each way, plus the walk. Expect slippery conditions in winter.",
        },
        {
          title: "japan-guide.com · Shiraito Falls, Karuizawa",
          url: "https://www.japan-guide.com/e/e6034.html",
          note: "Water appears across the broad face of the forest slope rather than pouring from one high lip.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "karuizawa",
  },
  {
    slug: "karuizawa-find-the-stillest-corner-of-kumoba-pond",
    field: "restore",
    title: "Find the stillest corner of Kumoba Pond",
    place: "Kumoba Pond, Karuizawa",
    summary:
      "Choose a branch and wait for its reflection to settle back into place.",
    kernel:
      "Walk until the reflection of the trees meets the real trunk without a visible ripple between them. Wait for a breeze and watch which part of the reflected canopy breaks up first. Try the opposite bank if the light is flat.",
    rootedness:
      "The small pond concentrates Karuizawa’s wooded landscape into a walk close to town.",
    shift:
      "The small pond concentrates Karuizawa’s wooded landscape into a walk close to town.",
    humanReturn:
      "Walk until the reflection of the trees meets the real trunk without a visible ripple between them.",
    responsibility:
      "Use public access points and avoid residential drives. Foliage varies by season.",
    evidence:
      "The linked sources describe Kumoba Pond, Karuizawa and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Independent visit.",
    access:
      "Check path conditions and local transport. Use the town’s Kumoba Pond bus directions. Decide whether to complete the circuit after seeing how crowded the path is.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.town.karuizawa.lg.jp/page/2006.html",
      sources: [
        {
          title: "town.karuizawa.lg.jp · Kumoba Pond, Karuizawa",
          url: "https://www.town.karuizawa.lg.jp/page/2006.html",
          note: "Check path conditions and local transport. Use public access points and avoid residential drives. Foliage varies by season.",
        },
        {
          title: "karuizawa.co.jp · Kumoba Pond, Karuizawa",
          url: "https://www.karuizawa.co.jp/topics/2026/10/post-1237.php",
          note: "The small pond concentrates Karuizawa’s wooded landscape into a walk close to town.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "karuizawa",
  },
  {
    slug: "teshima-follow-the-banks-of-karatos-rice-terraces",
    field: "learn",
    title: "Follow the banks of Karato’s rice terraces",
    place: "Karato, Teshima",
    summary: "Trace a single line of water across a hillside of rice fields.",
    kernel:
      "From the roadside trace a narrow bank to the point where one field meets the level below. Find the next bank below it. Notice how the shape of the hillside survives in each narrow strip of cultivated ground.",
    rootedness:
      "The stepped paddies hold water on a slope facing the Inland Sea.",
    shift: "The stepped paddies hold water on a slope facing the Inland Sea.",
    humanReturn:
      "From the roadside trace a narrow bank to the point where one field meets the level below.",
    responsibility: "Never enter fields. Water and colour vary with the crop.",
    evidence:
      "The linked sources describe Karato, Teshima and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 30 minutes.",
    participation: "Independent visit.",
    access:
      "Stay on the public margin and give farm vehicles room. Choose a safe stopping point before looking across the fields. Leave the banks, crops and irrigation channels to the growers.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.my-kagawa.jp/shimatabi/feature/shimatabi/teshima",
      sources: [
        {
          title: "my-kagawa.jp · Karato, Teshima",
          url: "https://www.my-kagawa.jp/shimatabi/feature/shimatabi/teshima",
          note: "Stay on the public margin and give farm vehicles room. Never enter fields. Water and colour vary with the crop.",
        },
        {
          title: "teshima-web.jp · Karato, Teshima",
          url: "https://www.teshima-web.jp/karasu-rice-terraces/",
          note: "The stepped paddies hold water on a slope facing the Inland Sea.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "teshima",
  },
  {
    slug: "teshima-cycle-to-the-first-open-view-from-ieura",
    field: "move",
    title: "Cycle to the first open view from Ieura",
    place: "Ieura, Teshima",
    summary:
      "The distance on the island map tells you very little about the climb ahead.",
    kernel:
      "Start at the port and notice how long the sea disappears behind houses before the road opens again. Choose a turn you will recognise from the other direction. Stop off the road when the harbour comes back into view.",
    rootedness:
      "The island’s short distances conceal substantial climbs between settlements.",
    shift:
      "The island’s short distances conceal substantial climbs between settlements.",
    humanReturn:
      "Start at the port and notice how long the sea disappears behind houses before the road opens again.",
    responsibility:
      "Ask about electric assistance, road conditions and return times. Walk steep sections if necessary.",
    evidence:
      "The linked sources describe Ieura, Teshima and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 75 minutes.",
    participation: "Independent visit.",
    access:
      "Reserve a bike and helmet ahead. Match the rental return to your sailing from Ieura. Check the ferry company directly around holidays and in unsettled weather.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://teshimaespo.com/access/",
      sources: [
        {
          title: "teshimaespo.com · Ieura, Teshima",
          url: "https://teshimaespo.com/access/",
          note: "Reserve a bike and helmet ahead. Ask about electric assistance, road conditions and return times. Walk steep sections if necessary.",
        },
        {
          title: "teshimass.art · Ieura, Teshima",
          url: "https://teshimass.art/en/",
          note: "The island’s short distances conceal substantial climbs between settlements.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "teshima",
  },
  {
    slug: "laguardia-follow-a-painted-figure-across-the-church-portal",
    field: "learn",
    title: "Follow a painted figure across the church portal",
    place: "Santa María de los Reyes, Laguardia",
    summary:
      "Stand under a sheltered doorway and see just how colourful carved stone can be.",
    kernel:
      "With the guide pick one figure in the coloured stonework and follow the story into the next scene.",
    rootedness:
      "The sheltered portal of Santa María de los Reyes preserves colour that outdoor stone often loses.",
    shift:
      "The sheltered portal of Santa María de los Reyes preserves colour that outdoor stone often loses.",
    humanReturn:
      "With the guide pick one figure in the coloured stonework and follow the story into the next scene.",
    responsibility:
      "Book the guided opening through local tourism and confirm language, steps and worship restrictions.",
    evidence:
      "The linked sources describe Santa María de los Reyes, Laguardia and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Join a scheduled visit or session.",
    access:
      "Reserve a guided visit with the Laguardia tourist office. The portal is inside the church. Allow about half an hour for the tour and confirm language and service times.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://alavaturismo.eus/es/iglesia-santa-maria-de-los-reyes",
      sources: [
        {
          title: "alavaturismo.eus · Santa María de los Reyes, Laguardia",
          url: "https://alavaturismo.eus/es/iglesia-santa-maria-de-los-reyes",
          note: "Book the guided opening through local tourism and confirm language, steps and worship restrictions.",
        },
        {
          title: "turismo.euskadi.eus · Santa María de los Reyes, Laguardia",
          url: "https://turismo.euskadi.eus/es/patrimonio-cultural/iglesia-de-santa-maria-de-los-reyes/webtur00-content/es/",
          note: "The sheltered portal of Santa María de los Reyes preserves colour that outdoor stone often loses.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Spain",
    countrySlug: "spain",
    regionSlug: "laguardia",
  },
  {
    slug: "laguardia-find-the-street-between-two-foundations-at-la-hoya",
    field: "witness",
    title: "Find the street between two foundations at La Hoya",
    place: "La Hoya, Laguardia",
    summary: "Walk between two foundations to find the street they once faced.",
    kernel:
      "Look for the interruption in a house wall that marks the way into a shared lane. Trace the outline of one room from the visitor path. How many times would someone have turned to get from there to the next home?",
    rootedness:
      "The settlement below Laguardia preserves a street plan from before Roman rule.",
    shift:
      "The settlement below Laguardia preserves a street plan from before Roman rule.",
    humanReturn:
      "Look for the interruption in a house wall that marks the way into a shared lane.",
    responsibility:
      "Recheck holidays and site conditions. Stay on the marked route.",
    evidence:
      "The linked sources describe La Hoya, Laguardia and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "The listed window is Thursday through Sunday from 11am to 2pm. Plan around the short morning session. Confirm the archaeological site itself is open before leaving the centre of Laguardia.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://web.araba.eus/es/patrimonio-arqueologico/yacimientos/la-hoya",
      sources: [
        {
          title: "web.araba.eus · La Hoya, Laguardia",
          url: "https://web.araba.eus/es/patrimonio-arqueologico/yacimientos/la-hoya",
          note: "The listed window is Thursday through Sunday from 11am to 2pm. Recheck holidays and site conditions. Stay on the marked route.",
        },
        {
          title: "euskadi.eus · La Hoya, Laguardia",
          url: "https://www.euskadi.eus/gobierno-vasco/-/es/patrimonio-cultural/recinto-arqueologico-de-la-hoya/",
          note: "The settlement below Laguardia preserves a street plan from before Roman rule.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Spain",
    countrySlug: "spain",
    regionSlug: "laguardia",
  },
  {
    slug: "humlebaek-compare-a-dutch-sky-with-a-danish-one",
    field: "learn",
    title: "Compare a Dutch sky with a Danish one",
    place: "Nivaagaards Malerisamling, Nivå",
    summary:
      "Look at the light in a painted landscape before stepping back into the Danish countryside.",
    kernel:
      "Choose two available landscapes and compare the amount of canvas given to sky and water. Follow the horizon through both paintings. Which painter gives a small strip of land the greater visual weight?",
    rootedness:
      "Nivaagaard places older European painting in a collection that also brings Danish artists into view.",
    shift:
      "Nivaagaard places older European painting in a collection that also brings Danish artists into view.",
    humanReturn:
      "Choose two available landscapes and compare the amount of canvas given to sky and water.",
    responsibility: "Closed Monday. Individual pictures can be on loan.",
    evidence:
      "The linked sources describe Nivaagaards Malerisamling, Nivå and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check the current hang and exhibition ticket. The museum normally closes on Mondays. Ask for the collection rooms first if you are choosing between exhibitions.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://nivaagaard.dk/praktisk-info/",
      sources: [
        {
          title: "nivaagaard.dk · Nivaagaards Malerisamling, Nivå",
          url: "https://nivaagaard.dk/praktisk-info/",
          note: "Check the current hang and exhibition ticket. Closed Monday. Individual pictures can be on loan.",
        },
        {
          title: "nivaagaard.dk · Nivaagaards Malerisamling, Nivå",
          url: "https://nivaagaard.dk/samlingen/",
          note: "Nivaagaard places older European painting in a collection that also brings Danish artists into view.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Denmark",
    countrySlug: "denmark",
    regionSlug: "humlebaek",
  },
  {
    slug: "humlebaek-walk-from-fishermens-houses-to-the-sound",
    field: "witness",
    title: "Walk from fishermen’s houses to the Sound",
    place: "Sletten Havn, Humlebæk",
    summary:
      "Take the harbour at the pace of someone checking a line tied to a boat.",
    kernel:
      "Follow the public waterfront out from the small houses and look back across the harbour entrance. Look for the line where masts give way to chimneys. How much of the village can you see from the water’s edge?",
    rootedness:
      "Sletten keeps the scale of a fishing settlement on the same coast as Louisiana’s galleries.",
    shift:
      "Sletten keeps the scale of a fishing settlement on the same coast as Louisiana’s galleries.",
    humanReturn:
      "Follow the public waterfront out from the small houses and look back across the harbour entrance.",
    responsibility: "Leave working quays, vessels and private gardens alone.",
    evidence:
      "The linked sources describe Sletten Havn, Humlebæk and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Independent visit.",
    access:
      "Visit during daylight in settled weather. Use the public harbour paths. Keep off private stages and leave the working edge free when boats come in.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.visitnorthzealand.com/north-zealand/explore/sletten-harbour-experience-the-maritime-atmosphere-gdk621012",
      sources: [
        {
          title: "visitnorthzealand.com · Sletten Havn, Humlebæk",
          url: "https://www.visitnorthzealand.com/north-zealand/explore/sletten-harbour-experience-the-maritime-atmosphere-gdk621012",
          note: "Visit during daylight in settled weather. Leave working quays, vessels and private gardens alone.",
        },
        {
          title: "havneguide.dk · Sletten Havn, Humlebæk",
          url: "https://www.havneguide.dk/en/havn/sletten-havn",
          note: "Sletten keeps the scale of a fishing settlement on the same coast as Louisiana’s galleries.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Denmark",
    countrySlug: "denmark",
    regionSlug: "humlebaek",
  },
  {
    slug: "papenburg-read-a-shipbuilding-town-from-its-canal-bridges",
    field: "witness",
    title: "Read a shipbuilding town from its canal bridges",
    place: "Hauptkanal, Papenburg",
    summary:
      "Start with a boat small enough to sit in the town centre before heading to the shipyard.",
    kernel:
      "Pause at successive crossings and compare the shapes of the vessels moored along the Hauptkanal. Choose two bows and look at the waterline beneath each. Which looks better suited to turning in confined water?",
    rootedness:
      "Papenburg’s centre preserves an older scale of shipping than the liners assembled in today’s yard.",
    shift:
      "Papenburg’s centre preserves an older scale of shipping than the liners assembled in today’s yard.",
    humanReturn:
      "Pause at successive crossings and compare the shapes of the vessels moored along the Hauptkanal.",
    responsibility: "The walk includes no boarding.",
    evidence:
      "The linked sources describe Hauptkanal, Papenburg and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Independent visit.",
    access:
      "Use public banks and check bridge works. Begin near a canal crossing in the centre. Seeing the ships from the bank requires no access to the vessels.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://pages.et4.de/de/papenburg/streaming/detail/POI/p_100030607/innenstadt-papenburg",
      sources: [
        {
          title: "pages.et4.de · Hauptkanal, Papenburg",
          url: "https://pages.et4.de/de/papenburg/streaming/detail/POI/p_100030607/innenstadt-papenburg",
          note: "Use public banks and check bridge works. The walk includes no boarding.",
        },
        {
          title: "landesgartenschau-papenburg.de · Hauptkanal, Papenburg",
          url: "https://www.landesgartenschau-papenburg.de/sehenswertes-papenburg.html",
          note: "Papenburg’s centre preserves an older scale of shipping than the liners assembled in today’s yard.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "papenburg",
  },
  {
    slug: "papenburg-turn-a-corner-in-the-clipped-garden-of-altenkamp",
    field: "restore",
    title: "Turn a corner in the clipped garden of Altenkamp",
    place: "Gut Altenkamp, Aschendorf",
    summary: "Find a doorway in a wall made entirely of leaves.",
    kernel:
      "Follow a straight garden axis to its end and then turn alongside the tightly cut hedge. Look back through the opening. The house that occupied the centre of the view a moment ago can disappear behind a single corner.",
    rootedness:
      "The formal grounds at Aschendorf use living walls to divide open land into rooms.",
    shift:
      "The formal grounds at Aschendorf use living walls to divide open land into rooms.",
    humanReturn:
      "Follow a straight garden axis to its end and then turn alongside the tightly cut hedge.",
    responsibility:
      "Confirm gate times. The house and exhibitions are separate.",
    evidence:
      "The linked sources describe Gut Altenkamp, Aschendorf and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Independent visit.",
    access:
      "The regional guide lists free garden access. Check seasonal access in Aschendorf before travelling from Papenburg. The house and its exhibitions have separate arrangements.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.emsland.com/poi/gartenanlage-gut-altenkamp",
      sources: [
        {
          title: "emsland.com · Gut Altenkamp, Aschendorf",
          url: "https://www.emsland.com/poi/gartenanlage-gut-altenkamp",
          note: "The regional guide lists free garden access. Confirm gate times. The house and exhibitions are separate.",
        },
        {
          title: "papenburg.de · Gut Altenkamp, Aschendorf",
          url: "https://www.papenburg.de/gut-altenkamp",
          note: "The formal grounds at Aschendorf use living walls to divide open land into rooms.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "papenburg",
  },
  {
    slug: "dearborn-follow-a-family-possession-across-an-ocean",
    field: "witness",
    title: "Follow a family possession across an ocean",
    place: "Arab American National Museum, Dearborn",
    summary:
      "Let an ordinary family object introduce a much larger migration story.",
    kernel:
      "Pick an object carried by a family and read what it was used for after arrival. Look for the first place name on the label and the last. What part of that journey could you have guessed from the object alone?",
    rootedness:
      "Dearborn’s Arab American National Museum gives the history of migration the scale of household objects.",
    shift:
      "Dearborn’s Arab American National Museum gives the history of migration the scale of household objects.",
    humanReturn:
      "Pick an object carried by a family and read what it was used for after arrival.",
    responsibility: "Group tours need separate booking.",
    evidence:
      "The linked sources describe Arab American National Museum, Dearborn and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 75 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check regular Wednesday to Sunday admission and current displays. Confirm which collection galleries are open in Dearborn. Give yourself time to read the personal accounts alongside the objects.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://arabamericanmuseum.org/visit/",
      sources: [
        {
          title:
            "arabamericanmuseum.org · Arab American National Museum, Dearborn",
          url: "https://arabamericanmuseum.org/visit/",
          note: "Check regular Wednesday to Sunday admission and current displays. Group tours need separate booking.",
        },
        {
          title:
            "arabamericanmuseum.org · Arab American National Museum, Dearborn",
          url: "https://arabamericanmuseum.org/tours/",
          note: "Dearborn’s Arab American National Museum gives the history of migration the scale of household objects.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "dearborn",
  },
  {
    slug: "dearborn-find-the-river-behind-fords-private-power-supply",
    field: "witness",
    title: "Find the river behind Ford’s private power supply",
    place: "Fair Lane, Dearborn",
    summary: "Follow the water through the grounds of Henry Ford’s home.",
    kernel:
      "Follow an open estate path towards the Rouge and look for the relationship between water level and powerhouse. Look for a point where the river changes height. Imagine choosing a position for machinery that had to draw energy from that change.",
    rootedness:
      "At Fair Lane, Henry Ford applied engineering to the energy needs of his home.",
    shift:
      "At Fair Lane, Henry Ford applied engineering to the energy needs of his home.",
    humanReturn:
      "Follow an open estate path towards the Rouge and look for the relationship between water level and powerhouse.",
    responsibility:
      "House, garage and powerhouse interiors are excluded during restoration.",
    evidence:
      "The linked sources describe Fair Lane, Dearborn and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Independent visit.",
    access:
      "Check free grounds access and river conditions. Use the indicated estate entrance. Access to the paths gives you an exterior view even when the house is unavailable.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://henryfordfairlane.org/visitus",
      sources: [
        {
          title: "henryfordfairlane.org · Fair Lane, Dearborn",
          url: "https://henryfordfairlane.org/visitus",
          note: "Check free grounds access and river conditions. House, garage and powerhouse interiors are excluded during restoration.",
        },
        {
          title: "thehenryford.org · Fair Lane, Dearborn",
          url: "https://www.thehenryford.org/collections/explore/artifact/126412",
          note: "At Fair Lane, Henry Ford applied engineering to the energy needs of his home.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "dearborn",
  },
  {
    slug: "san-martin-tilcajete-read-a-woven-belt-from-its-edges",
    field: "learn",
    title: "Read a woven belt from its edges",
    place: "Santo Tomás Jalieza, Oaxaca",
    summary:
      "Follow the narrow edge of a woven belt back to the hands that made it.",
    kernel:
      "Compare the edges of two belts and ask a seller how the pattern changes where the weaver turns. Trace a single coloured thread with your eyes to the end of one repeat. Ask how many passes it takes to bring that colour back.",
    rootedness:
      "Santo Tomás Jalieza is a place to see the narrow, densely patterned work associated with backstrap looms.",
    shift:
      "Santo Tomás Jalieza is a place to see the narrow, densely patterned work associated with backstrap looms.",
    humanReturn:
      "Compare the edges of two belts and ask a seller how the pattern changes where the weaver turns.",
    responsibility:
      "A sale does not include instruction, portraits or access to a home workshop. Ask before handling.",
    evidence:
      "The linked sources describe Santo Tomás Jalieza, Oaxaca and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Independent visit.",
    access:
      "Use public market hours. Arrange a return from the village. Ask before handling a belt or taking a photograph and agree the price directly with its maker.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.oaxaca.travel/index.php/es/all-destinations-es/santo-tomas-jalieza",
      sources: [
        {
          title: "oaxaca.travel · Santo Tomás Jalieza, Oaxaca",
          url: "https://www.oaxaca.travel/index.php/es/all-destinations-es/santo-tomas-jalieza",
          note: "Use public market hours. A sale does not include instruction, portraits or access to a home workshop. Ask before handling.",
        },
        {
          title: "gob.mx · Santo Tomás Jalieza, Oaxaca",
          url: "https://www.gob.mx/inpi/articulos/conoce-la-belleza-tejida-de-jalieza-oaxaca?idiom=es",
          note: "Santo Tomás Jalieza is a place to see the narrow, densely patterned work associated with backstrap looms.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Mexico",
    countrySlug: "mexico",
    regionSlug: "san-martin-tilcajete",
  },
  {
    slug: "san-martin-tilcajete-find-a-matte-line-on-black-clay",
    field: "witness",
    title: "Find a matte line on black clay",
    place: "Museo Estatal de Arte Popular, San Bartolo Coyotepec",
    summary:
      "A potter can draw a line on black clay without changing its colour.",
    kernel:
      "Move around an available vessel and look for the point where a polished surface stops catching the light. Watch the reflected line travel around the pot as you shift your weight. Look for an incised area that breaks the reflection.",
    rootedness:
      "In San Bartolo Coyotepec a potter can build a pattern from contrasting finishes on the same clay.",
    shift:
      "In San Bartolo Coyotepec a potter can build a pattern from contrasting finishes on the same clay.",
    humanReturn:
      "Move around an available vessel and look for the point where a polished surface stops catching the light.",
    responsibility:
      "The pictured vessels illustrate the craft, not a guaranteed display.",
    evidence:
      "The linked sources describe Museo Estatal de Arte Popular, San Bartolo Coyotepec and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 50 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Confirm MEAPO exhibition dates and the presence of barro negro. Ask about the specific pottery on display. A museum visit and an invitation to watch work in a private studio are separate things.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://mexicoescultura.com/recinto/66761/museo-estatal-de-arte-contemporaneo-de-oaxaca-meapo-.html",
      sources: [
        {
          title:
            "mexicoescultura.com · Museo Estatal de Arte Popular, San Bartolo Coyotepec",
          url: "https://mexicoescultura.com/recinto/66761/museo-estatal-de-arte-contemporaneo-de-oaxaca-meapo-.html",
          note: "Confirm MEAPO exhibition dates and the presence of barro negro. The pictured vessels illustrate the craft, not a guaranteed display.",
        },
        {
          title:
            "oaxaca.travel · Museo Estatal de Arte Popular, San Bartolo Coyotepec",
          url: "https://oaxaca.travel/index.php/es/all-destinations-es/san-bartolo-coyotepec",
          note: "In San Bartolo Coyotepec a potter can build a pattern from contrasting finishes on the same clay.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Mexico",
    countrySlug: "mexico",
    regionSlug: "san-martin-tilcajete",
  },
  {
    slug: "poitiers-look-down-into-an-early-baptismal-basin",
    field: "witness",
    title: "Look down into an early baptismal basin",
    place: "Baptistère Saint-Jean, Poitiers",
    summary:
      "Look down into the floor for the strongest clue to how this building was used.",
    kernel:
      "Walk the permitted perimeter and compare the depth of the basin with the later fittings around it. Find the point where someone would have stepped down into the water. Imagine how the room worked when the basin was in use.",
    rootedness:
      "The surviving pool at Saint-Jean records a form of baptism that required room for immersion.",
    shift:
      "The surviving pool at Saint-Jean records a form of baptism that required room for immersion.",
    humanReturn:
      "Walk the permitted perimeter and compare the depth of the basin with the later fittings around it.",
    responsibility: "Confirm holiday opening and accessible entry.",
    evidence:
      "The linked sources describe Baptistère Saint-Jean, Poitiers and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check the limited winter window, listed as 2pm to 4pm. From October to April the regular window runs Tuesday to Sunday. Make this the first afternoon stop in Poitiers.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.visitpoitiers.fr/decouvrir/les-incontournables/baptistere-saint-jean/",
      sources: [
        {
          title: "visitpoitiers.fr · Baptistère Saint-Jean, Poitiers",
          url: "https://www.visitpoitiers.fr/decouvrir/les-incontournables/baptistere-saint-jean/",
          note: "Check the limited winter window, listed as 2pm to 4pm. Confirm holiday opening and accessible entry.",
        },
        {
          title: "grandpoitiers.fr · Baptistère Saint-Jean, Poitiers",
          url: "https://www.grandpoitiers.fr/information-transversale/annuaire-des-equipements/baptistere-saint-jean-1-49704",
          note: "The surviving pool at Saint-Jean records a form of baptism that required room for immersion.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "poitiers",
  },
  {
    slug: "poitiers-stand-opposite-three-monumental-fireplaces",
    field: "witness",
    title: "Stand opposite three monumental fireplaces",
    place: "Palais de Poitiers",
    summary:
      "Count the fireplaces at one end of the hall before looking back at its full length.",
    kernel:
      "Look from the hearths up to the timber roof and count the bays across the hall. Try counting again from the opposite end. Notice how the fireplaces divide a space that feels almost continuous under the roof.",
    rootedness:
      "The scale of the former palace at Poitiers becomes clear when three separate fires share one end wall.",
    shift:
      "The scale of the former palace at Poitiers becomes clear when three separate fires share one end wall.",
    humanReturn:
      "Look from the hearths up to the timber roof and count the bays across the hall.",
    responsibility:
      "Events can close the hall and towers require separate arrangements.",
    evidence:
      "The linked sources describe Palais de Poitiers and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Independent visit.",
    access:
      "Confirm public access to the Salle des pas perdus. Events can change the public route. Ask specifically about the great hall before arranging a visit around the other palace spaces.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.grandpoitiers.fr/information-transversale/annuaire-des-equipements/le-palais-26-50343",
      sources: [
        {
          title: "grandpoitiers.fr · Palais de Poitiers",
          url: "https://www.grandpoitiers.fr/information-transversale/annuaire-des-equipements/le-palais-26-50343",
          note: "Confirm public access to the Salle des pas perdus. Events can close the hall and towers require separate arrangements.",
        },
        {
          title: "visitpoitiers.fr · Palais de Poitiers",
          url: "https://www.visitpoitiers.fr/patrimoine-culturel/le-palais/",
          note: "The scale of the former palace at Poitiers becomes clear when three separate fires share one end wall.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "poitiers",
  },
  {
    slug: "vezac-climb-out-of-the-old-port-of-beynac",
    field: "witness",
    title: "Climb out of the old port of Beynac",
    place: "Beynac-et-Cazenac, Dordogne",
    summary:
      "Climb just far enough to see how the village fitted itself between river and cliff.",
    kernel:
      "Follow the stone lanes uphill and look back each time a gap opens between the roofs. Stop where you first see the broad bend in the Dordogne. Compare it with the view before the last turn uphill.",
    rootedness:
      "The route from the river to the upper village reveals the vertical organisation of trade along the Dordogne.",
    shift:
      "The route from the river to the upper village reveals the vertical organisation of trade along the Dordogne.",
    humanReturn:
      "Follow the stone lanes uphill and look back each time a gap opens between the roofs.",
    responsibility: "Steep cobbles become slippery. Castle entry is separate.",
    evidence:
      "The linked sources describe Beynac-et-Cazenac, Dordogne and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Independent visit.",
    access:
      "Allow roughly 20 minutes uphill and time to descend. Wear shoes suited to steep stone lanes. Leave extra time after rain and check separate castle admission if continuing inside.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.dordognetourisme.com/beynac-et-cazenac/",
      sources: [
        {
          title: "dordognetourisme.com · Beynac-et-Cazenac, Dordogne",
          url: "https://www.dordognetourisme.com/beynac-et-cazenac/",
          note: "Allow roughly 20 minutes uphill and time to descend. Steep cobbles become slippery. Castle entry is separate.",
        },
        {
          title: "dordogne-perigord-tourisme.fr · Beynac-et-Cazenac, Dordogne",
          url: "https://www.dordogne-perigord-tourisme.fr/sinspirer/une-destination-aux-multiples-facettes/mille-et-un-chateaux/plus-beaux-chateaux-perigord-noir/chateau-beynac-epopee-perigord-noir/",
          note: "The route from the river to the upper village reveals the vertical organisation of trade along the Dordogne.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "vezac",
  },
  {
    slug: "vezac-look-up-at-la-roque-gageac-from-a-gabare",
    field: "learn",
    title: "Look up at La Roque-Gageac from a gabare",
    place: "Gabares de La Roque-Gageac",
    summary:
      "See how little water a boat needed to carry goods along the Dordogne.",
    kernel:
      "Watch from the low deck as the houses narrow to a strip between cliff and river. Choose one roof and follow it until the river bends. Which part of the village is hidden first on the return?",
    rootedness:
      "The shape of the excursion boat recalls the shallow vessels that carried goods on the Dordogne.",
    shift:
      "The shape of the excursion boat recalls the shallow vessels that carried goods on the Dordogne.",
    humanReturn:
      "Watch from the low deck as the houses narrow to a strip between cliff and river.",
    responsibility:
      "The published 2027 season runs from late March to late October.",
    evidence:
      "The linked sources describe Gabares de La Roque-Gageac and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 50 minutes.",
    participation: "Join a scheduled visit or session.",
    access:
      "Confirm the 50-minute circuit, boarding, language and water level. Check which departure you are buying. Longer trips also operate, so allow for the full advertised circuit before planning another stop.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://gabarres.com/tarifs-infos-pratiques-gabares-roque-gageac/",
      sources: [
        {
          title: "gabarres.com · Gabares de La Roque-Gageac",
          url: "https://gabarres.com/tarifs-infos-pratiques-gabares-roque-gageac/",
          note: "Confirm the 50-minute circuit, boarding, language and water level. The published 2027 season runs from late March to late October.",
        },
        {
          title: "dordogne-perigord-tourisme.fr · Gabares de La Roque-Gageac",
          url: "https://www.dordogne-perigord-tourisme.fr/offres/boucle-des-gabarres-la-roque-gageac-fr-5917317/",
          note: "The shape of the excursion boat recalls the shallow vessels that carried goods on the Dordogne.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "vezac",
  },
  {
    slug: "otways-descend-through-tree-ferns-to-beauchamp-falls",
    field: "nature",
    title: "Descend through tree ferns to Beauchamp Falls",
    place: "Beauchamp Falls, Otways",
    summary:
      "On the descent to the falls, pause when the tops of the ferns are level with your eyes.",
    kernel:
      "Listen for the drop before the track opens onto white water. At the viewpoint, follow the water from the lip down to where it breaks against the rock. Listen again on the climb back through the ferns.",
    rootedness:
      "The walk down puts the crowns of tree ferns at eye level before you pass beneath them.",
    shift:
      "The walk down puts the crowns of tree ferns at eye level before you pass beneath them.",
    humanReturn: "Listen for the drop before the track opens onto white water.",
    responsibility: "Save energy for wet steps on the return climb.",
    evidence:
      "The linked sources describe Beauchamp Falls, Otways and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 90 minutes.",
    participation: "Independent visit.",
    access:
      "Check track closures and forest roads. The three-kilometre return walk starts by the campground picnic area. Allow about an hour of walking plus stops, and check Otways road alerts before driving in.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://visitgreatoceanroad.org.au/attractions/beauchamp-falls/",
      sources: [
        {
          title: "visitgreatoceanroad.org.au · Beauchamp Falls, Otways",
          url: "https://visitgreatoceanroad.org.au/attractions/beauchamp-falls/",
          note: "Check track closures and forest roads. Save energy for wet steps on the return climb.",
        },
        {
          title: "spiritoftasmania.com.au · Beauchamp Falls, Otways",
          url: "https://www.spiritoftasmania.com.au/things-to-do/beauchamp-falls/",
          note: "The walk down puts the crowns of tree ferns at eye level before you pass beneath them.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Australia",
    countrySlug: "australia",
    regionSlug: "otways",
  },
  {
    slug: "otways-walk-between-the-redwoods-at-beech-forest",
    field: "restore",
    title: "Walk between the redwoods at Beech Forest",
    place: "The Redwoods, Beech Forest",
    summary:
      "Look down the gaps between trunks for the signature of a planted forest.",
    kernel:
      "Look along one straight row, then turn towards the ferns. Try counting the spaces between the trunks before the light closes them up. From the path, compare that regular spacing with the way the understorey spreads.",
    rootedness:
      "The regular spacing gives away a planted forest inside the Otways.",
    shift: "The regular spacing gives away a planted forest inside the Otways.",
    humanReturn: "Look along one straight row, then turn towards the ferns.",
    responsibility: "Keep to paths and leave the roots uncovered.",
    evidence:
      "The linked sources describe The Redwoods, Beech Forest and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Independent visit.",
    access:
      "Check forest road access. Look for the Redwoods near Beech Forest in the Otways. Keep to established tracks and avoid walking over roots to line up a photograph.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://visitgreatoceanroad.org.au/visitotways/local-attractions/the-redwoods/",
      sources: [
        {
          title: "visitgreatoceanroad.org.au · The Redwoods, Beech Forest",
          url: "https://visitgreatoceanroad.org.au/visitotways/local-attractions/the-redwoods/",
          note: "Check forest road access. Keep to paths and leave the roots uncovered.",
        },
        {
          title: "colacotway.vic.gov.au · The Redwoods, Beech Forest",
          url: "https://www.colacotway.vic.gov.au/Parks-Recreation/The-Redwoods",
          note: "The regular spacing gives away a planted forest inside the Otways.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Australia",
    countrySlug: "australia",
    regionSlug: "otways",
  },
  {
    slug: "shimamoto-descend-from-a-hillside-villa-into-andos-gallery",
    field: "witness",
    title: "Descend from a hillside villa into Ando’s gallery",
    place: "Asahi Group Oyamazaki Villa Museum of Art",
    summary:
      "Follow a change in daylight from an old hillside villa into a modern gallery.",
    kernel:
      "Follow the change from timber and garden views to enclosed concrete. Turn at the point where the outside view disappears. Look for the next place daylight reaches the route and notice how it has changed direction.",
    rootedness:
      "At Oyamazaki the extension changes the way daylight reaches the art.",
    shift:
      "At Oyamazaki the extension changes the way daylight reaches the art.",
    humanReturn:
      "Follow the change from timber and garden views to enclosed concrete.",
    responsibility: "Check the calendar and arrive before last entry at 4pm.",
    evidence:
      "The linked sources describe Asahi Group Oyamazaki Villa Museum of Art and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 75 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Usually closed Mondays. Check exhibition changeovers and holiday exceptions before making the uphill trip. Allow time to return to the station before a booked Yamazaki visit.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.town.oyamazaki.kyoto.jp/kanko/kankospot/2515.html",
      sources: [
        {
          title:
            "town.oyamazaki.kyoto.jp · Asahi Group Oyamazaki Villa Museum of Art",
          url: "https://www.town.oyamazaki.kyoto.jp/kanko/kankospot/2515.html",
          note: "Usually closed Mondays. Check the calendar and arrive before last entry at 4pm.",
        },
        {
          title: "kyototourism.org · Asahi Group Oyamazaki Villa Museum of Art",
          url: "https://www.kyototourism.org/en/sightseeing/562/",
          note: "At Oyamazaki the extension changes the way daylight reaches the art.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "shimamoto",
  },
  {
    slug: "shimamoto-watch-the-queue-for-water-at-minase-jingu",
    field: "witness",
    title: "Watch the queue for water at Minase Jingū",
    place: "Minase Jingū, Shimamoto",
    summary:
      "A water stop for the neighbourhood is part of the life of this shrine.",
    kernel: "Notice the containers people bring to the spring.",
    rootedness: "The shrine forecourt doubles as a neighbourhood water stop.",
    shift: "The shrine forecourt doubles as a neighbourhood water stop.",
    humanReturn: "Notice the containers people bring to the spring.",
    responsibility: "Drinking quality is unverified.",
    evidence:
      "The linked sources describe Minase Jingū, Shimamoto and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 30 minutes.",
    participation: "Independent visit.",
    access: "Follow shrine rules and keep the queue clear.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.town.shimamoto.lg.jp/site/kankou/1423.html",
      sources: [
        {
          title: "town.shimamoto.lg.jp · Minase Jingū, Shimamoto",
          url: "https://www.town.shimamoto.lg.jp/site/kankou/1423.html",
          note: "Follow shrine rules and keep the queue clear. Drinking quality is unverified.",
        },
        {
          title: "minasejingu.jp · Minase Jingū, Shimamoto",
          url: "https://minasejingu.jp/info.html",
          note: "The shrine forecourt doubles as a neighbourhood water stop.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "shimamoto",
  },
  {
    slug: "otake-cross-the-wooden-arches-of-kintai-bridge",
    field: "move",
    title: "Cross the wooden arches of Kintai Bridge",
    place: "Kintai Bridge, Iwakuni",
    summary:
      "The bridge looks like a wave from the riverbank. Cross it to feel where each arch begins.",
    kernel: "Feel the tread change on the steeper spans.",
    rootedness:
      "The profile that looks like a continuous wave from the riverbank breaks into distinct climbs on foot.",
    shift:
      "The profile that looks like a continuous wave from the riverbank breaks into distinct climbs on foot.",
    humanReturn: "Feel the tread change on the steeper spans.",
    responsibility: "Expect steps on the arches in Iwakuni.",
    evidence:
      "The linked sources describe Kintai Bridge, Iwakuni and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Visit during public opening hours.",
    access: "Check crossing fees and weather restrictions.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://kintaikyo.iwakuni-city.net/en/summary.html",
      sources: [
        {
          title: "kintaikyo.iwakuni-city.net · Kintai Bridge, Iwakuni",
          url: "https://kintaikyo.iwakuni-city.net/en/summary.html",
          note: "Check crossing fees and weather restrictions. Expect steps on the arches in Iwakuni.",
        },
        {
          title: "japan.travel · Kintai Bridge, Iwakuni",
          url: "https://www.japan.travel/en/spot/2191/",
          note: "The profile that looks like a continuous wave from the riverbank breaks into distinct climbs on foot.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "otake",
  },
  {
    slug: "otake-follow-the-long-gate-of-the-kagawa-residence",
    field: "witness",
    title: "Follow the long gate of the Kagawa residence",
    place: "Kagawa-ke Nagayamon, Iwakuni",
    summary: "How much of a household could you run from a gate?",
    kernel:
      "Stand to one side to see how far the roof runs beyond the opening. Follow the eaves with your eyes from the gate to the far corner. Try to fit the whole length into a single view from across the path.",
    rootedness:
      "In Iwakuni the gatehouse forms a substantial stretch of the boundary itself.",
    shift:
      "In Iwakuni the gatehouse forms a substantial stretch of the boundary itself.",
    humanReturn:
      "Stand to one side to see how far the roof runs beyond the opening.",
    responsibility: "The house is outside this visit.",
    evidence:
      "The linked sources describe Kagawa-ke Nagayamon, Iwakuni and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 25 minutes.",
    participation: "Independent visit.",
    access:
      "View from public paths in Kikkō Park. Combine the exterior with the park side of Kintai Bridge. Look up bus times to Iwakuni station before leaving the river.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://dive-hiroshima.com/en/explore/2387/",
      sources: [
        {
          title: "dive-hiroshima.com · Kagawa-ke Nagayamon, Iwakuni",
          url: "https://dive-hiroshima.com/en/explore/2387/",
          note: "View from public paths in Kikkō Park. The house is outside this visit.",
        },
        {
          title: "japan-guide.com · Kagawa-ke Nagayamon, Iwakuni",
          url: "https://www.japan-guide.com/e/e6179.html",
          note: "In Iwakuni the gatehouse forms a substantial stretch of the boundary itself.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "otake",
  },
  {
    slug: "fabriano-look-closely-at-fabrianos-painted-surfaces",
    field: "learn",
    title: "Look closely at Fabriano’s painted surfaces",
    place: "Pinacoteca civica Bruno Molajoli",
    summary:
      "Start with a painter from Fabriano and see how near you are to the places that shaped the work.",
    kernel: "Compare a painted edge with the fibres of handmade paper.",
    rootedness:
      "The Pinacoteca puts the town’s painters within walking distance of its papermaking workshops.",
    shift:
      "The Pinacoteca puts the town’s painters within walking distance of its papermaking workshops.",
    humanReturn: "Compare a painted edge with the fibres of handmade paper.",
    responsibility:
      "Check current rooms and admission at the Pinacoteca Bruno Molajoli.",
    evidence:
      "The linked sources describe Pinacoteca civica Bruno Molajoli and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Visit the gallery on Piazza del Comune Tuesday to Sunday, 10am to 1pm or 3pm to 6pm. Check exceptions before leaving the paper museum.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.pinacotecafabriano.it/it/orari_e_prezzi.html",
      sources: [
        {
          title: "pinacotecafabriano.it · Pinacoteca civica Bruno Molajoli",
          url: "https://www.pinacotecafabriano.it/it/orari_e_prezzi.html",
          note: "Check current rooms and admission at the Pinacoteca Bruno Molajoli.",
        },
        {
          title: "comune.fabriano.an.it · Pinacoteca civica Bruno Molajoli",
          url: "https://comune.fabriano.an.it/vivere-il-comune/luoghi/pinacoteca-civica-bruno-molajoli/",
          note: "The Pinacoteca puts the town’s painters within walking distance of its papermaking workshops.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "fabriano",
  },
  {
    slug: "fabriano-frame-fabrianos-fountain-inside-a-palace-arch",
    field: "witness",
    title: "Frame Fabriano’s fountain inside a palace arch",
    place: "Piazza del Comune, Fabriano",
    summary:
      "In Fabriano, the quickest way to understand the palace is to walk straight through it.",
    kernel:
      "Walk around the Sturinalto fountain until the arch frames the next street. Move a few steps to one side and see what replaces the street inside the arch. Use the rim of the fountain to mark where you stood.",
    rootedness: "The palace leaves a route through the middle of the square.",
    shift: "The palace leaves a route through the middle of the square.",
    humanReturn:
      "Walk around the Sturinalto fountain until the arch frames the next street.",
    responsibility: "No palace entry is needed.",
    evidence:
      "The linked sources describe Piazza del Comune, Fabriano and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 25 minutes.",
    participation: "Independent visit.",
    access:
      "Stay on open public passages. Approach the square on foot from central Fabriano. Leave the route through the arch clear while you look back towards the fountain.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.italia.it/it/marche/ancona/fabriano",
      sources: [
        {
          title: "italia.it · Piazza del Comune, Fabriano",
          url: "https://www.italia.it/it/marche/ancona/fabriano",
          note: "Stay on open public passages. No palace entry is needed.",
        },
        {
          title: "comune.fabriano.an.it · Piazza del Comune, Fabriano",
          url: "https://comune.fabriano.an.it/vivere-il-comune/luoghi/palazzo-del-podesta/",
          note: "The palace leaves a route through the middle of the square.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "fabriano",
  },
  {
    slug: "bali-find-the-busiest-corner-of-a-batuan-painting",
    field: "witness",
    title: "Find the busiest corner of a Batuan painting",
    place: "Agung Rai Museum of Art, Ubud",
    summary:
      "A single corner of a Batuan painting can keep you busy for several minutes.",
    kernel:
      "Pick one figure and follow its gaze into the next scene. Look at the hands of the next figure. Are they answering the first gesture or setting a different action in motion? Find a third figure that settles it.",
    rootedness:
      "Batuan painters can bring several moments into one crowded landscape.",
    shift:
      "Batuan painters can bring several moments into one crowded landscape.",
    humanReturn: "Pick one figure and follow its gaze into the next scene.",
    responsibility: "Workshops have separate arrangements.",
    evidence:
      "The linked sources describe Agung Rai Museum of Art, Ubud and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 75 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Ask which works are on view at ARMA. Start with a painting that gathers several people in one scene. Ask staff which rooms are open before crossing the grounds in Ubud.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.armamuseumubud.com/en",
      sources: [
        {
          title: "armamuseumubud.com · Agung Rai Museum of Art, Ubud",
          url: "https://www.armamuseumubud.com/en",
          note: "Ask which works are on view at ARMA. Workshops have separate arrangements.",
        },
        {
          title: "artsandculture.google.com · Agung Rai Museum of Art, Ubud",
          url: "https://artsandculture.google.com/partner/arma-museum",
          note: "Batuan painters can bring several moments into one crowded landscape.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Indonesia",
    countrySlug: "indonesia",
    regionSlug: "bali",
  },
  {
    slug: "bali-compare-a-carved-mask-with-a-shadow-puppet-in-mas",
    field: "learn",
    title: "Compare a carved mask with a shadow puppet in Mas",
    place: "Setia Darma House of Mask and Puppets, Mas",
    summary:
      "Compare a face worn by a performer with one made to cast a shadow.",
    kernel:
      "Look at each nose in profile and imagine its outline on a screen. Look again from the front and see which expression changes most. Compare the shape of the eyes with the way a puppet might turn towards an audience.",
    rootedness:
      "Setia Darma brings two ways of giving a character a face into one collection.",
    shift:
      "Setia Darma brings two ways of giving a character a face into one collection.",
    humanReturn:
      "Look at each nose in profile and imagine its outline on a screen.",
    responsibility: "Performances have a separate programme.",
    evidence:
      "The linked sources describe Setia Darma House of Mask and Puppets, Mas and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "The venue lists daytime hours from 8am to 4pm. Leave time to move between buildings in Mas and arrange your return journey.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.maskandpuppets.com/",
      sources: [
        {
          title:
            "maskandpuppets.com · Setia Darma House of Mask and Puppets, Mas",
          url: "https://www.maskandpuppets.com/",
          note: "Confirm daytime opening before 4pm. Performances have a separate programme.",
        },
        {
          url: "https://visitbali.id/property/enjoy-the-awesome-art-collection-at-setia-darma-house-of-mask-and-puppets",
          title: "Visit Bali · Setia Darma",
          note: "Background on the collection of masks and puppets.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-28",
    },
    country: "Indonesia",
    countrySlug: "indonesia",
    regionSlug: "bali",
  },
  {
    slug: "weil-am-rhein-walk-across-the-rhine-from-weil-to-huningue",
    field: "move",
    title: "Walk across the Rhine from Weil to Huningue",
    place: "Dreiländerbrücke, Weil am Rhein",
    summary:
      "Count the countries you actually set foot in on the Three Countries Bridge.",
    kernel: "Stop midway and turn towards the river traffic.",
    rootedness:
      "The Three Countries Bridge actually takes walkers across one border, from Germany to France.",
    shift:
      "The Three Countries Bridge actually takes walkers across one border, from Germany to France.",
    humanReturn: "Stop midway and turn towards the river traffic.",
    responsibility:
      "Carry appropriate travel documents and check pedestrian access on both banks.",
    evidence:
      "The linked sources describe Dreiländerbrücke, Weil am Rhein and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Independent visit.",
    access:
      "Approach the pedestrian bridge from Weil am Rhein and check access on the Huningue side before crossing into France. Plan how you will return.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.visit.alsace/de/sit/252001901-die-dreilanderbrucke/",
      sources: [
        {
          title: "visit.alsace · Dreiländerbrücke, Weil am Rhein",
          url: "https://www.visit.alsace/de/sit/252001901-die-dreilanderbrucke/",
          note: "Carry appropriate travel documents and check pedestrian access on both banks.",
        },
        {
          title: "saintlouis-tourisme.fr · Dreiländerbrücke, Weil am Rhein",
          url: "https://www.saintlouis-tourisme.fr/de/decouvrir/culture/architecture/passerelle-des-3-pays/",
          note: "The Three Countries Bridge actually takes walkers across one border, from Germany to France.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "weil-am-rhein",
  },
  {
    slug: "weil-am-rhein-find-where-a-park-becomes-a-roof-in-weil",
    field: "witness",
    title: "Find where a park becomes a roof in Weil",
    place: "Dreiländergarten, Weil am Rhein",
    summary:
      "Walk around the pavilion until you lose track of where the garden ends.",
    kernel:
      "Follow the slope beside Landscape Formation One and double back along the opposite side. Look for the point where the roof and the ground seem to change places. Follow the same edge from the other direction to see how the illusion works.",
    rootedness:
      "The pavilion makes the boundary between building and garden hard to place.",
    shift:
      "The pavilion makes the boundary between building and garden hard to place.",
    humanReturn:
      "Follow the slope beside Landscape Formation One and double back along the opposite side.",
    responsibility: "Offices are outside the route.",
    evidence:
      "The linked sources describe Dreiländergarten, Weil am Rhein and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Independent visit.",
    access:
      "Use public paths in Dreiländergarten. Use the park paths for an exterior walk. Access to rooms inside the building is separate and unnecessary for following its profile.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.weil-am-rhein.de/start/freizeit/parks%2Bund%2Bgruenanlagen/dreilaendergarten",
      sources: [
        {
          title: "weil-am-rhein.de · Dreiländergarten, Weil am Rhein",
          url: "https://www.weil-am-rhein.de/start/freizeit/parks%2Bund%2Bgruenanlagen/dreilaendergarten",
          note: "Use public paths in Dreiländergarten. Offices are outside the route.",
        },
        {
          title: "badische-weinstrasse.de · Dreiländergarten, Weil am Rhein",
          url: "https://www.badische-weinstrasse.de/attraktionen/lf-one-landscape-formation-one-df00e1fe3b",
          note: "The pavilion makes the boundary between building and garden hard to place.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "weil-am-rhein",
  },
  {
    slug: "billund-read-the-packaging-in-an-old-railway-shop",
    field: "learn",
    title: "Read the packaging in an old railway shop",
    place: "Bindeballe Købmandsgård",
    summary:
      "Ask what a grocer could get by rail before choosing something from the shelves.",
    kernel:
      "Compare a label on sale with one preserved on a shelf. Find the smallest unit of sale on each package. What would somebody have had to ask the grocer to weigh out by hand?",
    rootedness:
      "Bindeballe’s shop and museum show how goods travelled through a small railway settlement.",
    shift:
      "Bindeballe’s shop and museum show how goods travelled through a small railway settlement.",
    humanReturn: "Compare a label on sale with one preserved on a shelf.",
    responsibility: "Check shop and museum hours separately before travelling.",
    evidence:
      "The linked sources describe Bindeballe Købmandsgård and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Go to the old grocer’s shop at Bindeballe. Check the museum’s own opening days and admission before leaving Billund. Leave time for both the working counter and the displays.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.visitvejle.com/vejle/plan-your-holidays/old-grocers-shop-bindeballe-kobmandsgard-gdk607942",
      sources: [
        {
          title: "visitvejle.com · Bindeballe Købmandsgård",
          url: "https://www.visitvejle.com/vejle/plan-your-holidays/old-grocers-shop-bindeballe-kobmandsgard-gdk607942",
          note: "Check shop and museum hours separately before travelling.",
        },
        {
          title: "visitdenmark.com · Bindeballe Købmandsgård",
          url: "https://www.visitdenmark.com/denmark/plan-your-trip/bindeballe-station-gdk720818",
          note: "Bindeballe’s shop and museum show how goods travelled through a small railway settlement.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Denmark",
    countrySlug: "denmark",
    regionSlug: "billund",
  },
  {
    slug: "billund-compare-two-royal-messages-in-jelling",
    field: "witness",
    title: "Compare two royal messages in Jelling",
    place: "Jelling stones",
    summary:
      "Start with the smaller of the two Jelling stones and let it set the scale.",
    kernel:
      "Walk around the stones to see how much surface each inscription occupies. Pick a single line of carving and follow it to the edge of the stone. How does the shape of the rock change the direction of the marks?",
    rootedness:
      "The difference in scale between the two monuments is easiest to see from the side.",
    shift:
      "The difference in scale between the two monuments is easiest to see from the side.",
    humanReturn:
      "Walk around the stones to see how much surface each inscription occupies.",
    responsibility: "The visitor centre keeps separate hours.",
    evidence:
      "The linked sources describe Jelling stones and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Independent visit.",
    access:
      "Respect the churchyard. See the monuments from the public paths and leave room for services. Check the visitor centre timetable separately before planning an indoor stop.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://kongernesjelling.dk/en/experiences/jelling-stones",
      sources: [
        {
          title: "kongernesjelling.dk · Jelling stones",
          url: "https://kongernesjelling.dk/en/experiences/jelling-stones",
          note: "Respect the churchyard. The visitor centre keeps separate hours.",
        },
        {
          title: "kongernesjelling.dk · Jelling stones",
          url: "https://kongernesjelling.dk/en",
          note: "The difference in scale between the two monuments is easiest to see from the side.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Denmark",
    countrySlug: "denmark",
    regionSlug: "billund",
  },
  {
    slug: "kaatsheuvel-follow-the-roestelberg-trail-across-shifting-sand",
    field: "nature",
    title: "Follow the Roestelberg trail across shifting sand",
    place: "Loonse en Drunense Duinen",
    summary:
      "Follow the moment when a forest path gives way to loose sand underfoot.",
    kernel:
      "Look for the line where roots begin to hold the dunes still. Compare the footsteps that remain in sheltered sand with those fading on the open slope. Look back from the next marker to see where the vegetation begins again.",
    rootedness:
      "The Brabant landscape alternates between sheltered forest and exposed inland sand.",
    shift:
      "The Brabant landscape alternates between sheltered forest and exposed inland sand.",
    humanReturn: "Look for the line where roots begin to hold the dunes still.",
    responsibility: "Allow extra time on soft ground and check restrictions.",
    evidence:
      "The linked sources describe Loonse en Drunense Duinen and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 105 minutes.",
    participation: "Independent visit.",
    access:
      "Follow the marked 5.5 km route. Allow more time than the distance suggests for stretches of soft sand. Check the reserve notice and keep to the permitted trail through the dunes.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.natuurmonumenten.nl/natuurgebieden/loonse-en-drunense-duinen/route/wandelroute-roestelberg-bij-kaatsheuvel",
      sources: [
        {
          title: "natuurmonumenten.nl · Loonse en Drunense Duinen",
          url: "https://www.natuurmonumenten.nl/natuurgebieden/loonse-en-drunense-duinen/route/wandelroute-roestelberg-bij-kaatsheuvel",
          note: "Follow the marked 5.5 km route. Allow extra time on soft ground and check restrictions.",
        },
        {
          title: "visitbrabant.com · Loonse en Drunense Duinen",
          url: "https://www.visitbrabant.com/nl/locaties/2558488508/de-loonse-en-drunense-duinen",
          note: "The Brabant landscape alternates between sheltered forest and exposed inland sand.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "kaatsheuvel",
  },
  {
    slug: "kaatsheuvel-follow-a-shoe-from-last-to-finished-shape",
    field: "learn",
    title: "Follow a shoe from last to finished shape",
    place: "Schoenenkwartier, Waalwijk",
    summary:
      "A shoe begins with a solid object in the shape of the space your foot will occupy.",
    kernel:
      "Compare the solid model of a foot with the curve of a finished shoe. Follow the outline from the heel towards the toe, then find the seam that makes the material turn around the form. Imagine taking the model back out.",
    rootedness:
      "Waalwijk’s collection makes the hidden form behind local leatherwork visible.",
    shift:
      "Waalwijk’s collection makes the hidden form behind local leatherwork visible.",
    humanReturn:
      "Compare the solid model of a foot with the curve of a finished shoe.",
    responsibility: "Check museum hours and book any workshop separately.",
    evidence:
      "The linked sources describe Schoenenkwartier, Waalwijk and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Usually closed Mondays. Check opening times for the Waalwijk museum on your date. A making session requires its own programme listing and may need advance booking.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://schoenenkwartier.nl/openingstijden/",
      sources: [
        {
          title: "schoenenkwartier.nl · Schoenenkwartier, Waalwijk",
          url: "https://schoenenkwartier.nl/openingstijden/",
          note: "Usually closed Mondays. Check museum hours and book any workshop separately.",
        },
        {
          title: "museum.nl · Schoenenkwartier, Waalwijk",
          url: "https://www.museum.nl/nl/het-schoenenkwartier",
          note: "Waalwijk’s collection makes the hidden form behind local leatherwork visible.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "kaatsheuvel",
  },
  {
    slug: "cornwall-trace-china-clays-route-to-sea-in-charlestown",
    field: "witness",
    title: "Trace china clay’s route to sea in Charlestown",
    place: "Charlestown Harbour, Cornwall",
    summary:
      "Follow a cargo of white clay to the narrow stretch of water where it went to sea.",
    kernel:
      "Look down the length of the harbour from the public approach. Follow the edges from the inner basin out towards the sea. Try judging how much room a ship would have to turn by comparing the width of the entrance with the length of a hull.",
    rootedness:
      "The narrow basin brought shipping close to Cornwall’s inland clay industry.",
    shift:
      "The narrow basin brought shipping close to Cornwall’s inland clay industry.",
    humanReturn:
      "Look down the length of the harbour from the public approach.",
    responsibility: "Some harbour areas charge admission.",
    evidence:
      "The linked sources describe Charlestown Harbour, Cornwall and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Independent visit.",
    access:
      "Check quay access and keep clear of edges. Choose the landward approach if the working quay is closed. Check access on the day, especially during filming, harbour operations or heavy weather.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://charlestownharbour.com/visit/",
      sources: [
        {
          title: "charlestownharbour.com · Charlestown Harbour, Cornwall",
          url: "https://charlestownharbour.com/visit/",
          note: "Check quay access and keep clear of edges. Some harbour areas charge admission.",
        },
        {
          title: "visitcornwall.com · Charlestown Harbour, Cornwall",
          url: "https://www.visitcornwall.com/destinations/charlestown",
          note: "The narrow basin brought shipping close to Cornwall’s inland clay industry.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "cornwall",
  },
  {
    slug: "cornwall-find-the-working-gardens-at-heligan",
    field: "nature",
    title: "Find the working gardens at Heligan",
    place: "Lost Gardens of Heligan",
    summary:
      "Look down the rows of vegetables and try to picture the kitchen that needed this much food.",
    kernel:
      "Look for the walls that shelter crops and hold warmth. Stand just inside an opening and notice where the breeze drops. Find a plant growing close to the brickwork and compare its shelter with the open beds farther out.",
    rootedness:
      "Vegetable beds reveal the labour behind a Victorian estate garden.",
    shift: "Vegetable beds reveal the labour behind a Victorian estate garden.",
    humanReturn: "Look for the walls that shelter crops and hold warmth.",
    responsibility: "The productive garden changes through the year.",
    evidence:
      "The linked sources describe Lost Gardens of Heligan and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 90 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check seasonal opening and paths. Use the garden map to find the productive gardens first. Winter last entry can fall early in the afternoon, well before the site shuts.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.heligan.com/plan-your-visit/before-you-visit/opening-times/",
      sources: [
        {
          title: "heligan.com · Lost Gardens of Heligan",
          url: "https://www.heligan.com/plan-your-visit/before-you-visit/opening-times/",
          note: "Check seasonal opening and paths. The productive garden changes through the year.",
        },
        {
          title: "heligan.com · Lost Gardens of Heligan",
          url: "https://www.heligan.com/explore-heligan/gardens/productive-gardens/",
          note: "Vegetable beds reveal the labour behind a Victorian estate garden.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "cornwall",
  },
  {
    slug: "vals-walk-from-gadastatt-towards-the-frunt-chapel",
    field: "move",
    title: "Walk from Gadastatt towards the Frunt chapel",
    place: "Gadastatt to Zerfreila via Frunt, Vals",
    summary:
      "Use a pyramid of rock to keep your bearings high above the valley.",
    kernel:
      "Watch for the first glimpse of the reservoir behind the chapel. Stop at Frunt and find the line of the path you have just followed. From here the last descent looks deceptively short against the scale of the water.",
    rootedness:
      "The pyramid of the Zerfreilahorn gives the high route a fixed point above the water.",
    shift:
      "The pyramid of the Zerfreilahorn gives the high route a fixed point above the water.",
    humanReturn:
      "Watch for the first glimpse of the reservoir behind the chapel.",
    responsibility:
      "Check trail, lift and return connections before setting out.",
    evidence:
      "The linked sources describe Gadastatt to Zerfreila via Frunt, Vals and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 150 minutes.",
    participation: "Independent visit.",
    access:
      "Allow about 2½ hours for 5.4 km. Confirm summer path conditions, lift operation and the trip back from Zerfreila before ascending. In snow, seek a current winter route locally.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://vals.ch/erleben/aktivitaeten/wandern-bergsteigen/panoramatour/",
      sources: [
        {
          title: "vals.ch · Gadastatt to Zerfreila via Frunt, Vals",
          url: "https://vals.ch/erleben/aktivitaeten/wandern-bergsteigen/panoramatour/",
          note: "Allow about 2½ hours for 5.4 km. Check trail, lift and return connections before setting out.",
        },
        {
          title: "graubuenden.ch · Gadastatt to Zerfreila via Frunt, Vals",
          url: "https://www.graubuenden.ch/de/touren/panoramatour",
          note: "The pyramid of the Zerfreilahorn gives the high route a fixed point above the water.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Switzerland",
    countrySlug: "switzerland",
    regionSlug: "vals",
  },
  {
    slug: "vals-look-along-the-stone-roofs-of-vals",
    field: "witness",
    title: "Look along the stone roofs of Vals",
    place: "Vals village",
    summary: "In Vals the material under your feet also keeps the rain out.",
    kernel:
      "Find an angle where several roofs overlap against the mountain. Find a single slab at the eaves and trace the overlapping rows back up to the ridge. Compare the colour at the edge with a patch of exposed rock beyond.",
    rootedness:
      "Local stone changes from massive blocks at street level to thin courses overhead.",
    shift:
      "Local stone changes from massive blocks at street level to thin courses overhead.",
    humanReturn:
      "Find an angle where several roofs overlap against the mountain.",
    responsibility:
      "Stay on public streets in daylight and respect private homes.",
    evidence:
      "The linked sources describe Vals village and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Independent visit.",
    access:
      "Walk the public lanes in the village in daylight. Look at rooflines from the street and keep private doorways clear. Try a second lane on the return to see the stones from below.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://vals.ch/erkunden/architektur/",
      sources: [
        {
          title: "vals.ch · Vals village",
          url: "https://vals.ch/erkunden/architektur/",
          note: "Stay on public streets in daylight and respect private homes.",
        },
        {
          title: "vals.ch · Vals village",
          url: "https://vals.ch/erkunden/ueber-vals/",
          note: "Local stone changes from massive blocks at street level to thin courses overhead.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Switzerland",
    countrySlug: "switzerland",
    regionSlug: "vals",
  },
  {
    slug: "bad-blumau-follow-the-volcanic-ridge-up-to-riegersburg",
    field: "witness",
    title: "Follow the volcanic ridge up to Riegersburg",
    place: "Riegersburg, Styria",
    summary: "At which gate does the volcanic ridge become part of the wall?",
    kernel:
      "Look back at the approach from each successive gate. From just inside one entrance, find the last place you stood. Which turn would have slowed down a cart, and which one blocks your view of the road below?",
    rootedness: "The rock itself forms part of the fortress defences.",
    shift: "The rock itself forms part of the fortress defences.",
    humanReturn: "Look back at the approach from each successive gate.",
    responsibility: "Check slope access and admission.",
    evidence:
      "The linked sources describe Riegersburg, Styria and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 90 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "The operator lists 20 March for the 2027 season opening. For the sequence of gates, check access to the walking approach. A lift journey takes a different route up the rock.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.dieriegersburg.at/preise-und-oeffnungszeiten/",
      sources: [
        {
          title: "dieriegersburg.at · Riegersburg, Styria",
          url: "https://www.dieriegersburg.at/preise-und-oeffnungszeiten/",
          note: "The operator lists 20 March for the 2027 season opening. Check slope access and admission.",
        },
        {
          title: "dieriegersburg.at · Riegersburg, Styria",
          url: "https://www.dieriegersburg.at/faq/",
          note: "The rock itself forms part of the fortress defences.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Austria",
    countrySlug: "austria",
    regionSlug: "bad-blumau",
  },
  {
    slug: "bad-blumau-taste-cocoa-at-different-stages-in-bergl",
    field: "taste",
    title: "Taste cocoa at different stages in Bergl",
    place: "Zotter, Bergl near Riegersburg",
    summary:
      "Try a roasted bean before the chocolate so you have something to measure the sweetness against.",
    kernel: "Compare the roasted bean with a finished chocolate.",
    rootedness:
      "A tasting at Zotter makes the point where bitterness softens easier to identify.",
    shift:
      "A tasting at Zotter makes the point where bitterness softens easier to identify.",
    humanReturn: "Compare the roasted bean with a finished chocolate.",
    responsibility: "Allow about 90 minutes.",
    evidence:
      "The linked sources describe Zotter, Bergl near Riegersburg and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 90 minutes.",
    participation: "Join the chocolate tasting route.",
    access: "Reserve the chocolate tour and check allergens before tasting.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl:
        "https://www.zotter.at/zotter-erlebniswelt/attraktionen/schoko-laden-theater",
      sources: [
        {
          title: "zotter.at · Zotter, Bergl near Riegersburg",
          url: "https://www.zotter.at/zotter-erlebniswelt/attraktionen/schoko-laden-theater",
          note: "Reserve the chocolate tour and check allergens before tasting. Allow about 90 minutes.",
        },
        {
          title: "graztourismus.at · Zotter, Bergl near Riegersburg",
          url: "https://www.graztourismus.at/de/sightseeing-kultur/sehenswuerdigkeiten/zotter-erlebniswelt_shg_6038",
          note: "A tasting at Zotter makes the point where bitterness softens easier to identify.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Austria",
    countrySlug: "austria",
    regionSlug: "bad-blumau",
  },
  {
    slug: "ikeda-look-over-ikeda-from-the-castle-park",
    field: "witness",
    title: "Look over Ikeda from the castle park",
    place: "Ikeda Castle Site Park",
    summary:
      "Stand above Ikeda and pick out the part of town you are heading to next.",
    kernel:
      "Trace the roofline beyond the trees from the reconstructed lookout.",
    rootedness:
      "The park puts the former castle site back in sight of the town below.",
    shift:
      "The park puts the former castle site back in sight of the town below.",
    humanReturn:
      "Trace the roofline beyond the trees from the reconstructed lookout.",
    responsibility:
      "Check seasonal park hours and tower access before climbing.",
    evidence:
      "The linked sources describe Ikeda Castle Site Park and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Independent visit.",
    access:
      "Use the main park entrance from 9am. From November through March the park closes at 5pm. Avoid Tuesdays and 29 December to 1 January. Check holiday substitutions.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.city.ikeda.osaka.jp/soshiki/toshiseibibu/midorinosei/shisetsu/1415931764666.html",
      sources: [
        {
          title: "city.ikeda.osaka.jp · Ikeda Castle Site Park",
          url: "https://www.city.ikeda.osaka.jp/soshiki/toshiseibibu/midorinosei/shisetsu/1415931764666.html",
          note: "Check seasonal park hours and tower access before climbing.",
        },
        {
          title: "ikedashi-kanko.jp · Ikeda Castle Site Park",
          url: "https://www.ikedashi-kanko.jp/spot/recommend-spot05",
          note: "The park puts the former castle site back in sight of the town below.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "ikeda",
  },
  {
    slug: "ikeda-see-how-a-seated-storyteller-changes-character",
    field: "learn",
    title: "See how a seated storyteller changes character",
    place: "Rakugo Museum, Ikeda",
    summary:
      "How many objects can a seated storyteller conjure from a single fan?",
    kernel:
      "Look for the shift in gaze as the speaker changes sides. Try following one exchange without listening for names. How few movements does a seated storyteller need to make two characters distinct?",
    rootedness:
      "In rakugo even a folded fan can stand in for several everyday objects.",
    shift:
      "In rakugo even a folded fan can stand in for several everyday objects.",
    humanReturn: "Look for the shift in gaze as the speaker changes sides.",
    responsibility: "Japanese language. Live shows are separate.",
    evidence:
      "The linked sources describe Rakugo Museum, Ikeda and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 50 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Free collection from 11am to 7pm, closed Tuesdays and over New Year. Ask when recorded or live storytelling is available. Performances have their own schedule and understanding spoken Japanese makes a difference.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.city.ikeda.osaka.jp/kanko_bunka/bunka/13221.html",
      sources: [
        {
          title: "city.ikeda.osaka.jp · Rakugo Museum, Ikeda",
          url: "https://www.city.ikeda.osaka.jp/kanko_bunka/bunka/13221.html",
          note: "Free collection from 11am to 7pm, closed Tuesdays and over New Year. Japanese language. Live shows are separate.",
        },
        {
          title: "ikedashi-kanko.jp · Rakugo Museum, Ikeda",
          url: "https://www.ikedashi-kanko.jp/spot/recommend-spot04",
          note: "In rakugo even a folded fan can stand in for several everyday objects.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "ikeda",
  },
  {
    slug: "boulogne-billancourt-look-for-the-1930s-in-a-single-chair",
    field: "learn",
    title: "Look for the 1930s in a single chair",
    place: "Musée des Années Trente",
    summary: "Pull a decade into focus through the proportions of a chair.",
    kernel:
      "Compare a piece of furniture with the interior around it. Find a repeated line in a chair back, a handle or a table leg. Picture the same piece against a bare wall and decide what it borrows from the room.",
    rootedness:
      "The Boulogne collection connects decorative objects to the rooms they were designed for.",
    shift:
      "The Boulogne collection connects decorative objects to the rooms they were designed for.",
    humanReturn: "Compare a piece of furniture with the interior around it.",
    responsibility: "Displays can rotate.",
    evidence:
      "The linked sources describe Musée des Années Trente and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 65 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Confirm open galleries and museum hours. Use the Espace Landowski address in Boulogne-Billancourt. Ask where the decorative arts are displayed if furniture is the focus of your visit.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://musees.boulognebillancourt.com/fr/horaires-tarifs-acces",
      sources: [
        {
          title: "musees.boulognebillancourt.com · Musée des Années Trente",
          url: "https://musees.boulognebillancourt.com/fr/horaires-tarifs-acces",
          note: "Confirm open galleries and museum hours. Displays can rotate.",
        },
        {
          title: "otbb.org · Musée des Années Trente",
          url: "https://otbb.org/musee-des-annees-30/",
          note: "The Boulogne collection connects decorative objects to the rooms they were designed for.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "boulogne-billancourt",
  },
  {
    slug: "boulogne-billancourt-follow-a-bend-in-the-seine-from-a-concert-hall-roof",
    field: "restore",
    title: "Follow a bend in the Seine from a concert hall roof",
    place: "Jardin Bellini, Île Seguin",
    summary:
      "Follow the Seine from a garden growing on the roof of a concert hall.",
    kernel:
      "Walk around Jardin Bellini to see the island narrow beneath you. Follow the Seine around the ends of La Seine Musicale. Pick a point on each bank and see how quickly one of them disappears behind the building.",
    rootedness:
      "The garden turns the roof of La Seine Musicale into a public viewpoint.",
    shift:
      "The garden turns the roof of La Seine Musicale into a public viewpoint.",
    humanReturn:
      "Walk around Jardin Bellini to see the island narrow beneath you.",
    responsibility: "Check weather closures.",
    evidence:
      "The linked sources describe Jardin Bellini, Île Seguin and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Independent visit.",
    access:
      "Winter hours are Wednesday to Sunday from 11am to 5pm. Check the roof garden before leaving the mainland. An evening performance ticket can be much later than the final garden access.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.laseinemusicale.com/le-jardin-bellini/",
      sources: [
        {
          title: "laseinemusicale.com · Jardin Bellini, Île Seguin",
          url: "https://www.laseinemusicale.com/le-jardin-bellini/",
          note: "Winter hours are Wednesday to Sunday from 11am to 5pm. Check weather closures.",
        },
        {
          title: "laseinemusicale.com · Jardin Bellini, Île Seguin",
          url: "https://www.laseinemusicale.com/les-espaces/",
          note: "The garden turns the roof of La Seine Musicale into a public viewpoint.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "France",
    countrySlug: "france",
    regionSlug: "boulogne-billancourt",
  },
  {
    slug: "franeker-find-anna-maria-van-schurman-at-museum-martena",
    field: "learn",
    title: "Find Anna Maria van Schurman at Museum Martena",
    place: "Museum Martena",
    summary:
      "Meet a scholar through the rooms and objects of a Franeker town house.",
    kernel:
      "Ask where the museum tells the scholar’s story. Look for an example of Anna Maria van Schurman’s own work. Choose a detail that tells you something about how she learned, then see whether the label gives the same impression.",
    rootedness:
      "A city mansion in Franeker gives a domestic scale to a history of learning.",
    shift:
      "A city mansion in Franeker gives a domestic scale to a history of learning.",
    humanReturn: "Ask where the museum tells the scholar’s story.",
    responsibility:
      "Check seasonal Monday opening and the current display before visiting.",
    evidence:
      "The linked sources describe Museum Martena and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "In winter choose Tuesday to Sunday and check Sunday hours. The museum closes on Mondays until April and on New Year’s Day. Ask for the Van Schurman room on arrival.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.museummartena.nl/bezoekinformatie-museum/openingstijden",
      sources: [
        {
          title: "museummartena.nl · Museum Martena",
          url: "https://www.museummartena.nl/bezoekinformatie-museum/openingstijden",
          note: "Check seasonal Monday opening and the current display before visiting.",
        },
        {
          title: "museummartena.nl · Museum Martena",
          url: "https://www.museummartena.nl/collectie/anna-maria-van-schurmanzaal",
          note: "A city mansion in Franeker gives a domestic scale to a history of learning.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "franeker",
  },
  {
    slug: "franeker-count-the-window-bays-of-franekers-town-hall",
    field: "witness",
    title: "Count the window bays of Franeker’s town hall",
    place: "Stadhuis Franeker",
    summary:
      "Stand in the square and compare the building that ran the town with its neighbours.",
    kernel:
      "Follow the windows up to the point where the gable narrows. Find the last pair that fits and compare the width of the masonry above with the openings at ground level. Step to one side to see how shallow the apparent steps are.",
    rootedness:
      "The Renaissance facade gives the civic square a rhythm quite unlike the nearby houses.",
    shift:
      "The Renaissance facade gives the civic square a rhythm quite unlike the nearby houses.",
    humanReturn: "Follow the windows up to the point where the gable narrows.",
    responsibility: "Interior access depends on municipal arrangements.",
    evidence:
      "The linked sources describe Stadhuis Franeker and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 20 minutes.",
    participation: "Independent visit.",
    access:
      "Use the public square. Take the longer view across the square first. This walk works entirely outside, including days when civic business limits entry to the town hall.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.waadhoeke.nl/stadhuis",
      sources: [
        {
          title: "waadhoeke.nl · Stadhuis Franeker",
          url: "https://www.waadhoeke.nl/stadhuis",
          note: "Use the public square. Interior access depends on municipal arrangements.",
        },
        {
          title: "friesland.nl · Stadhuis Franeker",
          url: "https://www.friesland.nl/nl/locaties/3420303248/stadhuis-franeker",
          note: "The Renaissance facade gives the civic square a rhythm quite unlike the nearby houses.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "franeker",
  },
  {
    slug: "ponikla-find-the-skis-that-carried-people-across-the-mountains",
    field: "learn",
    title: "Find the skis that carried people across the mountains",
    place: "Krkonošské muzeum, Jilemnice",
    summary:
      "Look for the details that made a pair of skis useful long before a race began.",
    kernel:
      "Compare the long wooden profiles with the equipment used for racing. Start with the tip of a ski and follow the curve back towards the binding. Which pair looks easiest to steer and which might carry a load over soft snow?",
    rootedness:
      "Snow travel in the Krkonoše had a practical purpose before skiing became a sport.",
    shift:
      "Snow travel in the Krkonoše had a practical purpose before skiing became a sport.",
    humanReturn:
      "Compare the long wooden profiles with the equipment used for racing.",
    responsibility: "Avoid 31 December and 1 January.",
    evidence:
      "The linked sources describe Krkonošské muzeum, Jilemnice and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check castle museum hours. From September to June the museum lists Tuesday to Sunday hours with a noon to 1pm break. Check the ski displays before climbing to the castle.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.krnap.cz/navstevnici/muzea/krkonosske-muzeum-jilemnice/",
      sources: [
        {
          title: "krnap.cz · Krkonošské muzeum, Jilemnice",
          url: "https://www.krnap.cz/navstevnici/muzea/krkonosske-muzeum-jilemnice/",
          note: "Check castle museum hours. Avoid 31 December and 1 January.",
        },
        {
          title: "krkonose.eu · Krkonošské muzeum, Jilemnice",
          url: "https://www.krkonose.eu/krkonosske-muzeum-jilemnice",
          note: "Snow travel in the Krkonoše had a practical purpose before skiing became a sport.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Czechia",
    countrySlug: "czechia",
    regionSlug: "ponikla",
  },
  {
    slug: "ponikla-look-down-the-staggered-houses-of-curious-lane",
    field: "witness",
    title: "Look down the staggered houses of Curious Lane",
    place: "Zvědavá ulička, Jilemnice",
    summary:
      "Look down the lane from both ends to see why the houses refuse to line up.",
    kernel:
      "Stand at the end of Zvědavá ulička and see which windows peek past the next wall. Walk back from the other end. Notice how the staggered frontages that opened up the view on the way in now seem to close ranks.",
    rootedness:
      "Each offset gives another timber house a view down the street.",
    shift: "Each offset gives another timber house a view down the street.",
    humanReturn:
      "Stand at the end of Zvědavá ulička and see which windows peek past the next wall.",
    responsibility: "Use the public road and keep out of occupied yards.",
    evidence:
      "The linked sources describe Zvědavá ulička, Jilemnice and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 25 minutes.",
    participation: "Independent visit.",
    access:
      "Walk Zvědavá ulička from the public street in Jilemnice. The timber houses are occupied. Leave the yards to residents. Keep your attention on the building line and avoid photographing through windows.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.krkonose.eu/zvedava-ulicka",
      sources: [
        {
          title: "krkonose.eu · Zvědavá ulička, Jilemnice",
          url: "https://www.krkonose.eu/zvedava-ulicka",
          note: "Use the public road and keep out of occupied yards.",
        },
        {
          title: "visitczechia.com · Zvědavá ulička, Jilemnice",
          url: "https://www.visitczechia.com/en-us/things-to-do/places/landmarks/folk-architecture-and-historic-settlements/a-krkonose-folk-architecture",
          note: "Each offset gives another timber house a view down the street.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Czechia",
    countrySlug: "czechia",
    regionSlug: "ponikla",
  },
  {
    slug: "central-walk-the-open-galleries-of-pmq",
    field: "witness",
    title: "Walk the open galleries of PMQ",
    place: "PMQ, Aberdeen Street, Central",
    summary:
      "Pick a doorway across the courtyard and follow the open corridors to reach it.",
    kernel:
      "Look across the courtyard and pick out the repeated doorways. Choose one level and follow its open gallery. At the second turn look back and see how the display at each threshold changes the rhythm of the building.",
    rootedness:
      "Former police quarters now give small design studios a common address on Aberdeen Street.",
    shift:
      "The shared walkways let you compare several workshops from a single landing.",
    humanReturn: "Which door would you go back to, and what caught your eye?",
    responsibility: "Open corridors do not imply access to every workspace.",
    evidence:
      "The linked sources describe PMQ, Aberdeen Street, Central and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 50 minutes.",
    participation: "Independent visit.",
    access:
      "Start in the courtyard on Aberdeen Street. Check PMQ’s directory for the studios you want to enter. Individual opening hours vary. Pick a second studio on the same level in case the first is shut.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.pmq.org.hk/the-site/feature-facilities/",
      sources: [
        {
          title: "pmq.org.hk · PMQ, Aberdeen Street, Central",
          url: "https://www.pmq.org.hk/the-site/feature-facilities/",
          note: "Check individual studio hours. Open corridors do not imply access to every workspace.",
        },
        {
          title: "discoverhongkong.com · PMQ, Aberdeen Street, Central",
          url: "https://www.discoverhongkong.com/eng/place-to-go/travel.guide-pmq.html",
          note: "Former police quarters now give small design studios a common address on Aberdeen Street.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Hong Kong",
    countrySlug: "hong-kong",
    regionSlug: "central",
  },
  {
    slug: "central-break-open-a-hong-kong-egg-tart-on-lyndhurst-terrace",
    field: "taste",
    title: "Break open a Hong Kong egg tart on Lyndhurst Terrace",
    place: "Tai Cheong Bakery, Lyndhurst Terrace",
    summary:
      "A Hong Kong egg tart comes in more than one kind of crust. Break this one over its paper case.",
    kernel: "Look at the thin line where custard meets crumbly pastry.",
    rootedness:
      "At Tai Cheong on Lyndhurst Terrace, a crumbly shortcrust shell holds the custard. Other Hong Kong bakeries use layers of flaky pastry.",
    shift: "The first bite tells you as much about the pastry as the filling.",
    humanReturn: "Which gives way first, the shell or the custard?",
    responsibility:
      "Check the branch at 35 Lyndhurst Terrace for opening, availability and allergens.",
    evidence:
      "The linked sources describe Tai Cheong Bakery, Lyndhurst Terrace and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 20 minutes.",
    participation: "Order on site.",
    access:
      "Go to Shop C at 35 Lyndhurst Terrace in Central. The published opening time is 9.30am. Check holiday hours and ask which batch is available before joining the queue.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl:
        "https://www.taoheung.com.hk/en/brands/tai_cheong/index_p_2.html",
      sources: [
        {
          title: "taoheung.com.hk · Tai Cheong Bakery, Lyndhurst Terrace",
          url: "https://www.taoheung.com.hk/en/brands/tai_cheong/index_p_2.html",
          note: "The bakery lists its Central branch, telephone number and business hours.",
        },
        {
          title: "discoverhongkong.com · Tai Cheong Bakery, Lyndhurst Terrace",
          url: "https://www.discoverhongkong.com/eng/travel-guide/qts/shops-results/shops-details.id14845.tai-cheong-bakery.html",
          note: "The tourism board lists the bakery. Stock and waiting times vary.",
        },
        {
          title: "Hong Kong Tourism Board · Egg tarts",
          url: "https://www.discoverhongkong.com/eng/place-to-go/travel.guide-tai-cheong-bakery.html",
          note: "The bakery’s shortcrust style and its flaky counterpart.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Hong Kong",
    countrySlug: "hong-kong",
    regionSlug: "central",
  },
  {
    slug: "carcavelos-walk-from-oeiras-marina-towards-the-beach",
    field: "move",
    title: "Walk from Oeiras marina towards the beach",
    place: "Passeio Marítimo de Oeiras, Praia da Torre",
    summary: "Follow the coast until a fort changes the shape of the horizon.",
    kernel:
      "Follow the edge where the promenade bends around the rocks. Pause where the view opens towards the mouth of the Tagus. Watch one set of waves reach a sheltered patch and the exposed rocks a few metres away.",
    rootedness:
      "A change in the shoreline brings the fort into view from the water’s edge.",
    shift:
      "A change in the shoreline brings the fort into view from the water’s edge.",
    humanReturn: "Follow the edge where the promenade bends around the rocks.",
    responsibility: "The route includes neither fort entry nor swimming.",
    evidence:
      "The linked sources describe Passeio Marítimo de Oeiras, Praia da Torre and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Independent visit.",
    access:
      "Use open promenade sections. Start at Praia da Torre. Turn back at barriers or spray across the path and check the return connection before extending your walk east.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.visitlisboa.com/pt-pt/locais/passeio-maritimo-de-oeiras",
      sources: [
        {
          title: "visitlisboa.com · Passeio Marítimo de Oeiras, Praia da Torre",
          url: "https://www.visitlisboa.com/pt-pt/locais/passeio-maritimo-de-oeiras",
          note: "Use open promenade sections. The route includes neither fort entry nor swimming.",
        },
        {
          title: "timeout.pt · Passeio Marítimo de Oeiras, Praia da Torre",
          url: "https://www.timeout.pt/lisboa/pt/atraccoes/praia-da-torre",
          note: "A change in the shoreline brings the fort into view from the water’s edge.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Portugal",
    countrySlug: "portugal",
    regionSlug: "carcavelos",
  },
  {
    slug: "carcavelos-follow-the-water-through-the-palace-garden-in-oeiras",
    field: "restore",
    title: "Follow the water through the palace garden in Oeiras",
    place: "Jardins do Palácio do Marquês de Pombal, Oeiras",
    summary: "Watch how a garden gives moving water a cast of characters.",
    kernel:
      "Trace the garden axis from the palace towards the cascade. From one side, look for the small changes of level that give the water room to fall. Stand back on the central line and see which of those steps disappears.",
    rootedness:
      "The sculpted Cascata dos Poetas gives moving water a theatrical backdrop.",
    shift:
      "The sculpted Cascata dos Poetas gives moving water a theatrical backdrop.",
    humanReturn: "Trace the garden axis from the palace towards the cascade.",
    responsibility: "Water flow can vary.",
    evidence:
      "The linked sources describe Jardins do Palácio do Marquês de Pombal, Oeiras and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 50 minutes.",
    participation: "Independent visit.",
    access:
      "Confirm garden opening and access to the cascade. Check the gardens separately from the interior tour. The stone channels can be read even on a day when the water is off.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.visitlisboa.com/en/places/marques-de-pombal-palace",
      sources: [
        {
          title:
            "visitlisboa.com · Jardins do Palácio do Marquês de Pombal, Oeiras",
          url: "https://www.visitlisboa.com/en/places/marques-de-pombal-palace",
          note: "Confirm garden opening and access to the cascade. Water flow can vary.",
        },
        {
          title: "tourgal.pt · Jardins do Palácio do Marquês de Pombal, Oeiras",
          url: "https://tourgal.pt/pt/local-a-visitar/jardins-do-palacio-marques-de-pombal",
          note: "The sculpted Cascata dos Poetas gives moving water a theatrical backdrop.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Portugal",
    countrySlug: "portugal",
    regionSlug: "carcavelos",
  },
  {
    slug: "anzola-dellemilia-compare-two-lamborghini-rooflines-in-santagata",
    field: "witness",
    title: "Compare two Lamborghini rooflines in Sant’Agata",
    place: "Museo Lamborghini Sant'Agata Bolognese",
    summary:
      "Start with the line above the driver’s head and see how much it changes between two cars.",
    kernel:
      "Stand side on to see where each windscreen meets the roof. Try the same sightline on a second car. Which has the longer unbroken line from bonnet to roof, and what does that leave the driver able to see?",
    rootedness:
      "The museum makes decades of changes in a low silhouette visible in one room.",
    shift:
      "The museum makes decades of changes in a low silhouette visible in one room.",
    humanReturn: "Stand side on to see where each windscreen meets the roof.",
    responsibility: "A production line visit requires a separate booking.",
    evidence:
      "The linked sources describe Museo Lamborghini Sant'Agata Bolognese and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Confirm museum entry. Book Sant’Agata Bolognese as a separate journey from Bologna. The museum and factory tour have different arrangements, and the museum’s last entry precedes closing.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.lamborghini.com/it-en/museo?sword_list%255B0%255D=agata",
      sources: [
        {
          title: "lamborghini.com · Museo Lamborghini Sant'Agata Bolognese",
          url: "https://www.lamborghini.com/it-en/museo?sword_list%255B0%255D=agata",
          note: "Confirm museum entry. A production line visit requires a separate booking.",
        },
        {
          title: "bolognawelcome.com · Museo Lamborghini Sant'Agata Bolognese",
          url: "https://www.bolognawelcome.com/it/luoghi/musei-e-collezioni-private/museo-lamborghini-mudetec",
          note: "The museum makes decades of changes in a low silhouette visible in one room.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "anzola-dellemilia",
  },
  {
    slug: "anzola-dellemilia-trace-the-power-behind-bolognas-silk-mills",
    field: "learn",
    title: "Trace the power behind Bologna’s silk mills",
    place: "Museo del Patrimonio Industriale, Bologna",
    summary:
      "Follow a thread back to the machinery that helped Bologna make silk.",
    kernel:
      "Follow the transmission from moving water to spinning thread. Choose one wheel in the silk machinery and look for the part that would turn next. Follow the movement until many fine threads depend on that single rotation.",
    rootedness:
      "The industrial museum puts the story of silk machinery inside an old brickworks.",
    shift:
      "The industrial museum puts the story of silk machinery inside an old brickworks.",
    humanReturn:
      "Follow the transmission from moving water to spinning thread.",
    responsibility: "Working demonstrations are not guaranteed.",
    evidence:
      "The linked sources describe Museo del Patrimonio Industriale, Bologna and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 75 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check public opening hours. Check whether the model will be demonstrated on your date. Early weekday closing can make this a better first stop than an afternoon detour.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.bolognawelcome.com/it/luoghi/musei-e-collezioni-private/museo-del-patrimonio-industriale-fornace-galotti",
      sources: [
        {
          title:
            "bolognawelcome.com · Museo del Patrimonio Industriale, Bologna",
          url: "https://www.bolognawelcome.com/it/luoghi/musei-e-collezioni-private/museo-del-patrimonio-industriale-fornace-galotti",
          note: "Check public opening hours. Working demonstrations are not guaranteed.",
        },
        {
          title: "bolognaestate.it · Museo del Patrimonio Industriale, Bologna",
          url: "https://www.bolognaestate.it/objects/l-industria-bolognese-e-il-suo-museo-un-gioiello-da-scoprire_visita-al-museo-del-patrimonio-industriale",
          note: "The industrial museum puts the story of silk machinery inside an old brickworks.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "anzola-dellemilia",
  },
  {
    slug: "watergang-follow-the-wooden-fronts-of-broek-in-waterland",
    field: "witness",
    title: "Follow the wooden fronts of Broek in Waterland",
    place: "Broek in Waterland wooden houses",
    summary: "Which side of a house is the front when the street is a canal?",
    kernel:
      "Watch how a narrow strip of garden separates each house from the canal. Follow the edge of one plot as it turns towards the street. How much of the front door can you still see from the opposite bank?",
    rootedness:
      "Water determines which side of a house feels like the front here.",
    shift: "Water determines which side of a house feels like the front here.",
    humanReturn:
      "Watch how a narrow strip of garden separates each house from the canal.",
    responsibility: "Keep residents and private gardens out of photographs.",
    evidence:
      "The linked sources describe Broek in Waterland wooden houses and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Independent visit.",
    access:
      "Stay on public paths. Choose a short section through Broek before setting out on a longer Waterland route. Leave bridges to private homes clear and use public crossings.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.laagholland.com/nl/wat-te-doen/in-op-het-water/vaarroutes/2999603631/woudweerenroute",
      sources: [
        {
          title: "laagholland.com · Broek in Waterland wooden houses",
          url: "https://www.laagholland.com/nl/wat-te-doen/in-op-het-water/vaarroutes/2999603631/woudweerenroute",
          note: "Stay on public paths. Keep residents and private gardens out of photographs.",
        },
        {
          title: "laagholland.com · Broek in Waterland wooden houses",
          url: "https://www.laagholland.com/nl/broek-in-waterland",
          note: "Water determines which side of a house feels like the front here.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "watergang",
  },
  {
    slug: "watergang-look-for-monnickendams-trading-past-under-the-tower",
    field: "learn",
    title: "Look for Monnickendam’s trading past under the tower",
    place: "Monnickendam Waterlandsmuseum de Speeltoren",
    summary:
      "Start beneath the tower and look for the goods that once passed through town.",
    kernel:
      "Start with the tower from the street and follow the town story indoors. Find a model or image of Monnickendam indoors. Locate the tower again and use it to pick out a street you could walk after leaving the museum.",
    rootedness:
      "The Speeltoren marks the commercial centre of a former Zuiderzee port.",
    shift:
      "The Speeltoren marks the commercial centre of a former Zuiderzee port.",
    humanReturn:
      "Start with the tower from the street and follow the town story indoors.",
    responsibility:
      "Check Waterlandsmuseum hours and confirm tower access separately.",
    evidence:
      "The linked sources describe Monnickendam Waterlandsmuseum de Speeltoren and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "From 30 October to 1 April aim for Saturday or Sunday, 11am to 5pm. Check school holiday exceptions and tower access separately. Ask whether your visit includes any part of the bell tower.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.despeeltoren.nl/bezoek/openingstijden-prijzen/",
      sources: [
        {
          title:
            "despeeltoren.nl · Monnickendam Waterlandsmuseum de Speeltoren",
          url: "https://www.despeeltoren.nl/bezoek/openingstijden-prijzen/",
          note: "Check Waterlandsmuseum hours and confirm tower access separately.",
        },
        {
          title:
            "despeeltoren.nl · Monnickendam Waterlandsmuseum de Speeltoren",
          url: "https://www.despeeltoren.nl/",
          note: "The Speeltoren marks the commercial centre of a former Zuiderzee port.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "watergang",
  },
  {
    slug: "baden-see-impressionist-paintings-at-the-scale-of-a-home",
    field: "witness",
    title: "See Impressionist paintings at the scale of a home",
    place: "Museum Langmatt, Baden",
    summary:
      "Notice how different it feels to meet a painting in a room someone lived in.",
    kernel:
      "Look from a painted landscape to the garden framed by the nearest window.",
    rootedness:
      "At Langmatt an industrial family’s villa sets the viewing distance.",
    shift:
      "At Langmatt an industrial family’s villa sets the viewing distance.",
    humanReturn:
      "Look from a painted landscape to the garden framed by the nearest window.",
    responsibility:
      "Check the villa calendar and distinguish collection access from special exhibitions.",
    evidence:
      "The linked sources describe Museum Langmatt, Baden and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 65 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check the gallery calendar before travelling. The museum usually opens at 2pm Tuesday to Friday and 11am at weekends. It closes on 31 December 2026 and 1 January 2027.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.langmatt.ch/en/visiting-us",
      sources: [
        {
          title: "langmatt.ch · Museum Langmatt, Baden",
          url: "https://www.langmatt.ch/en/visiting-us",
          note: "Check the villa calendar and distinguish collection access from special exhibitions.",
        },
        {
          title: "langmatt.ch · Museum Langmatt, Baden",
          url: "https://www.langmatt.ch/en/",
          note: "At Langmatt an industrial family’s villa sets the viewing distance.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Switzerland",
    countrySlug: "switzerland",
    regionSlug: "baden",
  },
  {
    slug: "baden-climb-above-the-bend-in-badens-river",
    field: "move",
    title: "Climb above the bend in Baden’s river",
    place: "Ruine Stein, Baden",
    summary: "Climb just far enough to see the bend in the Limmat as a whole.",
    kernel:
      "Follow the steps to Stein and pick out the old town between the roofs and the Limmat. Choose a bend of the river and see which street leads towards it. Try finding your own starting point before descending through the old town.",
    rootedness:
      "The ruins give the river bend a shape that disappears at street level.",
    shift:
      "The ruins give the river bend a shape that disappears at street level.",
    humanReturn:
      "Follow the steps to Stein and pick out the old town between the roofs and the Limmat.",
    responsibility: "Chapel entry is separate.",
    evidence:
      "The linked sources describe Ruine Stein, Baden and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Independent visit.",
    access:
      "Use the outside stairs in dry conditions. Leave enough light for the return over the same steps. Choose a river-level walk if the stairs are icy or difficult underfoot.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://aargautourismus.ch/de/map/poi/schloss-ruine-stein--id--plc_4kq_efbfjgca.html",
      sources: [
        {
          title: "aargautourismus.ch · Ruine Stein, Baden",
          url: "https://aargautourismus.ch/de/map/poi/schloss-ruine-stein--id--plc_4kq_efbfjgca.html",
          note: "Use the outside stairs in dry conditions. Chapel entry is separate.",
        },
        {
          title: "pastoralraum-aargauer-limmattal.ch · Ruine Stein, Baden",
          url: "https://www.pastoralraum-aargauer-limmattal.ch/baden/kontakt/raumangebot/niklauskapelle-baden/",
          note: "The ruins give the river bend a shape that disappears at street level.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Switzerland",
    countrySlug: "switzerland",
    regionSlug: "baden",
  },
  {
    slug: "west-coast-read-the-shallows-of-langebaan-lagoon-from-seeberg",
    field: "nature",
    title: "Read the shallows of Langebaan Lagoon from Seeberg",
    place: "Seeberg, West Coast National Park",
    summary:
      "From higher ground, look for the channels that divide a single sheet of blue.",
    kernel:
      "Compare the colours either side of the sandbanks from the granite rise. Find the darkest continuous channel and trace it towards the lagoon entrance. Compare the water beside the channel with the pale patches near the shore.",
    rootedness:
      "The high viewpoint reveals channels invisible from a low bird hide.",
    shift:
      "The high viewpoint reveals channels invisible from a low bird hide.",
    humanReturn:
      "Compare the colours either side of the sandbanks from the granite rise.",
    responsibility: "The 4.6 km trail from Langebaan needs a longer visit.",
    evidence:
      "The linked sources describe Seeberg, West Coast National Park and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Confirm road access and park fees. Use the park’s current visitor map for Seeberg. Leave enough daylight to reach the exit gate and respect closures of tracks off the main road.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.sanparks.org/parks/west-coast/what-to-do/activities/scenic-viewpoints",
      sources: [
        {
          title: "sanparks.org · Seeberg, West Coast National Park",
          url: "https://www.sanparks.org/parks/west-coast/what-to-do/activities/scenic-viewpoints",
          note: "Confirm road access and park fees. The 4.6 km trail from Langebaan needs a longer visit.",
        },
        {
          title:
            "gobirding.birdlife.org.za · Seeberg, West Coast National Park",
          url: "https://gobirding.birdlife.org.za/west-coast-national-park/",
          note: "The high viewpoint reveals channels invisible from a low bird hide.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "South Africa",
    countrySlug: "south-africa",
    regionSlug: "west-coast",
  },
  {
    slug: "west-coast-wait-at-mud-level-in-a-geelbek-hide",
    field: "witness",
    title: "Wait at mud level in a Geelbek hide",
    place: "Geelbek, West Coast National Park",
    summary:
      "Wait at the edge of the mud for a feeding bird to come into view.",
    kernel:
      "Watch the first exposed strip of mud as the tide turns. Stay in the hide and watch where the first birds stop to feed. Pick one spot on the exposed ground and count how many different bills work it.",
    rootedness:
      "Two hides at Geelbek let visitors see feeding grounds from the edge of the lagoon.",
    shift:
      "Two hides at Geelbek let visitors see feeding grounds from the edge of the lagoon.",
    humanReturn: "Watch the first exposed strip of mud as the tide turns.",
    responsibility: "Stay quiet and keep away from birds. Sightings vary.",
    evidence:
      "The linked sources describe Geelbek, West Coast National Park and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check boardwalk conditions and tides. Check which Geelbek hide is accessible at your proposed hour. Use the marked approach, keep voices low and leave a clear line of sight for others.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.sanparks.org/parks/west-coast/what-to-do/activities/birding",
      sources: [
        {
          title: "sanparks.org · Geelbek, West Coast National Park",
          url: "https://www.sanparks.org/parks/west-coast/what-to-do/activities/birding",
          note: "Check boardwalk conditions and tides. Stay quiet and keep away from birds. Sightings vary.",
        },
        {
          title: "sanparks.org · Geelbek, West Coast National Park",
          url: "https://www.sanparks.org/parks/west-coast/useful-information/people-with-disabilities",
          note: "Two hides at Geelbek let visitors see feeding grounds from the edge of the lagoon.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "South Africa",
    countrySlug: "south-africa",
    regionSlug: "west-coast",
  },
  {
    slug: "kavrepalanchok-follow-the-line-of-timber-under-indreshwars-eaves",
    field: "witness",
    title: "Follow the line of timber under Indreshwar’s eaves",
    place: "Indreshwar, Panauti",
    summary:
      "Look up into the shadows where a column meets the roof of the temple.",
    kernel:
      "Start at the edge of the courtyard and look where the columns meet the roof. Pick a single carved support and trace the load from the overhanging eave to the ground. Now look along the whole side and see how closely those supports stand together.",
    rootedness:
      "The brackets carry the eye from the open square to the carved underside of the temple.",
    shift:
      "The brackets carry the eye from the open square to the carved underside of the temple.",
    humanReturn:
      "Start at the edge of the courtyard and look where the columns meet the roof.",
    responsibility: "Confirm museum admission separately.",
    evidence:
      "The linked sources describe Indreshwar, Panauti and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Independent visit.",
    access:
      "Respect worship and signs at the threshold. Ask locally where visitors may stand and whether a ticket is required. Keep the entrance free and put the camera away during rites.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.panauti.com.np/",
      sources: [
        {
          title: "panauti.com.np · Indreshwar, Panauti",
          url: "https://www.panauti.com.np/",
          note: "Respect worship and signs at the threshold. Confirm museum admission separately.",
        },
        {
          title: "english.onlinekhabar.com · Indreshwar, Panauti",
          url: "https://english.onlinekhabar.com/3500-tourists-visit-panauti-museum.html",
          note: "The brackets carry the eye from the open square to the carved underside of the temple.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Nepal",
    countrySlug: "nepal",
    regionSlug: "kavrepalanchok",
  },
  {
    slug: "kavrepalanchok-pause-at-the-small-stupa-at-namo-buddha",
    field: "restore",
    title: "Pause at the small stupa at Namo Buddha",
    place: "Namo Buddha, Kavre",
    summary:
      "Begin at the small shrine below the monastery and give worshippers room to pass.",
    kernel:
      "Take time at the lower shrine before looking up to the monastery. From a permitted stopping place, follow the path of the people arriving on foot. Let the distance between the two sites set the pace of your own visit.",
    rootedness:
      "The pilgrimage site has a much smaller centre than its skyline suggests.",
    shift:
      "The pilgrimage site has a much smaller centre than its skyline suggests.",
    humanReturn:
      "Take time at the lower shrine before looking up to the monastery.",
    responsibility: "Access to private rooms is excluded.",
    evidence:
      "The linked sources describe Namo Buddha, Kavre and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 55 minutes.",
    participation: "Independent visit.",
    access:
      "Follow local directions on worship and photography. Arrange the return from the hill before setting out. Ask which spaces welcome visitors that day, particularly during teachings, and leave ceremonies undisturbed.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://ntb.gov.np/namobuddha--kavre-",
      sources: [
        {
          title: "ntb.gov.np · Namo Buddha, Kavre",
          url: "https://ntb.gov.np/namobuddha--kavre-",
          note: "Follow local directions on worship and photography. Access to private rooms is excluded.",
        },
        {
          title: "nepalroaming.com · Namo Buddha, Kavre",
          url: "https://nepalroaming.com/namo-buddha-nepal-travel-guide/",
          note: "The pilgrimage site has a much smaller centre than its skyline suggests.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Nepal",
    countrySlug: "nepal",
    regionSlug: "kavrepalanchok",
  },
  {
    slug: "north-niue-follow-the-daylight-into-matapa-chasm",
    field: "nature",
    title: "Follow the daylight into Matapa Chasm",
    place: "Matapa Chasm, Niue",
    summary: "Follow the thin strip of sky between the walls of the chasm.",
    kernel:
      "Look up from the waterline to the sliver of sky above the rock walls. Trace the gap towards the sea and notice where reflected light first reaches the lower wall. The changing colour of the rock is worth the walk even on a dry visit.",
    rootedness:
      "The narrow cleft concentrates the light into a moving band of colour.",
    shift:
      "The narrow cleft concentrates the light into a moving band of colour.",
    humanReturn:
      "Look up from the waterline to the sliver of sky above the rock walls.",
    responsibility:
      "View from firm ground and stop if waves reach the approach.",
    evidence:
      "The linked sources describe Matapa Chasm, Niue and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Independent visit.",
    access:
      "Confirm track and sea conditions locally. Use the signed track and check local notices before leaving Hikutavake. Turn back in unsafe conditions and never assume the water is suitable for entry.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.niueisland.com/see-and-do/tracks-walks-and-caves",
      sources: [
        {
          title: "niueisland.com · Matapa Chasm, Niue",
          url: "https://www.niueisland.com/see-and-do/tracks-walks-and-caves",
          note: "Confirm track and sea conditions locally. View from firm ground and stop if waves reach the approach.",
        },
        {
          title: "niueisland.com · Matapa Chasm, Niue",
          url: "https://www.niueisland.com/see-and-do/diving-and-snorkeling",
          note: "The narrow cleft concentrates the light into a moving band of colour.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Niue",
    countrySlug: "niue",
    regionSlug: "north-niue",
  },
  {
    slug: "north-niue-frame-one-talava-arch-inside-another",
    field: "move",
    title: "Frame one Talava arch inside another",
    place: "Talava Arches, Niue",
    summary:
      "From a safe point on the path, find the sea through two openings in the rock.",
    kernel:
      "From the sheltered opening look towards the span standing out at sea. Find the space beneath the curve where water shows through. Watch a wave cross that opening from a safe point on the marked approach, then retrace your steps.",
    rootedness:
      "Niue’s raised limestone coast reveals a second arch through the first.",
    shift:
      "Niue’s raised limestone coast reveals a second arch through the first.",
    humanReturn:
      "From the sheltered opening look towards the span standing out at sea.",
    responsibility: "Stay on the marked approach and avoid exposed reef.",
    evidence:
      "The linked sources describe Talava Arches, Niue and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 90 minutes.",
    participation: "Independent visit.",
    access:
      "Use daylight, sturdy footwear and local tide advice. Ask about current access and the tide window before setting out. Keep sufficient time to return over rough limestone. Stay clear of exposed reef.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.niueisland.com/see-and-do/tracks-walks-and-caves",
      sources: [
        {
          title: "niueisland.com · Talava Arches, Niue",
          url: "https://www.niueisland.com/see-and-do/tracks-walks-and-caves",
          note: "Choose low tide, sturdy shoes and daylight. Stay on the marked approach and avoid exposed reef.",
        },
        {
          title: "niuepocketguide.com · Talava Arches, Niue",
          url: "https://niuepocketguide.com/8-best-sea-tracks-places-to-swim-in-niue-for-kids",
          note: "Niue’s raised limestone coast reveals a second arch through the first.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Niue",
    countrySlug: "niue",
    regionSlug: "north-niue",
  },
  {
    slug: "stann-creek-walk-the-river-path-at-cockscomb-basin",
    field: "nature",
    title: "Walk the River Path at Cockscomb Basin",
    place: "River Path, Cockscomb Basin",
    summary: "Listen for the river before it appears between the trees.",
    kernel:
      "Stop where the canopy parts and listen for water moving under the leaves. Listen for a second sound at a different height. Wait quietly for it to repeat before walking on. How far does the river remain audible once the path turns inland?",
    rootedness:
      "The short riverside trail brings the forest edge close to the visitor centre.",
    shift:
      "The short riverside trail brings the forest edge close to the visitor centre.",
    humanReturn:
      "Stop where the canopy parts and listen for water moving under the leaves.",
    responsibility: "Arrange transport back before leaving.",
    evidence:
      "The linked sources describe River Path, Cockscomb Basin and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Ask staff about current trail conditions and entry requirements. Choose the River Path with the sanctuary team on arrival. Confirm a return time with your driver and turn back if rain changes the route.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.travelbelize.org/attraction/cockscomb-basin-wildlife-sanctuary/",
      sources: [
        {
          title: "travelbelize.org · River Path, Cockscomb Basin",
          url: "https://www.travelbelize.org/attraction/cockscomb-basin-wildlife-sanctuary/",
          note: "Ask staff about current trail conditions and entry requirements. Arrange transport back before leaving.",
        },
        {
          title: "thoroughlytravel.com · River Path, Cockscomb Basin",
          url: "https://www.thoroughlytravel.com/cockscomb-basin-wildlife-sanctuary/",
          note: "The short riverside trail brings the forest edge close to the visitor centre.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Belize",
    countrySlug: "belize",
    regionSlug: "stann-creek",
  },
  {
    slug: "stann-creek-ride-north-through-hopkins-beside-the-caribbean",
    field: "move",
    title: "Ride north through Hopkins beside the Caribbean",
    place: "Hopkins seafront",
    summary:
      "Ride a short stretch of seafront slowly enough to notice where a village street meets the sand.",
    kernel:
      "Start at the central junction and look for the gaps where the sea comes back into view. At one public opening stop and look along the shore, then get back on the village road. Compare the distance along the beach with the ride between two junctions.",
    rootedness:
      "The village stretches along a thin strip of coast, an easy shape to miss from one beach.",
    shift:
      "The village stretches along a thin strip of coast, an easy shape to miss from one beach.",
    humanReturn:
      "Start at the central junction and look for the gaps where the sea comes back into view.",
    responsibility: "Use public roads in daylight and allow for traffic.",
    evidence:
      "The linked sources describe Hopkins seafront and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Independent visit.",
    access:
      "Confirm bicycle hire, brakes and a helmet locally. Ride in daylight and leave space for pedestrians. Find a public beach entrance rather than taking a shortcut through a home or hotel.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.hopkinsinn.bz/whattodoinhopkins.html",
      sources: [
        {
          title: "hopkinsinn.bz · Hopkins seafront",
          url: "https://www.hopkinsinn.bz/whattodoinhopkins.html",
          note: "Confirm bicycle hire, brakes and a helmet locally. Use public roads in daylight and allow for traffic.",
        },
        {
          title: "hopkinsbz.com · Hopkins seafront",
          url: "https://hopkinsbz.com/2023/08/public-transportation-options-in-hopkins-belize/",
          note: "The village stretches along a thin strip of coast, an easy shape to miss from one beach.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Belize",
    countrySlug: "belize",
    regionSlug: "stann-creek",
  },
  {
    slug: "nyungwe-search-the-gisakura-canopy-for-colobus",
    field: "nature",
    title: "Search the Gisakura canopy for colobus",
    place: "Gisakura, Nyungwe",
    summary:
      "Let the guide pick out the first movement high in the branches. Then try to follow it yourself.",
    kernel:
      "Follow the guide’s gaze to the first branches that move against the wind. Wait for a second movement beside the first. A flash of white can be easier to follow than a whole animal against the leaves. Let the guide decide when to move on.",
    rootedness:
      "A separate tracking departure at Gisakura starts close to the forest edge.",
    shift:
      "A separate tracking departure at Gisakura starts close to the forest edge.",
    humanReturn:
      "Follow the guide’s gaze to the first branches that move against the wind.",
    responsibility: "Keep the required distance. Sightings vary.",
    evidence:
      "The linked sources describe Gisakura, Nyungwe and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 120 minutes.",
    participation: "Join a scheduled visit or session.",
    access:
      "Book the permit and confirm meeting time at camp reception. Ask which Gisakura meeting point applies to your permit. Sightings are uncertain. Keep the distance set by staff and leave the animals a clear route.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://visitnyungwe.org/day-visitors",
      sources: [
        {
          title: "visitnyungwe.org · Gisakura, Nyungwe",
          url: "https://visitnyungwe.org/day-visitors",
          note: "Book the permit and confirm meeting time at camp reception. Keep the required distance. Sightings vary.",
        },
        {
          title: "visitrwanda.com · Gisakura, Nyungwe",
          url: "https://visitrwanda.com/interests/primate-tracking/",
          note: "A separate tracking departure at Gisakura starts close to the forest edge.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Rwanda",
    countrySlug: "rwanda",
    regionSlug: "nyungwe",
  },
  {
    slug: "nyungwe-cross-the-forest-canopy-from-uwinka",
    field: "move",
    title: "Cross the forest canopy from Uwinka",
    place: "Canopy Walkway, Nyungwe",
    summary:
      "Walk out at the height of the branches you have been looking up at from the trail.",
    kernel:
      "Watch the ground fall away as you step from the trail onto the suspension bridge. Pick out a single tree and look for the level where its branches start spreading above the others. See how different that same crown looks once you reach the far side.",
    rootedness:
      "The walkway brings the upper layers of Nyungwe forest alongside the path.",
    shift:
      "The walkway brings the upper layers of Nyungwe forest alongside the path.",
    humanReturn:
      "Watch the ground fall away as you step from the trail onto the suspension bridge.",
    responsibility: "Expect a trail approach and exposed heights.",
    evidence:
      "The linked sources describe Canopy Walkway, Nyungwe and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 120 minutes.",
    participation: "Join a scheduled visit or session.",
    access:
      "Confirm guided departure, age limits and weather at Uwinka. Include the approach and return walk in your timing. Ask staff about current trail conditions and discuss any difficulty with heights before setting out.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://visitrwanda.com/interests/canopy-walkway/",
      sources: [
        {
          title: "visitrwanda.com · Canopy Walkway, Nyungwe",
          url: "https://visitrwanda.com/interests/canopy-walkway/",
          note: "Confirm guided departure, age limits and weather at Uwinka. Expect a trail approach and exposed heights.",
        },
        {
          title: "visitnyungwe.org · Canopy Walkway, Nyungwe",
          url: "https://visitnyungwe.org/day-visitors",
          note: "The walkway brings the upper layers of Nyungwe forest alongside the path.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Rwanda",
    countrySlug: "rwanda",
    regionSlug: "nyungwe",
  },
  {
    slug: "south-carolina-lowcountry-look-beyond-the-house-at-snee-farm",
    field: "learn",
    title: "Look beyond the house at Snee Farm",
    place: "Charles Pinckney National Historic Site, Mount Pleasant",
    summary:
      "Look for the histories of the people whose work kept Snee Farm running.",
    kernel:
      "Use the park account of enslaved labour to read the spaces between buildings. Find the work the text describes and look for its location on the site plan. Which parts of the labour that sustained the plantation can still be located on the ground?",
    rootedness:
      "The surviving landscape records only part of the work that sustained the plantation.",
    shift:
      "The surviving landscape records only part of the work that sustained the plantation.",
    humanReturn:
      "Use the park account of enslaved labour to read the spaces between buildings.",
    responsibility: "Begin with the National Park Service interpretation.",
    evidence:
      "The linked sources describe Charles Pinckney National Historic Site, Mount Pleasant and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check park notices before leaving the island. The grounds at Snee Farm have separate access when the visitor centre is closed. Check the National Park Service gate hours separately from building access.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.nps.gov/chpi/planyourvisit/index.htm",
      sources: [
        {
          title:
            "nps.gov · Charles Pinckney National Historic Site, Mount Pleasant",
          url: "https://www.nps.gov/chpi/planyourvisit/index.htm",
          note: "Check park notices before leaving the island. The grounds at Snee Farm have separate access when the visitor centre is closed. Begin with the National Park Service interpretation.",
        },
        {
          title:
            "nps.gov · Charles Pinckney National Historic Site, Mount Pleasant",
          url: "https://www.nps.gov/chpi/learn/historyculture/index.htm",
          note: "The surviving landscape records only part of the work that sustained the plantation.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "south-carolina-lowcountry",
  },
  {
    slug: "south-carolina-lowcountry-watch-the-nets-fold-against-the-boats-at-shem-creek",
    field: "witness",
    title: "Watch the nets fold against the boats at Shem Creek",
    place: "Shem Creek Park, Mount Pleasant",
    summary: "A shrimp boat takes up more space than its hull suggests.",
    kernel:
      "Follow the boardwalk to where the marsh opens onto the working channel. Stand back where the view is wide enough to take in the wake of a passing boat. Follow the ripples until the grass breaks them apart at the edge of the creek.",
    rootedness:
      "The outriggers show how much width a shrimp boat needs away from its berth.",
    shift:
      "The outriggers show how much width a shrimp boat needs away from its berth.",
    humanReturn:
      "Follow the boardwalk to where the marsh opens onto the working channel.",
    responsibility: "Vessel movements vary and working docks are private.",
    evidence:
      "The linked sources describe Shem Creek Park, Mount Pleasant and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Independent visit.",
    access:
      "Stay on the public boardwalk. Choose an open section from the park entrance. Fishing docks and working decks have separate access. Leave space for crews and watch for wet boards.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.tompsc.com/Facilities/Facility/Details/Shem-Creek-Park-36",
      sources: [
        {
          title: "tompsc.com · Shem Creek Park, Mount Pleasant",
          url: "https://www.tompsc.com/Facilities/Facility/Details/Shem-Creek-Park-36",
          note: "Stay on the public boardwalk. Vessel movements vary and working docks are private.",
        },
        {
          title:
            "experiencemountpleasant.com · Shem Creek Park, Mount Pleasant",
          url: "https://experiencemountpleasant.com/shem-creek-waterfront/",
          note: "The outriggers show how much width a shrimp boat needs away from its berth.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "south-carolina-lowcountry",
  },
  {
    slug: "naryn-follow-naryn-by-ear-towards-asma",
    field: "move",
    title: "Follow Naryn by ear towards Asma",
    place: "Naryn city audio walk",
    summary:
      "Put on the audio walk and let the course of the river explain the shape of town.",
    kernel:
      "Use the walking recording to follow the long axis of the town. Pause the audio when you first get a clear line to the river. Take in the width of the valley, then use the next spoken direction to find the approach to Asma.",
    rootedness:
      "The river and slopes leave Naryn a narrow corridor to grow along.",
    shift: "The river and slopes leave Naryn a narrow corridor to grow along.",
    humanReturn:
      "Use the walking recording to follow the long axis of the town.",
    responsibility: "The panorama looks from south of the route.",
    evidence:
      "The linked sources describe Naryn city audio walk and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Independent visit.",
    access:
      "Check recording availability and crossing access. Load the audio and map before leaving a connection. Confirm the bridge is open locally and keep a return route on the same bank.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://izi.travel/en/8500-naryn-city-walking-tour/en",
      sources: [
        {
          title: "izi.travel · Naryn city audio walk",
          url: "https://izi.travel/en/8500-naryn-city-walking-tour/en",
          note: "Check recording availability and crossing access. The panorama looks from south of the route.",
        },
        {
          title: "silkadv.com · Naryn city audio walk",
          url: "https://silkadv.com/en/content/pedestrian-bridge-asma-city-naryn",
          note: "The river and slopes leave Naryn a narrow corridor to grow along.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Kyrgyzstan",
    countrySlug: "kyrgyzstan",
    regionSlug: "naryn",
  },
  {
    slug: "naryn-fit-two-contrasting-pieces-of-felt-into-a-shyrdak",
    field: "make",
    title: "Fit two contrasting pieces of felt into a shyrdak",
    place: "CBT Naryn",
    summary:
      "One cut through two colours of felt gives you the beginnings of two patterns.",
    kernel:
      "Watch how the shape cut from one colour fits the opening left in another. Lay the two shapes side by side before stitching. Swap their positions and see how a single cut gives two panels the same outline with their colours reversed.",
    rootedness:
      "A small stitched sample shows how paired motifs spread across a Kyrgyz rug.",
    shift:
      "A small stitched sample shows how paired motifs spread across a Kyrgyz rug.",
    humanReturn:
      "Watch how the shape cut from one colour fits the opening left in another.",
    responsibility:
      "Sewing experience is required. Confirm language and materials for the hour.",
    evidence:
      "The linked sources describe CBT Naryn and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Join a scheduled visit or session.",
    access:
      "Book with CBT Naryn. Request a shyrdak session with a local maker. Agree on the language, duration, materials and what you can finish or take away in the time available.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.cbt-naryn.com/craft.html",
      sources: [
        {
          title: "cbt-naryn.com · CBT Naryn",
          url: "https://www.cbt-naryn.com/craft.html",
          note: "Book with CBT Naryn. Sewing experience is required. Confirm language and materials for the hour.",
        },
        {
          title: "ich.unesco.org · CBT Naryn",
          url: "https://ich.unesco.org/en/USL/ala-kiyiz-and-shyrdak-art-of-kyrgyz-traditional-felt-carpets-00693",
          note: "A small stitched sample shows how paired motifs spread across a Kyrgyz rug.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Kyrgyzstan",
    countrySlug: "kyrgyzstan",
    regionSlug: "naryn",
  },
  {
    slug: "podpolanie-pick-out-narrow-fields-above-hrinova",
    field: "nature",
    title: "Pick out narrow fields above Hriňová",
    place: "Javorinka, Hriňová",
    summary:
      "Pick out one narrow field and follow it towards the nearest farm.",
    kernel:
      "Look across the slopes from Javorinka near Kešovka and follow one terrace to its end. Look for the next strip of cultivated ground above it. Does it follow the same contour or turn towards a different cluster of houses? Try following the pattern down to the valley floor.",
    rootedness:
      "Small cultivated strips separate the scattered settlements of Podpoľanie.",
    shift:
      "Small cultivated strips separate the scattered settlements of Podpoľanie.",
    humanReturn:
      "Look across the slopes from Javorinka near Kešovka and follow one terrace to its end.",
    responsibility: "Stay out of cultivated land.",
    evidence:
      "The linked sources describe Javorinka, Hriňová and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Independent visit.",
    access:
      "Follow marked public approaches in clear weather. Check the route from Kešovka before starting. Keep off cultivated strips and leave gates and farm tracks free for the people working the land.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.hrinova.sk/pre-turistov/prirodne-a-kulturne-pozoruhodnosti/panoramaticke-vyhlady/",
      sources: [
        {
          title: "hrinova.sk · Javorinka, Hriňová",
          url: "https://www.hrinova.sk/pre-turistov/prirodne-a-kulturne-pozoruhodnosti/panoramaticke-vyhlady/",
          note: "Follow marked public approaches in clear weather. Stay out of cultivated land.",
        },
        {
          title: "regionpodpolanie.sk · Javorinka, Hriňová",
          url: "https://regionpodpolanie.sk/polozka/hrinovske-lazy/",
          note: "Small cultivated strips separate the scattered settlements of Podpoľanie.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Slovakia",
    countrySlug: "slovakia",
    regionSlug: "podpolanie",
  },
  {
    slug: "podpolanie-walk-through-the-old-defences-of-viglas",
    field: "learn",
    title: "Walk through the old defences of Vígľaš",
    place: "Vígľaš, Zámok",
    summary:
      "Follow the line of an older fortification through the castle you can enter today.",
    kernel:
      "Look for the change from enclosed passage to open courtyard. Turn around in the courtyard and find the narrowest part of the entrance. Ask the guide which parts of that sequence survived and which were rebuilt.",
    rootedness:
      "The castle tour traces the limits of an earlier fortified residence.",
    shift:
      "The castle tour traces the limits of an earlier fortified residence.",
    humanReturn: "Look for the change from enclosed passage to open courtyard.",
    responsibility: "Later schedules differ between sources.",
    evidence:
      "The linked sources describe Vígľaš, Zámok and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Join a scheduled visit or session.",
    access:
      "Confirm the 11am weekday tour and request a language ahead. The castle also lists later weekday departures. Confirm the actual start and meeting point before arranging travel, particularly when events are taking place.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://zamokviglas.sk/prehliadka-zamku",
      sources: [
        {
          title: "zamokviglas.sk · Vígľaš, Zámok",
          url: "https://zamokviglas.sk/prehliadka-zamku",
          note: "Confirm the 11am weekday tour and request a language ahead. Later schedules differ between sources.",
        },
        {
          title: "grandviglas.com · Vígľaš, Zámok",
          url: "https://www.grandviglas.com/zamok-viglas/prehliadky-zamku/",
          note: "The castle tour traces the limits of an earlier fortified residence.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Slovakia",
    countrySlug: "slovakia",
    regionSlug: "podpolanie",
  },
  {
    slug: "west-curacao-watch-a-wave-break-upwards-at-boka-pistol",
    field: "nature",
    title: "Watch a wave break upwards at Boka Pistol",
    place: "Shete Boka National Park",
    summary:
      "Watch an incoming wave change direction in a fissure in the rock.",
    kernel:
      "Wait on the designated platform and follow the surge into the rock inlet. Listen for the gap between the sound below and the spray above Boka Pistol. Wait through several waves to see how differently the same opening behaves each time.",
    rootedness:
      "A narrow channel on Curaçao’s north coast redirects the incoming water.",
    shift:
      "A narrow channel on Curaçao’s north coast redirects the incoming water.",
    humanReturn:
      "Wait on the designated platform and follow the surge into the rock inlet.",
    responsibility:
      "Stay behind barriers and skip the viewpoint in unsafe conditions.",
    evidence:
      "The linked sources describe Shete Boka National Park and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 40 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check park admission and closures. Ask at the entrance whether Boka Pistol is accessible. Use only the marked viewing area and follow staff directions if spray or sea conditions change.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.shetebokapark.org/nl_NL/opening-hours",
      sources: [
        {
          title: "shetebokapark.org · Shete Boka National Park",
          url: "https://www.shetebokapark.org/nl_NL/opening-hours",
          note: "Check park admission and closures. Stay behind barriers and skip the viewpoint in unsafe conditions.",
        },
        {
          title: "shetebokapark.org · Shete Boka National Park",
          url: "https://www.shetebokapark.org/nl_NL/faq-regulations",
          note: "A narrow channel on Curaçao’s north coast redirects the incoming water.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Curaçao",
    countrySlug: "curacao",
    regionSlug: "west-curacao",
  },
  {
    slug: "west-curacao-trace-the-start-of-tulas-revolt-at-kenepa",
    field: "learn",
    title: "Trace the start of Tula’s revolt at Kenepa",
    place: "Museo Tula, Landhuis Kenepa",
    summary:
      "Start the history of the 1795 uprising at the plantation where Tula took his stand.",
    kernel:
      "Read the museum account in the former plantation house before looking back at the grounds. Locate the places named in the story of Tula and the 1795 uprising. Whose movements can you trace across the landscape, and whose account of them has survived?",
    rootedness:
      "The location anchors the history of resistance to slavery in Curaçao in a specific place.",
    shift:
      "The location anchors the history of resistance to slavery in Curaçao in a specific place.",
    humanReturn:
      "Read the museum account in the former plantation house before looking back at the grounds.",
    responsibility:
      "Confirm day and language. Guided interpretation is separate.",
    evidence:
      "The linked sources describe Museo Tula, Landhuis Kenepa and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "The museum lists 10am to 2pm. Confirm the visiting day and language in advance. Reach Kenepa early enough to read the interpretation fully and ask permission before photographing exhibits.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://fundashonmuseotula.com/?lang=en&page=contact",
      sources: [
        {
          title: "fundashonmuseotula.com · Museo Tula, Landhuis Kenepa",
          url: "https://fundashonmuseotula.com/?lang=en&page=contact",
          note: "The museum lists 10am to 2pm. Confirm day and language. Guided interpretation is separate.",
        },
        {
          title: "curacao.com · Museo Tula, Landhuis Kenepa",
          url: "https://www.curacao.com/en/activity/museo-tula",
          note: "The location anchors the history of resistance to slavery in Curaçao in a specific place.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Curaçao",
    countrySlug: "curacao",
    regionSlug: "west-curacao",
  },
  {
    slug: "tongatapu-look-for-the-joints-in-haamonga-a-maui",
    field: "witness",
    title: "Look for the joints in Haʻamonga ʻa Maui",
    place: "Haʻamonga ʻa Maui, Tongatapu",
    summary:
      "Look from the ground for the join that holds a stone lintel in place.",
    kernel:
      "Follow the upper stone to the points where it meets the two uprights. Look for the joint from one end and then from the side. Which face of the stone shows how the weight sits above the opening? Step back to see the whole frame again.",
    rootedness:
      "The fit of the stones can be studied without settling the debate over the monument’s purpose.",
    shift:
      "The fit of the stones can be studied without settling the debate over the monument’s purpose.",
    humanReturn:
      "Follow the upper stone to the points where it meets the two uprights.",
    responsibility: "Do not climb or touch the stones.",
    evidence:
      "The linked sources describe Haʻamonga ʻa Maui, Tongatapu and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 30 minutes.",
    participation: "Independent visit.",
    access:
      "Stay on permitted ground. Check visitor arrangements near Niutōua before making the trip across Tongatapu. Follow the custodian’s instructions and leave the stones untouched.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.tongatourism.travel/our-islands/tongatapu",
      sources: [
        {
          title: "tongatourism.travel · Haʻamonga ʻa Maui, Tongatapu",
          url: "https://www.tongatourism.travel/our-islands/tongatapu",
          note: "Stay on permitted ground. Do not climb or touch the stones.",
        },
        {
          title: "tongapocketguide.com · Haʻamonga ʻa Maui, Tongatapu",
          url: "https://tongapocketguide.com/5-famous-places-in-tonga",
          note: "The fit of the stones can be studied without settling the debate over the monument’s purpose.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Tonga",
    countrySlug: "tonga",
    regionSlug: "tongatapu",
  },
  {
    slug: "tongatapu-buy-a-small-pile-of-fruit-at-talamahu-market",
    field: "taste",
    title: "Buy a small pile of fruit at Talamahu Market",
    place: "Talamahu Market, Nukuʻalofa",
    summary: "Before choosing any fruit, find out what counts as one purchase.",
    kernel:
      "Ask whether the price covers one piece or the whole heap. Choose a pile small enough to finish and ask which fruit is ready today. Notice how much information a seller can give you from the colour and feel of a single piece.",
    rootedness:
      "The way produce is grouped tells you how a morning purchase works in Nukuʻalofa.",
    shift:
      "The way produce is grouped tells you how a morning purchase works in Nukuʻalofa.",
    humanReturn: "Ask whether the price covers one piece or the whole heap.",
    responsibility: "Ask before photographing a stall.",
    evidence:
      "The linked sources describe Talamahu Market, Nukuʻalofa and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Order on site.",
    access:
      "Check morning trading and skip Sunday. Go to the produce stalls with small change and your own bag. Ask before handling fruit or taking pictures at a stall.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl:
        "https://www.pacificsoe.org/tonga/state-owned-enterprises/tongatapu-markets-limited/",
      sources: [
        {
          url: "https://www.pacificsoe.org/tonga/state-owned-enterprises/tongatapu-markets-limited/",
          title: "Tonga Market Corporation · Talamahu",
          note: "Market location in central Nukuʻalofa and its role in the sale of produce.",
        },
        {
          title: "tongapocketguide.com · Talamahu Market, Nukuʻalofa",
          url: "https://tongapocketguide.com/best-markets-in-tonga",
          note: "The way produce is grouped tells you how a morning purchase works in Nukuʻalofa.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-28",
    },
    country: "Tonga",
    countrySlug: "tonga",
    regionSlug: "tongatapu",
  },
  {
    slug: "stefan-voda-follow-the-old-wells-towards-the-valley-at-talmaza",
    field: "witness",
    title: "Follow the old wells towards the valley at Talmaza",
    place: "Talmaza, Lower Dniester",
    summary: "Follow the change in height between the wells and the fields.",
    kernel:
      "Walk the village streets until the slope opens towards the lower Dniester. Pick a tree line below you and work out where the river could be turning behind it. Move to the next public junction and see which folds of land were hidden before.",
    rootedness:
      "The change in level places the wells and cultivated slopes in the same landscape.",
    shift:
      "The change in level places the wells and cultivated slopes in the same landscape.",
    humanReturn:
      "Walk the village streets until the slope opens towards the lower Dniester.",
    responsibility: "Avoid private plots and check local travel conditions.",
    evidence:
      "The linked sources describe Talmaza, Lower Dniester and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Independent visit.",
    access:
      "Use public streets in daylight. Check local directions for a viewpoint in Talmaza and the return journey. A village walk gives no permission to enter fields, wetlands or restricted riverside areas.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://lower-dniester.org/halls/26?lang=en",
      sources: [
        {
          title: "lower-dniester.org · Talmaza, Lower Dniester",
          url: "https://lower-dniester.org/halls/26?lang=en",
          note: "Use public streets in daylight. Avoid private plots and check local travel conditions.",
        },
        {
          title: "antrec.md · Talmaza, Lower Dniester",
          url: "https://antrec.md/index.php/en/discover-moldova/238-gospodaria-viticola-talmaza",
          note: "The change in level places the wells and cultivated slopes in the same landscape.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Moldova",
    countrySlug: "moldova",
    regionSlug: "stefan-voda",
  },
  {
    slug: "stefan-voda-follow-harvested-grapes-into-the-cellar-at-purcari",
    field: "learn",
    title: "Follow harvested grapes into the cellar at Purcari",
    place: "Château Purcari, Ștefan Vodă",
    summary:
      "After a morning among the vines, see what decisions are still to come in the cellar.",
    kernel:
      "Ask where the fruit is sorted and how the next stage changes the juice. Taste a small pour if you wish and try to name a texture that could come from the stage you just saw. Ask the guide how that changes between varieties.",
    rootedness:
      "A cellar visit gives a second perspective on vineyard work in Ștefan Vodă.",
    shift:
      "A cellar visit gives a second perspective on vineyard work in Ștefan Vodă.",
    humanReturn:
      "Ask where the fruit is sorted and how the next stage changes the juice.",
    responsibility: "Use a designated driver.",
    evidence:
      "The linked sources describe Château Purcari, Ștefan Vodă and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Join a scheduled visit or session.",
    access:
      "Reserve separately and check language, duration and tasting inclusions. Confirm which production spaces are open and arrange a non-tasting driver or return transfer before you choose a time.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.chateau-purcari.com/tours/",
      sources: [
        {
          title: "chateau-purcari.com · Château Purcari, Ștefan Vodă",
          url: "https://www.chateau-purcari.com/tours/",
          note: "Reserve separately and check language, duration and tasting inclusions. Use a designated driver.",
        },
        {
          title: "turism.gov.md · Château Purcari, Ștefan Vodă",
          url: "https://turism.gov.md/ro/obiective_turistice/chateau-purcari/",
          note: "A cellar visit gives a second perspective on vineyard work in Ștefan Vodă.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Moldova",
    countrySlug: "moldova",
    regionSlug: "stefan-voda",
  },
  {
    slug: "outaouais-look-for-old-shopfronts-on-promenade-du-portage",
    field: "witness",
    title: "Look for old shopfronts on Promenade du Portage",
    place: "Promenade du Portage, Gatineau",
    summary:
      "Read the old rhythm of the street in the widths of its shopfronts.",
    kernel:
      "Walk between Eddy and Laval and compare the width of the ground floor openings.",
    rootedness:
      "The smaller facades still give a sense of the scale of old Hull.",
    shift: "The smaller facades still give a sense of the scale of old Hull.",
    humanReturn:
      "Walk between Eddy and Laval and compare the width of the ground floor openings.",
    responsibility:
      "Use public sidewalks and follow diversions around any closed sections.",
    evidence:
      "The linked sources describe Promenade du Portage, Gatineau and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 35 minutes.",
    participation: "Independent visit.",
    access:
      "Follow the public sidewalk on Promenade du Portage in Hull. Look across the street at the upper storeys and use marked crossings where work diverts the route.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.patrimoine-culturel.gouv.qc.ca/detail.do?id=93113&methode=consulter&type=bien",
      sources: [
        {
          title:
            "patrimoine-culturel.gouv.qc.ca · Promenade du Portage, Gatineau",
          url: "https://www.patrimoine-culturel.gouv.qc.ca/detail.do?id=93113&methode=consulter&type=bien",
          note: "Use public sidewalks and follow diversions around any closed sections.",
        },
        {
          title: "baladodecouverte.com · Promenade du Portage, Gatineau",
          url: "https://baladodecouverte.com/circuits/1408/le-sentier-culturel-de-gatineau",
          note: "The smaller facades still give a sense of the scale of old Hull.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Canada",
    countrySlug: "canada",
    regionSlug: "outaouais",
  },
  {
    slug: "outaouais-follow-douglas-cardinals-curves-from-the-river",
    field: "witness",
    title: "Follow Douglas Cardinal’s curves from the river",
    place: "Canadian Museum of History, Gatineau",
    summary: "Watch the museum change shape as you walk along the river.",
    kernel:
      "Study the museum from the bank before following the walls towards the entrance. Follow one curve with your eyes until the building hides the water. As you approach the door, look back for the first place the Ottawa riverbank reappears.",
    rootedness:
      "The Canadian Museum of History changes profile with each bend in the approach.",
    shift:
      "The Canadian Museum of History changes profile with each bend in the approach.",
    humanReturn:
      "Study the museum from the bank before following the walls towards the entrance.",
    responsibility: "The riverside view depends on path conditions.",
    evidence:
      "The linked sources describe Canadian Museum of History, Gatineau and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 90 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check museum tickets and open galleries. The museum is in Gatineau. If starting across the river in Ottawa, check the crossing and allow for the return trip as well as time inside.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.historymuseum.ca/visit-us/architecture-and-grounds",
      sources: [
        {
          title: "historymuseum.ca · Canadian Museum of History, Gatineau",
          url: "https://www.historymuseum.ca/visit-us/architecture-and-grounds",
          note: "Check museum tickets and open galleries. The riverside view depends on path conditions.",
        },
        {
          title: "museedelhistoire.ca · Canadian Museum of History, Gatineau",
          url: "https://www.museedelhistoire.ca/expositions/la-grande-galerie",
          note: "The Canadian Museum of History changes profile with each bend in the approach.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Canada",
    countrySlug: "canada",
    regionSlug: "outaouais",
  },
  {
    slug: "wadden-sea-look-for-the-old-sea-inside-lauwersmeer",
    field: "nature",
    title: "Look for the old sea inside Lauwersmeer",
    place: "Lauwersmeer National Park",
    summary:
      "Look for a trace of salt water in a landscape that is now a lake.",
    kernel:
      "Watch where open water gives way to reeds beside the shore. Pick one small patch and wait until you can distinguish wind moving through the stems from something moving behind them. Listen again a few steps farther along the path.",
    rootedness:
      "A former sea inlet has become a lake with new habitats along its margins.",
    shift:
      "A former sea inlet has become a lake with new habitats along its margins.",
    humanReturn: "Watch where open water gives way to reeds beside the shore.",
    responsibility: "Use marked paths and keep clear of nesting areas.",
    evidence:
      "The linked sources describe Lauwersmeer National Park and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Independent visit.",
    access:
      "Check public trail access and seasonal closures. Choose a signed walk from the park map and bring binoculars if you have them. Keep to the trail and give feeding and nesting birds space.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.staatsbosbeheer.nl/uit-in-de-natuur/locaties/lauwersmeer/toegankelijkheid",
      sources: [
        {
          title: "staatsbosbeheer.nl · Lauwersmeer National Park",
          url: "https://www.staatsbosbeheer.nl/uit-in-de-natuur/locaties/lauwersmeer/toegankelijkheid",
          note: "Check public trail access and seasonal closures. Use marked paths and keep clear of nesting areas.",
        },
        {
          title: "visitwadden.nl · Lauwersmeer National Park",
          url: "https://www.visitwadden.nl/nl/bezoeken/activiteiten-overzicht/1215863687/nationaal-park-lauwersmeer-1",
          note: "A former sea inlet has become a lake with new habitats along its margins.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "wadden-sea",
  },
  {
    slug: "wadden-sea-step-inside-the-fishing-houses-of-moddergat",
    field: "learn",
    title: "Step inside the fishing houses of Moddergat",
    place: "Museum ’t Fiskershúske, Moddergat",
    summary: "The houses at ’t Fiskershúske bring the fishing economy indoors.",
    kernel: "Look for where work gear and domestic belongings share a room.",
    rootedness:
      "The front room shows how one hearth served for both heating and cooking. The museum traces the last family to live in this house until 1963.",
    shift: "The houses at ’t Fiskershúske bring the fishing economy indoors.",
    humanReturn:
      "Look for where work gear and domestic belongings share a room.",
    responsibility:
      "Confirm seasonal opening and access to the historic interiors before leaving the coast.",
    evidence:
      "The museum documents the rooms and its previous opening season. EA has no confirmed date for the next public opening.",
    duration: "EA suggests 55 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Confirm a new season with the museum before travelling. The posted 2026 season ended on 31 October. Leave the interiors out of a winter plan unless a special opening is confirmed.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.museummoddergat.nl/",
      sources: [
        {
          title: "museummoddergat.nl · Museum ’t Fiskershúske, Moddergat",
          url: "https://www.museummoddergat.nl/",
          note: "Confirm seasonal opening and access to the historic interiors before leaving the coast.",
        },
        {
          title: "museummoddergat.nl · Museum ’t Fiskershúske, Moddergat",
          url: "https://www.museummoddergat.nl/expositie/t-fiskershuske/",
          note: "The houses at ’t Fiskershúske bring the fishing economy indoors.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "wadden-sea",
  },
  {
    slug: "oostduinkerke-trace-the-waterways-from-westfront-nieuwpoort",
    field: "learn",
    title: "Trace the waterways from Westfront Nieuwpoort",
    place: "Westfront, Nieuwpoort",
    summary:
      "From above the locks, try to follow the course of a single waterway.",
    kernel:
      "Follow the channels towards the sluices from the observation level. Locate the narrow point where one channel can be shut off. Follow it back towards the town, then use the exhibition to understand how water changed the front line in 1914.",
    rootedness:
      "The geometry of the waterways helps explain how flooding became a wartime defence.",
    shift:
      "The geometry of the waterways helps explain how flooding became a wartime defence.",
    humanReturn:
      "Follow the channels towards the sluices from the observation level.",
    responsibility: "Visibility varies with weather.",
    evidence:
      "The linked sources describe Westfront, Nieuwpoort and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 60 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check visitor centre and viewpoint access separately. Last ticket sales can precede closing by an hour. Allow time for the exhibition as well as the view over the Ganzepoot complex.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.nieuwpoort.be/westfront-nieuwpoort",
      sources: [
        {
          title: "nieuwpoort.be · Westfront, Nieuwpoort",
          url: "https://www.nieuwpoort.be/westfront-nieuwpoort",
          note: "Check visitor centre and viewpoint access separately. Visibility varies with weather.",
        },
        {
          title: "nieuwpoort.be · Westfront, Nieuwpoort",
          url: "https://www.nieuwpoort.be/sluizencomplex-de-ganzepoot",
          note: "The geometry of the waterways helps explain how flooding became a wartime defence.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Belgium",
    countrySlug: "belgium",
    regionSlug: "oostduinkerke",
  },
  {
    slug: "oostduinkerke-follow-drinking-water-into-the-dunes-at-doornpanne",
    field: "nature",
    title: "Follow drinking water into the dunes at Doornpanne",
    place: "Doornpanne visitor centre",
    summary:
      "Part of the route from a dune to a drinking glass starts under your feet.",
    kernel:
      "Look for the low ground between the ridges where water can filter through sand. Look across a hollow at the next ridge. Which plants occupy the bottom and which ones hold the exposed crest? Take that difference back to the centre’s account of drinking water.",
    rootedness: "The coastal dunes form part of a working water supply system.",
    shift: "The coastal dunes form part of a working water supply system.",
    humanReturn:
      "Look for the low ground between the ridges where water can filter through sand.",
    responsibility: "Keep out of protected areas.",
    evidence:
      "The linked sources describe Doornpanne visitor centre and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 50 minutes.",
    participation: "Independent visit.",
    access:
      "Check visitor centre opening and follow the permitted public route. Check which walking circuit is open in the water catchment. Ask for a route map at the centre and stay outside fenced sections even where paths look continuous.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.aquaduin.be/nl/bezoekerscentrum-de-doornpanne",
      sources: [
        {
          title: "aquaduin.be · Doornpanne visitor centre",
          url: "https://www.aquaduin.be/nl/bezoekerscentrum-de-doornpanne",
          note: "Check visitor centre opening and follow the permitted public route. Keep out of protected areas.",
        },
        {
          title: "aquaduin.be · Doornpanne visitor centre",
          url: "https://www.aquaduin.be/nl/bezoekerscentrum-de-doornpanne/over-ons/onze-natuurgebieden/de-doornpanne",
          note: "The coastal dunes form part of a working water supply system.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Belgium",
    countrySlug: "belgium",
    regionSlug: "oostduinkerke",
  },
  {
    slug: "ribe-marshes-find-the-last-roof-in-ribe-from-the-cathedral-tower",
    field: "move",
    title: "Find the last roof in Ribe from the cathedral tower",
    place: "Ribe Cathedral",
    summary: "Find the last tiled roof before the marsh takes over.",
    kernel:
      "Look for the point where the red roofs give way to flat grassland. From the tower, follow a single road past the edge of town. See how far you can trace it towards the marshes before the land and sky merge.",
    rootedness:
      "The view sets the compact medieval town against the breadth of the marsh.",
    shift:
      "The view sets the compact medieval town against the breadth of the marsh.",
    humanReturn:
      "Look for the point where the red roofs give way to flat grassland.",
    responsibility: "High winds can limit access.",
    evidence:
      "The linked sources describe Ribe Cathedral and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check tower opening, stairs and service times. Ask specifically about the tower climb at Ribe Cathedral. A service can affect visitor access and the final ascent can be earlier than the building’s closing time.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.ribe-domkirke.dk/ribe-domsogn/aabningstider",
      sources: [
        {
          title: "ribe-domkirke.dk · Ribe Cathedral",
          url: "https://www.ribe-domkirke.dk/ribe-domsogn/aabningstider",
          note: "Check tower opening, stairs and service times. High winds can limit access.",
        },
        {
          title: "ribe-domkirke.dk · Ribe Cathedral",
          url: "https://www.ribe-domkirke.dk/visit/welcome",
          note: "The view sets the compact medieval town against the breadth of the marsh.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Denmark",
    countrySlug: "denmark",
    regionSlug: "ribe-marshes",
  },
  {
    slug: "ribe-marshes-follow-the-thatch-down-a-wall-at-the-wadden-sea-centre",
    field: "learn",
    title: "Follow the thatch down a wall at the Wadden Sea Centre",
    place: "Vadehavscentret, Vester Vedsted",
    summary: "Follow the thatch down from the roof until it becomes the wall.",
    kernel:
      "Stand beneath the eaves and see where the roof material turns the corner. Follow the thatch down the wall and compare its rough cut ends with the smooth sweep of the roof. Where does a material from the marsh begin to look like a building?",
    rootedness:
      "Reeds bring the texture of the surrounding marsh into the building itself.",
    shift:
      "Reeds bring the texture of the surrounding marsh into the building itself.",
    humanReturn:
      "Stand beneath the eaves and see where the roof material turns the corner.",
    responsibility: "Outdoor excursions require separate arrangements.",
    evidence:
      "The linked sources describe Vadehavscentret, Vester Vedsted and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 75 minutes.",
    participation: "Visit during public opening hours.",
    access:
      "Check exhibition hours. Allow time outside the Wadden Sea Centre before your ticketed visit. Excursions on the tidal flats require separate planning with the centre.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.vadehavscentret.dk/en/info/opening-hours/",
      sources: [
        {
          title: "vadehavscentret.dk · Vadehavscentret, Vester Vedsted",
          url: "https://www.vadehavscentret.dk/en/info/opening-hours/",
          note: "Check exhibition hours. Outdoor excursions require separate arrangements.",
        },
        {
          title: "dac.dk · Vadehavscentret, Vester Vedsted",
          url: "https://dac.dk/en/magazine/places/wadden-sea-centre-in-ribe-389",
          note: "Reeds bring the texture of the surrounding marsh into the building itself.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Denmark",
    countrySlug: "denmark",
    regionSlug: "ribe-marshes",
  },
  {
    slug: "gegharkunik-turn-towards-lake-sevan-on-the-sevanavank-steps",
    field: "move",
    title: "Turn towards Lake Sevan on the Sevanavank steps",
    place: "Sevanavank, Sevan",
    summary:
      "Look back towards the shore to see just how narrow the way in has become.",
    kernel:
      "Pause on the climb and watch the shoreline separate the churches from the mainland. Look back at the lake from a safe landing. Find the narrowest connection to the shore and see if you can trace the old outline of an island.",
    rootedness:
      "The peninsula’s narrow connection is easiest to see from above.",
    shift: "The peninsula’s narrow connection is easiest to see from above.",
    humanReturn:
      "Pause on the climb and watch the shoreline separate the churches from the mainland.",
    responsibility: "Respect services and local photography rules.",
    evidence:
      "The linked sources describe Sevanavank, Sevan and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Independent visit.",
    access:
      "Expect steps and winter ice. Check weather and access before leaving Sevan. Give services priority and follow local photography rules. Choose the shore instead if ice makes the climb unsafe.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://sevan-park.am/en/2019/05/17/sevanavank/",
      sources: [
        {
          title: "sevan-park.am · Sevanavank, Sevan",
          url: "https://sevan-park.am/en/2019/05/17/sevanavank/",
          note: "Expect steps and winter ice. Respect services and local photography rules.",
        },
        {
          title: "armenia.travel · Sevanavank, Sevan",
          url: "https://armenia.travel/articles/what-to-do-in-lake-sevan/",
          note: "The peninsula’s narrow connection is easiest to see from above.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Armenia",
    countrySlug: "armenia",
    regionSlug: "gegharkunik",
  },
  {
    slug: "gegharkunik-compare-two-carved-crosses-at-noratus",
    field: "witness",
    title: "Compare two carved crosses at Noratus",
    place: "Noratus, Gegharkunik",
    summary:
      "Find two carved crosses with the same motif and see where the hands that made them differed.",
    kernel:
      "Find the same leaf or knot on two stones and follow the cuts in different directions. Look for a change in the depth of the shadow inside the pattern. Step aside and notice where the same cut almost disappears as the angle of the light changes.",
    rootedness:
      "Small variations in the khachkars reveal individual decisions within a shared tradition.",
    shift:
      "Small variations in the khachkars reveal individual decisions within a shared tradition.",
    humanReturn:
      "Find the same leaf or knot on two stones and follow the cuts in different directions.",
    responsibility: "Give mourners space and leave the stones untouched.",
    evidence:
      "The linked sources describe Noratus, Gegharkunik and its setting. EA has not visited or confirmed availability for a particular date.",
    duration: "EA suggests 45 minutes.",
    participation: "Independent visit.",
    access:
      "This is a cemetery. Use existing paths and give families privacy. Keep off graves, leave the carved stones untouched and ask before taking photographs near other visitors.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://sevan-park.am/en/2019/05/17/noratus-cemetery/",
      sources: [
        {
          title: "sevan-park.am · Noratus, Gegharkunik",
          url: "https://sevan-park.am/en/2019/05/17/noratus-cemetery/",
          note: "This is a cemetery. Give mourners space and leave the stones untouched.",
        },
        {
          title: "visitarmenia.travel · Noratus, Gegharkunik",
          url: "https://visitarmenia.travel/en/sights/37",
          note: "Small variations in the khachkars reveal individual decisions within a shared tradition.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-27",
    },
    country: "Armenia",
    countrySlug: "armenia",
    regionSlug: "gegharkunik",
  },
];
export const guideBatch85: PublicExperience[] = records.map((guide) => ({
  ...guide,
  id: guide.slug,
  status: "public_guide",
  demo: false,
  ...guideImage(guide.slug),
}));
