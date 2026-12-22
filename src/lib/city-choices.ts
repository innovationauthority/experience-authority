import { fitsHour, visitTimeLabel } from "./visit-time";
import type { resolveCityChapters } from "./city-chapters";

type Chapter = ReturnType<typeof resolveCityChapters>[number];
type Direction = {
  slug: string;
  title: string;
  detail: string;
};

type CityChoices = {
  first: Direction;
  second: Direction;
  day: string;
};

/** A short cut to a single visit or an authored day. No inferred journeys
 * from a region name, and no implication that all stops are open today. */
const choices: Record<string, CityChoices> = {
  miami: {
    first: {
      slug: "miami-calle-ocho-cafecito-and-cubano",
      title: "Cafecito at a Calle Ocho window",
      detail:
        "Order coffee at the window. Leave extra time if you stay for a pressed sandwich.",
    },
    second: {
      slug: "let-light-change-the-room-in-miami",
      title: "A room of changing light at Superblue",
      detail: "Book a timed entry in Allapattah and allow about 90 minutes.",
    },
    day: "Vizcaya, lunch on Calle Ocho and an afternoon at Superblue",
  },
  bologna: {
    first: {
      slug: "bologna-mercato-delle-erbe-from-stall-to-lunch",
      title: "Lunch at Mercato delle Erbe",
      detail:
        "Try a folded piadina beside a sealed crescione. Aim for noon, Monday to Saturday.",
    },
    second: {
      slug: "bologna-read-how-a-musical-instrument-was-made",
      title: "A violin maker’s tools at the music museum",
      detail:
        "Look for the reconstructed workshop in Palazzo Sanguinetti. Closed Mondays.",
    },
    day: "The anatomical theatre, a market lunch and the music museum",
  },
  bath: {
    first: {
      slug: "bath-herschel-garden-uranus",
      title: "The garden where Herschel spotted Uranus",
      detail:
        "Follow the telescope from a basement workshop to the back garden. Check school and winter closures.",
    },
    second: {
      slug: "bath-roman-baths-follow-the-spring",
      title: "Follow the spring under Bath",
      detail:
        "Book a timed entry and trace the water as far as the Roman drain. Give the museum about 90 minutes.",
    },
    day: "The Herschels’ garden, the Roman Baths and a rooftop soak",
  },
  antwerp: {
    first: {
      slug: "antwerp-de-koninck-bolleke-brewery",
      title: "Why Antwerp calls it a Bolleke",
      detail:
        "Follow a round glass through the city brewery. Check the last admission before setting off.",
    },
    second: {
      slug: "antwerp-red-star-line-follow-a-passenger",
      title: "One passenger’s Atlantic crossing",
      detail:
        "Follow a passenger through the old departure sheds at the Red Star Line Museum. Allow 90 minutes.",
    },
    day: "The docks, fashion at MoMu and the city brewery",
  },
  tampere: {
    first: {
      slug: "tampere-kauppahalli-warm-mustamakkara",
      title: "A warm slice at the market",
      detail:
        "Try Tampere’s black sausage with lingonberries at the Lihakipparit counter. Go before the lunch rush.",
    },
    second: {
      slug: "tampere-vapriikki-play-finnish-games",
      title: "Play through Finnish game history",
      detail:
        "Try two generations of games at Vapriikki. Allow up to two hours for the games museum alone.",
    },
    day: "Vapriikki, a market lunch and the public sauna in Pispala",
  },
};

export function cityChoices(chapter: Chapter) {
  const edit = choices[chapter.slug];
  if (!edit || chapter.stops.length !== 3) return;
  const stops = new Map(chapter.stops.map(({ item }) => [item.slug, item]));
  const first = stops.get(edit.first.slug);
  const second = stops.get(edit.second.slug);
  const firstTime = visitTimeLabel(edit.first.slug);
  const secondTime = visitTimeLabel(edit.second.slug);
  if (!first || !fitsHour(first.slug) || !second || !firstTime || !secondTime)
    return;
  return [
    { label: firstTime, ...edit.first, href: "/experiences/" + first.slug },
    { label: secondTime, ...edit.second, href: "/experiences/" + second.slug },
    {
      label: "A whole day",
      title: edit.day,
      detail: chapter.pace,
      href: "/plan?chapter=" + chapter.slug,
    },
  ];
}
