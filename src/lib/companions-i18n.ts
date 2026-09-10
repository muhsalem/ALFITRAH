// ترجمة صفحة المرافقين إلى اثنتي عشرة لغة.
// النصوص قصيرة ومقصودة: عنوان، طمأنة، أزرار، وشارة ثقة لكلّ مرافق.

import type { CompanionTopic } from "./companions";

export type CompanionLocale =
  | "ar" | "en" | "fr" | "es" | "pt" | "de"
  | "ru" | "tr" | "id" | "hi" | "ur" | "zh";

export const COMPANION_LOCALES: { id: CompanionLocale; label: string; dir: "rtl" | "ltr" }[] = [
  { id: "ar", label: "العربية", dir: "rtl" },
  { id: "en", label: "English", dir: "ltr" },
  { id: "fr", label: "Français", dir: "ltr" },
  { id: "es", label: "Español", dir: "ltr" },
  { id: "pt", label: "Português", dir: "ltr" },
  { id: "de", label: "Deutsch", dir: "ltr" },
  { id: "ru", label: "Русский", dir: "ltr" },
  { id: "tr", label: "Türkçe", dir: "ltr" },
  { id: "id", label: "Indonesia", dir: "ltr" },
  { id: "hi", label: "हिन्दी", dir: "ltr" },
  { id: "ur", label: "اردو", dir: "rtl" },
  { id: "zh", label: "中文", dir: "ltr" },
];

type T = Record<CompanionLocale, string>;

