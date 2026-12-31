"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Bookmark, Menu, X } from "lucide-react";
import { PagePhotoCredits } from "./page-photo-credits";
import { ExperienceMark } from "./experience-mark";
import { HomeDiscovery } from "./home-discovery";
import { usePassport } from "./passport-provider";
import { AnalyticsPreferencesButton } from "./analytics-consent";
export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={light ? "ea-signature inverse" : "ea-signature"}
      aria-label="Experience Authority home"
    >
      <span>
        <b>
          E
          <span className="ea-letter-x">
            x<ExperienceMark />
          </span>
          perience
        </b>{" "}
        Authority
      </span>
    </Link>
  );
}
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const outside = (e: PointerEvent | FocusEvent) => {
      const target = e.target as Node;
      if (
        !nav.current?.contains(target) &&
        !menuButton.current?.contains(target)
      )
        setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);
  const { data } = usePassport();
  const links = [
    ["/explore", "Explore"],
    ["/places", "Destinations"],
    ["/collections", "Collections"],
    ["/journal", "Journal"],
  ];
  const count = Object.keys(data.saved).length;
  return (
    <header className="front-header">
      <div className="front-width front-bar">
        <Wordmark />
        {pathname !== "/explore" &&
          pathname !== "/places" &&
          pathname !== "/plan" && (
            <HomeDiscovery key={pathname} closeMenu={() => setOpen(false)} />
          )}
        <Link
          href="/passport"
          className="front-passport"
          aria-label={`EA Passport, ${count} saved`}
        >
          <Bookmark
            size={19}
            aria-hidden="true"
            fill={count ? "currentColor" : "none"}
          />
          <span>Passport</span>
          {count > 0 && <b>{count}</b>}
        </Link>
        <button
          ref={menuButton}
          type="button"
          className="front-menu"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => {
            setOpen(!open);
            if (!open)
              requestAnimationFrame(() =>
                nav.current?.querySelector("a")?.focus({ preventScroll: true }),
              );
          }}
        >
          {open ? (
            <X size={22} aria-hidden="true" />
          ) : (
            <Menu size={22} aria-hidden="true" />
          )}
        </button>
        <nav
          ref={nav}
          className="front-nav"
          aria-label="Main navigation"
          id="main-navigation"
          data-open={open}
        >
          {[
            ...links,
            ["/today", "Today"],
            ["/new", "New guides"],
            ["/plan", "Plan"],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={
                pathname === href || pathname.startsWith(href + "/")
                  ? "page"
                  : undefined
              }
              className={href === "/new" ? "front-mobile" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
        <a href="https://innovationauthority.com/" className="ea-imprint">
          A publication by <b>Innovation Authority</b>
        </a>
      </div>
    </header>
  );
}
export function Footer({
  analyticsAvailable = false,
}: {
  analyticsAvailable?: boolean;
}) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Wordmark light />
          <p>
            A global selection of
            <br />
            locally rooted experiences.
          </p>
          <a className="footer-parent" href="https://innovationauthority.com">
            An Innovation Authority publication{" "}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
        <div className="footer-statement">
          Leave with more
          <br />
          than a photograph.
        </div>
        <nav aria-label="Footer navigation">
          <Link href="/about">
            About us <ArrowRight size={15} />
          </Link>
          <Link href="/method">
            Our method <ArrowRight size={15} />
          </Link>
          <Link href="/plan">
            Plan a journey <ArrowRight size={15} />
          </Link>
          <Link href="/new">
            New guides <ArrowRight size={15} />
          </Link>
          <Link href="/suggest">
            Suggest an experience <ArrowRight size={15} />
          </Link>
          <Link href="/corrections">
            Corrections <ArrowRight size={15} />
          </Link>
          <Link href="/transparency">
            Transparency <ArrowRight size={15} />
          </Link>
          <Link href="/credits">
            Sources & credits <ArrowRight size={15} />
          </Link>
        </nav>
      </div>
      <PagePhotoCredits key={usePathname()} />
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Innovation Authority Ltd. All rights
          reserved.
        </span>
        <nav className="footer-legal-nav" aria-label="Company and legal">
          <Link href="/partners">For partners</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/accessibility">Accessibility</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/legal">Company details</Link>
        </nav>
        {analyticsAvailable && <AnalyticsPreferencesButton />}
      </div>
    </footer>
  );
}
