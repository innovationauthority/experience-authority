import Link from "next/link";
import { ImageCredit, Photo } from "@/components/editorial";
import type { bolognaSample } from "@/lib/hospitality";

export function Cover({
  cover,
  href,
  label,
}: {
  cover: NonNullable<ReturnType<typeof bolognaSample>>["music"];
  href: string;
  label: string;
}) {
  const { media } = cover;
  return (
    <figure className="partner-cover">
      <div>
        <Link href={href} aria-label={label}>
          <Photo src={media.src} alt={media.alt} priority />
        </Link>
        <ImageCredit media={media} />
      </div>
      <figcaption>
        Adapted for display ·{" "}
        <a href={media.licenseUrl} target="_blank" rel="noopener noreferrer">
          {media.licenseName} ↗
        </a>
      </figcaption>
    </figure>
  );
}
