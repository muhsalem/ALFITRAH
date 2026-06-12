export function PillarsOfFaith({ lang }: { lang: "ar" | "en" }) {
  const isAr = lang === "ar";

  const pillars = isAr
    ? [
        { t: "الإيمان بالله", d: "إله واحد لا شريك له، خالق كل شيء، ليس كمثله شيء، لا يلد ولا يولد. هو الأول والآخر، الظاهر والباطن." },
        { t: "الإيمان بالملائكة", d: "خلقٌ نورانيّ من جنود الله — يطيعونه ولا يعصونه. منهم جبريل (الوحي)، ميكائيل (الرزق)، إسرافيل (الصور)، ومَلَكُ الموت." },
        { t: "الإيمان بالكتب", d: "كل ما أنزله الله من وحيٍ على رسله: التوراة، الإنجيل، الزبور، صحف إبراهيم، والقرآن — وهو خاتمها والمحفوظ من التحريف." },
        { t: "الإيمان بالرسل", d: "من آدم إلى محمدٍ ﷺ. أولو العزم: نوح، إبراهيم، موسى، عيسى، ومحمد ﷺ. كلّهم بشرٌ كرام، لا يُعبدون مع الله." },
        { t: "الإيمان باليوم الآخر", d: "البعث، الحساب، الميزان، الصراط، الجنة والنار. كلّ نفسٍ ذائقة الموت، ثم إلى الله المرجع." },
        { t: "الإيمان بالقدر", d: "خيرُه وشرّه من الله. مع كامل المسؤولية والاختيار. الله يعلم ويكتب، والعبد يسعى ويختار." },
      ]
    : [
        { t: "Belief in Allah", d: "One God, no partner, Creator of all, unlike anything. He does not beget nor is begotten. The First and the Last, the Manifest and the Hidden." },
        { t: "Belief in Angels", d: "Beings of light, servants of Allah — never disobeying. Jibrīl (revelation), Mikā'īl (provision), Isrāfīl (the Trumpet), and the Angel of Death." },
        { t: "Belief in Scriptures", d: "All revelations Allah sent: Torah, Gospel, Psalms, Scrolls of Abraham, and the Qur'an — the final, preserved Word of God." },
        { t: "Belief in Prophets", d: "From Adam to Muhammad ﷺ. The five greatest: Noah, Abraham, Moses, Jesus, Muhammad ﷺ. All honored humans — not worshipped beside Allah." },
        { t: "Belief in the Last Day", d: "Resurrection, judgment, the Scale, the Path, Paradise and Hell. Every soul shall taste death, then return to Allah." },
        { t: "Belief in Divine Decree", d: "Good and bad come by Allah's knowledge — with full human responsibility and choice. Allah knows and writes; we strive and choose." },
      ];

  const names = [
    { ar: "الرَّحْمَٰن", en: "Ar-Rahmān", m: isAr ? "الرحمن الذي وسعت رحمته كل شيء" : "The Most Merciful — whose mercy encompasses all" },
    { ar: "الرَّحِيم", en: "Ar-Raheem", m: isAr ? "الرحيم بعباده المؤمنين" : "The Especially Merciful to believers" },
    { ar: "الْمَلِك", en: "Al-Malik", m: isAr ? "المالك المتصرف في الكون" : "The Sovereign of all dominion" },
    { ar: "الْقُدُّوس", en: "Al-Quddūs", m: isAr ? "المنزّه عن كل عيب" : "The Pure, free from all imperfection" },
    { ar: "السَّلَام", en: "As-Salām", m: isAr ? "السالم من النقائص ومانح السلام" : "The Source of Peace" },
    { ar: "الْغَفُور", en: "Al-Ghafūr", m: isAr ? "يغفر الذنوب جميعًا لمن تاب" : "The Forgiving — who pardons all sin upon repentance" },
    { ar: "الْوَدُود", en: "Al-Wadūd", m: isAr ? "المحب لأوليائه" : "The Loving — affectionate to His servants" },
    { ar: "الْحَكِيم", en: "Al-Hakeem", m: isAr ? "الذي يضع الأشياء في مواضعها" : "The All-Wise" },
    { ar: "النُّور", en: "An-Nūr", m: isAr ? "نور السماوات والأرض" : "The Light of the heavens and earth" },
  ];

  return (
    <section id="iman" className="relative py-24 md:py-32 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">PILLARS OF FAITH</div>
          <h2 className={`text-4xl md:text-6xl font-bold text-primary text-balance ${isAr ? "font-arabic" : "font-display"}`}>
            {isAr ? "أركانُ الإيمان الستة" : "The Six Pillars of Faith"}
          </h2>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {pillars.map((p, i) => (
            <article key={p.t} className="bg-card border border-border/60 rounded-2xl p-7 hover:border-gold/50 hover:shadow-elegant transition-all">
              <div className="font-display text-gold text-sm mb-3">0{i + 1}</div>
              <h3 className={`text-xl font-bold text-primary mb-3 ${isAr ? "font-arabic" : ""}`}>{p.t}</h3>
              <p className={`text-foreground/80 leading-relaxed ${isAr ? "font-arabic leading-loose" : ""}`}>{p.d}</p>
            </article>
          ))}
        </div>

        <div className="text-center mb-10">
          <div className="text-xs tracking-[0.4em] font-display text-gold mb-3 uppercase">99 NAMES</div>
          <h3 className={`text-3xl md:text-4xl font-bold text-primary ${isAr ? "font-arabic" : "font-display"}`}>
            {isAr ? "من أسماء الله الحُسنى" : "From the Beautiful Names of Allah"}
          </h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {names.map((n) => (
            <div key={n.en} className="bg-card border border-border/60 rounded-xl p-5 hover:border-gold/60 transition-all text-center">
              <div className="font-arabic text-3xl text-primary mb-2">{n.ar}</div>
              <div className="text-xs tracking-[0.2em] text-gold font-display mb-2">{n.en}</div>
              <div className={`text-sm text-foreground/75 ${isAr ? "font-arabic" : ""}`}>{n.m}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
