// Static searchable index of the main pages on the site (Arabic-first).
import { withoutPausedLinks } from "./fundraising";

export type SiteEntry = {
  href: string;
  title: string;
  desc: string;
  keywords: string;
  group: string;
};

export const SITE_INDEX: SiteEntry[] = withoutPausedLinks<SiteEntry>([
  { href: "/", title: "الصفحة الرئيسيّة", desc: "مدخل الفطرة — لماذا الإسلام؟", keywords: "home رئيسية الفطرة islam", group: "ابدأ من هنا" },
  { href: "/explore", title: "استكشِف", desc: "جولة هادئة في الإسلام بلا ضغط.", keywords: "explore استكشاف تعرف", group: "ابدأ من هنا" },
  { href: "/learning-path", title: "مسار تعلّم تفاعليّ", desc: "خطوات قراءة مقترحة حسب فئتك.", keywords: "path مسار تعلم خطة روتين learning", group: "ابدأ من هنا" },
  { href: "/journey", title: "مسار القراءة الموجَّه", desc: "٤ مسارات متدرّجة مع حفظ التقدّم.", keywords: "journey مسار قراءة تقدم", group: "ابدأ من هنا" },
  { href: "/ask", title: "أسئلة دعويّة موجّهة", desc: "نموذج قصير يعطيك خطّة شخصيّة.", keywords: "ask quiz اسئلة استبيان", group: "ابدأ من هنا" },
  { href: "/seeking-meaning", title: "أبحث عن معنى", desc: "أسئلة المعنى والفراغ والخوف من الموت.", keywords: "meaning معنى فراغ سكينة قلق موت purpose", group: "ابدأ من هنا" },
  { href: "/where-are-you", title: "أين أنت الآن؟", desc: "اختر حالتك وسنوجّهك إلى المسار المناسب.", keywords: "أين أنت الآن مسار بداية where are you", group: "ابدأ من هنا" },
  { href: "/islam-10", title: "الإسلام في ١٠ دقائق", desc: "جولة تفاعليّة سريعة تشرح الإسلام من الصفر.", keywords: "islam 10 عشر دقائق تعريف سريع قصة", group: "ابدأ من هنا" },
  { href: "/return-to-allah", title: "عودة إلى الله", desc: "طريق التوبة بلا لوم — خطوات أولى ورحمة واسعة.", keywords: "return توبة عودة رجوع ذنوب مغفرة", group: "ابدأ من هنا" },
  { href: "/steadfast", title: "برنامج «أثبت»", desc: "١٢ محورًا للثبات بعد الإسلام مع متابعة تقدّمك.", keywords: "steadfast ثبات استقامة متابعة برنامج", group: "بعد الشهادة" },
  { href: "/glossary", title: "المعجم الإسلاميّ", desc: "شرح مبسّط ومتقدّم لأهمّ المصطلحات مع الأدلّة.", keywords: "glossary معجم مصطلحات تعريف شرح", group: "الموارد والمجتمع" },
  { href: "/quran-first-time", title: "القرآن لأوّل مرّة", desc: "من أين تبدأ في القرآن وكيف تقرؤه دون سوء فهم.", keywords: "quran قرآن اول مرة قراءة سور", group: "ابدأ من هنا" },
  { href: "/stories", title: "قصص من اهتدى", desc: "شهادات حقيقيّة لأشخاص اعتنقوا الإسلام من خلفيّات مختلفة.", keywords: "stories قصص مهتدي شهادات تحول", group: "ابدأ من هنا" },
  { href: "/agnostic", title: "للاأدريّين", desc: "هل يمكن معرفة الحقيقة أصلًا؟", keywords: "agnostic لاادري شك لا ادري doubt", group: "شبهات وردود" },
  { href: "/playbook", title: "دليل الداعية", desc: "كيف تدعو بحكمة: الإنصات، الاعتراض، متى تصمت.", keywords: "playbook دليل داعية دعوة مهارات", group: "الموارد والمجتمع" },
  { href: "/ai-policy", title: "حوكمة المساعد الآليّ", desc: "حدود الذكاء الاصطناعيّ: لا فتوى ولا اختلاق.", keywords: "ai policy ذكاء اصطناعي حوكمة نور", group: "الموارد والمجتمع" },
  { href: "/safeguarding", title: "سياسة الحماية والسلامة", desc: "حماية المهتدين في برنامج المرافقة.", keywords: "safeguarding حماية سلامة مرافق بلاغ", group: "الموارد والمجتمع" },
  { href: "/privacy-settings", title: "إعدادات الخصوصيّة", desc: "ما نجمعه، مسح الأثر، وتصدير بياناتك.", keywords: "privacy خصوصية بيانات حذف تصدير", group: "الموارد والمجتمع" },
  { href: "/corrections", title: "سياسة التصحيح", desc: "كيف نصحّح أخطاءنا ومهلة الاستجابة.", keywords: "corrections تصحيح خطأ بلاغ", group: "الموارد والمجتمع" },
  { href: "/questions", title: "أسئلة وشُبهات", desc: "أشهر الأسئلة والردود الهادئة.", keywords: "questions اسئلة شبهات", group: "شبهات وردود" },
  { href: "/objections", title: "فهرس الشبهات", desc: "كلّ الشبهات في مكانٍ واحد.", keywords: "objections شبهات اعتراضات فهرس", group: "شبهات وردود" },
  { href: "/atheism-response", title: "الردّ على الإلحاد", desc: "أدلّة عقليّة على وجود الله.", keywords: "atheism الحاد ملحد", group: "شبهات وردود" },
  { href: "/science-quran", title: "العلم والقرآن", desc: "الإشارات العلميّة ومنهج التعامل معها.", keywords: "science علم قران اعجاز", group: "شبهات وردود" },
  { href: "/women-in-islam", title: "المرأة في الإسلام", desc: "الحقوق والشبهات.", keywords: "women المرأة حجاب حقوق", group: "شبهات وردود" },
  { href: "/jihad", title: "الجهاد", desc: "المعنى الشرعيّ وضوابطه.", keywords: "jihad جهاد قتال", group: "شبهات وردود" },
  { href: "/terrorism-islam", title: "الإسلام والإرهاب", desc: "موقف الشريعة من العنف.", keywords: "terrorism ارهاب عنف", group: "شبهات وردود" },
  { href: "/sharia-myths", title: "أساطير حول الشريعة", desc: "تصحيح المفاهيم عن الشريعة.", keywords: "sharia شريعة حدود", group: "شبهات وردود" },
  { href: "/slavery-islam", title: "الرقّ في الإسلام", desc: "السياق التاريخيّ والتحرير.", keywords: "slavery رق عبودية", group: "شبهات وردود" },
  { href: "/apostasy-freedom", title: "حرّيّة الاعتقاد والردّة", desc: "قراءة منصفة للمسألة.", keywords: "apostasy ردة حرية", group: "شبهات وردود" },
  { href: "/old-testament-violence", title: "العنف في الكتب السابقة", desc: "مقارنة نصّيّة هادئة.", keywords: "bible عهد قديم عنف", group: "شبهات وردود" },
  { href: "/for-christians", title: "للمسيحيّين", desc: "الثالوث، الصلب، حفظ النصّ.", keywords: "christians مسيحية عيسى", group: "مقارنة الأديان" },
  { href: "/for-atheists", title: "للملحدين", desc: "٦ أدلّة عقليّة.", keywords: "atheists ملحدين عقل", group: "مقارنة الأديان" },
  { href: "/judaism-islam", title: "اليهوديّة والإسلام", desc: "مقارنة هادئة.", keywords: "judaism يهودية", group: "مقارنة الأديان" },
  { href: "/hinduism-islam", title: "الهندوسيّة والإسلام", desc: "مقارنة هادئة.", keywords: "hinduism هندوسية", group: "مقارنة الأديان" },
  { href: "/buddhism-islam", title: "البوذيّة والإسلام", desc: "مقارنة هادئة.", keywords: "buddhism بوذية", group: "مقارنة الأديان" },
  { href: "/hereafter", title: "الآخرة", desc: "الحياة بعد الموت.", keywords: "hereafter اخرة جنة نار", group: "أركان الإيمان" },
  { href: "/qadar", title: "القدر", desc: "الإيمان بالقضاء والقدر.", keywords: "qadar قدر قضاء", group: "أركان الإيمان" },
  { href: "/hadith-authority", title: "حجّيّة السنّة", desc: "لماذا نأخذ بالحديث؟", keywords: "hadith سنة حديث حجية", group: "أركان الإيمان" },
  { href: "/prayer", title: "الصلاة والوضوء", desc: "دليل عمليّ مع أوقات الصلاة.", keywords: "prayer صلاة وضوء مواقيت", group: "بعد الشهادة" },
  { href: "/taharah", title: "الطهارة", desc: "الوضوء والغسل والنجاسات.", keywords: "taharah طهارة غسل وضوء", group: "بعد الشهادة" },
  { href: "/zakat", title: "الزكاة", desc: "النِّصاب وطريقة الحساب.", keywords: "zakat زكاة نصاب", group: "بعد الشهادة" },
  { href: "/fasting", title: "الصيام ورمضان", desc: "أحكام مبسّطة للصائم الجديد.", keywords: "fasting صيام رمضان", group: "بعد الشهادة" },
  { href: "/akhlaq", title: "الأخلاق", desc: "الصدق والرحمة وبرّ الوالدين.", keywords: "akhlaq اخلاق ادب", group: "بعد الشهادة" },
  { href: "/seerah", title: "السيرة النبويّة", desc: "خطّ زمنيّ لحياة النبيّ ﷺ.", keywords: "seerah سيرة محمد نبي", group: "بعد الشهادة" },
  { href: "/sahabah", title: "الصحابة", desc: "الجيل الأوّل من خلفيّات متنوّعة.", keywords: "sahabah صحابة بلال سلمان", group: "بعد الشهادة" },
  { href: "/tell-family", title: "كيف أخبر أهلي؟", desc: "دليل أمان وتواصل للمهتدي الجديد.", keywords: "family اهل عائلة اخبار", group: "بعد الشهادة" },
  { href: "/new-muslim-hub", title: "مركز المسلم الجديد", desc: "كلّ ما تحتاجه في أوّل الطريق.", keywords: "new muslim مسلم جديد مهتدي", group: "بعد الشهادة" },
  { href: "/new-muslim/plan", title: "خطّة ٤٠ يومًا", desc: "متابعة يوميّة للمهتدي الجديد.", keywords: "plan خطة 40 يوم متابعة", group: "بعد الشهادة" },
  { href: "/guidance-session", title: "حجز جلسة إرشاد", desc: "اختر وقتًا وتحدّث مع مرشد.", keywords: "session جلسة موعد ارشاد حجز booking", group: "الدعم البشريّ" },
  { href: "/buddy-match", title: "طلب مرشد", desc: "مرافقٌ يمشي معك أوّل الطريق.", keywords: "buddy مرشد رفيق", group: "الدعم البشريّ" },
  { href: "/contact", title: "تواصل معنا", desc: "أرسل سؤالك أو ملاحظتك.", keywords: "contact تواصل اتصال", group: "الدعم البشريّ" },
  { href: "/reflect", title: "بوّابة التأمّل", desc: "جلسات تأمّل قصيرة.", keywords: "reflect تأمل جلسات", group: "الموارد والمجتمع" },
  { href: "/resources", title: "المصادر الموثّقة", desc: "كتب وروابط معتمدة.", keywords: "resources مصادر مراجع", group: "الموارد والمجتمع" },
  { href: "/books", title: "الكتب", desc: "كتب الفطرة عن الإسلام ومعرفة الله والرسول ﷺ.", keywords: "books كتب كتاب الله الرسول محمد الاسلام مكتبة", group: "الموارد والمجتمع" },
  { href: "/osoul-books", title: "مكتبة أصول", desc: "كتب منهجيّة حسب المستوى.", keywords: "osoul كتب مكتبة اصول", group: "الموارد والمجتمع" },
  { href: "/why-bayyinah", title: "لماذا الفطرة؟", desc: "تموضع المنصّة ومقارنتها بمنصّات التعريف بالإسلام.", keywords: "why bayyinah تموضع مقارنة تميز", group: "الموارد والمجتمع" },
  { href: "/trusted-sources", title: "مصادر خارجية", desc: "جهات موصى بها.", keywords: "trusted شركاء جهات", group: "الموارد والمجتمع" },
  { href: "/advisory-board", title: "المصادر ومنهج المراجعة", desc: "من يراجع المحتوى.", keywords: "advisory مجلس مراجعة", group: "الموارد والمجتمع" },
  { href: "/donate", title: "تبرّع", desc: "ادعم الدعوة بصدقةٍ جارية.", keywords: "donate تبرع صدقة", group: "ادعم" },
  { href: "/waqf", title: "الوقف الرقميّ", desc: "وقفٌ يستمرّ أجره.", keywords: "waqf وقف", group: "ادعم" },
  { href: "/waqf-plans", title: "مخطّط دفع الوقف", desc: "دفعة واحدة أو شهريّ أو تقسيط.", keywords: "waqf plans تقسيط شهري خطة دفع", group: "ادعم" },
  { href: "/impact", title: "مؤشّرات الأثر", desc: "أعداد مسجّلة بلا تقديرات.", keywords: "impact اثر ارقام", group: "ادعم" },
  { href: "/transparency-board", title: "لوحة الشفافيّة الحيّة", desc: "إجمالي التبرّعات والدفعات المتحقّقة والمتبقّي لكلّ خطّة.", keywords: "transparency board لوحة شفافية دفعات متبقي live", group: "ادعم" },
  { href: "/reports", title: "تقارير أثر التبرّعات", desc: "تقارير شهريّة وسنويّة PDF لكلّ وجهة مع المصادر والمستندات.", keywords: "reports تقارير شهري سنوي pdf أثر مستندات", group: "ادعم" },
  { href: "/transparency", title: "الشفافيّة", desc: "أين تذهب التبرّعات.", keywords: "transparency شفافية تقارير", group: "ادعم" },
  { href: "/order-status", title: "تتبّع الطلب", desc: "حالة طلب الهديّة.", keywords: "order طلب تتبع هدية", group: "ادعم" },
  { href: "/map", title: "خريطة الموقع", desc: "فهرس منظّم لكلّ أقسام المنصّة.", keywords: "map خريطة فهرس صفحات sitemap", group: "الموارد والمجتمع" },
  { href: "/donation-status", title: "حالة التبرّع", desc: "تابع مراحل تبرّعك.", keywords: "donation حالة تبرع ايصال", group: "ادعم" },
  { href: "/en/about", title: "About Al-Fitrah (EN)", desc: "Who we are, our principles and funding — English.", keywords: "about english من نحن انجليزي", group: "الموارد والمجتمع" },
  { href: "/en/faq-non-muslims", title: "FAQ for non-Muslims (EN)", desc: "Sourced answers to the most common questions — English.", keywords: "faq english اسئلة انجليزي", group: "شبهات وردود" },
  { href: "/en/objections", title: "Objections index (EN)", desc: "Every objection answered, in English.", keywords: "objections english شبهات انجليزي", group: "شبهات وردود" },
  { href: "/en/prayer", title: "How to pray (EN)", desc: "Wudu and salah step by step — English.", keywords: "prayer salah wudu english صلاة انجليزي", group: "بعد الشهادة" },
  { href: "/en/quran-first-time", title: "Qur'an for the first time (EN)", desc: "Where to start reading — English.", keywords: "quran english قرآن انجليزي", group: "ابدأ من هنا" },
  { href: "/en/tell-family", title: "Telling your family (EN)", desc: "Disclosing your conversion with care — English.", keywords: "family english عائلة انجليزي", group: "بعد الشهادة" },
]);

