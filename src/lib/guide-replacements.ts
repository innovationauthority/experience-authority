/** Permanent public URL aliases for merged visits. */
export const guideReplacements: Readonly<Record<string, string>> = {
  "try-a-jamaican-patty-in-the-courtyard-at-devon-house":
    "kingston-break-through-the-crust-of-a-patty",
  "give-an-oslo-sunday-to-the-frank-znort-quartet":
    "oslo-bla-frank-znort-sunday",
};

// Local plans and shared fragments store guide IDs, not public slugs.
export function currentGuideId(id: string) {
  return id === "oslo-frank-znort-sunday" ? "oslo-bla-frank-znort-sunday" : id;
}
