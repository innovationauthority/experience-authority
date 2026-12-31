import type { PublicExperience } from "./catalog";

// Editorial changes based on the sources linked on each guide. These do not
// renew review dates, certify availability or change admission rules.
const edits: Record<
  string,
  Partial<
    Pick<
      PublicExperience,
      | "title"
      | "summary"
      | "kernel"
      | "rootedness"
      | "shift"
      | "duration"
      | "responsibility"
      | "access"
    >
  >
> = {
  // Ended notices are preserved in the original editions. These copy edits do not renew evidence.
  "dearborn-ford-rouge-assembly": {
    responsibility:
      "Check the factory tour calendar separately from museum opening times. Production is never guaranteed, and weekends, breaks and maintenance affect activity. Stay on the public route and follow the current factory photography rules.",
  },
  "follow-a-story-around-the-next-bend-at-efteling": {
    responsibility:
      "Some stories contain darker fairytale imagery and sudden effects, so choose scenes with your group’s sensitivities in mind. Check the park’s accessibility information and daily maintenance list. Droomvlucht is optional on this route. Outdoor paths need weather-appropriate clothing. Do not climb scenery or enter planted areas.",
  },
  "look-closer-at-a-mountain-of-plants-in-singapore": {
    responsibility:
      "The current Jurassic World presentation includes loud sound and flashing-light effects. Check sensory suitability and current ticket combinations before booking. Check the Cloud Forest maintenance dates before buying a timed ticket. Elevated walkways may not suit everyone, so check the accessible route and lift arrangements directly. Bring a light layer for the cooled interior, stay on paths and do not touch or collect plants.",
  },
  "let-a-hundred-second-ride-redraw-zurich": {
    responsibility:
      "The operator explicitly states that the Polybahn is not barrier-free. Do not rely on a general public-transport accessibility assumption. Check the Polybahn service notices for daytime interruptions. Ordinary service is listed daily, with later starts at weekends. A valid ZVV zone 110 ticket includes the ride, while the special single ticket is sold at the stations. Confirm your own ticket's validity. Keep doors and boarding areas clear and follow staff instructions. The terrace remains exposed to weather.",
  },
  "let-budapest-appear-between-the-trees": {
    responsibility:
      "This is an open chairlift, not an enclosed gondola. Consider height sensitivity and boarding mobility before buying a ticket. Ask the operator about specific access needs. Children under ten need an accompanying adult under the published rules. Weather and scheduled maintenance can stop service. Check the chairlift timetable for your date before setting out. Hours shorten seasonally. Hold the safety bar as instructed, never leave the chair in motion and follow the requirement to disembark at each station.",
  },
  "slow-tokyo-to-the-distance-between-garden-stones": {
    responsibility:
      "The operator lists 09:00 to 17:00 opening with last entry at 16:30 and closure from 29 December to 1 January. Follow current signs rather than assuming a continuous circuit. Uneven stones and pond edges need care, especially in rain and with children. Consult the access map or staff for a suitable route. Do not feed wildlife, leave paths or assume the waterside pavilion is a walk-in teahouse. Tea-room hire and special events have separate arrangements.",
  },
  "hear-paris-through-the-glass-of-sainte-chapelle": {
    responsibility:
      "Book the exact date, programme and admission category. Concert access and daytime monument admission are different products. Confirm the exact dated performance before booking. Restoration scaffolding is also reported inside the chapel, unlike the historical photograph. Allow time for security and check arrival, bag, age and mobility requirements with the organiser. Do not promise daylight through the windows at an evening concert. Follow the event's recording and photography rules and respect the other listeners.",
  },
  "give-a-stockholm-day-a-sauna-pause-at-hellasgarden": {
    summary:
      "Book a public sauna session at Hellasgården and leave space for a slower lakeside visit. Check the session calendar before making the trip.",
    responsibility:
      "Check the live booking calendar for sauna availability. Sessions are normally 90 minutes including changing, booked online. Check whether the slot is separated or mixed and what clothing rules apply. Shower and use a sitting towel. Do not bring alcohol, food or glass. Heat is not suitable for everyone, and no health benefit is promised. Cold-water swimming is optional and outside this guide's activity. Ask about age rules and physical access before booking.",
  },
  "listen-around-nashvilles-bluegrass-picking-circle": {
    responsibility:
      "Use a current Bluegrass Jam date, not the separate Sunday Gospel or a paid evening show. Confirm that the jam appears on the calendar for your Sunday. Seats and entry depend on capacity. The FAQ welcomes minors with an adult chaperone and describes a ramp and single-floor venue, but confirm your specific access needs. Only appropriate bluegrass instruments are invited into the jam. Ask before recording or photographing players. Alcohol is optional, and no particular performer or skill lesson is promised.",
  },
  "let-the-band-open-the-dance-floor": {
    access:
      "Open Vermilionville’s events calendar and look for Bal du Dimanche. Check the band and start time before travelling. Other events can displace the dance. No EA booking or commission.",
  },
  "listen-for-the-turn-inside-mugham": {
    kernel:
      "Start with the Azerbaijan Tourism Board’s introduction to mugham. Pick a current public concert and follow how the voice and accompanying instruments hold and then vary a phrase. Look for a dated Mugham Evening on the International Mugham Center programme. Other dates may bring different performers or programmes.",
  },
  "singapore-taste-the-coconut-rice-first-on-beach-road": {
    duration: "Allow 45 to 60 minutes.",
  },
  "otake-cross-the-wooden-arches-of-kintai-bridge": {
    summary:
      "Stand on the bank of the Nishiki in Iwakuni and trace the bridge in one sweep. On foot, each change of slope sets a new pace.",
    kernel:
      "Before you climb, look under the nearest span. Find a metal band wrapped around the timbers. Then cross the bridge and notice where your stride shortens on the steps. On the way back, look for the exact point where the arch starts to flatten.",
    rootedness:
      "A typhoon swept the bridge away in 1950. Iwakuni residents wanted it rebuilt in wood. Keeping the crossing here has meant passing on the skill of replacing its timbers, generation after generation.",
    access:
      "Allow for travel from Ōtake to Iwakuni. The crossing ticket covers the return walk. Expect steps on the bridge. Check city notices before setting out, as high water, heavy rain or strong winds can close the bridge.",
    shift: "Which part of the curve was hardest to see until you walked it?",
  },
  "bad-blumau-taste-cocoa-at-different-stages-in-bergl": {
    summary:
      "Try a roasted cocoa bean, then a nib and a piece of dark chocolate at Zotter in Bergl. At which point does it start tasting like the bar you know?",
    kernel:
      "Pick one flavour in a roasted bean and see whether you can find it again in the cocoa mass. When you reach the dark chocolates, try two with different cocoa percentages. Leave a moment between them to see which taste lingers.",
    rootedness:
      "At the factory in Bergl, outside Riegersburg, visitors can taste the ingredients separately. It is an unusual chance to follow the decisions a Styrian chocolate maker makes between roasting a bean and finishing a bar.",
    access:
      "Reserve a slot and reach the cocoa cinema before the film starts. The tasting route has stairs. For wheelchair access, reserve the separate Rolli-Tour at least one working day ahead. Check allergens with the team before tasting.",
    shift: "What would you look for on a chocolate label now?",
  },
  "shimamoto-watch-the-queue-for-water-at-minase-jingu": {
    title: "Find the two uses of water at Minase Jingū",
    summary:
      "In the grounds of a shrine in Shimamoto, one stream of water is for a ritual and another is for filling a container to take home.",
    kernel:
      "Look for the bamboo spout at the purification basin. Then find the separate collection point for Rikyū no Mizu. Stand clear of the line and leave the people filling containers out of your photographs.",
    rootedness:
      "The spring was Osaka Prefecture’s only entry in Japan’s 1985 selection of 100 notable waters. A local association helps look after it. The difference between the two outlets still matters to anyone arriving with an empty bottle.",
    access:
      "Allow about 15 minutes on foot from Minase or Shimamoto station. The town lists collection from 6am to 5pm. Bring a clean container if you plan to collect water. Keep bottles away from the purification basin.",
    shift:
      "Which details tell you how to use the space before you read the signs?",
  },
  "kyoto-weave-a-small-strip-of-nishijin-cloth": {
    summary:
      "At a handloom in Nishijin, watch one thread cross the others. Repeat the movement until you can see a pattern.",
    kernel:
      "Choose the handweaving session at the Nishijin Textile Center. Follow a single thread from the edge of your strip to the point where it disappears under another. Look at the same spot a few passes later.",
    rootedness:
      "Kyoto has several ways to put a pattern on cloth. Here it takes shape on the loom. In the city’s shibori workshops, folds keep dye away from parts of a cloth that already exists.",
    shift:
      "Look at the edge of a woven sleeve. Can you follow the pattern back to its first crossing?",
  },
  "kyoto-take-a-kyoto-reading-break-in-a-former-school": {
    title: "Read manga in a former Kyoto school",
    summary:
      "Choose a volume from the Wall of Manga. Find a page you can read by following the drawings alone.",
    kernel:
      "Open a book at a scene with very little dialogue. Follow the space between two panels. A glance can last half a page, while a journey can happen in the gap between two pictures.",
    rootedness:
      "At Kyoto International Manga Museum, the former school still has readers. The Wall of Manga puts books within reach, so the most useful thing to do with the collection is to sit down and read.",
    shift:
      "Try the same scene twice, once at a glance and once panel by panel.",
  },
  "kyoto-listen-for-the-koto-before-the-stage-changes-in-gion": {
    summary:
      "At Gion Corner, listen for how long a plucked string rings out. Then listen for the first sound of the next performance.",
    duration:
      "Allow about an hour for the programme. Check the line-up and the duration on your ticket.",
    access:
      "Check that the koto is on the programme for your date before reserving a seat at Gion Corner. Arrive in time for the start.",
  },
  "kyoto-biovortex-athletics-forest": {
    summary:
      "In teamLab’s Athletics Forest, change your pace and watch what happens to the light around you.",
    rootedness:
      "Kyoto’s Biovortex makes room for physical play inside a digital art museum. In Athletics Forest, the distance you cover and the way you balance become part of looking at the work.",
    shift:
      "Try to pick out a change made by somebody moving on the other side of the room.",
  },
  "a-bowl-of-attention": {
    title: "Whisk matcha in Kyoto",
    duration: "45 minutes · English · Ages 6+",
    responsibility:
      "Allow time to find the upstairs room. Check mobility arrangements before paying. Ask before photographing guests, turn off the flash and leave video off.",
    access:
      "Reserve the shared session at Flower Teahouse. Check the address in your confirmation and discuss dietary needs when booking.",
    summary:
      "Watch a host prepare tea at Kyoto’s Flower Teahouse. Then try to bring a fine foam to the surface of your own bowl.",
    kernel:
      "Watch where your host holds the bamboo whisk and how little the wrist needs to move. When you take a turn, look at the size of the bubbles. A sweet comes with the shared introduction, which is given in English.",
    rootedness:
      "There are two Camellia teahouses in Kyoto. This one is upstairs just off Ninenzaka in Higashiyama. A few steps separate the busy pedestrian street from a room where a group can hear the whisk touch the tea.",
    shift:
      "When you make tea at home, which part of the preparation would you slow down?",
  },
  "shape-a-kyoto-season-in-sweet-paste": {
    title: "Shape a season in Kyoto wagashi",
    summary:
      "A slight crease can turn sweet paste into a petal. At Kanshundo, shape the month’s designs and taste one with matcha.",
    kernel:
      "Choose the general wagashi class in Higashiyama. Watch the instructor finish an edge, then try it on your own sweet. Compare how two people can start with the same shape and end up with different flowers or leaves. The designs change with the season.",
  },
  "play-the-wall-in-biarritz": {
    title: "Try three ways to play Basque pelota",
    summary:
      "Try your palm, a paddle and a curved basket. At Biarritz’s Jai Alai, the same wall gives you three different games.",
    access:
      "Check the club’s public initiation dates, court, teaching language and equipment before you book. Allow time to change before the 90-minute session.",
  },
  "paint-the-pattern-you-noticed": {
    title: "Paint a Porto pattern on a tile",
    summary:
      "Find the shape that repeats across a Porto façade. Paint your own tile at Oficina Vidra and return the next day to collect it.",
    access:
      "Book the Porto tile workshop. Collection is the following day, so choose a session before your last day or ask the studio about alternatives before paying.",
  },
  "compare-buildings-on-foot-at-the-vitra-campus": {
    summary:
      "Compare the sharp lines of Zaha Hadid’s fire station with the approach to Tadao Ando’s conference pavilion on Vitra’s architecture walk.",
    duration:
      "Two hours for the architecture tour. Allow extra time for the exhibitions or the VitraHaus.",
  },
  "taste-istanbuls-winter-in-a-glass-of-boza": {
    summary:
      "Order boza at Vefa Bozacısı. Tilt the glass and notice how slowly the thick, fermented grain drink moves.",
  },
  "trace-the-glass-wall-around-brnos-onyx-living-room": {
    summary:
      "From the living room at Villa Tugendhat, try to tell where one room ends and the next begins. The onyx wall is your first clue.",
  },
};
// Only the two museum visits can be planned beyond the winter break.
// Both exhibitions retain their published final day.
const reviewed: Record<string, [string, string]> = {
  "follow-a-cartoon-into-an-aubusson-tapestry": [
    "2027-02-01",
    "The Cité closes for January. Before making a February trip, ask which Miyazaki tapestries will be on display on your date. Individual works may be on loan.",
  ],
  "bath-herschel-garden-uranus": [
    "2027-01-30",
    "Visit 19 New King Street by 3 January or plan for the museum’s announced reopening on 30 January 2027. The museum closes from 4 to 29 January. Check the day’s hours and school visits before travelling.",
  ],
  "hong-kong-mplus-everyday-design": [
    "2027-01-10",
    "Choose an M+ ticket that includes Design Ah! The exhibition runs through 10 January 2027. Check the time on your ticket and which installations are accessible that day.",
  ],
  "follow-video-art-into-the-room-in-amsterdam": [
    "2027-01-10",
    "Choose a Pioneers of Media Art slot at Nxt Museum, Asterweg 22. The exhibition ends on 10 January 2027. Confirm your entry time before crossing to Amsterdam Noord.",
  ],
};
// These URLs moved. A link correction is not a new verification period.
const moved: Record<string, [string, string, string]> = {
  "give-molten-glass-your-first-breath": [
    "https://www.pragl.glass/experiences-bookings",
    "PRAGL · Experiences and bookings",
    "Select glassblowing for the hot shop. Check the programme and collection arrangements for your chosen date.",
  ],
  "paddle-below-waterlands-low-bridges": [
    "https://www.wetlandssafari.nl/nl/english/canoe-fresh-air-tour/",
    "Wetlands Safari · Fresh Air canoe tour",
    "The operator describes the guided two-hour outing and its meeting point in Watergang.",
  ],
  "brumadinho-count-the-ridges-from-serra-da-moeda": [
    "https://www.experimentebrumadinho.com.br/post/roteiro-de-fim-de-semana-em-brumadinho-o-que-fazer-em-2-dias",
    "Experimente Brumadinho · Serra da Moeda",
    "Local itinerary identifying the viewpoint. Check current road conditions independently before travelling.",
  ],
};
export function editedGuide(guide: PublicExperience): PublicExperience {
  const correction = moved[guide.slug];
  if (correction && guide.guideReview) {
    const [url, title, note] = correction;
    const review = guide.guideReview;
    guide = {
      ...guide,
      guideReview: {
        ...review,
        accessUrl: url,
        sources: review.sources.map((s) =>
          s.url === review.accessUrl ? { url, title, note } : s,
        ),
      },
    };
  }
  const revision = reviewed[guide.slug];
  if (revision && guide.guideReview)
    return {
      ...guide,
      access: revision[1],
      guideReview: {
        ...guide.guideReview,
        checkedOn: "2026-12-31",
        reviewBy: revision[0],
      },
    };
  const edit = edits[guide.slug];
  return edit ? { ...guide, ...edit } : guide;
}
