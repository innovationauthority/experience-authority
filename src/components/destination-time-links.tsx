import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PublicExperience } from "@/lib/catalog";
import { fitsHour, fitsTwoHours } from "@/lib/visit-time";

export function DestinationTimeLinks({
  items,
  path,
}: {
  items: PublicExperience[];
  path: string;
}) {
  const available = items.filter((item) => !item.demo);
  const links = [
    {
      time: "hour",
      title: "About an hour or less",
      count: available.filter((item) => fitsHour(item.slug)).length,
    },
    {
      time: "two-hours",
      title: "One to two hours",
      count: available.filter((item) => fitsTwoHours(item.slug)).length,
    },
  ].filter(({ count }) => count > 0);
  if (!links.length) return null;
  return (
    <nav
      className="destination-time-links"
      aria-label="Browse by the time you have"
    >
      {links.map(({ time, title, count }) => (
        <Link
          key={time}
          className="destination-time-link"
          href={path + "?time=" + time + "#local-guides"}
        >
          <span>
            <strong>{title}</strong>
            <small>
              {count} {count === 1 ? "experience" : "experiences"}
            </small>
          </span>
          <ArrowRight size={19} aria-hidden="true" />
        </Link>
      ))}
    </nav>
  );
}
