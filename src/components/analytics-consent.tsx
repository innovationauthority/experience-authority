"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ANALYTICS_CONSENT_KEY,
  publicEventParameters,
  ANALYTICS_EVENT,
  ANALYTICS_PREFERENCES_EVENT,
  type AnalyticsConsentChoice,
  type AnalyticsEventParameters,
} from "@/lib/analytics";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

type TrackedEvent = {
  name: string;
  parameters: AnalyticsEventParameters;
};

const deniedConsent = {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: "denied",
};

function clearAnalyticsCookies() {
  const names = document.cookie
    .split(";")
    .map((part) => part.split("=")[0]?.trim())
    .filter((name): name is string => Boolean(name?.startsWith("_ga")));
  const domains = [
    "",
    `;domain=${location.hostname}`,
    `;domain=.${location.hostname}`,
  ];
  for (const name of names)
    for (const domain of domains)
      document.cookie = `${name}=;Max-Age=0;path=/${domain};SameSite=Lax`;
}

function safeReferrer() {
  if (!document.referrer) return "";
  try {
    const referrer = new URL(document.referrer);
    return `${referrer.origin}${referrer.pathname}`;
  } catch {
    return "";
  }
}

function storedChoice(): AnalyticsConsentChoice | null {
  try {
    const value = localStorage.getItem(ANALYTICS_CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return "denied";
  }
}

function stopAnalytics(id: string) {
  Object.assign(window, { [`ga-disable-${id}`]: true });
  window.gtag?.("consent", "update", deniedConsent);
  document.querySelector("script[data-ea-analytics]")?.remove();
  window.gtag = undefined;
  window.dataLayer = [];
  clearAnalyticsCookies();
}

export function AnalyticsConsent({ measurementId }: { measurementId: string }) {
  const pathname = usePathname();
  const panel = useRef<HTMLElement>(null);
  const started = useRef(false);
  const [ready, setReady] = useState(false);
  const [choice, setChoice] = useState<AnalyticsConsentChoice | null>(null);
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  useEffect(() => {
    const sync = () => {
      const current = storedChoice();
      if (current !== "granted" && started.current) {
        started.current = false;
        stopAnalytics(measurementId);
        location.reload();
        return;
      }
      setChoice(current);
    };
    const storage = (event: StorageEvent) => {
      if (event.key === null || event.key === ANALYTICS_CONSENT_KEY) sync();
    };
    sync();
    setReady(true);
    const open = () => setPreferencesOpen(true);
    window.addEventListener("storage", storage);
    window.addEventListener("pageshow", sync);
    window.addEventListener(ANALYTICS_PREFERENCES_EVENT, open);
    return () => {
      window.removeEventListener("storage", storage);
      window.removeEventListener("pageshow", sync);
      window.removeEventListener(ANALYTICS_PREFERENCES_EVENT, open);
    };
  }, [measurementId]);

  useEffect(() => {
    if (choice !== "granted" || storedChoice() !== "granted" || started.current)
      return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer?.push(arguments);
    };
    window.gtag("consent", "default", deniedConsent);
    window.gtag("consent", "update", {
      ...deniedConsent,
      analytics_storage: "granted",
    });
    window.gtag("js", new Date());
    window.gtag("config", measurementId, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: `${location.origin}${location.pathname}`,
      page_referrer: safeReferrer(),
    });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    script.dataset.eaAnalytics = "true";
    document.head.appendChild(script);
    started.current = true;
  }, [choice, measurementId]);

  useEffect(() => {
    if (choice !== "granted" || storedChoice() !== "granted" || !window.gtag)
      return;
    window.gtag("event", "page_view", {
      page_path: pathname,
      page_location: `${location.origin}${pathname}`,
      page_referrer: safeReferrer(),
      page_title: document.title,
    });
  }, [choice, pathname]);

  useEffect(() => {
    const send = (event: Event) => {
      if (choice !== "granted" || storedChoice() !== "granted" || !window.gtag)
        return;
      const detail = (event as CustomEvent<TrackedEvent>).detail;
      if (!detail || !/^[a-z][a-z0-9_]{0,39}$/.test(detail.name)) return;
      window.gtag("event", detail.name, {
        ...publicEventParameters(detail.parameters),
        page_location: `${location.origin}${pathname}`,
      });
    };
    window.addEventListener(ANALYTICS_EVENT, send);
    return () => window.removeEventListener(ANALYTICS_EVENT, send);
  }, [choice, pathname]);

  function remember(next: AnalyticsConsentChoice) {
    try {
      localStorage.setItem(ANALYTICS_CONSENT_KEY, next);
    } catch {
      // Never start analytics when the visitor's choice cannot be retained.
      if (started.current) stopAnalytics(measurementId);
      setChoice("denied");
      setPreferencesOpen(false);
      return;
    }
    setChoice(next);
    setPreferencesOpen(false);
    if (next === "denied" && started.current) {
      started.current = false;
      stopAnalytics(measurementId);
      location.reload();
    }
  }

  const visible = ready && (choice === null || preferencesOpen);
  useEffect(() => {
    if (!preferencesOpen || !visible) return;
    panel.current?.focus({ preventScroll: true });
    panel.current?.scrollIntoView({ block: "center" });
  }, [preferencesOpen, visible]);

  if (!visible) return null;

  return (
    <aside
      ref={panel}
      className="analytics-consent"
      tabIndex={-1}
      aria-labelledby="analytics-consent-title"
      aria-describedby="analytics-consent-copy"
    >
      <h2 id="analytics-consent-title">Optional analytics</h2>
      <p id="analytics-consent-copy">
        Help improve EA with optional usage statistics. Your searches and notes
        stay private.
      </p>
      <div className="analytics-consent-actions">
        <button
          className="button"
          type="button"
          onClick={() => remember("granted")}
        >
          Allow analytics
        </button>
        <button
          className="button"
          type="button"
          onClick={() => remember("denied")}
        >
          Decline analytics
        </button>
      </div>
      <Link href="/privacy">Privacy details</Link>
    </aside>
  );
}

export function AnalyticsPreferencesButton() {
  return (
    <button
      type="button"
      className="analytics-preferences-button"
      onClick={() =>
        window.dispatchEvent(new Event(ANALYTICS_PREFERENCES_EVENT))
      }
    >
      Analytics choices
    </button>
  );
}
