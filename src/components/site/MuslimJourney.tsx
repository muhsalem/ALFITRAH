type Lang = "ar" | "en";

const T = {
  ar: {
    eyebrow: "رحلة المسلم",
    title: "إسلامٌ · إيمانٌ · إحسان",
    sub: "ثلاث مراتب في حديث جبريل ﷺ: تبدأ من القدم، وتُسمَى في القلب، وتُتوَّج بالمشاهدة.",
    essentials: "ما لا يسع المسلم جهله",
    essentialsList: [
      { t: "الطهارة والوضوء", d: "كيف تتطهر للصلاة — الوضوء، الغسل، التيمم عند فقد الماء." },
      { t: "الصلوات الخمس", d: "الفجر · الظهر · العصر · المغرب · العشاء. أوقاتها، وكيفيتها، وما يُقال فيها." },
      { t: "أركان الإسلام الخمسة", d: "الشهادتان، الصلاة، الزكاة، الصوم، الحج لمن استطاع." },
      { t: "أركان الإيمان الستة", d: "الإيمان بالله، وملائكته، وكتبه، ورسله، واليوم الآخر، والقدر خيره وشره." },
      { t: "قراءة الفاتحة وقصار السور", d: "الفاتحة لا تصح الصلاة بدونها، ومعها سور قصيرة سهلة الحفظ." },
      { t: "الحلال والحرام الأساسي", d: "تحريم الخمر، الميتة، لحم الخنزير، الربا، الزنا، الكذب، الغيبة." },
    ],
    stages: [
      {
        n: "01",
        name: "الإسلام",
        en: "Islam — Submission",
        hadith: "«الإسلام أن تشهد أن لا إله إلا الله وأن محمداً رسول الله، وتقيم الصلاة، وتؤتي الزكاة، وتصوم رمضان، وتحج البيت إن استطعت إليه سبيلاً.»",
        body: "هذه مرتبة الجوارح. أن تَنقاد لأمر الله ظاهراً. كل مسلم بدأ هنا — لا يُحقَر مَن بدأ، فالتدرّج سنة الله في خلقه.",
        steps: ["انطق الشهادتين بصدق", "اغتسل غسلاً كاملاً (مستحب)", "ابدأ بالصلاة ولو بصعوبة", "تعلّم الفاتحة"],
      },
      {
        n: "02",
        name: "الإيمان",
        en: "Iman — Faith",
        hadith: "«الإيمان أن تؤمن بالله، وملائكته، وكتبه، ورسله، واليوم الآخر، وتؤمن بالقدر خيره وشره.»",
        body: "هذه مرتبة القلب. حين يَرسخ اليقين، وتسكن النفس، وتشتاق للقاء ربها. هنا تتحوّل العبادة من تكليف إلى لذّة.",
        steps: ["اقرأ في معاني أسماء الله الحسنى", "تدبّر القرآن (لو آية كل يوم)", "صاحب أهل الإيمان", "أكثر من ذكر الموت والآخرة"],
      },
      {
        n: "03",
        name: "الإحسان",
        en: "Ihsan — Excellence",
        hadith: "«الإحسان أن تعبد الله كأنك تراه، فإن لم تكن تراه فإنه يراك.»",
        body: "أعلى المراتب. أن تعيش بمراقبة الله في خلوتك قبل جلوتك. هذا مقام الأنبياء والصدّيقين — وهو ممكن لكل صادق.",
        steps: ["قيام الليل ولو ركعتين", "الإخلاص في كل عمل ولو صغير", "محاسبة النفس قبل النوم", "خدمة الخلق ابتغاء وجه الله"],
      },
    ],
  },
  en: {
    eyebrow: "The Muslim's Journey",
    title: "Islām · Imān · Iḥsān",
    sub: "Three ranks from Hadith of Gabriel: it begins with the limbs, rises to the heart, and culminates in nearness.",
    essentials: "What Every Muslim Must Know",
    essentialsList: [
      { t: "Purification & Wudū'", d: "How to purify for prayer — ablution, ghusl, tayammum when no water." },
      { t: "The Five Daily Prayers", d: "Fajr · Dhuhr · ʿAṣr · Maghrib · ʿIshāʾ. Their times, how to pray, what to recite." },
      { t: "The 5 Pillars of Islam", d: "Shahada, prayer, zakat, fasting Ramadan, Hajj if able." },
      { t: "The 6 Articles of Faith", d: "Belief in Allah, angels, books, messengers, Last Day, and divine decree." },
      { t: "Al-Fātiḥa & short Surahs", d: "Prayer is invalid without Al-Fātiḥa; learn short, easy surahs alongside it." },
      { t: "Core Ḥalāl & Ḥarām", d: "Prohibition of alcohol, carrion, pork, riba (interest), zina, lying, backbiting." },
    ],
    stages: [
      {
        n: "01",
        name: "Islām",
        en: "Submission",
        hadith: "«Islam is to testify there is no god but Allah and Muhammad is His Messenger, to establish prayer, give zakat, fast Ramadan, and perform Hajj if able.»",
        body: "The rank of the limbs. Outward submission to Allah's command. Every Muslim begins here — never look down on a beginner; gradual growth is Allah's way.",
        steps: ["Sincerely pronounce the Shahada", "Take a full bath (ghusl, recommended)", "Begin prayer, even imperfectly", "Memorize Al-Fātiḥa"],
      },
      {
        n: "02",
        name: "Imān",
        en: "Faith",
        hadith: "«Imān is to believe in Allah, His angels, His books, His messengers, the Last Day, and divine decree — its good and its evil.»",
        body: "The rank of the heart. When certainty settles, the soul finds peace and yearns to meet its Lord. Worship turns from duty into delight.",
        steps: ["Reflect on Allah's Beautiful Names", "Ponder the Qur'an (one verse a day)", "Keep company with the faithful", "Remember death and the hereafter often"],
      },
      {
        n: "03",
        name: "Iḥsān",
        en: "Excellence",
        hadith: "«Iḥsān is to worship Allah as if you see Him, and though you see Him not, truly He sees you.»",
        body: "The highest rank. Living in awareness of Allah — in private before public. The station of the prophets and the truthful — yet open to every sincere soul.",
        steps: ["Pray night prayer, even two rakʿahs", "Pure intention in every small deed", "Self-accounting before sleep", "Serve creation seeking Allah's face"],
      },
    ],
  },
} as const;

