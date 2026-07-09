import { createFileRoute } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";

const BLOCKS: MythBlock[] = [
  {
    myth: "The Qur'an is a book of myths that contradicts modern science.",
    reality: "The Qur'an contains dozens of statements about the natural world that only became verifiable in the last century.",
    body: [
      "The Qur'an describes the embryonic stages — a clinging clot (‘alaqah), then a chewed-like lump (mudghah) — matching what electron microscopy showed only in the 20th century.",
      "It speaks of the expanding universe: 'We built the heaven with might, and We are its expander' — a claim Hubble confirmed in 1929.",
      "It distinguishes salt and fresh water meeting without mixing (barrier) — an oceanographic phenomenon documented only recently.",
    ],
    citations: [
      { type: "quran", surahAr: "المؤمنون", surahEn: "Al-Mu'minun", surahNumber: 23, ayah: "12-14" },
      { type: "quran", surahAr: "الذاريات", surahEn: "Adh-Dhariyat", surahNumber: 51, ayah: "47" },
      { type: "quran", surahAr: "الرحمن", surahEn: "Ar-Rahman", surahNumber: 55, ayah: "19-20" },
    ],
  },
  {
    myth: "The Qur'an says the earth is flat.",
    reality: "The Qur'an describes the earth as spread out for living AND as spherical ('yukawwiru') — a word used for wrapping around a ball.",
    body: [
      "'He wraps the night over the day and wraps the day over the night' — a rotational winding that only makes sense on a sphere.",
      "'Spread' (madda / farsh) refers to habitability from a human standpoint, not geometric flatness — a football field is 'spread out' but the earth is not flat under it.",
      "Early Muslim astronomers (al-Biruni, al-Farghani) measured the earth's circumference with striking accuracy centuries before Europe.",
    ],
    citations: [
      { type: "quran", surahAr: "الزمر", surahEn: "Az-Zumar", surahNumber: 39, ayah: "5" },
    ],
  },
  {
    myth: "Miracles violate science, so they cannot happen.",
    reality: "Science describes patterns; it cannot forbid the Author of those patterns from acting outside them.",
    body: [
      "A miracle is a suspension of a normal pattern by the One who created it — not a logical contradiction.",
      "Islam does not ask blind faith in miracles; it asks reflection on the ordered universe as the primary sign.",
      "The Qur'an itself is the standing miracle: an unmatched Arabic text that challenges every generation to produce its equal.",
    ],
    citations: [
      { type: "quran", surahAr: "البقرة", surahEn: "Al-Baqarah", surahNumber: 2, ayah: "23" },
    ],
  },
  {
    myth: "Islam is anti-intellectual.",
    reality: "The first word revealed was 'Read'. Islam built the first research universities and preserved Greek science.",
    body: [
      "Al-Azhar (970 CE), al-Qarawiyyin (859 CE) are the world's oldest continuously operating universities — both Islamic.",
      "Ibn al-Haytham founded the scientific method; al-Khwarizmi gave us algebra; Ibn Sina's Canon was Europe's medical textbook for 600 years.",
      "The Qur'an repeatedly calls to reflect, reason, and observe — the words 'aql (reason), fikr (thought), and 'ilm (knowledge) appear hundreds of times.",
    ],
  },
];

export const Route = createFileRoute("/en/science-quran")({
  head: () => ({
    meta: [
      { title: "Science and the Qur'an — Reason and Revelation | Al-Bayyinah" },
      { name: "description", content: "Does the Qur'an contradict modern science? A calm look at embryology, cosmology, and the Islamic legacy in the sciences." },
      { property: "og:title", content: "Science and the Qur'an | Al-Bayyinah" },
      { property: "og:description", content: "Revelation and reason are not enemies." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/en/science-quran" },
    ],
    links: [
      { rel: "canonical", href: "/en/science-quran" },
      { rel: "alternate", hrefLang: "ar", href: "/science-quran" },
      { rel: "alternate", hrefLang: "en", href: "/en/science-quran" },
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
      eyebrow="SCIENCE & THE QUR'AN"
      title="Revelation and Reason — No Contradiction"
      intro="The Qur'an is not a science textbook, yet centuries before microscopes and telescopes it stated facts we can now verify. Here is a calm look at the most common objections."
      blocks={BLOCKS}
    />
  ),
});
