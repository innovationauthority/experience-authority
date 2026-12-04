"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePassport } from "./passport-provider";
import { ArrowRight } from "lucide-react";
import {
  hasTripDraft,
  sanitizeTrip,
  TRIP_STORAGE_KEY,
  TRIP_UPDATED_EVENT,
  type Trip,
} from "@/lib/trip";
import { trackEaEvent } from "@/lib/analytics";

function useStoredTrip() {
  const [trip, setTrip] = useState<Trip>();
  useEffect(() => {
    function read() {
      try {
        setTrip(
          sanitizeTrip(
            JSON.parse(localStorage.getItem(TRIP_STORAGE_KEY) || "null"),
          ),
        );
      } catch {
        setTrip(undefined);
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
  return trip;
}

export function HomeDayLink({ day }: { day?: { name: string; slug: string } }) {
  const trip = useStoredTrip();
  const draft = trip && hasTripDraft(trip);
  const count = trip?.entries.length || 0;
  return (
    <Link
      className="home-day-shortcut"
      href={
        draft
          ? "/plan#your-plan-stops"
          : day
            ? `/plan?chapter=${day.slug}`
            : "/plan"
      }
      onClick={() => {
        if (draft) trackEaEvent("journey_resume");
      }}
    >
      <span>
        {draft
          ? `Continue your plan${count ? ` · ${count} ${count === 1 ? "stop" : "stops"}` : ""}`
          : day
            ? `A day in ${day.name}`
            : "Plan a journey"}
      </span>
      <ArrowRight aria-hidden="true" size={17} />
    </Link>
  );
}

export function PassportReturn() {
  const { data, ready } = usePassport();
  const count = Object.keys(data.saved).length;
  const trip = useStoredTrip();
  const hasJourney = Boolean(trip && hasTripDraft(trip));
  return (
    <aside className="passport-return" aria-label="Your next step">
      <div>
        <p className="eyebrow">
          {hasJourney || (ready && count)
            ? "Pick up your thread"
            : "Your EA Passport"}
        </p>
        <h2>
          {hasJourney
            ? "Your journey is taking shape."
            : ready && count
              ? `${count} ${count === 1 ? "discovery" : "discoveries"}. Your next chapter.`
              : "Found something worth going for?"}
        </h2>
        <p>
          {hasJourney
            ? "Return to your days, keep the details together and send the draft to someone you'd like to go with."
            : ready && count
              ? "Your saved experiences are waiting in this browser. Compare them, arrange your days, or share a plan with someone."
              : "Save your favourites, arrange them by day and share your plan. Private in this browser, with no account needed."}
        </p>
      </div>
      <div className="passport-return-links">
        <Link className="button button-dark" href="/plan">
          {hasJourney
            ? "Continue my journey"
            : ready && count
              ? "Plan my saved experiences"
              : "Start a journey"}{" "}
          →
        </Link>
        {ready && count > 0 && (
          <Link className="text-link" href="/new#saved-places">
            See what’s new in your saved places →
          </Link>
        )}
      </div>
    </aside>
  );
}
