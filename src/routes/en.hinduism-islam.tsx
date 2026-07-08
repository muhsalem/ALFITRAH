import { createFileRoute } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";

const BLOCKS: MythBlock[] = [
  {
    myth: "Islam and Hinduism have nothing in common.",
    reality: "Many ancient Hindu philosophers called to One formless God — the very heart of Islam.",
    body: [
      "The Upanishads (contemplative Hindu texts) state: \"Ekam Evadvitiyam\" — God is One, without a second.",
      "Islam does not cancel this innate search for truth — it crowns it: the One True God is Allah, unlike anything, uncreated, unimaged.",
      "\"There is nothing like unto Him\" (42:11) is the clearest expression of this meaning.",
    ],
    citations: [
      { type: "quran", surahAr: "الإخلاص", surahEn: "Al-Ikhlas", surahNumber: 112, ayah: "1-4" },
      { type: "quran", surahAr: "الشورى", surahEn: "Ash-Shura", surahNumber: 42, ayah: "11" },
    ],
  },
  {
    myth: "Idols in Hinduism are only symbols — Islam doesn't grasp that.",
    reality: "Islam understands symbolism well — but rejects turning a symbol into a deity that is invoked and offered sacrifices.",
    body: [
      "God says of the pagans of Mecca: \"We worship them only that they may bring us near to God\" — they too treated idols as intermediaries.",
      "Islam holds that worship is directed to the Creator alone, directly — without image, statue or intermediary.",
      "Pure monotheism is clearer, cleaner and closer to the innate human nature than any embodiment.",
    ],
    citations: [
      { type: "quran", surahAr: "الزمر", surahEn: "Az-Zumar", surahNumber: 39, ayah: "3" },
    ],
  },
  {
    myth: "Islam entered India by the sword.",
    reality: "Islam's greatest spread in India came through Sufis and traders, not through armies.",
    body: [
      "When Arab Muslim traders reached the Malabar Coast in the first Islamic century, many Indians embraced Islam voluntarily — no war, no ruler.",
      "Bengal, Kerala and Kashmir converted at the hands of Sufi callers; the Muslims of South India descend largely from these peaceful waves.",
      "Over 200 million Muslims live in the Indian subcontinent today — if it had truly been by the sword, no church or temple would remain.",
    ],
  },
  {
    myth: "Muslims in India are foreign to the civilization.",
    reality: "Islam enriched Indian civilization in architecture, science, literature and music — from the Taj Mahal to Urdu.",
    body: [
      "Urdu itself is the fruit of a meeting between Arabic, Persian and Hindi — and became a language carrying vast heritage.",
      "The Mughals introduced advanced administrative and scientific systems and maintained libraries and observatories.",
      "Al-Isfahani, al-Biruni and Ibn Battuta visited India and carried its sciences to the wider world — civilizational exchange, not invasion.",
    ],
  },
  {
    myth: "Islam declares Hindus disbelievers and condemns them to Hell.",
    reality: "Judgment on individuals belongs to God alone — Islam invites Hindus without hatred or predetermined verdict.",
    body: [
      "The Prophet ﷺ said of those who wounded him at Ta'if: \"Perhaps God will bring forth from their loins those who worship God alone.\"",
      "God says: \"Those who believed, and the Jews, Sabians, Christians, Magians, and the polytheists — God will judge between them on the Day of Resurrection.\"",
      "Our task is to call with wisdom and beautiful preaching — not to pass judgment on hearts.",
    ],
    citations: [
      { type: "quran", surahAr: "الحجّ", surahEn: "Al-Hajj", surahNumber: 22, ayah: "17" },
      { type: "quran", surahAr: "النحل", surahEn: "An-Nahl", surahNumber: 16, ayah: "125" },
    ],
  },
];

export const Route = createFileRoute("/en/hinduism-islam")({
  head: () => ({
    meta: [
      { title: "Islam & Hinduism — The Shared Monotheism | Al-Bayyinah" },
      { name: "description", content: "Bridges of monotheism between Islam and Hinduism, the peaceful history of Islam in India, and answers to modern misconceptions." },
      { property: "og:title", content: "Islam & Hinduism | Al-Bayyinah" },
      { property: "og:description", content: "Pure monotheism — the greatest bridge." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/en/hinduism-islam" },
    ],
    links: [
      { rel: "canonical", href: "/en/hinduism-islam" },
      { rel: "alternate", hrefLang: "ar", href: "/hinduism-islam" },
      { rel: "alternate", hrefLang: "en", href: "/en/hinduism-islam" },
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
      eyebrow="ISLAM & HINDUISM"
      title="Islam & Hinduism — A Search for the One"
      intro="In the deepest Hindu texts is a call to One formless God. Islam answers that call in its purest form: there is no god but Allah."
      blocks={BLOCKS}
    />
  ),
});
