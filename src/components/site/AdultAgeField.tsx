import { Link } from "@tanstack/react-router";
import { ADULT_AGE_RANGES } from "@/lib/buddy-schema";

const LABELS: Record<(typeof ADULT_AGE_RANGES)[number], string> = {
  "18_25": "18 – 25",
  "26_35": "26 – 35",
  "36_50": "36 – 50",
  "50_plus": "50+",
};

/** Required age question for every form that puts a visitor in contact with a mentor. */
export function AdultAgeField({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const isAr = lang === "ar";
  return (
    <div className={isAr ? "font-arabic" : ""}>
      <label htmlFor="age_range" className="block text-sm font-semibold text-foreground/80 mb-2">
        {isAr ? "الفئة العمريّة (لمن بلغ 18 سنة)" : "Age range (18 and over)"}
      </label>
      <select
        id="age_range"
        name="age_range"
        required
        defaultValue=""
        aria-describedby="age_range_note"
        className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60"
      >
        <option value="" disabled>{isAr ? "اختر" : "Select"}</option>
        {ADULT_AGE_RANGES.map((value) => (
          <option key={value} value={value}>{LABELS[value]}</option>
        ))}
      </select>
      <p id="age_range_note" className="mt-2 text-xs text-foreground/70 leading-relaxed">
        {isAr
          ? "إن كنت دون 18 سنة فلا ترسل هذا الطلب. تحدّث مع شخص بالغ تثق به، ويمكنك متابعة القراءة في الموقع دون أن ترسل بياناتك."
          : "If you are under 18, please don't send this request. Talk to an adult you trust, and keep reading the site without sending us any details."}{" "}
        <Link to="/safeguarding" className="text-gold hover:underline">
          {isAr ? "سياسة الحماية" : "Safeguarding policy (Arabic)"}
        </Link>
      </p>
    </div>
  );
}
