import { createFileRoute } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";

const BLOCKS: MythBlock[] = [
  {
    myth: "Jihad means 'holy war' against non-Muslims.",
    reality: "Jihad literally means 'to strive' — the greatest jihad, the Prophet ﷺ said, is against one's own ego.",
    body: [
      "The Arabic root j-h-d means effort. It covers charity, seeking knowledge, honesty at work, and defense against aggression.",
      "The Prophet ﷺ returning from a battle said: 'We have returned from the lesser jihad to the greater jihad — the jihad against the self.'",
      "Islam does not have a word that translates to 'holy war' — the phrase is a European invention from the Crusades.",
    ],
    citations: [
      { type: "quran", surahAr: "العنكبوت", surahEn: "Al-'Ankabut", surahNumber: 29, ayah: "69" },
    ],
  },
  {
    myth: "Military jihad is offensive — an obligation to conquer non-Muslim lands.",
    reality: "Classical Islamic law limits armed jihad to defense against aggression, oppression, or persecution.",
    body: [
      "'Fight in the way of God those who fight you, but do not transgress' — the Qur'an explicitly forbids offensive warfare.",
      "Rules of engagement forbid killing civilians, monks, women, children, and destroying agriculture — pre-dating the Geneva Convention by 1300 years.",
      "Historical Muslim conquests were political expansions like any empire — not forced conversions; large Christian and Jewish populations remained for centuries.",
    ],
    citations: [
      { type: "quran", surahAr: "البقرة", surahEn: "Al-Baqarah", surahNumber: 2, ayah: "190" },
    ],
  },
  {
    myth: "Suicide bombing is a form of jihad rewarded by God.",
    reality: "Suicide is one of the gravest sins in Islam — it disqualifies any act from being called jihad.",
    body: [
      "'Do not kill yourselves — surely God is Merciful to you' (Qur'an 4:29). Whoever kills himself is threatened with eternal Hell.",
      "Killing non-combatants is forbidden regardless of the target. Two forbidden acts cannot combine into a righteous one.",
      "Every major traditional scholar — Sunni and Shia — has ruled suicide bombings absolutely forbidden.",
    ],
    citations: [
      { type: "quran", surahAr: "النساء", surahEn: "An-Nisa'", surahNumber: 4, ayah: "29-30" },
    ],
  },
];

export const Route = createFileRoute("/en/jihad")({
  head: () => ({
    meta: [
      { title: "Jihad — Its Real Meaning | Al-Bayyinah" },
      { name: "description", content: "What jihad actually means in the Qur'an and Sunnah — not what media headlines claim." },
      { property: "og:title", content: "Jihad in Islam | Al-Bayyinah" },
      { property: "og:description", content: "Struggle, not holy war." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/en/jihad" },
    ],
    links: [
      { rel: "canonical", href: "/en/jihad" },
      { rel: "alternate", hrefLang: "ar", href: "/jihad" },
      { rel: "alternate", hrefLang: "en", href: "/en/jihad" },
    ],
  }),
  component: () => (
    <MythPage
      lang="en"
      eyebrow="JIHAD"
      title="What Jihad Really Means"
      intro="The most abused word in modern coverage of Islam. Here is what it actually means — from the Qur'an, the Prophet's ﷺ own words, and 1400 years of scholarship."
      blocks={BLOCKS}
    />
  ),
});
