// سجلّ المراجع الشرعيّة: كلّ مرجع معتمد وربطه بصفحات الدعوة،
// ليظهر داخل شارة الثقة أسفل الصفحة.
//
// المراجع المدمجة هنا ثابتة ومراجَعة. ما يضيفه المسؤولون من لوحة
// /admin/references يُحفظ في قاعدة المحتوى ويُعرض بجانبها.

export type ReferenceKind = "quran" | "hadith" | "book" | "fatwa" | "paper";

export type ScholarlyReference = {
  id: string;
  kind: ReferenceKind;
  title: { ar: string; en: string };
  author: { ar: string; en: string };
  /** دار النشر أو الجهة المُصدِرة. */
  publisher?: string;
  year?: string;
  url?: string;
  /** مسارات صفحات الدعوة المرتبطة بهذا المرجع. */
  paths: string[];
};

type LocalisedReferenceText = { title: string; author: string };

const REFERENCE_TRANSLATIONS: Record<string, Partial<Record<string, LocalisedReferenceText>>> = {
  "tafsir-tabari": {
    fr: { title: "Jāmiʿ al-Bayān (Tafsīr d’al-Ṭabarī)", author: "Ibn Jarīr al-Ṭabarī" }, az: { title: "Game3 el-Bayan (Tafseer el-Tabari)", author: "Ibn Gareer el-Tabari" }, es: { title: "Jāmiʿ al-Bayān (Tafsir de al-Tabari)", author: "Ibn Jarir al-Tabari" }, pt: { title: "Jāmiʿ al-Bayān (Tafsir de al-Tabari)", author: "Ibn Jarir al-Tabari" }, de: { title: "Jāmiʿ al-Bayān (Tafsir at-Tabari)", author: "Ibn Jarir at-Tabari" }, ru: { title: "Джами аль-Баян (тафсир ат-Табари)", author: "Ибн Джарир ат-Табари" }, tr: { title: "Câmiu'l-Beyân (Taberî Tefsiri)", author: "İbn Cerîr et-Taberî" }, id: { title: "Jāmiʿ al-Bayān (Tafsir ath-Tabari)", author: "Ibnu Jarir ath-Tabari" }, hi: { title: "जामिउल-बयान (तफ़सीर अत-तबरी)", author: "इब्न जरीर अत-तबरी" }, ur: { title: "جامع البیان (تفسیر طبری)", author: "ابن جریر طبری" }, zh: { title: "《经义汇解》（塔巴里经注）", author: "伊本·哲里尔·塔巴里" }, ja: { title: "『クルアーン解釈集成』（タバリー注釈）", author: "イブン・ジャリール・アッ＝タバリー" },
  },
  "sahih-bukhari": {
    fr: { title: "Sahih al-Bukhari", author: "Muhammad ibn Ismaïl al-Bukhari" }, az: { title: "Sa7ee7 el-Bukhari", author: "Muhammad ibn Isma3eel el-Bukhari" }, es: { title: "Sahih al-Bujari", author: "Muhammad ibn Ismaíl al-Bujari" }, pt: { title: "Sahih al-Bukhari", author: "Muhammad ibn Ismail al-Bukhari" }, de: { title: "Sahih al-Bukhari", author: "Muhammad ibn Ismail al-Bukhari" }, ru: { title: "Сахих аль-Бухари", author: "Мухаммад ибн Исмаил аль-Бухари" }, tr: { title: "Sahih-i Buhari", author: "Muhammed bin İsmail el-Buhari" }, id: { title: "Sahih al-Bukhari", author: "Muhammad bin Ismail al-Bukhari" }, hi: { title: "सहीह अल-बुख़ारी", author: "मुहम्मद बिन इस्माईल अल-बुख़ारी" }, ur: { title: "صحیح البخاری", author: "محمد بن اسماعیل بخاری" }, zh: { title: "《布哈里圣训实录》", author: "穆罕默德·本·伊斯玛仪·布哈里" }, ja: { title: "『サヒーフ・アル＝ブハーリー』", author: "ムハンマド・イブン・イスマーイール・アル＝ブハーリー" },
  },
  "sahih-muslim": {
    fr: { title: "Sahih Muslim", author: "Muslim ibn al-Hajjaj" }, az: { title: "Sa7ee7 Muslim", author: "Muslim ibn el-7aggag" }, es: { title: "Sahih Muslim", author: "Muslim ibn al-Hajjaj" }, pt: { title: "Sahih Muslim", author: "Muslim ibn al-Hajjaj" }, de: { title: "Sahih Muslim", author: "Muslim ibn al-Haddschadsch" }, ru: { title: "Сахих Муслим", author: "Муслим ибн аль-Хаджжадж" }, tr: { title: "Sahih-i Müslim", author: "Müslim bin Haccac" }, id: { title: "Sahih Muslim", author: "Muslim bin al-Hajjaj" }, hi: { title: "सहीह मुस्लिम", author: "मुस्लिम बिन अल-हज्जाज" }, ur: { title: "صحیح مسلم", author: "مسلم بن حجاج" }, zh: { title: "《穆斯林圣训实录》", author: "穆斯林·本·哈贾吉" },
  },
  "fiqh-sunnah": {
    fr: { title: "Fiqh as-Sunnah", author: "Sayyid Sabiq" }, az: { title: "Fiqh el-Sunna", author: "Sayyed Sabe2" }, es: { title: "Fiqh as-Sunnah", author: "Sayyid Sabiq" }, pt: { title: "Fiqh as-Sunnah", author: "Sayyid Sabiq" }, de: { title: "Fiqh as-Sunnah", author: "Sayyid Sabiq" }, ru: { title: "Фикх ас-Сунна", author: "Сайид Сабик" }, tr: { title: "Fıkhu's-Sünne", author: "Seyyid Sabık" }, id: { title: "Fiqih Sunnah", author: "Sayyid Sabiq" }, hi: { title: "फ़िक़्ह अस-सुन्नह", author: "सैय्यद साबिक़" }, ur: { title: "فقہ السنہ", author: "سید سابق" }, zh: { title: "《圣行教法学》", author: "赛义德·萨比格" },
  },
  "sealed-nectar": {
    fr: { title: "Le Nectar cacheté", author: "Safi-ur-Rahman al-Mubarakpuri" }, az: { title: "El-Ra7ee2 el-Makhtoum", author: "Safi el-Ra7man el-Mubarakfouri" }, es: { title: "El néctar sellado", author: "Safi-ur-Rahman al-Mubarakpuri" }, pt: { title: "O Néctar Selado", author: "Safi-ur-Rahman al-Mubarakpuri" }, de: { title: "Der versiegelte Nektar", author: "Safi-ur-Rahman al-Mubarakpuri" }, ru: { title: "Запечатанный нектар", author: "Сафи ар-Рахман аль-Мубаракфури" }, tr: { title: "Mühürlü Nektar", author: "Safiyyurrahman el-Mübarekfurî" }, id: { title: "Sirah Nabawiyah: Ar-Rahiq al-Makhtum", author: "Shafiyurrahman al-Mubarakfuri" }, hi: { title: "अर-रहीक़ अल-मख़तूम", author: "सफ़ीउर्रहमान अल-मुबारकपुरी" }, ur: { title: "الرحیق المختوم", author: "صفی الرحمن مبارکپوری" }, zh: { title: "《封印的甘露》", author: "萨菲·拉赫曼·穆巴拉克普里" },
  },
  "aqidah-wasitiyyah": {
    az: { title: "El-3a2eeda el-Wasiteyya", author: "Ibn Taymeyya" },
  },
  "islamweb-fatwa": {
    az: { title: "Markaz el-fatwa — IslamWeb", author: "Hay2et 3olama IslamWeb" },
    tr: { title: "Fetva Merkezi — IslamWeb", author: "IslamWeb ilim heyeti" },
    id: { title: "Pusat Fatwa — IslamWeb", author: "Dewan ulama IslamWeb" },
    ur: { title: "مرکزِ فتویٰ — اسلام ویب", author: "اسلام ویب کی علمی مجلس" },
  },
};

