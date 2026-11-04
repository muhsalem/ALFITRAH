import { createFileRoute } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";

const BLOCKS: MythBlock[] = [
  {
    myth: "Islam commands terrorism against non-Muslims.",
    reality: "The Qur'an equates killing one innocent soul with killing all of humanity — and saving one with saving all.",
    body: [
      "Islamic law forbids harming non-combatants, women, children, the elderly, and even trees or livestock in war.",
      "The Prophet ﷺ said: 'Whoever kills a person under covenant will not smell the fragrance of Paradise.'",
      "Every mainstream Muslim scholar has condemned modern terrorism — from Al-Azhar to Mecca's Grand Mufti to the Muslim Council of Britain.",
    ],
    citations: [
      { type: "quran", surahAr: "المائدة", surahEn: "Al-Ma'idah", surahNumber: 5, ayah: "32" },
      { type: "hadith", collectionAr: "البخاري", collectionEn: "Sahih al-Bukhari", number: "3166", gradeAr: "صحيح", gradeEn: "Sahih", url: "https://sunnah.com/bukhari:3166" },
    ],
  },
  {
    myth: "The 'sword verse' proves Islam calls for killing all disbelievers.",
    reality: "That verse addresses a specific broken treaty in 7th-century Arabia — and its very next verses order sheltering enemies who seek peace.",
    body: [
      "Read in context (Surah At-Tawbah 9:1-7), the passage describes an active war against Meccans who broke their treaty and attacked Muslim allies.",
      "Verse 9:6 immediately says: 'If any of the polytheists seeks your protection, grant him protection so he may hear the word of God, then take him to a place of safety.'",
      "Cherry-picking a verse without context is a rule-breaking practice condemned by every serious tradition of Qur'anic study.",
    ],
    citations: [
      { type: "quran", surahAr: "التوبة", surahEn: "At-Tawbah", surahNumber: 9, ayah: "6" },
    ],
  },
  {
    myth: "Most terrorists are Muslims.",
    reality: "Europol and FBI data show that most terror attacks in the West are not carried out by Muslims — and the overwhelming majority of Muslims reject terrorism outright.",
    body: [
      "FBI data from 1980-2005 shows only 6% of US terror attacks were by Muslims — the rest by Latino, extreme-left, Jewish, and communist groups.",
      "Europol's annual TE-SAT reports show that most attacks recorded in the EU are separatist, left-wing or right-wing; attacks by self-described jihadists are a minority — though often the deadliest, which Muslim scholars condemn without reservation.",
      "The victims of groups like ISIS are overwhelmingly Muslims themselves — a fact rarely reported.",
    ],
  },
  {
    myth: "Islam has no concept of religious freedom.",
    reality: "'There is no compulsion in religion' is a foundational Qur'anic principle — and history proves it was practiced.",
    body: [
      "Jews expelled from Spain in 1492 found safe haven in Muslim Ottoman lands, keeping their faith for centuries.",
      "Christians in the Levant have lived under Muslim rule since the 7th century — protected communities with their own courts and laws.",
      "The Prophet ﷺ signed the Charter of Medina guaranteeing rights to Jewish and pagan tribes — one of the world's first written pluralistic constitutions.",
    ],
    citations: [
      { type: "quran", surahAr: "البقرة", surahEn: "Al-Baqarah", surahNumber: 2, ayah: "256" },
    ],
  },
];

export const Route = createFileRoute("/en/terrorism-islam")({
  head: () => ({
    meta: [
      { title: "Islam and Terrorism — The Truth | Al-Furqan" },
      { name: "description", content: "Does Islam command violence? A data-driven, source-cited response to the most persistent modern accusation." },
      { property: "og:title", content: "Islam and Terrorism | Al-Furqan" },
      { property: "og:description", content: "Facts, context, and Qur'anic sources." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/en/terrorism-islam" },
    ],
    links: [
      { rel: "canonical", href: "/en/terrorism-islam" },
      { rel: "alternate", hreflang: "ar", href: "/terrorism-islam" },
      { rel: "alternate", hreflang: "en", href: "/en/terrorism-islam" },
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
      eyebrow="ISLAM & TERRORISM"
      title="Islam Is Peace — Not Terror"
      intro="Terrorism has no religion. Here we address the four most repeated claims linking Islam to violence — with data, context, and primary sources."
      blocks={BLOCKS}
    />
  ),
});
