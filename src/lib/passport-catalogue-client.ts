import type { PassportExperience, PlanExperience } from "./catalog-projections";
import { restoreCredit } from "./passport-wire";

// Share only the public catalogue between screens in this tab. The server
// never receives the reader's saved ids, itinerary, or notes.
export function catalogueReader(request: typeof fetch, clock = Date.now) {
  type Snapshot<T> = { expires: number; data: Promise<T[]> };
  let compact: Snapshot<PassportExperience> | undefined;
  let plan: Snapshot<PlanExperience> | undefined;
  function load<T>(
    view: "compact" | "plan",
    now: number,
    decode: (row: T) => T,
  ) {
    const midnight = now - (now % 86400000) + 86400000;
    const entry: Snapshot<T> = {
      expires: Math.min(midnight, now + 180000),
      data: request("/api/passport-catalogue?view=" + view, {
        cache: "no-store",
      })
        .then(async (response) => {
          if (!response.ok) throw new Error("Catalogue unavailable");
          const rows: T[] = await response.json();
          return rows.map(decode);
        })
        .catch((error) => {
          entry.expires = 0;
          throw error;
        }),
    };
    return entry;
  }
  return {
    passport() {
      const now = clock();
      if (!compact || compact.expires <= now)
        compact = load("compact", now, restoreCredit);
      return compact.data;
    },
    plan() {
      const now = clock();
      if (compact && compact.expires > now) return compact.data;
      if (!plan || plan.expires <= now)
        plan = load<PlanExperience>("plan", now, (row) => row);
      return plan.data;
    },
  };
}
export const publicCatalogue = catalogueReader((url, options) =>
  fetch(url, options),
);
