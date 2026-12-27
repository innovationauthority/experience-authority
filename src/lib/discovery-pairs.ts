import type { PublicExperience } from "./catalog";
const routes: [string, string, string, string, number?][] = [
  [
    "San Francisco",
    "Ride the cable car, then see what pulls it.",
    "ride-san-francisco-at-the-grip-operators-pace",
    "san-francisco-watch-the-wheels-pulling-san-franciscos-cable-cars",
  ],
  [
    "Lima",
    "Follow a single thread, then step back to see thousands of pots.",
    "read-a-pre-columbian-textile-by-following-one-thread-in-lima",
    "lima-walk-between-the-pots-in-limas-open-storerooms",
  ],
  [
    "Antwerp",
    "Look for the shape of a dress, then the shape of a letter.",
    "look-at-the-shape-before-the-label-in-antwerp",
    "antwerp-watch-loose-letters-become-a-printed-page",
  ],
  [
    "Antwerp",
    "Go under the river on wooden escalators and above the docks at MAS.",
    "antwerp-sint-annatunnel-wooden-escalators",
    "antwerp-climb-antwerps-docks-through-a-spiral-of-windows",
  ],
  [
    "Yogyakarta",
    "See a story in silhouette and in dance on separate evenings.",
    "yogyakarta-follow-a-puppet-through-the-lit-screen",
    "yogyakarta-follow-the-ramayana-through-dance-at-prambanan",
    2,
  ],
  [
    "Kanazawa",
    "Notice what holds a branch up and what a pond reflects.",
    "kanazawa-dt-suzuki-water-mirror",
    "kanazawa-look-for-the-ropes-holding-kanazawas-pines-above-the-snow",
  ],
  [
    "Hanoi",
    "Follow the clay to Bát Tràng and return to Hanoi for sizzling fish.",
    "hanoi-bat-trang-old-quarter-clay",
    "hanoi-finish-hanois-turmeric-fish-with-dill-at-the-table",
  ],
  [
    "Fukuoka",
    "Trace the lines of a loom, then climb a staircase of trees.",
    "fukuoka-follow-a-silk-thread-on-a-hakata-loom",
    "fukuoka-climb-a-hillside-built-into-a-fukuoka-office-block",
  ],
  [
    "Abu Dhabi",
    "Compare the shade of mangrove roots with the light under a dome.",
    "abu-dhabi-watch-the-tide-between-the-roots-at-jubail",
    "abu-dhabi-follow-the-shifting-patches-of-daylight-under-the-louvre-abu-dhabi-dome",
  ],
  [
    "Penang",
    "Ride up the hill and walk out above the canopy.",
    "penang-habitat-langur-way",
    "penang-watch-the-hillside-close-around-the-train-on-penang-hill",
  ],
  [
    "Bologna",
    "Start at a market table and slow down in the greenhouses.",
    "bologna-mercato-delle-erbe-from-stall-to-lunch",
    "bologna-pause-by-bolognas-old-municipal-greenhouses",
  ],
  [
    "Singapore",
    "Taste the rice first at two very different tables.",
    "singapore-taste-the-coconut-rice-first-on-beach-road",
    "singapore-taste-the-rice-before-the-chicken-at-maxwell",
  ],
  [
    "Lisbon",
    "Follow the heat from a pastry oven to a power station.",
    "lisbon-taste-a-belem-tart-while-its-pastry-still-flakes",
    "lisbon-follow-the-coal-route-through-lisbons-power-station",
  ],
  [
    "Funchal, Madeira",
    "See what a hillside does to a garden and heat does to a wine.",
    "madeira-see-how-a-steep-madeira-garden-draws-a-pattern",
    "madeira-taste-what-warmth-does-to-madeira-in-a-funchal-wine-lodge",
  ],
  [
    "Brighton",
    "Swim the curve of a lido and ride the length of the beach.",
    "brighton-swim-along-the-curve-of-saltdeans-seaside-lido",
    "brighton-take-the-little-electric-railway-along-brighton-beach",
  ],
  [
    "Bordeaux",
    "Watch a bridge rise and a square vanish. Check both schedules first.",
    "bordeaux-catch-a-bordeaux-street-lifting-into-the-air",
    "bordeaux-wait-for-bordeauxs-square-to-disappear-into-mist",
  ],
  [
    "Utrecht",
    "Hear a machine play, then choose a concert by the room.",
    "utrecht-hear-a-utrecht-clock-play-a-tune-without-a-musician",
    "utrecht-choose-a-utrecht-concert-by-the-room-it-plays-in",
  ],
  [
    "Belfast",
    "Look for the ribs of a glasshouse and the hull of a ship.",
    "belfast-walk-from-a-glass-palm-house-to-a-sunken-forest",
    "belfast-step-aboard-the-ship-that-met-titanic-offshore",
  ],
  [
    "Palermo",
    "Compare the columns of a living tree with those of an opera house.",
    "palermo-walk-around-the-tree-that-grew-its-own-columns",
    "palermo-listen-for-an-echo-inside-palermos-opera-house",
  ],
  [
    "Ghent",
    "Break a sugar shell and follow a strand of cotton.",
    "ghent-break-through-the-shell-of-a-fresh-ghent-cuberdon",
    "ghent-follow-a-stolen-idea-through-ghents-spinning-machinery",
  ],
  [
    "Buenos Aires",
    "Browse the theatre boxes, then split a slice of onion pizza.",
    "buenos-aires-browse-a-buenos-aires-bookshop-from-the-theatre-boxes",
    "buenos-aires-share-a-thick-slice-of-onion-pizza",
  ],
  [
    "Kyoto",
    "Try braiding by hand and weaving on a loom.",
    "braid-a-small-kyoto-cord-one-crossing-at-a-time",
    "kyoto-weave-a-small-strip-of-nishijin-cloth",
  ],
];
export function discoveryPairs(items: readonly PublicExperience[]) {
  const bySlug = new Map(items.map((item) => [item.slug, item]));
  return routes.flatMap(([city, line, first, second, secondDay = 1]) => {
    const a = bySlug.get(first),
      b = bySlug.get(second);
    return a &&
      b &&
      a.countrySlug === b.countrySlug &&
      a.regionSlug &&
      a.regionSlug === b.regionSlug &&
      a.image &&
      b.image
      ? [{ city, line, stops: [a, b], secondDay }]
      : [];
  });
}
export type Pair = ReturnType<typeof discoveryPairs>[number];
export function companion(
  item: PublicExperience,
  items: readonly PublicExperience[],
) {
  const pair = discoveryPairs(items).find((p) =>
    p.stops.some((s) => s.id === item.id),
  );
  const other = pair?.stops.find((s) => s.id !== item.id);
  return pair && other ? { item: other, line: pair.line, pair } : undefined;
}
