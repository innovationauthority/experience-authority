import type { GuideReview } from "../src/lib/catalog";

type Work = {
  slug: string;
  due: string;
  scope: GuideReview["scope"];
  uses: string[];
  sourceHosts: number;
  checkedOn: string;
};

// These are editorial decisions about a specific published window. Never
// silently move the date of a one-off event or reinstate a closed venue.
const exceptions: Readonly<
  Record<string, { due: string; action: "close" | "pause"; note: string }>
> = {
  "hong-kong-mplus-everyday-design": {
    due: "2027-01-10",
    action: "close",
    note: "Design Ah! ends. A new exhibition needs its own review.",
  },
  "follow-video-art-into-the-room-in-amsterdam": {
    due: "2027-01-10",
    action: "close",
    note: "Pioneers of Media Art ends. Avoid sending a visitor to an old ticket.",
  },
  "naoshima-chichu-daylight": {
    due: "2027-01-11",
    action: "pause",
    note: "Maintenance from 12 January through 19 March. Confirm reopening before a new review.",
  },
  "yokohama-meet-lucy-the-pipe-organ-on-yokohamas-waterfront": {
    due: "2027-01-27",
    action: "close",
    note: "The named recital ends. Review any later recital separately.",
  },
};
export const targetPerDay = 32;
export const bufferDays = {
  public_programme: 14,
  public_hospitality: 10,
  public_admission: 7,
  public_observation: 5,
} as const;

export function shiftDay(day: string, delta: number) {
  return new Date(Date.parse(day) + delta * 86400000)
    .toISOString()
    .slice(0, 10);
}

// Plan the whole inventory before slicing a report. Otherwise a deadline just
// beyond the display horizon can hide hundreds of visits that need work now.
export function planReviews<T extends Work>(
  items: T[],
  today: string,
  capacity = targetPerDay,
) {
  if (!Number.isSafeInteger(capacity) || capacity < 1)
    throw Error("Invalid daily capacity");
  const work = items
    .map((item) => {
      const exception = exceptions[item.slug];
      const fixed = exception?.due === item.due ? exception : undefined;
      const lead = fixed
        ? 3
        : Math.max(
            bufferDays[item.scope],
            item.uses.length ? 14 : 0,
            item.sourceHosts === 1 ? 10 : 0,
          );
      // A guide checked today cannot be overdue solely because its window is short.
      const target = shiftDay(item.due, -lead);
      const earliest = shiftDay(item.checkedOn, 1);
      return {
        ...item,
        lead,
        action: fixed?.action ?? "review",
        note: fixed?.note,
        target: target < earliest ? earliest : target,
      };
    })
    .sort(
      (a, b) =>
        a.target.localeCompare(b.target) ||
        a.due.localeCompare(b.due) ||
        b.uses.length - a.uses.length ||
        a.sourceHosts - b.sourceHosts ||
        a.slug.localeCompare(b.slug),
    );

  // Assign no more than capacity slots a day. Keep missed slots visible
  // separately instead of pretending the entire backlog fits today.
  const scheduled: string[] = [];
  for (let i = work.length - 1; i >= 0; i--) {
    const later = scheduled[i + capacity];
    scheduled[i] =
      later && later <= work[i].target ? shiftDay(later, -1) : work[i].target;
  }
  return work.map((item, i) => ({
    ...item,
    reviewOn: scheduled[i],
    needsCatchUp: scheduled[i] < today,
    capacityConflict: scheduled[i] <= item.checkedOn,
  }));
}
