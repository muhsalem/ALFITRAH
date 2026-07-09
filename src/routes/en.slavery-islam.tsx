import { createFileRoute } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";

const BLOCKS: MythBlock[] = [
  {
    myth: "Islam permitted slavery, so it approves of it.",
    reality: "Islam inherited a global slave-holding world and set the moral direction toward abolition — 1200 years before the West did.",
    body: [
      "The Qur'an legislated no new slavery: it capped the source (only prisoners of just war), commanded kindness, and made freeing a slave the most virtuous act.",
      "Countless expiations for sin required freeing a slave: breaking a fast, breaking an oath, accidental killing — all pushed the slave population down.",
      "The Prophet ﷺ said: 'They are your brothers. Feed them from what you eat, clothe them from what you wear' — impossible in Roman, Greek, or American slavery.",
    ],
    citations: [
      { type: "quran", surahAr: "البلد", surahEn: "Al-Balad", surahNumber: 90, ayah: "12-13" },
      { type: "hadith", collectionAr: "البخاري", collectionEn: "Sahih al-Bukhari", number: "30", gradeAr: "صحيح", gradeEn: "Sahih", url: "https://sunnah.com/bukhari:30" },
    ],
  },
  {
    myth: "The Qur'an should have banned slavery outright.",
    reality: "An overnight ban would have collapsed the economy and thrown former slaves into starvation. Islam chose gradual, structural abolition — the same method Britain used in 1833.",
    body: [
      "Islam's method was regulation → integration → liberation: slaves could marry free women, become scholars, judges, even rulers (Mamluks).",
      "By contrast, the American ban on slavery in 1865 was followed by a century of segregation because society was not prepared. Gradual reform is not weakness — it is wisdom.",
      "Bilal — a former African slave — was named the first Mu'adhin of Islam by the Prophet ﷺ. Race and slave status were erased in a single generation.",
    ],
  },
  {
    myth: "Muslim countries were the last to abolish slavery.",
    reality: "Saudi Arabia abolished slavery in 1962 — but the transatlantic slave trade run by Christian Europe killed 12 million Africans between 1500 and 1866.",
    body: [
      "The scale of European colonial slavery (12M+ transported, millions dead) dwarfs anything in Islamic history and was justified by racial 'science' — Islamic slavery was never racial.",
      "Modern slavery today (40M+ victims globally per ILO) is overwhelmingly in non-Muslim majority countries — mostly forced labor and human trafficking.",
      "Judging Islam by 7th-century norms and modern morals simultaneously is unfair. Compare Islam to its 7th-century contemporaries and it is a moral revolution.",
    ],
  },
];

export const Route = createFileRoute("/en/slavery-islam")({
  head: () => ({
    meta: [
      { title: "Slavery and Islam — An Honest Look | Al-Bayyinah" },
      { name: "description", content: "Did Islam approve of slavery? A calm historical answer with sources and comparison." },
      { property: "og:title", content: "Slavery and Islam | Al-Bayyinah" },
      { property: "og:description", content: "Gradual abolition, 1400 years ago." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/en/slavery-islam" },
    ],
    links: [
      { rel: "canonical", href: "/en/slavery-islam" },
      { rel: "alternate", hrefLang: "ar", href: "/slavery-islam" },
      { rel: "alternate", hrefLang: "en", href: "/en/slavery-islam" },
    ],
  }),
  component: () => (
    <MythPage
      lang="en"
      eyebrow="SLAVERY"
      title="Slavery and Islam — Honestly"
      intro="Slavery existed in every ancient society. What Islam did with it is the real story — and one the modern world rarely tells honestly."
      blocks={BLOCKS}
    />
  ),
});
