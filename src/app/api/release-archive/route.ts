import { getExperiences } from "@/lib/data";
import { releaseRows } from "@/lib/release-rows";

export const dynamic = "force-dynamic";
export function GET() {
  const today = new Date().toISOString().slice(0, 10);
  const { rows, latest, count } = releaseRows(getExperiences(), today, true);
  return Response.json(
    { today, latest: latest?.date, count, rows },
    { headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } },
  );
}
