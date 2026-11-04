import { useEffect, useState } from "react";
import { Accessibility, Minus, Plus, Type, Contrast, X, DoorOpen } from "lucide-react";

const KEY = "bayyinah-a11y";

type Prefs = { scale: number; dyslexic: boolean; contrast: boolean };
const DEFAULTS: Prefs = { scale: 100, dyslexic: false, contrast: false };

function apply(p: Prefs) {
  const el = document.documentElement;
  el.style.setProperty("--a11y-scale", String(p.scale / 100));
  el.classList.toggle("a11y-dyslexic", p.dyslexic);
  el.classList.toggle("a11y-contrast", p.contrast);
}

/**
 * Floating accessibility panel (text size, dyslexia-friendly font, high
 * contrast) plus a Quick Exit escape hatch for users browsing from hostile
 * environments. Keyboard reachable and fully labelled.
 */
export function AccessibilityBar({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const isAr = lang === "ar";
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<Prefs>(DEFAULTS);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const p = { ...DEFAULTS, ...(JSON.parse(raw) as Partial<Prefs>) };
        setPrefs(p);
        apply(p);
      }
    } catch {}
  }, []);

  function update(patch: Partial<Prefs>) {
    const next = { ...prefs, ...patch };
    setPrefs(next);
    apply(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
  }

  function quickExit() {
    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch {}
    // Replace history entry so "back" does not return to this site.
    window.location.replace("https://www.weather.com/");
  }

  // Esc closes the panel; Shift pressed 3x is not used (avoids surprises).
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className={`fixed bottom-4 z-[70] ${isAr ? "right-4" : "left-4"} print:hidden`}
    >
      {open && (
        <div
          role="dialog"
          aria-label={isAr ? "إعدادات إمكانيّة الوصول" : "Accessibility settings"}
          className={`mb-3 w-72 rounded-xl border border-border bg-card p-4 shadow-elegant ${isAr ? "font-arabic" : "font-display"}`}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-foreground">
              {isAr ? "سهولة القراءة" : "Reading comfort"}
            </h2>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={isAr ? "إغلاق لوحة إمكانيّة الوصول" : "Close accessibility panel"}
              className="rounded-md p-1 text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs text-muted-foreground">
              {isAr ? "حجم الخطّ" : "Text size"} <span dir="ltr">{prefs.scale}%</span>
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => update({ scale: Math.max(90, prefs.scale - 10) })}
                aria-label={isAr ? "تصغير حجم الخطّ" : "Decrease text size"}
                className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-md border border-border hover:border-gold"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => update({ scale: Math.min(150, prefs.scale + 10) })}
                aria-label={isAr ? "تكبير حجم الخطّ" : "Increase text size"}
                className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-md border border-border hover:border-gold"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => update({ dyslexic: !prefs.dyslexic })}
            aria-pressed={prefs.dyslexic}
            className={`w-full min-h-11 mb-2 inline-flex items-center gap-2 rounded-md border px-3 text-xs transition ${prefs.dyslexic ? "border-gold text-gold bg-gold/10" : "border-border hover:border-gold"}`}
          >
            <Type className="w-4 h-4" aria-hidden="true" />
            {isAr ? "خطّ مريح لعُسر القراءة" : "Dyslexia-friendly font"}
          </button>

          <button
            type="button"
            onClick={() => update({ contrast: !prefs.contrast })}
            aria-pressed={prefs.contrast}
            className={`w-full min-h-11 mb-3 inline-flex items-center gap-2 rounded-md border px-3 text-xs transition ${prefs.contrast ? "border-gold text-gold bg-gold/10" : "border-border hover:border-gold"}`}
          >
            <Contrast className="w-4 h-4" aria-hidden="true" />
            {isAr ? "تباين عالٍ" : "High contrast"}
          </button>

          <hr className="border-border my-3" />

          <button
            type="button"
            onClick={quickExit}
            className="w-full min-h-11 inline-flex items-center justify-center gap-2 rounded-md bg-destructive px-3 text-xs font-semibold text-destructive-foreground hover:opacity-90"
          >
            <DoorOpen className="w-4 h-4" aria-hidden="true" />
            {isAr ? "خروج سريع ومسح الأثر" : "Quick exit & wipe"}
          </button>
          <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
            {isAr
              ? "يمسح كلّ ما حُفظ على جهازك ثمّ ينقلك إلى موقعٍ محايد دون ترك أثرٍ في زرّ الرجوع."
              : "Wipes everything stored on this device and sends you to a neutral site without a back-button trace."}
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={isAr ? "إعدادات إمكانيّة الوصول والخروج السريع" : "Accessibility settings and quick exit"}
        className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-full border border-gold/40 bg-card/90 backdrop-blur shadow-elegant text-gold hover:bg-gold/10"
      >
        <Accessibility className="w-5 h-5" aria-hidden="true" />
      </button>
    </div>
  );
}
