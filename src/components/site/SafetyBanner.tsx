import { useEffect, useState } from "react";
import { ShieldAlert, X, Cookie, EyeOff, Eye } from "lucide-react";

type Lang = "ar" | "en";

const T = {
  ar: {
    safetyTitle: "تنبيه أمني للمتصفّحين في الدول التي تُجرّم تغيير الدين",
    safetyBody:
      "إن كنتَ في دولة قد تُعرّضك للأذى بسبب اهتمامك بالإسلام، استخدم متصفحًا خاصًا (Tor / VPN) ولا تُدخل بيانات حقيقية. حياتك أهمّ من إرسال نموذج.",
    cookie:
      "نستخدم تخزينًا محليًا (localStorage) فقط لحفظ تفضيلاتك (اللغة، الوضع الليلي). لا نستخدم كوكيز تتبّع.",
    accept: "موافق",
    learn: "الخصوصية",
    close: "إغلاق",
    secretOn: "الوضع السرّي مُفعّل — لا يُحفَظ شيء",
    secretOff: "تفعيل الوضع السرّي",
    secretHint: "مسح كلّ البيانات المحليّة (تقدّم، إعدادات) وإيقاف حفظ أيّ شيءٍ جديد.",
  },
  en: {
    safetyTitle: "Safety notice for visitors in countries that criminalize religious conversion",
    safetyBody:
      "If you are in a country where exploring Islam may put you at risk, please use a private browser (Tor / VPN) and do not enter real personal data. Your life is more important than any form.",
    cookie:
      "We only use local browser storage (localStorage) for your preferences (language, dark mode). No tracking cookies.",
    accept: "Got it",
    learn: "Privacy",
    close: "Close",
    secretOn: "Secret Mode ON — nothing is saved",
    secretOff: "Enable Secret Mode",
    secretHint: "Wipe all local data (progress, prefs) and stop saving anything new.",
  },
};

const SECRET_KEY = "bayyinah-secret-mode";

export function SafetyBanner({ lang = "ar" }: { lang?: Lang }) {
  const L = T[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";
  const [showSafety, setShowSafety] = useState(false);
  const [showCookie, setShowCookie] = useState(false);
  const [secret, setSecret] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem("noor-safety-dismissed")) setShowSafety(true);
      if (!localStorage.getItem("noor-cookie-accepted")) setShowCookie(true);
      if (sessionStorage.getItem(SECRET_KEY) === "1") setSecret(true);
    } catch {}
  }, []);

  function dismissSafety() {
    setShowSafety(false);
    try { localStorage.setItem("noor-safety-dismissed", "1"); } catch {}
  }
  function acceptCookie() {
    setShowCookie(false);
    try { localStorage.setItem("noor-cookie-accepted", "1"); } catch {}
  }

  function toggleSecret() {
    const next = !secret;
    setSecret(next);
    try {
      if (next) {
        // Wipe every stored key. Keep only the theme so the page doesn't flash.
        const theme = localStorage.getItem("noor-theme");
        localStorage.clear();
        if (theme) localStorage.setItem("noor-theme", theme);
        sessionStorage.setItem(SECRET_KEY, "1");
        // Monkey-patch localStorage.setItem for this tab session.
        const origSet = Storage.prototype.setItem;
        (Storage.prototype as unknown as { _origSet?: typeof origSet })._origSet = origSet;
        Storage.prototype.setItem = function (k: string, v: string) {
          if (k === "noor-theme" || k === SECRET_KEY) return origSet.call(this, k, v);
          // no-op
        };
      } else {
        sessionStorage.removeItem(SECRET_KEY);
        const orig = (Storage.prototype as unknown as { _origSet?: (k: string, v: string) => void })._origSet;
        if (orig) Storage.prototype.setItem = orig;
      }
    } catch {}
  }

  return (
    <>
      {showSafety && (
        <div
          dir={dir}
          className={`fixed top-16 inset-x-0 z-40 bg-destructive/95 text-destructive-foreground backdrop-blur-md border-b border-destructive/40 ${lang === "ar" ? "font-arabic" : ""}`}
        >
          <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="flex-1 text-sm leading-relaxed">
              <strong className="block">{L.safetyTitle}</strong>
              <span className="opacity-95">{L.safetyBody}</span>
              <button
                onClick={toggleSecret}
                className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 hover:bg-white/30 text-xs font-semibold transition"
              >
                {secret ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                {secret ? L.secretOn : L.secretOff}
              </button>
            </div>
            <button
              onClick={dismissSafety}
              aria-label={L.close}
              className="shrink-0 w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Floating always-available secret-mode toggle if banner was dismissed */}
      {!showSafety && (
        <button
          onClick={toggleSecret}
          aria-label={secret ? L.secretOn : L.secretOff}
          title={L.secretHint}
          className={`fixed bottom-4 ${lang === "ar" ? "left-4" : "right-4"} z-30 w-11 h-11 rounded-full shadow-elegant flex items-center justify-center transition ${
            secret ? "bg-destructive text-destructive-foreground" : "bg-card border border-border/60 text-foreground/70 hover:text-gold hover:border-gold/60"
          }`}
        >
          {secret ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
        </button>
      )}

      {showCookie && !secret && (
        <div
          dir={dir}
          className={`fixed bottom-4 inset-x-3 md:inset-x-auto md:bottom-5 ${lang === "ar" ? "md:right-5 font-arabic" : "md:left-5"} z-40 max-w-md bg-card border border-gold/40 rounded-2xl shadow-elegant p-4 flex items-start gap-3`}
        >
          <Cookie className="w-5 h-5 text-gold shrink-0 mt-0.5" />
          <div className="flex-1 text-xs leading-relaxed text-foreground/85">
            {L.cookie}
            <div className="mt-2 flex gap-2">
              <button
                onClick={acceptCookie}
                className="px-3 py-1.5 rounded-full bg-gold-gradient text-primary text-xs font-semibold"
              >
                {L.accept}
              </button>
              <a
                href={lang === "ar" ? "/privacy" : "/privacy?lang=en"}
                className="px-3 py-1.5 rounded-full border border-border text-xs hover:border-gold/60 hover:text-gold transition"
              >
                {L.learn}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
