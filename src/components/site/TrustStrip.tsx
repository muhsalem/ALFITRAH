import { Link } from "@tanstack/react-router";
import { BadgeCheck, BookOpen, CalendarDays, ShieldCheck } from "lucide-react";

/**
 * شريط ثقة مختصر للصفحة الرئيسيّة: من يراجع المحتوى، متى، وبأي مصادر.
 * نسخة مكثّفة من TrustBar الخاص بالصفحات الداخليّة.
 */
export function TrustStrip({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const isAr = lang === "ar";
  const items = [
    {
      icon: BadgeCheck,
      ar: "مراجَع من المجلس الاستشاريّ الشرعيّ",
      en: "Reviewed by our scholarly advisory board",
    },
    {
      icon: BookOpen,
      ar: "كلّ صفحة بمصادرها من القرآن والسنّة",
      en: "Every page cites Qur'an and Sunnah sources",
    },
    {
      icon: CalendarDays,
      ar: "تاريخ آخر مراجعة ظاهر على كلّ صفحة",
      en: "Last review date shown on every page",
    },
    {
      icon: ShieldCheck,
      ar: "تعريف لا فتوى — والخلاف يُذكر كما هو",
      en: "Information, not fatwa — differences stated openly",
    },
  ];

  return (
    <section
      dir={isAr ? "rtl" : "ltr"}
      aria-label={isAr ? "ضمانات الثقة" : "Trust guarantees"}
      className="px-6 py-10 border-b border-border/50 bg-secondary/20"
    >
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((it) => (
          <div
            key={it.en}
            className={`flex items-start gap-3 rounded-xl border border-border/60 bg-card/60 p-4 ${isAr ? "font-arabic" : ""}`}
          >
            <it.icon className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
            <span className="text-sm leading-relaxed text-foreground/85">
              {isAr ? it.ar : it.en}
            </span>
          </div>
        ))}
      </div>
      <div className="max-w-6xl mx-auto mt-4 text-center">
        <Link
          to="/why-bayyinah"
          className={`text-xs text-muted-foreground hover:text-gold transition ${isAr ? "font-arabic" : ""}`}
        >
          {isAr ? "كيف نراجع المحتوى؟ اقرأ منهجنا" : "How we review content — read our method"}
        </Link>
      </div>
    </section>
  );
}
