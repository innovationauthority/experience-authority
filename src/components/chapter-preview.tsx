import { VisitNotices } from "@/components/visit-notices";
import { cityChoices } from "@/lib/city-choices";
import { VisitChoices } from "./visit-choices";
import Link from "next/link";
import { chapterStartingPoints } from "@/lib/chapter-starting-points";
import type { resolveCityChapters } from "@/lib/city-chapters";
export function ChapterPreview({
  chapter,
}: {
  chapter: ReturnType<typeof resolveCityChapters>[number];
}) {
  if (cityChoices(chapter)) return <VisitChoices chapter={chapter} />;
  const startingPoints = chapterStartingPoints(chapter);
  return (
    <section
      className="chapter-preview"
      aria-labelledby={`start-${chapter.slug}`}
    >
      <div className="chapter-preview-heading">
        <div>
          <h2 id={`start-${chapter.slug}`}>Plan your visit</h2>
          <p>{chapter.pace}</p>
          <VisitNotices slugs={chapter.stops.map((stop) => stop.slug)} />
        </div>
        <Link
          className="button button-dark"
          href={`/plan?chapter=${chapter.slug}`}
        >
          Use these stops →
        </Link>
      </div>
      <ol className="chapter-preview-stops">
        {chapter.stops.map((stop) => (
          <li key={stop.slug}>
            <Link href={`/experiences/${stop.slug}`}>
              {startingPoints.find((point) => point.slug === stop.slug)?.role ||
                stop.moment}
              <span className="sr-only">: {stop.item.title}</span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="chapter-preview-links">
        <Link className="text-link" href="#local-guides">
          All experiences here ↓
        </Link>
        <a className="text-link" href={`#${chapter.slug}`}>
          Read the full planning idea ↓
        </a>
      </div>
    </section>
  );
}
