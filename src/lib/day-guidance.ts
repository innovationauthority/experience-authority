export type DayGuidance = { ids: string[]; pace: string; moments: string[] };

// Match in the browser so that private notes and itineraries stay on the device.
export function matchDay(
  index: DayGuidance[],
  entries: readonly { id: string }[],
) {
  if (entries.length < 2) return;
  return index.find(
    (day) =>
      day.ids.length === entries.length &&
      day.ids.every((id, i) => entries[i].id === id),
  );
}
