"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ANALYTICS_CONSENT_KEY,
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

export function AnalyticsConsent({ measurementId }: { measurementId: string }) {
  const pathname = usePathname();
  const panel = useRef<HTMLElement>(null);
  const started = useRef(false);
  const [ready, setReady] = useState(false);
  const [choice, setChoice] = useState<AnalyticsConsentChoice | null>(null);
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(ANALYTICS_CONSENT_KEY);
      setChoice(stored === "granted" || stored === "denied" ? stored : null);
    } catch {
      // Consent cannot be remembered, so analytics must remain off.
      setChoice("denied");
    }
    setReady(true);
    const open = () => setPreferencesOpen(true);
    window.addEventListener(ANALYTICS_PREFERENCES_EVENT, open);
    return () => window.removeEventListener(ANALYTICS_PREFERENCES_EVENT, open);
  }, []);

  useEffect(() => {
    if (choice !== "granted" || started.current) return;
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
    if (choice !== "granted" || !window.gtag) return;
    window.gtag("event", "page_view", {
      page_path: pathname,
      page_location: `${location.origin}${pathname}`,
      page_referrer: safeReferrer(),
      page_title: document.title,
    });
  }, [choice, pathname]);

  useEffect(() => {
    const send = (event: Event) => {
      if (choice !== "granted" || !window.gtag) return;
      const detail = (event as CustomEvent<TrackedEvent>).detail;
      if (!detail || !/^[a-z][a-z0-9_]{0,39}$/.test(detail.name)) return;
      window.gtag("event", detail.name, {
        ...detail.parameters,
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
      setChoice("denied");
      setPreferencesOpen(false);
      return;
    }
    setChoice(next);
    setPreferencesOpen(false);
    if (next === "denied" && started.current) {
      window.gtag?.("consent", "update", deniedConsent);
      clearAnalyticsCookies();
      location.reload();
    }
  }

  const visible = ready && (choice === null || preferencesOpen);
  useEffect(() => {
    const element = panel.current;
    if (!element || !visible) return;
    const root = document.documentElement;
    const resize = () => {
      const covered = innerHeight - element.getBoundingClientRect().top;
      root.style.setProperty(
        "--consent-clearance",
        `${Math.ceil(covered) + 12}px`,
      );
    };
    const reveal = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof HTMLElement) || element.contains(target)) return;
      requestAnimationFrame(() => {
        if (document.activeElement !== target || !element.isConnected) return;
        const bounds = target.getBoundingClientRect();
        const consent = element.getBoundingClientRect();
        if (
          bounds.bottom > consent.top - 8 &&
          bounds.left < consent.right &&
          bounds.right > consent.left &&
          bounds.top < innerHeight
        ) {
          window.scrollBy({
            top: bounds.bottom - consent.top + 12,
            behavior: "instant",
          });
        }
      });
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("focusin", reveal);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("focusin", reveal);
      root.style.removeProperty("--consent-clearance");
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <aside
      ref={panel}
      className="analytics-consent"
      role="dialog"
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
