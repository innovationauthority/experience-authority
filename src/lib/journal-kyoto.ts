import type { JournalArticle } from "./journal";

const sweets = "shape-a-kyoto-season-in-sweet-paste";
const tea = "a-bowl-of-attention";
const garden = "follow-water-through-murin-ans-borrowed-landscape";
export const kyotoSweets: JournalArticle = {
  slug: "kyoto-a-calendar-in-one-bite",
  eyebrow: "Kyoto · Food and craft",
  title: "A calendar in one bite",
  summary:
    "How do you tell a plum blossom from a cherry blossom when both are made of sweet paste? In Kyoto, the answer can fit on the edge of a little wooden tool.",
  publishedOn: "2026-12-31",
  updatedOn: "2026-12-31",
  leadGuideSlug: sweets,
  guideSlugs: [sweets, tea, garden],
  sourceGuideSlugs: [sweets, tea, garden],
  sections: [
    {
      title: "The last mark",
      paragraphs: [
        "Imagine being handed two small pink flowers. One has rounded petals. On the other, a tiny notch breaks the curve of each tip. If you have been waiting for the cherry trees to flower, you may recognise the second one at once. The first could be plum.",
        "Now imagine having to make the difference legible in a piece of paste the size of a mouthful. How much pressure would you use? Where would you stop? At Kanshundo in Kyoto, the moment to watch in the confectioner’s demonstration is the instant the tool leaves the sweet.",
      ],
    },
    {
      title: "Ask which month it is",
      paragraphs: [
        "Kanshundo teaches visitors to make seasonal Japanese sweets, or wagashi. Among the designs it describes are plum, cherry and chrysanthemum. You might meet a different motif entirely. That is a good reason to ask what the maker chose for this month before trying to reproduce it.",
        "A photograph of the finished piece gives you the colour and the outline. It tells you very little about the order of the work. Is the centre the first mark, the one that sets the other distances, or the last, the one that gathers everything together? Try following a single tool through the demonstration. When your turn comes, see which gesture you can remember without looking up.",
      ],
    },
    {
      title: "Save one for the tea",
      paragraphs: [
        "The general class includes one kind of dry confection, three fresh designs and matcha. It would be easy to spend the tasting comparing your work with the instructor’s. Try a different comparison. Take a small bite, wait a moment and then drink. How long can you still taste the sweet through the tea?",
        "That may be all the tea you want to fit into the day. If watching someone prepare it is the part that interests you most, consider giving your morning to Camellia’s Flower Teahouse near Ninenzaka instead. The shared session takes about 45 minutes. Check the name on the confirmation. Camellia’s other teahouse is across town.",
      ],
    },
    {
      title: "Take the shape outside",
      paragraphs: [
        "For an afternoon in a different register, reserve a visit to Murin-an. Give yourself the journey across Higashiyama and a break for lunch. Admission to the garden has its own time slots. Leave a generous gap if you start with the class, which takes about 75 minutes and can run longer with a larger group.",
        "Once inside the garden, look for a detail small enough to put on a sweet. A stream offers a particularly good puzzle. You could draw its outline, but how would you show that the water was moving? Pick a ripple or the wake behind one stone. Try drawing it on the back of your ticket, or with a finger against your palm.",
      ],
    },
  ],
  decision: {
    title: "One booking to make first",
    intro: "Start with the part of the day you would most regret missing.",
    questions: [
      "Would you rather shape a sweet or watch the preparation of tea?",
      "If you are travelling alone, has Kanshundo confirmed there are other bookings for the Higashiyama class?",
      "Can you still reach your garden slot if the class finishes late?",
    ],
  },
  closing:
    "At the next confectioner’s window, see if you can guess the month from the tray. Then find the one sweet that makes you change your mind.",
};
