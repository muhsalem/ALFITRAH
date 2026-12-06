import { Link } from "@tanstack/react-router";
import { ShieldQuestion, BookOpen, CalendarDays, ShieldCheck } from "lucide-react";

/**
 * شريط ثقة مختصر للصفحة الرئيسيّة: من يراجع المحتوى، متى، وبأي مصادر.
 * نسخة مكثّفة من TrustBar الخاص بالصفحات الداخليّة.
 */
export function TrustStrip({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const isAr = lang === "ar";
  const items = [
    {
      icon: ShieldQuestion,
      ar: "الاعتماد فقط بعد مراجعة بشرية وشرعية موثّقة",
      en: "Approval requires documented human and scholarly review",
    },
    {
      icon: BookOpen,
      ar: "المصادر المذكورة لا تعني اعتماد النص",
      en: "Citations do not mean a page is approved",
    },
    {
      icon: CalendarDays,
      ar: "اسم المراجع ومؤهله وتاريخه عند اكتمال الاعتماد",
      en: "Reviewer, qualification and date shown for completed approvals",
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
          to="/reviewed-references"
          className={`text-xs text-muted-foreground hover:text-gold transition ${isAr ? "font-arabic" : ""}`}
        >
          {isAr ? "اطّلع على المصادر وحالة مراجعة الصفحات" : "See sources and page review status"}
        </Link>
      </div>
    </section>
  );
}
