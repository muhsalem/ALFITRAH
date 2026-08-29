import { createFileRoute } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";

const BLOCKS: MythBlock[] = [
  {
    myth: "Muslims should follow the Qur'an only — the hadith are unreliable additions.",
    reality: "The Qur'an itself commands obedience to the Prophet ﷺ over 50 times. Rejecting his authority is rejecting the Qur'an.",
    body: [
      "'Whoever obeys the Messenger has obeyed God' (4:80). The command is direct and repeated throughout the Qur'an.",
      "The Qur'an commands prayer but does not explain how many rak'ahs — only the hadith does. Rejecting hadith would leave Islam unpractical.",
      "The 'Qur'an-only' position first appeared in modern colonial times, not in 1400 years of scholarship — a sign it is a novel innovation.",
    ],
    citations: [
      { type: "quran", surahAr: "النساء", surahEn: "An-Nisa'", surahNumber: 4, ayah: "80" },
      { type: "quran", surahAr: "الحشر", surahEn: "Al-Hashr", surahNumber: 59, ayah: "7" },
    ],
  },
  {
    myth: "Hadith were collected 200 years after the Prophet ﷺ — how could they be reliable?",
    reality: "Hadith transmission began the moment the Prophet ﷺ spoke — his companions memorized and recorded from day one.",
    body: [
      "The Prophet's companions wrote hadith in personal collections during his lifetime — like the Sahifah of Hammam ibn Munabbih.",
      "The 200-year timeline refers to the great canonical compilations (Bukhari, Muslim) that gathered and graded pre-existing chains — not to when the reports first existed.",
      "The Muslim science of hadith criticism (ilm ar-rijal) traced every narrator's biography, reliability, and connection — a level of rigor unmatched by any ancient tradition.",
    ],
  },
  {
    myth: "The 'science of hadith' is a Muslim invention that Muslims mark their own homework.",
    reality: "Non-Muslim historians (Motzki, Brown, Melchert) have independently studied the Muslim hadith method and consistently found it more rigorous than the criticism of the Bible or Greco-Roman texts.",
    body: [
      "Scholars rejected reports even from their own teachers when the chain was weak — Imam Muslim rejected many of his own teacher Bukhari's narrators for stricter standards.",
      "Jonathan Brown (Georgetown) writes: 'The Muslim critical tradition is one of the most sophisticated in world history.'",
      "A weak hadith is not hidden — it is publicly labeled and preserved so scholars can study why it was weakened.",
    ],
  },
  {
    myth: "Some hadith contradict the Qur'an or seem irrational — proof the whole corpus is unreliable.",
    reality: "Contradictions to the Qur'an are the primary test scholars use to REJECT a hadith. Anything contradicting the Qur'an is by definition not authentic.",
    body: [
      "Weak and fabricated hadith exist — the science exists precisely to filter them out, not to hide them.",
      "The authentic collections (Bukhari, Muslim) are not immune from later scholars questioning individual narrations. Islamic scholarship is a living tradition, not a closed book.",
      "The confusion often comes from citing random websites rather than scholarly editions. Consult a qualified scholar — do not trust random search results.",
    ],
  },
];

export const Route = createFileRoute("/en/hadith-authority")({
  head: () => ({
    meta: [
      { title: "The Authority of the Sunnah | Al-Bayyinah" },
      { name: "description", content: "Why the hadith are essential, how they were preserved, and why the 'Qur'an-only' movement is a modern deviation." },
      { property: "og:title", content: "Authority of the Sunnah | Al-Bayyinah" },
      { property: "og:description", content: "The Prophet's words are law." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/en/hadith-authority" },
    ],
    links: [
      { rel: "canonical", href: "/en/hadith-authority" },
      { rel: "alternate", hreflang: "ar", href: "/hadith-authority" },
      { rel: "alternate", hreflang: "en", href: "/en/hadith-authority" },
    ],
  }),
  component: () => (
    <MythPage
      lang="en"
      eyebrow="THE SUNNAH"
      title="Why the Hadith Matter"
      intro="The Prophet ﷺ is not a footnote to the Qur'an — he is its living interpretation. Here is why his authenticated words are Islamic law."
      blocks={BLOCKS}
    />
  ),
});
