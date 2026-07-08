import { createFileRoute } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";

const BLOCKS: MythBlock[] = [
  {
    myth: "Science has proven God does not exist.",
    reality: "Science has never disproved a Creator — physics describes how things work, not why they exist at all.",
    body: [
      "The Big Bang describes the beginning of the universe, but doesn't explain why there was a beginning out of nothing.",
      "The fine-tuning of cosmic constants is so precise that only design or an untestable multiverse hypothesis can account for it.",
      "Antony Flew — the twentieth century's most famous atheist philosopher — after 50 years of atheism, admitted: \"I now believe there is a God\" because of the complexity of DNA.",
    ],
    citations: [
      { type: "quran", surahAr: "فصّلت", surahEn: "Fussilat", surahNumber: 41, ayah: "53" },
    ],
  },
  {
    myth: "Life is the product of chance and random evolution.",
    reality: "The mathematical probability of a single functional protein forming by chance is roughly 1 in 10^164 — more zeros than atoms in the universe.",
    body: [
      "A single human cell contains digital information more complex than Windows — and blind chance does not write code.",
      "Evolution (even where accepted) explains the diversity of life, not its origin — the first living cell is the real miracle.",
      "\"There is no god but Allah\" isn't only a faith claim; it is a rational one: every made thing needs a Maker.",
    ],
    citations: [
      { type: "quran", surahAr: "الطور", surahEn: "At-Tur", surahNumber: 52, ayah: "35-36" },
    ],
  },
  {
    myth: "Religions are the source of wars and suffering.",
    reality: "The most violent century in history — the twentieth — was led by atheist regimes: Stalin (20M), Mao (65M), Pol Pot.",
    body: [
      "Without a God who holds people accountable, human worth becomes relative — decided by the strongest.",
      "Religious wars exist, but are statistically small compared with economic and nationalist wars.",
      "The problem isn't the existence of religion; it's the distortion of it by some of its followers.",
    ],
  },
  {
    myth: "Morality doesn't need religion.",
    reality: "Without an absolute reference, morality becomes a shifting social taste — you cannot call anything truly \"evil\" unless there is an absolute good.",
    body: [
      "Richard Dawkins himself admitted: \"The universe has no evil and no good — only blind indifference.\"",
      "If rape or genocide is really wrong, there must be an absolute standard above human opinion.",
      "Islam offers that standard: justice from God, unchanging with time or desire.",
    ],
    citations: [
      { type: "quran", surahAr: "المائدة", surahEn: "Al-Ma'idah", surahNumber: 5, ayah: "8" },
    ],
  },
  {
    myth: "Evil in the world disproves a merciful God.",
    reality: "Evil is a temporary test in a finite life — and its outcome is an eternal life that compensates every pain.",
    body: [
      "A doctor isn't called cruel for giving a child a painful shot — short pain for a greater good.",
      "70 years of trial against the eternity of Paradise is the blink of an eye. The Prophet ﷺ said the most spoiled of the people of Hell will be dipped in the Fire once and asked, \"Have you ever seen any good?\" and he will say, \"No, by God, my Lord.\"",
      "Without an afterlife, an oppressor who died in peace is never held to account — and the oppressed never receive justice. Islam gives justice its time.",
    ],
    citations: [
      { type: "hadith", collectionAr: "مسلم", collectionEn: "Sahih Muslim", number: "2807", gradeAr: "صحيح", gradeEn: "Sahih", url: "https://sunnah.com/muslim:2807" },
    ],
  },
];

export const Route = createFileRoute("/en/atheism-response")({
  head: () => ({
    meta: [
      { title: "Response to Atheism — God and Reason | Al-Bayyinah" },
      { name: "description", content: "Calm rational answers to the most common New Atheist objections: science, evolution, evil and morality." },
      { property: "og:title", content: "Response to Atheism | Al-Bayyinah" },
      { property: "og:description", content: "Reason leads to God." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/en/atheism-response" },
    ],
    links: [
      { rel: "canonical", href: "/en/atheism-response" },
      { rel: "alternate", hrefLang: "ar", href: "/atheism-response" },
      { rel: "alternate", hrefLang: "en", href: "/en/atheism-response" },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: BLOCKS.map((b) => ({
          "@type": "Question",
          name: b.myth,
          acceptedAnswer: { "@type": "Answer", text: b.reality },
        })),
      }),
    }],
  }),
  component: () => (
    <MythPage
      lang="en"
      eyebrow="RESPONSE TO ATHEISM"
      title="New Atheism — and a Calm Conversation"
      intro="The atheist is often sincere in their search. Here are rational answers to the most important objections — with no mockery and no condescension."
      blocks={BLOCKS}
    />
  ),
});
