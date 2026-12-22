import { currentGuideId } from "./guide-replacements";
import type { PlanExperience } from "./catalog-projections";
import { isLocalGuideId } from "./passport";

export const tripStages = {
  idea: "Still an idea",
  checking: "Checking the details",
  arranged: "I have arranged this",
} as const;
export type TripStage = keyof typeof tripStages;
export type TripEntry = {
  id: string;
  day: number;
  note: string;
  stage?: TripStage;
};
export type Trip = { name: string; logistics: string; entries: TripEntry[] };
export const TRIP_STORAGE_KEY = "ea:trip:v1";
export const TRIP_UPDATED_EVENT = "ea:trip-updated";
export const emptyTrip: Trip = {
  name: "My next journey",
  logistics: "",
  entries: [],
};

export function hasTripDraft(trip: Trip) {
  return (
    trip.entries.length > 0 ||
    Boolean(trip.logistics.trim()) ||
    trip.name !== emptyTrip.name
  );
}

/** Explicit additions preserve every existing stop and private note. */
export function mergeTripStops(
  trip: Trip,
  additions: { id: string; day: number }[],
  allowedIds: readonly string[],
): Trip {
  const allowed = new Set(allowedIds);
  const seen = new Set(trip.entries.map((entry) => entry.id));
  const entries = [...trip.entries];
  for (const entry of additions) {
    if (entries.length >= 100) break;
    if (
      !isLocalGuideId(entry.id) ||
      !allowed.has(entry.id) ||
      seen.has(entry.id) ||
      !Number.isInteger(entry.day) ||
      entry.day < 1 ||
      entry.day > 60
    )
      continue;
    seen.add(entry.id);
    entries.push({ id: entry.id, day: entry.day, note: "", stage: "idea" });
  }
  return { ...trip, entries };
}

export function sharedTripFragment(entries: TripEntry[]) {
  return entries
    .slice(0, 100)
    .filter(
      ({ id, day }) =>
        isLocalGuideId(id) && Number.isInteger(day) && day >= 1 && day <= 60,
    )
    .map(({ id, day }) => `${day}:${id}`)
    .join(",");
}

export function readSharedTrip(fragment: string) {
  if (fragment.length > 17000) return [];
  const entries = fragment
    .replace(/^#/, "")
    .split(",", 100)
    .map((part) => {
      const [day, id, extra] = part.split(":");
      return {
        day: Number(day),
        id: /^\d{1,2}$/.test(day) && !extra ? id : "",
      };
    })
    .filter(({ day }) => day >= 1 && day <= 60);
  return sanitizeTrip({ entries }).entries;
}

export function sanitizeTrip(value: unknown): Trip {
  if (!value || typeof value !== "object" || Array.isArray(value))
    return { ...emptyTrip, entries: [] };
  const input = value as Record<string, unknown>;
  const seen = new Set<string>();
  const entries: TripEntry[] = [];
  const originals = new Map<string, string>();
  if (Array.isArray(input.entries))
    for (const item of input.entries.slice(0, 100)) {
      if (
        !item ||
        typeof item !== "object" ||
        !isLocalGuideId(item.id) ||
        seen.has(item.id)
      )
        continue;
      seen.add(item.id);
      const id = currentGuideId(item.id);
      const previous = entries.find((entry) => entry.id === id);
      if (previous) {
        const note =
          typeof item.note === "string" ? item.note.slice(0, 600) : "";
        const combined = [
          ...new Set([previous.note, note].filter(Boolean)),
        ].join("\n");
        // Preserve both private entries if merging would lose a note or day.
        if (previous.day === item.day && combined.length <= 600) {
          previous.note = combined;
          if (
            item.stage === "arranged" ||
            (item.stage === "checking" && previous.stage !== "arranged")
          )
            previous.stage = item.stage;
          continue;
        }
        if (id === item.id) previous.id = originals.get(id) ?? id;
      } else originals.set(id, item.id);
      entries.push({
        id: previous ? item.id : id,
        day:
          Number.isInteger(item.day) && item.day >= 1 && item.day <= 60
            ? item.day
            : 1,
        note: typeof item.note === "string" ? item.note.slice(0, 600) : "",
        ...(["idea", "checking", "arranged"].includes(item.stage)
          ? { stage: item.stage as TripStage }
          : {}),
      });
    }
  return {
    name:
      typeof input.name === "string" ? input.name.slice(0, 80) : emptyTrip.name,
    logistics:
      typeof input.logistics === "string" ? input.logistics.slice(0, 2000) : "",
    entries,
  };
}

/** Sharing omits free-text names and notes unless the visitor explicitly includes them. */
export function tripText(
  trip: Trip,
  items: PlanExperience[],
  includeNotes = false,
) {
  const lines = [
    includeNotes
      ? trip.name || "My EA journey"
      : "A journey through Experience Authority",
    "A personal draft, not confirmed reservations. Check opening, travel time and availability with each host.",
    "",
  ];
  for (const entry of [...trip.entries].sort((a, b) => a.day - b.day)) {
    const item = items.find((item) => item.id === entry.id);
    if (!item) {
      lines.push(
        `Day ${entry.day} | Guide currently unavailable`,
        "This saved stop is retained, but its access details are not currently published.",
      );
      if (includeNotes) {
        lines.push(`Saved reference: ${entry.id}`);
        if (entry.note) lines.push(`My note: ${entry.note}`);
        if (entry.stage) lines.push(`My status: ${tripStages[entry.stage]}`);
      }
      lines.push("");
      continue;
    }
    lines.push(
      `Day ${entry.day} | ${item.title}`,
      `${item.place}, ${item.country} · ${item.duration}`,
      `https://experienceauthority.com/experiences/${item.slug}`,
    );
    if (includeNotes && entry.note) lines.push(`My note: ${entry.note}`);
    if (includeNotes && entry.stage)
      lines.push(`My status: ${tripStages[entry.stage]}`);
    if (item.guideReview)
      lines.push(`Official information: ${item.guideReview.accessUrl}`);
    lines.push("");
  }
  if (includeNotes && trip.logistics)
    lines.push("My travel and stay notes", trip.logistics, "");
  lines.push(
    "Discover your own way in: https://experienceauthority.com/explore",
  );
  return lines.join("\n");
}
