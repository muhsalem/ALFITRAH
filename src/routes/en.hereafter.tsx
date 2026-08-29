import { createFileRoute } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";

const BLOCKS: MythBlock[] = [
  {
    myth: "Death is the end — there is nothing after.",
    reality: "The Qur'an teaches that this life is a short test, and true life begins after death.",
    body: [
      "If death were truly the end, oppressors who died in peace would escape justice forever — and victims would never receive it.",
      "The Prophet ﷺ said: 'This world is a prison for the believer and a paradise for the disbeliever' — the real weighing comes after.",
      "Belief in the Hereafter is the moral compass that makes every hidden act meaningful — no camera or law can watch you the way God does.",
    ],
    citations: [
      { type: "quran", surahAr: "الملك", surahEn: "Al-Mulk", surahNumber: 67, ayah: "2" },
    ],
  },
  {
    myth: "Heaven and Hell are metaphors, not real places.",
    reality: "The Qur'an describes them with precise physical and sensory detail — as real as the world you live in now.",
    body: [
      "Paradise: rivers of milk and honey, gardens beneath which rivers flow, gatherings with the prophets, and — greatest of all — seeing the Face of God.",
      "Hell: a real fire whose fuel is people and stones, prepared for those who rejected the message after it reached them clearly.",
      "Islam does not teach eternal Hell for a good person of another faith who never truly heard the message — God's justice is absolute.",
    ],
    citations: [
      { type: "quran", surahAr: "الرحمن", surahEn: "Ar-Rahman", surahNumber: 55, ayah: "46-77" },
    ],
  },
  {
    myth: "A merciful God would not send anyone to Hell.",
    reality: "God's mercy is precisely why Hell exists — to give victims of injustice their rights and to honor human freedom.",
    body: [
      "Without Hell, a mass murderer who dies peacefully has the same fate as his victims. That is not mercy — that is moral chaos.",
      "God warns clearly, gives long lives to repent, sends messengers, and even in the final moment accepts sincere repentance.",
      "The Prophet ﷺ said: 'God has divided mercy into 100 parts. He kept 99 with Himself, and sent 1 to earth — with it creatures show compassion to each other.'",
    ],
    citations: [
      { type: "hadith", collectionAr: "البخاري", collectionEn: "Sahih al-Bukhari", number: "6469", gradeAr: "صحيح", gradeEn: "Sahih", url: "https://sunnah.com/bukhari:6469" },
    ],
  },
  {
    myth: "The Day of Judgment is a scary myth to control people.",
    reality: "It is the great equalizer where every atom of good and evil is weighed with perfect justice.",
    body: [
      "'Whoever does an atom's weight of good will see it, and whoever does an atom's weight of evil will see it' — no injustice, no favoritism.",
      "The dead child, the beaten prisoner, the wronged wife — all receive full justice on that day. That is the guarantee no earthly court can give.",
      "For the believer, Judgment Day is the day of vindication, not fear — a day when God's mercy overwhelms His wrath.",
    ],
    citations: [
      { type: "quran", surahAr: "الزلزلة", surahEn: "Az-Zalzalah", surahNumber: 99, ayah: "7-8" },
    ],
  },
];

export const Route = createFileRoute("/en/hereafter")({
  head: () => ({
    meta: [
      { title: "The Hereafter — Life After Death | Al-Bayyinah" },
      { name: "description", content: "Heaven, Hell, and the Day of Judgment — what Islam actually teaches about life after death." },
      { property: "og:title", content: "The Hereafter | Al-Bayyinah" },
      { property: "og:description", content: "Justice guaranteed." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/en/hereafter" },
    ],
    links: [
      { rel: "canonical", href: "/en/hereafter" },
      { rel: "alternate", hreflang: "ar", href: "/hereafter" },
      { rel: "alternate", hreflang: "en", href: "/en/hereafter" },
    ],
  }),
  component: () => (
    <MythPage
      lang="en"
      eyebrow="THE HEREAFTER"
      title="Life After Death — Justice Guaranteed"
      intro="Every soul will taste death. What comes next is the true measure of every life lived. Here is what Islam teaches — with mercy and justice at its heart."
      blocks={BLOCKS}
    />
  ),
});
