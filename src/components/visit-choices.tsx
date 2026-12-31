import { VisitNotices } from "@/components/visit-notices";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cityChoices } from "@/lib/city-choices";
import type { resolveCityChapters } from "@/lib/city-chapters";
type Chapter = ReturnType<typeof resolveCityChapters>[number];

export function VisitChoices({
  chapter,
  guest = false,
}: {
  chapter: Chapter;
  guest?: boolean;
}) {
  const choices = cityChoices(chapter);
  if (!choices) return null;
  return (
    <section
      className={guest ? "visit-choices guest-choices" : "visit-choices"}
      aria-labelledby="visit-choices-title"
    >
      <h2 id="visit-choices-title">How much time do you have?</h2>
      <VisitNotices slugs={chapter.stops.map((stop) => stop.slug)} />
      <div>
        {choices.map(({ label, title, detail, href }) => (
          <Link key={href} href={href}>
            <span className="visit-duration">
              {label}
              <ArrowRight size={19} aria-hidden="true" />
            </span>
            <strong>{title}</strong>
            {guest && <span className="visit-note">{detail}</span>}
          </Link>
        ))}
      </div>
      {!guest && (
        <nav aria-label="More about this destination">
          <a className="text-link" href={"#" + chapter.slug}>
            See the route ↓
          </a>
          <a className="text-link" href="#local-guides">
            All local guides ↓
          </a>
        </nav>
      )}
    </section>
  );
}
