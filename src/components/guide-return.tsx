"use client";
import Link from "next/link";
import { useLayoutEffect, useState, type MouseEvent } from "react";
import { useRouter } from "next/navigation";

const origins: Record<string, string> = {
  today: "Today",
  collections: "collection",
  journal: "Journal",
  plan: "plan",
  new: "New guides",
  fields: "category",
  passport: "Passport",
  places: "destination",
};
type Origin = { url: string; guide: string; label: string; index?: number };
// Kept in this tab only. Never put a private plan fragment in a guide link.
let previous: Origin | undefined;
function index() {
  return (
    window as Window & { navigation?: { currentEntry?: { index: number } } }
  ).navigation?.currentEntry?.index;
}
export function rememberGuideOrigin(e: MouseEvent) {
  if (e.button || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
  const link = e.target instanceof Element && e.target.closest("a");
  if (!link || link.target || link.origin !== location.origin) return;
  previous = undefined;
  const root = location.pathname.split("/")[1];
  if (!Object.hasOwn(origins, root)) return;
  const label = origins[root];
  if (!label || !link.pathname.startsWith("/experiences/")) return;
  previous = {
    guide: link.pathname,
    url: location.pathname + location.search,
    label,
    index: index(),
  };
}
export function GuideReturn({ slug, href }: { slug: string; href: string }) {
  const [origin, setOrigin] = useState<Origin>();
  const router = useRouter();
  useLayoutEffect(() => {
    setOrigin(
      previous?.guide === "/experiences/" + slug ? previous : undefined,
    );
  }, [slug]);
  if (origin)
    return (
      <Link
        href={origin.url}
        onNavigate={(e) => {
          // Back restores the source page's scroll and cached controls. On a
          // deep link or a different history stack navigate to the known route.
          if (origin.index !== undefined && index() === origin.index + 1) {
            e.preventDefault();
            router.back();
          }
        }}
      >
        ← Back to {origin.label}
      </Link>
    );
  return (
    <Link href={href}>
      {href === "/explore" ? "← Explore all guides" : "← Back to results"}
    </Link>
  );
}
