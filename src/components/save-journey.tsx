"use client";

import { ShareButton } from "./share-button";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  mergeTripStops,
  sanitizeTrip,
  TRIP_STORAGE_KEY,
  TRIP_UPDATED_EVENT,
  sharedTripFragment,
} from "@/lib/trip";
import Link from "next/link";
import { Bookmark, Check } from "lucide-react";
import { usePassport } from "./passport-provider";

export function SaveJourney({
  ids,
  secondDay = 1,
}: {
  ids: string[];
  secondDay?: number;
}) {
  const { data, ready, saveMany } = usePassport();
  const router = useRouter();
  const [problem, setProblem] = useState("");
  function planPair() {
    try {
      const raw = JSON.parse(localStorage.getItem(TRIP_STORAGE_KEY) || "null");
      const trip = sanitizeTrip(raw);
      if (
        raw &&
        (!Array.isArray(raw.entries) ||
          trip.entries.length !== raw.entries.length)
      )
        throw new Error();
      const existing = trip.entries.find((entry) => ids.includes(entry.id));
      const first = existing
        ? Math.max(
            1,
            existing.day - (existing.id === ids[1] ? secondDay - 1 : 0),
          )
        : 1 + Math.max(0, ...trip.entries.map((entry) => entry.day));
      const merged = mergeTripStops(
        trip,
        ids.map((id, i) => ({ id, day: first + (i ? secondDay - 1 : 0) })),
        ids,
      );
      if (!ids.every((id) => merged.entries.some((e) => e.id === id))) {
        setProblem("Your plan is full. Make space before adding both stops.");
        return;
      }
      if (merged.entries.length > trip.entries.length) {
        localStorage.setItem(TRIP_STORAGE_KEY, JSON.stringify(merged));
        window.dispatchEvent(new Event(TRIP_UPDATED_EVENT));
      }
      router.push("/plan?day=" + first + "#your-plan-stops");
    } catch {
      setProblem(
        "Your plan could not be updated on this device. Open your plan to check it.",
      );
    }
  }
  const complete = ready && ids.every((id) => Boolean(data.saved[id]));
  return (
    <div
      className={
        ids.length === 2 ? "journey-actions pair-actions" : "journey-actions"
      }
    >
      <button
        type="button"
        className="button button-paper"
        disabled={!ready || complete}
        onClick={() => saveMany(ids)}
      >
        {complete ? (
          <Check size={17} aria-hidden="true" />
        ) : (
          <Bookmark size={17} aria-hidden="true" />
        )}
        {complete
          ? ids.length === 2
            ? "Saved"
            : "All saved to Passport"
          : ids.length === 2
            ? "Save both"
            : `Save these ${ids.length} experiences`}
      </button>
      {ids.length === 2 && (
        <button
          className="button button-dark"
          type="button"
          disabled={!ready}
          onClick={planPair}
        >
          Add both to my plan
        </button>
      )}
      {problem && (
        <p role="status">
          {problem} <Link href="/plan">Open plan ↗</Link>
        </p>
      )}
      {complete && ids.length !== 2 && (
        <Link className="text-link" href="/plan">
          Arrange your days ↗
        </Link>
      )}
      {ready && ids.length === 2 && (
        <ShareButton
          title="Two experiences to try together"
          label="Share this pair"
          url={
            window.location.origin +
            "/plan/shared#" +
            sharedTripFragment(
              ids.map((id, index) => ({
                id,
                day: index ? secondDay : 1,
                note: "",
              })),
            )
          }
        />
      )}
      <small>
        {ids.length === 2
          ? "Your plan stays on this device. Sharing includes only this pair."
          : "Private on this device. Your existing saves and plans stay unchanged."}
      </small>
    </div>
  );
}
