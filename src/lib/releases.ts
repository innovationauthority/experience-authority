import { edition76 } from "./discovery-batch-76";
import { edition77 } from "./discovery-batch-77";
import { discoveryBatch69 } from "./discovery-batch-69";
import { discoveryBatch68 } from "./discovery-batch-68";
import { discoveryBatch67 } from "./discovery-batch-67";
import { discoveryBatch66 } from "./discovery-batch-66";
import { discoveryBatch65 } from "./discovery-batch-65";
import { discoveryBatch64 } from "./discovery-batch-64";
import { edition20261101ThirdPass } from "./discovery-batch-63";
import { edition20261101SecondPass } from "./discovery-batch-62";
import { edition20261028 } from "./discovery-batch-60";
import type { PublicExperience } from "./catalog";
import { edition20260923 } from "./discovery-batch-40";
import { edition20260924 } from "./discovery-batch-41";
import { edition20260925 } from "./discovery-batch-42";
import { edition20260927 } from "./discovery-batch-43";
import { edition20261007 } from "./discovery-batch-44";
import { edition20261014 } from "./discovery-batch-45";
import { edition20261017 } from "./discovery-batch-46";
import { edition20261020 } from "./discovery-batch-47";
import { edition20261020SecondPass } from "./discovery-batch-48";
import { edition20261021 } from "./discovery-batch-49";
import { edition20261021SecondPass } from "./discovery-batch-50";
import { edition20261021ThirdPass } from "./discovery-batch-51";
import { edition20261021FourthPass } from "./discovery-batch-52";
import { edition20261021FifthPass } from "./discovery-batch-53";
import { edition20261021SixthPass } from "./discovery-batch-54";
import { edition20261021SeventhPass } from "./discovery-batch-55";
import { edition20261021EighthPass } from "./discovery-batch-56";
import { edition20261021NinthPass } from "./discovery-batch-57";
import { edition20261027SecondPass } from "./discovery-batch-59";
import { edition20261027 } from "./discovery-batch-58";

