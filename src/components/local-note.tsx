import { localNotes } from "@/lib/local-notes";
export function LocalNote({ slug }: { slug: string }) {
  const note = localNotes[slug];
  if (!note) return null;
  return (
    <aside className="ea-local-note">
      <h3>{note.href ? "A second stop" : "While you’re there"}</h3>
      <p>{note.text}</p>
      {note.href && (
        <a
          className="text-link"
          href={note.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {note.source} <span aria-hidden="true">↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
    </aside>
  );
}
