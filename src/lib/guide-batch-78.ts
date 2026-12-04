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
      "Visit Palazzo Sanguinetti at Strada Maggiore 34. Bologna Welcome lists a lunch closure until 14:30 Tuesday to Friday, with continuous hours at weekends. It lists a Monday closure and separate holiday hours. Check the current admission details and the workshop display on the day.",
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