function norm(s: string) {
  return s
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[ّـ]/g, "");
}

// بحث بالحال لا بالكلمة: عبارات يكتبها الزائر حين يصف شعوره، لا اسم الصفحة.
const INTENTS: { phrases: string[]; hrefs: string[] }[] = [
  { phrases: ["اشعر بالذنب", "ذنب", "ذنوبي", "تبت", "توبه", "ندمان", "guilt", "sin", "repent"], hrefs: ["/return-to-allah"] },
  { phrases: ["حزين", "مكتئب", "ضايق", "قلق", "خايف", "وحيد", "تعبان نفسيا", "sad", "anxious", "depressed", "lonely"], hrefs: ["/seeking-meaning", "/reflect"] },
  { phrases: ["مش لاقي معني", "لماذا انا هنا", "الهدف من الحياه", "فراغ", "meaning", "purpose"], hrefs: ["/seeking-meaning", "/islam-10"] },
  { phrases: ["عايز اسلم", "اريد ان اسلم", "كيف اسلم", "الشهاده", "convert", "become muslim", "shahada"], hrefs: ["/new-muslim-hub", "/islam-10"] },
  { phrases: ["اسلمت", "مسلم جديد", "اول يوم", "new muslim", "just converted"], hrefs: ["/new-muslim-hub", "/steadfast"] },
  { phrases: ["اهلي", "عائلتي", "ابويا", "امي", "family", "parents", "tell my family"], hrefs: ["/tell-family"] },
  { phrases: ["مش عارف اصلي", "كيف اصلي", "الصلاه", "how to pray", "prayer"], hrefs: ["/prayer", "/taharah"] },
  { phrases: ["عندي شك", "شكوك", "مش مقتنع", "doubt", "not convinced"], hrefs: ["/questions", "/objections"] },
  { phrases: ["ملحد", "لا ادري", "atheist", "agnostic", "god exist"], hrefs: ["/for-atheists", "/atheism-response"] },
  { phrases: ["مسيحي", "عيسي", "المسيح", "christian", "jesus", "bible"], hrefs: ["/for-christians"] },
  { phrases: ["ارهاب", "عنف", "terror", "violence", "jihad"], hrefs: ["/terrorism-islam", "/jihad"] },
  { phrases: ["المراه", "النساء", "حجاب", "women", "hijab"], hrefs: ["/women-in-islam"] },
  { phrases: ["رجعت اذنب", "مش ثابت", "ضعيف الايمان", "steadfast", "keep faith"], hrefs: ["/steadfast"] },
];

