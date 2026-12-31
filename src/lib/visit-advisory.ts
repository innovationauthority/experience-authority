// Keep these decisions in sync with the guide's visitor source. An end date
// retires the exception. It never asserts that a service has resumed.
export function visitAdvisory(
  slug: string,
  now = new Date(),
): string | undefined {
  const localDay = (zone: string) =>
    new Intl.DateTimeFormat("sv-SE", {
      timeZone: zone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(now);
  switch (slug) {
    case "montreal-bota-bota-ferry":
      return "Bota Bota is 18+ for regular visits. Families need a separately scheduled Pirate Layover.";
    case "meet-berlin-in-a-cabinet-of-ordinary-things":
      return localDay("Europe/Berlin") <= "2027-01-01"
        ? "Museum der Dinge closes on 31 December 2026 and 1 January 2027. Choose another date for the full route."
        : "Museum der Dinge normally opens at noon, Thursday to Monday.";
    case "follow-water-through-murin-ans-borrowed-landscape":
      return "Murin-an closes from 29 to 31 December. Check the garden’s entry slots before setting out.";
    case "a-bowl-of-attention":
      return "At Camellia Flower, group tea is for ages 6 and up. Book ahead and expect stairs.";
    case "shape-a-kyoto-season-in-sweet-paste":
      return "Reserve the sweet-making class. Solo visitors need a session with another booking.";
    case "falkirk-go-up-a-canal-without-climbing-a-staircase-of-locks":
      return localDay("Europe/London") <= "2027-03-17"
        ? "The Falkirk Wheel visitor centre closes from 1 January to 17 March 2027. Check boat departures separately before travelling."
        : "Check the boat timetable separately from visitor centre hours.";
    case "ride-a-moving-piece-of-nantes-shipyard-imagination":
      return localDay("Europe/Paris") <= "2027-02-26"
        ? "Grand Éléphant rides are suspended through 26 February 2027, even when the site is open."
        : "Check Grand Éléphant departures separately from site opening times.";
  }
}
