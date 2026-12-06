import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { GraduationCap, BookOpen, Globe } from "lucide-react";

export const Route = createFileRoute("/advisory-board")({
  head: () => ({
    meta: [
      { title: "مصادر علمية ومنهج المراجعة | الفطرة" },
      { name: "description", content: "قائمة الدعاة والعلماء الذين نستأنس بآرائهم ونحيل إلى دروسهم في «الفطرة» — منهج أهل السنّة والجماعة." },
      { property: "og:title", content: "المصادر العلمية | الفطرة" },
      { property: "og:description", content: "روابط مصادر علمية خارجية لا تعني إشراف أصحابها على المنصة أو اعتمادهم لمحتواها." },
      { property: "og:url", content: "/advisory-board" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "canonical", href: "/advisory-board" },
      { rel: "alternate", hreflang: "ar", href: "/advisory-board" },
      { rel: "alternate", hreflang: "en", href: "/en/advisory-board" },
    ],
  }),
  component: AdvisoryBoardPage,
});

type Scholar = {
  nameAr: string;
  nameEn: string;
  role: string;
  bio: string;
  link?: string;
  langs: string;
};

const SCHOLARS: Scholar[] = [
  {
    nameAr: "الشيخ محمد بن صالح العثيمين — رحمه الله",
    nameEn: "Shaykh Muhammad ibn Salih al-Uthaymin",
    role: "من كبار علماء المملكة العربيّة السعوديّة، عضو هيئة كبار العلماء سابقًا.",
    bio: "ترك موسوعاتٍ في العقيدة والفقه والتفسير، وشرح كتب أهل العلم بأسلوبٍ ميسّرٍ للعامّة.",
    link: "https://binothaimeen.net",
    langs: "ar",
  },
  {
    nameAr: "الشيخ يوسف استس — حفظه الله",
    nameEn: "Shaykh Yusuf Estes",
    role: "قسّ نصرانيّ سابق، داعية أمريكيّ إلى الإسلام، مؤسّس Guide US TV.",
    bio: "من أشهر دعاة الإسلام في الغرب، متخصّص في مقارنة الأديان وحوار المسيحيّين.",
    link: "https://www.guidetoislam.com",
    langs: "en",
  },
  {
    nameAr: "الشيخ ذاكر نايك — حفظه الله",
    nameEn: "Dr. Zakir Naik",
    role: "طبيب هنديّ داعية، مؤسّس Peace TV، متخصّص في المناظرات الدينيّة المقارنة.",
    bio: "له محاضرات ومناظرات في مقارنة الأديان؛ تُفحص كل دعوى بمصادرها الأصلية.",
    link: "https://www.zakirnaik.com",
    langs: "en · ur · hi",
  },
  {
    nameAr: "الشيخ عبد الرحيم غرين — حفظه الله",
    nameEn: "Shaykh Abdur-Raheem Green",
    role: "بريطانيّ اعتنق الإسلام، رئيس iERA (International Da'wah Centre).",
    bio: "من أعمدة الدعوة في هايد بارك، متخصّص في مخاطبة الملحدين واللاأدريّين.",
    link: "https://iera.org",
    langs: "en",
  },
  {
    nameAr: "الشيخ عمر سليمان — حفظه الله",
    nameEn: "Dr. Omar Suleiman",
    role: "رئيس Yaqeen Institute، أستاذ الفقه في Southern Methodist University.",
    bio: "أحد أبرز الأصوات الإسلاميّة في الغرب، معروف بمنهجه المتوازن والعميق.",
    link: "https://yaqeeninstitute.org",
    langs: "en",
  },
  {
    nameAr: "الشيخ حمزة يوسف — حفظه الله",
    nameEn: "Shaykh Hamza Yusuf",
    role: "أمريكيّ اعتنق الإسلام، مؤسّس ورئيس Zaytuna College.",
    bio: "من أعمق الدعاة في الغرب، متخصّص في الفكر الإسلاميّ التقليديّ ونقد الحداثة.",
    link: "https://www.zaytuna.edu",
    langs: "en · ar",
  },
];

