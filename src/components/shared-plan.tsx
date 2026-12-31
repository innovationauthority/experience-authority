"use client";
import { VisitNotices } from "@/components/visit-notices";
import { publicCatalogue } from "@/lib/passport-catalogue-client";
import { matchDay } from "@/lib/day-guidance";
import { useDayGuidance } from "./use-day-guidance";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ImageCredit, Photo } from "./editorial-ui";
import { trackEaEvent } from "@/lib/analytics";
import type { PlanExperience } from "@/lib/catalog-projections";
import {
  mergeTripStops,
  readSharedTrip,
  sanitizeTrip,
  TRIP_STORAGE_KEY,
  TRIP_UPDATED_EVENT,
} from "@/lib/trip";

export function SharedPlan() {
  const [entries, setEntries] = useState<ReturnType<typeof readSharedTrip>>();
  const [items, setItems] = useState<PlanExperience[]>();
  const dayIndex = useDayGuidance((entries?.length ?? 0) > 1);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [message, setMessage] = useState("");

  useEffect(() => {
    function read() {
      setEntries(readSharedTrip(location.hash));
      setMessage("");
    }
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  useEffect(() => {
    if (!entries?.length || items) return;
    const controller = new AbortController();
    publicCatalogue
      .plan()
      .then((items) => {
        if (!controller.signal.aborted) setItems(items);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [entries, items, attempt]);

  useEffect(() => {
    if (
      items &&
      entries?.some(({ id }) => items.some((item) => item.id === id))
    )
      trackEaEvent("shared_journey_open");
  }, [entries, items]);

  if (!entries || (entries.length > 0 && !items && !failed))
    return <p role="status">Opening the shared stops…</p>;
  if (failed && !items && entries.length)
    return (
      <p role="status">
        The catalogue couldn’t load.{" "}
        <button
          className="button button-outline"
          onClick={() => {
            setFailed(false);
            setAttempt((value) => value + 1);
          }}
        >
          Try again
        </button>
      </p>
    );

  const catalogue = items || [];
  const stops = [...entries]
    .sort((a, b) => a.day - b.day)
    .map((entry) => ({
      ...entry,
      item: catalogue.find((item) => item.id === entry.id),
    }));
  const dayHint = (day: number, id: string) => {
    const rows = stops.filter((s) => s.day === day);
    const hint = rows.every((r) => r.item)
      ? matchDay(dayIndex, rows)
      : undefined;
    if (!hint) return;
    const i = hint.ids.indexOf(id);
    return { moment: hint.moments[i], pace: i === 0 ? hint.pace : undefined };
  };
  const count = stops.filter(({ item }) => item).length;
  if (!stops.length)
    return (
      <p>
        This link has no readable stops.{" "}
        <Link className="text-link" href="/explore">
          Explore experiences →
        </Link>
      </p>
    );

  function save() {
    try {
      const current = sanitizeTrip(
        JSON.parse(localStorage.getItem(TRIP_STORAGE_KEY) || "null"),
      );
      const next = mergeTripStops(
        current,
        stops,
        catalogue.map(({ id }) => id),
      );
      const added = next.entries.length - current.entries.length;
      localStorage.setItem(TRIP_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(TRIP_UPDATED_EVENT));
      if (added) trackEaEvent("shared_journey_saved", { stop_count: added });
      setMessage(
        added
          ? `${added} ${added === 1 ? "stop added" : "stops added"} to your plan.`
          : current.entries.length >= 100
            ? "Your plan already has 100 stops."
            : "These stops are already in your plan.",
      );
    } catch {
      setMessage("This browser couldn’t save your plan.");
    }
  }

  return (
    <>
      <p>
        Browse the stops in order. Check dates and book directly with each host.
      </p>
      <ol className="shared-stops">
        {stops.map(({ id, day, item }) => {
          const hint = dayHint(day, id);
          return (
            <li key={id}>
              {item?.photo && (
                <div className="shared-stop-photo">
                  <Link
                    href={`/experiences/${item.slug}`}
                    aria-label={`Read ${item.title}`}
                  >
                    <Photo
                      src={item.photo.src}
                      alt=""
                      sizes="(max-width: 700px) 34vw, 160px"
                    />
                  </Link>
                </div>
              )}
              <div>
                <p className="eyebrow">
                  Day {day}
                  {hint?.moment && " / " + hint.moment}
                </p>
                <h2>
                  {item ? (
                    <Link href={`/experiences/${item.slug}`}>
                      {item.title} →
                    </Link>
                  ) : (
                    "Guide currently unavailable"
                  )}
                </h2>
                {hint?.pace && <p>{hint.pace}</p>}
                <VisitNotices slugs={[item?.slug]} />
                {item && (
                  <p>
                    {item.place}, {item.country}
                  </p>
                )}
                {item?.photo && <ImageCredit preview media={item.photo} />}
              </div>
            </li>
          );
        })}
      </ol>
      {count > 0 && (
        <button className="button button-dark" onClick={save}>
          Save a copy
        </button>
      )}
      {message && (
        <p role="status">
          {message}{" "}
          <Link className="text-link" href="/plan">
            Open your plan →
          </Link>
        </p>
      )}
    </>
  );
}
