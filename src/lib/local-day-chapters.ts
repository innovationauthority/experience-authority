import type { CityChapter } from "./city-chapters";

/** Practical local days built from existing reviewed guides. */
export const localDayChapters: readonly CityChapter[] = [
  {
    slug: "london-spitalfields-to-wiltons",
    name: "London",
    country: "united-kingdom",
    regions: ["london"],
    title: "From a silent Spitalfields house to an East End stage",
    intro:
      "Start in a house that asks for silence. Cross the Thames for a plate of pie and mash, then come back north for a live show at Wilton’s.",
    pace: "Start by matching a daytime house ticket with a performance at Wilton’s. Lunch sits between the two reservations.",
    planning:
      "Choose an available late-morning Silent Day Visit at Dennis Severs’ House in Folgate Street. The house is dim and has stairs. Go south of the river to the M. Manze branch at 87 Tower Bridge Road for lunch around 13:00. Plan the crossing and a separate return to Wilton’s on Graces Alley. The music hall’s programme includes matinees as well as evenings. Choose an evening ticket first if the day depends on that performance. In December, confirm each venue’s holiday schedule independently.",
    stops: [
      {
        slug: "read-a-london-house-without-speaking",
        moment: "Late morning in Spitalfields",
        why: "Let the house’s sound and low light draw your attention to an ordinary domestic object.",
      },
      {
        slug: "learn-what-liquor-means-at-a-london-pie-shop",
        moment: "Lunch south of Tower Bridge",
        why: "Order the parsley liquor with the pie and mash to understand the dish as a whole.",
      },
      {
        slug: "let-a-live-show-fill-wiltons-music-hall",
        moment: "A ticketed evening at Wilton’s",
        why: "See what the former music hall gives a live performance today.",
      },
    ],
  },
  {
    slug: "paris-shop-signs-to-bouillon",
    name: "Paris",
    country: "france",
    regions: ["paris"],
    title: "Shop signs, a circular hall and dinner in a bouillon",
    intro:
      "Follow the objects that once advertised Paris shops, then see an old trading building turned towards contemporary art. End at the original Chartier dining room.",
    pace: "Wednesday to Sunday usually gives both museums and the dining room a shared day. Leave time for the evening queue.",
    planning:
      "Begin around 10:30 in the permanent galleries at Musée Carnavalet in the Marais. For the afternoon, walk west towards Les Halles and choose a dated ticket for the Bourse de Commerce, allowing around 75 minutes. Continue towards Grands Boulevards for dinner at the original Bouillon Chartier on rue du Faubourg Montmartre. The restaurant operates without reservations. Keep dinner flexible and check exhibition changes and holiday hours at both museums.",
    stops: [
      {
        slug: "decode-old-paris-through-its-shop-signs",
        moment: "Morning in the Marais",
        why: "Read a carved sign as a clue to what a shop needed a passer-by to recognise.",
      },
      {
        slug: "paris-bourse-rotunda",
        moment: "Afternoon under the rotunda",
        why: "Notice how a contemporary building intervention changes your view of the former exchange.",
      },
      {
        slug: "read-a-paris-bouillon-through-an-ordinary-meal",
        moment: "Dinner on Grands Boulevards",
        why: "Follow the pace of an everyday meal in a dining room designed for many tables.",
      },
    ],
  },
  {
    slug: "montreal-deli-to-old-port",
    name: "Montréal",
    country: "canada",
    regions: ["montreal"],
    title: "From Boulevard Saint-Laurent to the Old Port",
    intro:
      "Start at the smoked-meat counter, spend an afternoon aboard a former ferry and finish with sound and light inside Notre-Dame.",
    pace: "Choose an evening AURA performance first and work back to a two-hour spa slot. Keep lunch flexible.",
    planning:
      "Go to Schwartz’s on boulevard Saint-Laurent for an early lunch and leave room for a wait. Travel separately to the Old Port. Give Bota Bota’s two-hour water circuit a mid-afternoon arrival and allow time to change and leave. The circuit is 18 and over. Enter through the McGill entrance and check which facilities are open. Walk to Place d’Armes for the separately ticketed AURA experience. Follow the basilica’s arrival window and sound and light advisories. The evening programme and spa access can change independently.",
    stops: [
      {
        slug: "taste-montreals-smoked-meat-at-the-deli-table",
        moment: "An early lunch on Saint-Laurent",
        why: "Try the deli’s ordinary sandwich order and notice how the meat is sliced and served.",
      },
      {
        slug: "montreal-bota-bota-ferry",
        moment: "Afternoon aboard the former ferry",
        why: "Look back at the working waterfront between slow intervals in the circuit.",
      },
      {
        slug: "montreal-aura-notre-dame-light-and-organ",
        moment: "An evening at Notre-Dame",
        why: "Use the basilica’s scale, sound and light as a different way to pay attention indoors.",
      },
    ],
  },
  {
    slug: "berlin-currywurst-design-and-scent",
    name: "Berlin",
    country: "germany",
    regions: ["berlin"],
    title: "A railway lunch, a cabinet and a fragrance",
    intro:
      "Start with a currywurst under the elevated railway. Spend the afternoon making sense of ordinary objects and finish by composing a scent.",
    pace: "Try a Thursday to Saturday when the fragrance studio confirms a late-afternoon appointment.",
    planning:
      "Start with an early lunch at Konnopke’s Imbiss by Eberswalder Straße. Allow a separate transit leg from Prenzlauer Berg to the Museum der Dinge at Leipziger Straße 54. The museum usually opens at noon, Thursday to Monday. After the museum, continue on foot to the Frau Tonis studio at Zimmerstraße 13. Select and confirm an appointment before building the day around the workshop. The voucher and the slot are separate steps. Check delivery language, scent sensitivities and holiday hours.",
    stops: [
      {
        slug: "eat-currywurst-beneath-berlins-elevated-railway",
        moment: "Lunch under the elevated railway",
        why: "Try the dish at a counter where the street and passing trains are part of the setting.",
      },
      {
        slug: "meet-berlin-in-a-cabinet-of-ordinary-things",
        moment: "Early afternoon at the Museum der Dinge",
        why: "Choose an ordinary object and look at the decisions that shaped its everyday use.",
      },
      {
        slug: "compose-a-berlin-scent-by-smelling-before-naming",
        moment: "A booked studio visit",
        why: "Work through a few scent comparisons at your own pace before choosing a blend.",
      },
    ],
  },
  {
    slug: "buenos-aires-palermo-garden-and-malba",
    name: "Buenos Aires",
    country: "argentina",
    regions: ["buenos-aires"],
    title: "A day through Palermo, from tree shade to MALBA",
    intro:
      "Take the botanical garden slowly, sit down to a Palermo milanesa and give the afternoon to Latin American art at MALBA.",
    pace: "Try a Wednesday to Sunday. Reserve lunch first, then keep the garden and museum visits unhurried.",
    planning:
      "Start around 10:30 at the botanical garden entrance on Avenida Santa Fe. Walk to El Preferido at Jorge Luis Borges 2108 for a confirmed lunch around 12:30. Leave room for the meal before heading towards MALBA at Avenida Figueroa Alcorta 3415. The last leg is longer than a stroll around the block. Allow a longer walk or use local transport. Pick an afternoon ticket and check the museum’s current exhibits. The garden closes on Mondays and MALBA on Tuesdays. Both have separate weather or holiday exceptions.",
    stops: [
      {
        slug: "follow-shade-through-buenos-aires",
        moment: "Morning in the botanical garden",
        why: "Choose a shaded route and stop at one labelled plant instead of walking every path.",
      },
      {
        slug: "find-buenos-airess-bodegon-in-a-palermo-milanesa",
        moment: "Milanesa at a Palermo table",
        why: "Let a familiar plate introduce the scale and rhythm of a local bodegón.",
      },
      {
        slug: "buenos-aires-malba-art",
        moment: "Afternoon at MALBA",
        why: "Spend time with one work and trace its connection to a place, period or movement.",
      },
    ],
  },
  {
    slug: "rio-de-janeiro-centro-to-santa-teresa",
    name: "Rio de Janeiro",
    country: "brazil",
    regions: ["rio-de-janeiro"],
    title: "From the port to the reading room and up to Santa Teresa",
    intro:
      "Start where Rio’s waterfront faces the future, look up inside the Portuguese reading room, then take the yellow tram uphill.",
    pace: "Tuesday to Friday works best for the museum and reading room. Reach the tram early enough for same-day tickets.",
    planning:
      "Reserve a morning slot at Museu do Amanhã on Praça Mauá. Eat lunch in Centro and keep the library visit short enough to reach the Carioca tram ticket office by about 14:30. The Real Gabinete’s public hours are weekdays from 10:00 to 17:00. The tram sells tickets subject to capacity, and sales can end before 16:00. Check the current terminus and buy at Carioca. Leave space for a return ride or independent transport from Santa Teresa. If boarding is unavailable, keep the day in Centro and leave the tram for another visit.",
    stops: [
      {
        slug: "rio-museu-do-amanha-futures",
        moment: "Morning at Praça Mauá",
        why: "Pick one future-facing question and spend enough time with the display to follow its reasoning.",
      },
      {
        slug: "pause-beneath-rios-towering-library-shelves",
        moment: "A quiet interval in Centro",
        why: "Give the library’s reading room and shelves a deliberate, short visit.",
      },
      {
        slug: "climb-into-santa-teresa-on-rios-yellow-bonde",
        moment: "Up to Santa Teresa from Carioca",
        why: "Watch the level streets of Centro give way to the tram’s climb.",
      },
    ],
  },
  {
    slug: "vancouver-harbour-in-three-movements",
    name: "Vancouver",
    country: "canada",
    regions: ["vancouver"],
    title: "A planted dome, an aerial view and a real harbour crossing",
    intro:
      "Begin inside Vancouver’s planted dome, see an aerial interpretation at Canada Place and end on the public SeaBus across Burrard Inlet.",
    pace: "Start early at Queen Elizabeth Park. Keep the two waterfront stops together and take the SeaBus before sunset if the outdoor view matters.",
    planning:
      "Aim for about 10:00 at Bloedel Conservatory in Queen Elizabeth Park. Allow time to descend from the hill and make a separate transit or taxi ride downtown. Reserve Flyover at Canada Place after lunch and check motion, height and other suitability rules. Then walk to Waterfront Station and use the scheduled SeaBus to Lonsdale Quay. Hold a return option in mind. Bloedel posts seasonal hours, Flyover sells its own ticket and TransLink sets the crossing schedule.",
    stops: [
      {
        slug: "step-under-vancouvers-planted-dome",
        moment: "Morning under the Bloedel dome",
        why: "Start at leaf scale inside the cultivated greenhouse above the city.",
      },
      {
        slug: "vancouver-flyover-awaken-canada",
        moment: "Early afternoon at Canada Place",
        why: "Read the motion and aerial footage as a designed experience before taking to real water.",
      },
      {
        slug: "cross-vancouver-by-seabus-and-watch-the-city-change",
        moment: "Across Burrard Inlet before dusk",
        why: "Use everyday transit to separate the North Shore, the harbour and the city skyline.",
      },
    ],
  },
  {
    slug: "melbourne-market-to-collingwood",
    name: "Melbourne",
    country: "australia",
    regions: ["melbourne"],
    title: "From the market counter to a Collingwood bathhouse",
    intro:
      "Use the market to learn how Melbourne shops, take a turn on the City Circle tram and put aside the late afternoon for a quiet bath.",
    pace: "Choose a date with a morning Queen Victoria Market tour and a confirmed Collingwood bathhouse slot.",
    planning:
      "Book the Queen Victoria Market food tour first and let its listed meeting point and duration set the morning. The market has regular closed days and the tour runs only on selected dates. After lunch, use a current stop on the Route 35 City Circle tram to see the central street grid. Its heritage vehicles have steps. For a late-afternoon bath, make a separate journey to Sense of Self in Collingwood and reserve an arrival time. The operator lists a closure from 25 December to 4 January. Check each venue before setting the day.",
    stops: [
      {
        slug: "taste-melbourne-across-the-market-counter",
        moment: "Morning at Queen Victoria Market",
        why: "Let a tasting introduce the producers and regular transactions behind the market sheds.",
      },
      {
        slug: "read-melbourne-from-a-city-circle-tram",
        moment: "A tram through the central grid",
        why: "Follow the bends and stops to see how the centre connects before leaving for Collingwood.",
      },
      {
        slug: "melbourne-sense-of-self",
        moment: "A reserved Collingwood bath",
        why: "Leave time in the afternoon to rest between baths in a former industrial building.",
      },
    ],
  },
];
