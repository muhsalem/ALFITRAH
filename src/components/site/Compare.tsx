type Lang = "ar" | "en";

const ROWS_AR = [
  { topic: "الإله", islam: "إلهٌ واحد، بلا صورة، بلا شريك", christ: "ثالوث (آب/ابن/روح)", hindu: "آلهةٌ متعدّدة + برهمن", atheism: "لا إله" },
  { topic: "النجاة", islam: "إيمانٌ + عمل + رحمة الله", christ: "الإيمان بصلب المسيح", hindu: "كارما + تناسخ", atheism: "لا يوجد مفهوم" },
  { topic: "النصّ الأصلي محفوظ؟", islam: "نعم، حرفيًا منذ ١٤ قرنًا", christ: "نسخ مختلفة، لا أصل آرامي", hindu: "متعدّدة ومتطوّرة", atheism: "—" },
  { topic: "الحاجة لوسيط", islam: "لا — تدعو الله مباشرة", christ: "الكنيسة/الكاهن", hindu: "براهمنة + معابد", atheism: "—" },
  { topic: "الخطيئة الموروثة", islam: "لا — كلٌّ يُولد نقيًّا", christ: "خطيئة آدم تنتقل", hindu: "كارما من حياةٍ سابقة", atheism: "—" },
  { topic: "النساء", islam: "حقوقٌ كاملة منذ ١٤٠٠ سنة", christ: "تطوّرت متأخّرة", hindu: "نظام طبقي تاريخيًّا", atheism: "حسب الثقافة" },
];

const ROWS_EN = [
  { topic: "God", islam: "One God, no form, no partner", christ: "Trinity (Father/Son/Spirit)", hindu: "Many gods + Brahman", atheism: "No god" },
  { topic: "Salvation", islam: "Faith + works + God's mercy", christ: "Belief in crucifixion", hindu: "Karma + reincarnation", atheism: "No concept" },
  { topic: "Original text preserved?", islam: "Yes — literally, for 14 centuries", christ: "Multiple versions; no Aramaic original", hindu: "Many evolving texts", atheism: "—" },
  { topic: "Need for an intermediary", islam: "No — pray to God directly", christ: "Church / priest", hindu: "Brahmins + temples", atheism: "—" },
  { topic: "Inherited sin", islam: "No — every soul born pure", christ: "Adam's sin inherited", hindu: "Karma from a past life", atheism: "—" },
  { topic: "Women's rights", islam: "Full rights 1,400 years ago", christ: "Developed late", hindu: "Caste-based historically", atheism: "Culture-dependent" },
];

const HEAD = {
  ar: { eyebrow: "مقارنة", title: "الإسلام مقارنةً بغيره", intro: "بلا مجاملة، بلا تحيّز. مقارنةٌ هادئةٌ تساعدك أن تختار بعقلك.", cols: ["السؤال", "الإسلام", "المسيحية", "الهندوسية", "الإلحاد"] },
  en: { eyebrow: "COMPARE", title: "Islam side-by-side", intro: "No flattery, no bias. A calm comparison to help your mind decide.", cols: ["Question", "Islam", "Christianity", "Hinduism", "Atheism"] },
} as const;

export function Compare({ lang = "ar" }: { lang?: Lang }) {
  const isAr = lang === "ar";
  const rows = isAr ? ROWS_AR : ROWS_EN;
  const h = HEAD[lang];
  return (
    <section id="compare" dir={isAr ? "rtl" : "ltr"} className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">{h.eyebrow}</div>
          <h2 className={`text-3xl md:text-5xl font-bold text-primary mb-3 text-balance ${isAr ? "font-arabic" : "font-display"}`}>
            {h.title}
          </h2>
          <p className={`text-muted-foreground max-w-2xl mx-auto ${isAr ? "font-arabic text-lg" : ""}`}>{h.intro}</p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        <div className="overflow-x-auto rounded-2xl border border-border/60 bg-card">
          <table className="w-full text-sm md:text-base">
            <thead className="bg-primary text-primary-foreground">
              <tr>
                {h.cols.map((c, i) => (
                  <th key={c} className={`p-4 font-semibold ${isAr ? "font-arabic" : "font-display"} ${i === 1 ? "bg-gold/20" : ""} text-${isAr ? "right" : "left"}`}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.topic} className={i % 2 ? "bg-secondary/30" : ""}>
                  <td className={`p-4 font-semibold text-primary ${isAr ? "font-arabic" : ""}`}>{r.topic}</td>
                  <td className={`p-4 bg-gold/5 text-foreground/90 ${isAr ? "font-arabic" : ""}`}>{r.islam}</td>
                  <td className={`p-4 text-foreground/75 ${isAr ? "font-arabic" : ""}`}>{r.christ}</td>
                  <td className={`p-4 text-foreground/75 ${isAr ? "font-arabic" : ""}`}>{r.hindu}</td>
                  <td className={`p-4 text-foreground/75 ${isAr ? "font-arabic" : ""}`}>{r.atheism}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className={`mt-6 text-xs text-muted-foreground text-center ${isAr ? "font-arabic" : ""}`}>
          {isAr ? "هذه مقارنةٌ مبسّطة — للنقاش العميق اسأل «البيّنة» أو داعيةً مباشرة." : "A simplified comparison — for deeper discussion, ask Al-Bayyinah or a live mentor."}
        </p>
      </div>
    </section>
  );
}
