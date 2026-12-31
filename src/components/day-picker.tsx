"use client";
import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { normalizeSearch } from "@/lib/normalize-search";

export type DayOption = {
  name: string;
  country: string;
  title: string;
  href: string;
};
export function DayPicker({
  plans,
  children,
}: {
  plans: DayOption[];
  children?: ReactNode;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(6);
  const words = normalizeSearch(query).trim().split(/[ ,]+/).filter(Boolean);
  const results = words.length
    ? plans.filter(({ name, country }) => {
        const location = normalizeSearch(name + " " + country);
        return words.every((word) => location.includes(word));
      })
    : [];
  return (
    <>
      <div role="search" aria-label="Day plans" className="day-picker">
        <Search aria-hidden="true" size={20} />
        <input
          type="search"
          aria-label="Find a plan by city or country"
          placeholder="City or country"
          value={query}
          maxLength={100}
          onChange={(event) => {
            setQuery(event.target.value);
            setLimit(6);
          }}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return;
            if (event.key === "Enter" && results.length === 1) {
              event.preventDefault();
              router.push(results[0].href);
            }
          }}
        />
      </div>
      <p className="sr-only" role="status">
        {words.length > 0 &&
          (results.length === 1 ? "One plan" : results.length + " plans")}
      </p>
      {!words.length ? (
        children
      ) : results.length ? (
        <nav className="day-results" aria-label="Matching plans">
          {results.slice(0, limit).map((option) => (
            <Link key={option.href} href={option.href} prefetch={false}>
              <span>
                <small>
                  {option.name}, {option.country}
                </small>
                {option.title}
              </span>
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
          ))}
          {results.length > limit && (
            <button
              className="button button-outline"
              type="button"
              onClick={() => setLimit(limit + 6)}
            >
              More plans
            </button>
          )}
        </nav>
      ) : (
        <p>
          No day plan found.{" "}
          <Link
            className="text-link"
            href={"/explore?q=" + encodeURIComponent(query.trim())}
          >
            Search individual guides →
          </Link>
        </p>
      )}
    </>
  );
}
