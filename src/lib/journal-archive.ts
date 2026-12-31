import { journalArticles, type ResolvedJournalArticle } from "./journal";

// Only previously published stories with an independently written, evergreen
// excerpt can have an archive page. Never return the original sections,
// practical instructions, photographs or unresolved guide references.
const notes = new Map<string, string>([
  [
    "kyoto-a-calendar-in-one-bite",
    "A maker can suggest the season with the bend of a petal. Try describing the smallest gesture that turns a piece of sweet paste into something you recognise. Then look for the same shape outside.",
  ],
  [
    "tokyo-art-dinner-and-a-live-set",
    "An exhibition can overrun in the best possible way. A band has a downbeat to keep. In Tokyo, choose which of the two you want to linger over, then look for dinner within a short walk of that door. Save the cross-city trip for an evening of its own.",
  ],
  [
    "singapore-beyond-one-kind-of-table",
    "At a hawker centre the person asking what you would like may also be cooking it. At a long dinner that conversation can pass through several people. Try asking the same question at both tables. Which ingredient took the most work before service began?",
  ],
  [
    "porto-architecture-a-market-and-the-other-bank",
    "Look across the Douro from Porto and pick out the roofs of the lodges in Gaia. A line on the map makes the crossing look short. The climb at either end matters too. Make one bank the centre of your day and choose a single reason to cross.",
  ],
  [
    "let-the-place-set-the-clock",
    "An empty stretch of shore can be a workplace between tides. Before fixing lunch or a train home, find out who decides when an outing can start and what might move that decision. Keep a second way to enjoy the coast from land.",
  ],
  [
    "build-a-day-around-one-experience",
    "Try taking every booking but one off tomorrow’s calendar. Picture arriving early enough to notice the street, then leaving with time to follow a recommendation. Put a second booking back only if you would still welcome it after a longer first visit.",
  ],
  [
    "a-better-question-than-is-it-authentic",
    "At a workshop, ask which part of the process the maker has chosen to teach. A short demonstration may show a decision that took years to learn. Knowing why that particular step matters tells you more than a label on the door.",
  ],
  [
    "when-you-only-have-a-morning",
    "Start with the time you need to leave. Take out the return journey and the wait at the door. If what remains is half an hour, spend it with one room, one counter or one stretch of street and leave by a different way.",
  ],
  [
    "be-a-good-guest-at-a-shared-table",
    "A seat beside someone can be an invitation to talk, or simply the seat that was free. Take your cue from the people eating. A useful first question is often a practical one about where to order or how to pass a dish.",
  ],
  [
    "let-a-season-choose-the-journey",
    "A harvest, a migration and a town celebration each run on a different clock. Ask which part can be set months ahead and which depends on the week itself. Choose a place you would still enjoy if the moment you hoped to see arrived a day late.",
  ],
  [
    "the-pleasure-of-being-a-beginner",
    "Watch what a teacher corrects first. It might be the position of a thumb, the angle of a tool or the instant before a step. Remember the difference that small correction made. It can outlast the object you took home.",
  ],
  [
    "the-souvenir-you-can-explain",
    "Imagine showing someone the finished object. Can you point to one mark you made, another the maker prepared and a material that belongs to this place? Ask for the maker’s name and the local word for the technique while you are still together.",
  ],
  [
    "before-the-first-sip",
    "Ask to see where time enters the drink. It might be a resting vat, a row of casks or a jar carried home to ferment. With the glass still on the table, try to describe what the maker can change and what has to be left alone.",
  ],
]);

export function getJournalArchive(
  current: readonly Pick<ResolvedJournalArticle, "slug">[],
  today = new Date().toISOString().slice(0, 10),
) {
  const active = new Set(current.map(({ slug }) => slug));
  return journalArticles.flatMap(({ slug, title, publishedOn, decision }) => {
    const excerpt = notes.get(slug);
    if (!excerpt || active.has(slug) || publishedOn > today) return [];
    return [
      { slug, title, publishedOn, excerpt, questions: decision.questions },
    ];
  });
}
