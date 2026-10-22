import { useState } from "react";
import { Droplets, Sparkles, Hand } from "lucide-react";

type Lang = "ar" | "en";
type Tab = "wudu" | "salah" | "ghusl";

const T = {
  ar: {
    eyebrow: "الطهارة والصلاة",
    title: "كيف أُصلّي؟ كيف أتوضّأ؟",
    subtitle: "دليلٌ بصريّ بسيط، خطوة خطوة — لا تحتاج أكثر من ٥ دقائق.",
    tabs: { wudu: "الوضوء", salah: "الصلاة", ghusl: "الغُسْل" },
    tip: "الصلوات الخمس فرضٌ من أوّل يوم. إن لم تحفظ الفاتحة بعد، فقل في موضعها: «سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر» حتى تتعلّمها — وتعلّم الباقي خطوةً خطوة.",
    watch: "شاهد فيديو عمليّ",
    wudu: {
      intro: "قبل كلّ صلاة، طهارة بسيطة بالماء.",
      steps: [
        { t: "النيّة + التسمية", b: "انوِ في قلبك، وقل: «بسم الله»." },
        { t: "اغسل كفّيك ٣ مرات", b: "ابدأ باليُمنى ثم اليسرى." },
        { t: "المضمضة والاستنشاق ٣ مرات", b: "ماء في الفم، ثم في الأنف." },
        { t: "اغسل وجهك ٣ مرات", b: "من منبت الشعر إلى الذقن، ومن أُذن إلى أُذن." },
        { t: "اغسل ذراعيك إلى المرفقين ٣ مرات", b: "اليُمنى ثم اليسرى." },
        { t: "امسح رأسك مرّة واحدة", b: "بيدين مبلولتين من الأمام للخلف." },
        { t: "امسح أُذنيك مرّة واحدة", b: "داخل وخارج، بأصابع رطبة." },
        { t: "اغسل قدميك إلى الكعبين ٣ مرات", b: "اليُمنى ثم اليسرى، وخلّل بين الأصابع." },
      ],
    },
    salah: {
      intro: "خمس صلوات يوميًا. كلّ صلاة من ٢-٤ ركعات. هذا شرح ركعة واحدة:",
      steps: [
        { t: "النيّة + استقبال القبلة", b: "اتجه إلى الكعبة (مكة)، وانوِ الصلاة في قلبك." },
        { t: "تكبيرة الإحرام", b: "ارفع يديك وقل: «الله أكبر»." },
        { t: "القراءة قائمًا", b: "اقرأ سورة الفاتحة، ثم سورة قصيرة (كالإخلاص)." },
        { t: "الركوع", b: "انحنِ بظهرٍ مستوٍ، ضع يديك على ركبتيك، وقل: «سبحان ربّي العظيم» ٣ مرات." },
        { t: "الرفع من الركوع", b: "قف معتدلًا وقل: «سمع الله لمن حمده، ربّنا ولك الحمد»." },
        { t: "السجود (سجدتان)", b: "اسجد على ٧ أعضاء (الجبهة والأنف، الكفّان، الركبتان، أطراف القدمين)، وقل: «سبحان ربّي الأعلى» ٣ مرات." },
        { t: "التشهّد والتسليم", b: "في آخر ركعة، اجلس واقرأ التشهّد، ثم سلّم يمينًا ويسارًا: «السلام عليكم ورحمة الله»." },
      ],
      counts: [
        { name: "الفجر", n: "٢ ركعات", time: "قبل الشروق" },
        { name: "الظهر", n: "٤ ركعات", time: "بعد الزوال" },
        { name: "العصر", n: "٤ ركعات", time: "بعد الظهر" },
        { name: "المغرب", n: "٣ ركعات", time: "بعد الغروب" },
        { name: "العشاء", n: "٤ ركعات", time: "بعد الشفق" },
      ],
    },
    ghusl: {
      intro: "غسلٌ كاملٌ للجسد. واجبٌ بعد الجنابة، وفي الحيض/النفاس للمرأة، ومستحبٌّ يوم الإسلام والجمعة والعيدين.",
      steps: [
        { t: "النيّة", b: "انوِ الغسل في قلبك، وقل: «بسم الله»." },
        { t: "اغسل كفّيك ٣ مرات", b: "ثم اغسل موضع الأذى إن وُجد." },
        { t: "توضّأ وضوءًا كاملًا", b: "كوضوء الصلاة تمامًا." },
        { t: "اغسل رأسك ٣ مرات", b: "أوصل الماء إلى أصول الشعر." },
        { t: "أفِض الماء على جسدك كلّه", b: "ابدأ بالشقّ الأيمن، ثم الأيسر، وتأكّد أنّ الماء وصل لكلّ موضع." },
      ],
    },
  },
  en: {
    eyebrow: "PURIFICATION & PRAYER",
    title: "How do I pray? How do I make wudu?",
    subtitle: "A simple visual guide, step by step — takes 5 minutes to learn.",
    tabs: { wudu: "Wudu", salah: "Prayer", ghusl: "Ghusl" },
    tip: "The five daily prayers are obligatory from day one. If you haven't memorized Al-Fātiḥa yet, say in its place: 'Subḥān Allāh, al-ḥamdu lillāh, lā ilāha illa Allāh, Allāhu akbar' until you learn it — and learn the rest step by step.",
    watch: "Watch a short video",
    wudu: {
      intro: "Before every prayer, a simple water purification.",
      steps: [
        { t: "Intention + Bismillah", b: "Make the intention in your heart and say: 'Bismillah'." },
        { t: "Wash your hands 3 times", b: "Start with the right, then the left." },
        { t: "Rinse mouth & nose 3 times", b: "Water in the mouth, then the nose." },
        { t: "Wash your face 3 times", b: "From hairline to chin, ear to ear." },
        { t: "Wash arms to elbows 3 times", b: "Right then left." },
        { t: "Wipe your head once", b: "With wet hands, front to back." },
        { t: "Wipe your ears once", b: "Inside and outside, with wet fingers." },
        { t: "Wash feet to ankles 3 times", b: "Right then left; rub between toes." },
      ],
    },
    salah: {
      intro: "Five daily prayers. Each is 2-4 cycles (rak'ah). One rak'ah:",
      steps: [
        { t: "Intention + Face Qibla", b: "Face the Ka'ba (Mecca). Set the intention silently." },
        { t: "Opening Takbir", b: "Raise your hands and say: 'Allahu Akbar'." },
        { t: "Recite standing", b: "Recite Al-Fātiḥa, then a short surah (like Al-Ikhlas)." },
        { t: "Bow (Rukū')", b: "Bow with a flat back, hands on knees, say: 'Subhāna Rabbiyal-'Athīm' x3." },
        { t: "Rise from bowing", b: "Stand upright: 'Sami'Allāhu liman hamidah, Rabbanā wa lakal-hamd'." },
        { t: "Prostrate (Sujūd) — twice", b: "Forehead, nose, palms, knees, toes on the floor. Say: 'Subhāna Rabbiyal-A'lā' x3." },
        { t: "Tashahhud + Salām", b: "Sit at the end, recite tashahhud, then turn right then left: 'As-salāmu 'alaykum wa rahmatullāh'." },
      ],
      counts: [
        { name: "Fajr", n: "2 rak'ah", time: "before sunrise" },
        { name: "Dhuhr", n: "4 rak'ah", time: "after midday" },
        { name: "'Asr", n: "4 rak'ah", time: "afternoon" },
        { name: "Maghrib", n: "3 rak'ah", time: "after sunset" },
        { name: "'Ishā'", n: "4 rak'ah", time: "after twilight" },
      ],
    },
    ghusl: {
      intro: "A full-body purification. Obligatory after intimacy, after menstruation/postnatal bleeding, and recommended on the day of embracing Islam, on Fridays, and on the two Eids.",
      steps: [
        { t: "Intention", b: "Make the intention in your heart, say: 'Bismillah'." },
        { t: "Wash your hands 3 times", b: "Clean any impurity first." },
        { t: "Perform a full wudu", b: "Exactly like the prayer wudu." },
        { t: "Pour water on your head 3 times", b: "Make sure water reaches the roots of the hair." },
        { t: "Wash the entire body", b: "Start with the right side, then the left. Ensure water reaches every spot." },
      ],
    },
  },
};

