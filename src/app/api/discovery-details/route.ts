import { getExperiences } from "@/lib/data";
import { canSurprise } from "@/lib/discovery-choices";
import { guideMediaFor } from "@/lib/media";

export function GET() {
  const details = Object.fromEntries(
    getExperiences().flatMap((item) =>
      canSurprise(
        item,
        guideMediaFor(item.id)?.visualReview?.outcome === "approved",
      )
        ? [[item.id, [item.duration, item.participation]]]
        : [],
    ),
  );
  return Response.json(details, {
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}
