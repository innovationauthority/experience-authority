"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { AddToDay } from "./add-to-day";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark, Check, Columns3, X } from "lucide-react";
import {
  emptyPassport,
  addPassportGuides,
  sanitizePassport,
  type PassportData,
  type PassportStage,
} from "@/lib/passport";
import type { PublicExperience } from "@/lib/catalog";
import { trackEaEvent } from "@/lib/analytics";

const key = "ea:passport:v1";
type Context = {
  data: PassportData;
  ready: boolean;
  message: string;
  setStage: (id: string, stage?: PassportStage) => void;
  saveMany: (ids: string[]) => void;
  toggleCompare: (id: string) => void;
  clearCompare: () => void;
};
const PassportContext = createContext<Context | null>(null);
export function usePassport() {
  const context = useContext(PassportContext);
  if (!context) throw new Error("PassportProvider missing");
  return context;
}
export function PassportProvider({
  ids,
  children,
}: {
  ids: string[];
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [data, setData] = useState<PassportData>(emptyPassport);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    try {
      setData(
        sanitizePassport(JSON.parse(localStorage.getItem(key) || "null"), ids),
      );
    } catch {
      setMessage(
        "Local storage is unavailable. Your changes will last for this session only.",
      );
    }
    setReady(true);
    const onStorage = (event: StorageEvent) => {
      if (event.key !== key && event.key !== null) return;
      try {
        setData(sanitizePassport(JSON.parse(event.newValue || "null"), ids));
      } catch {
        /* Ignore malformed data from another tab. */
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [ids]);
  function persist(next: PassportData) {
    setData(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      setMessage(
        "Local storage is unavailable. Your changes will last for this session only.",
      );
    }
  }
  function setStage(id: string, stage?: PassportStage) {
    if (!ready || (!ids.includes(id) && !Object.hasOwn(data.saved, id))) return;
    const saved = { ...data.saved };
    if (stage) saved[id] = stage;
    else delete saved[id];
    setMessage(
      stage
        ? "Saved to your Passport on this device."
        : "Removed from your Passport.",
    );
    trackEaEvent(stage ? "passport_save" : "passport_remove", {
      guide_id: id,
      ...(stage
        ? {
            passport_stage: stage,
            first_in_passport: Object.keys(data.saved).length === 0,
          }
        : {}),
    });
    persist({ ...data, saved });
  }
  function toggleCompare(id: string) {
    if (!ids.includes(id)) return;
    if (!data.compare.includes(id) && data.compare.length >= 3) {
      setMessage(
        "You can compare up to 3 experiences. Remove one before adding another.",
      );
      return;
    }
    const compare = data.compare.includes(id)
      ? data.compare.filter((x) => x !== id)
      : [...data.compare, id];
    trackEaEvent(
      compare.includes(id) ? "comparison_add" : "comparison_remove",
      { guide_id: id, comparison_size: compare.length },
    );
    setMessage(
      `${compare.length} ${compare.length === 1 ? "experience" : "experiences"} in your comparison.`,
    );
    persist({ ...data, compare });
  }
  return (
    <PassportContext.Provider
      value={{
        data,
        ready,
        message,
        setStage,
        saveMany: (guideIds) => {
          if (!ready) return;
          const next = addPassportGuides(data, guideIds, ids);
          const added =
            Object.keys(next.saved).length - Object.keys(data.saved).length;
          setMessage(
            `${added} experiences added to your Passport on this device. Existing saves are unchanged.`,
          );
          persist(next);
          trackEaEvent("journey_save", { guide_count: added });
        },
        toggleCompare,
        clearCompare: () => persist({ ...data, compare: [] }),
      }}
    >
      {children}
      <div className="sr-only" role="status" aria-live="polite">
        {message}
      </div>
      {data.compare.length > 0 &&
        pathname !== "/passport" &&
        !pathname.startsWith("/plan") && (
          <aside className="compare-tray" aria-label="Your comparison">
            <span>
              <Columns3 size={18} aria-hidden="true" />{" "}
              <strong>{data.compare.length} / 3</strong>
              <span className="tray-label"> to compare</span>
            </span>
            <Link href="/passport?view=compare" className="button button-small">
              Compare <span aria-hidden="true">↗</span>
            </Link>
            <button
              className="icon-button"
              aria-label="Clear comparison"
              onClick={() => persist({ ...data, compare: [] })}
            >
              <X size={18} />
            </button>
          </aside>
        )}
    </PassportContext.Provider>
  );
}
export function ExperienceActions({
  item,
  compact = false,
  guidePrimary = false,
}: {
  item: Pick<PublicExperience, "id" | "title">;
  compact?: boolean;
  guidePrimary?: boolean;
}) {
  const { data, ready, setStage, toggleCompare } = usePassport();
  const saved = Boolean(data.saved[item.id]);
  const compared = data.compare.includes(item.id);
  return (
    <div className={compact ? "card-actions" : "experience-actions"}>
      <button
        disabled={!ready}
        className={compact ? "icon-button save-button" : "button button-dark"}
        aria-pressed={saved}
        aria-label={
          compact
            ? `${saved ? "Unsave" : "Save"} ${item.title}`
            : `${saved ? "Saved to Passport" : "Save to Passport"}: ${item.title}`
        }
        onClick={() => setStage(item.id, saved ? undefined : "saved")}
      >
        <Bookmark
          size={18}
          fill={saved ? "currentColor" : "none"}
          aria-hidden="true"
        />
        {!compact && (saved ? "Saved to Passport" : "Save to Passport")}
      </button>
      {!compact && guidePrimary && <AddToDay key={item.id} id={item.id} />}
      {!compact && (
        <button
          disabled={!ready}
          className={guidePrimary ? "guide-compare" : "button button-outline"}
          aria-pressed={compared}
          onClick={() => toggleCompare(item.id)}
        >
          {compared ? <Check size={18} /> : <Columns3 size={18} />}{" "}
          {compared ? "In comparison" : "Compare"}
        </button>
      )}
      {!compact && !guidePrimary && saved && (
        <Link
          className="text-link"
          href={`/plan?add=${encodeURIComponent(item.id)}`}
        >
          Plan this experience →
        </Link>
      )}
    </div>
  );
}