export function referenceTextForLocale(reference: ScholarlyReference, locale: string): LocalisedReferenceText {
  const verse = QURAN_GUIDANCE.find((item) => item.id === reference.id);
  if (verse) {
    const text = verse.text[locale as keyof typeof verse.text];
    if (text) return text;
  }
  const translated = REFERENCE_TRANSLATIONS[reference.id]?.[locale];
  if (translated) return translated;
  if (locale === "ar") return { title: reference.title.ar, author: reference.author.ar };
  return { title: reference.title.en, author: reference.author.en };
}

export const REFERENCE_KIND_LABEL: Record<ReferenceKind, { ar: string; en: string }> = {
  quran: { ar: "القرآن وتفسيره", en: "Qur'an & tafsir" },
  hadith: { ar: "السنّة وكتب الحديث", en: "Hadith collections" },
  book: { ar: "كتاب علميّ", en: "Scholarly book" },
  fatwa: { ar: "فتوى معتمدة", en: "Verified fatwa" },
  paper: { ar: "بحث محكَّم", en: "Peer-reviewed paper" },
};

const QURAN_GUIDANCE = [
  { id: "quran-badr-3-123", url: "https://quran.com/3/123", paths: ["/battles"], text: {
    ar: { title: "آل عمران 3:123 — بدر", author: "القرآن الكريم" }, en: { title: "Al Imran 3:123 — Badr", author: "The Qur'an" },
    az: { title: "Al 3emran 3:123 — Badr", author: "El-Qur'an" }, tr: { title: "Âl-i İmrân 3:123 — Bedir", author: "Kur'an" }, id: { title: "Ali Imran 3:123 — Badar", author: "Al-Qur'an" }, ur: { title: "آل عمران 3:123 — بدر", author: "قرآن کریم" },
  } },
  { id: "quran-ahzab-33-9", url: "https://quran.com/33/9-27", paths: ["/battles"], text: {
    ar: { title: "الأحزاب 33:9–27 — الخندق", author: "القرآن الكريم" }, en: { title: "Al-Ahzab 33:9–27 — The Trench", author: "The Qur'an" },
    az: { title: "El-A7zab 33:9–27 — el-Khandaq", author: "El-Qur'an" }, tr: { title: "Ahzâb 33:9–27 — Hendek", author: "Kur'an" }, id: { title: "Al-Ahzab 33:9–27 — Khandaq", author: "Al-Qur'an" }, ur: { title: "الاحزاب 33:9–27 — خندق", author: "قرآن کریم" },
  } },
  { id: "quran-fath-48-1", url: "https://quran.com/48/1", paths: ["/battles"], text: {
    ar: { title: "الفتح 48:1 — الفتح المبين", author: "القرآن الكريم" }, en: { title: "Al-Fath 48:1 — Clear victory", author: "The Qur'an" },
    az: { title: "El-Fat7 48:1 — fat7 mobeen", author: "El-Qur'an" }, tr: { title: "Fetih 48:1 — Apaçık fetih", author: "Kur'an" }, id: { title: "Al-Fath 48:1 — Kemenangan nyata", author: "Al-Qur'an" }, ur: { title: "الفتح 48:1 — فتح مبین", author: "قرآن کریم" },
  } },
  { id: "quran-no-aggression-2-190", url: "https://quran.com/2/190", paths: ["/battles"], text: {
    ar: { title: "البقرة 2:190 — النهي عن الاعتداء", author: "القرآن الكريم" }, en: { title: "Al-Baqarah 2:190 — No aggression", author: "The Qur'an" },
    az: { title: "El-Baqara 2:190 — la e3teda2", author: "El-Qur'an" }, tr: { title: "Bakara 2:190 — Saldırı yasağı", author: "Kur'an" }, id: { title: "Al-Baqarah 2:190 — Larangan melampaui batas", author: "Al-Qur'an" }, ur: { title: "البقرۃ 2:190 — زیادتی کی ممانعت", author: "قرآن کریم" },
  } },
  { id: "quran-hujurat-49-11", url: "https://quran.com/49/11-12", paths: ["/ghurba"], text: {
    ar: { title: "الحجرات 49:11–12 — أدب الأخوّة", author: "القرآن الكريم" }, en: { title: "Al-Hujurat 49:11–12 — Brotherly conduct", author: "The Qur'an" },
    az: { title: "El-7ogorat 49:11–12 — adab el-okhowwa", author: "El-Qur'an" }, tr: { title: "Hucurât 49:11–12 — Kardeşlik edebi", author: "Kur'an" }, id: { title: "Al-Hujurat 49:11–12 — Adab persaudaraan", author: "Al-Qur'an" }, ur: { title: "الحجرات 49:11–12 — اخوت کے آداب", author: "قرآن کریم" },
  } },
  { id: "quran-luqman-31-15", url: "https://quran.com/31/15", paths: ["/ghurba"], text: {
    ar: { title: "لقمان 31:15 — مصاحبة الوالدين بالمعروف", author: "القرآن الكريم" }, en: { title: "Luqman 31:15 — Kindness to parents", author: "The Qur'an" },
    az: { title: "Lo2man 31:15 — el-ber bel-walidein", author: "El-Qur'an" }, tr: { title: "Lokmân 31:15 — Anne babaya iyilik", author: "Kur'an" }, id: { title: "Luqman 31:15 — Berbuat baik kepada orang tua", author: "Al-Qur'an" }, ur: { title: "لقمان 31:15 — والدین سے حسن سلوک", author: "قرآن کریم" },
  } },
  { id: "quran-mumtahanah-60-8", url: "https://quran.com/60/8", paths: ["/ghurba"], text: {
    ar: { title: "الممتحنة 60:8 — البرّ والقسط", author: "القرآن الكريم" }, en: { title: "Al-Mumtahanah 60:8 — Kindness and justice", author: "The Qur'an" },
    az: { title: "El-Momta7ana 60:8 — el-ber wel-qest", author: "El-Qur'an" }, tr: { title: "Mümtehine 60:8 — İyilik ve adalet", author: "Kur'an" }, id: { title: "Al-Mumtahanah 60:8 — Kebaikan dan keadilan", author: "Al-Qur'an" }, ur: { title: "الممتحنہ 60:8 — نیکی اور انصاف", author: "قرآن کریم" },
  } },
  { id: "quran-patience-2-153", url: "https://quran.com/2/153", paths: ["/patience"], text: {
    ar: { title: "البقرة 2:153 — الصبر والصلاة", author: "القرآن الكريم" }, en: { title: "Al-Baqarah 2:153 — Patience and prayer", author: "The Qur'an" },
    az: { title: "El-Baqara 2:153 — el-sabr wel-salah", author: "El-Qur'an" }, tr: { title: "Bakara 2:153 — Sabır ve namaz", author: "Kur'an" }, id: { title: "Al-Baqarah 2:153 — Sabar dan salat", author: "Al-Qur'an" }, ur: { title: "البقرۃ 2:153 — صبر اور نماز", author: "قرآن کریم" },
  } },
  { id: "quran-trials-2-155", url: "https://quran.com/2/155-157", paths: ["/patience"], text: {
    ar: { title: "البقرة 2:155–157 — الابتلاء", author: "القرآن الكريم" }, en: { title: "Al-Baqarah 2:155–157 — Trials", author: "The Qur'an" },
    az: { title: "El-Baqara 2:155–157 — el-ebtela2", author: "El-Qur'an" }, tr: { title: "Bakara 2:155–157 — İmtihan", author: "Kur'an" }, id: { title: "Al-Baqarah 2:155–157 — Ujian", author: "Al-Qur'an" }, ur: { title: "البقرۃ 2:155–157 — آزمائش", author: "قرآن کریم" },
  } },
  { id: "quran-patience-39-10", url: "https://quran.com/39/10", paths: ["/patience"], text: {
    ar: { title: "الزمر 39:10 — أجر الصابرين", author: "القرآن الكريم" }, en: { title: "Az-Zumar 39:10 — Reward for patience", author: "The Qur'an" },
    az: { title: "El-Zomar 39:10 — agr el-sabreen", author: "El-Qur'an" }, tr: { title: "Zümer 39:10 — Sabrın ecri", author: "Kur'an" }, id: { title: "Az-Zumar 39:10 — Pahala kesabaran", author: "Al-Qur'an" }, ur: { title: "الزمر 39:10 — صبر کا اجر", author: "قرآن کریم" },
  } },
  { id: "quran-fasting-2-183", url: "https://quran.com/2/183-187", paths: ["/fasting"], text: {
    ar: { title: "البقرة 2:183–187 — الصيام وأعذاره", author: "القرآن الكريم" }, en: { title: "Al-Baqarah 2:183–187 — Fasting and exemptions", author: "The Qur'an" },
    az: { title: "El-Baqara 2:183–187 — el-seyam wel-a3zar", author: "El-Qur'an" }, tr: { title: "Bakara 2:183–187 — Oruç ve mazeretler", author: "Kur'an" }, id: { title: "Al-Baqarah 2:183–187 — Puasa dan keringanan", author: "Al-Qur'an" }, ur: { title: "البقرۃ 2:183–187 — روزہ اور رخصتیں", author: "قرآن کریم" },
  } },
  { id: "quran-qadr-97-3", url: "https://quran.com/97/3", paths: ["/fasting"], text: {
    ar: { title: "القدر 97:3 — ليلة القدر", author: "القرآن الكريم" }, en: { title: "Al-Qadr 97:3 — The Night of Decree", author: "The Qur'an" },
    az: { title: "El-Qadr 97:3 — Leilet el-Qadr", author: "El-Qur'an" }, tr: { title: "Kadr 97:3 — Kadir Gecesi", author: "Kur'an" }, id: { title: "Al-Qadr 97:3 — Lailatulqadar", author: "Al-Qur'an" }, ur: { title: "القدر 97:3 — شبِ قدر", author: "قرآن کریم" },
  } },
  { id: "quran-reflection-38-29", url: "https://quran.com/38/29", paths: ["/quran-first-time"], text: {
    ar: { title: "سورة ص 38:29 — تدبّر القرآن", author: "القرآن الكريم" }, en: { title: "Sad 38:29 — Reflecting on the Qur'an", author: "The Qur'an" },
    az: { title: "Sourat Sad 38:29 — tadabbor el-Qur'an", author: "El-Qur'an" }, tr: { title: "Sâd 38:29 — Kur'an üzerinde düşünmek", author: "Kur'an" }, id: { title: "Sad 38:29 — Merenungkan Al-Qur'an", author: "Al-Qur'an" }, ur: { title: "سورۃ ص 38:29 — قرآن میں تدبر", author: "قرآن کریم" },
  } },
  { id: "quran-ask-16-43", url: "https://quran.com/16/43", paths: ["/quran-first-time"], text: {
    ar: { title: "سورة النحل 16:43 — سؤال أهل العلم", author: "القرآن الكريم" }, en: { title: "An-Nahl 16:43 — Asking people of knowledge", author: "The Qur'an" },
    az: { title: "Sourat el-Na7l 16:43 — so2al ahl el-3elm", author: "El-Qur'an" }, tr: { title: "Nahl 16:43 — Bilgi sahiplerine sormak", author: "Kur'an" }, id: { title: "An-Nahl 16:43 — Bertanya kepada orang berilmu", author: "Al-Qur'an" }, ur: { title: "سورۃ النحل 16:43 — اہل علم سے سوال", author: "قرآن کریم" },
  } },
  { id: "quran-parents-31-15", url: "https://quran.com/31/15", paths: ["/tell-family"], text: {
    ar: { title: "سورة لقمان 31:14–15 — برّ الوالدين", author: "القرآن الكريم" }, en: { title: "Luqman 31:14–15 — Kindness to parents", author: "The Qur'an" },
    az: { title: "Sourat Loqman 31:14–15 — berr el-waldein", author: "El-Qur'an" }, tr: { title: "Lokmân 31:14–15 — Anne babaya iyi davranmak", author: "Kur'an" }, id: { title: "Luqman 31:14–15 — Berbuat baik kepada orang tua", author: "Al-Qur'an" }, ur: { title: "سورۃ لقمان 31:14–15 — والدین سے حسنِ سلوک", author: "قرآن کریم" },
  } },
  { id: "quran-dialogue-16-125", url: "https://quran.com/16/125", paths: ["/objections"], text: {
    ar: { title: "سورة النحل 16:125 — الدعوة بالحكمة", author: "القرآن الكريم" }, en: { title: "An-Nahl 16:125 — Calling with wisdom", author: "The Qur'an" },
    az: { title: "Sourat el-Na7l 16:125 — el-da3wa bel-7ekma", author: "El-Qur'an" }, tr: { title: "Nahl 16:125 — Hikmetle davet", author: "Kur'an" }, id: { title: "An-Nahl 16:125 — Dakwah dengan hikmah", author: "Al-Qur'an" }, ur: { title: "سورۃ النحل 16:125 — حکمت سے دعوت", author: "قرآن کریم" },
  } },
  { id: "quran-no-compulsion-2-256", url: "https://quran.com/2/256", paths: ["/objections"], text: {
    ar: { title: "سورة البقرة 2:256 — لا إكراه في الدين", author: "القرآن الكريم" }, en: { title: "Al-Baqarah 2:256 — No compulsion in religion", author: "The Qur'an" },
    az: { title: "Sourat el-Baqara 2:256 — mafish ekrah fe el-deen", author: "El-Qur'an" }, tr: { title: "Bakara 2:256 — Dinde zorlama yoktur", author: "Kur'an" }, id: { title: "Al-Baqarah 2:256 — Tidak ada paksaan dalam agama", author: "Al-Qur'an" }, ur: { title: "سورۃ البقرۃ 2:256 — دین میں جبر نہیں", author: "قرآن کریم" },
  } },
  { id: "quran-self-sufficient-35-15", url: "https://quran.com/35/15", paths: ["/objections"], text: {
    ar: { title: "سورة فاطر 35:15 — الله الغني", author: "القرآن الكريم" }, en: { title: "Fatir 35:15 — God is self-sufficient", author: "The Qur'an" },
    az: { title: "Sourat Fater 35:15 — Allah el-Ghani", author: "El-Qur'an" }, tr: { title: "Fâtır 35:15 — Allah hiçbir şeye muhtaç değildir", author: "Kur'an" }, id: { title: "Fatir 35:15 — Allah Mahakaya", author: "Al-Qur'an" }, ur: { title: "سورۃ فاطر 35:15 — اللہ بے نیاز ہے", author: "قرآن کریم" },
  } },
];

