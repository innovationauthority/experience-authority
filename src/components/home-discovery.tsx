"use client";
import { normalizeSearch, sensitiveRequest } from "@/lib/normalize-search";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Search } from "lucide-react";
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
  const [intent, setIntent] = useState(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);
  const [startingPoints, setStartingPoints] = useState<SearchEntry[]>([]);
  const input = useRef<HTMLInputElement>(null);

  // Keep the first query if the visitor starts typing before hydration.
  useEffect(() => {
    const field = input.current;
    if (field && field === document.activeElement) {
      setIntent(true);
      setQuery(field.value);
      setOpen(true);
    }
  }, []);
  const root = useRef<HTMLDivElement>(null);
  const index = useMemo(() => searchIndex(entries ?? []), [entries]);
  const matches = useMemo<
    (Pick<SearchEntry, "slug" | "title" | "place" | "country" | "photo"> & {
      destination?: string;
      correction?: boolean;
    })[]
  >(
    () => (query.trim() ? searchSuggestions(index, query) : startingPoints),
    [index, query, startingPoints],
  );
  useEffect(() => {
    if (!intent || entries) return;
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
        if (!controller.signal.aborted) {
          setFailed(true);
          setIntent(false);
        }
      });
    return () => controller.abort();
  }, [intent, entries]);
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
    setIntent(true);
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
      <div id="front-search-panel">
        <form
          role="search"
          action="/explore"
          method="get"
          onSubmit={(e) => {
            trackEaEvent("home_search");
            const direct = matches.filter(
              (m) =>
                m.destination &&
                !m.correction &&
                normalizeSearch(m.place) === normalizeSearch(query.trim()),
            );
            if (direct.length === 1 && direct[0].destination) {
              e.preventDefault();
              window.location.assign(direct[0].destination);
            }
          }}
        >
          <label htmlFor="home-search" className="sr-only">
            Search by place or experience
          </label>
          <Search size={20} aria-hidden="true" />
          <input
            id="home-search"
            name="q"
            type="search"
            ref={input}
            value={query}
            autoComplete="off"
            maxLength={200}
            placeholder="Search a city or activity"
            role="combobox"
            aria-expanded={open}
            aria-controls={open ? "home-search-results" : undefined}
            aria-activedescendant={
              open && active >= 0 ? "home-search-result-" + active : undefined
            }
            aria-autocomplete="list"
            onPointerEnter={() => setIntent(true)}
            onClick={show}
            onFocus={show}
            onChange={(e) => {
              setQuery(e.target.value);
              show();
              setActive(-1);
            }}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return;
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
            <span>Search</span>
            <ArrowRight size={20} aria-hidden="true" />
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
                    onClick={() => setOpen(false)}
                  >
                    {item.photo ? (
                      <Image
                        className="suggestion-photo"
                        loading="eager"
                        src={item.photo.src}
                        alt=""
                        width={56}
                        height={56}
                        style={{ objectPosition: item.photo.focus }}
                      />
                    ) : (
                      <MapPin size={20} aria-hidden="true" />
                    )}
                    <span>
                      <strong>
                        {item.correction
                          ? "Did you mean " + item.place + "?"
                          : item.destination
                            ? item.place
                            : item.title}
                      </strong>
                      <small>
                        {item.destination
                          ? item.title
                          : [item.place, item.country].join(", ")}
                      </small>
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
                      : sensitiveRequest.test(query)
                        ? "We couldn’t verify every requirement. Check directly with the venue."
                        : "Try a different place or activity, or search all guides."}
                </div>
              )}
            </div>
            {matches.some((entry) => entry.photo) && (
              <Link
                className="front-results-credits"
                href="/credits"
                prefetch={false}
              >
                Photo credits
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