function intentHrefs(q: string): string[] {
  const hits: string[] = [];
  for (const it of INTENTS) {
    if (it.phrases.some((p) => q.includes(norm(p)))) hits.push(...it.hrefs);
  }
  return [...new Set(hits)];
}

export function searchSite(query: string): SiteEntry[] {
  const q = norm(query.trim());
  if (!q) return SITE_INDEX.slice(0, 8);
  const tokens = q.split(/\s+/).filter(Boolean);
  const intents = intentHrefs(q);
  const byIntent = intents
    .map((h) => SITE_INDEX.find((e) => e.href === h))
    .filter((e): e is SiteEntry => Boolean(e));

  const byText = SITE_INDEX.map((e) => {
    const hay = norm(`${e.title} ${e.desc} ${e.keywords} ${e.href} ${e.group}`);
    let score = 0;
    for (const t of tokens) {
      if (!hay.includes(t)) return { e, score: -1 };
      score += norm(e.title).includes(t) ? 3 : 1;
    }
    return { e, score };
  })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.e);

  const seen = new Set<string>();
  return [...byIntent, ...byText]
    .filter((e) => (seen.has(e.href) ? false : (seen.add(e.href), true)))
    .slice(0, 12);
}

/**
 * شجرة المفاهيم: كلّ مفهوم جذر له فروع (أسئلة فرعيّة) وصفحات مرتبطة،
 * ثم «مسار الدعوة» الذي ينتمي إليه — لربط نتيجة البحث بالخطوة التالية.
 */
