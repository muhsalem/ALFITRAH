import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Moon, Sun, Menu, Globe } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { Logomark } from "@/components/site/Logomark";
import { SiteSearch } from "@/components/site/SiteSearch";
import { setLangPref, applyDocumentLang, splitByFocus } from "@/lib/lang-pref";
import { NAV_GROUPS, PRIMARY_NAV } from "@/lib/site-nav";
import { LANG_LIST } from "@/lib/translations";
import { Button } from "@/components/ui/button";


type Lang = "ar" | "en";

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

// Navigation remains bilingual; the menu also opens localized reading editions.
function LanguageMenu({ current }: { current: Lang }) {
  const [open, setOpen] = useState(false);
  const [showDrafts, setShowDrafts] = useState(false);
  const { focus, drafts } = splitByFocus(LANG_LIST, (l) => l.code);
  const isAr = current === "ar";
  const item = (l: (typeof LANG_LIST)[number]) => (
    <a
      key={l.code}
      href={l.to}
      onClick={() => {
        setLangPref(l.code);
        setOpen(false);
      }}
      className={`block px-4 py-2 text-sm hover:bg-accent hover:text-gold transition ${
        l.code === current ? "text-gold" : ""
      }`}
    >
      {l.name}
    </a>
  );
  return (
    <div className="relative">
      <Button variant="ghost" size="icon"
        onClick={() => setOpen((v) => !v)}
        aria-label="Choose language"
        aria-expanded={open}
        className="w-9 h-9 rounded-full border border-border/60 flex items-center justify-center hover:border-gold/60 transition"
      >
        <Globe className="w-4 h-4" />
      </Button>
      {open && (
        <div className="absolute end-0 mt-2 w-60 max-h-[70vh] overflow-y-auto rounded-lg border border-border/60 bg-background/95 backdrop-blur-xl shadow-elegant py-2 z-50">
          {focus.map(item)}
          <button
            type="button"
            onClick={() => setShowDrafts((v) => !v)}
            aria-expanded={showDrafts}
            className={`w-full text-start px-4 py-2 mt-1 border-t border-border/60 text-xs text-muted-foreground hover:text-gold transition ${isAr ? "font-arabic" : ""}`}
          >
            {isAr
              ? `لغات أخرى (${drafts.length}) — مسودات بانتظار المراجعة`
              : `More languages (${drafts.length}) — drafts awaiting review`}
          </button>
          {showDrafts && drafts.map(item)}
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
  "where-are-you",
  "islam-10",
  "return-to-allah",
  "steadfast",
  "about",
  "faq-non-muslims",
  "prayer",
  "quran-first-time",
  "tell-family",
  "objections",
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
  const groups = NAV_GROUPS[lang];
  const isAr = lang === "ar";
  const ctaHref = "/#shahada";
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

  const inlineNav = PRIMARY_NAV[lang];

  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/40">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <Link to={isAr ? "/" : "/en"} className="flex items-center gap-2 shrink-0 group">
          <Logomark className="w-9 h-9 transition-transform duration-500 ease-out group-hover:rotate-45" />
          <span className={`font-display text-lg font-semibold text-primary tracking-widest ${isAr ? "font-arabic" : ""}`}>{isAr ? "الفطرة" : "AL-FITRAH"}</span>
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
          <LanguageMenu current={lang} />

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
                {isAr ? "الفطرة" : "AL-FITRAH — الفطرة"}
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
