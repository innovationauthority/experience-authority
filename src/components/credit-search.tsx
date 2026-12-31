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
    const rows = Array.from(
      document.querySelectorAll<HTMLLIElement>(
        "#guide-credits li,#city-credits li",
      ),
      (node) => ({
        node,
        text: normalizeSearch(
          node.id.replaceAll("-", " ") + " " + node.textContent,
        ),
      }),
    );
    const more = document.getElementById("more-credits");
    const groups = ["city-credits", "guide-credits"].map((id) =>
      document.getElementById(id),
    );
    let limit = 24;
    function filter() {
      const parts = normalizeSearch(input.current?.value ?? "")
        .trim()
        .split(/\s+/);
      let matches = 0;
      for (const { node, text } of rows) {
        const hit = parts.every((word) => text.includes(word));
        node.hidden = !hit || matches >= limit;
        if (hit) matches++;
      }
      setCount(matches);
      if (more) more.hidden = matches <= limit;
      for (const section of groups) {
        if (section?.previousElementSibling instanceof HTMLElement)
          section.previousElementSibling.hidden =
            !section.querySelector("li:not([hidden])");
      }
    }
    function reveal() {
      if (input.current && /^#(media|city)-/.test(location.hash)) {
        input.current.value = "";
        const pos = rows.findIndex((x) => x.node.id === location.hash.slice(1));
        limit = Math.max(24, pos + 1);
        filter();
        document.getElementById(location.hash.slice(1))?.scrollIntoView();
      }
    }
    const el = input.current;
    function reset() {
      limit = 24;
      filter();
    }
    function expand() {
      limit += 24;
      filter();
    }
    filter();
    reveal();
    more?.addEventListener("click", expand);
    el?.addEventListener("input", reset);
    window.addEventListener("hashchange", reveal);
    return () => {
      more?.removeEventListener("click", expand);
      el?.removeEventListener("input", reset);
      window.removeEventListener("hashchange", reveal);
      for (const { node } of rows) node.hidden = false;
      for (const section of groups)
        if (section?.previousElementSibling instanceof HTMLElement)
          section.previousElementSibling.hidden = false;
      if (more) more.hidden = true;
    };
  }, []);
  return (
    <div hidden={count === undefined} className="credit-search">
      <label>
        Find a photograph by title, place or photographer
        <input
          type="search"
          ref={input}
          aria-controls="city-credits guide-credits"
        />
      </label>
      <span role="status">
        {count === 0
          ? "No match. Try a shorter name."
          : count + " " + (count === 1 ? "photograph" : "photographs")}
      </span>
    </div>
  );
}
