import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { FiqhDisclaimer } from "@/components/site/FiqhDisclaimer";
import { PageLanguageBar } from "@/components/site/PageLanguageBar";

export const Route = createFileRoute("/fasting")({
  head: () => ({
    meta: [
      { title: "الصيام ورمضان — دليل عمليّ للمسلم الجديد · الفرقان" },
      { name: "description", content: "كيف تصوم؟ وقت الإمساك والإفطار، المفطرات، الأعذار المبيحة للفطر، صيام التطوّع، وليلة القدر — دليل مبسّط لأوّل رمضان." },
      { property: "og:title", content: "الصيام ورمضان — الفرقان" },
      { property: "og:description", content: "أوّل رمضان لك: كل ما تحتاجه في صفحة واحدة." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/fasting" }],
  }),
  component: FastingPage,
});

const BASICS = [
  { t: "ما هو الصيام؟", b: "الإمساك عن الطعام والشراب والجماع من طلوع الفجر إلى غروب الشمس، مع الإمساك عن اللغو والرفث." },
  { t: "متى؟", b: "شهر رمضان كلّه فرض، وهو الركن الرابع من أركان الإسلام." },
  { t: "السحور", b: "وجبةٌ قبل الفجر — «تسحّروا فإنّ في السحور بركة»، ولو بجرعة ماء." },
  { t: "الإفطار", b: "عند غروب الشمس مباشرةً، والسنّة تعجيله على رُطبات أو ماء." },
];

const BREAKERS = [
  "الأكل أو الشرب عمدًا.",
  "الجماع في نهار رمضان (وفيه كفّارة مغلّظة).",
  "تعمّد القيء.",
  "الحيض أو النفاس.",
];

const NOT_BREAKERS = [
  "الأكل أو الشرب نسيانًا — يتمّ صومه وصومه صحيح.",
  "السواك وتنظيف الأسنان بلا ابتلاع.",
  "الاغتسال والسباحة.",
  "الحقن غير المغذّية والقطرة والبخاخ (على قول جمهور المعاصرين).",
];

const EXEMPT = [
  "المريض الذي يشقّ عليه الصوم — يفطر ويقضي.",
  "المسافر سفرًا يبيح القصر — يفطر ويقضي.",
  "الحائض والنفساء — تفطر وتقضي.",
  "الحامل والمرضع إذا خافتا — تفطران وتقضيان.",
  "الشيخ الكبير والمريض المزمن — يُطعم عن كلّ يومٍ مسكينًا.",
];

const TATAWWU = [
  "الاثنين والخميس من كلّ أسبوع.",
  "ثلاثة أيّام من كلّ شهر (الأيّام البيض: ١٣، ١٤، ١٥).",
  "يوم عرفة لغير الحاجّ — يكفّر سنتين.",
  "يوم عاشوراء — يكفّر سنة ماضية.",
  "ستّة أيّام من شوّال بعد رمضان.",
];

function List({ title, items, tone = "default" }: { title: string; items: string[]; tone?: "default" | "warn" | "ok" }) {
  const dot = tone === "warn" ? "bg-destructive" : tone === "ok" ? "bg-gold" : "bg-foreground/40";
  return (
    <div className="rounded-2xl border border-border/60 bg-card p-6">
      <h2 className="font-arabic text-2xl font-bold text-primary mb-4">{title}</h2>
      <ul className="space-y-3">
        {items.map((s) => (
          <li key={s} className="flex gap-3 font-arabic leading-loose text-foreground/85">
            <span className={`shrink-0 w-2 h-2 rounded-full mt-3 ${dot}`} aria-hidden />
            <span>{s}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FastingPage() {
  return (
    <main className="min-h-screen bg-background text-foreground" dir="rtl">
      <SiteHeader lang="ar" />

      <section className="pt-32 pb-14 px-6 text-center border-b border-border/50">
        <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">FASTING</div>
        <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-4">الصيام ورمضان</h1>
        <p className="font-arabic text-muted-foreground max-w-2xl mx-auto leading-loose">
          ﴿ يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ ﴾
        </p>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6 mb-6">
          {BASICS.map((p, i) => (
            <div key={p.t} className="rounded-2xl border border-border/60 bg-card p-6 hover:border-gold/50 transition">
              <div className="text-xs text-gold font-display mb-2">{String(i + 1).padStart(2, "0")}</div>
              <h2 className="font-arabic text-2xl font-bold text-primary mb-2">{p.t}</h2>
              <p className="font-arabic leading-loose text-foreground/85">{p.b}</p>
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
          <List title="المفطرات" items={BREAKERS} tone="warn" />
          <List title="ما لا يُفطر" items={NOT_BREAKERS} tone="ok" />
          <List title="من يُباح له الفطر" items={EXEMPT} />
          <List title="صيام التطوّع" items={TATAWWU} tone="ok" />
        </div>

        <div className="max-w-3xl mx-auto mt-10 rounded-2xl border border-border/60 bg-card p-6">
          <h2 className="font-arabic text-2xl font-bold text-primary mb-3">قيام رمضان وليلة القدر</h2>
          <p className="font-arabic leading-loose text-foreground/85">
            صلاة التراويح سنّة مؤكّدة تُصلّى جماعةً بعد العشاء. وفي العشر الأواخر تُلتمس ليلة القدر — ﴿ليلة القدر خيرٌ من ألف شهر﴾ — ومن دعائها: «اللهمّ إنّك عفوٌّ تحبّ العفو فاعفُ عنّي».
          </p>
        </div>

        <div className="max-w-3xl mx-auto mt-8">
          <FiqhDisclaimer />
        </div>
        <PageLanguageBar path="/fasting" />

        <div className="max-w-3xl mx-auto mt-10 text-center flex flex-wrap justify-center gap-3 font-arabic text-sm">
          <Link to="/taharah" className="text-gold hover:underline">الطهارة ←</Link>
          <Link to="/prayer" className="text-gold hover:underline">الصلاة ←</Link>
          <Link to="/zakat" className="text-gold hover:underline">الزكاة ←</Link>
        </div>
      </section>
    </main>
  );
}
