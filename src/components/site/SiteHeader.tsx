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

type Lang = "ar" | "en";

const NAV = {
  ar: [
    { href: "#explore", label: "استكشف" },
    { href: "#allah", label: "الله" },
    { href: "#prophet", label: "محمد ﷺ" },
    { href: "#why", label: "لماذا الإسلام؟" },
    { href: "#doubts", label: "شبهات" },
    { href: "#jesus", label: "عيسى" },
    { href: "#listen", label: "القرآن" },
    { href: "#hadith", label: "الحديث" },
    { href: "#shahada", label: "الشهادة" },
    { href: "#pre-faq", label: "قبل الشهادة" },
    { href: "#prayer", label: "الصلاة" },
    { href: "#journey", label: "الرحلة" },
    { href: "#bundle", label: "الحقيبة" },
    { href: "#gift", label: "الهديّة" },
    { href: "#sects", label: "تحذير" },
    { href: "#live", label: "داعية" },
    { href: "/journey", label: "المسار" },
    { href: "/resources", label: "المصادر" },
    { href: "/trusted-sources", label: "شركاء موثوقون" },
    { href: "/advisory-board", label: "المجلس الاستشاريّ" },
    { href: "/buddy-match", label: "طلب مرشد" },
    { href: "/hereafter", label: "الآخرة" },
    { href: "/qadar", label: "القدر" },
    { href: "/hadith-authority", label: "حجّيّة السنّة" },
    { href: "/terrorism-islam", label: "الإرهاب" },
    { href: "/women-in-islam", label: "المرأة" },
    { href: "/science-quran", label: "العلم والقرآن" },
    { href: "/slavery-islam", label: "الرقّ" },
    { href: "/apostasy-freedom", label: "حرّيّة الاعتقاد" },
    { href: "/judaism-islam", label: "اليهوديّة" },
    { href: "/hinduism-islam", label: "الهندوسيّة" },
    { href: "/buddhism-islam", label: "البوذيّة" },
    { href: "/atheism-response", label: "الردّ على الإلحاد" },
    { href: "/old-testament-violence", label: "العنف في الكتب" },
    { href: "/jihad", label: "الجهاد" },
    { href: "/sharia-myths", label: "الشريعة" },
    { href: "/donate", label: "تبرّع" },
    { href: "/transparency", label: "الشفافيّة" },
    { href: "/#downloads", label: "تنزيلات" },
    { href: "/order-status", label: "تتبّع الطلب" },
    { href: "#contact", label: "تواصل" },
  ],
  en: [
    { href: "#explore", label: "Explore" },
    { href: "#allah", label: "Allah" },
    { href: "#prophet", label: "Muhammad ﷺ" },
    { href: "#why", label: "Why Islam?" },
    { href: "#doubts", label: "Doubts" },
    { href: "#jesus", label: "Jesus" },
    { href: "#listen", label: "Qur'an" },
    { href: "#hadith", label: "Hadith" },
    { href: "#shahada", label: "Shahada" },
    { href: "#pre-faq", label: "Before Shahada" },
    { href: "#prayer", label: "Prayer" },
    { href: "#journey", label: "Journey" },
    { href: "#bundle", label: "Starter Pack" },
    { href: "#gift", label: "Free Gift" },
    { href: "#sects", label: "Warning" },
    { href: "#live", label: "Mentor" },
    { href: "/journey", label: "Journey" },
    { href: "/resources", label: "Resources" },
    { href: "/trusted-sources", label: "Trusted Partners" },
    { href: "/advisory-board", label: "Advisory Board" },
    { href: "/buddy-match", label: "Request Buddy" },
    { href: "/hereafter", label: "Hereafter" },
    { href: "/qadar", label: "Divine Decree" },
    { href: "/hadith-authority", label: "Sunnah" },
    { href: "/terrorism-islam", label: "Terrorism?" },
    { href: "/women-in-islam", label: "Women" },
    { href: "/science-quran", label: "Science & Qur'an" },
    { href: "/slavery-islam", label: "Slavery" },
    { href: "/apostasy-freedom", label: "Freedom of Faith" },
    { href: "/judaism-islam", label: "Judaism" },
    { href: "/hinduism-islam", label: "Hinduism" },
    { href: "/buddhism-islam", label: "Buddhism" },
    { href: "/atheism-response", label: "Atheism" },
    { href: "/old-testament-violence", label: "OT vs Qur'an" },
    { href: "/jihad", label: "Jihad" },
    { href: "/sharia-myths", label: "Sharia" },
    { href: "/donate", label: "Donate" },
    { href: "/transparency", label: "Transparency" },
    { href: "/#downloads", label: "Downloads" },
    { href: "/order-status", label: "Track Order" },
    { href: "#contact", label: "Contact" },
  ],
};

