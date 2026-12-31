import { visitAdvisory } from "@/lib/visit-advisory";

export function VisitNotices({ slugs }: { slugs: (string | undefined)[] }) {
  const notes = [
    ...new Set(
      slugs.map((slug) => slug && visitAdvisory(slug)).filter(Boolean),
    ),
  ];
  if (!notes.length) return null;
  return (
    <aside className="visit-notices" aria-label="Before you go">
      {notes.map((note) => (
        <p key={note}>{note}</p>
      ))}
    </aside>
  );
}