export const COMPANION_UI: Record<string, T> = {
  eyebrow: {
    ar: "لست وحدك", en: "You are not alone", fr: "Vous n'êtes pas seul", es: "No estás solo",
    pt: "Você não está só", de: "Du bist nicht allein", ru: "Вы не одни", tr: "Yalnız değilsiniz",
    id: "Anda tidak sendiri", hi: "आप अकेले नहीं हैं", ur: "آپ اکیلے نہیں", zh: "你并不孤单",
  },
  heading: {
    ar: "تحدَّث إلى إنسان، لا إلى صفحة", en: "Talk to a human, not a page",
    fr: "Parlez à une personne, pas à une page", es: "Habla con una persona, no con una página",
    pt: "Fale com uma pessoa, não com uma página", de: "Sprich mit einem Menschen, nicht mit einer Seite",
    ru: "Говорите с человеком, а не со страницей", tr: "Bir sayfayla değil, bir insanla konuşun",
    id: "Bicaralah dengan manusia, bukan halaman", hi: "किसी पन्ने से नहीं, इंसान से बात करें",
    ur: "صفحے سے نہیں، انسان سے بات کریں", zh: "与真人交谈，而非页面",
  },
  sub: {
    ar: "مرافقون معتمدون يجيبون عن سؤالك بلا ضغط ولا التزام. تختار اللغة والوقت، ويمكنك الإنهاء في أيّ لحظة.",
    en: "Certified companions answer your question with no pressure and no obligation. You choose the language and time, and may stop anytime.",
    fr: "Des accompagnants certifiés répondent sans pression ni engagement. Vous choisissez la langue et l'heure, et pouvez arrêter à tout moment.",
    es: "Acompañantes certificados responden sin presión ni compromiso. Eliges el idioma y la hora, y puedes parar cuando quieras.",
    pt: "Acompanhantes certificados respondem sem pressão nem compromisso. Você escolhe o idioma e o horário e pode parar quando quiser.",
    de: "Zertifizierte Begleiter antworten ohne Druck und ohne Verpflichtung. Du wählst Sprache und Zeit und kannst jederzeit aufhören.",
    ru: "Проверенные наставники ответят без давления и обязательств. Вы выбираете язык и время и можете остановиться в любой момент.",
    tr: "Onaylı rehberler baskı ve yükümlülük olmadan yanıtlar. Dili ve saati siz seçersiniz, istediğiniz an bırakabilirsiniz.",
    id: "Pendamping bersertifikat menjawab tanpa tekanan dan tanpa kewajiban. Anda memilih bahasa dan waktu, dan bisa berhenti kapan saja.",
    hi: "प्रमाणित साथी बिना दबाव और बिना बाध्यता के उत्तर देते हैं। भाषा और समय आप चुनें, कभी भी रोक सकते हैं।",
    ur: "تصدیق شدہ رفقاء بغیر دباؤ اور بغیر پابندی کے جواب دیتے ہیں۔ زبان اور وقت آپ چنیں، جب چاہیں روک دیں۔",
    zh: "经认证的陪伴者会耐心回答，没有压力与义务。语言与时间由你决定，随时可以停止。",
  },
  languages: {
    ar: "اللغات", en: "Languages", fr: "Langues", es: "Idiomas", pt: "Idiomas", de: "Sprachen",
    ru: "Языки", tr: "Diller", id: "Bahasa", hi: "भाषाएँ", ur: "زبانیں", zh: "语言",
  },
  hours: {
    ar: "أوقات التواجد", en: "Availability", fr: "Disponibilité", es: "Disponibilidad",
    pt: "Disponibilidade", de: "Verfügbarkeit", ru: "Доступность", tr: "Uygunluk",
    id: "Ketersediaan", hi: "उपलब्धता", ur: "دستیابی", zh: "可联系时间",
  },
  verifiedBy: {
    ar: "موثَّق من", en: "Verified by", fr: "Vérifié par", es: "Verificado por", pt: "Verificado por",
    de: "Geprüft von", ru: "Проверен", tr: "Doğrulayan", id: "Diverifikasi oleh",
    hi: "सत्यापित द्वारा", ur: "تصدیق کنندہ", zh: "认证方",
  },
  verifiedAt: {
    ar: "تاريخ التوثيق", en: "Verified", fr: "Vérifié le", es: "Verificado", pt: "Verificado",
    de: "Geprüft am", ru: "Дата проверки", tr: "Doğrulama tarihi", id: "Tanggal verifikasi",
    hi: "सत्यापन तिथि", ur: "تاریخِ تصدیق", zh: "认证时间",
  },
  safeguardCheck: {
    ar: "اجتاز فحص سياسة الحماية", en: "Passed safeguarding checks", fr: "Contrôles de protection validés",
    es: "Supera los controles de protección", pt: "Aprovado nas verificações de proteção",
    de: "Schutzprüfung bestanden", ru: "Прошёл проверку безопасности", tr: "Koruma kontrollerinden geçti",
    id: "Lulus pemeriksaan perlindungan", hi: "सुरक्षा जाँच उत्तीर्ण", ur: "تحفظ کی جانچ پاس",
    zh: "已通过保护审核",
  },
  noFatwa: {
    ar: "مرافقة لا فتوى — المسائل الفقهيّة تُحال إلى عالم مؤهَّل.",
    en: "Companionship, not fatwa — legal rulings are referred to a qualified scholar.",
    fr: "Accompagnement, pas fatwa — les questions juridiques sont renvoyées à un savant qualifié.",
    es: "Acompañamiento, no fatwa: las cuestiones jurídicas se remiten a un sabio cualificado.",
    pt: "Acompanhamento, não fatwa — questões jurídicas vão a um sábio qualificado.",
    de: "Begleitung, keine Fatwa — Rechtsfragen gehen an einen qualifizierten Gelehrten.",
    ru: "Сопровождение, а не фетва — правовые вопросы передаются учёному.",
    tr: "Rehberlik, fetva değil — fıkhî sorular ehil bir âlime yönlendirilir.",
    id: "Pendampingan, bukan fatwa — masalah hukum dirujuk ke ulama.",
    hi: "साथ, फ़तवा नहीं — धार्मिक विधिक प्रश्न योग्य विद्वान को भेजे जाते हैं।",
    ur: "رفاقت، فتویٰ نہیں — فقہی مسائل اہل عالم کو بھیجے جاتے ہیں۔",
    zh: "陪伴而非教令——教法裁决交由合格学者。",
  },
  request: {
    ar: "اطلب مرافقًا الآن", en: "Request a companion", fr: "Demander un accompagnant",
    es: "Solicitar acompañante", pt: "Pedir acompanhante", de: "Begleiter anfragen",
    ru: "Запросить наставника", tr: "Rehber iste", id: "Minta pendamping",
    hi: "साथी का अनुरोध करें", ur: "رفیق طلب کریں", zh: "申请陪伴者",
  },
  book: {
    ar: "احجز جلسة إرشاد", en: "Book a guidance session", fr: "Réserver une séance",
    es: "Reservar una sesión", pt: "Agendar uma sessão", de: "Sitzung buchen",
    ru: "Записаться на встречу", tr: "Görüşme ayarla", id: "Pesan sesi bimbingan",
    hi: "मार्गदर्शन सत्र बुक करें", ur: "رہنمائی سیشن بک کریں", zh: "预约辅导",
  },
  all: {
    ar: "كلّ المرافقين", en: "All companions", fr: "Tous les accompagnants", es: "Todos los acompañantes",
    pt: "Todos os acompanhantes", de: "Alle Begleiter", ru: "Все наставники", tr: "Tüm rehberler",
    id: "Semua pendamping", hi: "सभी साथी", ur: "تمام رفقاء", zh: "全部陪伴者",
  },
  safeguarding: {
    ar: "المرافقة تخضع لسياسة الحماية — اقرأها هنا.",
    en: "Companionship follows our safeguarding policy — read it here.",
    fr: "L'accompagnement suit notre politique de protection — à lire ici.",
    es: "El acompañamiento sigue nuestra política de protección: léela aquí.",
    pt: "O acompanhamento segue a nossa política de proteção — leia aqui.",
    de: "Die Begleitung folgt unserer Schutzrichtlinie — hier lesen.",
    ru: "Сопровождение подчиняется политике защиты — прочитайте здесь.",
    tr: "Rehberlik koruma politikamıza tabidir — buradan okuyun.",
    id: "Pendampingan mengikuti kebijakan perlindungan kami — baca di sini.",
    hi: "साथ हमारी सुरक्षा नीति के अधीन है — यहाँ पढ़ें।",
    ur: "رفاقت ہماری تحفظ پالیسی کے تابع ہے — یہاں پڑھیں۔",
    zh: "陪伴服务遵循我们的保护政策——点此阅读。",
  },
  pageTitle: {
    ar: "تحدَّث إلى مرافق", en: "Talk to a companion", fr: "Parler à un accompagnant",
    es: "Habla con un acompañante", pt: "Fale com um acompanhante", de: "Sprich mit einem Begleiter",
    ru: "Поговорите с наставником", tr: "Bir rehberle konuşun", id: "Bicara dengan pendamping",
    hi: "एक साथी से बात करें", ur: "ایک رفیق سے بات کریں", zh: "与陪伴者交谈",
  },
  pageIntro: {
    ar: "سؤالك يستحقّ إنسانًا يسمعه. اختر المرافق المناسب لموضوعك ولغتك.",
    en: "Your question deserves a human being. Choose the companion who fits your topic and language.",
    fr: "Votre question mérite une écoute humaine. Choisissez l'accompagnant adapté à votre sujet et à votre langue.",
    es: "Tu pregunta merece un ser humano. Elige el acompañante según tu tema e idioma.",
    pt: "A sua pergunta merece um ser humano. Escolha o acompanhante conforme o tema e o idioma.",
    de: "Deine Frage verdient einen Menschen. Wähle den passenden Begleiter für Thema und Sprache.",
    ru: "Ваш вопрос заслуживает живого человека. Выберите наставника по теме и языку.",
    tr: "Sorunuz bir insanı hak ediyor. Konunuza ve dilinize uygun rehberi seçin.",
    id: "Pertanyaan Anda layak dijawab manusia. Pilih pendamping sesuai topik dan bahasa.",
    hi: "आपका प्रश्न एक इंसान का हक़दार है। अपने विषय और भाषा के अनुसार साथी चुनें।",
    ur: "آپ کا سوال ایک انسان کا مستحق ہے۔ اپنے موضوع اور زبان کے مطابق رفیق چنیں۔",
    zh: "你的问题值得真人回应。按主题与语言选择合适的陪伴者。",
  },
};

