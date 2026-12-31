"use client";
import { DayPicker, type DayOption } from "./day-picker";
import { publicCatalogue } from "@/lib/passport-catalogue-client";
import { matchDay } from "@/lib/day-guidance";
import { useDayGuidance } from "./use-day-guidance";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePassport } from "./passport-provider";
import { ShareButton } from "./share-button";
import { Photo, ImageCredit } from "./editorial-ui";
import type { PlanExperience } from "@/lib/catalog-projections";
import {
  emptyTrip,
  sharedTripFragment,
  TRIP_STORAGE_KEY,
  TRIP_UPDATED_EVENT,
  hasTripDraft,
  mergeTripStops,
  sanitizeTrip,
  tripText,
  tripStages,
  type TripStage,
  type Trip,
} from "@/lib/trip";
import {
  journeySuggestions,
  journeyDayWarnings,
} from "@/lib/journey-suggestions";
import { trackEaEvent } from "@/lib/analytics";

export type JourneyProposal = {
  slug: string;
  name: string;
  pace: string;
  destinationHref?: string;
  dayTitle?: string;
  choices: { id: string; role: string; note: string; access?: string }[];
};
export function TripPlanner({
  requestedDay,
  initialItems,
  catalogueIncluded = false,
  startingPlaces,
  plans,
  suggestedItemId,
  proposal,
}: {
  requestedDay?: number;
  initialItems: PlanExperience[];
  catalogueIncluded?: boolean;
  startingPlaces?: ReactNode;
  plans?: DayOption[];
  suggestedItemId?: string;
  proposal?: JourneyProposal;
}) {
  const { data, ready: passportReady } = usePassport();
  const [activeDay, setActiveDay] = useState(1);
  const [trip, setTrip] = useState<Trip>(emptyTrip);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");
  const [catalogue, setCatalogue] = useState<PlanExperience[]>();
  const [catalogueError, setCatalogueError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const needsCatalogue =
    !catalogueIncluded &&
    ready &&
    passportReady &&
    (trip.entries.length > 0 || Object.keys(data.saved).length > 0);
  const items = catalogue || initialItems;
  useEffect(() => {
    if (
      !ready ||
      (needsCatalogue && !catalogue) ||
      !trip.entries.length ||
      location.hash !== "#your-plan-stops"
    )
      return;
    document.getElementById("your-plan-stops")?.scrollIntoView();
  }, [ready, needsCatalogue, catalogue, trip.entries.length]);
  useEffect(() => {
    if (!needsCatalogue || catalogue) return;
    const controller = new AbortController();
    publicCatalogue
      .plan()
      .then((items) => {
        if (!controller.signal.aborted) setCatalogue(items);
      })
      .catch(() => {
        if (!controller.signal.aborted) setCatalogueError(true);
      });
    return () => controller.abort();
  }, [needsCatalogue, catalogue, attempt]);
  const [includeNotes, setIncludeNotes] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [choosingStops, setChoosingStops] = useState(false);
  const [choices, setChoices] = useState<Record<string, string>>({});
  const [proposalMessage, setProposalMessage] = useState("");
  useEffect(() => {
    setChoices({});
    setChoosingStops(false);
    setProposalMessage("");
  }, [proposal?.slug]);
  useEffect(() => {
    try {
      const stored = sanitizeTrip(
        JSON.parse(localStorage.getItem(TRIP_STORAGE_KEY) || "null"),
      );
      setTrip(stored);
      setActiveDay(
        stored.entries.find((entry) => entry.day === requestedDay)?.day ??
          stored.entries[0]?.day ??
          1,
      );
    } catch {
      setMessage(
        "Storage is unavailable. Your plan can only last for this session. Download a copy before leaving.",
      );
    }
    setReady(true);
    function sync(event: StorageEvent) {
      if (event.key !== TRIP_STORAGE_KEY && event.key !== null) return;
      try {
        setTrip(sanitizeTrip(JSON.parse(event.newValue || "null")));
      } catch {
        /* malformed external storage is ignored */
      }
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [requestedDay]);
  function update(next: Trip) {
    setTrip(next);
    try {
      localStorage.setItem(TRIP_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(TRIP_UPDATED_EVENT));
      setMessage("Plan saved in this browser.");
      const previousStops = new Set(trip.entries.map(({ id }) => id)).size;
      const nextStops = new Set(next.entries.map(({ id }) => id)).size;
      if (previousStops < 2 && nextStops >= 2) {
        trackEaEvent("journey_two_distinct_stops");
      }
    } catch {
      setMessage(
        "Could not save on this device. Download a copy before leaving.",
      );
    }
  }
  function addToDay(id: string, day = activeDay) {
    const next = mergeTripStops(
      trip,
      [{ id, day }],
      items.map((item) => item.id),
    );
    if (next.entries.length === trip.entries.length) return;
    update(next);
    trackEaEvent("journey_add_guide", { guide_id: id });
    requestAnimationFrame(() => {
      const list = document.getElementById("your-plan-stops");
      list?.focus({ preventScroll: true });
      list?.scrollIntoView({
        block: "start",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    });
  }
  function addProposedStops(
    entries: Pick<Trip["entries"][number], "id" | "day">[],
  ) {
    const next = mergeTripStops(
      trip,
      entries,
      items.map((item) => item.id),
    );
    const added = next.entries.length - trip.entries.length;
    if (added) {
      setActiveDay(next.entries[trip.entries.length].day);
      update(next);
      trackEaEvent("journey_add_stops", { stop_count: added });
      requestAnimationFrame(() =>
        document.getElementById("your-plan-stops")?.focus(),
      );
    }
    setChoices({});
    setProposalMessage(
      added
        ? `${added} ${added === 1 ? "stop" : "stops"} added to your plan.`
        : "No new stops added. Your plan can hold up to 100 stops.",
    );
  }
  function download() {
    const href = URL.createObjectURL(
      new Blob([tripText(trip, items, true)], {
        type: "text/plain;charset=utf-8",
      }),
    );
    const link = document.createElement("a");
    link.href = href;
    link.download = "my-ea-journey.txt";
    link.click();
    trackEaEvent("journey_export", { method: "text_download" });
    setTimeout(() => URL.revokeObjectURL(href), 1000);
  }
  const available = items.filter(
    (item) =>
      data.saved[item.id] &&
      !trip.entries.some((entry) => entry.id === item.id),
  );
  const countries = new Set(
    trip.entries.flatMap(
      (entry) => items.find((item) => item.id === entry.id)?.countrySlug || [],
    ),
  );
  const days = [
    ...new Set([...trip.entries.map((entry) => entry.day), activeDay]),
  ].sort((a, b) => a - b);
  const dayEntries = trip.entries.filter((entry) => entry.day === activeDay);
  const dayIndex = useDayGuidance(trip.entries.length > 1);
  const guidance = matchDay(dayIndex, dayEntries);
  const localIdeas = journeySuggestions(trip, items, activeDay);
  const suggested = items.find((item) => item.id === suggestedItemId);
  if ((!ready || !passportReady) && (suggested || proposal))
    return <p role="status">Opening your journey…</p>;
  if (
    needsCatalogue &&
    !catalogue &&
    trip.entries.some(({ id }) => !initialItems.some((item) => item.id === id))
  )
    return catalogueError ? (
      <p role="status">
        The catalogue couldn’t load. Your plan is still saved here.{" "}
        <button
          className="button button-outline"
          onClick={() => {
            setCatalogueError(false);
            setAttempt((value) => value + 1);
          }}
        >
          Try again
        </button>
      </p>
    ) : (
      <p role="status">Opening your saved stops…</p>
    );
  // Never hide or replace an existing draft, including a notes-only journey.
  const hasDraft = hasTripDraft(trip);
  if (!hasDraft && available.length === 0 && !suggested && !proposal)
    return (
      <section className="journey-start" aria-labelledby="journey-start-title">
        <div className="journey-start-intro">
          <h2 id="journey-start-title">Start with a day plan</h2>
          <p>Pick a place, then keep the stops you like.</p>
        </div>
        {plans?.length ? (
          <DayPicker plans={plans}>{startingPlaces}</DayPicker>
        ) : (
          startingPlaces
        )}
        <div className="journey-start-actions">
          <Link className="text-link" href="/explore">
            Build your own from individual guides →
          </Link>
        </div>
        <p className="small-note">
          Plans stay in this browser. Check availability and book directly with
          each host.
        </p>
        {message && <p role="status">{message}</p>}
      </section>
    );
  const sharedStops = sharedTripFragment(
    trip.entries.filter(({ id }) => items.some((item) => item.id === id)),
  );
  const directFromDestination = Boolean(proposal?.destinationHref);
  const showTripIntro = !proposal || hasDraft;
  const ProposalHeading = showTripIntro ? "h3" : "h2";
  const ChoiceHeading = showTripIntro ? "h4" : "h3";
  return (
    <section
      className="trip-planner"
      aria-labelledby={showTripIntro ? "trip-title" : undefined}
    >
      {showTripIntro && (
        <div className={`trip-intro${hasDraft ? " trip-intro-compact" : ""}`}>
          <h2 id="trip-title">
            {hasDraft ? "Your plan" : "Start with a saved experience"}
          </h2>

          <p className="small-note">
            Saved on this device. Check availability and book directly with each
            host.
          </p>
        </div>
      )}
      {proposal && (
        <details
          className={`trip-proposal-fold${proposal.dayTitle && !hasDraft ? " trip-ready-day" : ""}`}
          open={
            !hasDraft ||
            Boolean(
              proposal.dayTitle &&
              proposal.choices.some(
                (c) => !trip.entries.some((e) => e.id === c.id),
              ),
            )
          }
        >
          <summary>
            {proposal.destinationHref
              ? `Start in ${proposal.name}`
              : `Choose from the ${proposal.name} edit`}
          </summary>
          <form
            className="trip-proposal"
            aria-label={`Plan stops in ${proposal.name}`}
            onSubmit={(event) => {
              event.preventDefault();
              addProposedStops(
                proposal.choices
                  .filter((choice) => Object.hasOwn(choices, choice.id))
                  .map((choice) => ({
                    id: choice.id,
                    day: Number(choices[choice.id]),
                  })),
              );
            }}
          >
            <div className="trip-proposal-heading">
              {!proposal.dayTitle && (
                <ProposalHeading id="trip-proposal-title">
                  Choose stops in {proposal.name}
                </ProposalHeading>
              )}
              <p>{proposal.pace}</p>
              {!proposal.dayTitle && (
                <p className="small-note">
                  {directFromDestination
                    ? "Saved in this browser. Check dates and access with each venue."
                    : "Choose only what fits. Alternative outings can have separate days. Check each venue and arrange travel independently."}
                </p>
              )}
              {proposal.destinationHref && (
                <Link className="text-link" href={proposal.destinationHref}>
                  See all guides in {proposal.name} ↗
                </Link>
              )}
            </div>
            {proposal.dayTitle && !choosingStops && (
              <div className="trip-proposal-actions">
                {proposal.choices.some(
                  (choice) =>
                    !trip.entries.some((entry) => entry.id === choice.id),
                ) && (
                  <button
                    className="button button-dark"
                    type="button"
                    onClick={() =>
                      addProposedStops(
                        proposal.choices.map(({ id }) => ({
                          id,
                          day: activeDay,
                        })),
                      )
                    }
                  >
                    {proposal.choices.some((choice) =>
                      trip.entries.some((e) => e.id === choice.id),
                    )
                      ? "Add remaining stops"
                      : "Add all " + proposal.choices.length + " stops"}{" "}
                    to day {activeDay}
                  </button>
                )}
                <button
                  className="button button-outline"
                  type="button"
                  aria-expanded={false}
                  aria-controls="trip-proposal-choices"
                  onClick={() => {
                    setChoosingStops(true);
                    requestAnimationFrame(() =>
                      document
                        .querySelector<HTMLElement>(
                          "#trip-proposal-choices input:not(:disabled)",
                        )
                        ?.focus(),
                    );
                  }}
                >
                  Choose stops
                </button>
              </div>
            )}
            <div className="trip-proposal-choices" id="trip-proposal-choices">
              {proposal.choices.map((choice) => {
                const item = items.find((entry) => entry.id === choice.id);
                if (!item) return null;
                const alreadyAdded = trip.entries.some(
                  (entry) => entry.id === item.id,
                );
                const selected = Object.hasOwn(choices, item.id);
                return (
                  <article className="trip-proposal-choice" key={item.id}>
                    {item.photo && (
                      <div className="trip-guide-photo">
                        <Link
                          href={`/experiences/${item.slug}`}
                          aria-label={`Read ${item.title}`}
                        >
                          <Photo
                            src={item.photo.src}
                            alt=""
                            sizes="(max-width: 700px) 100vw, (max-width: 1000px) 42vw, 33vw"
                          />
                        </Link>
                        <ImageCredit preview media={item.photo} />
                      </div>
                    )}
                    <div className="trip-choice-body">
                      <p className="eyebrow">{choice.role}</p>
                      <ChoiceHeading>
                        <Link href={`/experiences/${item.slug}`}>
                          {item.title} ↗
                        </Link>
                      </ChoiceHeading>
                      <p>{choice.note}</p>
                      {choice.access && (
                        <p className="trip-choice-access">{choice.access}</p>
                      )}
                      <p className="small-note">{item.duration}</p>
                      {(!proposal.dayTitle || choosingStops) && (
                        <label className="trip-choice-select">
                          <input
                            type="checkbox"
                            aria-label={`Choose ${item.title}`}
                            checked={selected || alreadyAdded}
                            disabled={alreadyAdded}
                            onChange={(event) =>
                              setChoices((previous) => {
                                const next = { ...previous };
                                if (event.target.checked)
                                  next[item.id] = String(
                                    Math.min(60, activeDay),
                                  );
                                else delete next[item.id];
                                return next;
                              })
                            }
                          />
                          {alreadyAdded
                            ? "Already in your plan"
                            : `Choose this experience`}
                        </label>
                      )}
                      {selected && !alreadyAdded && (
                        <label className="trip-choice-day">
                          Choose a day
                          <input
                            type="number"
                            min={1}
                            max={60}
                            required
                            value={choices[item.id]}
                            aria-label={`Proposed day for ${item.title}`}
                            onChange={(event) =>
                              setChoices({
                                ...choices,
                                [item.id]: event.target.value,
                              })
                            }
                          />
                        </label>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
            {Object.keys(choices).length > 0 && (
              <div className="trip-proposal-actions">
                <button type="submit" className="button button-dark">
                  Add selected experiences to my plan
                </button>
                <a className="text-link" href="#your-plan-stops">
                  Go to my plan ↓
                </a>
              </div>
            )}
          </form>
        </details>
      )}
      {suggested &&
        !trip.entries.some((entry) => entry.id === suggested.id) && (
          <div className="trip-suggestion">
            {suggested.photo && (
              <div className="trip-guide-photo">
                <Link
                  href={`/experiences/${suggested.slug}`}
                  aria-label={`Read ${suggested.title}`}
                >
                  <Photo
                    src={suggested.photo.src}
                    alt=""
                    sizes="(max-width: 700px) 100vw, 220px"
                  />
                </Link>
                <ImageCredit preview media={suggested.photo} />
              </div>
            )}
            <div>
              <p className="eyebrow">Choose a day for this experience</p>
              <h3>
                <Link href={`/experiences/${suggested.slug}`}>
                  {suggested.title} ↗
                </Link>
              </h3>
              <p>
                {suggested.place}, {suggested.country}
              </p>
              <label className="trip-target-day">
                Add to day{" "}
                <input
                  type="number"
                  min={1}
                  max={60}
                  value={activeDay}
                  onChange={(event) => {
                    const day = Number(event.target.value);
                    if (Number.isInteger(day) && day > 0 && day <= 60)
                      setActiveDay(day);
                  }}
                />
              </label>
              <button
                type="button"
                className="button button-dark"
                onClick={() => addToDay(suggested.id)}
              >
                Add to my journey
              </button>
            </div>
          </div>
        )}
      {hasDraft && (
        <details className="trip-rename">
          <summary>
            {trip.name || "My next journey"} <span>Rename</span>
          </summary>
          <label className="trip-name">
            Journey name
            <input
              maxLength={80}
              value={trip.name}
              onChange={(event) =>
                update({ ...trip, name: event.target.value })
              }
            />
          </label>
        </details>
      )}
      {available.length > 0 ? (
        <label className="trip-add">
          Add a saved experience
          <select
            value=""
            onChange={(event) => {
              if (event.target.value) {
                addToDay(event.target.value);
              }
            }}
          >
            <option value="">Choose from your Passport…</option>
            {available.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title} · {item.place}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      {countries.size > 1 && (
        <p className="trip-caution">
          Your ideas span more than one country or territory. Allow for travel
          days. This planner does not calculate connections or check whether the
          route is feasible.
        </p>
      )}
      {trip.entries.length > 0 && (
        <div className="journey-day-bar" aria-label="Choose a planning day">
          {days.map((day) => (
            <button
              type="button"
              key={day}
              aria-pressed={activeDay === day}
              onClick={() => setActiveDay(day)}
            >
              Day {day}{" "}
              <span>
                {trip.entries.filter((entry) => entry.day === day).length}{" "}
                {trip.entries.filter((entry) => entry.day === day).length === 1
                  ? "experience"
                  : "experiences"}
              </span>
            </button>
          ))}
          {Math.max(...days) < 60 && (
            <button
              type="button"
              onClick={() => setActiveDay(Math.max(...days) + 1)}
            >
              + Another day
            </button>
          )}
        </div>
      )}
      {trip.entries.length > 0 && (
        <div className="journey-day-heading">
          <h2 className="sr-only">Day {activeDay}</h2>
          <p>
            {trip.entries.some((entry) => entry.day === activeDay)
              ? (guidance?.pace ?? "Check each reservation separately.")
              : "Choose an experience for this day."}
          </p>
          {journeyDayWarnings(trip, items, activeDay).map((note) => (
            <p className="trip-caution" key={note}>
              {note}
            </p>
          ))}
        </div>
      )}
      {dayEntries.length > 1 && (
        <nav
          id="your-plan-stops"
          tabIndex={-1}
          className="trip-overview"
          aria-label="Day at a glance"
        >
          <ol>
            {dayEntries.map((entry, i) => (
              <li key={entry.id}>
                <a href={"#stop-" + entry.id}>
                  {guidance && (
                    <span className="day-moment">{guidance.moments[i]}</span>
                  )}
                  {items.find((item) => item.id === entry.id)?.title ??
                    "Guide currently unavailable"}
                </a>
              </li>
            ))}
          </ol>
          {sharedStops && (
            <a className="text-link" href="#share-plan">
              Share this plan ↓
            </a>
          )}
        </nav>
      )}
      {proposalMessage && (
        <p id="trip-proposal-result" role="status">
          {proposalMessage}
        </p>
      )}
      <ol
        className="trip-entries"
        id={dayEntries.length > 1 ? undefined : "your-plan-stops"}
        aria-label="Your planned experiences"
        tabIndex={-1}
      >
        {[...trip.entries]
          .sort((a, b) => a.day - b.day)
          .map((entry) => {
            const item = items.find((item) => item.id === entry.id);
            const title = item?.title || "Guide currently unavailable";
            return (
              <li
                key={entry.id}
                id={"stop-" + entry.id}
                tabIndex={-1}
                className="trip-entry"
                data-active={entry.day === activeDay}
              >
                <label className="trip-day">
                  Move to day
                  <input
                    type="number"
                    min={1}
                    max={60}
                    value={entry.day}
                    aria-label={`Day for ${title}`}
                    onChange={(event) => {
                      const day = Number(event.target.value);
                      if (Number.isInteger(day) && day >= 1 && day <= 60) {
                        setActiveDay(day);
                        update({
                          ...trip,
                          entries: trip.entries.map((e) =>
                            e.id === entry.id ? { ...e, day } : e,
                          ),
                        });
                      }
                    }}
                  />
                </label>
                <div className="trip-entry-body">
                  {item ? (
                    <>
                      {item.photo && (
                        <div className="trip-entry-photo trip-guide-photo">
                          <Link
                            href={`/experiences/${item.slug}`}
                            aria-label={`Read ${item.title}`}
                          >
                            <Photo
                              src={item.photo.src}
                              alt=""
                              sizes="(max-width: 700px) 100vw, 33vw"
                            />
                          </Link>
                          <ImageCredit preview media={item.photo} />
                        </div>
                      )}
                      <p className="eyebrow">
                        {item.place} / {item.country}
                      </p>
                      <h3>
                        <Link href={`/experiences/${item.slug}`}>
                          {item.title} ↗
                        </Link>
                      </h3>
                      <p>{item.duration}</p>
                      <p>{item.participation}</p>
                    </>
                  ) : (
                    <>
                      <h3>{title}</h3>
                      <p>
                        This guide is not currently published. Your day, status
                        and notes are safe here. Check current arrangements
                        directly before travelling.
                      </p>
                      <p className="small-note">Saved reference: {entry.id}</p>
                    </>
                  )}
                  {item && (
                    <div className="trip-direct-links">
                      {item.guideReview && (
                        <a
                          href={item.guideReview.accessUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Visitor information ↗
                        </a>
                      )}
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.place + ", " + item.country)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Find the location ↗
                      </a>
                    </div>
                  )}
                  <details className="trip-edit-details">
                    <summary>Edit status and notes</summary>
                    <div className="trip-planning-state">
                      <label>
                        My planning status
                        <select
                          aria-label={`Planning status for ${title}`}
                          value={entry.stage || "idea"}
                          onChange={(event) =>
                            update({
                              ...trip,
                              entries: trip.entries.map((e) =>
                                e.id === entry.id
                                  ? {
                                      ...e,
                                      stage: event.target.value as TripStage,
                                    }
                                  : e,
                              ),
                            })
                          }
                        >
                          {Object.entries(tripStages).map(([value, label]) => (
                            <option key={value} value={value}>
                              {label}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                    <label>
                      My note
                      <textarea
                        maxLength={600}
                        value={entry.note}
                        placeholder="Preferred time, a question to ask, something to remember…"
                        onChange={(event) =>
                          update({
                            ...trip,
                            entries: trip.entries.map((e) =>
                              e.id === entry.id
                                ? { ...e, note: event.target.value }
                                : e,
                            ),
                          })
                        }
                      />
                    </label>
                    <button
                      className="text-link"
                      type="button"
                      aria-label={`Remove ${title} from plan`}
                      onClick={() =>
                        update({
                          ...trip,
                          entries: trip.entries.filter(
                            (e) => e.id !== entry.id,
                          ),
                        })
                      }
                    >
                      Remove from plan
                    </button>
                  </details>
                </div>
              </li>
            );
          })}
      </ol>
      {trip.entries.length > 0 && (
        <details className="journey-next">
          <summary>
            {localIdeas.suggestions.length
              ? "Add another local experience"
              : "Find another experience"}
          </summary>
          <p>
            {localIdeas.suggestions.length
              ? `In the same city or area as ${localIdeas.anchor?.place}. Check locations and travel time before combining.`
              : "Choose another day above, or explore the full catalogue. Your existing plan stays here."}
          </p>
          <div className="journey-next-grid">
            {localIdeas.suggestions.map((item) => (
              <article key={item.id}>
                {item.photo && (
                  <div className="trip-guide-photo">
                    <Link
                      href={`/experiences/${item.slug}`}
                      aria-label={`Read ${item.title}`}
                    >
                      <Photo
                        src={item.photo.src}
                        alt=""
                        sizes="(max-width:700px) 100vw, 33vw"
                      />
                    </Link>
                    <ImageCredit preview media={item.photo} />
                  </div>
                )}
                <div>
                  <p className="eyebrow">{item.category}</p>
                  <h3>
                    <Link href={`/experiences/${item.slug}`}>
                      {item.title} ↗
                    </Link>
                  </h3>
                  <p>{item.planning?.time || item.duration}</p>
                  <button
                    type="button"
                    className="button button-outline"
                    onClick={() => addToDay(item.id)}
                  >
                    Add to day {activeDay}
                  </button>
                </div>
              </article>
            ))}
          </div>
          <Link
            className="text-link"
            href={
              localIdeas.anchor?.regionSlug
                ? `/explore?place=${encodeURIComponent(localIdeas.anchor.countrySlug)}&region=${encodeURIComponent(localIdeas.anchor.regionSlug)}`
                : "/explore"
            }
          >
            Explore more experiences ↗
          </Link>
        </details>
      )}
      {hasDraft && (
        <>
          <label className="trip-logistics">
            Travel & stay notes
            <textarea
              maxLength={2000}
              value={trip.logistics}
              placeholder="Your transport, accommodation ideas and time between experiences. Avoid payment details, passport numbers or booking codes."
              onChange={(event) =>
                update({ ...trip, logistics: event.target.value })
              }
            />
          </label>
          <div className="trip-export" id="share-plan" tabIndex={-1}>
            {sharedStops && (
              <ShareButton
                title="A journey through Experience Authority"
                url={`${window.location.origin}/plan/shared#${sharedStops}`}
                label="Share a link to this plan"
              />
            )}
            <button
              type="button"
              className="button button-paper"
              onClick={download}
            >
              Download my plan with notes ↓
            </button>
            {sharedStops && (
              <p className="small-note">
                The link shows your stops in order. Only the download includes
                your notes by default.
              </p>
            )}
            <details className="trip-share-preview">
              <summary>More sharing and export options</summary>
              <button
                type="button"
                className="button button-paper"
                onClick={() => {
                  trackEaEvent("journey_export", { method: "print" });
                  window.print();
                }}
              >
                Print or save as PDF
              </button>
              <label className="trip-share-notes">
                <input
                  type="checkbox"
                  checked={includeNotes}
                  onChange={(event) => setIncludeNotes(event.target.checked)}
                />
                Include my journey name, planning status and private notes in
                the shared text
              </label>
              <ShareButton
                title="A journey through Experience Authority"
                text={tripText(trip, items, includeNotes)}
                label="Share as text"
              />
              <details className="trip-share-preview">
                <summary>Preview the text to share</summary>
                <pre>{tripText(trip, items, includeNotes)}</pre>
              </details>
            </details>
          </div>
          <div className="trip-reset">
            {confirmReset ? (
              <div>
                <p>
                  Clear this journey and its notes from this browser? Your saved
                  Passport guides will stay. Download a copy first if you want
                  to keep this draft.
                </p>
                <div className="trip-reset-actions">
                  <button
                    type="button"
                    className="button button-dark"
                    onClick={() => {
                      update({ ...emptyTrip, entries: [] });
                      setConfirmReset(false);
                    }}
                  >
                    Clear this journey
                  </button>
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => setConfirmReset(false)}
                  >
                    Keep my journey
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                className="text-link"
                onClick={() => setConfirmReset(true)}
              >
                Start a fresh journey
              </button>
            )}
          </div>
          <pre className="trip-print-copy">{tripText(trip, items, true)}</pre>
        </>
      )}
      <p className="small-note" role="status">
        {message ||
          "Your plan stays on this device. Download a copy to keep it elsewhere."}
      </p>
      {!!plans?.length && (
        <details className="other-plans">
          <summary>Browse other day plans</summary>
          <DayPicker key={proposal?.slug} plans={plans} />
        </details>
      )}
    </section>
  );
}
