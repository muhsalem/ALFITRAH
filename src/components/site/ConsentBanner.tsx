import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { getConsent, setConsent } from "@/lib/consent";
import { ShieldCheck, X } from "lucide-react";

export function ConsentBanner() {
  const [decided, setDecided] = useState<boolean>(true);

  useEffect(() => {
    setDecided(getConsent() !== null);
    const onChange = () => setDecided(getConsent() !== null);
    window.addEventListener("ab-consent-change", onChange as EventListener);
    return () =>
      window.removeEventListener("ab-consent-change", onChange as EventListener);
  }, []);

  if (decided) return null;

  const isAr =
    typeof document !== "undefined" &&
    (document.documentElement.lang || "ar").startsWith("ar");

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className="fixed inset-x-0 bottom-0 z-[70] px-3 pb-3 sm:px-6 sm:pb-6 animate-in fade-in slide-in-from-bottom-4"
      role="dialog"
      aria-live="polite"
      aria-label={isAr ? "موافقة التتبّع الاختباري" : "Analytics consent"}
    >
      <div className="mx-auto max-w-3xl rounded-2xl border border-primary/30 bg-card/95 backdrop-blur shadow-xl p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck className="h-6 w-6 text-primary shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <h2 className="text-sm font-bold mb-1">
              {isAr
                ? "هل نستطيع تفعيل التتبّع الاختباري؟"
                : "May we enable optional analytics?"}
            </h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {isAr
                ? "نستخدم قياسًا مجهول الهوية (معرّف عشوائي داخل متصفّحك فقط) لتحسين الانطباع الأول وصفحة المسار. لا كوكيز إعلانية، ولا مشاركة مع أي طرف ثالث."
                : "We use anonymous, in-browser analytics (a random ID stored only on your device) to improve the landing and journey pages. No ad cookies. No third-party sharing."}{" "}
              <Link
                to="/privacy-tracking"
                className="text-gold underline underline-offset-2"
              >
                {isAr ? "التفاصيل" : "Learn more"}
              </Link>
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              <button
                onClick={() => setConsent("granted")}
                className="rounded-full bg-primary text-primary-foreground text-xs font-semibold px-4 py-2 hover:opacity-90"
              >
                {isAr ? "أوافق" : "Accept"}
              </button>
              <button
                onClick={() => setConsent("denied")}
                className="rounded-full border border-border text-xs font-medium px-4 py-2 hover:bg-muted"
              >
                {isAr ? "لا أوافق" : "Decline"}
              </button>
            </div>
          </div>
          <button
            onClick={() => setConsent("denied")}
            aria-label={isAr ? "إغلاق" : "Close"}
            className="p-1 rounded hover:bg-muted text-muted-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