// Curated primary items shown inline on desktop; rest live in the menu sheet.
const PRIMARY_HREFS = new Set([
  "#shahada",
  "#why",
  "#doubts",
  "#prayer",
  "/journey",
  "/resources",
  "/donate",
  "/#downloads",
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
              onClick={() => setOpen(false)}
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

export function SiteHeader({ lang = "ar" }: { lang?: Lang }) {
  const nav = NAV[lang];
  const ctaHref = "#shahada";
  const cta = lang === "ar" ? "ابدأ الرحلة" : "Begin the journey";
  const otherLang: Lang = lang === "ar" ? "en" : "ar";
  const otherLabel = lang === "ar" ? "EN" : "ع";
  const otherTo = lang === "ar" ? "/en" : "/";
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/40">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <Link to={lang === "ar" ? "/" : "/en"} className="flex items-center gap-2 shrink-0">
          <span className="w-8 h-8 rounded-full bg-gold-gradient flex items-center justify-center text-primary font-display text-sm font-bold">
            ب
          </span>
          <span className="font-display text-lg font-semibold text-primary tracking-widest">AL-BAYYINAH</span>
        </Link>

        <nav
          className={`hidden lg:flex items-center gap-5 text-sm text-foreground/80 ${
            lang === "ar" ? "font-arabic" : ""
          }`}
        >
          {nav.filter((i) => PRIMARY_HREFS.has(i.href)).map((item) => (
            <a key={item.href} href={item.href} className="hover:text-gold transition whitespace-nowrap">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <LanguageMenu />
          <Link
            to={otherTo}
            aria-label={`Switch to ${otherLang}`}
            className="text-xs font-display font-bold tracking-widest px-3 h-9 inline-flex items-center rounded-full border border-border/60 hover:border-gold/60 hover:text-gold transition"
          >
            {otherLabel}
          </Link>
          <ThemeToggle />
          <a
            href={ctaHref}
            className="hidden md:inline-flex items-center px-5 h-9 rounded-full bg-gold-gradient text-white text-sm font-semibold hover:shadow-glow transition-shadow"
          >
            {cta}
          </a>

          {/* Menu (all screens — hosts full navigation) */}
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
              side={lang === "ar" ? "right" : "left"}
              className="w-[300px] bg-background overflow-y-auto"
            >
              <SheetTitle className="font-display text-primary tracking-widest text-base">
                AL-BAYYINAH — البيّنة
              </SheetTitle>
              <nav
                className={`mt-8 flex flex-col gap-1 ${lang === "ar" ? "font-arabic text-right" : ""}`}
                dir={lang === "ar" ? "rtl" : "ltr"}
              >
                {nav.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="px-4 py-3 rounded-xl text-base text-foreground/85 hover:bg-accent hover:text-gold transition"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href={ctaHref}
                  onClick={() => setOpen(false)}
                  className="mt-6 px-5 py-3 rounded-full bg-gold-gradient text-white text-sm font-semibold text-center"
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
