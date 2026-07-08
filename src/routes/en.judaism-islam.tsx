import { createFileRoute } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";

const BLOCKS: MythBlock[] = [
  {
    myth: "Islam is a religion hostile to Jews.",
    reality: "Islam honors the Prophets of the Children of Israel, respects the People of the Book, and distinguishes between political conflict and revealed religion.",
    body: [
      "The Qur'an mentions Moses (peace be upon him) more than 130 times with reverence, and praises the believers among the Children of Israel who followed their Prophets.",
      "The verse \"You will find the most hostile of people toward the believers are the Jews and the polytheists\" describes a specific historical group who fought the Prophet ﷺ — not an eternal ruling on every Jew.",
      "The Prophet ﷺ stood up for a Jewish funeral out of respect for human dignity, ate their food, and dealt with them justly in Medina.",
    ],
    citations: [
      { type: "quran", surahAr: "المائدة", surahEn: "Al-Ma'idah", surahNumber: 5, ayah: "82" },
      { type: "hadith", collectionAr: "البخاري", collectionEn: "Sahih al-Bukhari", number: "1312", gradeAr: "صحيح", gradeEn: "Sahih", url: "https://sunnah.com/bukhari:1312" },
    ],
  },
  {
    myth: "Islam denies the Torah and the Prophets.",
    reality: "Belief in the original Torah, in Moses and all the Prophets of Israel, is a pillar of Islamic faith.",
    body: [
      "A Muslim's faith is invalid if they reject Moses, David, Solomon or any Prophet of God.",
      "God says: \"Say, we believe in God and in what was revealed to us, to Abraham, Ishmael, Isaac, Jacob, the Tribes, and in what was given to Moses and Jesus… we make no distinction among them.\"",
      "Islam considers the Torah a divine book revealed to Moses, while holding — as many Jewish and Christian textual critics themselves acknowledge — that human alterations entered the transmitted text over the centuries.",
    ],
    citations: [
      { type: "quran", surahAr: "البقرة", surahEn: "Al-Baqarah", surahNumber: 2, ayah: "136" },
    ],
  },
  {
    myth: "Muslims and Jews can never live in peace.",
    reality: "History records centuries of coexistence under Islamic rule — from Andalusia to Baghdad to Cairo.",
    body: [
      "While Europe expelled and burned Jews in the Inquisition, the Ottoman State opened its doors to Jews expelled from Spain in 1492 and settled them in safety.",
      "Maimonides — the greatest Jewish philosopher — wrote his works in Arabic under the protection of Salahuddin al-Ayyubi.",
      "The current conflict in Palestine is a political dispute over occupied land, not a religious war against Judaism as a faith.",
    ],
  },
  {
    myth: "Islamic monotheism was stolen from Judaism.",
    reality: "Monotheism is neither a Jewish nor an Islamic invention — it is the religion of every Prophet since Adam.",
    body: [
      "Islam holds that Abraham, Moses, Jesus and Muhammad all came with one message: there is no god but the One God.",
      "The difference: Judaism was directed to the Children of Israel, while Islam is a universal message to all humanity — \"We sent you only as a mercy to the worlds.\"",
      "The Shema (Deut. 6:4) — \"Hear O Israel, the Lord our God, the Lord is One\" — is the very heart of what a Muslim testifies in the Shahada.",
    ],
    citations: [
      { type: "quran", surahAr: "الأنبياء", surahEn: "Al-Anbiya", surahNumber: 21, ayah: "107" },
    ],
  },
  {
    myth: "There is no bridge for dialogue between the two religions.",
    reality: "The bridges exist: monotheism, honoring the Prophets, purity laws, prohibition of pork and blood, fasting, charity, circumcision.",
    body: [
      "A Muslim reading Exodus finds a clear echo of Islamic belief: one God, moral commandments, and slaves freed through a Prophet.",
      "A Jew reading Surah Yusuf finds a parallel narrative to Genesis — with sharper moral focus.",
      "Honest dialogue begins from these shared foundations, not from inflating political disputes.",
    ],
  },
];

export const Route = createFileRoute("/en/judaism-islam")({
  head: () => ({
    meta: [
      { title: "Islam & Judaism — Bridges and Truths | Al-Bayyinah" },
      { name: "description", content: "Islam's relationship with Judaism: honoring Moses and the Torah, a history of coexistence, and answers to modern misconceptions." },
      { property: "og:title", content: "Islam & Judaism | Al-Bayyinah" },
      { property: "og:description", content: "Bridges between the two monotheisms — not endless conflict." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/en/judaism-islam" },
    ],
    links: [
      { rel: "canonical", href: "/en/judaism-islam" },
      { rel: "alternate", hrefLang: "ar", href: "/judaism-islam" },
      { rel: "alternate", hrefLang: "en", href: "/en/judaism-islam" },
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
      eyebrow="ISLAM & JUDAISM"
      title="Islam & Judaism — Bridges, Not Walls"
      intro="Islam and Judaism share monotheism and reverence for the Prophets. Here we separate religion from politics and present the facts from their sources."
      blocks={BLOCKS}
    />
  ),
});
