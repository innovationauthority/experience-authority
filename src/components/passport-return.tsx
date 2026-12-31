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
  const { data, ready } = usePassport();
  const hasPlan = trip && hasTripDraft(trip);
  const saved = ready && Object.keys(data.saved).length > 0;
  if (!today && !hasPlan && !saved) return null;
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
      {(hasPlan || saved) && (
        <Link
          href={hasPlan ? "/plan#your-plan-stops" : "/plan"}
          onClick={() => {
            if (hasPlan) trackEaEvent("journey_resume");
          }}
        >
          {hasPlan ? "Continue my plan" : "Plan with saved guides"}{" "}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
