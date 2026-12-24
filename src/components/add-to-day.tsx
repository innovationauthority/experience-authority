"use client";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import {
  mergeTripStops,
  sanitizeTrip,
  TRIP_STORAGE_KEY,
  TRIP_UPDATED_EVENT,
  type Trip,
} from "@/lib/trip";
import { trackEaEvent } from "@/lib/analytics";

// Adding is an explicit action. Opening a shared URL must never change a plan.
export function AddToDay({ id }: { id: string }) {
  const [trip, setTrip] = useState<Trip>();
  const [choosing, setChoosing] = useState(false);
  const [failed, setFailed] = useState(false);
  const [undo, setUndo] = useState<{ before: string | null; after: string }>();
  const select = useRef<HTMLSelectElement>(null);
  useEffect(() => {
    function read() {
      try {
        const raw = localStorage.getItem(TRIP_STORAGE_KEY);
        setTrip(sanitizeTrip(JSON.parse(raw ?? "null")));
        setUndo((prev) => (prev?.after === raw ? prev : undefined));
      } catch {
        setFailed(true);
      }
    }
    read();
    window.addEventListener("storage", read);
    window.addEventListener(TRIP_UPDATED_EVENT, read);
    return () => {
      window.removeEventListener("storage", read);
      window.removeEventListener(TRIP_UPDATED_EVENT, read);
    };
  }, []);
  useEffect(() => {
    if (choosing) select.current?.focus();
  }, [choosing]);
  const current = trip?.entries.find((entry) => entry.id === id);
  const days = [...new Set(trip?.entries.map((e) => e.day))].sort(
    (a, b) => a - b,
  );
  const last = days.at(-1) ?? 0;
  function add(day: number) {
    try {
      const before = localStorage.getItem(TRIP_STORAGE_KEY);
      const latest = sanitizeTrip(JSON.parse(before ?? "null"));
      if (!choosing && latest.entries.length) {
        setTrip(latest);
        setChoosing(true);
        return;
      }
      const updated = mergeTripStops(latest, [{ id, day }], [id]);
      if (updated.entries.length === latest.entries.length) {
        setTrip(latest);
        setChoosing(false);
        return;
      }
      const after = JSON.stringify(updated);
      localStorage.setItem(TRIP_STORAGE_KEY, after);
      setUndo({ before, after });
      setChoosing(false);
      window.dispatchEvent(new Event(TRIP_UPDATED_EVENT));
      trackEaEvent("journey_add_guide", { guide_id: id });
      if (updated.entries.length === 2)
        trackEaEvent("journey_two_distinct_stops");
    } catch {
      setFailed(true);
    }
  }
  function revert() {
    if (!undo) return;
    try {
      if (localStorage.getItem(TRIP_STORAGE_KEY) === undo.after) {
        if (undo.before === null) localStorage.removeItem(TRIP_STORAGE_KEY);
        else localStorage.setItem(TRIP_STORAGE_KEY, undo.before);
      }
      setUndo(undefined);
      window.dispatchEvent(new Event(TRIP_UPDATED_EVENT));
    } catch {
      setFailed(true);
    }
  }
  if (failed)
    return (
      <Link className="text-link" href={"/plan?add=" + encodeURIComponent(id)}>
        Open planner →
      </Link>
    );
  return (
    <div className="quick-day" aria-live="polite">
      {current ? (
        <>
          <Link className="text-link" href={"/plan?day=" + current.day}>
            Day {current.day} · View plan →
          </Link>
          {undo && (
            <button type="button" onClick={revert}>
              Undo
            </button>
          )}
        </>
      ) : trip && trip.entries.length >= 100 ? (
        <Link href="/plan">Plan full · Edit plan</Link>
      ) : choosing ? (
        <>
          <select
            ref={select}
            aria-label="Choose a day"
            value=""
            onChange={(e) => add(Number(e.target.value))}
            onKeyDown={(e) => {
              if (e.key === "Escape") setChoosing(false);
            }}
          >
            <option value="" disabled>
              Choose day
            </option>
            {days.map((n) => (
              <option key={n} value={n}>
                Day {n}
              </option>
            ))}
            {last < 60 && <option value={last + 1}>New day {last + 1}</option>}
          </select>
          <button type="button" onClick={() => setChoosing(false)}>
            Cancel
          </button>
        </>
      ) : (
        <button
          className="text-link"
          type="button"
          disabled={!trip}
          onClick={() => (days.length ? setChoosing(true) : add(1))}
        >
          {days.length ? "Add to a day" : "Add to day 1"} +
        </button>
      )}
    </div>
  );
}
