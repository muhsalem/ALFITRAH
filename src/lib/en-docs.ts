import type { DocSection } from "@/components/site/DocPage";

/**
 * English translations of core Arabic-first pages.
 * One entry per slug; routes under /en/<slug> render these through <DocPage lang="en" />.
 */
export type EnDoc = {
  slug: string;
  eyebrow: string;
  title: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  sections: DocSection[];
};

export const EN_DOCS: Record<string, EnDoc> = {
  about: {
    slug: "about",
    eyebrow: "WHO WE ARE",
    title: "Al-Fitrah — a calm place to discover Islam",
    intro:
      "We are a non-profit da'wah platform that introduces Islam to those exploring it, and walks beside new Muslims in their first steps — sourced from the Qur'an and the authenticated Sunnah, with no pressure and no judgement.",
    metaTitle: "About Al-Fitrah — A Calm Platform to Discover Islam",
    metaDescription:
      "Al-Fitrah is a non-profit platform introducing Islam to seekers and accompanying new Muslims — transparent sourcing, governed AI, privacy-first, no pressure.",
    sections: [
      {
        heading: "What we believe about da'wah",
        body: [
          "Guidance belongs to God alone. Our task is to remove noise, present evidence honestly, and stay available to anyone who wants to talk — not to close a deal.",
          "You will never be rushed, shamed, or offered a gift in exchange for a decision. The gift box, the mentor and the 40-day plan all come after a decision, never as bait for one.",
        ],
      },
      {
        heading: "Our principles",
        list: [
          "No pressure: wisdom and good counsel, never insistence.",
          "Verifiable sources: every verse with its surah and number, every hadith with its narrator, grading and primary collection.",
          "Honest scholarship: where scholars legitimately differ, we say so instead of flattening the picture.",
          "Privacy first: your progress stays on your device by default; a quick-exit button clears the trace instantly.",
          "Governed AI: our assistant discloses it is a machine, never issues fatwas, and refers personal matters to qualified scholars.",
        ],
      },
      {
        heading: "Who is behind Al-Fitrah",
        body: [
          "Al-Fitrah is a waqf — an endowment given for the sake of God. Its founder chose to remain unknown to people and known to God, so we do not publish a name or attribute the platform to any organization.",
          "Anonymity does not replace accountability: every page shows its sources and its review status, so you can judge the content by its evidence rather than by a name.",
        ],
      },
      {
        heading: "Who reviews the content",
        body: [
          "Content includes AI-assisted drafts. Approval is shown only after documented human and scholarly review of the exact published text, with reviewer names, qualification and date. External scholars and organizations are resources, not claimed supervisors or partners.",
          "If you find a mistake, our corrections policy commits us to reviewing every report and publishing a fix or an explanation.",
        ],
      },
      {
        heading: "How we are funded",
        body: [
          "Al-Fitrah is an independent initiative, not a licensed charity. Donations are paused, and will not open until a licensed organisation receives them.",
        ],
      },
    ],
  },

  "faq-non-muslims": {
    slug: "faq-non-muslims",
    eyebrow: "FREQUENTLY ASKED",
    title: "Questions non-Muslims ask most",
    intro:
      "Short, honest answers to the questions we receive most — with sources you can check yourself. Nothing here requires you to agree with anything.",
    metaTitle: "FAQ for Non-Muslims — Honest Answers About Islam",
    metaDescription:
      "Clear, sourced answers to the questions non-Muslims ask most about God, the Qur'an, Prophet Muhammad, sharia, women and the afterlife.",
    sections: [
      {
        heading: "Who is 'Allah'? Is He a different God?",
        body: [
          "'Allah' is simply the Arabic word for God — the one Creator worshipped by Abraham, Moses and Jesus. Arabic-speaking Christians and Jews have used the same word for centuries.",
          "Islam insists on His absolute oneness: no partner, no offspring, no image. 'Say: He is God, the One; God, the Eternal Refuge; He neither begets nor is born; and there is none comparable to Him.' (Qur'an 112:1-4)",
        ],
      },
      {
        heading: "Why believe the Qur'an is not Muhammad's own words?",
        body: [
          "The Prophet was unlettered and lived among a people with no access to the earlier scriptures in detail. The Qur'an challenged the finest Arab orators to produce anything like it, and they did not (Qur'an 17:88).",
          "Its text has been transmitted with remarkable stability from the earliest manuscripts to today — a claim you can test through published manuscript scholarship rather than take on trust.",
        ],
      },
      {
        heading: "What does Islam say about Jesus?",
        body: [
          "Muslims love and honour Jesus (peace be upon him) as one of the greatest prophets, born miraculously to the Virgin Mary, who performed miracles by God's permission. An entire chapter of the Qur'an is named after his mother.",
          "The disagreement is not about his greatness but about his divinity: Islam holds that he was God's servant and messenger, not God incarnate.",
        ],
      },
      {
        heading: "Isn't sharia a system of harsh punishments?",
        body: [
          "Sharia is the whole ethical and legal framework of Islam: prayer, honesty, contracts, family, charity, mercy to animals. Criminal penalties are a small chapter with extremely strict evidentiary conditions that make them very rarely applicable.",
          "What is widely reported in the media is usually the practice of a specific state, not the classical juristic tradition itself.",
        ],
      },
      {
        heading: "How does Islam treat women?",
        body: [
          "Islam grants women independent legal and financial personality: their own property, their own income, the right to consent to marriage, and the right to seek education.",
          "Cultural practices that oppress women exist in Muslim-majority societies as they do elsewhere; Islam is judged by its texts and its jurisprudence, not by every custom that borrows its name.",
        ],
      },
      {
        heading: "What happens after death?",
        body: [
          "Islam teaches resurrection and a just accounting: nothing you did in secret is lost, and nothing done to you unjustly goes unaddressed. God's mercy is described as outweighing His wrath, and sincere repentance erases what came before.",
        ],
      },
      {
        heading: "What if I explore Islam and decide not to convert?",
        body: [
          "Then you leave with better information and our respect. 'There is no compulsion in religion' (Qur'an 2:256) is not a slogan for us — it is the reason this site has no sign-up wall and no follow-up you did not ask for.",
        ],
      },
    ],
  },

  prayer: {
    slug: "prayer",
    eyebrow: "FIRST STEPS",
    title: "How to pray — ablution and the daily prayer",
    intro:
      "A gentle, practical guide for someone praying for the first time. Learn one step at a time; God does not hold you accountable for what you have not yet learned.",
    metaTitle: "How to Pray in Islam — Wudu and Salah Step by Step",
    metaDescription:
      "A beginner-friendly guide to ablution (wudu) and the five daily prayers: the steps, the words, the times, and what to do when you miss one.",
    sections: [
      {
        heading: "1. Ablution (wudu)",
        list: [
          "Intend in your heart to purify yourself, and say 'Bismillah'.",
          "Wash your hands three times, then rinse the mouth and nose three times.",
          "Wash the face three times, then each arm to the elbow three times (right first).",
          "Wipe over the head once, and wipe the ears.",
          "Wash each foot to the ankle three times (right first).",
        ],
        body: [
          "Wudu stays valid until you use the bathroom, pass wind, or fall deeply asleep — then simply repeat it.",
        ],
      },
      {
        heading: "2. The five prayer times",
        list: [
          "Fajr — from dawn until sunrise (2 units).",
          "Dhuhr — after midday (4 units).",
          "Asr — late afternoon (4 units).",
          "Maghrib — just after sunset (3 units).",
          "Isha — night (4 units).",
        ],
        body: [
          "Our prayer-times page calculates these for your city and lets you download a weekly timetable.",
        ],
      },
      {
        heading: "3. One unit (rak'ah), step by step",
        list: [
          "Stand facing the Ka'bah in Mecca and say 'Allahu akbar'.",
          "Recite Al-Fatihah (the opening chapter), then any short passage you know.",
          "Bow, saying 'Subhana rabbiyal-'adhim' three times.",
          "Stand up straight: 'Sami'a Allahu liman hamidah — Rabbana wa lakal-hamd'.",
          "Prostrate, saying 'Subhana rabbiyal-a'la' three times; sit briefly; prostrate again.",
          "Repeat for the required number of units, then sit for the tashahhud and end with 'As-salamu alaykum wa rahmatullah' to the right and the left.",
        ],
      },
      {
        heading: "Starting realistically",
        body: [
          "If five prayers feel impossible today, begin with one — Fajr or Maghrib — and add another when it settles. The Prophet (peace be upon him) said the deeds most beloved to God are the most consistent, even if small.",
          "Recite in Arabic as you learn it, and make your personal supplication in whatever language your heart speaks.",
        ],
      },
    ],
  },

  "quran-first-time": {
    slug: "quran-first-time",
    eyebrow: "READING THE QUR'AN",
    title: "Reading the Qur'an for the first time",
    intro:
      "The Qur'an is not arranged chronologically, so opening page one and reading straight through often confuses newcomers. Here is a kinder route in.",
    metaTitle: "Reading the Qur'an for the First Time — Where to Start",
    metaDescription:
      "A practical starting order for first-time Qur'an readers, how to choose a translation, and how to avoid the most common misreadings.",
    sections: [
      {
        heading: "Where to start",
        list: [
          "Al-Fatihah (1) — the opening; the essence of the whole book in seven verses.",
          "Yusuf (12) — one complete, beautifully told narrative.",
          "Maryam (19) — Mary and Jesus as the Qur'an tells them.",
          "Ar-Rahman (55) — the rhythm and mercy of the text.",
          "Juz 'Amma (78-114) — thirty short chapters on meaning, death and accountability.",
        ],
      },
      {
        heading: "Choosing a translation",
        body: [
          "A translation is an interpretation, not the Qur'an itself. Prefer editions with footnotes and historical context — Abdel Haleem for readable modern English, or the Study Qur'an for depth.",
          "Read at least two translations for any verse that troubles you; much apparent harshness is a translation artefact.",
        ],
      },
      {
        heading: "Avoiding the common misreadings",
        list: [
          "Read whole passages, never half a verse quoted alone.",
          "Check the occasion of revelation — many verses address a specific battle or treaty.",
          "Distinguish a description of what happened from a command for all time.",
          "Ask before concluding: our assistant and our human mentors will show you the classical commentary.",
        ],
      },
      {
        heading: "A pace that lasts",
        body: [
          "Ten minutes a day beats an hour once a month. Keep a note of the verses that move you — our favourites tool saves them to your account across devices.",
        ],
      },
    ],
  },

  "tell-family": {
    slug: "tell-family",
    eyebrow: "AFTER SHAHADA",
    title: "Telling your family you became Muslim",
    intro:
      "There is no religious obligation to announce your faith immediately. God knows your heart. This page helps you choose the right moment and the right words.",
    metaTitle: "How to Tell Your Family You Became Muslim",
    metaDescription:
      "Practical, compassionate guidance on disclosing your conversion to Islam: timing, wording, honouring your parents, and staying safe if you are at risk.",
    sections: [
      {
        heading: "You may wait — and that is not hypocrisy",
        body: [
          "Concealing your faith while you build stability is permitted, and in situations of real danger it is encouraged. Your obligation is to God, not to a public announcement on anyone else's timetable.",
        ],
      },
      {
        heading: "Become the evidence before you become the news",
        body: [
          "The Qur'an commands you to honour your parents even if they follow another religion (31:14-15). Let them meet a calmer, kinder, more reliable version of you first — the conversation then explains something they have already seen.",
        ],
      },
      {
        heading: "Words that tend to land well",
        list: [
          "'I have been searching for a long time, and I have found peace. I want you to hear it from me.'",
          "'This does not change how much I love you or my place in this family.'",
          "'I am not asking you to agree. I am asking you not to lose me over it.'",
          "Answer questions plainly; resist the urge to debate theology in the first conversation.",
        ],
      },
      {
        heading: "If it goes badly",
        body: [
          "Expect grief before acceptance; many families need months, not minutes. Keep visiting, keep calling, keep serving them.",
          "If you face threats, financial cut-off or violence, disclosure can wait indefinitely. Contact us privately and we will connect you with a mentor and, where needed, local support.",
        ],
      },
    ],
  },

  objections: {
    slug: "objections",
    eyebrow: "OBJECTIONS INDEX",
    title: "Every objection, answered in one place",
    intro:
      "Serious questions deserve serious answers. Each entry below links to a full page with sources, counter-arguments and the points where scholars legitimately differ.",
    metaTitle: "Objections to Islam — Index of Answers with Sources",
    metaDescription:
      "An index of the main objections raised against Islam — violence, jihad, women, sharia, slavery, apostasy, science — each answered with primary sources.",
    sections: [
      {
        heading: "God and belief",
        list: [
          "Does God exist? — see /en/atheism-response",
          "Why would God allow suffering and evil?",
          "If God knows everything, am I free? — see /en/qadar",
          "Why does God need worship at all?",
        ],
      },
      {
        heading: "Scripture and authority",
        list: [
          "Is the Qur'an scientifically accurate? — see /en/science-quran",
          "Can hadith be trusted after two centuries? — see /en/hadith-authority",
          "Why does the Qur'an repeat itself?",
          "Violence in earlier scriptures — see /en/old-testament-violence",
        ],
      },
      {
        heading: "Law and society",
        list: [
          "Islam and terrorism — see /en/terrorism-islam",
          "What jihad actually means — see /en/jihad",
          "Myths about sharia — see /en/sharia-myths",
          "Slavery in Islamic history — see /en/slavery-islam",
          "Freedom of belief and apostasy — see /en/apostasy-freedom",
          "Women's rights and status — see /en/women-in-islam",
        ],
      },
      {
        heading: "Other faiths",
        list: [
          "Judaism and Islam — see /en/judaism-islam",
          "Hinduism and Islam — see /en/hinduism-islam",
          "Buddhism and Islam — see /en/buddhism-islam",
        ],
      },
    ],
  },
};

/** Head metadata (meta + canonical + hreflang pair) for an English doc route. */
export function enDocHead(slug: string) {
  const d = EN_DOCS[slug];
  return {
    meta: [
      { title: d.metaTitle },
      { name: "description", content: d.metaDescription },
      { property: "og:title", content: d.metaTitle },
      { property: "og:description", content: d.metaDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `/en/${slug}` },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: d.metaTitle },
      { name: "twitter:description", content: d.metaDescription },
    ],
    links: [
      { rel: "canonical", href: `/en/${slug}` },
      { rel: "alternate", hreflang: "en", href: `/en/${slug}` },
      { rel: "alternate", hreflang: "ar", href: `/${slug}` },
      { rel: "alternate", hreflang: "x-default", href: `/${slug}` },
    ],
  };
}