/** Canonical sources; listing a source does not certify a translation review. */
export const REFERENCES: ScholarlyReference[] = [
  ...QURAN_GUIDANCE.map((verse): ScholarlyReference => ({ id: verse.id, kind: "quran", title: { ar: verse.text.ar.title, en: verse.text.en.title }, author: { ar: verse.text.ar.author, en: verse.text.en.author }, url: verse.url, paths: verse.paths })),
  {
    id: "tafsir-tabari",
    kind: "quran",
    title: { ar: "جامع البيان في تأويل القرآن", en: "Jami' al-Bayan (Tafsir al-Tabari)" },
    author: { ar: "ابن جرير الطبري", en: "Ibn Jarir al-Tabari" },
    year: "310 هـ",
    paths: ["/quran-first-time", "/science-quran", "/qadar", "/hereafter"],
  },
  {
    id: "sahih-bukhari",
    kind: "hadith",
    title: { ar: "صحيح البخاري", en: "Sahih al-Bukhari" },
    author: { ar: "محمد بن إسماعيل البخاري", en: "Muhammad b. Isma'il al-Bukhari" },
    year: "256 هـ",
    paths: ["/prayer", "/hadith-authority", "/seerah", "/akhlaq", "/faq-non-muslims", "/objections", "/patience", "/fasting"],
  },
  {
    id: "sahih-muslim",
    kind: "hadith",
    title: { ar: "صحيح مسلم", en: "Sahih Muslim" },
    author: { ar: "مسلم بن الحجّاج", en: "Muslim b. al-Hajjaj" },
    year: "261 هـ",
    paths: ["/prayer", "/fasting", "/return-to-allah", "/hadith-authority", "/objections"],
  },
  {
    id: "fiqh-sunnah",
    kind: "book",
    title: { ar: "فقه السنّة", en: "Fiqh al-Sunnah" },
    author: { ar: "سيّد سابق", en: "Sayyid Sabiq" },
    paths: ["/prayer", "/taharah", "/zakat", "/fasting"],
  },
  {
    id: "aqidah-wasitiyyah",
    kind: "book",
    title: { ar: "العقيدة الواسطيّة", en: "Al-'Aqidah al-Wasitiyyah" },
    author: { ar: "ابن تيميّة", en: "Ibn Taymiyyah" },
    paths: ["/islam-10", "/qadar", "/hereafter"],
  },
  {
    id: "sealed-nectar",
    kind: "book",
    title: { ar: "الرحيق المختوم", en: "The Sealed Nectar" },
    author: { ar: "صفيّ الرحمن المباركفوري", en: "Safi-ur-Rahman al-Mubarakpuri" },
    paths: ["/seerah", "/sahabah", "/jihad", "/faq-non-muslims"],
  },
  {
    id: "islamweb-fatwa",
    kind: "fatwa",
    title: { ar: "مركز الفتوى — إسلام ويب", en: "Fatwa Centre — IslamWeb" },
    author: { ar: "هيئة علماء إسلام ويب", en: "IslamWeb scholarly board" },
    url: "https://www.islamweb.net",
    paths: ["/questions", "/objections", "/women-in-islam", "/sharia-myths", "/apostasy-freedom"],
  },
];

