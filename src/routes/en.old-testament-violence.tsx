import { createFileRoute } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";

const BLOCKS: MythBlock[] = [
  {
    myth: "The Qur'an is more violent than the Bible.",
    reality: "The opposite is true — Old Testament texts are more explicit and severe in commands of killing and total annihilation.",
    body: [
      "Deuteronomy 20:16–17: \"But of the cities of these peoples… you shall let nothing that breathes remain alive, but you shall utterly destroy them… as the Lord your God has commanded you.\"",
      "1 Samuel 15:3: \"Now go and attack Amalek… kill man and woman, infant and nursing child, ox and sheep, camel and donkey.\"",
      "The Qur'an fights those who fight it and commands justice with those who are peaceful: \"God does not forbid you from those who do not fight you… to deal justly and kindly with them.\"",
    ],
    citations: [
      { type: "quran", surahAr: "الممتحنة", surahEn: "Al-Mumtahanah", surahNumber: 60, ayah: "8" },
    ],
  },
  {
    myth: "Muslims kill women and children based on the Qur'an.",
    reality: "The Prophet ﷺ explicitly forbade killing women and children, even in war.",
    body: [
      "Seeing a slain woman, the Prophet ﷺ said: \"This one was not fighting!\" and then forbade the killing of women and children.",
      "Abu Bakr instructed his army: \"Do not kill a child, a woman or an old man; do not uproot or burn palm trees, do not cut down a fruit-bearing tree.\"",
      "Compare with the Old Testament commands to annihilate the inhabitants of Jericho entirely — the texts speak for themselves to anyone who reads fairly.",
    ],
    citations: [
      { type: "hadith", collectionAr: "أبو داود", collectionEn: "Sunan Abi Dawud", number: "2669", gradeAr: "صحيح", gradeEn: "Sahih", url: "https://sunnah.com/abudawud:2669" },
    ],
  },
  {
    myth: "\"Kill them wherever you find them\" proves the Qur'an is savage.",
    reality: "The verse was revealed in a specific war against those who broke their treaty and attacked the Muslims — not as a general ruling.",
    body: [
      "Read the verse in context: \"And kill them wherever you find them and expel them from where they expelled you\" — meeting aggression with proportional response.",
      "The very next verse: \"But if they cease, then God is Forgiving and Merciful\" — the war ends the moment aggression stops.",
      "This is the logic of any state of law: you fight those who fight you, and stop when they stop. Islam adds: with justice and mercy.",
    ],
    citations: [
      { type: "quran", surahAr: "البقرة", surahEn: "Al-Baqarah", surahNumber: 2, ayah: "191-192" },
    ],
  },
  {
    myth: "The comparison is unfair — Judaism and Christianity have moved beyond violent texts.",
    reality: "Islam also set laws of war 14 centuries ago that the Geneva Conventions only reached in the 20th century.",
    body: [
      "What isn't currently applied doesn't mean it isn't in the text. The violent Old Testament passages remain scripture for Jews and Christians.",
      "In Islam, the text itself limits violence: justice, protection of non-combatants, no cutting of trees, inviolability of houses of worship.",
      "The problem isn't the Qur'an — it's those who tear verses from context to serve a political agenda.",
    ],
  },
  {
    myth: "There's no bridge for dialogue: the Qur'an calls to killing and the Bible calls to peace.",
    reality: "Both books contain war texts and peace texts — the difference lies in historical context and method of application.",
    body: [
      "Jesus said: \"I did not come to bring peace, but a sword\" (Matt. 10:34) — yet no one calls this a summons to terrorism.",
      "The Qur'an said: \"Repel evil with what is better; then he between whom and you was enmity will become as though a devoted friend\" — often ignored.",
      "Honest dialogue reads the full texts, not selective clippings meant to distort.",
    ],
    citations: [
      { type: "quran", surahAr: "فصّلت", surahEn: "Fussilat", surahNumber: 41, ayah: "34" },
    ],
  },
];

export const Route = createFileRoute("/en/old-testament-violence")({
  head: () => ({
    meta: [
      { title: "Violence in the Old Testament and the Qur'an — A Fair Comparison | Al-Bayyinah" },
      { name: "description", content: "A fair comparison between violence texts in the Old Testament and the Qur'an — numbers, contexts, and the rulings of the Prophet ﷺ." },
      { property: "og:title", content: "OT vs Qur'an on Violence | Al-Bayyinah" },
      { property: "og:description", content: "An honest reading of war texts in both books." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/en/old-testament-violence" },
    ],
    links: [
      { rel: "canonical", href: "/en/old-testament-violence" },
      { rel: "alternate", hreflang: "ar", href: "/old-testament-violence" },
      { rel: "alternate", hreflang: "en", href: "/en/old-testament-violence" },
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
      eyebrow="COMPARATIVE VIOLENCE"
      title="Violence in the Old Testament and the Qur'an — A Fair Comparison"
      intro="The Qur'an has been unjustly accused of violence. Here is a comparison by the numbers, contexts and constraints of both texts — with no condescension or distortion."
      blocks={BLOCKS}
    />
  ),
});
