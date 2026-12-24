// Single source of truth for the site's information architecture.
// Used by the header menu, the footer, and the /map page so that every
// surface stays consistent and ordered.

import { withoutPausedLinks } from "./fundraising";

export type NavItem = { href: string; label: string; desc?: string };
export type NavGroup = { id: string; title: string; items: NavItem[] };

export type NavLang = "ar" | "en";

// Hash targets live on the home page, so they are always prefixed with "/"
// to keep them working from any route.
const ALL_NAV_GROUPS: Record<NavLang, NavGroup[]> = {
  ar: [
    {
      id: "start",
      title: "ابدأ من هنا",
      items: [
        { href: "/explore", label: "استكشِف", desc: "جولة هادئة في الإسلام بلا ضغط." },
        { href: "/where-are-you", label: "أين أنت الآن؟", desc: "اختر حالتك ونوجّهك فورًا." },
        { href: "/islam-10", label: "الإسلام في ١٠ دقائق", desc: "تعريف سريع ومبسّط." },
        { href: "/learning-path", label: "مسار تعلّم تفاعليّ", desc: "خطوات مرتّبة حسب حالتك." },
        { href: "/journey", label: "المسار الموجَّه", desc: "٤ مسارات مع حفظ التقدّم." },
        { href: "/seeking-meaning", label: "أبحث عن معنى", desc: "أسئلة المعنى والسكينة." },
        { href: "/quran-first-time", label: "القرآن لأوّل مرّة", desc: "من أين تبدأ القراءة." },
        { href: "/stories", label: "قصص من اهتدى", desc: "شهادات حقيقيّة." },
        { href: "/#shahada", label: "الشهادة", desc: "كيف تُسلم الآن." },
      ],
    },
    {
      id: "faith",
      title: "أركان الإيمان",
      items: [
        { href: "/#allah", label: "الله" },
        { href: "/#prophet", label: "محمد ﷺ" },
        { href: "/#jesus", label: "عيسى عليه السلام" },
        { href: "/#listen", label: "القرآن" },
        { href: "/#hadith", label: "الحديث" },
        { href: "/hereafter", label: "الآخرة" },
        { href: "/qadar", label: "القدر" },
        { href: "/hadith-authority", label: "حجّيّة السنّة" },
      ],
    },
    {
      id: "doubts",
      title: "شبهات وردود",
      items: [
        { href: "/objections", label: "فهرس الشبهات", desc: "كلّ الشبهات في مكانٍ واحد." },
        { href: "/questions", label: "أسئلة شائعة" },
        { href: "/atheism-response", label: "الردّ على الإلحاد" },
        { href: "/agnostic", label: "للاأدريّين" },
        { href: "/science-quran", label: "العلم والقرآن" },
        { href: "/terrorism-islam", label: "الإرهاب" },
        { href: "/jihad", label: "الجهاد" },
        { href: "/sharia-myths", label: "الشريعة" },
        { href: "/women-in-islam", label: "المرأة" },
        { href: "/slavery-islam", label: "الرقّ" },
        { href: "/apostasy-freedom", label: "حرّيّة الاعتقاد" },
        { href: "/old-testament-violence", label: "العنف في الكتب السابقة" },
      ],
    },
    {
      id: "compare",
      title: "مقارنة الأديان",
      items: [
        { href: "/for-christians", label: "للمسيحيّين" },
        { href: "/for-atheists", label: "للملحدين" },
        { href: "/judaism-islam", label: "اليهوديّة" },
        { href: "/hinduism-islam", label: "الهندوسيّة" },
        { href: "/buddhism-islam", label: "البوذيّة" },
      ],
    },
    {
      id: "after",
      title: "بعد الشهادة",
      items: [
        { href: "/new-muslim-hub", label: "مركز المسلم الجديد", desc: "كلّ ما تحتاجه أوّل الطريق." },
        { href: "/new-muslim/plan", label: "خطّة ٤٠ يومًا" },
        { href: "/steadfast", label: "برنامج «أثبت»" },
        { href: "/ghurba", label: "الغُربة والثبات" },
        { href: "/battles", label: "الغزوات في السيرة" },
        { href: "/prayer", label: "الصلاة والوضوء" },
        { href: "/taharah", label: "الطهارة" },
        { href: "/zakat", label: "الزكاة" },
        { href: "/fasting", label: "الصيام ورمضان" },
        { href: "/akhlaq", label: "الأخلاق" },
        { href: "/seerah", label: "السيرة النبويّة" },
        { href: "/sahabah", label: "الصحابة" },
        { href: "/tell-family", label: "كيف أخبر أهلي؟" },
        { href: "/return-to-allah", label: "عودة إلى الله" },
      ],
    },
    {
      id: "support",
      title: "الدعم البشريّ",
      items: [
        { href: "/guidance-session", label: "احجز جلسة إرشاد" },
        { href: "/buddy-match", label: "طلب مرشد مرافق" },
        { href: "/#live", label: "دردشة مع داعية" },
        { href: "/#gift", label: "الهديّة المجّانيّة" },
        { href: "/order-status", label: "تتبّع الطلب" },
        { href: "/contact", label: "تواصل معنا" },
      ],
    },
    {
      id: "resources",
      title: "الموارد والمجتمع",
      items: [
        { href: "/books", label: "الكتب" },
        { href: "/resources", label: "المصادر الموثّقة" },
        { href: "/glossary", label: "المعجم الإسلاميّ" },
        { href: "/osoul-books", label: "مكتبة أصول" },
        { href: "/favorites", label: "آياتي المفضّلة" },
        { href: "/reflect", label: "بوّابة التأمّل" },
        { href: "/trusted-sources", label: "مصادر خارجية" },
        { href: "/reviewed-references", label: "المصادر وحالة المراجعة" },
        { href: "/advisory-board", label: "المصادر ومنهج المراجعة" },
        { href: "/why-bayyinah", label: "لماذا الفطرة؟" },
        { href: "/playbook", label: "دليل الداعية" },
        { href: "/map", label: "خريطة الموقع" },
      ],
    },
    {
      id: "give",
      title: "ادعم واتّصل",
      items: [
        { href: "/donate", label: "تبرّع" },
        { href: "/waqf", label: "الوقف الرقميّ" },
        { href: "/waqf-plans", label: "مخطّط دفع الوقف" },
        { href: "/impact", label: "مؤشّرات الأثر" },
        { href: "/transparency", label: "الشفافيّة" },
        { href: "/transparency-board", label: "لوحة الشفافيّة الحيّة" },
        { href: "/reports", label: "تقارير الأثر (PDF)" },
      ],
    },
    {
      id: "policies",
      title: "السياسات",
      items: [
        { href: "/about", label: "من نحن" },
        { href: "/privacy", label: "سياسة الخصوصيّة" },
        { href: "/privacy-settings", label: "إعدادات الخصوصيّة" },
        { href: "/terms", label: "شروط الاستخدام" },
        { href: "/ai-policy", label: "حوكمة المساعد الآليّ" },
        { href: "/safeguarding", label: "الحماية والسلامة" },
        { href: "/corrections", label: "سياسة التصحيح" },
      ],
    },
  ],
  en: [
    {
      id: "start",
      title: "Start here",
      items: [
        { href: "/explore", label: "Explore", desc: "A calm tour of Islam." },
        { href: "/en/where-are-you", label: "Where are you now?" },
        { href: "/en/islam-10", label: "Islam in 10 minutes" },
        { href: "/en/quran-first-time", label: "Qur'an for the first time" },
        { href: "/learning-path", label: "Learning Path" },
        { href: "/en/faq-non-muslims", label: "FAQ for non-Muslims" },
        { href: "/en/objections", label: "Objections index" },
        { href: "/new-muslim-hub", label: "New Muslim Hub" },
        { href: "/#shahada", label: "Shahada" },
        { href: "/journey", label: "Journey" },
      ],
    },
    {
      id: "faith",
      title: "Pillars of Faith",
      items: [
        { href: "/#allah", label: "Allah" },
        { href: "/#prophet", label: "Muhammad ﷺ" },
        { href: "/#jesus", label: "Jesus" },
        { href: "/#listen", label: "Qur'an" },
        { href: "/#hadith", label: "Hadith" },
        { href: "/en/hereafter", label: "Hereafter" },
        { href: "/en/qadar", label: "Divine Decree" },
        { href: "/en/hadith-authority", label: "Sunnah" },
      ],
    },
    {
      id: "doubts",
      title: "Doubts & Answers",
      items: [
        { href: "/en/objections", label: "All objections" },
        { href: "/en/atheism-response", label: "Atheism" },
        { href: "/for-atheists", label: "Is there a God?" },
        { href: "/en/science-quran", label: "Science & Qur'an" },
        { href: "/en/terrorism-islam", label: "Terrorism?" },
        { href: "/en/jihad", label: "Jihad" },
        { href: "/en/sharia-myths", label: "Sharia" },
        { href: "/en/women-in-islam", label: "Women" },
        { href: "/en/slavery-islam", label: "Slavery" },
        { href: "/en/apostasy-freedom", label: "Freedom of Faith" },
        { href: "/en/old-testament-violence", label: "OT vs Qur'an" },
      ],
    },
    {
      id: "compare",
      title: "Comparative Religion",
      items: [
        { href: "/for-christians", label: "For Christians" },
        { href: "/en/judaism-islam", label: "Judaism" },
        { href: "/en/hinduism-islam", label: "Hinduism" },
        { href: "/en/buddhism-islam", label: "Buddhism" },
      ],
    },
    {
      id: "after",
      title: "After Shahada",
      items: [
        { href: "/en/prayer", label: "How to pray" },
        { href: "/en/tell-family", label: "Telling your family" },
        { href: "/en/steadfast", label: "Steadfast programme" },
        { href: "/en/return-to-allah", label: "Return to God" },
        { href: "/#bundle", label: "Starter Pack" },
        { href: "/#gift", label: "Free Gift" },
        { href: "/en/buddy-match", label: "Request Buddy" },
        { href: "/order-status", label: "Track Order" },
      ],
    },
    {
      id: "resources",
      title: "Resources & Community",
      items: [
        { href: "/books", label: "Books (Arabic)" },
        { href: "/resources", label: "Resources" },
        { href: "/en/why-bayyinah", label: "Why Al-Fitrah?" },
        { href: "/trusted-sources", label: "External Resources" },
        { href: "/en/advisory-board", label: "Scholarly Resources" },
        { href: "/map", label: "Site map" },
      ],
    },
    {
      id: "give",
      title: "Support & Contact",
      items: [
        { href: "/donate", label: "Donate" },
        { href: "/waqf", label: "Digital Waqf" },
        { href: "/en/transparency", label: "Transparency" },
        { href: "/contact", label: "Contact" },
      ],
    },
    {
      id: "policies",
      title: "Policies",
      items: [
        { href: "/en/about", label: "About" },
        { href: "/privacy", label: "Privacy" },
        { href: "/terms", label: "Terms" },
      ],
    },
  ],
};

