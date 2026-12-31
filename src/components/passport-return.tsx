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

export function FrontShortcuts({
  today,
  title,
  date,
}: {
  today?: string;
  title?: string;
  date?: string;
}) {
  const trip = useStoredTrip();
  return (
    <div className="front-shortcuts">
      {today && (
        <Link href="/today">
          <span className="daily-label">Today</span>
          {date && (
            <time dateTime={date}>
              {new Intl.DateTimeFormat("en-GB", {
                day: "numeric",
                month: "short",
                timeZone: "UTC",
              }).format(new Date(date + "T12:00:00Z"))}
            </time>
          )}{" "}
          <span className="daily-where">· {today}</span>{" "}
          {title && <span className="daily-brief">{title}</span>}{" "}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
      {today && !(trip && hasTripDraft(trip)) && (
        <Link className="past-days" href="/today#past-days">
          Archive
        </Link>
      )}
      {trip && hasTripDraft(trip) && (
        <Link
          href="/plan#your-plan-stops"
          onClick={() => trackEaEvent("journey_resume")}
        >
          Continue my plan <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export function PassportReturn() {
  const { data, ready } = usePassport();
  const count = Object.keys(data.saved).length;
  const trip = useStoredTrip();
  const hasJourney = Boolean(trip && hasTripDraft(trip));
  return (
    <aside
      className="front-planner front-section"
      aria-label="Your EA Passport"
    >
      <div>
        <h2>
          {hasJourney
            ? "Your day so far"
            : ready && count
              ? "Your saved experiences"
              : "Put a day together."}
        </h2>
        <p>
          {hasJourney
            ? "Return to your stops, notes and plans on this device."
            : ready && count
              ? `You have ${count} saved ${count === 1 ? "guide" : "guides"}. Choose what goes into your day.`
              : "Save guides in this browser. Put your stops in order and share a link without your notes."}
        </p>
      </div>
      <div>
        <Link
          className="front-link"
          href={hasJourney ? "/plan#your-plan-stops" : "/plan"}
          onClick={() => {
            if (hasJourney) trackEaEvent("journey_resume");
          }}
        >
          {hasJourney
            ? "Continue my journey"
            : ready && count
              ? "Plan with saved guides"
              : "Plan a day"}{" "}
          <ArrowRight size={20} aria-hidden="true" />
        </Link>
        {ready && count > 0 && (
          <Link className="front-link" href="/new#saved-places">
            New in saved places <ArrowRight size={17} aria-hidden="true" />
          </Link>
        )}
      </div>
    </aside>
  );
}