export function referencesForPath(path: string): ScholarlyReference[] {
  return REFERENCES.filter((r) => r.paths.includes(path));
}

/** الصفحات التي يمكن ربط المراجع بها في لوحة الإدارة. */
export const LINKABLE_PATHS: { path: string; label: string }[] = [
  { path: "/prayer", label: "الصلاة" },
  { path: "/taharah", label: "الطهارة" },
  { path: "/zakat", label: "الزكاة" },
  { path: "/fasting", label: "الصيام" },
  { path: "/patience", label: "الصبر عند الابتلاء" },
  { path: "/questions", label: "الأسئلة والشبهات" },
  { path: "/faq-non-muslims", label: "أسئلة غير المسلمين" },
  { path: "/objections", label: "الردود على الاعتراضات" },
  { path: "/return-to-allah", label: "العودة إلى الله" },
  { path: "/paths", label: "لوحة المسارات" },
  { path: "/islam-10", label: "الإسلام في ١٠ دقائق" },
  { path: "/seerah", label: "السيرة" },
  { path: "/battles", label: "الغزوات" },
  { path: "/ghurba", label: "الغُربة" },
  { path: "/jihad", label: "الجهاد" },
  { path: "/akhlaq", label: "الأخلاق" },
  { path: "/hereafter", label: "الآخرة" },
  { path: "/qadar", label: "القدر" },
  { path: "/women-in-islam", label: "المرأة في الإسلام" },
  { path: "/sharia-myths", label: "شبهات الشريعة" },
  { path: "/science-quran", label: "القرآن والعلم" },
  { path: "/quran-first-time", label: "القرآن لأوّل مرّة" },
  { path: "/hadith-authority", label: "حجّيّة السنّة" },
  { path: "/companions", label: "المرافقون" },
];