const REFERENCES = [
  { nameAr: "IslamHouse.com", desc: "مكتبة دعويّة موثّقة بأكثر من 100 لغة.", link: "https://islamhouse.com" },
  { nameAr: "IslamQA — الشيخ محمد المنجّد", desc: "فتاوى موثّقة بمنهج أهل السنّة.", link: "https://islamqa.info" },
  { nameAr: "لجنة التعريف بالإسلام — الكويت (EDC)", desc: "أعرق لجان التعريف بالإسلام في العالم.", link: "https://www.edc.org.kw" },
  { nameAr: "دار الإفتاء المصريّة", desc: "مرجع فتوى معتمد.", link: "https://www.dar-alifta.org" },
  { nameAr: "Byenah.com — منصة خارجية", desc: "مصدر خارجي؛ لا ندّعي شراكة موثّقة.", link: "https://byenah.com" },
];

function AdvisoryBoardPage() {
  return (
    <div dir="rtl" className="min-h-screen bg-background">
      <SiteHeader lang="ar" />
      <main className="pt-28 pb-24 px-6">
        <section className="max-w-3xl mx-auto text-center mb-16">
          <div className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-4">
            SCHOLARLY RESOURCES
          </div>
          <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-6 text-balance leading-tight">
            مصادر علمية ومنهج المراجعة
          </h1>
          <p className="font-arabic text-lg text-foreground/75 leading-loose">
            «الفطرة» لا تصدر فتاوى. الأسماء أدناه مصادر خارجية للاستفادة، وليست أعضاء مجلس استشاري قائم، ولا ندّعي إشرافهم على المنصة أو مراجعتهم لنصوصها. لا يظهر الاعتماد إلا بعد توثيق مراجعة بشرية وشرعية للنص المنشور نفسه، بأسماء المراجعين والمؤهل والتاريخ.
          </p>
          <div className="mx-auto mt-8 h-px w-24 bg-gold-gradient" />
        </section>

        <section className="max-w-5xl mx-auto mb-20">
          <h2 className="font-arabic text-2xl md:text-3xl font-bold text-primary mb-8 text-center">دعاة وعلماء للقراءة والاستفادة</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {SCHOLARS.map((s) => (
              <article key={s.nameEn} className="rounded-2xl border border-border/60 bg-card p-6 shadow-elegant hover:border-gold/40 transition">
                <div className="flex items-start gap-3 mb-3">
                  <span className="shrink-0 w-10 h-10 rounded-xl bg-gold/15 text-gold flex items-center justify-center">
                    <GraduationCap className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-arabic font-bold text-primary text-lg leading-tight">{s.nameAr}</h3>
                    <p className="font-display text-xs text-foreground/60 mt-1">{s.nameEn}</p>
                  </div>
                </div>
                <p className="font-arabic text-sm text-foreground/80 mb-2">{s.role}</p>
                <p className="font-arabic text-sm text-foreground/70 mb-3 leading-relaxed">{s.bio}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1 text-foreground/50">
                    <Globe className="w-3 h-3" /> {s.langs}
                  </span>
                  {s.link && (
                    <a href={s.link} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline font-semibold">
                      الموقع الرسميّ →
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="max-w-3xl mx-auto">
          <h2 className="font-arabic text-2xl md:text-3xl font-bold text-primary mb-6 text-center">مرجعيّاتنا المؤسّسيّة</h2>
          <div className="space-y-3">
            {REFERENCES.map((r) => (
              <a
                key={r.link}
                href={r.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl border border-border/60 bg-card hover:border-gold/50 hover:shadow-elegant transition"
              >
                <span className="shrink-0 w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-gold">
                  <BookOpen className="w-4 h-4" />
                </span>
                <div className="flex-1">
                  <h3 className="font-arabic font-semibold text-primary">{r.nameAr}</h3>
                  <p className="font-arabic text-xs text-foreground/60">{r.desc}</p>
                </div>
                <span className="text-gold text-lg">→</span>
              </a>
            ))}
          </div>

          <p className="mt-10 text-center text-xs text-foreground/50 font-arabic max-w-lg mx-auto">
            هذه قائمة قراءة، لا دليل علاقة رسمية أو شراكة أو اعتماد للمحتوى. يُرجع إلى حالة المراجعة المعروضة في كل صفحة.
          </p>
        </section>
      </main>
      <SiteFooter lang="ar" />
    </div>
  );
}
