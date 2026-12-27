"use client";
import { useEffect, useRef, useState } from "react";
import { normalizeSearch } from "@/lib/normalize-search";

// Enhance the existing source list. Direct links and all credits also work without JS.
export function CreditSearch() {
  const input = useRef<HTMLInputElement>(null);
  const [count, setCount] = useState<number>();
  useEffect(() => {
    const list = document.getElementById("guide-credits");
    if (!list) return;
    const rows = Array.from(list.querySelectorAll("li"), (node) => ({
      node,
      text: normalizeSearch(
        node.id.replaceAll("-", " ") + " " + node.textContent,
      ),
    }));
    function filter() {
      const parts = normalizeSearch(input.current?.value ?? "")
        .trim()
        .split(/\s+/);
      let matches = 0;
      for (const { node, text } of rows) {
        node.hidden = !parts.every((word) => text.includes(word));
        if (!node.hidden) matches++;
      }
      setCount(matches);
    }
    function reveal() {
      if (input.current && location.hash.startsWith("#media-")) {
        input.current.value = "";
        filter();
        document.getElementById(location.hash.slice(1))?.scrollIntoView();
      }
    }
    const el = input.current;
    filter();
    el?.addEventListener("input", filter);
    window.addEventListener("hashchange", reveal);
    return () => {
      el?.removeEventListener("input", filter);
      window.removeEventListener("hashchange", reveal);
      for (const { node } of rows) node.hidden = false;
    };
  }, []);
  return (
    <div hidden={count === undefined} className="credit-search">
      <label>
        Find a photograph by title, place or photographer
        <input type="search" ref={input} aria-controls="guide-credits" />
      </label>
      <span role="status">
        {count === 0
          ? "No match. Try a shorter name."
          : count + " " + (count === 1 ? "photograph" : "photographs")}
      </span>
    </div>
  );
}
