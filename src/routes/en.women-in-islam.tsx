import { createFileRoute } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";

const BLOCKS: MythBlock[] = [
  {
    myth: "Islam oppresses women and treats them as inferior to men.",
    reality: "Islam granted women rights of property, inheritance, education, and consent 1400 years before Western law did.",
    body: [
      "Women in Islam keep their own name, wealth, and inheritance — a husband has no claim to any of it.",
      "The Prophet ﷺ said: 'The best of you are those best to their wives, and I am the best to my wives.'",
      "Muslim women could not be married without their consent — a right European women only gained recently.",
    ],
    citations: [
      { type: "quran", surahAr: "النساء", surahEn: "An-Nisa'", surahNumber: 4, ayah: "19" },
      { type: "hadith", collectionAr: "الترمذي", collectionEn: "Jami' at-Tirmidhi", number: "3895", gradeAr: "صحيح", gradeEn: "Sahih", url: "https://sunnah.com/tirmidhi:3895" },
    ],
  },
  {
    myth: "The hijab is oppression forced on women.",
    reality: "Hijab is a personal act of worship and dignity, not a garment of shame — worn by choice, not force.",
    body: [
      "The Qur'an addresses both men and women about modesty — verse 24:30 addresses men first.",
      "Millions of Muslim women in free societies (US, UK, France) actively choose hijab, often against social pressure.",
      "Nuns wear a veil without being called oppressed. The double standard reveals the real prejudice.",
    ],
    citations: [
      { type: "quran", surahAr: "النور", surahEn: "An-Nur", surahNumber: 24, ayah: "30-31" },
    ],
  },
  {
    myth: "A woman's inheritance is half a man's — proving inequality.",
    reality: "The half-share applies in specific inheritance categories where the man has full financial responsibility for her — she keeps her share as pure profit.",
    body: [
      "A brother inherits twice a sister's share BUT must spend on his wife, children, sisters, and mother — she spends on no one.",
      "Islamic inheritance has over 30 different scenarios; in many, women inherit more than men or equally.",
      "The system is not a comment on human worth — it's a distribution matched to financial duties.",
    ],
    citations: [
      { type: "quran", surahAr: "النساء", surahEn: "An-Nisa'", surahNumber: 4, ayah: "11" },
    ],
  },
  {
    myth: "Islam permits domestic violence.",
    reality: "The Prophet ﷺ never once struck a woman, and forbade beating that leaves any mark.",
    body: [
      "The verse cited (4:34) uses 'daraba' — a word with 10+ meanings including 'to separate' and 'to leave' — as a final step after counseling and separation of beds.",
      "Scholars unanimously say it cannot injure, mark, or humiliate — and the Prophet ﷺ called men who beat their wives 'not the best of you'.",
      "Aisha (his wife) said: 'The Prophet never struck a servant nor a woman, nor struck anything with his hand.'",
    ],
    citations: [
      { type: "hadith", collectionAr: "أبو داود", collectionEn: "Sunan Abi Dawud", number: "4786", gradeAr: "صحيح", gradeEn: "Sahih", url: "https://sunnah.com/abudawud:4786" },
    ],
  },
];

export const Route = createFileRoute("/en/women-in-islam")({
  head: () => ({
    meta: [
      { title: "Women in Islam — Rights and Dignity | Al-Bayyinah" },
      { name: "description", content: "Hijab, inheritance, marriage, and violence: the four biggest questions about women in Islam, answered with sources." },
      { property: "og:title", content: "Women in Islam | Al-Bayyinah" },
      { property: "og:description", content: "Rights granted 1400 years ago." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/en/women-in-islam" },
    ],
    links: [
      { rel: "canonical", href: "/en/women-in-islam" },
      { rel: "alternate", hrefLang: "ar", href: "/women-in-islam" },
      { rel: "alternate", hrefLang: "en", href: "/en/women-in-islam" },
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
      eyebrow="WOMEN IN ISLAM"
      title="Dignity, Not Oppression"
      intro="Few subjects are as misrepresented as women in Islam. Here are the four biggest claims — answered with the Qur'an, the Prophet's ﷺ example, and honest history."
      blocks={BLOCKS}
    />
  ),
});
