import { getExperiences } from "@/lib/data";
import {
  toPassportExperience,
  toPlanExperience,
} from "@/lib/catalog-projections";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const projection =
    new URL(request.url).searchParams.get("view") === "plan"
      ? toPlanExperience
      : toPassportExperience;
  return Response.json(getExperiences().map(projection), {
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}
