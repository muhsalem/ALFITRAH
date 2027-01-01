import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BookOpen,
  ScrollText,
  Compass,
  MessagesSquare,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";

export const Route = createFileRoute("/resources")({
  component: ResourcesPage,
  head: () => ({
    meta: [
      { title: "المصادر الموثّقة — كتب، قرآن، تفسير، مقارنة | AL-FITRAH" },
      {
        name: "description",
        content:
          "مكتبة موثّقة لكل مرحلة: تعريف مبسّط لغير المسلمين، الوحي (القرآن والسنة)، الفهم (التفسير والسيرة)، الحوار (مقارنة الأديان والشبهات).",
      },
      { property: "og:title", content: "المصادر الموثّقة — AL-FITRAH" },
      {
        property: "og:description",
        content:
          "أربعة أبواب موثّقة: التعريف، الوحي، الفهم، الحوار — روابط مباشرة لمصادر معتمدة.",
      },
      { property: "og:url", content: "/resources" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ar_AR" },
      { property: "og:image", content: "https://fitrahglobal.lovable.app/og-image-ar.jpg?v=fitrah-2027" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "الفطرة — المصادر الموثّقة" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "المصادر الموثّقة — الفطرة" },
      { name: "twitter:description", content: "أربعة أبواب موثّقة: التعريف، الوحي، الفهم، الحوار." },
      { name: "twitter:image", content: "https://fitrahglobal.lovable.app/og-image-ar.jpg?v=fitrah-2027" },
    ],
    links: [{ rel: "canonical", href: "/resources" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "المصادر الموثّقة — AL-FITRAH",
          inLanguage: "ar",
          description:
            "أربعة أبواب موثّقة: التعريف، الوحي، الفهم، الحوار.",
        }),
      },
    ],
  }),
});

type Item = {
  title: string;
  by?: string;
  desc: string;
  href: string;
  badge?: string;
};

type Section = {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  eyebrow: string;
  title: string;
  intro: string;
  items: Item[];
};

