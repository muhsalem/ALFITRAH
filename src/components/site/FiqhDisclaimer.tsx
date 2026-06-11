import { BookOpen } from "lucide-react";

type Lang = "ar" | "en";

export function FiqhDisclaimer({ lang = "ar" }: { lang?: Lang }) {
  const isAr = lang === "ar";
  return (
    <section dir={isAr ? "rtl" : "ltr"} className="py-12 px-6 bg-accent/40 border-y border-border/50">
      <div className="max-w-4xl mx-auto flex items-start gap-4">
        <span className="shrink-0 w-10 h-10 rounded-xl bg-gold-gradient text-primary flex items-center justify-center">
          <BookOpen className="w-5 h-5" />
        </span>
        <div className={`text-sm leading-loose text-foreground/85 ${isAr ? "font-arabic text-base" : ""}`}>
          <strong className="block text-primary mb-1">
            {isAr ? "إخلاء مسؤولية فقهي وشرعي" : "Fiqh & Scholarly Disclaimer"}
          </strong>
          {isAr ? (
            <>
              المحتوى الشرعي في هذه المنصة مبنيٌّ على <em>قول جمهور أهل السنّة والجماعة</em>،
              ومُستقًى من القرآن الكريم والسنّة الصحيحة (البخاري ومسلم وغيرهما). يهدف للتعريف العام،
              ولا يُغني عن سؤال أهل العلم المُعتبَرين في بلدك عند النوازل والأحكام الخاصّة.
              المذاهب الفقهية المعتبرة (الحنفي، المالكي، الشافعي، الحنبلي) كلّها على هدًى،
              والاختلافُ بينها رحمةٌ لا فُرقة.
            </>
          ) : (
            <>
              The Islamic content here follows the <em>position of the majority of Ahl al-Sunnah wa al-Jamā'ah</em>,
              drawn from the Qur'an and authentic Sunnah (Bukhārī, Muslim, and others). It is meant for general introduction
              and does not replace consulting qualified local scholars for personal rulings.
              The four recognized schools of Sunni fiqh (Ḥanafī, Mālikī, Shāfi'ī, Ḥanbalī) are all valid;
              their differences are a mercy, not division.
            </>
          )}
        </div>
      </div>
    </section>
  );
}
