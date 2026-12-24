import type { PublicExperience } from "./catalog";
import { guideImage } from "./media";
const records: Omit<
  PublicExperience,
  "id" | "status" | "demo" | "image" | "imageAlt"
>[] = [
  {
    slug: "cairo-find-the-two-children-behind-ramesses-ii",
    field: "witness",
    title: "Find the two children behind Ramesses II",
    place: "Cairo, Grand Egyptian Museum · Giza",
    summary:
      "The first thing you see in the Grand Hall at Giza is a king. The next two figures take a little more looking.",
    kernel:
      "Start far enough back to see the entire statue against the roof. Follow the public route around its base and look behind the legs for two smaller figures. Try to find them both before reading their names.",
    rootedness:
      "The colossus once stood outside the temple of Ptah at Memphis. Here, in the entrance hall of a museum, the building around it has changed the distance from which people first see it.",
    shift:
      "Look up again once you have found Prince Khaemwaset and Princess Bintanath. How tall does their father seem now?",
    humanReturn: "Two small figures give a monumental one its scale.",
    responsibility:
      "Keep clear of the entrance flow and respect the barriers. Sightlines around the base can change.",
    evidence:
      "The museum’s catalogue identifies the figures and the ticket site includes the Grand Hall. Access to every side of the statue is not assured.",
    duration: "Allow 20 minutes in the hall within a longer visit.",
    participation: "Museum visit.",
    access:
      "Book museum admission for Giza through the official ticket site. Check last admission for your day and start in the Grand Hall before the stairs.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://tickets.gem.eg/?hl=en-US",
      sources: [
        {
          title: "Grand Egyptian Museum · Giza · Cairo",
          url: "https://tickets.gem.eg/?hl=en-US",
          note: "Book museum admission for Giza through the official ticket site. Check last admission for your day and start in the Grand Hall before the stairs.",
        },
        {
          title: "Grand Egyptian Museum collection · Visitor information",
          url: "https://gem.eg/en/collection/artefacts/colossal-statue-of-ramesses-ii",
          note: "Identifies both royal children and the original setting at Memphis.",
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
    slug: "miami-cycle-from-the-canal-to-the-shark-valley-tower",
    field: "nature",
    title: "Cycle from the canal to the Shark Valley tower",
    place: "Miami, Shark Valley · Everglades",
    summary:
      "A straight road through the Everglades makes a surprisingly good introduction to the way water moves.",
    kernel:
      "Start on the west side of the parking area and take the loop anticlockwise. Follow the canal south. At the tower, park the bike and take the ramp for a second look at the same landscape from above.",
    rootedness:
      "From Miami, the turn off the Tamiami Trail leads into a broad wetland where a narrow channel can be much easier to see than the water spread through the grass.",
    shift:
      "On the return leg, see how far you can trace the edge of the water before it disappears into vegetation.",
    humanReturn:
      "A line beside the road becomes a whole landscape from the ramp.",
    responsibility:
      "Carry water and sun protection. Yield to trams, keep well away from wildlife and turn back if conditions deteriorate. Avoid exposed riding during storms.",
    evidence:
      "The National Park Service describes the route and riding time. Those details do not establish current weather, bike availability or a wildlife sighting.",
    duration: "Allow at least two to three hours for the ride.",
    participation: "Independent bike ride.",
    access:
      "Check park entry, gate hours and trail alerts before travelling to Shark Valley. Bring a bike or confirm rental separately for the 15-mile loop.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://www.nps.gov/thingstodo/biking-at-shark-valley.htm",
      sources: [
        {
          title: "Shark Valley · Everglades · Miami",
          url: "https://www.nps.gov/thingstodo/biking-at-shark-valley.htm",
          note: "Check park entry, gate hours and trail alerts before travelling to Shark Valley. Bring a bike or confirm rental separately for the 15-mile loop.",
        },
        {
          title: "Everglades National Park · Visitor information",
          url: "https://www.nps.gov/ever/planyourvisit/bicycling.htm",
          note: "Describes cycling access and the designated routes in the park.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "miami",
  },
  {
    slug: "quebec-city-try-quebec-meat-pie-with-fruit-ketchup",
    field: "taste",
    title: "Try Québec meat pie with fruit ketchup",
    place: "Québec City, Aux Anciens Canadiens",
    summary:
      "At Maison Jacquet, the most revealing part of a plate of pie, beans and meatballs may be the smallest spoonful.",
    kernel:
      "Look for Régal de Grand-mère on the main menu. Taste a corner of the pastry with its filling, then add a little of the house fruit ketchup. Try the same condiment with the beans.",
    rootedness:
      "Aux Anciens Canadiens serves this combination in a house built in the 1670s in Old Québec. The menu calls the pie pâté à la viande du Québec, a useful name to remember when asking about the filling.",
    shift:
      "Decide which part of the plate benefits most from a little sweetness.",
    humanReturn:
      "You may remember a condiment more clearly than the main course.",
    responsibility:
      "Confirm allergens directly. The dish and its accompaniments can change with the kitchen.",
    evidence:
      "The restaurant lists the combination on its main menu and documents the house separately. The suggested tasting order is our own.",
    duration: "Allow 75 minutes.",
    participation: "Order directly from the current menu.",
    access:
      "Reserve a table through the restaurant and check that the dish is on the current menu. Ask what meats go into the pie and stew before ordering.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://auxancienscanadiens.qc.ca/menu/plats-principaux/",
      sources: [
        {
          title: "Aux Anciens Canadiens · Québec City",
          url: "https://auxancienscanadiens.qc.ca/menu/plats-principaux/",
          note: "Reserve a table through the restaurant and check that the dish is on the current menu. Ask what meats go into the pie and stew before ordering.",
        },
        {
          title: "Aux Anciens Canadiens · Visitor information",
          url: "https://auxancienscanadiens.qc.ca/a-propos/",
          note: "Dates Maison Jacquet and describes its early history.",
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
    slug: "kobe-follow-a-temple-model-between-two-floors",
    field: "learn",
    title: "Follow a temple model between two floors in Kobe",
    place: "Kobe, Takenaka Carpentry Tools Museum",
    summary:
      "One building appears twice on the floor plan of a museum devoted to the tools that made it possible.",
    kernel:
      "Begin on B1 with the carpenters’ tools. Choose a cutting edge and look for the shape it might leave in timber. Find the Toshodai-ji model, then head down to B2 and look for the model again.",
    rootedness:
      "The Takenaka museum in Kobe places the temple alongside displays on both the training of a carpenter and the qualities of wood. The route lets you approach one structure through two different questions.",
    shift:
      "Pick a junction between timbers. Which surface would you need to cut first if you had to fit those pieces together?",
    humanReturn: "A roof becomes a series of decisions made at a workbench.",
    responsibility:
      "Handle only objects explicitly marked for use. A woodworking session requires its own arrangements.",
    evidence:
      "The floor guide names the model on both levels. The museum’s visitor guidance covers languages and group access, without promising a hands-on session.",
    duration: "Allow 75 minutes.",
    participation: "Independent permanent gallery visit.",
    access:
      "Check opening days and last entry before visiting. Follow the permanent galleries independently. English material is available for parts of the display and groups should check booking rules.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://en.dougukan.jp/faq",
      sources: [
        {
          title: "Takenaka Carpentry Tools Museum · Kobe",
          url: "https://en.dougukan.jp/faq",
          note: "Check opening days and last entry before visiting. Follow the permanent galleries independently. English material is available for parts of the display and groups should check booking rules.",
        },
        {
          title: "Takenaka floor guide · Visitor information",
          url: "https://en.dougukan.jp/floor_guide",
          note: "Locates the temple model and the tool and timber displays on B1 and B2.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "kobe",
  },
  {
    slug: "glasgow-see-a-stained-glass-window-from-the-glaziers-side",
    field: "witness",
    title: "See a stained glass window from the glazier’s side",
    place: "Glasgow, The Burrell Collection",
    summary:
      "In Glasgow’s Pollok Country Park, two floors of the Burrell turn a patch of coloured light into a question about craft.",
    kernel:
      "Begin downstairs in the South Galleries. Pick a colour and follow its outline until you find the join with the next piece. Upstairs, look for the interactive displays about how the glass was made.",
    rootedness:
      "The Burrell lets daylight from the park enter the same rooms as the glass. Passing clouds can change which parts of a window you notice first.",
    shift:
      "Come back downstairs and see whether the joins now suggest a drawing of their own.",
    humanReturn:
      "The dark line holding two colours apart can be the best line in the picture.",
    responsibility:
      "Use the designated interactives only. Daylight varies and individual displays may be unavailable.",
    evidence:
      "The museum describes both floors and confirms free entry. The effect of changing daylight depends on the visit.",
    duration: "Allow 45 minutes.",
    participation: "Museum visit.",
    access:
      "Entry to the collection is free. Check visiting hours and South Galleries access before travelling to Pollok Country Park.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://burrellcollection.com/visit/south-galleries/",
      sources: [
        {
          title: "The Burrell Collection · Glasgow",
          url: "https://burrellcollection.com/visit/south-galleries/",
          note: "Entry to the collection is free. Check visiting hours and South Galleries access before travelling to Pollok Country Park.",
        },
        {
          title: "The Burrell Collection · Visitor information",
          url: "https://burrellcollection.com/visit/",
          note: "Confirms free admission and provides directions for visiting the museum.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United Kingdom",
    countrySlug: "united-kingdom",
    regionSlug: "glasgow",
  },
  {
    slug: "sydney-watch-the-swell-from-inside-wylies-baths",
    field: "restore",
    title: "Watch the swell from inside Wylie’s Baths",
    place: "Sydney, Wylie’s Baths",
    summary:
      "At the southern end of Coogee, a swimming lane and the open Pacific occupy almost the same field of view.",
    kernel:
      "Pause on the deck before changing. Watch several sets of waves and check the instructions at the entrance. If staff and conditions allow a swim, take an easy length and look out towards the horizon from the wall.",
    rootedness:
      "The edge of this Sydney tidal pool follows the rock shelf. The sea outside can change the water inside, even when the shape of the pool makes it look predictable.",
    shift:
      "Compare the sound of the water at the wall with the sound up on the deck.",
    humanReturn: "A familiar pool length acquires a tide.",
    responsibility:
      "Check supervision and sea conditions on arrival. Stay out during dangerous swell or closures and take care on wet surfaces.",
    evidence:
      "The trust publishes entry options and contact details. Its opening hours alone cannot establish safe swimming conditions.",
    duration: "Allow 45 minutes.",
    participation: "Tidal pool admission.",
    access:
      "Check the current entry hours and single admission rate. Use the Neptune Street entrance in Coogee and call ahead about steps or assistance.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://wylies.com.au/contact/location-hours-fees",
      sources: [
        {
          title: "Wylie’s Baths · Sydney",
          url: "https://wylies.com.au/contact/location-hours-fees",
          note: "Check the current entry hours and single admission rate. Use the Neptune Street entrance in Coogee and call ahead about steps or assistance.",
        },
        {
          title: "Wylie’s Baths Trust · Visitor information",
          url: "https://wylies.com.au/contact",
          note: "Lists the street address and direct contacts for access questions.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Australia",
    countrySlug: "australia",
    regionSlug: "sydney",
  },
  {
    slug: "cape-town-taste-a-cape-wine-twice-with-one-bite-of-chocolate",
    field: "taste",
    title: "Taste a Cape wine twice with one bite of chocolate",
    place: "Cape Town, Groot Constantia",
    summary:
      "Five wines arrive with five chocolates at Groot Constantia. Save half of each pour for a second impression.",
    kernel:
      "Start with one wine on its own. Take a small bite of its paired chocolate, let it melt and return to the same glass. Decide whether the fruit, acidity or texture is the first thing to change.",
    rootedness:
      "On this working Cape Town estate the pairing uses a set selection. That makes it possible to repeat the same small experiment across five different combinations.",
    shift:
      "Pick the pairing that changed your mind most, even if it was not your favourite wine.",
    humanReturn: "The second sip can make the first one seem unfamiliar.",
    responsibility:
      "For adults of legal drinking age. Arrange a non-driving return and check allergens before tasting. Spitting or leaving a pour is fine.",
    evidence:
      "The estate’s current visitor information lists the five pairings. Its earlier feature gives background only. No specific vintage or cellar access is assumed.",
    duration: "Allow one hour.",
    participation: "Wine and chocolate pairing.",
    access:
      "Ask the estate for the chocolate and wine pairing and confirm availability and booking terms before travelling. The standard tasting is a different option.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://grootconstantia.co.za/experience-groot-constantia/",
      sources: [
        {
          title: "Groot Constantia · Cape Town",
          url: "https://grootconstantia.co.za/experience-groot-constantia/",
          note: "Ask the estate for the chocolate and wine pairing and confirm availability and booking terms before travelling. The standard tasting is a different option.",
        },
        {
          title: "Groot Constantia estate archive · Visitor information",
          url: "https://grootconstantia.co.za/chocolate-and-wine-pairing-at-groot-constantia/",
          note: "Explains the pairing concept. The current visitor page governs availability.",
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
    slug: "tbilisi-watch-a-marionette-decide-where-to-look",
    field: "gather",
    title: "Watch a marionette decide where to look in Tbilisi",
    place: "Tbilisi, Gabriadze Theatre",
    summary:
      "Choose a seat at the Gabriadze Theatre and pay attention to the character who is listening.",
    kernel:
      "Pick a moment when two figures share the stage. Follow the quieter one. A turn of the head, a pause or the smallest lean can tell you where to look before the next line arrives.",
    rootedness:
      "Rezo Gabriadze built a theatre in Tbilisi around the expressive possibilities of objects. His repertoire even gives a pair of locomotives a love story in Ramona.",
    shift:
      "Once you have noticed how a puppet listens, watch for the instant its attention shifts away.",
    humanReturn: "A few degrees of movement can change a whole conversation.",
    responsibility:
      "The programme changes. Ramona is a repertoire example. Observe the theatre’s recording rules.",
    evidence:
      "The theatre lists productions and ticket links. The observation exercise works across shows and does not promise a particular scene or cast.",
    duration: "Allow an evening and check the individual running time.",
    participation: "Ticketed theatre performance.",
    access:
      "Choose a dated performance on the theatre’s own calendar and follow its ticket link. Confirm language, subtitles and age guidance for that production before booking.",
    guideReview: {
      scope: "public_programme",
      accessUrl: "https://gabriadze.com/",
      sources: [
        {
          title: "Gabriadze Theatre · Tbilisi",
          url: "https://gabriadze.com/",
          note: "Choose a dated performance on the theatre’s own calendar and follow its ticket link. Confirm language, subtitles and age guidance for that production before booking.",
        },
        {
          title: "Gabriadze repertoire · Visitor information",
          url: "https://gabriadze.com/performances",
          note: "Describes the stories behind the productions and lists individual performance dates.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Georgia",
    countrySlug: "georgia",
    regionSlug: "tbilisi",
  },
  {
    slug: "durban-find-where-one-banyan-ends",
    field: "restore",
    title: "Find where one banyan ends in Durban",
    place: "Durban, Durban Botanic Gardens",
    summary:
      "Follow the roots of a banyan from canopy to ground on a slow walk through Durban Botanic Gardens.",
    kernel:
      "Look for the aerial roots hanging from a broad branch. Pick one that has reached the soil and follow it back up with your eyes. Now try to decide which of the upright columns was the first trunk.",
    rootedness:
      "Durban’s botanic garden dates to 1849. Its mature trees make it possible to see several stages of growth in the space of a short walk.",
    shift:
      "Step back along the path until the separate columns resolve into a single canopy.",
    humanReturn:
      "The most interesting part of a tree can be the space it makes underneath.",
    responsibility:
      "Keep to open paths and leave the roots untouched. Events and grounds work can change access to particular trees.",
    evidence:
      "The garden documents its history and free entry. The photograph records a banyan on the grounds, without confirming access to that tree today.",
    duration: "Allow 45 minutes.",
    participation: "Independent garden walk.",
    access:
      "General garden entry is free. Check hours and ask at the information point for the accessible route to the banyan on the day.",
    guideReview: {
      scope: "public_observation",
      accessUrl: "https://durbanbotanicgardens.org.za/",
      sources: [
        {
          title: "Durban Botanic Gardens · Durban",
          url: "https://durbanbotanicgardens.org.za/",
          note: "General garden entry is free. Check hours and ask at the information point for the accessible route to the banyan on the day.",
        },
        {
          title: "Durban Botanic Gardens FAQ · Visitor information",
          url: "https://durbanbotanicgardens.org.za/about/faq/",
          note: "Confirms general admission and explains visitor arrangements.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "South Africa",
    countrySlug: "south-africa",
    regionSlug: "durban",
  },
  {
    slug: "adelaide-look-for-the-lines-ice-left-above-hallett-cove",
    field: "nature",
    title: "Look for the lines ice left above Hallett Cove",
    place: "Adelaide, Hallett Cove Conservation Park",
    summary:
      "South of Adelaide, the sea is the first explanation for almost every mark in the rock. Black Cliff offers another.",
    kernel:
      "Follow the signed Glacial Hike and use the interpretation points to locate the glacial pavement. Look for long scratches that run together across the rock. Compare them with the irregular outline of the coast below.",
    rootedness:
      "The pavement at Black Cliff preserves evidence of Permian ice moving across what is now the South Australian coast. A polished surface here records a much older landscape than the beach.",
    shift:
      "Try tracing the direction of the marks with a finger in the air while facing out to sea.",
    humanReturn: "A cliff above a beach can preserve the movement of ice.",
    responsibility:
      "Stay back from cliff edges and leave rock surfaces undisturbed. Avoid extreme heat. The park closes on catastrophic fire danger days.",
    evidence:
      "The park identifies the glacial features and Walking SA describes the circuit. Current closures take precedence over the route description.",
    duration: "Allow one hour for the two-kilometre circuit.",
    participation: "Self-guided geological walk.",
    access:
      "Check park alerts and the current Glacial Hike map before leaving Adelaide. Follow the signed route only where it is open.",
    guideReview: {
      scope: "public_observation",
      accessUrl:
        "https://www.parks.sa.gov.au/parks/hallett-cove-conservation-park",
      sources: [
        {
          title: "Hallett Cove Conservation Park · Adelaide",
          url: "https://www.parks.sa.gov.au/parks/hallett-cove-conservation-park",
          note: "Check park alerts and the current Glacial Hike map before leaving Adelaide. Follow the signed route only where it is open.",
        },
        {
          title: "Walking SA · Visitor information",
          url: "https://www.walkingsa.org.au/walk/find-a-place-to-walk/glacial-hike-hallett-cove-conservation-park/",
          note: "Maps the circuit and gives its distance and walking time.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Australia",
    countrySlug: "australia",
    regionSlug: "adelaide",
  },
  {
    slug: "taipei-leave-the-last-hour-in-beitou-for-tea",
    field: "restore",
    title: "Leave the last hour in Beitou for tea",
    place: "Taipei, Beitou Museum",
    summary:
      "At Beitou Museum a late afternoon tea service gives a visit to the hillside rooms a natural stopping point.",
    kernel:
      "Ask which rooms are open before you start. Find a view towards the garden and notice how much of it fits between two uprights. Keep time for tea before the last order.",
    rootedness:
      "Up the hill in Taipei’s hot spring district, the museum offers afternoon tea separately from its formal tea activities. The distinction matters when planning an unhurried visit.",
    shift:
      "After tea, look back through a different opening and see which piece of the garden has dropped out of view.",
    humanReturn:
      "A small garden can give you several entirely different views.",
    responsibility:
      "Ask about access and ingredients in advance. The menu lists no fully vegan or children’s afternoon tea set. A garden view from the table is not assured.",
    evidence:
      "The museum lists afternoon service and admission separately. No formal tea ceremony or particular room is included in this suggestion.",
    duration: "Allow 90 minutes.",
    participation: "Afternoon tea with separate museum entry.",
    access:
      "Confirm a table through the museum. Tea is listed from 3.30 to 5.30 pm with last orders at 4.30 pm. Check admission separately. The museum usually closes on Mondays except holidays.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: "https://beitoumuseum.org.tw/food/menu/teatime",
      sources: [
        {
          title: "Beitou Museum · Taipei",
          url: "https://beitoumuseum.org.tw/food/menu/teatime",
          note: "Confirm a table through the museum. Tea is listed from 3.30 to 5.30 pm with last orders at 4.30 pm. Check admission separately. The museum usually closes on Mondays except holidays.",
        },
        {
          title: "Beitou Museum admissions · Visitor information",
          url: "https://beitoumuseum.org.tw/intro/opening",
          note: "Gives opening days, ticket conditions and audio guide languages.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Taiwan",
    countrySlug: "taiwan",
    regionSlug: "taipei",
  },
  {
    slug: "kobe-follow-the-rice-to-a-cedar-vat",
    field: "taste",
    title: "Follow the rice to a cedar vat in Kobe",
    place: "Kobe, Hakutsuru Sake Brewery Museum",
    summary:
      "At Hakutsuru’s old brewhouse, the scale of a single fermentation vessel makes a small cup of sake look different.",
    kernel:
      "Start with the model workers and the shallow trays. Follow the sequence of jobs on the displays, then find the large cedar vat. Estimate how many people could stand shoulder to shoulder around it.",
    rootedness:
      "The Kobe brewery has kept an earlier brewhouse as a museum. Its tools and figures show how much of the work once depended on moving rice between tasks at the right moment.",
    shift:
      "If you choose to taste at the end, pick one job from the displays to ask about before you leave.",
    humanReturn: "The cup in your hand is the smallest vessel in the story.",
    responsibility:
      "Stay within the museum route. Tasting depends on availability and is only for visitors aged 20 or over who are not driving.",
    evidence:
      "The brewery describes the exhibition and tasting area. Its Japanese notices give dated access restrictions. A working production tour is outside this visit.",
    duration: "Allow one hour.",
    participation: "Self-guided museum visit with optional tasting.",
    access:
      "Admission is free. Groups of ten or more must reserve. Last entry is normally 4 pm. The museum lists a closure from 28 December 2026 through 4 January 2027.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://www.hakutsuru.co.jp/english/culture/museum.html",
      sources: [
        {
          title: "Hakutsuru Sake Brewery Museum · Kobe",
          url: "https://www.hakutsuru.co.jp/english/culture/museum.html",
          note: "Admission is free. Groups of ten or more must reserve. Last entry is normally 4 pm. The museum lists a closure from 28 December 2026 through 4 January 2027.",
        },
        {
          title: "Hakutsuru Japanese visitor notices · Visitor information",
          url: "https://www.hakutsuru.co.jp/community/shiryo/",
          note: "Gives group booking rules, last entry and the year-end closure.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "kobe",
  },
  {
    slug: "san-francisco-step-from-a-tropical-pool-into-cool-mountain-air",
    field: "nature",
    title: "Step from a tropical pool into cool mountain air in San Francisco",
    place: "San Francisco, Conservatory of Flowers",
    summary:
      "Two galleries inside the Conservatory of Flowers put very different versions of the tropics within walking distance.",
    kernel:
      "Start in Aquatic Plants. Look at how a broad leaf rests on the water. In Highland Tropics, choose a leaf above eye level and watch where moisture collects along its edge.",
    rootedness:
      "Golden Gate Park’s wood and glass conservatory maintains a cool, humid highland environment as well as a gallery of tropical pools. Temperature is part of the display here.",
    shift:
      "Try to identify the change in the air before reading the next gallery sign.",
    humanReturn: "A tropical garden can make you reach for a layer.",
    responsibility:
      "Leave plants untouched and take care on damp paths. Flowering and gallery access vary.",
    evidence:
      "The operator describes the two environments and posts closure dates. Individual species and the suggested route depend on the displays open that day.",
    duration: "Allow 45 minutes.",
    participation: "Self-guided walk.",
    access:
      "Check the Conservatory ticket and hours separately from the other Golden Gate Park gardens. The site announces a closure from 20 January through 4 February 2027.",
    guideReview: {
      scope: "public_admission",
      accessUrl: "https://gggp.org/conservatory-of-flowers/",
      sources: [
        {
          title: "Conservatory of Flowers · San Francisco",
          url: "https://gggp.org/conservatory-of-flowers/",
          note: "Check the Conservatory ticket and hours separately from the other Golden Gate Park gardens. The site announces a closure from 20 January through 4 February 2027.",
        },
        {
          title: "Gardens of Golden Gate Park · Visitor information",
          url: "https://gggp.org/visit/admissions-hours/",
          note: "Lists the individual gardens’ hours and admission arrangements.",
        },
      ],
      reviewBy: "2027-02-20",
      basis: "public_sources",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-24",
    },
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "san-francisco",
  },
];
export const guideBatch82: PublicExperience[] = records.map((guide) => ({
  ...guide,
  id: guide.slug,
  status: "public_guide",
  demo: false,
  ...guideImage(guide.slug),
}));
