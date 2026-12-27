"use client";

import { ShareButton } from "./share-button";
import { sharedTripFragment } from "@/lib/trip";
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
  const complete = ready && ids.every((id) => Boolean(data.saved[id]));
  return (
    <div className="journey-actions">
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
          ? "All saved to Passport"
          : `Save these ${ids.length} experiences`}
      </button>
      {complete && (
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
          ? "Saves stay on this device. Share only these two guides."
          : "Private on this device. Your existing saves and plans stay unchanged."}
      </small>
    </div>
  );
}
