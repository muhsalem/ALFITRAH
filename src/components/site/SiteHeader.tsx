import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Moon, Sun, Menu, Globe } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { LANG_LIST } from "@/lib/translations";
import { Logomark } from "@/components/site/Logomark";
import { SiteSearch } from "@/components/site/SiteSearch";
import { setLangPref, applyDocumentLang } from "@/lib/lang-pref";


type Lang = "ar" | "en";

type NavItem = { href: string; label: string };
type NavGroup = { title: string; items: NavItem[] };

const GROUPS: Record<Lang, NavGroup[]> = {
  ar: [
    {
      title: "ابدأ من هنا",
      items: [
        { href: "/explore", label: "استكشِف" },
        { href: "/learning-path", label: "مسار تعلّم تفاعليّ" },
        { href: "/guidance-session", label: "احجز جلسة إرشاد" },
        { href: "/favorites", label: "آياتي المفضّلة" },
        { href: "/seeking-meaning", label: "أبحث عن معنى" },
        { href: "/questions", label: "أسئلة وشُبهات" },
        { href: "/new-muslim-hub", label: "المسلم الجديد" },
        { href: "/islam-10", label: "الإسلام في ١٠ دقائق" },
        { href: "/return-to-allah", label: "عودة إلى الله" },
        { href: "/steadfast", label: "برنامج «أثبت»" },
        { href: "/glossary", label: "المعجم الإسلاميّ" },
        { href: "/quran-first-time", label: "القرآن لأوّل مرّة" },
        { href: "/stories", label: "قصص من اهتدى" },

        { href: "#why", label: "لماذا الإسلام؟" },
        { href: "#shahada", label: "الشهادة" },
        { href: "#pre-faq", label: "قبل الشهادة" },
        { href: "/journey", label: "المسار" },
      ],
    },
    {
      title: "أركان الإيمان",
      items: [
        { href: "#allah", label: "الله" },
        { href: "#prophet", label: "محمد ﷺ" },
        { href: "#jesus", label: "عيسى" },
        { href: "#listen", label: "القرآن" },
        { href: "#hadith", label: "الحديث" },
        { href: "/hereafter", label: "الآخرة" },
        { href: "/qadar", label: "القدر" },
        { href: "/hadith-authority", label: "حجّيّة السنّة" },
      ],
    },
    {
      title: "شبهات وردود",
      items: [
        { href: "/objections", label: "فهرس الشبهات" },
        { href: "#doubts", label: "شبهات عامّة" },
        { href: "/atheism-response", label: "الردّ على الإلحاد" },
        { href: "/agnostic", label: "للاأدريّين" },
        { href: "/science-quran", label: "العلم والقرآن" },
        { href: "/terrorism-islam", label: "الإرهاب" },
        { href: "/jihad", label: "الجهاد" },
        { href: "/sharia-myths", label: "الشريعة" },
        { href: "/women-in-islam", label: "المرأة" },
        { href: "/slavery-islam", label: "الرقّ" },
        { href: "/apostasy-freedom", label: "حرّيّة الاعتقاد" },
        { href: "/old-testament-violence", label: "العنف في الكتب" },
      ],
    },
    {
      title: "مقارنة الأديان",
      items: [
        { href: "/judaism-islam", label: "اليهوديّة" },
        { href: "/hinduism-islam", label: "الهندوسيّة" },
        { href: "/buddhism-islam", label: "البوذيّة" },
      ],
    },
    {
      title: "بعد الشهادة",
      items: [
        { href: "/prayer", label: "الصلاة والوضوء" },
        { href: "/taharah", label: "الطهارة" },
        { href: "/zakat", label: "الزكاة" },
        { href: "/fasting", label: "الصيام ورمضان" },
        { href: "/akhlaq", label: "الأخلاق" },
        { href: "/seerah", label: "السيرة النبويّة" },
        { href: "/sahabah", label: "الصحابة" },
        { href: "/tell-family", label: "كيف أخبر أهلي؟" },
        { href: "#bundle", label: "الحقيبة" },
        { href: "#gift", label: "الهديّة" },
        { href: "#sects", label: "تحذير من الفرق" },
        { href: "#live", label: "دردشة مع داعية" },
        { href: "/buddy-match", label: "طلب مرشد" },
      ],
    },
    {
      title: "الموارد والمجتمع",
      items: [
        { href: "/resources", label: "المصادر" },
        { href: "/why-bayyinah", label: "لماذا البيّنة؟" },
        { href: "/trusted-sources", label: "شركاء موثوقون" },
        { href: "/osoul-books", label: "مكتبة أصول" },
        { href: "/advisory-board", label: "المجلس الاستشاريّ" },
        { href: "/playbook", label: "دليل الداعية" },
        { href: "/ai-policy", label: "حوكمة المساعد الآليّ" },
        { href: "/safeguarding", label: "الحماية والسلامة" },
        { href: "/corrections", label: "سياسة التصحيح" },
        { href: "/privacy-settings", label: "إعدادات الخصوصيّة" },
        { href: "/#downloads", label: "تنزيلات" },
        { href: "/order-status", label: "تتبّع الطلب" },
      ],
    },
    {
      title: "ادعم واتّصل",
      items: [
        { href: "/donate", label: "تبرّع" },
        { href: "/waqf", label: "الوقف الرقميّ" },
        { href: "/waqf-plans", label: "مخطّط دفع الوقف" },
        { href: "/transparency", label: "الشفافيّة" },
        { href: "/transparency-board", label: "لوحة الشفافيّة الحيّة" },
        { href: "/reports", label: "تقارير الأثر (PDF)" },
        { href: "#contact", label: "تواصل" },
      ],
    },
  ],
  en: [
    {
      title: "Start here",
      items: [
        { href: "/explore", label: "Explore" },
        { href: "/learning-path", label: "Learning Path" },
        { href: "/guidance-session", label: "Book a Session" },
        { href: "/questions", label: "Questions & Doubts" },
        { href: "/new-muslim-hub", label: "New Muslim Hub" },

        { href: "#why", label: "Why Islam?" },
        { href: "#shahada", label: "Shahada" },
        { href: "#pre-faq", label: "Before Shahada" },
        { href: "/journey", label: "Journey" },
      ],
    },
    {
      title: "Pillars of Faith",
      items: [
        { href: "#allah", label: "Allah" },
        { href: "#prophet", label: "Muhammad ﷺ" },
        { href: "#jesus", label: "Jesus" },
        { href: "#listen", label: "Qur'an" },
        { href: "#hadith", label: "Hadith" },
        { href: "/en/hereafter", label: "Hereafter" },
        { href: "/en/qadar", label: "Divine Decree" },
        { href: "/en/hadith-authority", label: "Sunnah" },
      ],
    },
    {
      title: "Doubts & Answers",
      items: [
        { href: "#doubts", label: "Common Doubts" },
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
      title: "Comparative Religion",
      items: [
        { href: "/for-christians", label: "For Christians" },
        { href: "/en/judaism-islam", label: "Judaism" },
        { href: "/en/hinduism-islam", label: "Hinduism" },
        { href: "/en/buddhism-islam", label: "Buddhism" },
      ],
    },
    {
      title: "After Shahada",
      items: [
        { href: "#prayer", label: "Prayer" },
        { href: "#bundle", label: "Starter Pack" },
        { href: "#gift", label: "Free Gift" },
        { href: "#sects", label: "Sect Warning" },
        { href: "#live", label: "Chat with a Mentor" },
        { href: "/en/buddy-match", label: "Request Buddy" },
      ],
    },
    {
      title: "Resources & Community",
      items: [
        { href: "/resources", label: "Resources" },
        { href: "/en/why-bayyinah", label: "Why Al-Bayyinah?" },
        { href: "/trusted-sources", label: "Trusted Partners" },
        { href: "/en/advisory-board", label: "Advisory Board" },
        { href: "/#downloads", label: "Downloads" },
        { href: "/order-status", label: "Track Order" },
      ],
    },
    {
      title: "Support & Contact",
      items: [
        { href: "/donate", label: "Donate" },
        { href: "/waqf", label: "Digital Waqf" },
        { href: "/en/transparency", label: "Transparency" },
        { href: "#contact", label: "Contact" },
      ],
    },
  ],
};

// Only the 3 most essential items shown inline on desktop first-view.
// Everything else lives in the hamburger to reduce cognitive overload.
const PRIMARY_HREFS = new Set([
  "/explore",
  "/learning-path",
  "/questions",
  "/new-muslim-hub",
  "#shahada",
]);


function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);
  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("noor-theme", next ? "dark" : "light");
    } catch {}
  }
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      aria-pressed={dark}
      className="w-9 h-9 rounded-full border border-border/60 flex items-center justify-center hover:border-gold/60 transition"
    >
      {dark ? <Sun className="w-4 h-4 text-gold" /> : <Moon className="w-4 h-4 text-primary" />}
    </button>
  );
}

function LanguageMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Choose language"
        className="w-9 h-9 rounded-full border border-border/60 flex items-center justify-center hover:border-gold/60 transition"
      >
        <Globe className="w-4 h-4" />
      </button>
      {open && (
        <div className="absolute end-0 mt-2 w-52 max-h-[70vh] overflow-auto rounded-xl border border-border/60 bg-background/95 backdrop-blur-xl shadow-elegant py-2 z-50">
          {LANG_LIST.map((l) => (
            <Link
              key={l.code}
              to={l.to}
              onClick={() => {
                setLangPref(l.code);
                setOpen(false);
              }}
              className="block px-4 py-2 text-sm hover:bg-accent hover:text-gold transition"
            >
              {l.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

// Map an AR path to its EN counterpart (and vice versa) so the toggle stays on the same page.
const BILINGUAL_ROUTES = [
  "judaism-islam",
  "hinduism-islam",
  "buddhism-islam",
  "atheism-response",
  "old-testament-violence",
  "buddy-match",
  "advisory-board",
  "transparency",
  "science-quran",
  "terrorism-islam",
  "women-in-islam",
  "jihad",
  "sharia-myths",
  "hereafter",
  "qadar",
  "hadith-authority",
  "slavery-islam",
  "apostasy-freedom",
];

function counterpartHref(currentPath: string | undefined, target: Lang): string {
  if (!currentPath) return target === "en" ? "/en" : "/";
  const stripped = currentPath.replace(/\/$/, "");
  if (target === "en") {
    for (const slug of BILINGUAL_ROUTES) {
      if (stripped === `/${slug}`) return `/en/${slug}`;
    }
    return "/en";
  }
  // target ar
  for (const slug of BILINGUAL_ROUTES) {
    if (stripped === `/en/${slug}`) return `/${slug}`;
  }
  return "/";
}

export function SiteHeader({ lang = "ar" }: { lang?: Lang }) {
  const groups = GROUPS[lang];
  const isAr = lang === "ar";
  const ctaHref = "#shahada";
  const cta = isAr ? "ابدأ الرحلة" : "Begin the journey";
  const otherLang: Lang = isAr ? "en" : "ar";
  const otherLabel = isAr ? "EN" : "ع";
  const [open, setOpen] = useState(false);
  const [otherTo, setOtherTo] = useState<string>(isAr ? "/en" : "/");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setOtherTo(counterpartHref(window.location.pathname, otherLang));
    }
  }, [otherLang]);

  useEffect(() => {
    setLangPref(lang);
    applyDocumentLang(lang);
  }, [lang]);

  const inlineNav = groups
    .flatMap((g) => g.items)
    .filter((i) => PRIMARY_HREFS.has(i.href));

  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/40">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <Link to={isAr ? "/" : "/en"} className="flex items-center gap-2 shrink-0 group">
          <Logomark className="w-9 h-9 transition-transform duration-500 ease-out group-hover:rotate-45" />
          <span className={`font-display text-lg font-semibold text-primary tracking-widest ${isAr ? "font-arabic" : ""}`}>{isAr ? "البيّنة" : "AL-BAYYINAH"}</span>
        </Link>

        <nav
          className={`hidden lg:flex items-center gap-5 text-sm text-foreground/80 ${isAr ? "font-arabic" : ""}`}
        >
          {inlineNav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-gold transition whitespace-nowrap">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <SiteSearch lang={lang} />
          <LanguageMenu />

          <a
            href={otherTo}
            onClick={() => setLangPref(otherLang)}
            aria-label={`Switch to ${otherLang}`}
            className="text-xs font-display font-bold tracking-widest px-3 h-9 inline-flex items-center rounded-full border border-border/60 hover:border-gold/60 hover:text-gold transition"
          >
            {otherLabel}
          </a>
          <ThemeToggle />
          <a
            href={ctaHref}
            className="hidden md:inline-flex items-center px-5 h-9 rounded-full bg-gold-gradient text-white text-sm font-semibold hover:shadow-glow transition-shadow"
          >
            {cta}
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                aria-label="Open menu"
                className="w-9 h-9 rounded-full border border-border/60 flex items-center justify-center hover:border-gold/60 transition"
              >
                <Menu className="w-4 h-4" />
              </button>
            </SheetTrigger>
            <SheetContent
              side={isAr ? "right" : "left"}
              className="w-[320px] bg-background overflow-y-auto"
            >
              <SheetTitle className="font-display text-primary tracking-widest text-base">
                {isAr ? "البيّنة" : "AL-BAYYINAH — البيّنة"}
              </SheetTitle>
              <nav
                className={`mt-6 flex flex-col gap-6 ${isAr ? "font-arabic text-right" : ""}`}
                dir={isAr ? "rtl" : "ltr"}
              >
                {groups.map((group) => (
                  <div key={group.title}>
                    <h3 className="px-2 mb-2 text-[10px] tracking-[0.3em] uppercase font-display text-gold/80">
                      {group.title}
                    </h3>
                    <div className="flex flex-col gap-0.5">
                      {group.items.map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="px-3 py-2 rounded-lg text-sm text-foreground/85 hover:bg-accent hover:text-gold transition"
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
                <a
                  href={ctaHref}
                  onClick={() => setOpen(false)}
                  className="mt-2 px-5 py-3 rounded-full bg-gold-gradient text-white text-sm font-semibold text-center"
                >
                  {cta}
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
