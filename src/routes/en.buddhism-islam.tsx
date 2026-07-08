import { createFileRoute } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";

const BLOCKS: MythBlock[] = [
  {
    myth: "Buddhism and Islam are completely opposed.",
    reality: "They share a critique of attachment to worldly life and a call to inner purification and compassion — but differ on the ultimate goal.",
    body: [
      "Buddhism seeks liberation from the cycle of suffering (samsara) by extinguishing desire.",
      "Islam agrees that attachment to the world is a cause of misery (\"The life of this world is nothing but the enjoyment of delusion\") — but offers a higher goal: knowing and meeting God.",
      "Suffering is not an enemy to be extinguished but a trial to be met with patience, trust and prayer.",
    ],
    citations: [
      { type: "quran", surahAr: "آل عمران", surahEn: "Aal Imran", surahNumber: 3, ayah: "185" },
    ],
  },
  {
    myth: "Buddhism is enough — why do we need a God at all?",
    reality: "Buddhism addresses suffering, but doesn't answer: where did we come from? Why do we exist? Islam does.",
    body: [
      "The Buddha himself did not explicitly deny a Creator — he remained silent on the great metaphysical questions and focused on practical ethics.",
      "The human being carries an innate question: \"Why?\" Islam answers: \"I did not create jinn and mankind except to worship Me.\"",
      "Without a Creator, morality is relative and purpose is void. With God, morality has a source and life has meaning.",
    ],
    citations: [
      { type: "quran", surahAr: "الذاريات", surahEn: "Adh-Dhariyat", surahNumber: 51, ayah: "56" },
    ],
  },
  {
    myth: "Reincarnation is fairer than Judgment Day.",
    reality: "Reincarnation punishes a soul for wrongs it cannot remember — Islam judges you for what you did consciously and freely.",
    body: [
      "If your soul is placed in another body with no memory, you are not really \"you\" — and punishment is meaningless.",
      "Islam: you are raised with your memory and mind, your deeds are weighed, and you answer for what you chose. That is perfect justice.",
      "\"Whoever does an atom's weight of good will see it; and whoever does an atom's weight of evil will see it.\"",
    ],
    citations: [
      { type: "quran", surahAr: "الزلزلة", surahEn: "Az-Zalzalah", surahNumber: 99, ayah: "7-8" },
    ],
  },
  {
    myth: "Islam is materialistic; Buddhism is spiritual.",
    reality: "Islam is the religion of body and soul together — it neither separates them nor neglects either.",
    body: [
      "Prayer, fasting and remembrance are deep spiritual practices, and authentic Islamic tazkiyah is a school of inner purification.",
      "Yet Islam does not abandon work, marriage and community — it treats them as fields of worship.",
      "The Prophet ﷺ said: \"There is no monasticism in Islam.\" Spirituality is practiced within life, not by withdrawing from it.",
    ],
  },
  {
    myth: "The Buddha's compassion is deeper than Muhammad's ﷺ.",
    reality: "The Prophet ﷺ said: \"None of you truly believes until he loves for his brother what he loves for himself\" — and commanded kindness to animals, neighbors and even enemies.",
    body: [
      "\"The merciful are shown mercy by the Most Merciful. Show mercy to those on earth and He who is in the heavens will show mercy to you.\"",
      "A woman entered Hell over a cat she starved; a prostitute entered Paradise for giving water to a dog. Mercy to animals opens the gates of Paradise.",
      "Mercy in Islam isn't just a feeling — it is a system: charity for the poor, rights for the neighbor, forgiveness for the offender.",
    ],
    citations: [
      { type: "hadith", collectionAr: "البخاري", collectionEn: "Sahih al-Bukhari", number: "13", gradeAr: "صحيح", gradeEn: "Sahih", url: "https://sunnah.com/bukhari:13" },
      { type: "hadith", collectionAr: "الترمذي", collectionEn: "Jami' at-Tirmidhi", number: "1924", gradeAr: "صحيح", gradeEn: "Sahih", url: "https://sunnah.com/tirmidhi:1924" },
    ],
  },
];

export const Route = createFileRoute("/en/buddhism-islam")({
  head: () => ({
    meta: [
      { title: "Islam & Buddhism — Meaning and Purpose | Al-Bayyinah" },
      { name: "description", content: "Islam and Buddhism: where they meet, where they diverge, and why Islam gives life meaning beyond the extinction of desire." },
      { property: "og:title", content: "Islam & Buddhism | Al-Bayyinah" },
      { property: "og:description", content: "Beyond suffering — knowing God." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/en/buddhism-islam" },
    ],
    links: [
      { rel: "canonical", href: "/en/buddhism-islam" },
      { rel: "alternate", hrefLang: "ar", href: "/buddhism-islam" },
      { rel: "alternate", hrefLang: "en", href: "/en/buddhism-islam" },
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
      eyebrow="ISLAM & BUDDHISM"
      title="Islam & Buddhism — A Path to Meaning"
      intro="Buddhism addresses suffering; Islam answers the question of meaning. The two paths meet in inner purification and part ways on the ultimate goal."
      blocks={BLOCKS}
    />
  ),
});
