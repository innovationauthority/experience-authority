import { ArrowUpRight } from "lucide-react";
import type { ImageCreditData } from "@/lib/catalog-projections";
import { imageCreditText } from "@/lib/image-credit";
export function ImageCredit({
  preview = false,
  media,
  className = "image-source-badge",
}: {
  preview?: boolean;
  media: ImageCreditData | { photographer: string; sourceUrl: string };
  className?: string;
}) {
  const credit = "credit" in media ? media.credit : imageCreditText(media);
  // Keep the source with the rendered frame, including after a filter change.
  // An explicit adjacent-credit requirement takes precedence over preview mode.
  if (
    preview &&
    !media.sourceUrl.includes(
      "Museu_Nacional_dos_Coches_-_Lisboa_-_Portugal_(53443110493)",
    )
  ) {
    return (
      <template
        data-photo-author={credit}
        data-photo-source={media.sourceUrl}
      />
    );
  }
  return (
    <a
      className={className}
      href={media.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>Image: {credit}</span>
      <ArrowUpRight size={11} aria-hidden="true" />
      <span className="sr-only"> (opens source in a new tab)</span>
    </a>
  );
}
