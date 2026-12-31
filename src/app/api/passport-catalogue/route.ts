import { passportRow } from "@/lib/passport-wire";
import { getExperiences } from "@/lib/data";
import {
  toPassportExperience,
  toPlanExperience,
} from "@/lib/catalog-projections";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const view = new URL(request.url).searchParams.get("view");
  const catalogue = getExperiences().map((item) => {
    if (view === "plan") return toPlanExperience(item);
    const entry = toPassportExperience(item);
    return view === "compact" ? passportRow(entry) : entry;
  });
  return Response.json(catalogue, {
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}
