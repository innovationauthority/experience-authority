import { currentGuideId } from "./guide-replacements";
export const passportStages = [
  "saved",
  "want-to",
  "experienced",
  "return-to",
] as const;
export type PassportStage = (typeof passportStages)[number];
export type PassportData = {
  saved: Record<string, PassportStage>;
  compare: string[];
};
export const emptyPassport: PassportData = { saved: {}, compare: [] };
/** Local references are not publication permission. Never resolve an unavailable
 * reference against private editorial records or discard the visitor's work. */
export function isLocalGuideId(id: unknown): id is string {
  return (
    typeof id === "string" &&
    /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,199}$/.test(id) &&
    !["__proto__", "constructor", "prototype"].includes(id)
  );
}
/** Add a group atomically without downgrading an existing stage or touching a plan. */
export function addPassportGuides(
  data: PassportData,
  ids: string[],
  allowedIds: string[],
): PassportData {
  const allowed = new Set(allowedIds);
  const saved = { ...data.saved };
  for (const id of ids) if (allowed.has(id) && !saved[id]) saved[id] = "saved";
  return { ...data, saved };
}
export function sanitizePassport(
  value: unknown,
  allowedIds: string[],
): PassportData {
  if (!value || typeof value !== "object" || Array.isArray(value))
    return { saved: {}, compare: [] };
  const input = value as Record<string, unknown>;
  const allow = new Set(allowedIds);
  const saved: Record<string, PassportStage> = {};
  if (
    input.saved &&
    typeof input.saved === "object" &&
    !Array.isArray(input.saved)
  ) {
    for (const [id, stage] of Object.entries(input.saved).slice(0, 2000)) {
      if (
        isLocalGuideId(id) &&
        passportStages.includes(stage as PassportStage)
      ) {
        const key = currentGuideId(id);
        const next = stage as PassportStage;
        if (
          !saved[key] ||
          passportStages.indexOf(next) > passportStages.indexOf(saved[key])
        )
          saved[key] = next;
      }
    }
  }
  const compare = Array.isArray(input.compare)
    ? [
        ...new Set(
          input.compare
            .filter(isLocalGuideId)
            .map(currentGuideId)
            .filter((id) => allow.has(id)),
        ),
      ].slice(0, 3)
    : [];
  return { saved, compare };
}
