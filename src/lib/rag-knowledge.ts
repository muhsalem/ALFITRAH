// Lightweight, curated knowledge base for grounding the Al-Furqan assistant.
// Each entry has keywords (Arabic + English) and a vetted citation snippet
// from Qur'an/Sunnah and mainstream Sunni scholarship. The chat API
// matches the user's latest message and injects matching snippets into the
// system prompt so answers stay grounded in primary sources.

export type RagEntry = {
  id: string;
  keywords: string[];
  snippet: string;
};

export const RAG_ENTRIES: RagEntry[] = [
  {
    id: "quran-preservation",
    keywords: [
      "تحريف", "محرف", "حفظ القرآن", "تبديل",
      "preserved", "preservation", "corrupt", "changed", "altered", "tahreef",
    ],
    snippet:
      "Qur'an preservation: Allah promised preservation in Qur'an 15:9 — \"Indeed, it is We who sent down the Reminder, and indeed, We will be its guardian.\" The textual history (Uthmanic codification, Sanaa & Birmingham manuscripts dated to the 1st Hijri century) matches today's mushaf.",
  },
  {
    id: "polygamy",
    keywords: [
      "تعدد", "زوجات", "أربع نساء",
      "polygamy", "polygyny", "four wives", "multiple wives",
    ],
    snippet:
      "Polygyny (Qur'an 4:3): permitted up to four, conditional on perfect justice — \"but if you fear that you shall not be able to deal justly (with them), then only one.\" Default in Islam is monogamy; polygyny is a regulated exception (war widows, orphans, social need), not a recommendation.",
  },
  {
    id: "jesus",
    keywords: [
      "عيسى", "المسيح", "ابن الله", "ثالوث",
      "jesus", "christ", "trinity", "son of god", "messiah", "crucifixion",
    ],
    snippet:
      "Jesus (Isa عليه السلام) in Islam: a mighty prophet and messenger, born of the Virgin Mary by a miracle (Qur'an 3:45–47, 19:16–35), the Messiah, raised alive to Allah (Qur'an 4:157–158), and will return before the Day of Judgment. Not divine, not crucified. Allah is One — Qur'an 112 (Al-Ikhlas) and 5:73 reject the Trinity.",
  },
  {
    id: "women",
    keywords: [
      "المرأة", "النساء", "حقوق المرأة", "ميراث المرأة", "الحجاب",
      "women", "woman", "hijab", "rights", "inheritance", "feminism",
    ],
    snippet:
      "Women in Islam: full spiritual equality (Qur'an 33:35, 4:124). Property rights, consent in marriage, and the right to seek divorce were established 1400+ years ago. Differing inheritance shares (Qur'an 4:11) pair with men's financial obligations (mahr, nafaqah). The Prophet ﷺ said: \"The best of you are those best to their women\" (Tirmidhi 3895, sahih).",
  },
  {
    id: "jihad",
    keywords: [
      "جهاد", "إرهاب", "قتال", "سيف",
      "jihad", "terrorism", "violence", "sword", "war",
    ],
    snippet:
      "Jihad literally = striving. Striving against one's own ego is among its greatest forms: \"The mujahid is the one who strives against himself in obedience to Allah\" (Tirmidhi 1621, Ahmad; sahih per al-Albani). Do NOT cite \"we returned from the lesser jihad to the greater jihad\" as a hadith — hadith scholars graded it weak/unfounded. Armed jihad is defensive, regulated, declared by a legitimate authority, forbids killing non-combatants — women, children, elderly, monks, even cutting trees (Bukhari & Muslim; Abu Bakr's instructions to his commanders, reported in Malik's Muwatta). Qur'an 5:32: killing one innocent soul is as killing all humanity.",
  },
  {
    id: "shahada",
    keywords: [
      "شهادة", "أسلم", "كيف أسلم", "نطق الشهادة",
      "shahada", "convert", "how to become muslim", "testimony",
    ],
    snippet:
      "Shahada: \"Ash-hadu an la ilaha illa Allah, wa ash-hadu anna Muhammadan rasul Allah\" — \"I bear witness there is no god but Allah, and Muhammad is His messenger.\" Sincere utterance, with belief, enters one into Islam. The Prophet ﷺ: \"Islam wipes out what came before it\" (Sahih Muslim 121).",
  },
  {
    id: "reason",
    keywords: [
      "عقل", "علم", "تفكير",
      "reason", "science", "rationality", "logic", "evidence", "proof",
    ],
    snippet:
      "Islam and reason: the Qur'an commands reflection over 750 times (e.g. 2:164, 3:190–191, 88:17–20). Knowledge is the first command revealed: \"Read!\" (Qur'an 96:1). The Prophet ﷺ said: \"Seeking knowledge is an obligation upon every Muslim\" (Ibn Majah 224, sahih).",
  },
  {
    id: "salvation",
    keywords: [
      "نجاة", "الجنة", "ذنوب", "غفران",
      "salvation", "heaven", "paradise", "hell", "sin", "forgiveness", "afterlife",
    ],
    snippet:
      "Salvation in Islam: by Allah's mercy combined with sincere faith and righteous deeds (Qur'an 103:1–3). No original sin (Qur'an 35:18). Allah's mercy: \"Say: O My servants who have transgressed against themselves, do not despair of the mercy of Allah. Indeed, Allah forgives all sins\" (Qur'an 39:53).",
  },
  {
    id: "prophet-muhammad",
    keywords: [
      "محمد", "النبي", "الرسول",
      "muhammad", "prophet", "messenger", "seal of prophets",
    ],
    snippet:
      "Muhammad ﷺ: final prophet (Qur'an 33:40), foretold in earlier scriptures (Qur'an 7:157, Deuteronomy 18:18, John 14:16). Known before prophethood as al-Amin (the trustworthy). Unlettered (Qur'an 7:157, 29:48). His character is described in Qur'an 68:4 — \"Indeed you are upon a great moral character.\"",
  },
  {
    id: "fasting-prayer",
    keywords: [
      "صلاة", "صوم", "رمضان", "زكاة",
      "prayer", "salah", "fasting", "ramadan", "zakat", "hajj", "pillars",
    ],
    snippet:
      "Five pillars (Bukhari 8, Muslim 16): Shahada, Salah (5 daily prayers), Zakat (2.5% on wealth above nisab held a lunar year), Sawm (fasting Ramadan), Hajj (pilgrimage once if able). Salah times — fajr, dhuhr, asr, maghrib, isha — Qur'an 11:114, 17:78.",
  },
];

export function selectRagContext(userText: string, max = 3): string {
  const lower = userText.toLowerCase();
  const matches = RAG_ENTRIES.filter((e) =>
    e.keywords.some((k) => lower.includes(k.toLowerCase())),
  ).slice(0, max);
  if (matches.length === 0) return "";
  return (
    "\n\nGrounding snippets (use ONLY if relevant; cite the primary source, not this list):\n" +
    matches.map((m, i) => `[${i + 1}] ${m.snippet}`).join("\n")
  );
}