export function MuslimJourney({ lang = "ar" }: { lang?: Lang }) {
  const t = T[lang];
  const isAr = lang === "ar";
  return (
    <section
      id="journey"
      className="relative py-24 md:py-32 px-6 bg-gradient-to-b from-background via-secondary/30 to-background overflow-hidden"
      dir={isAr ? "rtl" : "ltr"}
    >
      <div className="absolute inset-0 arabesque opacity-60" aria-hidden />
      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">
            {t.eyebrow}
          </div>
          <h2 className={`${isAr ? "font-arabic" : "font-display"} text-4xl md:text-6xl font-bold text-primary mb-4 text-balance leading-tight`}>
            {t.title}
          </h2>
          <p className={`${isAr ? "font-arabic text-lg" : ""} text-muted-foreground max-w-2xl mx-auto`}>
            {t.sub}
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        {/* Three Stages */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {t.stages.map((s, i) => (
            <article
              key={s.n}
              className="group relative bg-card border border-border/60 rounded-3xl p-8 hover:border-gold/60 hover:shadow-elegant transition-all duration-500 overflow-hidden"
            >
              <div className="absolute -top-2 -end-2 w-32 h-32 rounded-full bg-gold-gradient opacity-[0.07] group-hover:opacity-20 blur-2xl transition-opacity" />
              <div className="relative">
                <div className="flex items-baseline justify-between mb-4">
                  <span className="font-display text-5xl text-gold/30 group-hover:text-gold/60 transition-colors" dir="ltr">
                    {s.n}
                  </span>
                  <span className="text-xs tracking-[0.3em] text-muted-foreground uppercase" dir="ltr">
                    {s.en}
                  </span>
                </div>
                <h3 className={`${isAr ? "font-arabic" : "font-display"} text-3xl md:text-4xl font-bold text-primary mb-4`}>
                  {s.name}
                </h3>
                <blockquote className={`${isAr ? "font-arabic" : ""} text-sm leading-loose text-foreground/75 italic border-s-2 border-gold/40 ps-4 mb-5`}>
                  {s.hadith}
                </blockquote>
                <p className={`${isAr ? "font-arabic" : ""} text-foreground/85 leading-relaxed mb-6`}>
                  {s.body}
                </p>
                <ul className={`${isAr ? "font-arabic" : ""} space-y-2 text-sm text-foreground/80`}>
                  {s.steps.map((st) => (
                    <li key={st} className="flex items-start gap-2">
                      <span className="mt-1.5 inline-block w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                      <span>{st}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {/* Stage flow arrow */}
              {i < 2 && (
                <div className="hidden md:block absolute top-1/2 -end-3 z-10 -translate-y-1/2 w-6 h-6 rounded-full bg-gold-gradient items-center justify-center text-gold-foreground font-bold text-xs">
                  {isAr ? "←" : "→"}
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Essentials */}
        <div className="relative bg-primary text-primary-foreground rounded-3xl p-8 md:p-14 overflow-hidden">
          <div className="absolute inset-0 arabesque opacity-30" aria-hidden />
          <div className="relative">
            <div className="text-center mb-10">
              <div className="text-xs tracking-[0.4em] font-display text-gold mb-3 uppercase">
                {isAr ? "أساسيات" : "Essentials"}
              </div>
              <h3 className={`${isAr ? "font-arabic" : "font-display"} text-3xl md:text-4xl font-bold text-balance`}>
                {t.essentials}
              </h3>
              <div className="mx-auto mt-5 h-px w-20 bg-gold-gradient" />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {t.essentialsList.map((e, i) => (
                <div
                  key={e.t}
                  className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-gold/40 transition-all"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-10 h-10 rounded-xl bg-gold-gradient flex items-center justify-center text-gold-foreground font-display font-bold text-sm shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h4 className={`${isAr ? "font-arabic" : "font-display"} text-lg font-bold text-white`}>
                      {e.t}
                    </h4>
                  </div>
                  <p className={`${isAr ? "font-arabic" : ""} text-sm leading-relaxed text-white/75`}>
                    {e.d}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