const SECTIONS: Section[] = [
  {
    id: "intro",
    icon: BookOpen,
    eyebrow: "الباب الأول",
    title: "مصادر التعريف — كتب مبسّطة لغير المسلمين",
    intro:
      "مدخلٌ هادئٌ للإسلام بلغةٍ واضحة، بدون مصطلحات معقّدة — مناسبة لمن يقرأ عن الإسلام لأوّل مرّة.",
    items: [
      {
        title: "What Everyone Should Know About Islam and Muslims",
        by: "Suzanne Haneef",
        desc: "أشهر كتاب تعريفي للغرب، بسيط وعميق في آنٍ واحد.",
        href: "https://www.goodreads.com/book/show/1019249",
        badge: "Book",
      },
      {
        title: "Islam in Focus",
        by: "Hammudah Abdalati",
        desc: "ملخّصٌ كلاسيكي للعقيدة والعبادة والأخلاق — مترجم لعشرات اللغات.",
        href: "https://archive.org/details/IslamInFocusHammudahAbdalati",
        badge: "Free PDF",
      },
      {
        title: "A Brief Illustrated Guide to Understanding Islam",
        by: "I. A. Ibrahim",
        desc: "مصوّر، مختصر، يجيب على أكثر الأسئلة شيوعًا.",
        href: "https://www.islam-guide.com/",
        badge: "Free",
      },
      {
        title: "The Religion of Islam",
        by: "Sheikh AbdulRahman Al-Sheha",
        desc: "كتاب مرجعي مجاني — تعريفٌ شاملٌ بلا تعقيد.",
        href: "https://d1.islamhouse.com/data/en/ih_books/single/en_The_Religion_of_Islam.pdf",
        badge: "Free PDF",
      },
      {
        title: "Don't Be Sad — لا تحزن",
        by: "Dr. Aaidh ibn Abdullah al-Qarni",
        desc: "كتاب راحة نفسية يلامس قلب الباحث عن السلام.",
        href: "https://archive.org/details/DontBeSadAidhAlQarni",
        badge: "Free PDF",
      },
    ],
  },
  {
    id: "revelation",
    icon: ScrollText,
    eyebrow: "الباب الثاني",
    title: "مصادر الوحي — القرآن والسنة",
    intro:
      "النصّ الأصلي محفوظ منذ ١٤ قرنًا. هذه أوثق المنصّات العالمية لقراءة القرآن والسنّة بمختلف اللغات والترجمات.",
    items: [
      {
        title: "Quran.com",
        desc: "القرآن كاملًا — أكثر من 50 ترجمة + تلاوات + تفسير مختصر.",
        href: "https://quran.com",
        badge: "Web",
      },
      {
        title: "Tanzil.net",
        desc: "نصّ القرآن الموثّق رقميًّا (مرجع تقني لكثير من التطبيقات).",
        href: "https://tanzil.net",
        badge: "Reference",
      },
      {
        title: "Mp3Quran.net",
        desc: "كل القراء بصوتٍ نقي، تحميل مجاني، بدون إعلانات.",
        href: "https://mp3quran.net",
        badge: "Audio",
      },
      {
        title: "Sunnah.com",
        desc: "الكتب الستّة (البخاري، مسلم، أبو داود، الترمذي، النسائي، ابن ماجه) + بحث.",
        href: "https://sunnah.com",
        badge: "Hadith",
      },
      {
        title: "Dorar.net — الموسوعة الحديثية",
        desc: "تخريج الأحاديث ودرجتها (صحيح/حسن/ضعيف) من علماء معتمدين.",
        href: "https://dorar.net/hadith",
        badge: "Verification",
      },
      {
        title: "Islamweb — Hadith",
        desc: "أحاديث مصنّفة بالموضوع مع شرحٍ مختصر بعدّة لغات.",
        href: "https://www.islamweb.net/en/hadiths/",
        badge: "Multi-lang",
      },
    ],
  },
  {
    id: "understanding",
    icon: Compass,
    eyebrow: "الباب الثالث",
    title: "مصادر الفهم — التفسير والسيرة",
    intro:
      "بعد القراءة يأتي الفهم: لماذا نزلت الآية؟ وكيف عاش النبي ﷺ ما يدعو إليه؟ هذه أوثق مصادر التفسير والسيرة.",
    items: [
      {
        title: "Tafsir Ibn Kathir (English)",
        desc: "أشهر تفسيرٍ كلاسيكي مترجم — منهج السلف.",
        href: "https://www.alim.org/quran/tafsir/ibn-kathir/",
        badge: "Tafsir",
      },
      {
        title: "Tafsir As-Saʿdi — تيسير الكريم الرحمن",
        desc: "تفسيرٌ مبسّط معاصر، مناسب للمبتدئ.",
        href: "https://quran.com/1?translations=169",
        badge: "Beginner",
      },
      {
        title: "Quran Reflect (Tadabbur)",
        desc: "خواطر علماء معاصرين على الآيات بأسلوبٍ عصري.",
        href: "https://quranreflect.com",
        badge: "Modern",
      },
      {
        title: "Sealed Nectar — الرحيق المختوم",
        by: "Safi-ur-Rahman al-Mubarakpuri",
        desc: "أوّل جائزة عالمية لكتاب السيرة — مترجم لعشرات اللغات.",
        href: "https://archive.org/details/TheSealedNectar",
        badge: "Free PDF",
      },
      {
        title: "Muhammad: His Life Based on the Earliest Sources",
        by: "Martin Lings",
        desc: "سيرةٌ أدبيّة راقية، يُوصى بها لغير المسلمين الباحثين بعمق.",
        href: "https://www.goodreads.com/book/show/110028",
        badge: "Book",
      },
      {
        title: "Bayyinah TV — Nouman Ali Khan",
        desc: "شروحٌ بلاغية للقرآن بالإنجليزية — للفهم العميق.",
        href: "https://bayyinah.tv",
        badge: "Video",
      },
    ],
  },
  {
    id: "dialogue",
    icon: MessagesSquare,
    eyebrow: "الباب الرابع",
    title: "مصادر الحوار — مقارنة الأديان والشبهات",
    intro:
      "للباحثين والمحاورين: أعمالٌ علميّةٌ هادئة في مقارنة الأديان والردّ على الشبهات الفكريّة المعاصرة.",
    items: [
      {
        title: "The Bible, the Qur'an and Science",
        by: "Maurice Bucaille",
        desc: "أشهر دراسة علميّة مقارنة بين الكتب المقدّسة والعلم الحديث.",
        href: "https://archive.org/details/TheBibleTheQuranAndScience",
        badge: "Free PDF",
      },
      {
        title: "The Choice: Islam and Christianity",
        by: "Ahmed Deedat",
        desc: "حواراتٌ كلاسيكية مع رجال الدين المسيحيين.",
        href: "https://archive.org/details/TheChoiceIslamAndChristianityVol1",
        badge: "Classic",
      },
      {
        title: "Misgod'ed",
        by: "Laurence B. Brown",
        desc: "طبيبٌ معتنق — يحلّل الكتاب المقدّس بمنهجٍ علمي.",
        href: "https://www.leveltruth.com",
        badge: "Convert",
      },
      {
        title: "Yaqeen Institute",
        desc: "أبحاثٌ معاصرة في الشبهات (وجود الله، النص، الأخلاق، النساء، الجهاد).",
        href: "https://yaqeeninstitute.org",
        badge: "Research",
      },
      {
        title: "Sapience Institute",
        desc: "حجج فلسفية وعقدية بأسلوبٍ أكاديمي حديث (Hamza Tzortzis).",
        href: "https://sapienceinstitute.org",
        badge: "Philosophy",
      },
      {
        title: "Islam Question & Answer",
        desc: "إجاباتٌ علمية لأسئلة الفقه والعقيدة بعشرات اللغات.",
        href: "https://islamqa.info",
        badge: "Q&A",
      },
      {
        title: "Bible Contradictions — WikiIslam Archive",
        desc: "مرجع مقارن لمن يدرس النصوص — استعمله بحذرٍ علمي.",
        href: "https://www.call-to-monotheism.com",
        badge: "Reference",
      },
    ],
  },
];