export type ConceptNode = {
  id: string;
  ar: string;
  en: string;
  path: string; // مسار الدعوة المرتبط
  pathLabel: string;
  words: string[];
  children: { ar: string; href: string }[];
};

export const CONCEPT_TREE: ConceptNode[] = [
  {
    id: "god",
    ar: "الإيمان بالله",
    en: "Belief in God",
    path: "/islam-10",
    pathLabel: "مسار: غير مسلم — أستكشف",
    words: ["الله", "اله", "خالق", "وجود", "توحيد", "god", "allah", "creator", "tawhid"],
    children: [
      { ar: "أدلّة وجود الله", href: "/atheism-response" },
      { ar: "الإسلام في ١٠ دقائق", href: "/islam-10" },
      { ar: "للملحدين", href: "/for-atheists" },
      { ar: "القدر", href: "/qadar" },
    ],
  },
  {
    id: "quran",
    ar: "القرآن والوحي",
    en: "Quran & revelation",
    path: "/quran-first-time",
    pathLabel: "مسار: غير مسلم — أستكشف",
    words: ["قران", "قرآن", "وحي", "سوره", "تلاوه", "quran", "revelation", "surah"],
    children: [
      { ar: "القرآن لأوّل مرّة", href: "/quran-first-time" },
      { ar: "العلم والقرآن", href: "/science-quran" },
      { ar: "حجّيّة السنّة", href: "/hadith-authority" },
    ],
  },
  {
    id: "prophet",
    ar: "النبيّ ﷺ والسنّة",
    en: "The Prophet & Sunnah",
    path: "/seerah",
    pathLabel: "مسار: مسلم جديد",
    words: ["محمد", "النبي", "الرسول", "سيره", "حديث", "سنه", "prophet", "muhammad", "seerah", "hadith"],
    children: [
      { ar: "السيرة النبويّة", href: "/seerah" },
      { ar: "حجّيّة السنّة", href: "/hadith-authority" },
      { ar: "الصحابة", href: "/sahabah" },
    ],
  },
  {
    id: "worship",
    ar: "العبادة العمليّة",
    en: "Practical worship",
    path: "/prayer",
    pathLabel: "مسار: مسلم جديد",
    words: ["صلاه", "وضوء", "غسل", "صيام", "رمضان", "زكاه", "عباده", "prayer", "wudu", "fasting", "zakat"],
    children: [
      { ar: "الصلاة والوضوء", href: "/prayer" },
      { ar: "الطهارة", href: "/taharah" },
      { ar: "الصيام ورمضان", href: "/fasting" },
      { ar: "الزكاة", href: "/zakat" },
    ],
  },
  {
    id: "doubts",
    ar: "الشبهات والاعتراضات",
    en: "Doubts & objections",
    path: "/questions",
    pathLabel: "مسار: غير مسلم — أستكشف",
    words: ["شبهه", "شبهات", "اعتراض", "شك", "عنف", "ارهاب", "جهاد", "رق", "حريه", "doubt", "objection", "violence"],
    children: [
      { ar: "أسئلة وشُبهات", href: "/questions" },
      { ar: "فهرس الشبهات", href: "/objections" },
      { ar: "الإسلام والإرهاب", href: "/terrorism-islam" },
      { ar: "الجهاد", href: "/jihad" },
      { ar: "حرّيّة الاعتقاد والردّة", href: "/apostasy-freedom" },
    ],
  },
  {
    id: "religions",
    ar: "مقارنة الأديان",
    en: "Comparative religion",
    path: "/for-christians",
    pathLabel: "مسار: غير مسلم — أستكشف",
    words: ["مسيحيه", "مسيحي", "عيسي", "يهوديه", "هندوسيه", "بوذيه", "انجيل", "christian", "jesus", "judaism", "hindu", "buddh"],
    children: [
      { ar: "للمسيحيّين", href: "/for-christians" },
      { ar: "اليهوديّة والإسلام", href: "/judaism-islam" },
      { ar: "الهندوسيّة والإسلام", href: "/hinduism-islam" },
      { ar: "البوذيّة والإسلام", href: "/buddhism-islam" },
    ],
  },
  {
    id: "convert",
    ar: "الدخول في الإسلام",
    en: "Becoming Muslim",
    path: "/new-muslim-hub",
    pathLabel: "مسار: مقتنع — على عتبة الشهادة",
    words: ["اسلم", "شهاده", "اعتنق", "مسلم جديد", "convert", "shahada", "new muslim"],
    children: [
      { ar: "دليل المسلم الجديد", href: "/new-muslim-hub" },
      { ar: "كيف أخبر أهلي؟", href: "/tell-family" },
      { ar: "برنامج «أثبت»", href: "/steadfast" },
      { ar: "تحدَّث إلى مرافق", href: "/companions" },
    ],
  },
  {
    id: "return",
    ar: "التوبة والعودة",
    en: "Repentance & return",
    path: "/return-to-allah",
    pathLabel: "مسار: متردّد أو مبتعد",
    words: ["توبه", "ذنب", "ذنوب", "فتور", "بعيد", "رجوع", "repent", "sin", "guilt", "return"],
    children: [
      { ar: "عودة إلى الله", href: "/return-to-allah" },
      { ar: "بوّابة التأمل", href: "/reflect" },
      { ar: "برنامج «أثبت»", href: "/steadfast" },
    ],
  },
  {
    id: "life",
    ar: "الحياة والأسرة والنفس",
    en: "Life, family & self",
    path: "/akhlaq",
    pathLabel: "مسار: مسلم جديد",
    words: ["اسره", "اهل", "زواج", "المراه", "قلق", "حزن", "اخلاق", "غضب", "family", "women", "anxiety", "character"],
    children: [
      { ar: "الأخلاق", href: "/akhlaq" },
      { ar: "كيف أخبر أهلي؟", href: "/tell-family" },
      { ar: "المرأة في الإسلام", href: "/women-in-islam" },
      { ar: "أبحث عن معنى", href: "/seeking-meaning" },
    ],
  },
  {
    id: "dawah",
    ar: "الدعوة ونفع الآخرين",
    en: "Dawah & serving others",
    path: "/playbook",
    pathLabel: "مسار: ممارس",
    words: ["دعوه", "داعيه", "اقنع", "اصدقاء", "هديه", "وقف", "dawah", "invite", "gift", "waqf"],
    children: [
      { ar: "دليل الداعية", href: "/playbook" },
      { ar: "أهدِ صندوق المسلم الجديد", href: "/gift-send" },
      ...withoutPausedLinks([{ ar: "وقف وصدقة جارية", href: "/waqf" }]),
    ],
  },
];

/** يُرجع فروع شجرة المفاهيم المطابقة لاستعلام الزائر. */
export function conceptsFor(query: string): ConceptNode[] {
  const q = norm(query.trim());
  if (!q) return CONCEPT_TREE.slice(0, 4);
  return CONCEPT_TREE.filter(
    (c) =>
      c.words.some((w) => q.includes(norm(w)) || norm(w).includes(q)) ||
      norm(c.ar).includes(q) ||
      norm(c.en).includes(q),
  );
}