const openGroups = (groups: NavGroup[]): NavGroup[] =>
  groups.map((g) => ({ ...g, items: withoutPausedLinks(g.items) }));

export const NAV_GROUPS: Record<NavLang, NavGroup[]> = {
  ar: openGroups(ALL_NAV_GROUPS.ar),
  en: openGroups(ALL_NAV_GROUPS.en),
};

// Items shown inline in the desktop header (kept short on purpose).
const ALL_PRIMARY_NAV: Record<NavLang, NavItem[]> = {
  ar: [
    { href: "/explore", label: "استكشِف" },
    { href: "/learning-path", label: "مسار التعلّم" },
    { href: "/questions", label: "أسئلة وشُبهات" },
    { href: "/books", label: "الكتب" },
    { href: "/new-muslim-hub", label: "المسلم الجديد" },
    { href: "/donate", label: "ادعم" },
  ],
  en: [
    { href: "/explore", label: "Explore" },
    { href: "/learning-path", label: "Learning Path" },
    { href: "/questions", label: "Questions" },
    { href: "/books", label: "Books" },
    { href: "/new-muslim-hub", label: "New Muslim" },
    { href: "/donate", label: "Support" },
  ],
};

export const PRIMARY_NAV: Record<NavLang, NavItem[]> = {
  ar: withoutPausedLinks(ALL_PRIMARY_NAV.ar),
  en: withoutPausedLinks(ALL_PRIMARY_NAV.en),
};

// Compact footer columns (subset of the full IA, in a stable order).
export const FOOTER_GROUP_IDS = ["start", "doubts", "after", "give", "policies"] as const;
