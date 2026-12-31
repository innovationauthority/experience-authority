import { getExperiences } from "@/lib/data";
import { orderExperienceDirectory } from "@/lib/home-curation";
import { toCardExperience } from "@/lib/catalog-projections";
import { cardRow } from "@/lib/card-wire";

export const dynamic = "force-dynamic";

// A single public payload for local filtering. No typed queries or Passport data.
export function GET() {
  const rows = orderExperienceDirectory(getExperiences()).map((item) =>
    cardRow(toCardExperience(item)),
  );
  return Response.json(rows, {
    headers: {
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
