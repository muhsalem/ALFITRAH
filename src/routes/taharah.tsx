import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { FiqhDisclaimer } from "@/components/site/FiqhDisclaimer";

export const Route = createFileRoute("/taharah")({
  head: () => ({
    meta: [
      { title: "الطهارة — الوضوء والغسل والتيمّم خطوة بخطوة · البيّنة" },
      { name: "description", content: "دليل عمليّ للطهارة: نواقض الوضوء، صفة الغسل من الجنابة، التيمّم عند تعذّر الماء، وأحكام الحيض والنفاس — بلغةٍ واضحة للمسلم الجديد." },
      { property: "og:title", content: "الطهارة — البيّنة" },
      { property: "og:description", content: "«الطهور شطر الإيمان» — خطوات عمليّة بلا تعقيد." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/taharah" }],
  }),
  component: TaharahPage,
});

const WUDU = [
  "النيّة بالقلب، وقول: بسم الله.",
  "غسل الكفّين ثلاثًا.",
  "المضمضة والاستنشاق ثلاثًا.",
  "غسل الوجه ثلاثًا (من منابت الشعر إلى الذقن، وما بين الأذنين).",
  "غسل اليدين إلى المرفقين ثلاثًا، اليمنى ثم اليسرى.",
  "مسح الرأس مرّة واحدة، ومسح الأذنين.",
  "غسل الرجلين إلى الكعبين ثلاثًا، اليمنى ثم اليسرى.",
];

const NAWAQID = [
  "الخارج من السبيلين (بول، غائط، ريح).",
  "زوال العقل بنومٍ عميق أو إغماء.",
  "مسّ الفرج مباشرةً بلا حائل (عند الجمهور).",
  "أكل لحم الإبل (عند الحنابلة).",
];

const GHUSL = [
  "النيّة، ثم غسل اليدين وموضع النجاسة.",
  "الوضوء وضوءًا كاملًا.",
  "إفاضة الماء على الرأس ثلاثًا مع تخليل الشعر حتى يصل الماء للبشرة.",
  "إفاضة الماء على سائر البدن، بدءًا بالشقّ الأيمن ثم الأيسر.",
];

const GHUSL_WHEN = [
  "الجنابة (الجماع أو خروج المنيّ).",
  "انقطاع الحيض أو النفاس.",
  "عند الدخول في الإسلام (مستحبّ عند الجمهور، واجب عند بعض أهل العلم).",
  "غسل الجمعة (سنّة مؤكّدة).",
];

const TAYAMMUM = [
  "يُشرع عند فقد الماء، أو المرض الذي يضرّ معه استعماله، أو شدّة البرد بلا وسيلة تدفئة.",
  "النيّة، ثم ضرب الكفّين على تراب أو ما على الأرض من جنسها ضربةً واحدة.",
  "مسح الوجه بالكفّين.",
  "مسح ظاهر الكفّين، اليمنى باليسرى ثم العكس.",
];

function Block({ title, items, note }: { title: string; items: string[]; note?: string }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card p-6">
      <h2 className="font-arabic text-2xl font-bold text-primary mb-4">{title}</h2>
      <ol className="space-y-3">
        {items.map((s, i) => (
          <li key={s} className="flex gap-3 font-arabic leading-loose text-foreground/85">
            <span className="shrink-0 w-6 h-6 rounded-full bg-gold/15 text-gold text-xs flex items-center justify-center font-display mt-1">
              {i + 1}
            </span>
            <span>{s}</span>
          </li>
        ))}
      </ol>
      {note && <p className="font-arabic text-sm text-foreground/60 mt-4 border-t border-border/50 pt-3">{note}</p>}
    </div>
  );
}

function TaharahPage() {
  return (
    <main className="min-h-screen bg-background text-foreground" dir="rtl">
      <SiteHeader lang="ar" />

      <section className="pt-32 pb-14 px-6 text-center border-b border-border/50">
        <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">PURITY</div>
        <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-4">الطهارة</h1>
        <p className="font-arabic text-muted-foreground max-w-2xl mx-auto leading-loose">
          «الطهور شطر الإيمان». قبل الصلاة تأتي الطهارة — وهي أيسر ممّا تتصوّر.
        </p>
        <Link to="/prayer" className="inline-block mt-6 text-sm text-gold hover:underline font-arabic">
          ← دليل الصلاة ومواقيتها
        </Link>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
          <Block title="صفة الوضوء" items={WUDU} note="والترتيب والموالاة شرطان، والتسمية سنّة مؤكّدة." />
          <Block title="نواقض الوضوء" items={NAWAQID} note="ومن شكّ هل انتقض وضوؤه فالأصل بقاء الطهارة." />
          <Block title="صفة الغسل" items={GHUSL} />
          <Block title="متى يجب الغسل؟" items={GHUSL_WHEN} />
          <div className="md:col-span-2">
            <Block title="التيمّم عند تعذّر الماء" items={TAYAMMUM} note="ويبطل التيمّم بوجود الماء أو بما يبطل الوضوء." />
          </div>
        </div>

        <div className="max-w-3xl mx-auto mt-10 rounded-2xl border border-border/60 bg-card p-6">
          <h2 className="font-arabic text-2xl font-bold text-primary mb-3">الحيض والنفاس</h2>
          <p className="font-arabic leading-loose text-foreground/85">
            تترك المرأة الصلاة والصيام أثناء الحيض والنفاس، ولا تقضي الصلاة وتقضي الصيام بعد رمضان. وهذا تخفيفٌ من الله لا نقصٌ في قدرها؛ ولها الذكر والدعاء وقراءة الأذكار في كلّ حال.
          </p>
        </div>

        <div className="max-w-3xl mx-auto mt-8">
          <FiqhDisclaimer />
        </div>

        <div className="max-w-3xl mx-auto mt-10 text-center flex flex-wrap justify-center gap-3 font-arabic text-sm">
          <Link to="/prayer" className="text-gold hover:underline">الصلاة ←</Link>
          <Link to="/fasting" className="text-gold hover:underline">الصيام ←</Link>
          <Link to="/new-muslim-hub" className="text-gold hover:underline">دليل المسلم الجديد ←</Link>
        </div>
      </section>
    </main>
  );
}