/** التمثيل المخزَّن في قاعدة المحتوى لمرجع أضافه مسؤول. */
export type StoredReference = {
  kind: ReferenceKind;
  author: string;
  publisher?: string;
  year?: string;
  url?: string;
  paths: string[];
};

export function encodeReference(r: StoredReference): string {
  return JSON.stringify(r, null, 2);
}

export function decodeReference(body: string): StoredReference | null {
  try {
    const parsed = JSON.parse(body) as StoredReference;
    if (!parsed || typeof parsed !== "object") return null;
    return { ...parsed, paths: Array.isArray(parsed.paths) ? parsed.paths : [] };
  } catch {
    return null;
  }
}

/** kind + locale المستخدَمان لتخزين المراجع داخل جدول المحتوى. */
export const REFERENCE_CMS_KIND = "glossary" as const;
export const REFERENCE_CMS_LOCALE = "ref";

/** Keyword hints used to link a new reference to the matching dawah page automatically. */
const PATH_KEYWORDS: { path: string; words: string[] }[] = [
  { path: "/battles", words: ["غزو", "بدر", "أحد", "خندق", "حديبي", "battle", "battles", "badr", "uhud"] },
  { path: "/seerah", words: ["سيرة", "seerah"] },
  { path: "/taharah", words: ["طهارة", "وضوء", "taharah", "wudu"] },
  { path: "/ghurba", words: ["غرب", "غريب", "عزلة", "stranger", "ghurba", "lonel"] },
  { path: "/jihad", words: ["جهاد", "قتال", "حرب", "jihad", "war"] },
  { path: "/women-in-islam", words: ["مرأة", "نساء", "حجاب", "ميراث", "women", "hijab"] },
  { path: "/patience", words: ["صبر", "ابتلاء", "patience", "trial"] },
  { path: "/fasting", words: ["صيام", "صوم", "رمضان", "fast", "ramadan"] },
  { path: "/prayer", words: ["صلاة", "prayer", "salah"] },
];

export function suggestPaths(text: string): string[] {
  const normalize = (value: string) => value.toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[أإآ]/g, "ا");
  const t = normalize(text);
  return [...new Set([
    ...PATH_KEYWORDS.filter((k) => k.words.some((w) => /^[a-z]+$/.test(w) ? new RegExp(`\\b${w}\\b`).test(t) : t.includes(normalize(w)))).map((k) => k.path),
    ...LINKABLE_PATHS.filter((page) => t.includes(normalize(page.label))).map((page) => page.path),
  ])];
}

/** External source addresses only; a URL is not evidence of scholarly review. */
export function originalReferenceUrl(value: string, appOrigin?: string): string | null {
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password) return null;
    if (url.hostname === "localhost" || url.hostname === "127.0.0.1" || url.hostname === "[::1]") return null;
    if (url.hostname === "open-hearts-bridge.lovable.app" || url.hostname.endsWith(".lovable.app")) return null;
    if (appOrigin && url.origin === new URL(appOrigin).origin) return null;
    return url.href;
  } catch {
    return null;
  }
}