function ResourcesPage() {
  return (
    <div dir="rtl" className="min-h-screen bg-background font-arabic">
      <SiteHeader lang="ar" />

      <main className="pt-28 pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <header className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-gold/5 mb-5">
              <ShieldCheck className="w-3.5 h-3.5 text-gold" />
              <span className="text-[10px] tracking-[0.3em] font-display text-gold uppercase">
                Verified Sources
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-primary mb-5 text-balance font-arabic">
              المصادر الموثّقة
            </h1>
            <p className="text-base md:text-lg text-foreground/75 max-w-2xl mx-auto leading-relaxed font-arabic">
              أربعة أبوابٍ مرتّبة لرحلتك: تعرّف، اقرأ الوحي، افهم، ثم حاور.
              كل مصدرٍ موثّق ومراجَع من علماء أو مؤسّساتٍ معتمدة.
            </p>
            <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />

            <nav className="mt-10 flex flex-wrap justify-center gap-3 text-sm">
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="px-4 py-2 rounded-full border border-border/60 hover:border-gold/60 hover:text-gold transition"
                >
                  {s.title.split("—")[0].trim()}
                </a>
              ))}
            </nav>
          </header>

          <div className="space-y-20">
            {SECTIONS.map((s) => {
              const Icon = s.icon;
              return (
                <section key={s.id} id={s.id} className="scroll-mt-24">
                  <div className="flex items-start gap-4 mb-8">
                    <div className="shrink-0 w-14 h-14 rounded-2xl bg-gold-gradient flex items-center justify-center text-primary">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-[10px] tracking-[0.3em] font-display text-gold uppercase mb-1">
                        {s.eyebrow}
                      </div>
                      <h2 className="text-2xl md:text-3xl font-bold text-primary leading-tight font-arabic">
                        {s.title}
                      </h2>
                      <p className="mt-3 text-sm md:text-base text-foreground/70 max-w-3xl leading-relaxed font-arabic">
                        {s.intro}
                      </p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {s.items.map((it) => (
                      <a
                        key={it.href}
                        href={it.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col bg-card border border-border/60 rounded-2xl p-6 hover:border-gold/50 hover:shadow-elegant transition-all"
                        dir="ltr"
                      >
                        <div className="flex items-center gap-2 flex-wrap mb-2">
                          <span className="text-base font-semibold text-primary font-display leading-snug">
                            {it.title}
                          </span>
                          {it.badge && (
                            <span className="text-[9px] tracking-widest px-2 py-0.5 rounded-full bg-emerald/15 text-emerald font-display uppercase">
                              {it.badge}
                            </span>
                          )}
                        </div>
                        {it.by && (
                          <div className="text-xs text-muted-foreground mb-2 italic">
                            {it.by}
                          </div>
                        )}
                        <p className="text-sm text-foreground/70 leading-relaxed font-arabic" dir="rtl">
                          {it.desc}
                        </p>
                        <div className="mt-4 inline-flex items-center gap-1.5 text-xs text-gold opacity-80 group-hover:opacity-100">
                          <span className="font-display tracking-wider">OPEN</span>
                          <ExternalLink className="w-3 h-3" />
                        </div>
                      </a>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          <div className="mt-20 p-6 md:p-8 rounded-2xl border border-gold/30 bg-gold/5 text-center">
            <p className="text-sm md:text-base text-foreground/80 leading-relaxed max-w-3xl mx-auto font-arabic">
              ملاحظة: الروابط لمصادر خارجية موثوقة. إن وجدتَ رابطًا معطّلًا أو
              تودّ اقتراح مرجعٍ جديد، {" "}
              <Link to="/contact" className="text-gold underline underline-offset-4">
                راسلنا
              </Link>{" "}
              وسنراجعه مع فريق المحتوى.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
