import { createFileRoute } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";

const BLOCKS: MythBlock[] = [
  {
    myth: "Islam kills anyone who leaves it.",
    reality: "The Qur'an declares clearly: 'There is no compulsion in religion.' Faith without free choice is not faith.",
    body: [
      "The Qur'an mentions people leaving Islam without prescribing any earthly punishment — only warning of accountability before God.",
      "'Say: the truth is from your Lord — whoever wills may believe, and whoever wills may disbelieve' (18:29). Freedom is embedded in the message itself.",
      "God does not need forced worshippers. Coerced faith is empty, and God rejects empty acts.",
    ],
    citations: [
      { type: "quran", surahAr: "البقرة", surahEn: "Al-Baqarah", surahNumber: 2, ayah: "256" },
      { type: "quran", surahAr: "الكهف", surahEn: "Al-Kahf", surahNumber: 18, ayah: "29" },
    ],
  },
  {
    myth: "But there's a hadith that says 'kill whoever changes his religion'.",
    reality: "That hadith addressed public treason during active warfare — not personal belief. Classical scholars debated it extensively; many restricted it to political rebellion.",
    body: [
      "In 7th-century Arabia, declaring apostasy publicly meant defecting to the enemy at war — a wartime treason offense, not a spiritual crime.",
      "Historical practice: many left Islam under early caliphs without punishment. The famous cases involved armed rebellion, not private disbelief.",
      "Modern scholars (Al-Azhar Grand Mufti Ali Gomaa, Yusuf al-Qaradawi, Taha Jabir Al-Alwani) have ruled that private apostasy has no earthly punishment.",
    ],
  },
  {
    myth: "Muslim-majority countries jail or kill apostates today.",
    reality: "The tiny number of countries with apostasy laws are the exception, not the rule — and they violate Qur'anic freedom of faith.",
    body: [
      "Most of the 50+ Muslim-majority countries have no criminal punishment for apostasy — millions leave Islam quietly every year.",
      "Where such laws exist, they are political tools inherited from colonial legal codes or authoritarian regimes — not authentic Islamic law.",
      "A law contradicting the clear text of the Qur'an ('no compulsion in religion') is not Islamic — regardless of who calls it so.",
    ],
  },
  {
    myth: "If you can freely leave, why do people convert to Islam despite family pressure?",
    reality: "Because the message is compelling enough to overcome fear. Islam is the world's fastest-growing religion — most converts are choosing it, not fleeing to it.",
    body: [
      "Millions of Westerners convert every year — women more than men — precisely because they find the message truthful.",
      "Almost every convert to Islam faced social cost from their family. That they chose it anyway is evidence, not weakness.",
      "God tests every believer. The path of faith is never the easy path — it is the true one.",
    ],
  },
];

export const Route = createFileRoute("/en/apostasy-freedom")({
  head: () => ({
    meta: [
      { title: "Freedom of Faith in Islam | Al-Bayyinah" },
      { name: "description", content: "Can a Muslim leave Islam? The Qur'anic answer on freedom of belief — with sources and historical context." },
      { property: "og:title", content: "Freedom of Faith | Al-Bayyinah" },
      { property: "og:description", content: "No compulsion in religion." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/en/apostasy-freedom" },
    ],
    links: [
      { rel: "canonical", href: "/en/apostasy-freedom" },
      { rel: "alternate", hreflang: "ar", href: "/apostasy-freedom" },
      { rel: "alternate", hreflang: "en", href: "/en/apostasy-freedom" },
    ],
  }),
  component: () => (
    <MythPage
      lang="en"
      eyebrow="FREEDOM OF FAITH"
      title="Can a Muslim Leave Islam?"
      intro="Few myths about Islam are as damaging as the 'apostasy law' myth. Here is what the Qur'an actually says — and how honest scholarship reads the disputed evidence."
      blocks={BLOCKS}
    />
  ),
});
