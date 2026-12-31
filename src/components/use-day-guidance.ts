"use client";
import { useEffect, useState } from "react";
import type { DayGuidance } from "@/lib/day-guidance";

export function useDayGuidance(enabled: boolean) {
  const [days, setDays] = useState<DayGuidance[]>([]);
  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    fetch("/api/passport-catalogue?view=days", { signal: controller.signal })
      .then(async (response) => (response.ok ? response.json() : []))
      .then((rows) => {
        if (Array.isArray(rows) && !controller.signal.aborted) setDays(rows);
      })
      .catch(() => {}); // Optional editorial context. The saved plan works offline.
    return () => controller.abort();
  }, [enabled]);
  return days;
}
