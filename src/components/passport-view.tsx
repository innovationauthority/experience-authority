"use client";
import { restoreCredit } from "@/lib/passport-wire";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePassport } from "./passport-provider";
import { AddToDay } from "./add-to-day";
import { EmptyState, Photo, ImageCredit } from "./editorial-ui";
import { ExperienceCardView as ExperienceCard } from "./experience-card";
import { passportStages, type PassportStage } from "@/lib/passport";
import type {
  PassportExperience,
  CardExperience,
} from "@/lib/catalog-projections";
import { TripPlanner } from "./trip-planner";
const names: Record<PassportStage, string> = {
  saved: "Saved",
  "want-to": "Want to experience",
  experienced: "Experienced",
  "return-to": "Return to",
};
export function PassportView({
  view,
  pick,
}: {
  view: string;
  pick?: CardExperience;
}) {
  const router = useRouter();
  const { data, ready, message, setStage, toggleCompare } = usePassport();
  const needsCatalogue =
    ready &&
    (view === "plan" ||
      Object.keys(data.saved).length > 0 ||
      data.compare.length > 0);
  const [catalogue, setCatalogue] = useState<PassportExperience[]>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!needsCatalogue || catalogue) return;
    const controller = new AbortController();
    // Every reader fetches the same public data. Saved IDs stay in the browser.
    fetch("/api/passport-catalogue?view=compact", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Passport catalogue unavailable");
        return response.json() as Promise<PassportExperience[]>;
      })
      .then((items) => {
        if (!controller.signal.aborted) setCatalogue(items.map(restoreCredit));
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [needsCatalogue, catalogue, attempt]);
  const items = catalogue ?? [];
  const saved = items.filter(
    (item) =>
      data.saved[item.id] && (view === "all" || data.saved[item.id] === view),
  );
  const compared = data.compare.flatMap((id) => {
    const item = items.find((e) => e.id === id);
    return item ? [item] : [];
  });
  const unavailable = Object.keys(data.saved).filter(
    (id) =>
      !items.some((item) => item.id === id) &&
      (view === "all" || data.saved[id] === view),
  );
  const isStageView = passportStages.includes(view as PassportStage);
  const isSavedView = view === "all" || isStageView;
  const availableStages = passportStages.filter(
    (stage) => Object.values(data.saved).includes(stage) || stage === view,
  );
  const showStatusFilter =
    ready && isSavedView && (availableStages.length > 1 || isStageView);
  const tabs = [
    ["all", "Saved"],
    ["plan", "My plan"],
    ...(data.compare.length || view === "compare"
      ? [["compare", `Compare (${data.compare.length})`]]
      : []),
  ];
  return (
    <>
      <nav className="passport-tabs" aria-label="Passport sections">
        {tabs.map(([value, name]) => (
          <Link
            href={value === "plan" ? "/plan" : `/passport?view=${value}`}
            key={value}
            aria-current={
              view === value || (value === "all" && isSavedView)
                ? "page"
                : undefined
            }
          >
            {name}
          </Link>
        ))}
      </nav>
      {showStatusFilter && (
        <label className="passport-status-filter">
          Filter by status
          <select
            value={view}
            onChange={(event) =>
              router.push(`/passport?view=${event.target.value}`, {
                scroll: false,
              })
            }
          >
            <option value="all">All statuses</option>
            {availableStages.map((stage) => (
              <option value={stage} key={stage}>
                {names[stage]}
              </option>
            ))}
          </select>
        </label>
      )}
      {needsCatalogue && !catalogue && failed ? (
        <EmptyState title="Your guides could not be loaded.">
          <p>Your saved experiences are still in this browser.</p>
          <button
            className="button button-outline"
            type="button"
            onClick={() => {
              setFailed(false);
              setAttempt(attempt + 1);
            }}
          >
            Try again
          </button>
        </EmptyState>
      ) : !ready || (needsCatalogue && !catalogue) ? (
        <p role="status">Opening your local Passport…</p>
      ) : view === "plan" ? (
        <TripPlanner initialItems={items} catalogueIncluded />
      ) : view === "compare" ? (
        compared.length ? (
          <>
            <h2 className="sr-only">Compare experiences</h2>
            <div
              className="compare-table passport-comparison"
              data-count={compared.length}
            >
              {compared.map((e) => (
                <article key={e.id}>
                  <header>
                    {e.image && (
                      <div className="compare-image">
                        <Link
                          href={"/experiences/" + e.slug}
                          aria-label={"Open " + e.title}
                        >
                          <Photo
                            src={e.image}
                            alt=""
                            sizes="(max-width:740px) 86px, 30vw"
                          />
                        </Link>
                        {e.media && <ImageCredit preview media={e.media} />}
                      </div>
                    )}
                    <div>
                      <p className="eyebrow">{e.category}</p>
                      <h3>
                        <Link href={"/experiences/" + e.slug}>{e.title}</Link>
                      </h3>
                    </div>
                  </header>
                  <div className="compare-fact">
                    <strong>Place</strong>
                    <p>
                      {e.place}
                      {e.countrySlug && ", " + e.country}
                    </p>
                  </div>
                  <div className="compare-fact">
                    <strong>Time</strong>
                    <p>{e.duration}</p>
                  </div>
                  <div className="compare-fact">
                    <strong>Your role</strong>
                    <p>{e.participation}</p>
                  </div>
                  <details>
                    <summary>Access &amp; sources</summary>
                    <p>{e.shift}</p>
                    <p>{e.access}</p>
                    {e.guideReview ? (
                      <p>
                        <a
                          className="text-link"
                          href={e.guideReview.accessUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Visitor information ↗
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                        <br />
                        Public sources checked {e.guideReview.checkedOn}. No
                        on-site review.
                      </p>
                    ) : (
                      <p>{e.evidence}</p>
                    )}
                  </details>
                  <div className="compare-actions">
                    <AddToDay id={e.id} />
                    <button
                      className="remove-compare"
                      aria-label={"Remove " + e.title + " from comparison"}
                      onClick={() => toggleCompare(e.id)}
                    >
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        ) : (
          <EmptyState title="Which one fits your day?">
            <p>
              Select Compare on a guide or in your saved list. You can compare
              up to three.
            </p>
            <Link href="/explore" className="button">
              Find an experience ↗
            </Link>
          </EmptyState>
        )
      ) : saved.length || unavailable.length ? (
        <div className="passport-grid">
          <h2 className="sr-only">Your saved experiences</h2>
          {saved.map((item, i) => (
            <div key={item.id}>
              <ExperienceCard item={item} index={i} />
              <div className="passport-entry-controls">
                <label>
                  Keep in
                  <select
                    aria-label={`Passport category for ${item.title}`}
                    value={data.saved[item.id]}
                    onChange={(e) =>
                      setStage(item.id, e.target.value as PassportStage)
                    }
                  >
                    {passportStages.map((stage) => (
                      <option value={stage} key={stage}>
                        {names[stage]}
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  className="compare-toggle"
                  aria-pressed={data.compare.includes(item.id)}
                  onClick={() => toggleCompare(item.id)}
                >
                  {data.compare.includes(item.id) ? "Comparing" : "Compare"}
                </button>
              </div>
            </div>
          ))}
          {unavailable.map((id) => (
            <article className="unavailable-save" key={id}>
              <p className="eyebrow">Kept in your Passport</p>
              <h3>Guide currently unavailable</h3>
              <p>
                This guide is not currently published. Your saved category stays
                here and will reconnect if the guide returns.
              </p>
              <p className="small-note">Saved reference: {id}</p>
              <div className="passport-entry-controls">
                <label>
                  Keep in
                  <select
                    aria-label={`Passport category for unavailable guide ${id}`}
                    value={data.saved[id]}
                    onChange={(event) =>
                      setStage(id, event.target.value as PassportStage)
                    }
                  >
                    {passportStages.map((stage) => (
                      <option value={stage} key={stage}>
                        {names[stage]}
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  className="text-link"
                  onClick={() => setStage(id)}
                  aria-label={`Remove unavailable guide ${id} from Passport`}
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : isStageView ? (
        <EmptyState title="No experiences with this status.">
          <p>Choose another status or return to all your saved experiences.</p>
          <Link href="/passport" className="button">
            View saved experiences ↗
          </Link>
        </EmptyState>
      ) : (
        <section className="passport-start">
          <div>
            <h2>Save your first guide.</h2>
            <p>
              Tap the bookmark on any guide to keep it here. No sign-in is
              needed. Clearing this browser’s data will erase your saves.
            </p>
            <Link href="/explore" className="button button-dark">
              Explore all guides ↗
            </Link>
          </div>
          {pick && (
            <div>
              <p className="eyebrow">One to start with</p>
              <ExperienceCard item={pick} compact />
            </div>
          )}
        </section>
      )}
      <p className="passport-message" role="status">
        {message ||
          (needsCatalogue &&
            "Saved only in this browser. Clearing its data removes your saves. There’s no account or cloud sync.")}
      </p>
    </>
  );
}
