import {
  BookOpen,
  Clock,
  Headphones,
  Languages,
  HeartHandshake,
  Sparkles,
  GraduationCap,
  Compass,
  Download,
  Smartphone,
  ExternalLink,
} from "lucide-react";

type Resource = {
  title: string;
  desc: string;
  href: string;
  badge?: string;
};

type Bundle = {
  icon: React.ComponentType<{ className?: string }>;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  items: Resource[];
};

const BUNDLES: Bundle[] = [
  {
    icon: Clock,
    titleAr: "أوقات الصلاة والقبلة",
    titleEn: "Prayer times & Qibla",
    descAr: "تنبيهات الصلاة، اتجاه القبلة، وتعليم الوضوء والصلاة خطوة بخطوة.",
    descEn: "Adhan reminders, Qibla direction, and step-by-step wudu & prayer tutorials.",
    items: [
      { title: "Muslim Pro", desc: "مواقيت + قبلة + قرآن — iOS / Android", href: "https://www.muslimpro.com", badge: "App" },
      { title: "Athan by IslamicFinder", desc: "تنبيهات أذان مجانية بدون إعلانات مزعجة", href: "https://www.islamicfinder.org/athan/", badge: "App" },
      { title: "How to Pray (Yaqeen)", desc: "فيديو تعليمي مختصر للصلاة للمسلم الجديد", href: "https://yaqeeninstitute.org/learning-modules/how-to-pray", badge: "Video" },
    ],
  },
  {
    icon: BookOpen,
    titleAr: "القرآن — قراءة واستماع",
    titleEn: "Qur'an — read & listen",
    descAr: "أفضل المنصات لقراءة القرآن بلغتك، والاستماع لأشهر القراء.",
    descEn: "Best platforms to read the Qur'an in your language and listen to top reciters.",
    items: [
      { title: "Quran.com", desc: "ترجمة لأكثر من 50 لغة + تفسير", href: "https://quran.com", badge: "Web" },
      { title: "Tarteel AI", desc: "اقرأ بصوتك ويُصحّح لك التلاوة بالذكاء الاصطناعي", href: "https://www.tarteel.ai", badge: "App" },
      { title: "Mushaf — Mp3Quran", desc: "كل القراء بصوت واضح، تحميل مجاني", href: "https://mp3quran.net", badge: "Audio" },
    ],
  },
  {
    icon: GraduationCap,
    titleAr: "الحديث والسُّنّة",
    titleEn: "Hadith & Sunnah",
    descAr: "صحيح البخاري ومسلم بترجمات موثّقة، وشروح للمبتدئين.",
    descEn: "Sahih al-Bukhari & Muslim with verified translations, plus beginner commentaries.",
    items: [
      { title: "Sunnah.com", desc: "البخاري ومسلم وباقي الكتب الستة + بحث", href: "https://sunnah.com", badge: "Web" },
      { title: "40 Hadith Nawawi", desc: "أربعون نووية — قاعدة الأخلاق في الإسلام", href: "https://sunnah.com/nawawi40", badge: "Free" },
      { title: "Riyad as-Salihin", desc: "رياض الصالحين — مختصر للحياة اليومية", href: "https://sunnah.com/riyadussalihin", badge: "Book" },
    ],
  },
  {
    icon: Sparkles,
    titleAr: "الأذكار والأدعية اليومية",
    titleEn: "Daily duas & adhkar",
    descAr: "حصن المسلم — أذكار الصباح والمساء، النوم، الطعام، السفر.",
    descEn: "Fortress of the Muslim — morning/evening, sleep, food, and travel supplications.",
    items: [
      { title: "Hisn al-Muslim — حصن المسلم", desc: "تطبيق مجاني بكل اللغات", href: "https://hisnmuslim.com/en/", badge: "App" },
      { title: "Morning & Evening Athkar", desc: "أذكار الصباح والمساء مع الصوت", href: "https://www.hisnmuslim.com/?l=en&p=27", badge: "Audio" },
    ],
  },
  {
    icon: Compass,
    titleAr: "الفقه للمسلم الجديد",
    titleEn: "Fiqh for new Muslims",
    descAr: "ما الحلال؟ ما الحرام؟ كيف أصوم؟ كيف أزكّي؟ — إجابات بلغة مبسّطة.",
    descEn: "What is halal? What is haram? How to fast? How to give zakat? — beginner-friendly answers.",
    items: [
      { title: "New Muslim Academy", desc: "دروس مرتّبة مع شهادة مجانية", href: "https://newmuslimacademy.org", badge: "Course" },
      { title: "Yaqeen Institute", desc: "مقالات عميقة بأسلوب عصري + بحث علمي", href: "https://yaqeeninstitute.org", badge: "Research" },
      { title: "AlMaghrib Seminars", desc: "دورات مع علماء معتمدين", href: "https://www.almaghrib.org", badge: "Course" },
    ],
  },
  {
    icon: Languages,
    titleAr: "تعلّم العربية والصلاة",
    titleEn: "Learn Arabic & prayer",
    descAr: "خطوات صغيرة لحفظ الفاتحة وقصار السور، وفهم لغة القرآن.",
    descEn: "Small steps to memorize Al-Fatiha, short surahs, and understand Qur'anic Arabic.",
    items: [
      { title: "Quranic — Learn Arabic", desc: "تطبيق ممتاز لمفردات القرآن", href: "https://quranicwisdom.com", badge: "App" },
      { title: "Bayyinah TV (Nouman Ali Khan)", desc: "شروح بلاغية للقرآن بالإنجليزية", href: "https://bayyinah.tv", badge: "Video" },
      { title: "Madinah Arabic", desc: "كتب المدينة لتعلّم العربية مجانًا", href: "https://www.madinaharabic.com", badge: "Free" },
    ],
  },
  {
    icon: Headphones,
    titleAr: "محاضرات ودروس صوتية",
    titleEn: "Lectures & podcasts",
    descAr: "علماء ودعاة موثوقون بلغات متعددة — اسمع وأنت تقود أو تمشي.",
    descEn: "Trusted scholars in multiple languages — listen while you drive or walk.",
    items: [
      { title: "Mufti Menk", desc: "محاضرات قصيرة عملية بالإنجليزية", href: "https://www.youtube.com/@muftimenk", badge: "YouTube" },
      { title: "Omar Suleiman", desc: "شيخ مرتبط بالقلب — قصص الأنبياء والصحابة", href: "https://www.youtube.com/@OmarSuleiman404", badge: "YouTube" },
      { title: "Yasir Qadhi", desc: "محاضرات عقدية وتاريخية معمّقة", href: "https://www.youtube.com/@dryasirqadhi", badge: "YouTube" },
    ],
  },
  {
    icon: HeartHandshake,
    titleAr: "مجتمع ودعم نفسي",
    titleEn: "Community & support",
    descAr: "لست وحدك — مجتمعات مسلمين جدد وموجّهون عبر الإنترنت.",
    descEn: "You're not alone — new-Muslim communities and online mentors.",
    items: [
      { title: "Reddit r/converts", desc: "مجتمع مسلمين جدد يدعم بعضهم", href: "https://www.reddit.com/r/converts/", badge: "Community" },
      { title: "Solace UK", desc: "دعم نفسي ومجتمعي للمسلمات الجدد", href: "https://www.solacemf.com", badge: "NGO" },
      { title: "EmbraceUK", desc: "بيت روحي ومادي للمعتنقين الجدد", href: "https://embraceuk.org", badge: "NGO" },
    ],
  },
  {
    icon: Smartphone,
    titleAr: "خرائط المساجد والحلال",
    titleEn: "Mosque & halal finder",
    descAr: "ابحث عن أقرب مسجد أو مطعم حلال أينما كنت في العالم.",
    descEn: "Find the nearest mosque or halal restaurant wherever you are.",
    items: [
      { title: "Salatomatic", desc: "أكبر دليل مساجد في العالم", href: "https://www.salatomatic.com", badge: "Map" },
      { title: "Zabihah", desc: "دليل المطاعم الحلال + مراجعات", href: "https://www.zabihah.com", badge: "Map" },
    ],
  },
];

