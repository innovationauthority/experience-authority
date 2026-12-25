"use client";
import { useEffect, useState } from "react";

type Attribution = {
  source: string;
  author: string;
  label: string;
  image: string;
};
function readPhotos(root: HTMLElement) {
  const photos = new Map<string, Attribution>();
  for (const marker of root.querySelectorAll<HTMLElement>(
    "template[data-photo-source]",
  )) {
    const { photoSource: source, photoAuthor: author } = marker.dataset;
    if (!source || !author) continue;
    let frame = marker.parentElement;
    while (frame && frame !== root && !frame.querySelector("img"))
      frame = frame.parentElement;
    if (!frame || frame === root) continue;
    const img = frame.querySelector("img");
    if (!img) continue;
    const image = img.currentSrc || img.src;
    const label =
      img.alt ||
      img.closest("a")?.getAttribute("aria-label") ||
      img.closest("article")?.querySelector("h3,h2")?.textContent ||
      "";
    photos.set(source + image, { source, author, label, image });
  }
  return Array.from(photos.values());
}

export function PagePhotoCredits() {
  const [available, setAvailable] = useState(false);
  const [open, setOpen] = useState(false);
  const [photos, setPhotos] = useState<Attribution[]>([]);
  useEffect(() => {
    const root = document.getElementById("main");
    if (!root) return;
    function refresh() {
      if (!root) return;
      setAvailable(Boolean(root.querySelector("template[data-photo-source]")));
      if (open) setPhotos(readPhotos(root));
    }
    refresh();
    const observer = new MutationObserver(refresh);
    observer.observe(root, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-photo-source", "data-photo-author", "src"],
    });
    return () => observer.disconnect();
  }, [open]);
  if (!available) return null;
  return (
    <details
      className="page-photo-credits"
      open={open}
      onToggle={(e) => setOpen(e.currentTarget.open)}
    >
      <summary>Photos on this page</summary>
      {open && (
        <>
          <ul>
            {photos.map(({ source, author, label, image }) => (
              <li key={source + image}>
                <img
                  src={image}
                  alt={label}
                  width="64"
                  height="48"
                  loading="lazy"
                />
                <a href={source} target="_blank" rel="noopener noreferrer">
                  Image: {author} ↗
                  <span className="sr-only"> (opens source in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <a href="/credits">All sources and licences ↗</a>
        </>
      )}
    </details>
  );
}
