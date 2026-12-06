const PENDING: Record<string, string> = {
  ar: "بانتظار مراجعة بشرية وشرعية موثّقة؛ النص مسوّدة تعريفية وليس فتوى. تحتاج الترجمة إلى مراجعة متحدث متمكن بلغتها وعالم مؤهل.",
  en: "Documented human and scholarly review is pending. This is an introductory draft, not a fatwa. Translations need a proficient speaker and a qualified scholar to review them.",
  fr: "En attente d’une révision humaine et religieuse documentée. Ce texte est une ébauche informative, pas une fatwa. La traduction doit être vérifiée par un locuteur compétent et un savant qualifié.",
  es: "Pendiente de revisión humana y religiosa documentada. Es un borrador informativo, no una fetua. La traducción requiere un hablante competente y un erudito cualificado.",
  de: "Eine dokumentierte menschliche und religiöse Prüfung steht aus. Dies ist ein informativer Entwurf, keine Fatwa. Die Übersetzung benötigt eine sprachkundige Person und einen qualifizierten Gelehrten.",
  pt: "Aguardando revisão humana e religiosa documentada. Este é um rascunho informativo, não uma fatwa. A tradução precisa de um falante competente e de um estudioso qualificado.",
  ru: "Ожидается документированная проверка человеком и квалифицированным религиозным учёным. Это информационный черновик, не фетва. Перевод требует проверки человеком, хорошо владеющим языком.",
  tr: "Belgelenmiş insan ve dinî uzman incelemesi bekleniyor. Bu bir tanıtım taslağıdır, fetva değildir. Çeviri, dile hâkim bir kişi ve yetkin bir âlim tarafından incelenmelidir.",
  id: "Menunggu tinjauan manusia dan ulama yang terdokumentasi. Ini draf pengenalan, bukan fatwa. Terjemahan perlu ditinjau penutur yang mahir dan ulama yang berkualifikasi.",
  ur: "دستاویزی انسانی اور شرعی جائزہ ابھی باقی ہے۔ یہ تعارفی مسودہ ہے، فتویٰ نہیں۔ ترجمے کا جائزہ زبان پر عبور رکھنے والے شخص اور اہل عالم کو لینا چاہیے۔",
  hi: "दस्तावेज़ सहित मानवीय और योग्य धार्मिक विद्वान की समीक्षा लंबित है। यह परिचयात्मक मसौदा है, फ़तवा नहीं। अनुवाद को भाषा के जानकार से जाँचना आवश्यक है।",
  zh: "尚待有记录的人工与合格宗教学者审查。这是介绍性草稿，不是教法裁决。译文需要精通该语言的人审核。",
  ja: "記録を伴う人間と資格ある宗教学者による審査は未完了です。これは紹介用の草稿であり、ファトワーではありません。翻訳には言語に精通した人の確認が必要です。",
};

export function pendingReviewNotice(locale: string, localizedNote?: string | null): string {
  return localizedNote || PENDING[locale === "az" ? "ar" : locale] || PENDING["en"] || "";
}