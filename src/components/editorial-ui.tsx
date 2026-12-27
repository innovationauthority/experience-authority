import Image from "next/image";
import { MoveUpRight } from "lucide-react";
import { statusLabels, type PublicExperience } from "@/lib/catalog";

import { photoFocus } from "@/lib/photo-focus";
import { imageSource } from "@/lib/image-revisions";

export function StatusBadge({
  status,
  demo = false,
}: {
  status: PublicExperience["status"];
  demo?: boolean;
}) {
  return (
    <span className={`status-badge status-${status}`}>
      {statusLabels[status]}
      {demo && <span className="status-demo"> · demo</span>}
    </span>
  );
}
/** Original typographic artwork, deliberately not documentary imagery. */
export function GuideArt({
  item,
}: {
  item: Pick<PublicExperience, "field" | "place" | "country">;
}) {
  return (
    <div className={`guide-art guide-art-${item.field}`} aria-hidden="true">
      <span className="guide-art-kicker">EA / FIELD NOTES</span>
      <span className="guide-art-place">
        {item.place}
        <span className="orange-period">.</span>
      </span>
      <span className="guide-art-mark" />
      <span className="guide-art-foot">
        <span>{item.field}</span>
        <span>{item.country}</span>
      </span>
    </div>
  );
}
export function Photo({
  src,
  alt,
  position = photoFocus[src],
  priority = false,
  fetchPriority,
  className = "",
  sizes = "(max-width: 700px) 100vw, 50vw",
}: {
  src: string;
  alt: string;
  position?: string;
  priority?: boolean;
  fetchPriority?: "high" | "low";
  className?: string;
  sizes?: string;
}) {
  return (
    <Image
      src={imageSource(src)}
      alt={alt}
      fill
      priority={priority}
      fetchPriority={fetchPriority}
      loading={fetchPriority === "high" && !priority ? "eager" : undefined}
      sizes={sizes}
      style={position ? { objectPosition: position } : undefined}
      className={`editorial-photo ${className}`}
    />
  );
}

export { ImageCredit } from "./photo-credit";
export function EmptyState({
  title = "Nothing here just yet.",
  children,
}: {
  title?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="empty-state">
      <MoveUpRight size={34} strokeWidth={1.2} />
      <h2>{title}</h2>
      {children}
    </div>
  );
}
