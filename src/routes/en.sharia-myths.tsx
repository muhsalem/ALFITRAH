import { createFileRoute } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";

const BLOCKS: MythBlock[] = [
  {
    myth: "Sharia is a brutal legal code of amputations and stonings.",
    reality: "Sharia is a whole way of life — 95% is personal worship, ethics, family, and finance. Criminal penalties are a tiny fraction, hedged by extreme evidence requirements.",
    body: [
      "Sharia (literally 'a path to water') covers prayer, fasting, charity, business ethics, family law, dietary rules — the criminal code is one small chapter.",
      "The evidence bar for physical punishments is so high (four adult witnesses to the act itself, for zina) that they were almost never applied historically — they exist mainly as a deterrent.",
      "Umar ibn al-Khattab suspended the hand-cutting punishment during a year of famine. The law is guided by wisdom and context, not blind literalism.",
    ],
    citations: [
      { type: "quran", surahAr: "الجاثية", surahEn: "Al-Jathiyah", surahNumber: 45, ayah: "18" },
    ],
  },
  {
    myth: "Sharia is being 'imposed' on Western countries.",
    reality: "No mainstream Muslim organization anywhere calls for imposing Islamic criminal law on non-Muslims. Sharia is personal for Muslims and does not bind others.",
    body: [
      "Muslims practicing prayer, fasting, halal food, and modest dress are 'living by sharia' — none of which affects anyone else.",
      "Halal food certification and Islamic finance are the same category as kosher food and ethical finance — normal religious accommodation, not 'taking over'.",
      "In every Western country, Muslims are a small minority who cannot 'impose' anything even if they wanted to — which they overwhelmingly do not.",
    ],
  },
  {
    myth: "Sharia contradicts human rights.",
    reality: "Sharia established human rights — dignity of life, property, faith, family, and intellect — as its very purpose (maqasid).",
    body: [
      "The five higher objectives of sharia (maqasid al-shari'ah) are protecting: life, faith, intellect, lineage, and property. Any ruling must serve them.",
      "The Cairo Declaration of Human Rights (1990) codified these — signed by 45 Muslim states — showing sharia and rights are compatible when both are understood.",
      "Historical Muslim societies gave non-Muslims rights (own courts, own faith, own leadership) unheard of in medieval Europe.",
    ],
  },
];

export const Route = createFileRoute("/en/sharia-myths")({
  head: () => ({
    meta: [
      { title: "Sharia — Myths and Reality | Al-Bayyinah" },
      { name: "description", content: "What sharia actually is, what it covers, and why the media picture is wrong." },
      { property: "og:title", content: "Sharia Myths | Al-Bayyinah" },
      { property: "og:description", content: "Beyond the headlines." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/en/sharia-myths" },
    ],
    links: [
      { rel: "canonical", href: "/en/sharia-myths" },
      { rel: "alternate", hrefLang: "ar", href: "/sharia-myths" },
      { rel: "alternate", hrefLang: "en", href: "/en/sharia-myths" },
    ],
  }),
  component: () => (
    <MythPage
      lang="en"
      eyebrow="SHARIA"
      title="Sharia — Beyond the Myths"
      intro="Sharia is one of the most feared and least understood words in the West. Here is what it actually is, and what it isn't."
      blocks={BLOCKS}
    />
  ),
});
