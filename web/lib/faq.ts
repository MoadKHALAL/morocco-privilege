import raw from "@/data/faq.json";

// Held back: these two answers contradict the published packages. CONFIRM, correct in data/faq.json, then remove.
const held = [
  "Can I book FastTrack for a large group or corporate delegation?", // says pricing is per booking; packages are per person
  "Can Morocco Privilege arrange a lounge access at the airport?", // says no lounge package; VIP Treatment includes lounge
];

const cancellation =
  "More than 48 hours before the service: full refund minus processing fees. 24 to 48 hours before: 50% refund. Less than 24 hours or no-show: no refund.";

export const faqGroups = raw.map((g) => ({
  id: g.id ?? g.title,
  title: g.title.replace(/FastTrack Airport Morocco:?\s*/i, "").replace(/^How to /, "").trim(),
  items: g.items
    .filter((i) => !held.includes(i.q))
    .map((i) => ({ q: i.q, a: (i.q === "What is your cancellation policy?" ? [cancellation, ...i.a] : i.a).join("\n") })),
}));

const all = faqGroups.flatMap((g) => g.items);
export const pickFaq = (questions: string[]) => all.filter((i) => questions.includes(i.q));
