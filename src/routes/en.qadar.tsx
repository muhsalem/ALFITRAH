import { createFileRoute } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";

const BLOCKS: MythBlock[] = [
  {
    myth: "If God knows everything I'll do, I have no real free will.",
    reality: "God's knowledge does not force your choice — it simply knows the choice you will freely make.",
    body: [
      "A teacher who knows a student will pass the exam did not cause the passing — the student still studied and answered by his own effort.",
      "Time is a created thing. God is outside time. His knowledge of your future is like your knowledge of your past — neither compels the actor.",
      "You experience real choice every day: what to eat, whom to marry, whether to pray. That direct experience is the strongest evidence of your freedom.",
    ],
    citations: [
      { type: "quran", surahAr: "الإنسان", surahEn: "Al-Insan", surahNumber: 76, ayah: "3" },
    ],
  },
  {
    myth: "If everything is 'decreed', why should I bother trying?",
    reality: "God decreed the ends AND the means. Your effort is part of the decree — laziness will not bring what work would have.",
    body: [
      "When asked this exact question, the Prophet ﷺ replied: 'Act — for each is facilitated toward what he was created for.' Then he recited: 'As for the one who gives and fears God…' (92:5).",
      "'Tie your camel, then trust God' — the classic Prophetic teaching. Effort is not opposed to trust; it is part of it.",
      "Everything you achieve is decreed through your struggle. Do not use the decree as an excuse — that is a shield of the lazy, not the truthful.",
    ],
    citations: [
      { type: "hadith", collectionAr: "البخاري", collectionEn: "Sahih al-Bukhari", number: "4949", gradeAr: "صحيح", gradeEn: "Sahih", url: "https://sunnah.com/bukhari:4949" },
    ],
  },
  {
    myth: "If God is All-Merciful, why did He decree evil and suffering?",
    reality: "Evil exists as a test — this life is not the final home. God's mercy shows in unlimited paradise for those who pass.",
    body: [
      "The Qur'an describes this life plainly: a temporary test with a final grading — not the destination.",
      "Even in suffering, God rewards patience beyond measure. 'The reward of the patient is without limit' (39:10).",
      "God takes no soul except with a purpose that soul cannot yet see. Trust in His wisdom, not in your limited view of the moment.",
    ],
    citations: [
      { type: "quran", surahAr: "الملك", surahEn: "Al-Mulk", surahNumber: 67, ayah: "2" },
    ],
  },
];

export const Route = createFileRoute("/en/qadar")({
  head: () => ({
    meta: [
      { title: "Divine Decree and Free Will — Al-Qadar | Al-Bayyinah" },
      { name: "description", content: "How does God's knowledge fit with human freedom? The most-asked question in theology, answered clearly." },
      { property: "og:title", content: "Divine Decree | Al-Bayyinah" },
      { property: "og:description", content: "Knowledge does not compel." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/en/qadar" },
    ],
    links: [
      { rel: "canonical", href: "/en/qadar" },
      { rel: "alternate", hreflang: "ar", href: "/qadar" },
      { rel: "alternate", hreflang: "en", href: "/en/qadar" },
    ],
  }),
  component: () => (
    <MythPage
      lang="en"
      eyebrow="DIVINE DECREE"
      title="Al-Qadar — Knowledge Does Not Compel"
      intro="If God knows what I will do, am I truly free? This is one of the most-asked questions in every generation. Here is a clear Islamic answer."
      blocks={BLOCKS}
    />
  ),
});
