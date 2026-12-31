import type { PublicExperience } from "./catalog";

export const restoredGuides: Readonly<
  Record<string, Partial<PublicExperience>>
> = {
  "give-a-greenwich-village-jazz-set-your-full-attention": {
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-02-28",
      accessUrl: "https://villagevanguard.com/",
      sources: [
        {
          title: "Village Vanguard: current programme",
          url: "https://villagevanguard.com/",
          note: "Working venue and links to the actual artist calendar.",
        },
        {
          title: "Village Vanguard: FAQ",
          url: "https://villagevanguard.com/faq/",
          note: "Ages 15 and up. One drink per person, including soft drinks. Fifteen steps down to the club.",
        },
        {
          title: "Village Vanguard: official artist and ticket calendar",
          url: "https://vv.squadup.com/artists?direct=true",
          note: "Individual artists, dates and ticket availability for each set.",
        },
      ],
    },
    access:
      "Choose an artist and a set at 178 Seventh Avenue South. Book each set separately and arrive when doors open for yours. Seating is first come, first served. No EA booking.",
    evidence:
      "The club lists dated performances and links to ticket sales. Its FAQ covers the drink minimum and the stairs. EA has not attended a set or inspected the venue.",
  },
  "drift-through-melbourne-at-pole-length": {
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-02-28",
      accessUrl: "https://puntingonthelake.com.au/",
      sources: [
        {
          title: "Punting on the Lake: programme and conditions",
          url: "https://puntingonthelake.com.au/",
          note: "Thirty-minute passenger format, landing, seasonal closure and weather policy.",
        },
        {
          title: "City of Melbourne: Punting on the Lake",
          url: "https://whatson.melbourne.vic.gov.au/things-to-do/punting-on-the-lake",
          note: "Official city listing corroborating the actual garden activity and location.",
        },
      ],
    },
    access:
      "Book the 30-minute guided punt on Ornamental Lake. Head for the landing by the Terrace Restaurant inside the Royal Botanic Gardens. Check the forecast and confirm the departure before setting out.",
  },
  "give-one-cup-the-room-it-deserves": {
    guideReview: {
      basis: "public_sources",
      scope: "public_hospitality",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-02-28",
      accessUrl: "https://www.reachingoutvietnam.com/teahouse/the-teahouse/",
      sources: [
        {
          title: "Reaching Out: The Teahouse",
          url: "https://www.reachingoutvietnam.com/teahouse/the-teahouse/",
          note: "Operator description of tea service, quiet convention and setting.",
        },
        {
          title: "Reaching Out: group reservations",
          url: "https://reachingoutvietnam.com/teahouse/group-reservations/",
          note: "Separate arrangements for larger groups, distinct from an ordinary walk-in tea stop.",
        },
      ],
    },
    access:
      "Look for 131 Trần Phú in Hội An. Check opening hours before walking over. For a planned visit, choose the reservation form that matches your party size. The teahouse asks groups to keep to 15 guests at a time.",
  },
  "take-the-window-back-to-the-workbench": {
    guideReview: {
      basis: "public_sources",
      scope: "public_programme",
      requiresSpecialPermission: false,
      checkedOn: "2026-12-31",
      reviewBy: "2027-02-28",
      accessUrl: "https://muzeumwitrazu.pl/warsztaty-witrazowe/",
      sources: [
        {
          title: "Stained Glass Museum: stained-glass workshops",
          url: "https://muzeumwitrazu.pl/warsztaty-witrazowe/",
          note: "First-party description of the public two- and three-hour formats, making stages, English availability, protective equipment, take-home object and age 13 threshold.",
        },
        {
          title: "Stained Glass Museum: plan your visit",
          url: "https://muzeumwitrazu.pl/en/plan-your-visit/",
          note: "First-party distinction between individual workshops and guided-only museum admission, with the current booking route and visit conditions.",
        },
      ],
    },
    access:
      "Choose a stained-glass workshop ticket that includes the guided visit. Allow two or three hours according to the format. Confirm the language and group minimum with the museum. A standard tour ticket covers observation only.",
    evidence:
      "The museum describes the two workshop formats, tools, protective equipment and age limit. EA has not taken the class or inspected the studio.",
    responsibility:
      "For ages 13 and up. Ask about stairs, ventilation and any health restrictions before booking. Use the protective equipment and follow the artist’s instructions when cutting glass or soldering. Stay with the guide in working areas.",
  },
};
