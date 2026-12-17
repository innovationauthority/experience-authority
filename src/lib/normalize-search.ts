export function normalizeSearch(value: string) {
  const normalized = value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase();
  const aliases: Record<string, string> = {
    nyc: "new york city",
    usa: "united states",
    uk: "united kingdom",
  };
  return aliases[normalized.trim()] ?? normalized;
}
