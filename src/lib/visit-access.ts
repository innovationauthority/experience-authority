import type { PublicExperience } from "./catalog";

/** Practical details checked on 17 December against the linked visitor pages.
 * They retire with the reviewed information, including if a source changes. */
const notes = new Map<
  string,
  { source: string; label: string; through: string }
>([
  [
    "read-a-bologna-lecture-room-carved-in-wood",
    {
      source:
        "https://www.bolognawelcome.com/it/esperienze/331861/Il-Palazzo-dell-Archiginnasio-e-il-Teatro-Anatomico---Visita-guidata-o-con-audioguida",
      label: "Book online. €10 with audio or €12 with a guide at full price.",
      through: "2027-01-24",
    },
  ],
  [
    "bologna-read-how-a-musical-instrument-was-made",
    {
      source:
        "https://www.bolognawelcome.com/it/luoghi/musei-e-collezioni-private/museo-internazionale-e-biblioteca-della-musica",
      label: "€5 full price. Closed Mondays.",
      through: "2027-01-24",
    },
  ],
  [
    "bologna-mercato-delle-erbe-from-stall-to-lunch",
    {
      source: "https://www.formaggeriabarbieri.com/",
      label: "Go around noon, Monday to Saturday. Pay at each counter.",
      through: "2027-01-24",
    },
  ],
  [
    "bath-roman-baths-follow-the-spring",
    {
      source: "https://www.romanbaths.co.uk/visit",
      label: "Timed entry. Audio guide included.",
      through: "2027-02-15",
    },
  ],
  [
    "meet-baths-warm-water-under-open-sky",
    {
      source: "https://www.thermaebathspa.com/spa-sessions-new-royal-bath",
      label: "Ages 16 and up. Book ahead for the two-hour session.",
      through: "2027-01-31",
    },
  ],
  [
    "bath-herschel-garden-uranus",
    {
      source: "https://herschelmuseum.org.uk/visit/",
      label:
        "Opens at 13:00 on 17 December. Closed 25 and 26 December, then 4 to 29 January.",
      through: "2027-01-03",
    },
  ],
  [
    "matsuyama-botchan-train-to-dogo",
    {
      source: "https://www.iyotetsu.co.jp/botchan/index.html",
      label:
        "Weekends and Japanese public holidays. No service 30 December to 3 January.",
      through: "2027-01-23",
    },
  ],
]);

export function visitAccess(
  item: PublicExperience,
  today = new Date().toISOString().slice(0, 10),
) {
  const fact = notes.get(item.slug);
  const review = item.guideReview;
  if (
    !fact ||
    !review ||
    item.demo ||
    item.status !== "public_guide" ||
    today < "2026-12-17" ||
    today > fact.through ||
    today > review.reviewBy ||
    !review.sources.some((s) => s.url === fact.source)
  )
    return;
  return fact;
}
