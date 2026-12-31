import type { CityChapter } from "./city-chapters";

// These routes use separate public admissions. Preserve older chapter URLs.
export const winterDays: CityChapter[] = [
  {
    slug: "cape-town-map-silo-and-drum",
    name: "Cape Town",
    country: "south-africa",
    regions: ["cape-town"],
    publishedOn: "2026-12-31",
    singleDay: true,
    title: "A street on a floor, a gallery in a silo and a drum at dinner",
    intro:
      "Two maps of Cape Town lie a short journey apart. One was filled in by former residents of District Six. The other is built into the grain silos on the waterfront.",
    pace: "Choose a weekday. Start at District Six at 09:00 and leave time to reach Zeitz MOCAA before the 12:30 tour. Reserve the evening separately.",
    planning:
      "Allow 60 to 90 minutes at the first museum. Arrange transport to the Silo District and ask about the tour on arrival. If it fills, choose one exhibition. Confirm the drumming session and dinner time before heading to GOLD.",
    stops: [
      {
        slug: "cape-town-find-a-lost-street-on-the-district-six-floor-map",
        moment: "09:00 · District Six",
        why: "Find a street name on the floor, then look for it in a resident’s account. A former resident’s guided visit needs a separate arrangement.",
      },
      {
        slug: "follow-a-museum-guide-beyond-cape-towns-silo-atrium",
        moment: "Midday · Silo District",
        why: "Ask for the weekday tour when you arrive. Give one work upstairs the same attention as the building.",
      },
      {
        slug: "cape-town-gold-djembe-before-dinner",
        moment: "Evening · GOLD",
        why: "If the session is confirmed, arrive before dinner to play. Treat the staged programme as a restaurant performance.",
      },
    ],
  },
  {
    slug: "vienna-from-coffee-to-the-opera",
    name: "Vienna",
    country: "austria",
    regions: ["vienna"],
    publishedOn: "2026-12-31",
    singleDay: true,
    title: "Give the downbeat, then listen from the standing places",
    intro:
      "In one room an orchestra waits for you to start it. In another, hundreds of people fall silent for someone else’s first gesture.",
    pace: "Pick a performance day first. Check standing tickets in the morning. Keep the afternoon flexible and leave enough time for admission.",
    planning:
      "Check Café Sperl’s hours, especially on summer Sundays. Walk or take public transport into the centre for Haus der Musik. Leave the museum in time for the opera’s entry rules. If standing is unsuitable, look for a seat or stay longer at the museum.",
    stops: [
      {
        slug: "give-a-viennese-coffeehouse-an-unhurried-hour",
        moment: "Morning · Café Sperl",
        why: "Take a newspaper and give the table an hour. Check the opera’s standing ticket release before settling in.",
      },
      {
        slug: "try-giving-tempo-to-a-recorded-viennese-orchestra",
        moment: "Afternoon · Haus der Musik",
        why: "Try changing speed with the baton. Watch how long the recorded orchestra takes to follow. Allow for a queue.",
      },
      {
        slug: "join-viennas-opera-audience-from-a-standing-place",
        moment: "Curtain time · Staatsoper",
        why: "With a confirmed ticket, watch the conductor bring the players in. Check sightlines and the full running time before choosing standing room.",
      },
    ],
  },
  {
    slug: "naples-cloister-pastry-and-caravaggio",
    name: "Naples",
    country: "italy",
    regions: ["naples"],
    publishedOn: "2026-12-31",
    singleDay: true,
    title: "Three ways to read a street in Naples",
    intro:
      "Start with the painted scenes in a cloister, break a pastry open in Piazza San Domenico Maggiore and end with the crowd in a Caravaggio.",
    pace: "Choose a weekday or Saturday. Visit Santa Chiara in the morning and reach Pio Monte in the early afternoon. Check both calendars before walking.",
    planning:
      "The route stays in the historic centre. Leave time for uneven paving, crowds and a lunch break. Santa Chiara lists different closing times on two pages. Confirm entry and check whether services affect the chapel at Pio Monte.",
    stops: [
      {
        slug: "find-a-quieter-naples-between-the-painted-tiles",
        moment: "Morning · Santa Chiara",
        why: "Look along the tiled benches for a painted scene of everyday life. The cloister has its own admission.",
      },
      {
        slug: "compare-the-two-shells-of-naples-sfogliatella",
        moment: "Late morning · Piazza San Domenico Maggiore",
        why: "Ask which shells are available at Scaturchio. If both are on the counter, compare the fine layers of riccia with the crumb of frolla.",
      },
      {
        slug: "naples-find-seven-acts-of-mercy-on-one-naples-street",
        moment: "After lunch · Via dei Tribunali",
        why: "Start with one outstretched hand in Caravaggio’s painting. Trace who helps whom before counting the seven acts.",
      },
    ],
  },
  {
    slug: "sydney-pylon-ferry-and-utzon-room",
    name: "Sydney",
    country: "australia",
    regions: ["sydney"],
    publishedOn: "2026-12-31",
    singleDay: true,
    title: "Above the harbour, across it and beside the music",
    intro:
      "Find the ferry route from the bridge pylon. Follow it from Circular Quay, then return to the Opera House for a performance in one of its smaller rooms.",
    pace: "Start with a confirmed evening performance in the Utzon Room. Take a morning pylon session and an early return ferry from Manly. Leave a generous buffer before the concert.",
    planning:
      "The pylon involves stairs. Skip it if those are a barrier. Allow at least 90 minutes for the ferry outing plus time ashore. Check return sailings and service alerts before leaving Circular Quay. If time is tight, stay on the city side.",
    stops: [
      {
        slug: "sydney-harbour-bridge-south-east-pylon",
        moment: "Morning · South-East Pylon",
        why: "Book a Day Session and pick out the ferry wharves below. Allow about an hour for stairs, exhibits and the lookout.",
      },
      {
        slug: "let-the-manly-ferry-open-sydney-harbour",
        moment: "Midday · Circular Quay",
        why: "Check the F1 departure board. Follow the line you saw from above and allow for queues in both directions.",
      },
      {
        slug: "hear-sydneys-opera-house-at-a-more-intimate-scale",
        moment: "Evening · Bennelong Point",
        why: "Check that the ticket names the Utzon Room. Leave time to walk from the wharf and find the correct entrance.",
      },
    ],
  },
];