export const TOPIC_I18N: Record<CompanionTopic, T> = {
  "new-muslim": {
    ar: "المسلم الجديد", en: "New Muslims", fr: "Nouveaux musulmans", es: "Nuevos musulmanes",
    pt: "Novos muçulmanos", de: "Neue Muslime", ru: "Новые мусульмане", tr: "Yeni Müslümanlar",
    id: "Mualaf", hi: "नए मुसलमान", ur: "نو مسلم", zh: "新穆斯林",
  },
  doubts: {
    ar: "الشبهات والأسئلة", en: "Doubts & questions", fr: "Doutes et questions", es: "Dudas y preguntas",
    pt: "Dúvidas e perguntas", de: "Zweifel & Fragen", ru: "Сомнения и вопросы", tr: "Şüpheler ve sorular",
    id: "Keraguan & pertanyaan", hi: "शंकाएँ और प्रश्न", ur: "شبہات و سوالات", zh: "疑问与提问",
  },
  comparative: {
    ar: "مقارنة الأديان", en: "Comparative religion", fr: "Religions comparées", es: "Religión comparada",
    pt: "Religião comparada", de: "Religionsvergleich", ru: "Сравнение религий", tr: "Dinler mukayesesi",
    id: "Perbandingan agama", hi: "धर्म तुलना", ur: "تقابل ادیان", zh: "宗教比较",
  },
  worship: {
    ar: "الصلاة والعبادات", en: "Prayer & worship", fr: "Prière et culte", es: "Oración y culto",
    pt: "Oração e adoração", de: "Gebet & Gottesdienst", ru: "Молитва и поклонение", tr: "Namaz ve ibadet",
    id: "Salat & ibadah", hi: "नमाज़ और उपासना", ur: "نماز و عبادت", zh: "礼拜与功修",
  },
  family: {
    ar: "الأسرة وإخبار الأهل", en: "Family & telling relatives", fr: "Famille et proches",
    es: "Familia y allegados", pt: "Família e familiares", de: "Familie & Angehörige",
    ru: "Семья и близкие", tr: "Aile ve yakınlar", id: "Keluarga & kerabat",
    hi: "परिवार और परिजन", ur: "خاندان اور اہل خانہ", zh: "家人与告知亲属",
  },
  women: {
    ar: "أسئلة النساء", en: "Questions from women", fr: "Questions des femmes", es: "Preguntas de mujeres",
    pt: "Perguntas de mulheres", de: "Fragen von Frauen", ru: "Вопросы женщин", tr: "Kadınların soruları",
    id: "Pertanyaan perempuan", hi: "महिलाओं के प्रश्न", ur: "خواتین کے سوالات", zh: "女性提问",
  },
};

export function tc(key: string, locale: CompanionLocale): string {
  const row = COMPANION_UI[key];
  return row ? (row[locale] ?? row.en) : key;
}
