import { resolveCityChapters } from "@/lib/city-chapters";
import { passportRow } from "@/lib/passport-wire";
import { getExperiences } from "@/lib/data";
import {
  toPassportExperience,
  toPlanExperience,
} from "@/lib/catalog-projections";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const view = new URL(request.url).searchParams.get("view");
  const items = getExperiences();
  if (view === "days") {
    return Response.json(
      resolveCityChapters(items).map(({ pace, stops }) => ({
        pace,
        ids: stops.map((s) => s.item.id),
        moments: stops.map((s) =>
          s.moment.replace(/^Booked /i, "Reserve ahead · "),
        ),
      })),
      { headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } },
    );
  }
  const catalogue = items.map((item) => {
    if (view === "plan") return toPlanExperience(item);
    const entry = toPassportExperience(item);
    return view === "compact" ? passportRow(entry) : entry;
  });
  return Response.json(catalogue, {
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}
