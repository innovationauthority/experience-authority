import type { PublicExperience } from "./catalog";
import { guideImage } from "./media";
const records: Omit<
  PublicExperience,
  "id" | "status" | "demo" | "image" | "imageAlt"
>[] = [
  {
    slug: "cairo-read-the-nile-on-a-marble-column",
    field: "learn",
    title: "Read the Nile on a marble column in Cairo",
    place: "Cairo, Rawda Island Nilometer",
    summary:
      "A staircase spirals down towards a measuring instrument built on the scale of a room.",
    kernel:
      "Begin at the rim of the well on Rawda Island. Look for the changes in the shape of the shaft as it descends, then pick out the divisions on the central column. Imagine trying to read the water against one of those marks from the steps.",
    rootedness:
      "Before modern flood control, the height of the Nile helped officials anticipate what the land could produce and what taxes it could bear. The octagonal shaft measures nineteen cubits.",
    shift: "A flood reading had consequences far beyond this well.",
    humanReturn: "The distance between two marks once mattered to a harvest.",
    responsibility:
      "Use only the viewing levels staff open. The steps are steep and a descent is not guaranteed.",
    evidence:
      "Egypt’s antiquities ministry describes the measuring marks and ticketed entry. Museum With No Frontiers documents the well’s construction. Neither source guarantees access to the lowest steps.",
    duration: "30 minutes.",
    participation: "Ticketed monument visit.",
    access:
      "Check the ministry’s ticket hours for the Nilometer at the southern end of Rawda. Allow time for the island approach.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://egymonuments.gov.eg/en/monuments/rawda-island-nilometer/",
      sources: [
        {
          title: "Rawda Island Nilometer · Cairo",
          url: "https://egymonuments.gov.eg/en/monuments/rawda-island-nilometer/",
          note: "Check the ministry’s ticket hours for the Nilometer at the southern end of Rawda. Allow time for the island approach.",
        },
        {
          title: "Museum With No Frontiers · Monument history",
          url: "https://islamicart.museumwnf.org/database_item.php?id=monuments%3BISL%3Beg%3BMon01%3B1%3Ben",
          note: "Historical account of the measuring structure and its setting.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Egypt",
    countrySlug: "egypt",
    regionSlug: "cairo",
  },
  {
    slug: "cape-coast-cross-a-gap-in-the-canopy-at-kakum",
    field: "nature",
    title: "Cross a gap in the canopy at Kakum",
    place: "Cape Coast area, Kakum National Park",
    summary:
      "From the forest floor the crowns seem to meet. A suspended footbridge reveals how much air lies between them.",
    kernel:
      "At the visitor centre ask which bridges are open. Walk up with the park team and watch one tree change scale as you reach its branches. At a platform, look across the leaves for the spaces where light reaches the lower forest.",
    rootedness:
      "Kakum protects rainforest inland from Cape Coast. A series of seven suspended bridges gives visitors a view normally reserved for the canopy itself.",
    shift: "A forest has a remarkably uneven roof.",
    humanReturn:
      "Look for the patch of sunlight that makes it all the way down.",
    responsibility:
      "The climb and moving bridges demand secure footing and comfort with heights. Follow the guide’s spacing rules. Ask about a ground walk if needed.",
    evidence:
      "The park describes the seven bridges and guided visits. Ghana’s tourism authority places the park inland from Cape Coast. A particular crossing depends on conditions on the day.",
    duration: "Half a day including road travel.",
    participation: "Guided canopy crossing.",
    access:
      "Plan separate transport from Cape Coast, about 30 km away. Confirm departures, fees and weather with the park before leaving.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.kakumpark.com/plan-your-visit/",
      sources: [
        {
          title: "Kakum National Park · Cape Coast",
          url: "https://www.kakumpark.com/plan-your-visit/",
          note: "Plan separate transport from Cape Coast, about 30 km away. Confirm departures, fees and weather with the park before leaving.",
        },
        {
          title: "Visit Ghana · Kakum National Park",
          url: "https://visitghana.com/kakum-national-park/",
          note: "Regional approach and the park’s different walking options.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Ghana",
    countrySlug: "ghana",
    regionSlug: "cape-coast",
  },
  {
    slug: "cape-coast-print-a-length-of-batik",
    field: "make",
    title: "Print a length of batik in Cape Coast",
    place: "Cape Coast, Global Mamas",
    summary:
      "The colour that survives a dye bath can be the colour you started with.",
    kernel:
      "Choose a stamp with your teacher and decide how close together its impressions should sit. Try a short repeat before committing to a full row. When the wax comes out, look for the small seams of colour between impressions.",
    rootedness:
      "At Global Mamas in Cape Coast, batik makers teach the wax resist process they use in textile production. A slight change in pressure can alter a whole repeat.",
    shift: "The wax decides where the dye stops.",
    humanReturn: "Keep one imperfect join as a record of how your hands moved.",
    responsibility:
      "Follow the maker’s directions around wax and dye. Ask before photographing anyone at work.",
    evidence:
      "Global Mamas lists batiking in both Cape Coast and Kpong. The three-hour Cape Coast workshop is the basis for this guide. The maker sets the sequence and materials.",
    duration: "Three hours.",
    participation: "Booked workshop with a maker.",
    access:
      "Request the Cape Coast batiking session by name. Confirm the meeting point, teaching language and arrangements for taking the cloth home.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://globalmamas.org/cultural-workshops/",
      sources: [
        {
          title: "Global Mamas · Cape Coast",
          url: "https://globalmamas.org/cultural-workshops/",
          note: "Request the Cape Coast batiking session by name. Confirm the meeting point, teaching language and arrangements for taking the cloth home.",
        },
        {
          title: "Global Mamas · Visitor information",
          url: "https://globalmamas.org/handcrafting/hand-batiked-textiles/",
          note: "The makers’ account of wax printing and dyeing.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Ghana",
    countrySlug: "ghana",
    regionSlug: "cape-coast",
  },
  {
    slug: "hong-kong-island-walk-the-old-police-compound-at-tai-kwun",
    field: "witness",
    title: "Walk the old police compound at Tai Kwun",
    place: "Hong Kong Island, Tai Kwun",
    summary:
      "An open courtyard in Central was once part of a tightly controlled route through the city.",
    kernel:
      "Start on the Parade Ground. Count the doors and gates you can see before joining a heritage tour. Ask which ones connected the police station, magistracy and prison. At the end walk back to the same spot and find the route you took.",
    rootedness:
      "Hong Kong brought three linked institutions into this hillside compound. Their conversion into a centre for heritage and art changed who could pass through the site.",
    shift:
      "A restored building can keep its shape while its rules change completely.",
    humanReturn:
      "Remember the gate that used to divide two parts of the compound.",
    responsibility:
      "Individual buildings may close. Keep to public courtyards and the route offered on the day.",
    evidence:
      "Tai Kwun distinguishes its heritage overview from the longer architecture tour. This route uses the shorter format and the public Parade Ground.",
    duration: "About 45 minutes for the heritage tour.",
    participation: "Reserved heritage tour.",
    access:
      "Choose the heritage option on Tai Kwun’s public tour calendar. Reserve for the right language and check the meeting point in Central.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.taikwun.hk/cn/whats-on/detail/public-tours/31",
      sources: [
        {
          title: "Tai Kwun · Hong Kong Island",
          url: "https://www.taikwun.hk/cn/whats-on/detail/public-tours/31",
          note: "Choose the heritage option on Tai Kwun’s public tour calendar. Reserve for the right language and check the meeting point in Central.",
        },
        {
          title: "Tai Kwun · Visitor information",
          url: "https://www.taikwun.hk/en/about/programme-pillars/heritage",
          note: "Background on the preservation and reuse of the compound.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Hong Kong",
    countrySlug: "hong-kong",
    regionSlug: "hong-kong-island",
  },
  {
    slug: "seattle-walk-the-narrow-aisle-of-seattles-concorde",
    field: "learn",
    title: "Walk the narrow aisle of Seattle’s Concorde",
    place: "Seattle, The Museum of Flight · Concorde",
    summary:
      "Stand between two pairs of seats and consider how little space it took to cross the Atlantic at twice the speed of sound.",
    kernel:
      "Look along the fuselage from outside the aircraft first. On the public walkthrough count the seats across a row and compare the width of the window with your hand. Look back along the aisle before leaving.",
    rootedness:
      "The Museum of Flight preserves a British Airways Concorde in a city closely associated with Boeing. The shape that made supersonic flight practical gave passengers a surprisingly intimate cabin.",
    shift: "Speed had a visible cost in elbow room.",
    humanReturn:
      "Picture the cabin the next time you see that long pointed nose.",
    responsibility:
      "Ask about stairs and the narrow interior before joining the queue. Access to the flight deck is separate from the cabin walk.",
    evidence:
      "The museum identifies the aircraft, describes the walkthrough and publishes separate aircraft hours. A seat in the cockpit is outside that offer.",
    duration: "About 30 minutes within a museum visit.",
    participation: "Public exhibition visit.",
    access:
      "Enter through the Museum of Flight on East Marginal Way South. Check aircraft access early. Concorde can close before the rest of the museum.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.museumofflight.org/exhibits-and-events/exhibits/concorde",
      sources: [
        {
          title: "The Museum of Flight · Concorde · Seattle",
          url: "https://www.museumofflight.org/exhibits-and-events/exhibits/concorde",
          note: "Enter through the Museum of Flight on East Marginal Way South. Check aircraft access early. Concorde can close before the rest of the museum.",
        },
        {
          title: "Museum of Flight · Visitor information",
          url: "https://www.museumofflight.org/Visit/Hours-and-Admission",
          note: "Admission arrangements and general museum hours.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "seattle",
  },
  {
    slug: "chicago-find-the-bend-in-chicagos-river-on-a-model-of-the-city",
    field: "learn",
    title: "Find the bend in Chicago’s river on a model of the city",
    place: "Chicago, Chicago Architecture Center",
    summary:
      "Try tracing the river from the lake before the lights on the model start telling the story.",
    kernel:
      "At the Chicago Architecture Center find the lake edge first. Follow the channel inland to the fork and choose one bridge. Watch the light show, then step outside onto East Wacker Drive to see how much of that plan disappears at street level.",
    rootedness:
      "More than four thousand buildings make up the model. The gap between them left by the river is one of the easiest ways to orient yourself in the Loop.",
    shift: "On a model the river is a line. At a bridge it becomes a distance.",
    humanReturn:
      "See if you can point to the next crossing before you reach it.",
    responsibility:
      "The projection uses changing light and sound. Keep paths around the model clear for other visitors.",
    evidence:
      "The Center documents the scale model and its light show. The short comparison with the river outside is an independent suggestion.",
    duration: "30 to 45 minutes.",
    participation: "Public exhibition visit.",
    access:
      "Use the Center’s exhibition admission at 111 East Wacker Drive. Check opening hours and the next screening on arrival.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.architecture.org/visit-the-center/exhibitions/chicago-city-model-experience",
      sources: [
        {
          title: "Chicago Architecture Center · Chicago",
          url: "https://www.architecture.org/visit-the-center/exhibitions/chicago-city-model-experience",
          note: "Use the Center’s exhibition admission at 111 East Wacker Drive. Check opening hours and the next screening on arrival.",
        },
        {
          title: "Chicago Architecture Center · Plan your visit",
          url: "https://www.architecture.org/visit-the-center/",
          note: "Visitor entrance, exhibition admission and opening hours.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "chicago",
  },
  {
    slug: "sapporo-watch-sapporos-street-grid-light-up-from-mount-moiwa",
    field: "move",
    title: "Watch Sapporo’s street grid light up from Mount Moiwa",
    place: "Sapporo, Mount Moiwa Ropeway",
    summary:
      "At dusk a web of straight streets reaches the uneven edge of the mountains.",
    kernel:
      "Take the ropeway to the middle station and change for the summit. Pick one long avenue while there is still daylight. When its lamps come on, see how far you can follow it before the hillside breaks the line.",
    rootedness:
      "Sapporo’s central grid is hard to grasp from a single intersection. The mountain on the city’s southwestern side sets it against the wider plain.",
    shift: "The sharpest line in the view may be where the lights end.",
    humanReturn:
      "Keep the outline of one unlit hillside in mind on the ride down.",
    responsibility:
      "Wind can stop service and cloud can obscure the city entirely. The summit is colder than the streets below.",
    evidence:
      "The operator publishes live service status separately from its timetable. Neither predicts what will be visible from the summit.",
    duration: "Allow 90 minutes plus queues.",
    participation: "Independent ride.",
    access:
      "Check both stages of the ascent and the final descent on the operator’s live page. Aim to arrive before sunset.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://mt-moiwa.jp/status/",
      sources: [
        {
          title: "Mount Moiwa Ropeway · Sapporo",
          url: "https://mt-moiwa.jp/status/",
          note: "Check both stages of the ascent and the final descent on the operator’s live page. Aim to arrive before sunset.",
        },
        {
          title: "Mt Moiwa Ropeway · Visitor information",
          url: "https://mt-moiwa.jp/guide/",
          note: "Seasonal timetable, fares and the transfer between the two stages.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "sapporo",
  },
  {
    slug: "athens-run-an-early-lap-inside-marble-stadium",
    field: "move",
    title: "Run an early lap inside Athens’ marble stadium",
    place: "Athens, Panathenaic Stadium",
    summary:
      "There is a short morning window when visitors can put the long curve of the Panathenaic Stadium under their feet.",
    kernel:
      "Ask the entrance staff where to begin. Take the straight at a conversational pace and notice how long you can see the opposite end before the curve turns you back. Finish with a walk beside the lowest row.",
    rootedness:
      "The horseshoe plan of the ancient stadium survived its rebuilding for the first modern Olympic Games in 1896. The shape makes for a very different turn from a modern athletics oval.",
    shift:
      "The history is in the length of the straight as much as the marble.",
    humanReturn:
      "Remember the instant the far end of the track fills your view.",
    responsibility:
      "Wear running shoes and follow staff directions on track use. Race days and events take precedence.",
    evidence:
      "The stadium publishes a specific morning jogging window. This does not establish access to a closed training session or an event.",
    duration: "Up to one hour.",
    participation: "Morning stadium run.",
    access:
      "The stadium lists jogging from 8 to 9 am except on reserved days. Confirm entry conditions and any paperwork before travelling.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.panathenaicstadium.gr/en/frequent-questions/",
      sources: [
        {
          title: "Panathenaic Stadium · Athens",
          url: "https://www.panathenaicstadium.gr/en/frequent-questions/",
          note: "The stadium lists jogging from 8 to 9 am except on reserved days. Confirm entry conditions and any paperwork before travelling.",
        },
        {
          title: "Panathenaic Stadium · Visitor information",
          url: "https://www.panathenaicstadium.gr/en/other-activities/",
          note: "Activity arrangements beyond the regular sightseeing visit.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Greece",
    countrySlug: "greece",
    regionSlug: "athens",
  },
  {
    slug: "barcelona-walk-among-tall-cacti-above-barcelonas-port",
    field: "nature",
    title: "Walk among tall cacti above Barcelona’s port",
    place: "Barcelona, Jardins de Mossèn Costa i Llobera",
    summary:
      "A sheltered side of Montjuïc holds a garden of spines, heavy leaves and unexpected shade.",
    kernel:
      "Find the path that gives you a glimpse of the harbour. Stop at a branching cactus and compare its shadow with that of a palm. Move a few steps downhill and see how quickly the view opens towards the water.",
    rootedness:
      "The seaward slope gives the Costa i Llobera gardens a warm pocket in which succulents from different dry regions can grow outdoors.",
    shift: "A few metres of slope can change what thrives in a city.",
    humanReturn: "Notice which side of a plant casts the longest shadow.",
    responsibility:
      "Paths can be steep and exposed. Stay on them, leave space around spines and avoid the hottest hours.",
    evidence:
      "Barcelona’s municipal listings identify the garden, its hillside location and seasonal access. The suggested viewpoints depend on the entrances in use.",
    duration: "30 to 45 minutes.",
    participation: "Self-guided walk.",
    access:
      "Look up the open gates and seasonal closing time for Jardins de Mossèn Costa i Llobera before heading to Montjuïc.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://guia.barcelona.cat/es/detall/jardins-de-mossen-costa-i-llobera_99400181025.html",
      sources: [
        {
          title: "Jardins de Mossèn Costa i Llobera · Barcelona",
          url: "https://guia.barcelona.cat/es/detall/jardins-de-mossen-costa-i-llobera_99400181025.html",
          note: "Look up the open gates and seasonal closing time for Jardins de Mossèn Costa i Llobera before heading to Montjuïc.",
        },
        {
          title: "Ajuntament de Barcelona · Visitor information",
          url: "https://ajuntament.barcelona.cat/sants-montjuic/es/guia-del-distrito/equipamientos-por-temas/listado/jardins-de-mossen-costa-i-llobera-99400181025",
          note: "District listing for the gardens and their location.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Spain",
    countrySlug: "spain",
    regionSlug: "barcelona",
  },
  {
    slug: "doha-follow-the-shade-through-dohas-oxygen-park",
    field: "restore",
    title: "Follow the shade through Doha’s Oxygen Park",
    place: "Doha, Oxygen Park · Education City",
    summary:
      "The most useful landmark in this park is the point where a planted hill becomes a roof.",
    kernel:
      "Enter from Education City and follow a lower path towards the covered section. Notice how the light on the paving changes before the roof is directly overhead. Compare the air there with the next open stretch.",
    rootedness:
      "The park uses changes in ground level and covered routes to make room for outdoor movement on the university campus west of central Doha.",
    shift: "Shade can be part of the ground plan of a city.",
    humanReturn: "Look back at the hill and find the path hidden inside it.",
    responsibility:
      "Only parts of the route are sheltered. Avoid heat alerts and observe any reserved sessions.",
    evidence:
      "Visit Qatar identifies the park and its location in Education City. The proposed walking time is an estimate for a short circuit.",
    duration: "30 to 45 minutes.",
    participation: "Independent park walk.",
    access:
      "Check public opening periods for Oxygen Park in Education City, Al Rayyan. Choose a cooler part of the day and check campus access.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://visitqatar.com/intl-en/things-to-do/family-break/parks/oxygen-park",
      sources: [
        {
          title: "Oxygen Park · Education City · Doha",
          url: "https://visitqatar.com/intl-en/things-to-do/family-break/parks/oxygen-park",
          note: "Check public opening periods for Oxygen Park in Education City, Al Rayyan. Choose a cooler part of the day and check campus access.",
        },
        {
          title: "Visit Qatar · Visitor information",
          url: "https://visitqatar.com/intl-en/plan-your-trip/education/universities/education-city",
          note: "Education City campus setting and visitor orientation.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Qatar",
    countrySlug: "qatar",
    regionSlug: "doha",
  },
  {
    slug: "toronto-walk-from-desert-plants-to-palms-at-allan-gardens",
    field: "restore",
    title: "Walk from desert plants to palms at Allan Gardens",
    place: "Toronto, Allan Gardens Conservatory",
    summary:
      "In a Toronto winter a handful of connected rooms can change the air around you almost instantly.",
    kernel:
      "Find the arid collection first. Compare the thickness of a cactus stem with the thinnest leaf you can find on the way towards the Palm House. Look up at the ribs of the dome before moving on to the next greenhouse.",
    rootedness:
      "The conservatory brings several growing environments together in a public garden east of downtown Toronto. The historic central glasshouse joins the collection at very different scales.",
    shift: "A pane of glass can separate two climates.",
    humanReturn: "Watch for condensation where one room meets another.",
    responsibility:
      "Stay on the paths and leave the plants untouched. Some connecting doors or rooms may close for maintenance.",
    evidence:
      "The City identifies the greenhouse collections. Friends of Allan Gardens provides local visiting information. The sequence depends on which houses are open.",
    duration: "30 to 45 minutes.",
    participation: "Independent visit.",
    access:
      "Use the City’s current conservatory hours. Check room closures and the entrance in use before visiting Carlton Street.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/gardens-and-horticulture/conservatories/allan-gardens-conservatory/?WT.rd_id=%2Fexplore-enjoy%2Fparks-gardens-beaches%2Fgardens-and-horticulture%2Fconservatories%2Fallan-gardens-conservatory%2F",
      sources: [
        {
          title: "Allan Gardens Conservatory · Toronto",
          url: "https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/gardens-and-horticulture/conservatories/allan-gardens-conservatory/?WT.rd_id=%2Fexplore-enjoy%2Fparks-gardens-beaches%2Fgardens-and-horticulture%2Fconservatories%2Fallan-gardens-conservatory%2F",
          note: "Use the City’s current conservatory hours. Check room closures and the entrance in use before visiting Carlton Street.",
        },
        {
          title: "Friends of Allan Gardens · Visit the gardens",
          url: "https://www.friendsofallangardens.ca/plan-your-vist",
          note: "Local visitor information for arriving at the conservatory.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Canada",
    countrySlug: "canada",
    regionSlug: "toronto",
  },
  {
    slug: "buenos-aires-let-a-red-bridge-disappear-behind-the-trees-in-palermo",
    field: "restore",
    title: "Let a red bridge disappear behind the trees in Palermo",
    place: "Buenos Aires, Jardín Japonés · Palermo",
    summary:
      "Choose one detail across the pond and see how often the garden hides it from view.",
    kernel:
      "Start where you first see a bridge reflected in the water. Stay on the perimeter path for a few minutes before looking for it again. When it reappears, compare the height of its arch with the curve in the pond.",
    rootedness:
      "Buenos Aires’ Japanese Garden in Palermo uses planted islands, bridges and framed views to make a relatively short circuit feel much longer.",
    shift: "The best view can be the one that takes a little while to return.",
    humanReturn: "Carry away the shape of a bridge doubled in water.",
    responsibility:
      "Follow marked paths and keep off planted edges. Check access before crossing any steep bridge.",
    evidence:
      "The garden publishes admission details and closures. This is a self-guided circuit, independent of workshops or restaurant reservations.",
    duration: "About 45 minutes.",
    participation: "Independent visit.",
    access:
      "Confirm current admission and closure notices with Jardín Japonés before going to Avenida Casares. The garden circuit can stand alone.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://jardinjapones.org.ar/",
      sources: [
        {
          title: "Jardín Japonés · Palermo · Buenos Aires",
          url: "https://jardinjapones.org.ar/",
          note: "Confirm current admission and closure notices with Jardín Japonés before going to Avenida Casares. The garden circuit can stand alone.",
        },
        {
          title: "Jardín Japonés · Visitor information",
          url: "https://jardinjapones.org.ar/contacto/",
          note: "Visitor contacts and location for the garden entrance.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Argentina",
    countrySlug: "argentina",
    regionSlug: "buenos-aires",
  },
  {
    slug: "recife-walk-between-ceramic-figures-in-a-former-brickworks",
    field: "witness",
    title: "Walk between ceramic figures in a former Recife brickworks",
    place: "Recife, Oficina Francisco Brennand",
    summary:
      "A line of fired clay forms leads from the scale of a single object to the scale of a building.",
    kernel:
      "Begin along a covered gallery at Oficina Francisco Brennand. Find a form that repeats and look for the small shift in colour between two versions. Follow it into the open air and see how the old industrial walls change its scale.",
    rootedness:
      "Francisco Brennand turned a family ceramics works in Várzea into a place to make and display sculpture. The kiln, the walls and the objects share a material history.",
    shift: "Clay can hold up the room and fill it at the same time.",
    humanReturn: "Keep one variation in the glaze that made you stop.",
    responsibility:
      "Stay within the visitor circuit. Production spaces may be restricted and outdoor stretches are exposed.",
    evidence:
      "The Oficina gives directions to its Várzea site and distinguishes it from the waterfront sculpture park. The shapes on view may change.",
    duration: "Allow two hours.",
    participation: "Museum visit.",
    access:
      "Head to the Oficina in Várzea, distinct from the sculpture park across the water from Recife Antigo. The visitor page lists Tuesday to Sunday with ticket sales ending before closing.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://oficinafranciscobrennand.org.br/visite/",
      sources: [
        {
          title: "Oficina Francisco Brennand · Recife",
          url: "https://oficinafranciscobrennand.org.br/visite/",
          note: "Head to the Oficina in Várzea, distinct from the sculpture park across the water from Recife Antigo. The visitor page lists Tuesday to Sunday with ticket sales ending before closing.",
        },
        {
          title: "Oficina Francisco Brennand · Visitor information",
          url: "https://oficinafranciscobrennand.org.br/",
          note: "The institution’s account of the site and its collections.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Brazil",
    countrySlug: "brazil",
    regionSlug: "recife",
  },
  {
    slug: "muscat-look-for-regional-details-in-omani-dress",
    field: "witness",
    title: "Look for regional details in Omani dress in Muscat",
    place: "Muscat, Bait Al Zubair",
    summary:
      "At Bait Al Zubair a cuff or a neckline can be a better starting point than a whole display case.",
    kernel:
      "Begin in the main collection at Bait Al Bagh. Find two garments with labels identifying different places. Compare the placement of the decoration and see which details are repeated in the jewellery nearby.",
    rootedness:
      "The family collection brings objects from different parts of Oman together in Old Muscat. Provenance on a label gives a more precise account of a garment than a single national description can.",
    shift: "A border on a sleeve can narrow a story to a particular place.",
    humanReturn:
      "Remember one detail together with the location given on its label.",
    responsibility:
      "Respect photography restrictions and use the labels for attribution. Displays rotate and dress alone does not identify a person’s origin.",
    evidence:
      "Bait Al Zubair describes its ethnographic collection and visitor access. A specific pair of garments cannot be guaranteed.",
    duration: "About an hour.",
    participation: "Museum visit.",
    access:
      "Consult the museum’s visitor page for admission and the buildings open that day. The published weekly closure is Friday.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.baitalzubair.com/Booking/plan-your-visit",
      sources: [
        {
          title: "Bait Al Zubair · Muscat",
          url: "https://www.baitalzubair.com/Booking/plan-your-visit",
          note: "Consult the museum’s visitor page for admission and the buildings open that day. The published weekly closure is Friday.",
        },
        {
          title: "Bait Al Zubair · Visitor information",
          url: "https://www.baitalzubair.com/Museum/Museum",
          note: "Scope of the family collection and the museum’s different buildings.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Oman",
    countrySlug: "oman",
    regionSlug: "muscat",
  },
  {
    slug: "tainan-find-the-old-lift-dial-in-tainans-hayashi-store",
    field: "learn",
    title: "Find the old lift dial in Tainan’s Hayashi store",
    place: "Tainan, Hayashi Department Store",
    summary:
      "A pointer on a half circle once told shoppers which floor a small lift had reached.",
    kernel:
      "Walk into Hayashi and find the floor indicator above the lift. Compare the arc swept by the pointer with the straight line of buttons you would expect today. Carry that search for old fittings up the stairs if the lift is busy.",
    rootedness:
      "In 1930s Tainan, a multistorey department store made vertical travel part of a shopping trip. Traces of that novelty remain in a building now selling contemporary goods.",
    shift: "An ordinary floor number was once a public performance.",
    humanReturn:
      "Notice the tiny piece of machinery everyone waiting had to watch.",
    responsibility:
      "Keep the lift clear for people who need it. Operation of the original mechanism and roof access can vary.",
    evidence:
      "Travel Tainan describes the original lift indicator. The dial can be of interest even when the lift is out of service.",
    duration: "20 to 30 minutes.",
    participation: "Self-guided visit during trading hours.",
    access:
      "Check current store hours on the city listing for Zhongyi Road. Look for the indicator from a public landing.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.twtainan.net/en/attractions/detail/4403/",
      sources: [
        {
          title: "Hayashi Department Store · Tainan",
          url: "https://www.twtainan.net/en/attractions/detail/4403/",
          note: "Check current store hours on the city listing for Zhongyi Road. Look for the indicator from a public landing.",
        },
        {
          title: "Travel Tainan · Visitor information",
          url: "https://www.twtainan.net/en/tours/tour/295/",
          note: "The historic centre around the store and Confucius Temple.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Taiwan",
    countrySlug: "taiwan",
    regionSlug: "tainan",
  },
  {
    slug: "quebec-city-step-from-a-quebec-jail-into-a-victorian-library",
    field: "witness",
    title: "Step from a Québec jail into a Victorian library",
    place: "Québec City, Morrin Centre",
    summary:
      "Start with writing scratched into a floor and finish with writing bound in leather.",
    kernel:
      "Choose a discovery tour covering the cells and library. Look down at the surviving graffiti before climbing towards the books. Ask the guide where the college fitted between these two uses of the same building.",
    rootedness:
      "Québec’s former common gaol became home to Morrin College and a literary society. Each institution had a different idea of who should have access to a room and its contents.",
    shift: "The same address kept people in and later lent books out.",
    humanReturn:
      "Think about whose writing was deliberately preserved and whose survived by chance.",
    responsibility:
      "Ask about stairs and narrow spaces. Leave marks in the former cells untouched and respect readers in the library.",
    evidence:
      "The Morrin Centre describes visits to the cells, college and library. Special performances follow separate programmes.",
    duration: "Allow an hour.",
    participation: "Guided discovery tour.",
    access:
      "Choose a scheduled guided visit in your preferred language on Chaussée des Écossais. Confirm the rooms included before booking.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.morrin.org/en/guided-tours/",
      sources: [
        {
          title: "Morrin Centre · Québec City",
          url: "https://www.morrin.org/en/guided-tours/",
          note: "Choose a scheduled guided visit in your preferred language on Chaussée des Écossais. Confirm the rooms included before booking.",
        },
        {
          title: "Morrin Centre · Visitor information",
          url: "https://www.morrin.org/en/rates-opening-hours/",
          note: "Current visiting hours and admission categories.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Canada",
    countrySlug: "canada",
    regionSlug: "quebec-city",
  },
  {
    slug: "cape-town-find-a-lost-street-on-the-district-six-floor-map",
    field: "witness",
    title: "Find a lost Cape Town street on the District Six floor map",
    place: "Cape Town, District Six Museum",
    summary:
      "Start with one street name and give it time to become an address again.",
    kernel:
      "At the museum find a stretch of the floor map with a handwritten annotation. Look up for a corresponding street sign. On a booked tour, listen for a specific journey to school, to work or to a neighbour’s door.",
    rootedness:
      "Forced removals under apartheid dispersed the residents of District Six. Former residents have helped the museum locate memories in streets whose physical traces were largely erased.",
    shift: "A map can record the relationships that made a neighbourhood work.",
    humanReturn:
      "Keep the street name with the story its contributor chose to share.",
    responsibility:
      "Respect the limits of what people volunteer. Seek permission for recordings or portraits and book an outdoor walk separately.",
    evidence:
      "The museum distinguishes ordinary admission from a prearranged visit with a former resident. No person or particular testimony is promised.",
    duration: "Allow 60 to 90 minutes.",
    participation: "Museum visit with optional guide.",
    access:
      "Use the museum on Buitenkant Street. Self-guided admission is available. A former resident as guide requires a specific advance request and additional fee.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.districtsix.co.za/museum-information/",
      sources: [
        {
          title: "District Six Museum · Cape Town",
          url: "https://www.districtsix.co.za/museum-information/",
          note: "Use the museum on Buitenkant Street. Self-guided admission is available. A former resident as guide requires a specific advance request and additional fee.",
        },
        {
          title: "District Six Museum · Visitor information",
          url: "https://www.districtsix.co.za/group-visits/",
          note: "Separate arrangements for groups and guided visits.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "South Africa",
    countrySlug: "south-africa",
    regionSlug: "cape-town",
  },
  {
    slug: "gothenburg-order-the-days-shellfish-under-gothenburgs-fish-church-roof",
    field: "taste",
    title: "Order the day’s shellfish under Gothenburg’s fish church roof",
    place: "Gothenburg, Feskekörka",
    summary: "Choose a seafood counter before choosing a table in Feskekörka.",
    kernel:
      "Walk the length of the hall and see which shellfish appear at more than one stall. Ask what arrived cooked and what is sold ready to eat. If prawns are on offer, try the first one plain before adding anything to it.",
    rootedness:
      "A steep roof and a line of pointed windows earned this market beside the canal its local name. The fish trade and restaurant service still share the hall on different terms.",
    shift:
      "A fish counter tells you more about today’s supply than a fixed menu can.",
    humanReturn:
      "Remember the shellfish the seller suggested and where it came from.",
    responsibility:
      "Confirm shellfish allergies and cross-contact before ordering. Species, origin and prices change with supply.",
    evidence:
      "Feskekörka lists its fishmongers and restaurants separately. The day’s catch and its provenance are questions for the seller.",
    duration: "30 to 60 minutes.",
    participation: "Counter purchase or restaurant booking.",
    access:
      "Check individual counter hours. Reserve a restaurant seat separately if you want table service instead of a purchase from the fishmonger.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://www.feskekorka.se/en",
      sources: [
        {
          title: "Feskekörka · Gothenburg",
          url: "https://www.feskekorka.se/en",
          note: "Check individual counter hours. Reserve a restaurant seat separately if you want table service instead of a purchase from the fishmonger.",
        },
        {
          title: "Feskekörka · Visitor information",
          url: "https://www.feskekorka.se/en/bokning",
          note: "Separate restaurant booking options within the market.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Sweden",
    countrySlug: "sweden",
    regionSlug: "gothenburg",
  },
  {
    slug: "santiago-climb-santiagos-cerro-san-cristobal-by-funicular",
    field: "move",
    title: "Climb Santiago’s Cerro San Cristóbal by funicular",
    place: "Santiago, Funicular de Santiago",
    summary:
      "Start at the edge of Bellavista and watch the city drop between the trees.",
    kernel:
      "At Pío Nono look up the line before boarding. Notice how the car floor is stepped to suit the incline. On the way up, wait for the moment when the roofs behind you begin to look level with one another.",
    rootedness:
      "The funicular opened in 1925 to carry people up the flank of Santiago’s Metropolitan Park. A railway built for one slope makes the relationship between the neighbourhood and the hill unusually clear.",
    shift: "The first clue to the gradient is inside the carriage.",
    humanReturn: "Look for the same alignment of streets from the top.",
    responsibility:
      "Ask about boarding steps. The cable car is a different service and a return seat depends on operations.",
    evidence:
      "The operator documents the hillside railway and maintenance schedule. This visit covers the funicular only.",
    duration: "About an hour with a short summit stop.",
    participation: "Independent ride.",
    access:
      "Start at Pío Nono 450. Check the last downhill service and ticket type. The operator lists maintenance on the first Monday of the month.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://funicularsantiago.cl/",
      sources: [
        {
          title: "Funicular de Santiago · Santiago",
          url: "https://funicularsantiago.cl/",
          note: "Start at Pío Nono 450. Check the last downhill service and ticket type. The operator lists maintenance on the first Monday of the month.",
        },
        {
          title: "Funicular Santiago · Visitor information",
          url: "https://funicularsantiago.cl/blog/la-mejor-forma-de-visitar-el-cerro-san-cristobal-y-sus-atractivos/",
          note: "Summit orientation and activities reached from the upper station.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Chile",
    countrySlug: "chile",
    regionSlug: "santiago",
  },
  {
    slug: "toronto-walk-a-new-shoreline-at-torontos-leslie-street-spit",
    field: "nature",
    title: "Walk a new shoreline at Toronto’s Leslie Street Spit",
    place: "Toronto, Tommy Thompson Park",
    summary:
      "Follow the edge of a peninsula made from the city’s own construction material.",
    kernel:
      "From the Leslie Street gate take the signed public path towards the first clear view of sheltered water. Compare the broken hard edge facing the lake with the reeds on the quieter side. Return the same way rather than trying to reach the tip before closing.",
    rootedness:
      "Fill extending into Lake Ontario created the ground of Tommy Thompson Park. Water, wind and nesting birds have given different parts of the spit very different lives.",
    shift:
      "A city can build land without deciding everything that grows on it.",
    humanReturn: "Notice which side of a small point the birds choose.",
    responsibility:
      "Respect nesting closures, keep well back from birds and leave pets at home. No playback or flash near wildlife.",
    evidence:
      "The park publishes gate hours and wildlife rules. The partial walk avoids relying on access to the far end of the peninsula.",
    duration: "Allow 90 minutes for a partial out-and-back walk.",
    participation: "Self-guided walk.",
    access:
      "Check gate hours first. Weekday access generally begins late in the afternoon, with longer weekend hours. Plan a daylight return.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://tommythompsonpark.ca/visitor-information/",
      sources: [
        {
          title: "Tommy Thompson Park · Toronto",
          url: "https://tommythompsonpark.ca/visitor-information/",
          note: "Check gate hours first. Weekday access generally begins late in the afternoon, with longer weekend hours. Plan a daylight return.",
        },
        {
          title: "Tommy Thompson Park · Visitor information",
          url: "https://tommythompsonpark.ca/",
          note: "Background to the Leslie Street Spit and its habitats.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Canada",
    countrySlug: "canada",
    regionSlug: "toronto",
  },
  {
    slug: "milan-slip-behind-the-brera-galleries-into-a-botanical-garden",
    field: "restore",
    title: "Slip behind the Brera galleries into a botanical garden",
    place: "Milan, Orto Botanico di Brera",
    summary:
      "Leave the busy courtyard for a short circuit of paths and labelled beds.",
    kernel:
      "Follow signs for the Orto Botanico from Via Brera. Pick the narrowest path open to visitors and follow it to a cross path. Read a plant label, then step back far enough to see the pattern of the beds around it.",
    rootedness:
      "The university garden sits inside Milan’s Brera complex. Its close arrangement of specimens belongs to a place for comparing plants as much as to a place for taking a break.",
    shift: "The order of the beds is part of the collection.",
    humanReturn:
      "Look at the shape of the whole garden before returning to the street.",
    responsibility:
      "Stay on the narrow paths. Teaching, weather and maintenance can restrict entry.",
    evidence:
      "The university lists garden entrances and seasonal notices. Admission to the art museum is a different visit.",
    duration: "20 to 40 minutes.",
    participation: "Independent visit.",
    access:
      "Check seasonal hours and temporary closures with the university. The garden lists entrances at Via Brera 28 and Via Fratelli Gabba 10.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://ortibotanici.unimi.it/home/orto-botanico-di-brera/visita-lorto-brera/",
      sources: [
        {
          title: "Orto Botanico di Brera · Milan",
          url: "https://ortibotanici.unimi.it/home/orto-botanico-di-brera/visita-lorto-brera/",
          note: "Check seasonal hours and temporary closures with the university. The garden lists entrances at Via Brera 28 and Via Fratelli Gabba 10.",
        },
        {
          title: "Università degli Studi di Milano · Visitor information",
          url: "https://ortibotanici.unimi.it/",
          note: "The university’s network of botanical gardens and teaching collections.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "milan",
  },
  {
    slug: "detroit-listen-for-the-rooms-behind-detroits-motown-records",
    field: "gather",
    title: "Listen for the rooms behind Detroit’s Motown records",
    place: "Detroit, Motown Museum",
    summary:
      "A small house on West Grand Boulevard held a surprising number of jobs.",
    kernel:
      "Join a museum tour and ask where a song moved between its arrangement, recording and release. As the guide connects those tasks to the rooms, try to picture how many people had to find space around a single microphone.",
    rootedness:
      "Hitsville U.S.A. brought musicians, producers and the business of a record company together in a residential part of Detroit. The domestic scale is an important part of the story.",
    shift:
      "A familiar recording starts to sound like a room full of decisions.",
    humanReturn: "Listen for one backing part you rarely hear on its own.",
    responsibility:
      "Studio A access depends on the route in use. Follow museum rules on photography and recording.",
    evidence:
      "The museum describes an hour-long guided visit with changing displays. Access to individual rooms is determined on site.",
    duration: "About an hour.",
    participation: "Timed museum tour.",
    access:
      "Admission is by guided tour. Book a dated slot and check the current entrance, ticket rules and which spaces are open.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.motownmuseum.org/visit/",
      sources: [
        {
          title: "Motown Museum · Detroit",
          url: "https://www.motownmuseum.org/visit/",
          note: "Admission is by guided tour. Book a dated slot and check the current entrance, ticket rules and which spaces are open.",
        },
        {
          title: "Motown Museum · Visitor information",
          url: "https://www.motownmuseum.org/museum-guidelines/",
          note: "Hours, ticket rules and visitor guidelines.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "detroit",
  },
  {
    slug: "detroit-trace-a-downtown-block-from-above-on-the-people-mover",
    field: "move",
    title: "Trace a downtown Detroit block from above on the People Mover",
    place: "Detroit, Detroit People Mover",
    summary:
      "Watch the same corner go from pavement to rooftop in a short elevated ride.",
    kernel:
      "Choose an open station in the downtown loop. Before boarding pick a building with a distinctive roof. As the train turns between blocks follow the service alleys behind it, then come back down to see the front door.",
    rootedness:
      "Detroit’s elevated railway turns through a tight group of downtown streets. It runs close enough to upper floors to reveal the backs and sides of buildings normally seen from below.",
    shift: "An alley can explain the shape of an entire block.",
    humanReturn:
      "Find the corner where the railway appears to slip between buildings.",
    responsibility:
      "Check lift operation if you need step-free access. Stay behind platform markings and keep doors clear.",
    evidence:
      "The transit authority publishes the route and temporary station closures. The view from the train is the focus of this ride.",
    duration: "Allow 20 to 30 minutes.",
    participation: "Public elevated train ride.",
    access:
      "Read the service alerts before choosing stations. Recent notices include closures at Cadillac Center and Millender Center. Check the return stop as well.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.thepeoplemover.com/schedule",
      sources: [
        {
          title: "Detroit People Mover · Detroit",
          url: "https://www.thepeoplemover.com/schedule",
          note: "Read the service alerts before choosing stations. Recent notices include closures at Cadillac Center and Millender Center. Check the return stop as well.",
        },
        {
          title: "Detroit People Mover · Visitor information",
          url: "https://www.thepeoplemover.com/about",
          note: "Route context and role of the elevated downtown system.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "detroit",
  },
  {
    slug: "abu-dhabi-watch-the-tide-between-the-roots-at-jubail",
    field: "nature",
    title: "Watch the tide between the roots at Jubail",
    place: "Abu Dhabi, Jubail Mangrove Park",
    summary:
      "A short stretch of boardwalk can reveal two quite different versions of Abu Dhabi’s shore.",
    kernel:
      "Pause at an open view of the mud and find the small upright roots protruding through it. Walk towards a deeper channel and look back at the line where water meets the trees. A higher tide changes how much of that structure is visible.",
    rootedness:
      "Between Yas and Saadiyat, Jubail’s mangroves form a living edge to the coastline. The boardwalk lets visitors cross the habitat without stepping onto its root systems.",
    shift: "A tree’s most interesting parts here may be at ankle height.",
    humanReturn: "Remember the pattern of air roots across the mud.",
    responsibility:
      "Stay on the raised route. Leave wildlife undisturbed and avoid the hottest hours. Boat activities require separate arrangements.",
    evidence:
      "The park documents boardwalk access and mangrove habitat. Water level and wildlife sightings depend on the visit.",
    duration: "Allow about an hour.",
    participation: "Boardwalk visit.",
    access:
      "Choose a boardwalk ticket at Jubail Mangrove Park. Check current entry slots, tides and weather before travelling to the island.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://jubailisland.ae/jubail-mangrove-park/",
      sources: [
        {
          title: "Jubail Mangrove Park · Abu Dhabi",
          url: "https://jubailisland.ae/jubail-mangrove-park/",
          note: "Choose a boardwalk ticket at Jubail Mangrove Park. Check current entry slots, tides and weather before travelling to the island.",
        },
        {
          title: "Jubail Mangrove Park · Visitor information",
          url: "https://jubailisland.ae/jmp-contact/",
          note: "Park location and direct visitor enquiries.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United Arab Emirates",
    countrySlug: "united-arab-emirates",
    regionSlug: "abu-dhabi",
  },
  {
    slug: "muscat-look-for-the-moving-parts-of-muscats-opera-house",
    field: "gather",
    title: "Look for the moving parts of Muscat’s opera house",
    place: "Muscat, Royal Opera House Muscat",
    summary:
      "A hall built for both staged opera and orchestral music has to change its shape.",
    kernel:
      "On a house tour ask where the stage ends when an orchestra takes over. Look from the front rows towards the upper levels and see which surfaces direct your eye back to the performers. Ask which elements move between programmes.",
    rootedness:
      "The Royal Opera House Muscat accommodates different traditions of performance in a single auditorium. Its conversion between formats is part of the architecture visitors can ask about.",
    shift: "A concert hall can be a piece of machinery.",
    humanReturn: "Picture the same seat facing two very different stages.",
    responsibility:
      "Backstage access is excluded and a live conversion is not part of the tour. Observe house dress and photography rules.",
    evidence:
      "The opera house identifies auditorium availability as a condition of the tour. It explicitly excludes backstage spaces.",
    duration: "Allow an hour including entry.",
    participation: "Guided house visit.",
    access:
      "The opera house lists public tours Saturday to Thursday. Confirm auditorium availability before going. A performance ticket is separate.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.rohmuscat.org.om/en/HouseTours",
      sources: [
        {
          title: "Royal Opera House Muscat · Muscat",
          url: "https://www.rohmuscat.org.om/en/HouseTours",
          note: "The opera house lists public tours Saturday to Thursday. Confirm auditorium availability before going. A performance ticket is separate.",
        },
        {
          title: "Royal Opera House Muscat · Visitor information",
          url: "https://rohmuscat.org.om/en/HouseTours/Pages/Tour2026.aspx",
          note: "House tour arrangements and current visitor options.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Oman",
    countrySlug: "oman",
    regionSlug: "muscat",
  },
  {
    slug: "taichung-follow-a-wall-into-the-ceiling",
    field: "learn",
    title: "Follow a wall into the ceiling in Taichung",
    place: "Taichung, National Taichung Theater",
    summary:
      "Try to find the point at which one room of the National Taichung Theater becomes the next.",
    kernel:
      "Join an architecture tour and choose a single curve at floor level. Trace it upwards until it opens into another volume. Ask the guide how builders supported that shape while it was taking form.",
    rootedness:
      "The opera house designed by Toyo Ito uses a continuous system of curving surfaces. The public foyers let visitors see that idea at the scale of their own bodies.",
    shift: "A wall can guide movement without making a corner.",
    humanReturn:
      "Look back from the next level for a curve you first saw from below.",
    responsibility:
      "Access beyond public space depends on rehearsals and the booked tour. Check step-free arrangements in advance.",
    evidence:
      "The theatre specifies advance arrangements for English tours. Only some early afternoon slots can enter a performance space.",
    duration: "60 to 75 minutes.",
    participation: "Advance group architecture tour.",
    access:
      "Reserve an English tour at least 30 days ahead and confirm group size and deposit. Only selected 2 pm tours from Tuesday to Friday can include the auditorium.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.npac-ntt.org/en/visit/tour/introduction/content/c-WfRrjNb7VUn",
      sources: [
        {
          title: "National Taichung Theater · Taichung",
          url: "https://www.npac-ntt.org/en/visit/tour/introduction/content/c-WfRrjNb7VUn",
          note: "Reserve an English tour at least 30 days ahead and confirm group size and deposit. Only selected 2 pm tours from Tuesday to Friday can include the auditorium.",
        },
        {
          title: "National Taichung Theater · Visitor information",
          url: "https://www.npac-ntt.org/visit/tour/introduction/content/c-SpBc4ZFkwnK",
          note: "English-language tour conditions and booking details.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Taiwan",
    countrySlug: "taiwan",
    regionSlug: "taichung",
  },
  {
    slug: "hiroshima-cross-a-miniature-valley-at-hiroshimas-shukkeien",
    field: "restore",
    title: "Cross a miniature valley at Hiroshima’s Shukkeien",
    place: "Hiroshima, Shukkeien",
    summary:
      "An arch in the middle of a pond gives a small garden the depth of a landscape.",
    kernel:
      "Walk the near bank until the stone bridge sits against the trees. Follow the open path around the pond and watch the islands shift against one another. Cross the arch if conditions permit, then look back towards the place you started.",
    rootedness:
      "Shukkeien uses compressed views of hills, valleys and water to suggest much greater distances. Each turn gives another part of the garden a turn as the horizon.",
    shift: "Walking a few metres can move a whole island in the composition.",
    humanReturn: "Keep two views of the same bridge from opposite banks.",
    responsibility:
      "Stone surfaces and the arch can be steep or slippery. Use the bank path if a crossing is unsuitable.",
    evidence:
      "The garden publishes the history of its landscape design and separate seasonal entry times. The bank path offers a view without crossing the arch.",
    duration: "45 to 60 minutes.",
    participation: "Independent visit.",
    access:
      "Check seasonal last entry. The garden lists a closure from 29 to 31 December. Allow time to finish the circuit before the gates close.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://shukkeien.jp/guide/",
      sources: [
        {
          title: "Shukkeien · Hiroshima",
          url: "https://shukkeien.jp/guide/",
          note: "Check seasonal last entry. The garden lists a closure from 29 to 31 December. Allow time to finish the circuit before the gates close.",
        },
        {
          title: "Shukkeien · Visitor information",
          url: "https://shukkeien.jp/introduction/",
          note: "The history and composition of Hiroshima’s landscape garden.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "hiroshima",
  },
  {
    slug: "yokohama-pause-for-tea-among-yokohamas-transplanted-buildings",
    field: "restore",
    title: "Pause for tea among Yokohama’s transplanted buildings",
    place: "Yokohama, Sankeien",
    summary:
      "Let a cup of tea mark the halfway point of a walk through Sankeien.",
    kernel:
      "Choose an open tea stop on the garden map. Before sitting down find a roofline across the water. After tea walk towards it and check the building’s label for the place it came from.",
    rootedness:
      "Historic buildings moved to Yokohama from other parts of Japan now share the grounds of a single garden. The labels separate their individual journeys from the landscape they make together.",
    shift: "A building can belong to two places at once.",
    humanReturn:
      "Take the name of the building’s earlier home back to the pond.",
    responsibility:
      "A refreshment stop does not include formal tea instruction. Individual buildings and shops have their own closures.",
    evidence:
      "Sankeien lists refreshment stops separately from garden admission. A shop listing alone cannot establish service on a particular date.",
    duration: "Allow 90 minutes.",
    participation: "Garden entry with separate tea purchase.",
    access:
      "Check garden admission and the separate food outlet schedule. Pick the tea house before walking across the grounds. Tea costs extra.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.sankeien.or.jp/around/shop/",
      sources: [
        {
          title: "Sankeien · Yokohama",
          url: "https://www.sankeien.or.jp/around/shop/",
          note: "Check garden admission and the separate food outlet schedule. Pick the tea house before walking across the grounds. Tea costs extra.",
        },
        {
          title: "Sankeien · Visitor information",
          url: "https://www.sankeien.or.jp/price-service/",
          note: "Garden admission, hours and access information.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "yokohama",
  },
  {
    slug: "singapore-find-the-line-between-fresh-water-and-salt-at-marina-barrage",
    field: "learn",
    title: "Find the line between fresh water and salt at Marina Barrage",
    place: "Singapore, Marina Barrage · Sustainable Singapore Gallery",
    summary:
      "The skyline is the easy part of this view. The harder question is which way the water should move.",
    kernel:
      "Start in the Sustainable Singapore Gallery and look for the reservoir on a map. Outside, face inland and find a building you recognise. Turn towards the open sea and work out why a heavy downpour and a high tide would pose different problems here.",
    rootedness:
      "Marina Barrage turns a city waterfront into a freshwater reservoir. Flood control, water storage and an ordinary day out all occupy the same strip of Singapore.",
    shift: "The edge of a reservoir can look remarkably like a promenade.",
    humanReturn: "Watch which side of the barrier the next rain falls on.",
    responsibility:
      "Stay on public walkways. Machinery areas are restricted and there is no scheduled release of water for visitors.",
    evidence:
      "PUB lists its gallery hours and the public areas of Marina Barrage. The suggested comparison of water levels is made from visitor space.",
    duration: "About an hour.",
    participation: "Public exhibition visit.",
    access:
      "Check PUB’s gallery times. The published schedule excludes Tuesdays and the noon to 1 pm interval. Confirm guided slots separately.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.pub.gov.sg/Public/Places-of-Interest/Marina-Barrage/SSG",
      sources: [
        {
          title: "Marina Barrage · Sustainable Singapore Gallery · Singapore",
          url: "https://www.pub.gov.sg/Public/Places-of-Interest/Marina-Barrage/SSG",
          note: "Check PUB’s gallery times. The published schedule excludes Tuesdays and the noon to 1 pm interval. Confirm guided slots separately.",
        },
        {
          title: "PUB Singapore · Visitor information",
          url: "https://www.pub.gov.sg/Public/Places-of-Interest/Marina-Barrage/Visitors-Information",
          note: "Visitor facilities and access to Marina Barrage.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Singapore",
    countrySlug: "singapore",
    regionSlug: "singapore",
  },
  {
    slug: "kuala-lumpur-compare-mosque-domes-at-eye-level",
    field: "witness",
    title: "Compare mosque domes at eye level in Kuala Lumpur",
    place: "Kuala Lumpur, Islamic Arts Museum Malaysia",
    summary:
      "Start with two small buildings that would take a long journey to see at full size.",
    kernel:
      "In the Architecture Gallery choose two models with a different number of domes. Follow the line of each roof down to its walls. Then look for the courtyard and try to trace the path someone would take from the street.",
    rootedness:
      "The Islamic Arts Museum Malaysia places scale models beside architectural fragments. The collection makes regional differences in Islamic buildings visible across a single room.",
    shift:
      "An entrance can explain more about a plan than its most famous feature.",
    humanReturn: "Look for the transition from square walls to a round roof.",
    responsibility:
      "Leave room around display cases. Individual models may be rotated or temporarily off view.",
    evidence:
      "The museum identifies scale models and architectural fragments in its permanent gallery. The pair to compare is up to the visitor.",
    duration: "30 to 45 minutes within a museum visit.",
    participation: "Museum visit.",
    access:
      "Check museum admission and the current Architecture Gallery listing before travelling to Jalan Lembah Perdana.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://iamm.org.my/galleries/architecture",
      sources: [
        {
          title: "Islamic Arts Museum Malaysia · Kuala Lumpur",
          url: "https://iamm.org.my/galleries/architecture",
          note: "Check museum admission and the current Architecture Gallery listing before travelling to Jalan Lembah Perdana.",
        },
        {
          title: "Islamic Arts Museum Malaysia · Visitor information",
          url: "https://iamm.org.my/visit-us/about-the-museum",
          note: "Gallery directory and the wider collection.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Malaysia",
    countrySlug: "malaysia",
    regionSlug: "kuala-lumpur",
  },
  {
    slug: "hiroshima-follow-a-car-from-drawing-board-to-bodywork",
    field: "learn",
    title: "Follow a car from drawing board to bodywork in Hiroshima",
    place: "Hiroshima, Mazda Museum",
    summary:
      "Look for one line that survives the move from a sketch to a finished car.",
    kernel:
      "Board the museum shuttle at headquarters. In the vehicle displays study how a wheel arch joins the side of the car. Ask the guide how that curve is made repeatable and look for the same detail on a different generation of vehicle.",
    rootedness:
      "Mazda’s Hiroshima museum brings decades of vehicle design into the grounds of a working manufacturer. Its earlier cars give the latest designs something concrete to argue with.",
    shift:
      "The hard part of a curve is making it the same way thousands of times.",
    humanReturn:
      "Choose the detail you would recognise even if the badge were covered.",
    responsibility:
      "Observe factory photography and movement restrictions. A running production line is not guaranteed. Saturday open days have separate arrangements.",
    evidence:
      "Mazda publishes different booking routes for weekdays and Saturday open days. The two-hour estimate follows the weekday timetable for small parties.",
    duration: "About two hours including the weekday shuttle.",
    participation: "Reserved museum tour by shuttle.",
    access:
      "Reserve in advance. The small-group weekday schedule lists Japanese in the morning and English in the afternoon. Meet in the head office lobby.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.mazda.com/en/experience/museum/reservations/",
      sources: [
        {
          title: "Mazda Museum · Hiroshima",
          url: "https://www.mazda.com/en/experience/museum/reservations/",
          note: "Reserve in advance. The small-group weekday schedule lists Japanese in the morning and English in the afternoon. Meet in the head office lobby.",
        },
        {
          title: "Mazda Museum · Visitor information",
          url: "https://www.mazda.com/en/experience/museum/",
          note: "Museum exhibits and historical context for the vehicles.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "hiroshima",
  },
  {
    slug: "hong-kong-island-climb-through-the-trees-to-pinewood-battery",
    field: "nature",
    title: "Climb through the trees to Pinewood Battery",
    place: "Hong Kong Island, Lung Fu Shan · Pinewood Battery",
    summary:
      "Look for the point on a wooded hillside where a clear line out to sea once mattered.",
    kernel:
      "Follow the marked heritage trail in Lung Fu Shan. When the path reaches the concrete works, compare the height of the retaining walls with the slope around them. Try to work out where the open field of view used to be.",
    rootedness:
      "The battery above Hong Kong’s western districts was adapted for air defence. A century of change on the hillside has made the tree canopy as striking as the structures it surrounds.",
    shift: "Vegetation can redraw a view that engineers once depended on.",
    humanReturn:
      "Look back along the contour to see how little concrete shows from the path.",
    responsibility:
      "Expect gradients and uneven ground. Stay on maintained paths and outside closed structures. Avoid storm and extreme heat warnings.",
    evidence:
      "The conservation department identifies the maintained trail and surviving battery structures. The route does not require entering ruins.",
    duration: "Allow 90 minutes plus the approach.",
    participation: "Self-guided walk.",
    access:
      "Use the official trail map to choose an approach and return. Check park warnings and daylight before climbing from the university side.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://enjoyleisure.afcd.gov.hk/en-US/activities/fisheries/pinewood-battery-heritage-trail-89?page=9&pageSize=8",
      sources: [
        {
          title: "Lung Fu Shan · Pinewood Battery · Hong Kong Island",
          url: "https://enjoyleisure.afcd.gov.hk/en-US/activities/fisheries/pinewood-battery-heritage-trail-89?page=9&pageSize=8",
          note: "Use the official trail map to choose an approach and return. Check park warnings and daylight before climbing from the university side.",
        },
        {
          title: "AFCD · Visitor information",
          url: "https://sc.afcd.gov.hk/TuniS/www.afcd.gov.hk/english/country/cou_vis/cou_vis_cou/cou_vis_cou_lfs/cou_vis_cou_lfs.html",
          note: "Country park context and route orientation.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Hong Kong",
    countrySlug: "hong-kong",
    regionSlug: "hong-kong-island",
  },
  {
    slug: "copenhagen-take-the-four-storey-slide-through-copenhagens-architecture-centre",
    field: "learn",
    title:
      "Take the four-storey slide through Copenhagen’s architecture centre",
    place: "Copenhagen, Danish Architecture Center · DAC Slide",
    summary:
      "One trip down a steel spiral gives a building two very different measures of distance.",
    kernel:
      "Walk beside the Gallery Stair first and look through the gaps between landings. At the top ask the attendant how to use the fabric sack. Compare the long view down the stairwell with the brief, enclosed descent inside the tube.",
    rootedness:
      "Carsten Höller’s forty-metre installation at the Danish Architecture Center treats a way of moving through a building as a work of art. Both routes meet at the shop.",
    shift:
      "You can measure four floors in footsteps or in a few seconds of acceleration.",
    humanReturn:
      "Remember exactly where you lost your sense of which way you faced.",
    responsibility:
      "One rider at a time in the provided sack. Follow staff instructions and use the stairs or ask about the lift if the slide is unsuitable.",
    evidence:
      "DAC credits Carsten Höller and publishes the slide dimensions, rider limits and safety procedure. Temporary closures can affect the ride.",
    duration: "Allow 15 minutes plus any queue during a centre visit.",
    participation: "Optional slide during a centre visit.",
    access:
      "Find the slide by the Gallery Stair at DAC. Check admission and operation on arrival. The posted limits are 110 cm minimum height and 150 kg maximum weight.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://dac.dk/en/exhibitions/dac-slide",
      sources: [
        {
          title: "Danish Architecture Center · DAC Slide · Copenhagen",
          url: "https://dac.dk/en/exhibitions/dac-slide",
          note: "Find the slide by the Gallery Stair at DAC. Check admission and operation on arrival. The posted limits are 110 cm minimum height and 150 kg maximum weight.",
        },
        {
          title: "Danish Architecture Center · Visitor information",
          url: "https://dac.dk/en/more-experiences-at-dac",
          note: "The slide in relation to other visitor activities at DAC.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Denmark",
    countrySlug: "denmark",
    regionSlug: "copenhagen",
  },
  {
    slug: "santiago-taste-chilean-wine-in-small-pours-in-lastarria",
    field: "taste",
    title: "Taste Chilean wine in small pours in Lastarria",
    place: "Santiago, Bocanáriz",
    summary: "Compare two wines before you know which one the table prefers.",
    kernel:
      "Ask for a flight with a single question behind it, such as what happens to one grape in different places. Smell both pours before tasting either. Go back to the first glass after a bite of food and see whether your preference holds.",
    rootedness:
      "At Bocanáriz in Santiago, small measures and themed flights bring wines from around Chile to one table. The useful part is being able to compare them side by side while both are still in the glass.",
    shift:
      "The second sip can change the order you would have chosen from a list.",
    humanReturn: "Take away the name of a growing area as well as a grape.",
    responsibility:
      "For adults of legal drinking age. Share or leave pours unfinished and arrange a way home without driving.",
    evidence:
      "Bocanáriz describes small tasting pours and themed flights. No particular wine, producer or growing region is guaranteed.",
    duration: "Allow an hour.",
    participation: "Order directly from the current menu.",
    access:
      "Check the current flight list and reserve a table in Lastarria. The restaurant lists 50 ml tasting measures. Ask what is open that day.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://bocanariz.cl/restaurante",
      sources: [
        {
          title: "Bocanáriz · Santiago",
          url: "https://bocanariz.cl/restaurante",
          note: "Check the current flight list and reserve a table in Lastarria. The restaurant lists 50 ml tasting measures. Ask what is open that day.",
        },
        {
          title: "Bocanáriz · Visitor information",
          url: "https://www.tienda.bocanariz.cl/pages/somos",
          note: "The restaurant’s account of its Chilean wine selection.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Chile",
    countrySlug: "chile",
    regionSlug: "santiago",
  },
  {
    slug: "singapore-taste-the-coconut-rice-first-on-beach-road",
    field: "taste",
    title: "Taste the coconut rice first on Beach Road",
    place: "Singapore, The Coconut Club",
    summary:
      "Leave the sambal at the edge of the plate for the first mouthful of nasi lemak.",
    kernel:
      "Break the mound open with a spoon and let the steam rise. Try the warm rice alone, then with a little sambal and finally with something crisp from the plate. Notice which combination brings the coconut back into focus.",
    rootedness:
      "At the Beach Road branch of The Coconut Club, coconut milk is central to a Singapore interpretation of a Malay staple shared across the region. Rice sets the pace for the accompaniments.",
    shift: "A side of rice can be the part that holds the meal together.",
    humanReturn: "Remember how much sambal it took to change the balance.",
    responsibility:
      "Ask about peanuts, fish, shellfish, egg and cross-contact before ordering. Accompaniments vary.",
    evidence:
      "The restaurant publishes its menu and Beach Road location. The suggested tasting order is an editorial recommendation.",
    duration: "Allow 45 minutes to an hour.",
    participation: "Order directly from the current menu.",
    access:
      "Check the Beach Road menu and booking times for the meal you want. Other branches have their own details.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://www.thecoconutclub.sg/menu",
      sources: [
        {
          title: "The Coconut Club · Singapore",
          url: "https://www.thecoconutclub.sg/menu",
          note: "Check the Beach Road menu and booking times for the meal you want. Other branches have their own details.",
        },
        {
          title: "The Coconut Club · Visitor information",
          url: "https://www.thecoconutclub.sg/beach-road",
          note: "Beach Road address and branch reservations.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Singapore",
    countrySlug: "singapore",
    regionSlug: "singapore",
  },
  {
    slug: "edinburgh-listen-for-the-change-of-tune-at-sandy-bells",
    field: "gather",
    title: "Listen for the change of tune at Sandy Bell’s",
    place: "Edinburgh, Sandy Bell’s",
    summary:
      "A traditional session can turn from one tune into the next without anyone counting in.",
    kernel:
      "Find a listening spot clear of the players. Follow one fiddle line until the phrase returns. When a different melody starts, listen for the moment the rest of the players picks it up.",
    rootedness:
      "Sandy Bell’s on Forrest Road has been a meeting place for Edinburgh folk musicians for decades. The combination of players changes from one session to another.",
    shift: "The interesting moment can be the cue between tunes.",
    humanReturn:
      "See if you can hear a new tune coming the second time around.",
    responsibility:
      "Listen from the side, keep conversation low and ask before recording. Bringing an instrument does not guarantee a place in the session.",
    evidence:
      "Sandy Bell’s gives a guide to its recurring sessions and their history. The musicians choose the tunes and who joins in.",
    duration: "Allow an hour on a session evening.",
    participation: "Listen during a pub session.",
    access:
      "Consult the pub’s music guide for the day. The schedule is indicative and the lineup is informal. Confirm age restrictions before visiting.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://sandybells.com/music-sessions/",
      sources: [
        {
          title: "Sandy Bell’s · Edinburgh",
          url: "https://sandybells.com/music-sessions/",
          note: "Consult the pub’s music guide for the day. The schedule is indicative and the lineup is informal. Confirm age restrictions before visiting.",
        },
        {
          title: "Sandy Bell’s · Visitor information",
          url: "https://sandybells.com/history/",
          note: "The pub’s history as a meeting place for local musicians.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "edinburgh",
  },
  {
    slug: "oslo-hear-a-jazz-ensemble-up-close-at-victoria",
    field: "gather",
    title: "Hear a jazz ensemble up close at Victoria in Oslo",
    place: "Oslo, Nasjonal jazzscene · Victoria",
    summary:
      "Pick a concert for the way the musicians play together and arrive early enough to choose your angle.",
    kernel:
      "Look for a small ensemble on the Nasjonal jazzscene calendar. From a seat with a view across the stage follow the bass through the first solo. At the next handover listen for who changes the pulse.",
    rootedness:
      "Victoria gives Norway’s national jazz scene a permanent room in central Oslo. Its unnumbered floor makes the choice of where to listen part of the evening.",
    shift: "A solo sounds different when you follow the people behind it.",
    humanReturn:
      "Remember one phrase that came back on a different instrument.",
    responsibility:
      "Respect the audience and the performers’ rules on recording. Confirm accessible seating directly with the venue.",
    evidence:
      "Nasjonal jazzscene explains its unnumbered ticket system and seating limits. A particular ensemble must be chosen from the live programme.",
    duration: "One scheduled concert.",
    participation: "Attend as a listener.",
    access:
      "Choose a dated listing and check doors, ticket availability and age rules. Seating is unassigned and some tickets are standing. Eat beforehand.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://nasjonaljazzscene.no/information-in-english/",
      sources: [
        {
          title: "Nasjonal jazzscene · Victoria · Oslo",
          url: "https://nasjonaljazzscene.no/information-in-english/",
          note: "Choose a dated listing and check doors, ticket availability and age rules. Seating is unassigned and some tickets are standing. Eat beforehand.",
        },
        {
          title: "Nasjonal jazzscene · Visitor information",
          url: "https://nasjonaljazzscene.no/praktisk-info/",
          note: "Ticket purchase and admission conditions for the venue.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Norway",
    countrySlug: "norway",
    regionSlug: "oslo",
  },
  {
    slug: "tallinn-take-a-morning-sauna-on-tallinns-harbour-edge",
    field: "restore",
    title: "Take a morning sauna on Tallinn’s harbour edge",
    place: "Tallinn, Iglupark",
    summary:
      "Join a public session while the waterfront at Noblessner is still waking up.",
    kernel:
      "Choose the communal booking and leave time to settle on a lower bench. Step outside between short rounds and look along the harbour. The change in air is enough to give the morning its rhythm.",
    rootedness:
      "The timber huts at Iglupark sit on the edge of a former industrial harbour. Shared morning access gives a visitor a way into this part of Tallinn without hiring a whole sauna.",
    shift: "The time outside can be as memorable as the heat.",
    humanReturn: "Notice which sounds of the port return when the door opens.",
    responsibility:
      "Follow the host’s heat and cooling guidance. Leave if uncomfortable. A dip in the harbour is optional and conditions vary.",
    evidence:
      "Iglupark advertises individual tickets for the morning session. Private sauna bookings follow different terms.",
    duration: "Allow 60 to 90 minutes.",
    participation: "Shared morning sauna.",
    access:
      "Buy a communal morning ticket for the date in advance. Check the current window, what to bring and changing facilities at Lennusadama 7.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://iglupark.com/en/morning-sauna/",
      sources: [
        {
          title: "Iglupark · Tallinn",
          url: "https://iglupark.com/en/morning-sauna/",
          note: "Buy a communal morning ticket for the date in advance. Check the current window, what to bring and changing facilities at Lennusadama 7.",
        },
        {
          title: "Iglupark · Visitor information",
          url: "https://iglupark.com/en/contacts/",
          note: "Direct contacts and the location of the waterfront facilities.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Estonia",
    countrySlug: "estonia",
    regionSlug: "tallinn",
  },
  {
    slug: "munich-swim-a-31-metre-length-beside-the-isar",
    field: "restore",
    title: "Swim a 31-metre length beside the Isar",
    place: "Munich, Müller'sches Volksbad",
    summary:
      "The far wall of Munich’s Müller'sches Volksbad comes a little later than a regular pool swimmer might expect.",
    kernel:
      "Look up at the vault before choosing a lane. Swim an easy length of the larger hall and notice where your usual turn would come. From the edge compare the rhythm of the arches with that of the pool below.",
    rootedness:
      "The old municipal baths retain separate halls with different proportions. The longer pool measures 31 metres and the smaller one 18, a legacy still shaping everyday swims in Munich.",
    shift: "An unusual length can make a familiar stroke feel new.",
    humanReturn:
      "Take a last look at the ceiling from the dry side of the hall.",
    responsibility:
      "Choose a lane suited to your ability and follow pool rules. Respect privacy in the baths and changing rooms.",
    evidence:
      "Munich’s municipal operator confirms the lengths of both pools. Lane availability varies with the day’s timetable.",
    duration: "Allow an hour including changing.",
    participation: "Public pool admission.",
    access:
      "Check public swimming hours for the large hall and any lane bookings on the city utility’s page. Sauna admission is separate.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.swm.de/baeder/muellersches-volksbad",
      sources: [
        {
          title: "Müller'sches Volksbad · Munich",
          url: "https://www.swm.de/baeder/muellersches-volksbad",
          note: "Check public swimming hours for the large hall and any lane bookings on the city utility’s page. Sauna admission is separate.",
        },
        {
          title: "Stadtwerke München · Visitor information",
          url: "https://www.swm.de/unternehmen/magazin/leben/jugendstil-schwimmbad-muenchen",
          note: "The historic halls, their design and current uses.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "munich",
  },
  {
    slug: "rotterdam-descend-through-rotterdams-past-beneath-the-markthal",
    field: "learn",
    title: "Descend through Rotterdam’s past beneath the Markthal",
    place: "Rotterdam, Markthal · De Tijdtrap",
    summary:
      "Before leaving the market take the escalator towards the car park. The older city is on the way down.",
    kernel:
      "Start on the market floor and follow the dates beside the escalators. At each public landing step aside to see the cases of objects recovered during construction. Choose one ordinary household item and think about how far below the stalls it lay.",
    rootedness:
      "Excavation for the Markthal exposed traces of medieval Rotterdam and the earlier settlement of Rotta. De Tijdtrap preserves the sequence of those layers inside a working market.",
    shift: "A car park entrance doubles as a section through the city.",
    humanReturn:
      "Picture the depth of the oldest layer when you return to buy lunch.",
    responsibility:
      "Stay clear of escalator exits and use the public display areas beside the garage. No archaeological excavation is open here.",
    evidence:
      "Markthal describes the archaeological displays across the lower levels. The exhibits preserve finds from construction of the building.",
    duration: "20 to 30 minutes.",
    participation: "Self-guided archaeological display.",
    access:
      "Look for De Tijdtrap from the market floor during public hours. Check the information desk for lift access to the display levels.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://markthal.nl/en/visit-markthal/exhibition/",
      sources: [
        {
          title: "Markthal · De Tijdtrap · Rotterdam",
          url: "https://markthal.nl/en/visit-markthal/exhibition/",
          note: "Look for De Tijdtrap from the market floor during public hours. Check the information desk for lift access to the display levels.",
        },
        {
          title: "Markthal Rotterdam · Visitor information",
          url: "https://markthal.nl/en/bezoek-markthal/informatie/",
          note: "Practical information for reaching and entering the market.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Netherlands",
    countrySlug: "netherlands",
    regionSlug: "rotterdam",
  },
  {
    slug: "sapporo-walk-into-old-forest-beside-sapporos-maruyama-park",
    field: "nature",
    title: "Walk into old forest beside Sapporo’s Maruyama Park",
    place: "Sapporo, Mount Maruyama",
    summary:
      "A few steps beyond the city park the path narrows around large trunks and exposed roots.",
    kernel:
      "Find the Daishido at the start of the signed trail. Follow the lower section past the small stone figures and give the trees time to close over the path. Decide there whether conditions suit a climb to the summit.",
    rootedness:
      "The protected forest on Mount Maruyama sits beside one of Sapporo’s residential districts. Its pilgrimage trail and old trees give the mountain a different scale from the city grid below.",
    shift: "The transition out of town can be measured in the sound underfoot.",
    humanReturn: "Listen for the point where traffic gives way to leaves.",
    responsibility:
      "Snow and ice change the difficulty. Respect religious objects, keep to marked paths and follow local closure notices.",
    evidence:
      "Visit Sapporo identifies the forest trail and estimates about an hour each way. That estimate assumes suitable conditions.",
    duration: "Up to two hours for the return climb.",
    participation: "Self-guided walk.",
    access:
      "Use the tourism office’s approach from Maruyama Park. Check current trail and wildlife notices. Choose an easy lower walk if the mountain is unsuitable.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://visit.sapporo.travel/discover/nature/mt-maruyama/",
      sources: [
        {
          title: "Mount Maruyama · Sapporo",
          url: "https://visit.sapporo.travel/discover/nature/mt-maruyama/",
          note: "Use the tourism office’s approach from Maruyama Park. Check current trail and wildlife notices. Choose an easy lower walk if the mountain is unsuitable.",
        },
        {
          title: "Visit Sapporo · Visitor information",
          url: "https://www.sapporo.travel/en/spot/feature/mountain_climbing_in_sapporo/",
          note: "Seasonal considerations for hiking on the city’s mountains.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "sapporo",
  },
  {
    slug: "hobart-step-into-the-weather-of-macquarie-island",
    field: "nature",
    title: "Step into the weather of Macquarie Island in Hobart",
    place:
      "Hobart, Royal Tasmanian Botanical Gardens · Subantarctic Collection",
    summary:
      "A door in the botanic gardens opens onto cold mist and a soundtrack from the Southern Ocean.",
    kernel:
      "Walk through the Subantarctic Plant House slowly enough for the fine mist to settle. Look for plants growing close to the ground and listen for the recorded sounds of the island. Compare their height with the garden outside.",
    rootedness:
      "The Royal Tasmanian Botanical Gardens created this controlled environment to grow plants from remote Macquarie Island and study their needs. Temperature and moisture are part of the display.",
    shift: "A climate can be as revealing as a specimen label.",
    humanReturn: "Notice the temperature on your face as you step back out.",
    responsibility:
      "Expect cool damp air and a confined space. Stay on the path and leave plants undisturbed.",
    evidence:
      "The gardens document the controlled climate and recorded island soundscape. The plants are part of a collection in Hobart.",
    duration: "15 to 25 minutes within a garden visit.",
    participation: "Self-guided walk.",
    access:
      "Check garden hours and whether the Subantarctic Plant House is open. Leave time for the walk from the main entrance.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://gardens.tas.gov.au/visit/explore/subantarctic-collection",
      sources: [
        {
          title:
            "Royal Tasmanian Botanical Gardens · Subantarctic Collection · Hobart",
          url: "https://gardens.tas.gov.au/visit/explore/subantarctic-collection",
          note: "Check garden hours and whether the Subantarctic Plant House is open. Leave time for the walk from the main entrance.",
        },
        {
          title: "Royal Tasmanian Botanical Gardens · Visitor information",
          url: "https://gardens.tas.gov.au/visit/opening-hours-location/",
          note: "Garden access and opening times for planning the walk.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Australia",
    countrySlug: "australia",
    regionSlug: "hobart",
  },
  {
    slug: "manila-ride-a-bamboo-bicycle-through-intramuros",
    field: "move",
    title: "Ride a bamboo bicycle through Intramuros",
    place: "Manila, Bambike · Intramuros",
    summary:
      "Follow a guide through Manila’s walled city on a frame made from joined lengths of bamboo.",
    kernel:
      "Before setting off look at the junction between two canes and see how the joint has been built up. Follow the group through Intramuros and compare how the frame feels on smooth roads and rougher stretches. Stop at Fort Santiago on the longer itinerary.",
    rootedness:
      "Bambike brings Philippine bamboo fabrication into the daily traffic of the old city. You can inspect the material before riding it through a district usually explored on foot.",
    shift:
      "The most revealing object on a heritage tour may be the one beneath you.",
    humanReturn:
      "Look for the thickened joints when you hand the bicycle back.",
    responsibility:
      "Use a helmet and follow the guide through shared streets. Check heat and rain arrangements and choose a route within your riding ability.",
    evidence:
      "Bambike distinguishes its three-hour Intramuros Experience from the shorter Express ride. Fort Santiago is listed for the longer version.",
    duration: "Three hours for the Intramuros Experience.",
    participation: "Guided bicycle tour.",
    access:
      "Reserve the full tour rather than the shorter Express option. Confirm the meeting point at Real and General Luna, language, bike fit and age requirements.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.bambike.com/ecotours/intramuros-experience",
      sources: [
        {
          title: "Bambike · Intramuros · Manila",
          url: "https://www.bambike.com/ecotours/intramuros-experience",
          note: "Reserve the full tour rather than the shorter Express option. Confirm the meeting point at Real and General Luna, language, bike fit and age requirements.",
        },
        {
          title: "Bambike Ecotours · Visitor information",
          url: "https://www.bambike.com/service-page/intramuros-experience",
          note: "Full tour duration, meeting point and inclusion of Fort Santiago.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Philippines",
    countrySlug: "philippines",
    regionSlug: "manila",
  },
  {
    slug: "manila-step-back-from-juan-lunas-spoliarium",
    field: "witness",
    title: "Step back from Juan Luna’s Spoliarium in Manila",
    place: "Manila, National Museum of Fine Arts · Spoliarium",
    summary:
      "Start across the room, where the fall of light is easier to see than any individual face.",
    kernel:
      "Take in the whole canvas from the far side of the hall. Then move closer to follow the pull of a hand or the turn of a shoulder. Turn around to see the work opposite and compare how the two painters arrange a crowd.",
    rootedness:
      "The National Museum of Fine Arts places Juan Luna’s Spoliarium opposite a work by Félix Resurrección Hidalgo. The room puts two major Filipino painters in direct conversation.",
    shift:
      "The distance from a painting changes which part of the story arrives first.",
    humanReturn:
      "Try to remember the path your eye took across the dark canvas.",
    responsibility:
      "The painting depicts the aftermath of violence in a Roman arena. Observe gallery barriers and photography restrictions.",
    evidence:
      "The museum identifies the works by Luna and Hidalgo and their placement opposite each other. The comparison is a suggested way to view the room.",
    duration: "Allow 30 minutes in the hall.",
    participation: "Museum visit.",
    access:
      "Use the National Museum of Fine Arts entrance in Manila and check museum hours and group entry rules. Ask for Spoliarium Hall.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.nationalmuseum.gov.ph/exhibitions/fine-arts/gallery-spoliarium-hall/",
      sources: [
        {
          title: "National Museum of Fine Arts · Spoliarium · Manila",
          url: "https://www.nationalmuseum.gov.ph/exhibitions/fine-arts/gallery-spoliarium-hall/",
          note: "Use the National Museum of Fine Arts entrance in Manila and check museum hours and group entry rules. Ask for Spoliarium Hall.",
        },
        {
          title: "National Museum of the Philippines · Visitor information",
          url: "https://www.nationalmuseum.gov.ph/exhibitions/fine-arts/",
          note: "Fine Arts building and wider gallery listings.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Philippines",
    countrySlug: "philippines",
    regionSlug: "manila",
  },
  {
    slug: "wellington-make-three-different-chocolate-bars-on-eva-street",
    field: "make",
    title: "Make three different chocolate bars on Eva Street",
    place: "Wellington, Wellington Chocolate Factory",
    summary:
      "How much can a pinch of something salty change the same chocolate?",
    kernel:
      "At the workbench choose a base and keep a little of the first bar simple. Try a different balance of toppings on the next two. Before wrapping them mark which is which so you can repeat the comparison at home.",
    rootedness:
      "Wellington Chocolate Factory works with cacao from Pacific producers. Its public session lets you focus on flavour using the chocolate the factory has already made.",
    shift: "A tiny addition can change where you first notice sweetness.",
    humanReturn:
      "Share two squares without revealing the ingredients and compare answers.",
    responsibility:
      "Discuss allergies and cross-contact before booking. Making bars starts with prepared chocolate and does not include operating production equipment.",
    evidence:
      "Wellington Chocolate Factory lists three flavoured bars in its public session. Its separate masterclasses have different inclusions.",
    duration: "One booked session.",
    participation: "Booked workshop with a maker.",
    access:
      "Book the public Chocolatier Experience at 5 Eva Street. Check duration, age and pickup arrangements for your date.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://wcf.co.nz/pages/chocolate-experience-wellington",
      sources: [
        {
          title: "Wellington Chocolate Factory · Wellington",
          url: "https://wcf.co.nz/pages/chocolate-experience-wellington",
          note: "Book the public Chocolatier Experience at 5 Eva Street. Check duration, age and pickup arrangements for your date.",
        },
        {
          title: "Wellington Chocolate Factory · Visitor information",
          url: "https://wcf.co.nz/products/chocolatier-for-the-day",
          note: "Three take-home bars, ingredients and the Eva Street meeting point.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "New Zealand",
    countrySlug: "new-zealand",
    regionSlug: "wellington",
  },
  {
    slug: "seattle-press-a-glass-paperweight",
    field: "make",
    title: "Press a glass paperweight in Seattle",
    place: "Seattle, Seattle Glassblowing Studio",
    summary:
      "In a working glass studio the decision about shape comes before the material is ready.",
    kernel:
      "Choose the Cast or Press experience and ask your instructor to show you where the glass will meet the mould. Watch the change in the surface as the glass settles. Compare the colour while hot with a cooled example before leaving.",
    rootedness:
      "The studio in Belltown puts a public workbench beside the specialist tools of Seattle’s glass trade. A small solid object gives a first encounter with heat, timing and the work of cooling.",
    shift:
      "A piece that looks finished can still need hours of careful cooling.",
    humanReturn:
      "Look for the boundary left by the mould on the finished weight.",
    responsibility:
      "Follow the instructor’s safety briefing and clothing requirements. Only perform the steps assigned to you. The image shows supervised studio work.",
    evidence:
      "The studio distinguishes a moulded paperweight from blown glass experiences. The working time is per piece and excludes cooling.",
    duration: "About 15 minutes per piece plus check-in.",
    participation: "Booked workshop with a maker.",
    access:
      "Reserve Cast or Press at Seattle Glassblowing Studio. The studio lists ages five and up. Confirm supervision, collection or shipping before scheduling your last day.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://seattleglassblowing.com/pages/experiences",
      sources: [
        {
          title: "Seattle Glassblowing Studio · Seattle",
          url: "https://seattleglassblowing.com/pages/experiences",
          note: "Reserve Cast or Press at Seattle Glassblowing Studio. The studio lists ages five and up. Confirm supervision, collection or shipping before scheduling your last day.",
        },
        {
          title: "Seattle Glassblowing Studio · Visitor information",
          url: "https://seattleglassblowing.com/",
          note: "Studio location and the range of public glass experiences.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "seattle",
  },
  {
    slug: "chiang-mai-follow-a-fresh-herb-from-a-farm-to-your-pan",
    field: "make",
    title: "Follow a fresh herb from a Chiang Mai farm to your pan",
    place: "Chiang Mai, Thai Farm Cooking School",
    summary:
      "An ingredient you recognise by taste can be surprisingly difficult to pick out on the plant.",
    kernel:
      "Follow the teacher through the growing beds and ask which leaves will appear in your class. Smell one with permission, then look for the same aroma at your cooking station. Taste again once the dish has had time over the heat.",
    rootedness:
      "Chiang Mai’s markets and the growing areas around the city meet in the farm kitchen. Herbs that arrive together on a plate grow in quite different forms.",
    shift: "Knowing the plant changes the way you shop for the leaf.",
    humanReturn: "Keep the Thai name of the herb you recognised last.",
    responsibility:
      "Disclose allergies and dietary needs in advance. Pick only what the teacher indicates and follow instructions around knives and flame.",
    evidence:
      "The school lists English teaching, farm ingredients and individual stations. The selected class determines the recipes and pickup arrangements.",
    duration: "Half a day or a full day depending on class.",
    participation: "Booked workshop with a maker.",
    access:
      "Choose a dated farm class in English. Confirm the day’s dishes, market visit and whether your address falls inside the pickup zone.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://thaifarmcooking.net/",
      sources: [
        {
          title: "Thai Farm Cooking School · Chiang Mai",
          url: "https://thaifarmcooking.net/",
          note: "Choose a dated farm class in English. Confirm the day’s dishes, market visit and whether your address falls inside the pickup zone.",
        },
        {
          title: "Thai Farm Cooking School · Visitor information",
          url: "https://thaifarmcooking.net/contact-us/",
          note: "Class enquiries, scheduling and arrangements for booking.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Thailand",
    countrySlug: "thailand",
    regionSlug: "chiang-mai",
  },
  {
    slug: "taichung-shake-two-styles-of-tea-by-hand",
    field: "make",
    title: "Shake two styles of tea by hand in Taichung",
    place: "Taichung, Chun Shui Tang · Dadun",
    summary:
      "A layer of tiny bubbles gives away what happened inside the shaker.",
    kernel:
      "Taste the tea before mixing. Follow the instructor through a foam black tea and then a pearl milk tea. Set both down and watch how quickly each head settles before taking a sip.",
    rootedness:
      "Hand-shaken cold tea is part of the everyday street life of Taichung. Chun Shui Tang teaches its own recipes at Dadun, one perspective on Taiwan’s much debated bubble tea history.",
    shift: "A drink can have texture before the first pearl reaches the straw.",
    humanReturn: "Try describing the difference without mentioning sweetness.",
    responsibility:
      "The listed minimum age is six. Book materials for each person and check milk, caffeine and ingredient needs before paying.",
    evidence:
      "The Dadun course description covers two drinks. Food in the restaurant photograph is outside the workshop. It describes the company’s own account of bubble tea history and cannot establish sole invention.",
    duration: "About 50 minutes.",
    participation: "Booked workshop with a maker.",
    access:
      "Reserve at least five days ahead for the Dadun store at 9 Dadun 19th Street. Sessions run on weekdays in Chinese with a minimum of two participants.",
    guideReview: {
      scope: "public_programme",
      accessUrl:
        "https://www.chunshuitang.com.tw/en/course-detail/bubble_tea_diy_workshop/",
      sources: [
        {
          title: "Chun Shui Tang · Dadun · Taichung",
          url: "https://www.chunshuitang.com.tw/en/course-detail/bubble_tea_diy_workshop/",
          note: "Reserve at least five days ahead for the Dadun store at 9 Dadun 19th Street. Sessions run on weekdays in Chinese with a minimum of two participants.",
        },
        {
          title: "Chun Shui Tang · Visitor information",
          url: "https://www.chunshuitang.com.tw/en/course/",
          note: "The operator’s tea course options and booking route.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Taiwan",
    countrySlug: "taiwan",
    regionSlug: "taichung",
  },
  {
    slug: "bogota-ride-a-sunday-stretch-of-bogotas-ciclovia",
    field: "move",
    title: "Ride a Sunday stretch of Bogotá’s Ciclovía",
    place: "Bogotá, Ciclovía de Bogotá",
    summary:
      "For part of the day the fastest route across town can become a place to linger.",
    kernel:
      "Read the city’s weekly bulletin and choose two junctions on a single open section. Ride out slowly beside walkers and skaters. At the second crossing look back at the width of the road before taking the return leg.",
    rootedness:
      "Bogotá’s Sunday and holiday network temporarily gives major roads to people moving under their own power. The route can change from week to week.",
    shift:
      "Traffic lights make a different kind of meeting point when people arrive at walking speed.",
    humanReturn:
      "Find the intersection you would least expect to see filled with bicycles.",
    responsibility:
      "Use a helmet, respect stewards and pedestrians, allow for altitude and leave the route before motor traffic returns.",
    evidence:
      "Bogotá’s recreation institute publishes the recurring hours and a separate route bulletin. The times do not guarantee that any one street will be included.",
    duration: "Allow an hour for a short return ride.",
    participation: "Independent ride.",
    access:
      "The city lists Sundays and public holidays from 7 am to 2 pm. Confirm route changes in the current bulletin and arrange a bicycle separately.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.idrd.gov.co/ciclovia",
      sources: [
        {
          title: "Ciclovía de Bogotá · Bogotá",
          url: "https://www.idrd.gov.co/ciclovia",
          note: "The city lists Sundays and public holidays from 7 am to 2 pm. Confirm route changes in the current bulletin and arrange a bicycle separately.",
        },
        {
          title: "IDRD Bogotá · Visitor information",
          url: "https://www.idrd.gov.co/ciclovia/boletin-ciclovia",
          note: "Weekly route bulletin and temporary diversions.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Colombia",
    countrySlug: "colombia",
    regionSlug: "bogota",
  },
  {
    slug: "cleveland-play-a-first-riff-at-clevelands-rock-hall",
    field: "gather",
    title: "Play a first riff at Cleveland’s Rock Hall",
    place: "Cleveland, Rock & Roll Hall of Fame · The Garage",
    summary:
      "After looking at instruments behind glass, pick up one that is there to be played.",
    kernel:
      "Go to the practice stations in The Garage. Choose a guitar, bass, keyboard or drums and try a short phrase with a video prompt. Switch instruments when a station is free and see how the same beat feels in your hands.",
    rootedness:
      "The Rock & Roll Hall of Fame places working instruments inside a museum built around recorded music and its makers. The contrast is sharpest when a familiar sound proves hard to produce.",
    shift: "Even the simplest backing part has a physical rhythm.",
    humanReturn:
      "Listen for the instrument you tried on the next track you hear.",
    responsibility:
      "Share equipment and keep listening levels comfortable. A turn with a house band is a separate opportunity.",
    evidence:
      "The museum describes practice stations with video assistance. The photograph shows musicians in the museum, not a promised lesson. Availability of the separate Jam space depends on the programme.",
    duration: "Allow 20 to 40 minutes during a museum visit.",
    participation: "Attend as a listener.",
    access:
      "Check museum admission and the daily availability of The Garage. Start at the practice stations and ask staff about any scheduled jam.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://rockhall.com/exhibitions/garage/",
      sources: [
        {
          title: "Rock & Roll Hall of Fame · The Garage · Cleveland",
          url: "https://rockhall.com/exhibitions/garage/",
          note: "Check museum admission and the daily availability of The Garage. Start at the practice stations and ask staff about any scheduled jam.",
        },
        {
          title: "Rock & Roll Hall of Fame · Visitor information",
          url: "https://rockhall.com/exhibit-guide/",
          note: "Exhibit guide for locating the music activities in the museum.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "cleveland",
  },
  {
    slug: "recife-follow-a-frevo-beat-from-brass-to-footwork",
    field: "gather",
    title: "Follow a frevo beat from brass to footwork in Recife",
    place: "Recife, Paço do Frevo",
    summary:
      "Listen for the moment a quick musical accent becomes a change of direction.",
    kernel:
      "Begin with a recording at Paço do Frevo and follow a single brass phrase. Look for its counterpart in filmed or photographed dance. Watch the knees as well as the small umbrella that so often catches the eye first.",
    rootedness:
      "Frevo grew in the streets of Pernambuco and combines music and dance in Recife’s carnival. The centre in Bairro do Recife documents both practices throughout the year.",
    shift: "A dancer can make a short accent visible across a crowded street.",
    humanReturn: "Try tapping the phrase again when you step back outside.",
    responsibility:
      "The museum visit is for looking and listening. Ask before filming or joining a class and respect the space of performers.",
    evidence:
      "The centre publishes its museum hours and a separate programme of classes and events. Admission alone does not ensure a dance lesson.",
    duration: "Allow about an hour.",
    participation: "Attend as a listener.",
    access:
      "Check the current programme and last entry. The centre lists Monday as closed. Workshops and performances require their own dates.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://pacodofrevo.org.br/programacao/",
      sources: [
        {
          title: "Paço do Frevo · Recife",
          url: "https://pacodofrevo.org.br/programacao/",
          note: "Check the current programme and last entry. The centre lists Monday as closed. Workshops and performances require their own dates.",
        },
        {
          title: "Paço do Frevo · Visitor information",
          url: "https://pacodofrevo.org.br/",
          note: "The centre’s work with frevo music, dance and cultural memory.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Brazil",
    countrySlug: "brazil",
    regionSlug: "recife",
  },
  {
    slug: "sarajevo-cross-a-courtyard-into-sarajevos-svrzo-house",
    field: "witness",
    title: "Cross a courtyard into Sarajevo’s Svrzo House",
    place: "Sarajevo, Svrzina kuća",
    summary:
      "The clearest sign that a room was meant for a different audience may be the path to its door.",
    kernel:
      "Start in the courtyard and find the route a guest would have taken. Compare it with the way into the family rooms. From a public threshold look at the relationship between the low seating and the windows opposite.",
    rootedness:
      "Svrzina kuća preserves the organisation of a prosperous Sarajevo household in the Ottoman period. The courtyards helped divide domestic routines from the formal work of receiving visitors.",
    shift: "Privacy was built into the route through the house.",
    humanReturn: "Remember how many turns it took to leave the street behind.",
    responsibility:
      "Expect changes of level and old thresholds. Follow house rules on footwear and leave furnishings untouched.",
    evidence:
      "The Museum of Sarajevo announced the reopening after restoration and documents the role of the rooms. The open circuit may change.",
    duration: "Allow 30 to 45 minutes.",
    participation: "Museum visit.",
    access:
      "Check the Museum of Sarajevo’s Svrzina kuća branch for current visiting times. Confirm which rooms have reopened before heading uphill.",
    guideReview: {
      scope: "public_admission",
      accessUrl:
        "https://www.muzejsarajeva.ba/2025/10/24/svrzina-kuca-ponovo-otvorila-svoja-vrata-svim-posjetiteljima/",
      sources: [
        {
          title: "Svrzina kuća · Sarajevo",
          url: "https://www.muzejsarajeva.ba/2025/10/24/svrzina-kuca-ponovo-otvorila-svoja-vrata-svim-posjetiteljima/",
          note: "Check the Museum of Sarajevo’s Svrzina kuća branch for current visiting times. Confirm which rooms have reopened before heading uphill.",
        },
        {
          title: "Muzej Sarajeva · Visitor information",
          url: "https://www.muzejsarajeva.ba/Depandansi/svrzina-kuca/",
          note: "House layout and the historical household collection.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Bosnia and Herzegovina",
    countrySlug: "bosnia-and-herzegovina",
    regionSlug: "sarajevo",
  },
  {
    slug: "leipzig-hear-a-motet-under-the-vaults-of-leipzigs-thomaskirche",
    field: "gather",
    title: "Hear a motet under the vaults of Leipzig’s Thomaskirche",
    place: "Leipzig, Thomaskirche · Motette",
    summary:
      "Wait for the sound of one phrase to clear before listening for the next voice.",
    kernel:
      "Choose a published Motette and arrive before the service starts. Settle where you can hear the singers together. When a line passes between parts, listen for the brief interval in which the church seems to hold both notes.",
    rootedness:
      "Johann Sebastian Bach worked as Thomaskantor in Leipzig. The church’s continuing musical services place choral writing inside the prayers and readings it accompanies.",
    shift: "The building helps decide how long a note lasts.",
    humanReturn: "Recall the silence after the last sung phrase.",
    responsibility:
      "This is worship. Follow the congregation’s cues, avoid recording and check the listed choir and music before visiting.",
    evidence:
      "The church describes both service formats and lists exceptional dates. The programme for a particular week determines who sings.",
    duration: "About an hour on Friday or 80 minutes on Saturday.",
    participation: "Attend as a listener.",
    access:
      "Check the church calendar for the specific service and admission arrangements. Friday evenings and Saturday afternoons have different forms. The summer holiday programme changes.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://www.thomaskirche.org/glauben/gottesdienste-motetten/",
      sources: [
        {
          title: "Thomaskirche · Motette · Leipzig",
          url: "https://www.thomaskirche.org/glauben/gottesdienste-motetten/",
          note: "Check the church calendar for the specific service and admission arrangements. Friday evenings and Saturday afternoons have different forms. The summer holiday programme changes.",
        },
        {
          title: "Thomaskirche Leipzig · Visitor information",
          url: "https://www.thomaskirche.org/erleben/kalender",
          note: "Current calendar of services and musical events.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Germany",
    countrySlug: "germany",
    regionSlug: "leipzig",
  },
  {
    slug: "yokohama-walk-a-cadets-deck-on-nippon-maru",
    field: "witness",
    title: "Walk a cadet’s deck on Nippon Maru in Yokohama",
    place: "Yokohama, Nippon Maru",
    summary:
      "Stand beside a mast and follow one line of rigging until it disappears into the web overhead.",
    kernel:
      "Board the ship via the public gangway. Pick a line that comes down to deck level and trace it upwards with your eyes. Look along the length of the deck and imagine the distance between people working the same sail.",
    rootedness:
      "Built in 1930, Nippon Maru trained generations of maritime cadets before becoming a museum ship in Yokohama. The waterfront around it has changed much faster than the arrangement of the masts.",
    shift: "The rigging is a diagram of work shared between people.",
    humanReturn: "Look back from the quay for the line you followed on board.",
    responsibility:
      "Gangways and ladders can be steep. Leave ropes untouched. Full-sail displays and training programmes are separately scheduled.",
    evidence:
      "The ship’s foundation documents its training history and public opening. The photograph shows a special sail display. Access to the vessel does not include sail handling.",
    duration: "Allow 45 minutes for the ship.",
    participation: "Museum visit.",
    access:
      "Check the ship’s opening calendar before travelling from Sakuragicho. Monday closures, holidays and maintenance affect access. The port museum has separate exhibits.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.nippon-maru.or.jp/foreign/",
      sources: [
        {
          title: "Nippon Maru · Yokohama",
          url: "https://www.nippon-maru.or.jp/foreign/",
          note: "Check the ship’s opening calendar before travelling from Sakuragicho. Monday closures, holidays and maintenance affect access. The port museum has separate exhibits.",
        },
        {
          title: "Nippon Maru and Yokohama Port Museum · Visitor information",
          url: "https://www.nippon-maru.or.jp/english/",
          note: "Visitor admission, railway approach and regular closing days.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "yokohama",
  },
];
export const guideBatch81: PublicExperience[] = records.map((guide) => ({
  ...guide,
  id: guide.slug,
  status: "public_guide",
  demo: false,
  ...guideImage(guide.slug),
}));
