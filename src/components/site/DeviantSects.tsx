import { ShieldAlert } from "lucide-react";

type Lang = "ar" | "en";

export function DeviantSects({ lang = "ar" }: { lang?: Lang }) {
  const isAr = lang === "ar";

  const sects = isAr
    ? [
        { n: "القاديانية / الأحمدية", d: "تدّعي نبوّة ميرزا غلام أحمد بعد محمد ﷺ — وهذا تكذيبٌ صريح لقوله تعالى: ﴿ وَلَٰكِن رَّسُولَ اللَّهِ وَخَاتَمَ النَّبِيِّينَ ﴾." },
        { n: "البهائية", d: "تدّعي نبوّة بهاء الله، وتُلغي الشريعة. أجمع علماء المسلمين على أنها ليست من الإسلام." },
        { n: "الفرقة النصيرية / العلوية الغالية", d: "تُؤلّه عليًا رضي الله عنه — وهذا شركٌ صريح." },
        { n: "الإسماعيلية الباطنية (الآغاخانية)", d: "تُؤوّل النصوص تأويلات باطنية تُخرجها عن دلالتها." },
        { n: "أمّة الإسلام (Nation of Islam)", d: "حركةٌ أمريكية ادّعى زعيمها (إيلايجا محمد) النبوّة، وادّعى آخرون ألوهية فارد محمد. ليست هي الإسلام." },
      ]
    : [
        { n: "Qadianis / Ahmadiyya", d: "Claims Mirza Ghulam Ahmad was a prophet after Muhammad ﷺ — a direct denial of: ‘He is the Messenger of Allah and the Seal of the Prophets.’" },
        { n: "Baha'is", d: "Claims Bahá'u'lláh as a prophet and abolishes Islamic law. The consensus of Muslim scholars: it is not Islam." },
        { n: "Extremist Nusayris / ghuluww 'Alawis", d: "Deifies ‘Ali (RA) — clear shirk." },
        { n: "Bāṭinī Ismā'īlīs (Aga Khanis)", d: "Reinterprets texts esoterically, removing their plain meaning." },
        { n: "Nation of Islam", d: "An American movement whose leader (Elijah Muhammad) claimed prophethood and whose founder (W.F. Muhammad) was claimed to be divine. It is not Islam." },
      ];

  return (
    <section id="sects" dir={isAr ? "rtl" : "ltr"} className="py-24 md:py-32 px-6 bg-background">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-destructive/30 bg-destructive/5 mb-4">
            <ShieldAlert className="w-3.5 h-3.5 text-destructive" />
            <span className="text-[10px] tracking-[0.3em] font-display text-destructive uppercase">A Warning</span>
          </div>
          <h2 className={`text-3xl md:text-5xl font-bold text-primary mb-3 text-balance ${isAr ? "font-arabic" : "font-display"}`}>
            {isAr ? "احذر الفِرَق المُنحرفة" : "Beware of Deviant Sects"}
          </h2>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed" dir={isAr ? "rtl" : "ltr"}>
            {isAr
              ? "هذه فرقٌ ترفع راية الإسلام في الظاهر، لكنّها تُخالف أصولَه. إن دعاك أحدُهم — تحقّق أوّلًا."
              : "These groups present themselves under Islam's name but contradict its core. If anyone invites you to them, verify first."}
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {sects.map((s) => (
            <article key={s.n} className="rounded-2xl border border-border/60 bg-card p-6 hover:border-destructive/40 transition-all">
              <h3 className={`text-lg font-bold text-primary mb-2 ${isAr ? "font-arabic" : "font-display"}`}>{s.n}</h3>
              <p className={`text-foreground/80 leading-loose text-sm ${isAr ? "font-arabic" : ""}`}>{s.d}</p>
            </article>
          ))}
        </div>

        <p className={`mt-10 text-center text-sm text-muted-foreground italic max-w-3xl mx-auto ${isAr ? "font-arabic text-base" : ""}`}>
          {isAr
            ? "المرجع: أهل السنّة والجماعة — القرآن وصحيح السنّة بفهم الصحابة رضي الله عنهم."
            : "Reference point: Ahl al-Sunnah wa al-Jamā'ah — Qur'an and authentic Sunnah as understood by the Companions (RA)."}
        </p>
      </div>
    </section>
  );
}
