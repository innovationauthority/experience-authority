"use client";

import Link from "next/link";
import { ArrowRight, MapPin, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  searchIndex,
  searchSuggestions,
  type SearchEntry,
} from "@/lib/home-search";
import { selectHomeStartingPoints } from "@/lib/home-starting-points";
import { trackEaEvent } from "@/lib/analytics";

export function HomeDiscovery({ closeMenu }: { closeMenu: () => void }) {
  const [entries, setEntries] = useState<SearchEntry[]>();
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);
  const [startingPoints, setStartingPoints] = useState<SearchEntry[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const index = useMemo(() => searchIndex(entries ?? []), [entries]);
  const matches = useMemo<
    (Pick<SearchEntry, "slug" | "title" | "place" | "country"> & {
      destination?: string;
    })[]
  >(
    () => (query.trim() ? searchSuggestions(index, query) : startingPoints),
    [index, query, startingPoints],
  );
  useEffect(() => {
    if (!open || entries) return;
    const controller = new AbortController();
    setFailed(false);
    fetch("/api/home-search", { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((items: SearchEntry[]) => {
        if (controller.signal.aborted) return;
        setEntries(items);
        setStartingPoints(selectHomeStartingPoints(items));
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [open, entries]);
  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  useEffect(() => {
    if (open && active >= 0)
      document
        .getElementById("home-search-result-" + active)
        ?.scrollIntoView({ block: "nearest" });
  }, [open, active]);
  function show() {
    if (open) return;
    closeMenu();
    if (entries && !query.trim())
      setStartingPoints(selectHomeStartingPoints(entries));
    setActive(-1);
    setOpen(true);
  }
  function close() {
    setActive(-1);
    setOpen(false);
    if (trigger.current?.getClientRects().length) trigger.current.focus();
  }
  return (
    <div
      ref={root}
      className="front-search"
      data-open={open}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.preventDefault();
          close();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        className="front-search-trigger"
        aria-controls="front-search-panel"
        aria-expanded={open}
        aria-label={open ? "Close search" : "Search Experience Authority"}
        ref={trigger}
        onClick={() => {
          if (open) close();
          else {
            show();
            requestAnimationFrame(() => input.current?.focus());
          }
        }}
      >
        {open ? (
          <X size={20} aria-hidden="true" />
        ) : (
          <Search size={19} aria-hidden="true" />
        )}
        <span>Search</span>
      </button>
      <div id="front-search-panel">
        <form
          role="search"
          action="/explore"
          method="get"
          onSubmit={() => trackEaEvent("home_search")}
        >
          <label htmlFor="home-search" className="sr-only">
            Search by place or experience
          </label>
          <input
            id="home-search"
            name="q"
            type="search"
            ref={input}
            value={query}
            autoComplete="off"
            maxLength={200}
            placeholder="Search places or activities"
            role="combobox"
            aria-expanded={open}
            aria-controls={open ? "home-search-results" : undefined}
            aria-activedescendant={
              open && active >= 0 ? "home-search-result-" + active : undefined
            }
            aria-autocomplete="list"
            onClick={show}
            onFocus={show}
            onChange={(e) => {
              setQuery(e.target.value);
              show();
              setActive(-1);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                e.preventDefault();
                show();
                const n = matches.length;
                if (n)
                  setActive((i) =>
                    e.key === "ArrowDown"
                      ? (i + 1) % n
                      : i <= 0
                        ? n - 1
                        : i - 1,
                  );
              } else if (
                e.key === "Enter" &&
                open &&
                active >= 0 &&
                matches[active]
              ) {
                e.preventDefault();
                const choice = matches[active];
                window.location.assign(
                  choice.destination || "/experiences/" + choice.slug,
                );
              }
            }}
          />
          <button type="submit" aria-label="Search all experiences">
            <Search size={19} aria-hidden="true" />
          </button>
        </form>
        {open && (
          <div className="front-results">
            <div className="front-results-head">
              <strong>
                {query.trim()
                  ? "Places & experiences"
                  : "Fresh starting points"}
              </strong>
              <Link href={"/explore?q=" + encodeURIComponent(query)}>
                Explore all <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <div
              className="home-search-options"
              role="listbox"
              id="home-search-results"
              aria-label="Search suggestions"
            >
              {matches.length ? (
                matches.map((item, i) => (
                  <Link
                    key={item.slug}
                    id={"home-search-result-" + i}
                    href={item.destination || "/experiences/" + item.slug}
                    prefetch={false}
                    role="option"
                    aria-selected={active === i}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => setOpen(false)}
                  >
                    <MapPin size={16} aria-hidden="true" />
                    <span>
                      <strong>
                        {item.place}
                        {!item.destination && ", " + item.country}
                      </strong>
                      <small>{item.title}</small>
                    </span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                ))
              ) : (
                <div
                  role="option"
                  aria-selected="false"
                  aria-disabled="true"
                  className="front-search-message"
                >
                  {failed
                    ? "Suggestions are unavailable. Press Enter to search all guides."
                    : !entries
                      ? "Loading suggestions…"
                      : "Try a different place or activity, or search all guides."}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