/** Publication dates are distinct from source-check dates. Older undated guides are not backfilled. */
export const guideReleases = [
  {
    date: "2026-12-04",
    slugs: [
      "quebec-city-read-the-river-in-two-museum-rooms",
      "quebec-city-cross-the-st-lawrence-to-levis",
      "fukuoka-follow-a-silk-thread-on-a-hakata-loom",
      "fukuoka-eat-ramen-at-an-akasaka-yatai",
      "miami-vizcaya-stone-barge-from-the-terrace",
      "miami-calle-ocho-cafecito-and-cubano",
      "bologna-mercato-delle-erbe-from-stall-to-lunch",
      "bologna-read-how-a-musical-instrument-was-made",
    ],
  },
  {
    date: "2026-11-20",
    slugs: [
      ...Object.values(edition77).flat(),
      ...Object.values(edition76).flat(),
    ],
  },
  {
    date: "2026-11-04",
    slugs: [
      "antwerp-red-star-line-follow-a-passenger",
      "antwerp-de-koninck-bolleke-brewery",
      "matsuyama-castle-follow-the-gates",
      "matsuyama-botchan-train-to-dogo",
      "bath-herschel-garden-uranus",
      "bath-roman-baths-follow-the-spring",
      "tampere-vapriikki-play-finnish-games",
      "tampere-kauppahalli-warm-mustamakkara",
      "tallinn-lennusadam-lembit-submarine",
      "tallinn-kalma-neighbourhood-sauna",
      "seattle-ballard-locks-watch-a-lockage",
      "seattle-fishermens-terminal-fish-counter",
      "zagreb-esplanade-baked-strukli",
      "zagreb-tesla-demonstration-lab",
      "rotterdam-depot-boijmans-art-storage",
      "rotterdam-fenix-migration-warehouse",
      "montevideo-torres-garcia-museum",
      "montevideo-mercado-del-puerto-parrilla",
      "montevideo-teatro-solis-guided-tour",
      "montevideo-rambla-sur-playa-ramirez",
      "montevideo-las-llamadas-candombe-parade",
      ...Object.keys(discoveryBatch69),
      ...Object.keys(discoveryBatch68),
      ...Object.keys(discoveryBatch67),
    ],
  },
  {
    date: "2026-11-03",
    slugs: [
      ...Object.keys(discoveryBatch66),
      ...Object.keys(discoveryBatch65),
      ...Object.keys(discoveryBatch64),
    ],
  },
  {
    date: "2026-11-01",
    slugs: [
      ...Object.values(edition20261101ThirdPass).flat(),
      ...Object.values(edition20261101SecondPass).flat(),
      "follow-the-art-beyond-the-room-in-tokyo",
      "watch-a-sports-car-take-shape-in-malvern",
      "make-your-own-shiraz-blend-in-mclaren-vale",
    ],
  },
  { date: "2026-10-28", slugs: Object.values(edition20261028).flat() },
  {
    date: "2026-10-27",
    slugs: [
      ...Object.values(edition20261027SecondPass).flat(),
      ...Object.values(edition20261027).flat(),
    ],
  },
  {
    date: "2026-10-21",
    slugs: [
      ...Object.values(edition20261021NinthPass).flat(),
      ...Object.values(edition20261021EighthPass).flat(),
      ...Object.values(edition20261021SeventhPass).flat(),
      ...Object.values(edition20261021SixthPass).flat(),
      ...Object.values(edition20261021FifthPass).flat(),
      ...Object.values(edition20261021FourthPass).flat(),
      ...Object.values(edition20261021ThirdPass).flat(),
      ...Object.values(edition20261021SecondPass).flat(),
      ...Object.values(edition20261021).flat(),
    ],
  },
  {
    date: "2026-10-20",
    slugs: [
      ...Object.values(edition20261020SecondPass).flat(),
      ...Object.values(edition20261020).flat(),
    ],
  },
  { date: "2026-10-17", slugs: Object.values(edition20261017).flat() },
  { date: "2026-10-14", slugs: Object.values(edition20261014).flat() },
  { date: "2026-10-07", slugs: Object.values(edition20261007).flat() },
  { date: "2026-09-27", slugs: Object.values(edition20260927).flat() },
  { date: "2026-09-25", slugs: Object.values(edition20260925).flat() },
  { date: "2026-09-24", slugs: Object.values(edition20260924).flat() },
  { date: "2026-09-23", slugs: Object.values(edition20260923).flat() },
  {
    date: "2026-09-19",
    slugs: [
      "stay-where-the-town-knows-your-host",
      "follow-the-colour-back-to-the-wool",
      "meet-the-island-through-the-uga",
      "let-the-room-introduce-mindelo",
      "stay-until-the-desert-loses-its-colour",
      "build-hudut-from-the-coconut-outward",
      "pick-the-leaf-before-the-cup",
      "coil-the-lowcountry-one-stitch-at-a-time",
      "raise-a-room-from-a-circle",
      "watch-the-body-tension-the-loom",
      "read-prague-through-a-movement",
      "hear-the-flute-before-anyone-plays",
      "walk-where-terere-is-everyday-language",
      "meet-the-largest-fish-on-its-terms",
      "let-the-drum-recover-its-history",
      "let-the-clay-keep-the-fingerprints",
      "meet-the-cloth-before-it-becomes-a-gift",
      "enter-sevdah-through-the-room-that-remembers-it",
      "watch-silver-become-a-line",
      "let-the-ballad-move-the-circle",
      "hear-the-drum-after-sunset",
      "hear-the-wooden-racket-crack",
      "follow-cardboard-toward-bay-street",
      "move-the-stone-that-holds-the-water",
      "choose-the-harvest-before-the-cellar",
    ],
  },
  {
    date: "2026-09-15",
    slugs: [
      "draw-the-line-that-keeps-the-colour-out",
      "meet-the-wine-below-the-cellar-floor",
      "climb-without-making-the-mountain-yours",
      "let-the-jebena-slow-the-cup",
      "let-the-lateen-sail-read-lamus-water",
      "hear-the-mallet-open-the-cloth",
      "begin-haida-gwaii-with-haida-voices",
      "let-the-band-open-the-dance-floor",
      "watch-rio-build-the-parade-before-carnaval",
      "stand-where-the-sound-system-does-the-talking",
      "roast-the-cup-on-kilimanjaros-slopes",
      "listen-for-the-turn-inside-mugham",
      "hear-a-drum-become-an-instrument",
      "read-the-ballroom-above-the-shop",
      "read-the-island-one-stone-at-a-time",
      "read-the-ring-before-the-horse-runs",
      "let-the-pony-read-the-mountain",
      "wait-until-the-turtle-is-ready",
      "read-nubia-before-the-sail-opens",
      "watch-one-bolt-cross-the-republic",
      "meet-the-rose-before-it-becomes-water",
      "walk-inside-the-earthen-ring",
      "follow-the-pearl-back-underwater",
      "read-a-city-from-the-waterline",
      "let-the-delta-decide-the-route",
      "follow-a-sheet-back-to-the-mulberry-branch",
      "follow-kente-one-strip-at-a-time",
      "see-lunch-built-from-fire-stone-and-leaves",
      "take-the-lagoon-one-stroke-at-a-time",
    ],
  },
  {
    date: "2026-09-14",
    slugs: [
      "let-the-city-take-its-evening-walk",
      "watch-a-town-move-in-prayer",
      "let-the-leaves-reach-the-water-first",
      "watch-flowers-enter-the-paper",
      "taste-the-distance-from-pod-to-bar",
      "meet-the-rose-before-the-perfume",
      "let-the-shadows-move-after-angkor",
      "hear-a-landscape-without-instruments",
      "learn-hong-kong-one-hand-at-a-time",
      "draw-with-silver-in-skopjes-old-bazaar",
      "read-a-ship-before-the-sails-arrive",
      "read-monument-valley-beyond-the-scenic-drive",
      "follow-balis-water-before-the-rice",
      "make-tea-before-taipei-drinks-it",
      "follow-appenzeller-from-vat-to-cellar",
      "watch-a-dhow-take-shape-beside-the-creek",
      "follow-medellins-flowers-back-to-the-farm",
      "read-a-hive-from-the-inside",
      "follow-mastiha-back-to-the-tree",
    ],
  },
  {
    date: "2026-09-13",
    slugs: [
      "make-halloumi-before-it-reaches-the-plate",
      "read-a-smoke-sauna-before-the-heat",
      "fold-a-pattern-into-the-blue",
      "make-the-bagel-before-new-york-serves-it",
      "follow-the-fizz-through-a-working-factory",
      "open-the-other-side-of-ellis-island",
      "make-pasta-until-the-sauce-makes-sense",
      "ride-the-road-rome-built-to-leave-it",
      "put-the-gods-back-among-the-machines",
      "ask-the-market-where-london-came-from",
      "meet-the-work-before-the-curtain-rises",
      "open-a-door-the-underground-left-behind",
      "make-the-morning-before-it-reaches-the-cafe",
      "watch-a-picture-grow-one-thread-at-a-time",
      "see-what-keeps-paris-moving-underground",
      "twist-the-city-before-you-taste-it",
      "take-the-window-back-to-the-workbench",
      "watch-a-city-arrive-in-miniature",
      "meet-the-bay-on-its-working-hours",
      "read-the-landscape-one-grain-at-a-time",
      "make-something-from-the-broken-pieces",
      "watch-the-work-before-the-performance",
      "hear-the-church-before-you-climb",
      "let-the-market-write-your-menu",
      "find-a-place-through-its-scent",
      "draw-a-small-shape-in-flame",
    ],
  },
  // The preceding edition shipped at 23:06 UTC on 12 September (commit 8e42e98).
  {
    date: "2026-09-12",
    slugs: [
      "lift-a-pattern-from-the-water",
      "hear-the-arena-answer-back",
      "begin-with-rice-not-the-bottle",
      "let-the-dog-read-the-forest",
      "taste-what-time-does-to-port",
      "let-the-rainforest-be-introduced",
      "find-the-citys-wilder-edge",
    ],
  },
] as const;

export function publishedReleases(
  items: PublicExperience[],
  today = new Date().toISOString().slice(0, 10),
) {
  const bySlug = new Map(items.map((item) => [item.slug, item]));
  return guideReleases
    .filter((release) => release.date <= today)
    .flatMap((release) => {
      const guides = release.slugs.flatMap((slug) => bySlug.get(slug) ?? []);
      return guides.length ? [{ date: release.date, guides }] : [];
    });
}

export function recentGuideReleases(
  items: PublicExperience[],
  today = new Date().toISOString().slice(0, 10),
) {
  const cutoff = new Date(`${today}T00:00:00Z`);
  cutoff.setUTCDate(cutoff.getUTCDate() - 30);
  return publishedReleases(items, today)
    .filter((release) => release.date >= cutoff.toISOString().slice(0, 10))
    .flatMap((release) => release.guides);
}