export function NewMuslimBundle({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const isAr = lang === "ar";
  return (
    <section id="bundle" className="py-24 md:py-28 px-6 bg-secondary/40 relative overflow-hidden">
      <div className="absolute inset-0 arabesque opacity-20 pointer-events-none" />
      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-background/60 backdrop-blur-sm mb-5">
            <Download className="w-3.5 h-3.5 text-gold" />
            <span className="text-[10px] tracking-[0.3em] font-display text-gold uppercase">
              Starter Pack
            </span>
          </div>
          <h2
            className={`text-4xl md:text-6xl font-bold text-primary mb-4 text-balance ${
              isAr ? "font-arabic" : "font-display"
            }`}
          >
            {isAr ? "حقيبة المسلم الجديد" : "The New Muslim Starter Pack"}
          </h2>
          <p
            className={`text-base md:text-lg text-foreground/75 max-w-2xl mx-auto leading-relaxed ${
              isAr ? "font-arabic" : ""
            }`}
            dir={isAr ? "rtl" : "ltr"}
          >
            {isAr
              ? "كل ما تحتاجه في مكان واحد — تطبيقات، كتب، دروس، ومجتمع. اختَر ما يناسبك، ولا تستعجِل."
              : "Everything you need in one place — apps, books, lessons, and community. Pick what fits you and take your time."}
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BUNDLES.map((b) => {
            const Icon = b.icon;
            return (
              <article
                key={b.titleEn}
                className="group flex flex-col bg-background border border-border/60 rounded-2xl p-7 hover:border-gold/50 hover:shadow-elegant transition-all"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center text-primary">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`text-lg font-bold text-primary leading-tight ${isAr ? "font-arabic" : "font-display"}`}>
                      {isAr ? b.titleAr : b.titleEn}
                    </h3>
                    <p className="text-[10px] tracking-[0.25em] text-muted-foreground uppercase mt-1" dir="ltr">
                      {isAr ? b.titleEn : b.titleAr}
                    </p>
                  </div>
                </div>

                <p className={`text-sm text-foreground/70 leading-relaxed mb-5 ${isAr ? "font-arabic" : ""}`} dir={isAr ? "rtl" : "ltr"}>
                  {isAr ? b.descAr : b.descEn}
                </p>

                <ul className="space-y-2.5 mt-auto">
                  {b.items.map((it) => (
                    <li key={it.href}>
                      <a
                        href={it.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/item flex items-start gap-3 p-3 rounded-xl border border-border/40 hover:border-gold/50 hover:bg-secondary/40 transition"
                        dir="ltr"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-semibold text-primary">{it.title}</span>
                            {it.badge && (
                              <span className="text-[9px] tracking-widest px-2 py-0.5 rounded-full bg-emerald/15 text-emerald font-display uppercase">
                                {it.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5 leading-snug" dir={isAr ? "rtl" : "ltr"}>
                            {it.desc}
                          </p>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-muted-foreground shrink-0 mt-0.5 group-hover/item:text-gold transition" />
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <p className={`mt-12 text-center text-sm text-muted-foreground max-w-2xl mx-auto ${isAr ? "font-arabic" : ""}`} dir={isAr ? "rtl" : "ltr"}>
          {isAr
            ? "نصيحة: لا تحاول قراءة كل شيء في يوم. اختَر مصدرًا واحدًا من كل قسم، والتزم به أسبوعًا. الإسلام ليس امتحانًا — هو طريقُ سلام."
            : "Tip: Don't try to read everything in a day. Pick one item from each section and stick with it for a week. Islam isn't an exam — it's a path of peace."}
        </p>
      </div>
    </section>
  );
}
