import type { PassportExperience } from "./catalog-projections";

// The photo and card share an identical credit. Send it once. Keep the
// fallback for any future guide with distinct credits or no planning photo.
export function passportRow(entry: PassportExperience): PassportExperience {
  const { media, ...other } = entry;
  if (
    !media ||
    !entry.photo ||
    media.credit !== entry.photo.credit ||
    media.sourceUrl !== entry.photo.sourceUrl
  )
    return entry;
  return other;
}

export function restoreCredit(entry: PassportExperience): PassportExperience {
  if (entry.media || !entry.photo) return entry;
  const { credit, sourceUrl } = entry.photo;
  return { ...entry, media: { credit, sourceUrl } };
}
