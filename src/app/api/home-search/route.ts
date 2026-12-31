import { imageSource } from "@/lib/image-revisions";
import { photoFocus } from "@/lib/photo-focus";
import { getExperiences } from "@/lib/data";
import { discoveryTerms, regionDisplayName } from "@/lib/catalog";
import { discoveryProfiles } from "@/lib/discovery-profiles";
import { resolveHomeSearch, type SearchEntry } from "@/lib/home-search";

// The browser fetches this public index on demand. Keystrokes and Passport
// contents stay on the device. Only explicit submissions navigate to Compass.
// This projection has no per-user fields. Rebuild on the UTC publication
// boundary and on each deployment. Never cache browser requests or queries.
let lastIndex: { day: string; body: string } | undefined;
function indexFor(day: string) {
  if (lastIndex?.day === day) return lastIndex.body;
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
      ...(!regionSlug && countrySlug
        ? { countryHref: "/places/" + countrySlug }
        : {}),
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
  const body = JSON.stringify(entries);
  lastIndex = { day, body };
  return body;
}
export function GET(request: Request) {
  const q = new URL(request.url).searchParams.get("q");
  if (q !== null) {
    const rows: SearchEntry[] = JSON.parse(
      indexFor(new Date().toISOString().slice(0, 10)),
    );
    return new Response(null, {
      status: 303,
      headers: {
        Location: resolveHomeSearch(rows, q),
        "Cache-Control": "private, no-store",
        "X-Robots-Tag": "noindex",
      },
    });
  }
  return new Response(indexFor(new Date().toISOString().slice(0, 10)), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
