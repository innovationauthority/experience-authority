// Server-only editorial prompts, always rendered through a currently public guide.
// Additional stops are independent suggestions, outside the main visit allowance.
type LocalNote = {
  text: string;
  source?: string;
  href?: string;
  checkedOn?: string;
};
export const localNotes: Readonly<Record<string, LocalNote>> = {
  "falkirk-go-up-a-canal-without-climbing-a-staircase-of-locks": {
    text: "After checking sailings, look at the level trough from the basin. On the signed walk towards Rough Castle, look for the opposite engineering decision, a ditch cut across the ground to interrupt movement.",
    source: "Historic Scotland",
    href: "https://www.historicenvironment.scot/visit/all/antonine-wall-rough-castle/plan-your-visit/",
    checkedOn: "2026-12-27",
  },
  "waterford-watch-the-first-cut-change-a-waterford-crystal-blank": {
    text: "Take the angle of a cut facet with you to the Medieval Museum. Turn slightly in front of the cloth-of-gold vestments to see how a thread can catch the light as sharply as glass.",
    source: "Waterford Treasures",
    href: "https://waterfordtreasures.com/museum/medieval-museum/",
    checkedOn: "2026-12-27",
  },
  "milwaukee-watch-milwaukees-museum-fold-its-wings": {
    text: "Approach on foot along the Reiman Bridge. Frame the museum between its cables, then look back towards downtown from the lake end. The wings can stay still and the comparison still works.",
    source: "Milwaukee Art Museum",
    href: "https://mam.org/visit/directions-and-parking/",
    checkedOn: "2026-12-27",
  },
  "genoa-ride-sideways-before-the-lift-goes-up": {
    text: "At the upper stop, look for Castello D’Albertis. If the museum is open, trade the enclosed ride for a view over the city from a sea captain’s home. Check admission separately.",
    source: "Visit Genoa",
    href: "https://www.visitgenoa.it/en/node/21733",
    checkedOn: "2026-12-27",
  },
  "hannover-walk-the-symmetry-of-hanovers-great-garden": {
    text: "Pick a gap in the hedge and predict what will sit on its axis. Try again from the far side of the garden and see which apparent shortcuts disappear.",
  },
  "cork-have-lunch-above-corks-english-market": {
    text: "Look down from lunch and pick a stall you can find from above. After eating, go back through the market at counter height. Which sounds were missing upstairs?",
  },
  "zaandam-see-a-wooden-shoe-copied-from-a-turning-model": {
    text: "Watch a second pass of the cutting tool. Follow the point touching the model rather than the wood coming off the shoe. That is where the shape is being read.",
  },
  "ironbridge-read-a-working-street-through-the-shop-windows-of-blists-hill": {
    text: "Find two shop windows selling different kinds of goods. Look for the first clue to the trade before you read either sign. Then see what the lettering adds.",
  },
  "shanghai-let-a-rockery-interrupt-the-city-in-shanghais-yu-garden": {
    text: "Choose one opening in the rockery and wait for someone to pass behind it. The scale of the garden changes the moment you have a human figure to measure it against.",
  },
  "potsdam-follow-the-indoor-waterfall-through-potsdams-tropical-hall": {
    text: "Follow the waterfall by ear on the way back. Mark the first place the water becomes audible and the first place you can actually see it.",
  },
  "wuppertal-follow-the-wupper-from-a-train-hanging-over-the-river": {
    text: "Look down on one bend of the Wupper from the train. Back at street level, find the next support and look up. How much ground would a conventional railway have needed here?",
  },
  "ottawa-follow-the-making-of-a-collectors-coin": {
    text: "Carry a coin to the National Gallery plaza. Compare the relief you can feel with a fingertip to the gaps between the bronze legs of Louise Bourgeois’s enormous spider, Maman.",
    source: "National Gallery of Canada (PDF)",
    href: "https://www.gallery.ca/sites/default/files/documents/speaking%20notes/MarcMayer_speaking_EN.pdf#page=9",
    checkedOn: "2026-12-27",
  },
  "hakone-see-the-steam-vents-from-above-the-hakone-valley": {
    text: "Choose a point on the edge of the steam field where vegetation starts again. Watch how the boundary shifts as the cabin moves. Stay on the public route if you get off.",
  },
  "manchester-hear-a-manchester-band-at-close-range-on-swan-street": {
    text: "Before the set, take a daylight walk through Ancoats to Cutting Room Square. Look for Hallé St Peter’s among the old factories, then compare that scale with the small stage on Swan Street.",
    source: "Visit Manchester",
    href: "https://www.visitmanchester.com/ideas-and-inspiration/blog/post/ancoats-a-comprehensive-guide/",
    checkedOn: "2026-12-27",
  },
  "hague-find-where-the-real-sand-ends-in-a-painted-seaside-town": {
    text: "Save the horizon line in your memory. On a separate trip to Scheveningen Boulevard, face the North Sea and try to place the modern waterfront inside the painted panorama of 1881.",
    source: "Den Haag",
    href: "https://denhaag.com/en/scheveningen-boulevard",
    checkedOn: "2026-12-27",
  },
  "alexandria-look-across-the-terraces-of-alexandrias-reading-room": {
    text: "From the permitted viewing area, look for a desk near the top and another at the far end of the reading room. Which one would you choose for an afternoon with a book?",
  },
  "christchurch-read-christchurch-from-a-heritage-tram-window": {
    text: "Get off at New Regent Street if the current route allows. Look back along the tracks from the pavement and watch the next tram fill the narrow gap between the shopfronts.",
    source: "Christchurch Attractions",
    href: "https://www.christchurchattractions.nz/top-5-stops-to-explore-with-the-christchurch-tram/",
    checkedOn: "2026-12-27",
  },
  "casablanca-trace-the-join-between-wood-and-plaster": {
    text: "Ask your guide where one craft hands over to another. Follow a single border across a corner to see how the geometry survives the change of material.",
  },
  "warsaw-follow-the-water-around-warsaws-island-palace": {
    text: "Carry the line of the palace façade along the water to the amphitheatre. Look across the gap between audience and stage. Check the park map for path closures before setting out.",
    source: "Royal Łazienki",
    href: "https://lazienki-krolewskie.pl/en/zwiedzanie/zwiedzanie-informacje",
    checkedOn: "2026-12-27",
  },
  "las-pinas-hear-bamboo-pipes-fill-a-church": {
    text: "Listen for the moment the last note stops. How long does the building keep it alive? Save questions for the end of the public programme and leave worship undisturbed.",
  },
  "bristol-break-a-bristol-morning-with-a-swim-behind-cliftons-terraces": {
    text: "After your booked swim, allow separate walking time for Clifton Down. From the Promenade near the observatory, look into the Avon Gorge and listen for birds above the road noise.",
    source: "Visit Bristol",
    href: "https://visitbristol.co.uk/blog/post/birdwatching-avon-gorge/",
    checkedOn: "2026-12-27",
  },
  "salvador-compare-two-black-eyed-pea-preparations": {
    text: "Ask which preparation the vendor would taste first. Break each one open before adding anything extra, then compare the centre with the outside. Check ingredients before ordering.",
  },
  "tunis-look-for-a-whole-sea-in-the-bardos-roman-mosaics": {
    text: "Stand back until a fish reads as a silhouette. Move closer and count how few pieces of stone it takes to turn the direction of a fin.",
  },
  "nishinomiya-find-the-high-school-teams-at-koshien-stadium": {
    text: "Choose one school name in the display and follow it across years. Compare the way school teams and professional clubs are remembered in the same stadium.",
  },
  "sevres-follow-porcelain-through-two-working-ateliers-at-sevres": {
    text: "Ask which part of the shape has to stay identical across a whole service. Look for the first point where the painter has room to improvise.",
  },
  "brentwood-bay-slow-down-beside-the-pools-in-a-former-quarry-garden": {
    text: "Find a place where a reflection joins two planted slopes. Step sideways along the path until the join breaks and the old quarry wall becomes legible again.",
  },
  "sinsheim-compare-two-rival-supersonic-cabins": {
    text: "Compare the two aircraft from the ground before entering either cabin. Which clues to speed vanish once you are looking down an aisle?",
  },
  "carson-see-a-printing-press-at-work-in-carson": {
    text: "Ask the operator to point out the paper guide. Follow the blank margin across two impressions to see how a printer keeps a whole run aligned.",
  },
  "dortmund-face-dortmunds-standing-terrace-in-an-empty-stadium": {
    text: "Find a place where two sections of seating meet. Then look for the equivalent break on the south stand. Imagine trying to pick out a single voice there.",
  },
  "tin-shui-wai-take-a-seat-in-a-bird-hide-on-hong-kongs-wetland-edge": {
    text: "Stay for a second scan of the same patch of mud. Use a fixed reed as a marker. What looked like part of the bank may have moved.",
  },
  "sheffield-follow-a-sheffield-blade-from-one-little-workshop-to-the-next": {
    text: "Follow one operation on a blade to the next small workshop. Ask who would have owned the tools and who would have carried the blade between trades.",
  },
  "houston-find-the-scars-of-re-entry-on-an-apollo-cabin": {
    text: "Find the side of the cabin that took the heat. Walk around it and compare the surface with the area around a window before reading the explanation.",
  },
  "newcastle-follow-the-coal-wagons-under-newcastle": {
    text: "Ask the guide to name a street directly overhead. When you surface, find it on the map and trace the route of the wagons through the city above.",
  },
  "san-diego-walk-between-working-studios-in-san-diegos-spanish-village": {
    text: "Pick one colour and follow it into two open studios. Ask how it behaves in each material before deciding which finished piece to take home.",
  },
  "new-lanark-count-spindles-on-a-cotton-frame-above-the-clyde": {
    text: "From the visitor route, compare the distance between two spindles with the length of the room. One repeated motion becomes an industrial process at that scale.",
  },
  "phoenix-wait-for-a-landing-in-a-phoenix-butterfly-pavilion": {
    text: "Once a butterfly lands, compare its folded wings with the leaf behind it. See if you can find it again without following it through the air.",
  },
  "boston-measure-fenways-outfield-by-eye-from-the-terraces": {
    text: "If the garden is open, continue to the Kelleher Rose Garden on Park Drive. Compare the curves of the paths with the irregular outline of Fenway Park. Flowers depend on the season.",
    source: "City of Boston",
    href: "https://www.boston.gov/departments/parks-and-recreation/improvements-james-p-kelleher-rose-garden",
    checkedOn: "2026-12-27",
  },
  "morrison-hear-a-concert-between-two-colorado-rock-walls": {
    text: "Listen to the same instrument during a quiet passage and when the crowd joins in. Notice where you stop hearing the last note bounce back.",
  },
  "vilnius-read-the-staircase-as-part-of-a-vilnius-exhibition": {
    text: "If the sculpture garden is open, take the line of the staircase outside. Walk around one work until its outline changes against the museum wall.",
    source: "Go Vilnius",
    href: "https://www.govilnius.lt/visit-vilnius/places/mo-museum",
    checkedOn: "2026-12-27",
  },
  "guadalajara-hear-the-jalisco-orchestra-from-the-horseshoe-of-the-degollado":
    {
      text: "Before the players tune, listen to the sound of people settling into the horseshoe. Then notice which instrument first makes the room feel quiet.",
    },
  "belo-horizonte-follow-the-curve-of-a-former-dance-hall-on-pampulha": {
    text: "Find the point where the building’s curve first hides its far end. Walk on until the end comes back into view across the water.",
  },
  "durban-find-where-one-banyan-ends": {
    text: "Look for a root still hanging in the air and another already carrying weight. Trace both back to the canopy without leaving the path.",
  },
  "hondarribia-fishing-port-and-grilled-fish": {
    text: "Ask which fish is being grilled that day and where it came from. Compare the answer with what you could actually establish from the quay.",
  },
  "laguiole-jeune-montagne-cheesemaking-and-tasting": {
    text: "Ask which part of the pressing you have just seen. When you taste the cheese, break a small piece before chewing and feel how the curd holds together.",
  },
  "taste-the-difference-a-barrel-battery-makes-in-spilamberto": {
    text: "Ask how the smallest barrel gets topped up. Follow the answer backwards along the row before tasting the vinegar.",
  },
  "read-mechanical-time-at-la-chaux-de-fonds-carillon": {
    text: "Outside, listen for a change in the carillon and look for the part that moves with it. Compare that visible motion with the mechanism you saw indoors.",
  },
  "see-what-a-stationary-steam-engine-did-in-chemnitz": {
    text: "Find the point where the engine would have handed its motion to the workshop. Follow that line with your eye and imagine the machine floor beyond the exhibit.",
  },
  "follow-a-cartoon-into-an-aubusson-tapestry": {
    text: "If the work you came for is on loan, ask for another tapestry with a strong line of colour. Look for the point where that line turns into a staircase of threads.",
  },
  "follow-ajloun-olive-oil-to-the-soap-house-in-orjan": {
    text: "Ask the soap makers which property of the oil matters most at the start. Compare their answer with what you notice in a finished bar.",
  },
  "learn-the-start-of-a-cape-breton-fiddle-phrase-in-judique": {
    text: "Listen to the same short phrase twice. Keep the beat with a foot on the second pass and notice which notes fall just before it.",
  },
  "try-blowing-glass-at-limmareds-working-glasshouse": {
    text: "Watch how often the glassblower turns the pipe between breaths. Ask which movements are yours to try before taking a turn.",
  },
  "follow-a-design-from-yarn-to-machine-at-tilburgs-textiellab": {
    text: "Pick one change of texture in the finished cloth. Ask whether it came from a different thread or a change in the machine settings.",
  },
  "put-a-painted-motif-on-a-ceramic-piece-in-deruta": {
    text: "Look for the dots left by the transferred pattern. Choose one turn of the brush where your painted line can tell a different story.",
  },
  "watch-one-wooden-ring-become-a-line-of-toy-animals-in-seiffen": {
    text: "Watch the profile right before the ring is divided. Try to identify the animal while it is still a continuous ridge in the wood.",
  },
  "catch-a-first-inland-wave-outside-bristol": {
    text: "Between turns, watch where the instructor asks each surfer to start paddling. Ask for one correction you can carry into the next wave.",
  },
  "listen-for-wetland-birds-at-colombos-diyasaru-park": {
    text: "Pause at a second listening point on the marked route. Which call carries across the open water and which disappears behind vegetation?",
  },
  "move-between-thermal-pools-beneath-bad-wildbads-historic-halls": {
    text: "Look for the same architectural detail from two different pools. Notice how the edge of the water changes what you can see of the hall.",
  },
  "follow-the-water-of-the-tamina-gorge-into-bad-ragaz": {
    text: "Ask where the spring water enters the bathing system. If the gorge is closed, follow its route on a map before choosing a bath in town.",
  },
  "make-an-evening-walk-between-kinosakis-public-baths": {
    text: "Choose a second bathhouse within an easy walk and check its last admission first. Leave a stretch of the evening for the streets between the two.",
  },
  "kotohira-knead-sanuki-udon": {
    text: "Save a little attention for the width of the noodles you cut. When you eat them, see whether the wider ones feel different at the centre.",
  },
  "saint-nazaire-airbus-atlantic-fuselage": {
    text: "Ask the guide where the section in front of you will travel next. Look for the edges that have to meet a part made elsewhere.",
  },
  "muharraq-pearling-path-houses": {
    text: "Choose one open house and trace its connection to the shore on the visitor map. Ask whose work paid for the rooms you can enter.",
  },
  "corning-shape-glass-at-the-museum": {
    text: "Ask when the piece can safely leave the studio. If it needs to cool overnight, settle collection or shipping before you choose a design.",
  },
  "lahti-ski-jump-simulator": {
    text: "Watch one virtual jump before trying your own. Change only the timing of the take-off and compare the two landings.",
  },
  "goyang-motorstudio-car-safety-design": {
    text: "Find a line that starts in a drawing and survives on the finished body. Where does a door or window force the designer to interrupt it?",
  },
  "bundeena-jibbon-headland-boardwalk": {
    text: "At the public boardwalk, face back towards the beach and trace the route along the headland. Stay on the boardwalk and follow local photography guidance.",
  },
  "locarno-lido-lake-thermal-pool": {
    text: "Choose one point across the lake before going indoors. Look for it again from the bathing area and notice how much of the shoreline has disappeared.",
  },
  "yoichi-nikka-coal-fired-stills": {
    text: "Ask which parts of the still are heated directly. Keep that answer separate from what you think you can identify in the glass.",
  },
  "karuizawa-tombo-no-yu-forest-bath": {
    text: "Listen for the difference between the indoor bath and the forest edge. Keep the phone put away throughout the bathing area.",
  },
  "fingal-peninsula-bath-house": {
    text: "Choose a pool for its view and another for the shelter around it. Which one changes more when the wind picks up?",
  },
  "teshima-art-museum-water": {
    text: "Follow a single bead of water until it joins another. Wait for the next one to take a different path across what looked like a level floor.",
  },
  "hanmer-springs-thermal-rock-pools": {
    text: "Look for a patch of steam drifting across a colder background. Take the walk between pools slowly enough to notice the air temperature again.",
  },
  "laguardia-ysios-vineyard-tasting": {
    text: "Ask which parcel supplied one of the wines in your glass. Look back towards the vineyard and try to put the answer on the slope.",
  },
  "humlebaek-louisiana-sculpture-coast": {
    text: "Choose a sculpture that cuts into the horizon. Walk until the sea appears through it or disappears behind it, then turn back towards the galleries.",
  },
  "papenburg-meyer-shipbuilding-view": {
    text: "Find a doorway on the ship and use it to estimate the height of the deck. Check your estimate against the scale of the building around it.",
  },
  "dearborn-ford-rouge-assembly": {
    text: "After the Rouge tour, allow a separate admission for the Henry Ford Museum. Compare a vehicle on display with the point on the line where its body would first be recognisable.",
    source: "Visit Detroit",
    href: "https://visitdetroit.com/inside-the-d/ultimate-guide-to-visiting-the-henry-ford/",
    checkedOn: "2026-12-27",
  },
  "tilcajete-paint-wooden-nahual": {
    text: "Before painting, find the direction of the grain. Ask the maker where a turn in the wood suggested a change in the figure.",
  },
  "ilhavo-vista-alegre-porcelain-painting": {
    text: "Compare the first brushstroke with the last one on the same curve. Ask how firing will change the colour before you decide the piece is finished.",
  },
  "poitiers-futuroscope-motion-images": {
    text: "Once you are back on solid ground, compare notes about the moment the movement seemed to start. Was it the seat or the image that gave the first cue?",
  },
  "vezac-marqueyssac-boxwood-walk": {
    text: "Follow one clipped edge until it disappears into the next. Look for the point where the slope starts doing the work of the shears.",
  },
  "otways-fly-treetop-walk": {
    text: "Pick a trunk at ground level and look for its crown from the elevated path. How much of the tree was invisible from below?",
  },
  "shimamoto-yamazaki-monozukuri": {
    text: "Choose one question about a still before the tasting starts. Ask which difference between the samples the production team would trace back to that stage.",
  },
  "otake-simose-movable-galleries": {
    text: "Find the gap between two coloured volumes from the far side of the water. Check the current exhibition plan to see where that gap puts you indoors.",
  },
  "wales-bounce-below": {
    text: "Leave time for a separate slate history visit at Llechwedd. Ask how the chambers were cut before you try to imagine fitting a working mine into the space you crossed on nets.",
    source: "Visit Wales",
    href: "https://www.visitwales.com/destinations/north-wales/eryri-snowdonia-mountains-and-coast/insiders-guide-blaenau-ffestiniog",
    checkedOn: "2026-12-27",
  },
  "fabriano-paper-sheet": {
    text: "Hold the finished sheet up to light when the instructor says it is ready. Look for a thin patch and think back to the angle of the mould as you lifted it.",
  },
  "bali-john-hardy-customisation": {
    text: "Turn your wax model sideways. Ask which edge would be most likely to catch on clothing and what a jeweller would change before casting.",
  },
  "compare-buildings-on-foot-at-the-vitra-campus": {
    text: "Choose one threshold on the guided route and sketch it in three lines afterwards. Try the same exercise at the next building.",
  },
  "build-test-and-rebuild-in-billund": {
    text: "Take the same design question outside to Billund Sculpture Park. Walk beside the stream and choose a sculpture you could rebuild with the fewest bricks.",
    source: "Visit Denmark",
    href: "https://www.visitdenmark.com/denmark/plan-your-trip/billund-sculpture-park-a-scenic-sculpture-experience-for-the-whole-family-gdk611646",
    checkedOn: "2026-12-27",
  },
  "follow-a-story-around-the-next-bend-at-efteling": {
    text: "Choose a scene you know well and notice the last sound you hear as you leave it. How soon does the next story begin?",
  },
  "find-the-plants-behind-everyday-things-in-cornwall": {
    text: "Pick one plant behind a familiar ingredient. Look for the part that actually ends up in your kitchen and the process that gets it there.",
  },
  "read-stone-light-and-water-in-vals": {
    text: "Follow a single horizontal joint around a corner. Watch how it disappears at the waterline and comes back in the reflection.",
  },
  "bathe-among-hundertwassers-curves-in-styria": {
    text: "Look for a straight line from the pool edge to a window. Notice which parts of the building bend first when you change position.",
  },
  "watch-a-sports-car-take-shape-in-malvern": {
    text: "Choose one curve on the finished car. Ask the guide which tool gave it that shape and how the team checks it against the opposite side.",
  },
  "make-instant-noodles-from-flour-in-ikeda": {
    text: "Look at the strands just before they go into the next stage. Ask which step allows the block to become separate noodles again in hot water.",
  },
  "change-landscapes-without-leaving-albert-kahns-garden": {
    text: "Take the same turn in both directions. A view framed by branches on the way in may become a screen that hides the next garden on the way out.",
  },
  "find-a-solar-system-in-a-franeker-living-room": {
    text: "Stand where the ceiling and the ordinary furnishings fit in one view. Choose the slowest movement you can identify and ask how long a full circuit takes.",
  },
  "turn-loose-glass-beads-into-a-ponikla-ornament": {
    text: "Lay out the beads before joining them. Turn the pattern a quarter turn and look for the point where a single missing bead would interrupt the symmetry.",
  },
  "let-the-star-ferry-put-hong-kong-in-motion": {
    text: "Pick out one building on the opposite shore before leaving Tsim Sha Tsui. Watch where it slips behind another tower as the ferry changes its angle.",
  },
  "meet-lisbons-coast-on-a-surfboard": {
    text: "After the lesson, look along the beach towards São Julião da Barra Fort. From dry land, watch where the next line of waves begins to break.",
    source: "Visit Portugal",
    href: "https://www.visitportugal.com/en/node/141607",
    checkedOn: "2026-12-27",
  },
  "taste-what-changes-inside-a-spoonful": {
    text: "Let a second spoonful soften a little longer. Compare the moment the flavour arrives with the moment the cold falls away.",
  },
  "paddle-below-waterlands-low-bridges": {
    text: "From a place the guide chooses, look back at the last bridge. Notice the difference between the water level and the thresholds of the houses beyond it.",
  },
  "give-baden-three-hours-of-warm-water": {
    text: "Set aside part of your three hours for a pause away from the pools. Notice which sounds from the bathing rooms still reach you.",
  },
  "read-the-veld-with-a-san-guide": {
    text: "Ask your guide which detail made them stop. Let them decide what can be shared or photographed and leave tracks undisturbed.",
  },
  "stay-where-the-town-knows-your-host": {
    text: "Ask your host which part of the day is a good time to join in and which is family time. Plan your return around that answer.",
  },
  "meet-the-island-through-the-uga": {
    text: "Ask how local people decide when an uga should be left alone. Let the guide set the distance and keep any sighting to yourself.",
  },
  "stay-until-the-desert-loses-its-colour": {
    text: "Before dark, choose a ridge you can see from camp. Watch the outline stay sharp as the colour disappears from the rock below it.",
  },
  "build-hudut-from-the-coconut-outward": {
    text: "Taste the coconut base when invited, before the final bowl comes together. Ask how the cook decides the plantain has been worked enough.",
  },
  "pick-the-leaf-before-the-cup": {
    text: "Ask which leaves would be left for another day. Find the same distinction on the next bush before picking anything else.",
  },
  "coil-the-lowcountry-one-stitch-at-a-time": {
    text: "Watch the join between two coils. Ask how the maker decides when the base is wide enough for the wall to begin.",
  },
  "raise-a-room-from-a-circle": {
    text: "Ask the host to point out the first connection that holds the frame in tension. Wait for their direction before taking any weight.",
  },
  "hear-the-flute-before-anyone-plays": {
    text: "Look at the length of the fujara in relation to a player’s reach. Ask how the air gets to the top of the instrument.",
  },
  "let-the-drum-recover-its-history": {
    text: "Ask which sounds belong together with the drum. Listen for the role of the voice before trying to follow the rhythm alone.",
  },
  "meet-the-cloth-before-it-becomes-a-gift": {
    text: "Ask where one person’s work ends and the next person takes over. Look for that transition in the finished ngatu.",
  },
  "choose-the-harvest-before-the-cellar": {
    text: "Ask what the grower is checking in the fruit that morning. If picking is over, ask how that decision changed the work in the cellar.",
  },
  "when-the-sap-starts-to-run": {
    text: "Ask which stage of the season produced the syrup on your table. Taste a drop alone before adding it to a warm dish.",
  },
  "walk-where-the-sea-was": {
    text: "Ask the guide to point out the first channel that will fill on the incoming tide. Follow their route back even if the sand still looks dry.",
  },
  "the-tide-brings-the-horses": {
    text: "Watch the line of the net from the public viewing point. Look for the moment the horse changes direction and the line begins to turn.",
  },
  "when-the-sky-moves-as-one": {
    text: "Watch the edges of the flock before the centre. Ask where the birds might settle, then let the guide decide when to leave the viewing point.",
  },
  "the-pour-before-the-glass": {
    text: "Watch how much cider the pourer puts in the glass. Ask when to drink it and notice how quickly the bubbles disappear.",
  },
  "bread-from-the-tonir": {
    text: "If invited to help, compare the thickness at the centre of the lavash with the edge. Leave the hot wall of the tonir to the baker.",
  },
};