export function PrayerGuide({ lang = "ar" }: { lang?: Lang }) {
  const [tab, setTab] = useState<Tab>("wudu");
  const L = T[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";
  const data = L[tab];

  const tabs: { key: Tab; icon: React.ReactNode }[] = [
    { key: "wudu", icon: <Droplets className="w-4 h-4" /> },
    { key: "salah", icon: <Sparkles className="w-4 h-4" /> },
    { key: "ghusl", icon: <Hand className="w-4 h-4" /> },
  ];

  const videoLink =
    lang === "ar"
      ? tab === "wudu"
        ? "https://www.youtube.com/results?search_query=كيفية+الوضوء+للمبتدئين"
        : tab === "salah"
        ? "https://www.youtube.com/results?search_query=كيفية+الصلاة+للمبتدئين"
        : "https://www.youtube.com/results?search_query=كيفية+الغسل+الشرعي"
      : tab === "wudu"
      ? "https://www.youtube.com/results?search_query=how+to+make+wudu+step+by+step"
      : tab === "salah"
      ? "https://www.youtube.com/results?search_query=how+to+pray+in+islam+for+beginners"
      : "https://www.youtube.com/results?search_query=how+to+perform+ghusl+islam";

  return (
    <section id="prayer" className="relative py-24 md:py-32 px-6 bg-secondary/40" dir={dir}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">
            {L.eyebrow}
          </div>
          <h2
            className={`text-4xl md:text-5xl font-bold text-primary mb-3 text-balance ${
              lang === "ar" ? "font-arabic" : "font-display"
            }`}
          >
            {L.title}
          </h2>
          <p className={`text-muted-foreground ${lang === "ar" ? "font-arabic" : ""}`}>{L.subtitle}</p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {tabs.map((tb) => (
            <button
              key={tb.key}
              onClick={() => setTab(tb.key)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition ${
                tab === tb.key
                  ? "bg-gold-gradient text-primary shadow-glow"
                  : "bg-background border border-border/60 text-foreground/70 hover:border-gold/50"
              } ${lang === "ar" ? "font-arabic" : ""}`}
            >
              {tb.icon}
              {L.tabs[tb.key]}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-background rounded-3xl border border-border/60 p-6 md:p-10 shadow-elegant">
          <p
            className={`text-foreground/80 mb-6 leading-loose ${lang === "ar" ? "font-arabic text-lg" : ""}`}
          >
            {data.intro}
          </p>

          <ol className="space-y-4 mb-8">
            {data.steps.map((s, i) => (
              <li
                key={i}
                className="flex gap-4 p-4 rounded-2xl bg-secondary/50 hover:bg-secondary transition"
              >
                <span className="shrink-0 w-10 h-10 rounded-full bg-gold-gradient text-primary font-display font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <div className={lang === "ar" ? "font-arabic" : ""}>
                  <div className="font-bold text-primary text-lg mb-1">{s.t}</div>
                  <div className="text-foreground/75 leading-relaxed">{s.b}</div>
                </div>
              </li>
            ))}
          </ol>

          {tab === "salah" && "counts" in data && (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
              {data.counts.map((c) => (
                <div
                  key={c.name}
                  className="text-center p-4 rounded-2xl border border-emerald/30 bg-emerald/5"
                >
                  <div className={`font-bold text-primary ${lang === "ar" ? "font-arabic" : ""}`}>
                    {c.name}
                  </div>
                  <div className="text-emerald font-display text-sm mt-1">{c.n}</div>
                  <div className="text-xs text-muted-foreground mt-1">{c.time}</div>
                </div>
              ))}
            </div>
          )}

          <div
            className={`bg-emerald/10 border border-emerald/30 rounded-2xl p-4 text-emerald text-sm leading-relaxed mb-4 ${
              lang === "ar" ? "font-arabic" : ""
            }`}
          >
            🌿 {L.tip}
          </div>

          <a
            href={videoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:shadow-elegant transition"
          >
            ▶ {L.watch}
          </a>
        </div>
      </div>
    </section>
  );
}
