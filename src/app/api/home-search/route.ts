import { imageSource } from "@/lib/image-revisions";
import { photoFocus } from "@/lib/photo-focus";
import { getExperiences } from "@/lib/data";
import { discoveryTerms, regionDisplayName } from "@/lib/catalog";
import { discoveryProfiles } from "@/lib/discovery-profiles";
import type { SearchEntry } from "@/lib/home-search";

// The browser fetches this public index on demand. Keystrokes and Passport
// contents stay on the device. Only explicit submissions navigate to Compass.
export function GET() {
  const entries: SearchEntry[] = getExperiences().map(
    ({
      slug,
      title,
      place,
      country,
      countrySlug,
      regionSlug,
      field,
      summary,
      image,
    }) => ({
      slug,
      title,
      place,
      country,
      field,
      photo: image
        ? { src: imageSource(image), focus: photoFocus[image] }
        : undefined,
      keywords: [
        summary,
        discoveryTerms({ slug, field }),
        ...(discoveryProfiles[slug]?.keywords ?? []),
      ].join(" "),
      ...(regionSlug && countrySlug
        ? {
            area: regionDisplayName(countrySlug, regionSlug, place),
            href: `/places/${countrySlug}/${regionSlug}`,
          }
        : {}),
    }),
  );
  return Response.json(entries, {
    headers: {
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
