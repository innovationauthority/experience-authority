"use client";
import { useState, useRef } from "react";
import { normalizeSearch } from "@/lib/normalize-search";
import { ChevronDown, X } from "lucide-react";
type Location = { key: string; label: string; name: string };
export function LocationPicker({
  disabled = false,
  options,
  value,
  choose,
}: {
  disabled?: boolean;
  options: Location[];
  value: string;
  choose: (key: string) => void;
}) {
  const selected = options.find((o) => o.key === value);
  const [draft, setDraft] = useState<string | null>(null);
  const [active, setActive] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const needle = normalizeSearch(draft?.trim() || "");
  const open = draft !== null;
  const matches = !open
    ? []
    : options
        .filter((o) => normalizeSearch(o.label).includes(needle))
        .sort((a, b) => score(b) - score(a) || a.label.localeCompare(b.label));
  function score(o: Location) {
    const name = normalizeSearch(o.name);
    return name === needle ? 2 : name.startsWith(needle) ? 1 : 0;
  }
  function close() {
    setDraft(null);
    setActive(-1);
  }
  function pick(key: string) {
    choose(key);
    close();
    if (window.matchMedia("(pointer: coarse)").matches) input.current?.blur();
  }
  return (
    <div
      className="compass-query location-picker"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <label htmlFor="location-input">City or country</label>
      <div className="compass-input">
        <input
          disabled={disabled}
          id="location-input"
          ref={input}
          value={draft ?? selected?.label ?? ""}
          type="text"
          autoComplete="off"
          placeholder="Anywhere"
          role="combobox"
          aria-controls="location-options"
          aria-expanded={open}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? "location-" + active : undefined}
          onFocus={() => setDraft("")}
          onClick={() => {
            if (!open) setDraft("");
          }}
          onChange={(e) => {
            setDraft(e.target.value);
            setActive(-1);
            document.getElementById("location-options")?.scrollTo(0, 0);
          }}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return;
            if (e.key === "Escape") {
              close();
              e.preventDefault();
            }
            if (e.key === "Enter" && open) {
              e.preventDefault();
              const choice =
                matches[active] ?? (needle ? matches[0] : undefined);
              if (choice) pick(choice.key);
              else if (!needle) pick("");
            }
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              if (!open) setDraft("");
              if (!open || !matches.length) return;
              const next =
                e.key === "ArrowDown"
                  ? Math.min(matches.length - 1, active + 1)
                  : Math.max(0, active - 1);
              setActive(next);
              requestAnimationFrame(() =>
                document
                  .getElementById("location-" + next)
                  ?.scrollIntoView({ block: "nearest" }),
              );
            }
          }}
        />
        <button
          disabled={disabled}
          type="button"
          aria-label={value ? "Clear location" : "Choose location"}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            if (value) pick("");
            else {
              input.current?.focus();
              setDraft("");
            }
          }}
        >
          {value ? <X size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>
      <div
        id="location-options"
        role="listbox"
        aria-label="Locations"
        hidden={!open}
      >
        {open &&
          matches.map((o, i) => (
            <div
              key={o.key}
              id={"location-" + i}
              role="option"
              aria-selected={active === i}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => pick(o.key)}
            >
              {o.label}
            </div>
          ))}
        {open && !matches.length && (
          <div role="option" aria-disabled="true" aria-selected="false">
            No matching places
          </div>
        )}
      </div>
    </div>
  );
}
