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

const checkedOn = "2026-12-04";
const vizcaya = "https://vizcaya.org/welcome/";
const ventanita = "https://www.versaillesrestaurant.com/la-ventanita";
const mercato = "https://www.mercatodelleerbe.eu/";
const musica =
  "https://www.bolognawelcome.com/it/luoghi/musei-e-collezioni-private/museo-internazionale-e-biblioteca-della-musica";
const quebecExhibition =
  "https://mcq.org/en/discover/exhibitions/in-other-words-quebec/";
const quebecFerry =
  "https://www.traversiers.com/en/our-ferries/quebec-city-levis-ferry/schedule";
const hakataMachiya = "https://hakatamachiya.com/news/opening-hours/";
const yataiKeiji = "https://yataikeiji.com/menu.html";

const records: LocalGuide[] = [
  {
    slug: "miami-vizcaya-stone-barge-from-the-terrace",
    title: "Read a stone ship as a breakwater at Vizcaya",
    field: "learn",
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "miami",
    place: "Miami, Coconut Grove",
    summary:
      "From Vizcaya’s East Terrace, look past the carvings to see how a stone ship helps shield the estate from Biscayne Bay.",
    kernel:
      "Start at the house and work towards the bay. From the public terrace, take in the shape of the stone ship before looking for details in its carved sides. Then step back to line up the ship, terrace and house. Seen together, the ornament starts to read as coastal infrastructure.",
    rootedness:
      "Vizcaya built the barge in 1916. The limestone-clad structure takes the shape of a boat, with figures commissioned from Alexander Stirling Calder. The museum uses it to explain the effects of salt water, storm waves and high tides on the estate.",
    shift:
      "See how a feature designed to be looked at also does practical work on the waterfront.",
    humanReturn:
      "Take one question to the next waterfront you visit: where does decoration end and protection begin?",
    responsibility:
      "View the barge from admitted areas on shore. There is no public boarding. The route includes outdoor paths, and weather or conservation work can change what is open. Check the museum’s accessibility information and terrace notices.",
    evidence:
      "Vizcaya documents the public terrace view, the purpose of the barge and admission rules. EA’s review is based on those sources. The photograph shows the structure from shore.",
    duration:
      "Allow 90 minutes to two hours for the house, terrace and nearby gardens.",
    participation:
      "Self-guided house and garden visit with a waterfront viewpoint.",
    access:
      "Use the official admission page for 3251 South Miami Avenue. Regular hours are 09:30 to 16:30, except Tuesdays. The museum announces closure from 11 to 15 December 2026 for a private rental, plus 25 December. Check the latest notice before booking. The Village across the road has separate access.",
    guideReview: {
      scope: "public_admission",
      accessUrl: vizcaya,
      reviewBy: "2027-01-15",
      sources: [
        {
          title: "Vizcaya: hours, tickets and holiday closures",
          url: vizcaya,
          note: "Official visitor hours, admission, and December exceptions.",
        },
        {
          title: "Vizcaya: viewing the Stone Barge from shore",
          url: "https://vizcaya.org/bargelive/",
          note: "The museum identifies the Lower East Terrace viewpoint and explains the boarding restriction.",
        },
        {
          title: "Miami-Dade cultural guide: Vizcaya",
          url: "https://ftp.miamidadearts.org/sites/default/files/files/inline/91-2425-138559_golden_ticket_guide_2026_final_web_v02_0.pdf#page=30",
          note: "County cultural directory lists the house and gardens as a public museum.",
        },
      ],
    },
  },
  {
    slug: "miami-calle-ocho-cafecito-and-cubano",
    title: "Go from the cafecito window to a Cubano on Calle Ocho",
    field: "taste",
    country: "United States",
    countrySlug: "united-states",
    regionSlug: "miami",
    place: "Miami, Little Havana",
    summary:
      "Start at Versailles’s walk-up window, then sit down for a Cuban sandwich. Two stops at one address show different ways to take a break on Calle Ocho.",
    kernel:
      "Order a small cafecito at the ventanita. If there are several of you, ask for a colada with cups to share. For lunch, go to the restaurant and order the classic Cuban sandwich. Notice what happens at the first bite: the pressed bread gives way to roast pork and ham, then the pickle and mustard cut through the richness.",
    rootedness:
      "On Calle Ocho, the walk-up coffee window gives people somewhere to make a brief stop without taking a table. Cafecitos, cortaditos and shareable coladas serve different kinds of pause. Versailles brings that street-facing routine and a full dining room together at one address.",
    shift:
      "Choose the form of the coffee break first, then notice what changes when you sit down.",
    humanReturn:
      "Learn how to order your next cafecito and recognise the difference between a quick counter stop and a sit-down lunch.",
    responsibility:
      "Give people room to reach the window. Ask before photographing anyone. The sandwich contains pork, dairy and wheat in the published menu. Ask staff about ingredients and alternatives if needed.",
    evidence:
      "The restaurant confirms the coffee service and the Cuban sandwich. The destination bureau describes the walk-up window as part of ordinary neighbourhood use. EA has not assessed queues or food on site.",
    duration:
      "Allow about an hour for coffee and lunch, plus any wait for a table.",
    participation: "Walk-up coffee and a separately ordered sit-down meal.",
    access:
      "The window and restaurant are at 3555 SW 8th Street. Check service hours for the day, especially on holidays. The restaurant says ordinary parties are seated in arrival order. Coffee and lunch are charged separately.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: ventanita,
      reviewBy: "2027-01-15",
      sources: [
        {
          title: "Versailles: La Ventanita",
          url: ventanita,
          note: "The first-party page names coffee drinks and locates the walk-up window.",
        },
        {
          title: "Versailles: restaurant menu",
          url: "https://www.versaillesrestaurant.com/menu",
          note: "The restaurant lists the Cuban sandwich and its ingredients.",
        },
        {
          title: "Versailles: contact, hours and seating",
          url: "https://www.versaillesrestaurant.com/contact",
          note: "First-party hours and ordinary walk-in seating policy.",
        },
        {
          title: "Greater Miami Convention and Visitors Bureau: Little Havana",
          url: "https://www.miamiandbeaches.com/things-to-do/art-and-culture/explore-arts-culture-in-little-havana",
          note: "Describes the neighbourhood context and walk-up service.",
        },
      ],
    },
  },
  {
    slug: "bologna-mercato-delle-erbe-from-stall-to-lunch",
    title: "Ask about Parmigiano, then eat lunch at Mercato delle Erbe",
    field: "taste",
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "bologna",
    place: "Bologna, Via Ugo Bassi",
    summary:
      "At Mercato delle Erbe, ask a cheesemonger how age changes Parmigiano, then try a sealed Romagnol flatbread from a kitchen in the same hall.",
    kernel:
      "Begin at Formaggeria Barbieri and ask how two ages of Parmigiano Reggiano differ. Buy a small piece if you want to compare it later. Then go to Sfarinà inside the market and order a crescione. Take a bite through the seam where the dough has been sealed around the filling. If you are sharing lunch, compare it with a piadina, which folds around its filling after cooking.",
    rootedness:
      "The covered market on Via Ugo Bassi brings fresh produce, bread, cheeses and other daily shopping under one roof. The 2014 refurbishment added places to eat alongside the food sellers. Arriving while both are open lets you see the two uses in the same visit.",
    shift: "Read age at the cheese counter and shape at the flatbread counter.",
    humanReturn:
      "Learn two terms you can use on the next market visit: the cheese’s ageing and the flatbread’s shape.",
    responsibility:
      "Leave room for people doing their shopping. Ask a vendor before photographing a stall. Kitchens and stalls operate separately, so check the menu and allergens at the counter serving you.",
    evidence:
      "The consortium lists the market’s separate retail and dining hours. The cheesemonger and flatbread kitchen publish their addresses and opening times. The examples describe two adjoining businesses and make no claim that one supplies the other.",
    duration: "Allow about an hour for a lap of the market and lunch.",
    participation:
      "Visit a cheesemonger and order a flatbread from a separate market kitchen.",
    access:
      "Aim for noon Monday to Saturday. The market entrance is Via Ugo Bassi 23, Barbieri lists Via Ugo Bassi 25 and Sfarinà lists Via Belvedere 6 inside the market. Start at Barbieri, which closes earlier on Tuesdays, Thursdays and Saturdays and is closed on Sundays. Sfarinà lists takeaway service. Check both hours and any dietary needs.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: mercato,
      reviewBy: "2027-01-24",
      sources: [
        {
          title: "Mercato delle Erbe consortium: vendors and hours",
          url: mercato,
          note: "Lists food sellers, restaurants and their different service windows.",
        },
        {
          title: "Italia.it: Mercato delle Erbe",
          url: "https://www.italia.it/en/emilia-romagna/bologna/mercato-delle-erbe",
          note: "Italy’s visitor portal describes the fresh market and lunch service.",
        },
        {
          title: "Formaggeria Barbieri: market address, cheeses and hours",
          url: "https://www.formaggeriabarbieri.com/",
          note: "The shop lists Parmigiano Reggiano, its Mercato delle Erbe address and daily retail hours.",
        },
        {
          title: "Sfarinà: market location and flatbread menu",
          url: "https://sfarina.eu/",
          note: "The kitchen distinguishes sealed crescioni from piadine and lists its market takeaway hours.",
        },
      ],
    },
  },
  {
    slug: "bologna-read-how-a-musical-instrument-was-made",
    title: "Find a violin maker’s tools in Bologna’s music museum",
    field: "learn",
    country: "Italy",
    countrySlug: "italy",
    regionSlug: "bologna",
    place: "Bologna, Palazzo Sanguinetti",
    summary:
      "Begin with the instruments in a painted room at Bologna’s music museum, then look for the tools a local violin maker left behind.",
    kernel:
      "In the first room, give the painted trees a glance and turn back to the instruments. Choose one stringed instrument and follow the path from the place where a player touches it to the body that carries the sound. Look for the reconstructed workshop of violin maker Otello Bignami on the ground floor. Pick one tool and ask what part of an instrument it might help shape.",
    rootedness:
      "Palazzo Sanguinetti puts historic instruments beside printed music, portraits and letters from Bologna’s musical life. The reconstructed workshop brings the work of a twentieth-century Bolognese violin maker into the same building as earlier objects.",
    shift:
      "Look at the instrument as a set of choices someone made in wood, strings and space.",
    humanReturn:
      "One feature to look for the next time you see a string player perform.",
    responsibility:
      "Follow display and photography rules. The museum visit is to look at the instruments and workshop. Live music and hands-on activity require a separate advertised programme. Check the current accessibility information for the building.",
    evidence:
      "Bologna’s visitor office and the Ministry of Culture identify the exhibits and Bignami workshop. Display objects can change. EA has not visited or checked an individual event.",
    duration:
      "Allow 60 to 90 minutes for the galleries and reconstructed workshop.",
    participation:
      "Self-guided museum visit focused on instruments and how they were made.",
    access:
      "Visit Palazzo Sanguinetti at Strada Maggiore 34. Bologna Welcome lists a lunch closure until 14:30 Tuesday to Friday, with continuous hours at weekends. The museum closes on Mondays. On 24 and 31 December the listed hours are 10:00 to 14:00. Check the current admission details and the workshop display on the day.",
    guideReview: {
      scope: "public_admission",
      accessUrl: musica,
      reviewBy: "2027-01-24",
      sources: [
        {
          title: "Bologna Welcome: visit the Museo della Musica",
          url: musica,
          note: "Visitor hours and holiday exceptions, rooms, collection and Bignami workshop.",
        },
        {
          title:
            "Italian Ministry of Culture: Museo internazionale e biblioteca della musica",
          url: "https://cultura.gov.it/luogo/museo-internazionale-e-biblioteca-della-musica",
          note: "Describes the opening Boschereccia room and the reconstructed violin-making workshop.",
        },
        {
          title: "Metropolitan City of Bologna: museum collections",
          url: "https://www.cittametropolitana.bo.it/cultura/guidaMusei/Museo_Internazionale_e_Biblioteca_della_Musica_di_Bologna/Museo_internazionale_e_biblioteca_della_Musica_di_Bologna",
          note: "Identifies preserved instruments, early music texts and visitor services.",
        },
      ],
    },
  },
  {
    slug: "quebec-city-read-the-river-in-two-museum-rooms",
    title: "Follow Québec’s trade from an excavation to a general store",
    field: "learn",
    country: "Canada",
    countrySlug: "canada",
    regionSlug: "quebec-city",
    place: "Québec City, Lower Town",
    summary:
      "Trace how goods moved between people in two galleries at the Musée de la civilisation, then step back out towards the working river.",
    kernel:
      "At In Other Words, Québec, begin in Inhabiting. Look for an object excavated at Cartier-Roberval and read what it tells you about the French settlement at Cap-Rouge. Then go to Exchanging and choose an example from the displays about fairs or general stores. Compare how people got hold of things in the two settings.",
    rootedness:
      "The permanent exhibition looks at encounters that shaped life across Québec. Inhabiting includes material from a sixteenth-century site along the Saint Lawrence, while Exchanging traces trade through Indigenous fairs, general stores, factories and other forms of exchange. Start with two examples and keep their different times and contexts in view.",
    shift:
      "Give one label enough time to learn what the object was used for, who handled it and what remains uncertain.",
    humanReturn:
      "When you walk back towards the river, picture it as a route people used to move everyday goods.",
    responsibility:
      "Use the museum’s labels for the specific communities and periods represented. Stay with the published displays, follow photography rules and check the museum’s access information for your visit.",
    evidence:
      "The museum documents the exhibition’s layout, archaeological display and admission. Destination Québec cité confirms the exhibition and its Lower Town setting. The photograph shows the museum’s interior circulation space.",
    duration:
      "Allow 60 to 90 minutes for the two pavilions and an unhurried look at the labels.",
    participation:
      "Self-guided museum visit focused on two exhibition pavilions.",
    access:
      "Go to 85 rue Dalhousie. The museum’s winter schedule is usually Tuesday to Sunday from 10:00 to 17:00. It posts special holiday hours and closes on 25 December and 1 January. This exhibition closes for maintenance from 25 to 29 January 2027. Check the museum’s own calendar and ticket page.",
    guideReview: {
      scope: "public_admission",
      accessUrl: quebecExhibition,
      reviewBy: "2027-01-15",
      sources: [
        {
          title: "Musée de la civilisation | In Other Words, Québec",
          url: quebecExhibition,
          note: "The museum lists the pavilions, archaeological objects and January maintenance dates.",
        },
        {
          title: "Musée de la civilisation | Visitor hours and tickets",
          url: "https://mcq.org/en/visit/schedule-and-rates/",
          note: "Official winter and holiday hours and admission.",
        },
        {
          title: "Destination Québec cité | Museums in Québec City",
          url: "https://www.quebec-cite.com/en/what-to-do-quebec-city/museums",
          note: "The city’s tourism office identifies the permanent exhibition and the museum’s location between Petit-Champlain and the Old Port.",
        },
        {
          title: "Buffet de l’Antiquaire | Old Port address and hours",
          url: "https://lebuffetdelantiquaire.com/nous-joindre/",
          note: "The optional lunch stop in the local day plan confirms walk-in seating on rue Saint-Paul.",
        },
      ],
    },
  },
  {
    slug: "quebec-city-cross-the-st-lawrence-to-levis",
    title: "Read Québec’s cliff from the Lévis ferry",
    field: "move",
    country: "Canada",
    countrySlug: "canada",
    regionSlug: "quebec-city",
    place: "Québec City, Saint Lawrence waterfront",
    summary:
      "Take the public ferry as a foot passenger and watch the roofs of Lower Town separate from the Château Frontenac as the boat pulls away.",
    kernel:
      "Board in Québec and look back once the ferry clears the terminal. Find the roofs near the landing first, then follow the slope up to Château Frontenac on Cap Diamant. Step off at Lévis and take another look from the public waterfront if open. On the way back, watch the two levels draw together again.",
    rootedness:
      "The ferry runs between two working terminals. Its short crossing gives you enough distance to see how the Lower Town curls around the foot of the cliff and how the hotel sits above it. In cold weather, make the crossing from inside if the outside deck is closed or uncomfortable.",
    shift:
      "Use the time between the two docks to orient yourself before walking the older streets at ground level.",
    humanReturn:
      "You can place the waterfront, the cliff and the Upper Town in one view.",
    responsibility:
      "Follow the crew’s instructions and leave room for commuters. Deck access, visibility and sailing times can change with wind, ice or tides. Check the operator’s accessibility information and live notices for both legs before setting out.",
    evidence:
      "The Société des traversiers du Québec publishes public pedestrian access, fares and schedules. Destination Québec cité describes the crossing and the view from Lévis. The photograph was taken on shore in Lévis.",
    duration:
      "About 12 minutes each way on the water. Allow 60 to 90 minutes for both crossings and time ashore.",
    participation: "Independent round trip on a scheduled public ferry.",
    access:
      "Use the Québec ferry terminal at 10 rue des Traversiers. Foot passengers buy at the terminal and board in arrival order. Online fare sales are currently unavailable. Check departures in both directions and allow time to disembark and reboard in Lévis.",
    guideReview: {
      scope: "public_admission",
      accessUrl: quebecFerry,
      reviewBy: "2027-01-15",
      sources: [
        {
          title: "Société des traversiers du Québec | Québec–Lévis schedule",
          url: quebecFerry,
          note: "Official sailings, notices and no-reservation policy.",
        },
        {
          title: "Société des traversiers du Québec | Passenger fares",
          url: "https://www.traversiers.com/en/our-ferries/quebec-city-levis-ferry/fares",
          note: "Foot passenger fares, terminal purchases and companion arrangements.",
        },
        {
          title: "Destination Québec cité | Crossing the Saint Lawrence",
          url: "https://www.quebec-cite.com/en/what-to-do-quebec-city/quebec-city-levis-ferry",
          note: "The city’s tourism office documents journey time and the relationship between the terminal, the Lower Town and the viewpoint across the river.",
        },
      ],
    },
  },
  {
    slug: "fukuoka-follow-a-silk-thread-on-a-hakata-loom",
    title: "Follow a silk thread through a Hakata loom",
    field: "witness",
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "fukuoka",
    place: "Fukuoka, Reisenmachi",
    summary:
      "In a former weaver’s townhouse opposite Kushida Shrine, watch a Hakata-ori artisan turn rows of silk thread into a patterned cloth.",
    kernel:
      "Find the loom in the machiya building of the Hakata Machiya Folk Museum. Follow the sideways movement of the shuttle across the threads stretched on the frame. Watch what happens to that row as the weaver brings it tight against the previous one. If the artisan is able to offer a short turn at the loom, follow their instructions.",
    rootedness:
      "The museum moved and restored a former Hakata-ori weaver’s townhouse. The city preserves the building as a cultural property. Seeing cloth made in a house once used by a weaving household makes the working space part of the visit.",
    shift:
      "Watch one pass of the shuttle all the way through before looking at the pattern.",
    humanReturn:
      "The finished textile gives you a way to remember the small repeated movement that made it.",
    responsibility:
      "Allow the craftsperson to set the pace. Ask before photographing or touching the equipment. The short hands-on opportunity depends on the work in progress. Confirm language and mobility needs with the museum in advance.",
    evidence:
      "The museum documents the demonstration, its timetable and the conditions for trying the loom. Fukuoka City describes the restored weaver’s house. The photograph shows the actual loom at the museum.",
    duration:
      "Allow about 45 to 60 minutes for the demonstration and townhouse.",
    participation:
      "Observe a live demonstration, with a brief hands-on turn only when offered.",
    access:
      "Go to 6-10 Reisenmachi and aim for the listed 11:00 to 12:30 demonstration window. Watching is free with no reservation. The museum lists no weaving on Wednesdays or in July through September. It normally closes on the fourth Monday, or the next working day if that is a holiday. It lists 28 to 31 December 2026 as closed. Check the Japanese schedule for current exceptions.",
    guideReview: {
      scope: "public_observation",
      accessUrl: hakataMachiya,
      reviewBy: "2027-01-08",
      sources: [
        {
          title: "Hakata Machiya Folk Museum | Demonstration schedule",
          url: hakataMachiya,
          note: "The museum’s Japanese calendar lists weaving slots, seasonal pauses and holiday closures.",
        },
        {
          title: "Hakata Machiya Folk Museum | Watching and trying Hakata-ori",
          url: "https://hakatamachiya.com/experience/",
          note: "Establishes the free drop-in viewing and the artisan’s discretion about a hands-on turn.",
        },
        {
          title: "Fukuoka City | Craft at the Hakata Machiya Folk Museum",
          url: "https://yokanavi.com/features/86030",
          note: "The city describes the former weaver’s house and the traditional crafts demonstrated there.",
        },
      ],
    },
  },
  {
    slug: "fukuoka-eat-ramen-at-an-akasaka-yatai",
    title: "Order ramen at a sidewalk yatai in Fukuoka",
    field: "taste",
    country: "Japan",
    countrySlug: "japan",
    regionSlug: "fukuoka",
    place: "Fukuoka, Akasaka",
    summary:
      "Take a seat at Yatai Keiji’s small counter in Akasaka. Try the ramen or ask for yaki ramen to see what the griddle does to the noodles.",
    kernel:
      "Approach once the stall is set up and ask the cook whether there is room. Check the menu and order a dish and drink together. With two people, ask if you can try a bowl of ramen and a plate of yaki ramen between you. The bowl brings the noodles in broth. The griddle version uses the noodles in a different way, with less liquid on the plate.",
    rootedness:
      "A yatai is a small temporary kitchen with a counter on public space. Fukuoka’s official guide lists ramen among the established dishes. Keiji sets up in Akasaka, away from the busiest riverfront stalls. The compact counter makes it easy to see how one cook works and serves in the same space.",
    shift:
      "Notice how a compact kitchen, a few seats and a public pavement shape the pace of dinner.",
    humanReturn:
      "You can recognise a different use for the same kind of noodle on the next menu you read in Fukuoka.",
    responsibility:
      "Go solo or in a pair if possible. Keep the pavement clear, bring cash as backup and move on when you finish if someone is waiting. Confirm the cover charge, dietary needs and the day’s dishes before ordering. Ask before photographing the cook or customers.",
    evidence:
      "Keiji publishes its pitch, menu and visitor guidance. Fukuoka’s official map lists the stall and its etiquette page describes walk-up seating. The photograph documents noodle preparation at Keiji in 2019.",
    duration: "Allow about 45 minutes for dinner plus any wait for a seat.",
    participation: "Order and eat at a small open-air counter.",
    access:
      "Find the stall at 1-1-29 Akasaka. The operator’s own page lists a 19:00 start and regular closures on Sunday, Monday and Tuesday. Check its current notice before leaving. Rain or strong winds can cancel service, and dishes and seating depend on the night.",
    guideReview: {
      scope: "public_hospitality",
      accessUrl: yataiKeiji,
      reviewBy: "2027-01-08",
      sources: [
        {
          title: "Yatai Keiji | Menu, location and opening notes",
          url: yataiKeiji,
          note: "The stall’s own menu and Akasaka pitch, with a 19:00 start and weather caveats.",
        },
        {
          title: "Yatai Keiji | Yatai etiquette and money",
          url: "https://yataikeiji.com/ruleguid.html",
          note: "The operator’s advice about small parties, queues and carrying cash.",
        },
        {
          title: "Fukuoka City | How to enjoy yatai",
          url: "https://gofukuoka.jp/yatai-howto.html",
          note: "Official visitor guidance on ordering, available dishes, cash and walk-up seating.",
        },
        {
          title: "Fukuoka City | Yatai map",
          url: "https://gofukuoka.jp/yatai/img/yataimap_eng.pdf",
          note: "The city map identifies Keiji among the stalls around the city centre.",
        },
      ],
    },
  },
];

export const guideBatch78: PublicExperience[] = records.map(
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
      checkedOn,
    },
  }),
);
