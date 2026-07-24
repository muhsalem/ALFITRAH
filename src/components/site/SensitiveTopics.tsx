import { Link } from "@tanstack/react-router";
import { Shield } from "lucide-react";

type Lang = "ar" | "en";

const T = {
  ar: {
    eyebrow: "المواضيع الحسّاسة",
    title: "لا نُخفي شيئًا — اسأل بحرّية",
    subtitle:
      "أصعب الأسئلة تستحقّ أصدق الأجوبة. اخترنا أن نضعها أمامك، لا خلف بابٍ مغلق.",
    items: [
      { href: "/women-in-islam", label: "المرأة في الإسلام" },
      { href: "/jihad", label: "الجهاد — ما هو حقًّا؟" },
      { href: "/apostasy-freedom", label: "حرّيّة الاعتقاد والردّة" },
      { href: "/slavery-islam", label: "الإسلام والرقّ" },
      { href: "/sharia-myths", label: "أوهام حول الشريعة" },
      { href: "/terrorism-islam", label: "الإرهاب والإسلام" },
      { href: "/old-testament-violence", label: "العنف في الكتب المقدّسة" },
      { href: "/atheism-response", label: "أسئلة الملحدين" },
    ],
  },
  en: {
    eyebrow: "Sensitive Topics",
    title: "We hide nothing — ask freely",
    subtitle:
      "The hardest questions deserve the most honest answers. We put them in front of you, not behind a closed door.",
    items: [
      { href: "/en/women-in-islam", label: "Women in Islam" },
      { href: "/en/jihad", label: "Jihad — what it really means" },
      { href: "/en/apostasy-freedom", label: "Freedom of belief & apostasy" },
      { href: "/en/slavery-islam", label: "Islam and slavery" },
      { href: "/en/sharia-myths", label: "Myths about Sharia" },
      { href: "/en/terrorism-islam", label: "Terrorism and Islam" },
      { href: "/en/old-testament-violence", label: "Violence in scriptures" },
      { href: "/en/atheism-response", label: "Atheist questions" },
    ],
  },
};

export function SensitiveTopics({ lang = "ar" }: { lang?: Lang }) {
  const L = T[lang];
  const isAr = lang === "ar";
  return (
    <section
      id="sensitive"
      className="py-20 px-6 border-y border-border/50 bg-secondary/30"
      dir={isAr ? "rtl" : "ltr"}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 text-xs tracking-[0.4em] font-display text-gold mb-3 uppercase">
            <Shield className="w-3.5 h-3.5" />
            {L.eyebrow}
          </div>
          <h2
            className={`text-3xl md:text-5xl font-bold text-primary mb-3 text-balance ${
              isAr ? "font-arabic" : "font-display"
            }`}
          >
            {L.title}
          </h2>
          <p
            className={`text-sm md:text-base text-muted-foreground max-w-2xl mx-auto ${
              isAr ? "font-arabic" : ""
            }`}
          >
            {L.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {L.items.map((it) => (
            <Link
              key={it.href}
              to={it.href}
              className={`group rounded-xl border border-border/60 bg-card px-4 py-4 text-sm hover:border-gold/60 hover:shadow-elegant transition-all duration-300 ease-out ${
                isAr ? "font-arabic text-right" : ""
              }`}
            >
              <span className="block text-foreground/85 group-hover:text-gold transition-colors">
                {it.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
