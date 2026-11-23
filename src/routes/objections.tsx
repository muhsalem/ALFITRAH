import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ReviewedTrustBar } from "@/components/site/ReviewedTrustBar";

export const Route = createFileRoute("/objections")({
  head: () => ({
    meta: [
      { title: "أسئلة واعتراضات حول الإسلام | الفطرة" },
      { name: "description", content: "فهرس موحّد لأشهر الشبهات حول الإسلام: المرأة، الجهاد، الرقّ، الردّة، العلم، الحديث، القدر، والعنف في الكتب — مع إجابة مختصرة ورابط تفصيليّ." },
      { property: "og:title", content: "أسئلة واعتراضات | الفطرة" },
      { property: "og:description", content: "إجابات تمهيدية وروابط للتفصيل، مع بيان حدود الأدلة والخلاف." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/objections" }],
  }),
  component: ObjectionsPage,
});

type Item = { q: string; a: string; href: string; tag: string };

const ITEMS: Item[] = [
  { tag: "المرأة", q: "هل الإسلام يظلم المرأة؟", a: "تقر النصوص للمرأة حقوقًا مالية وأسرية، وتتفاوت بعض الأحكام بين الرجال والنساء. تعرض الصفحة أدلتها وتفسيراتها ومواضع الخلاف، دون افتراض أن جميع التطبيقات عادلة.", href: "/women-in-islam" },
  { tag: "الجهاد", q: "أليس الجهاد دعوة إلى العنف؟", a: "للجهاد استعمالات متعددة، والقتال أحد مباحثه الفقهية. تختلف التصورات التاريخية والمعاصرة لشروطه، ولا يبيح ذلك للأفراد ممارسة العنف أو استهداف المدنيين.", href: "/jihad" },
  { tag: "الإرهاب", q: "لماذا يقتل بعض المسلمين باسم الدين؟", a: "لا يبرر الانتساب الديني استهداف المدنيين. ويلزم فحص تأويلات الجماعات وأفعالها ومساءلتها، دون تحميل المسلمين جميعًا مسؤوليتها أو تجاهل استنادها إلى خطاب ديني.", href: "/terrorism-islam" },
  { tag: "الرقّ", q: "لماذا لم يُلغِ الإسلام الرقّ دفعةً واحدة؟", a: "شجعت النصوص العتق وقررت أحكامًا للرق القائم، لكن الفقه التاريخي أبقى صورًا من الاسترقاق؛ فلا يصح وصفه بإلغاء مكتمل أو حتمي. ولا يبرر هذا التاريخ الاسترقاق أو الاتجار بالبشر اليوم.", href: "/slavery-islam" },
  { tag: "الردّة", q: "أين حرّيّة الاعتقاد إذا كان المرتدّ يُقتل؟", a: "لا تختزل أحكام الردة التاريخية في الخيانة السياسية؛ فقد قررت اتجاهات فقهية واسعة عقوبة على الردة بشروط، بينما تقيدها قراءات معاصرة بالمحاربة أو ترفض العقوبة الدنيوية لمجرد تغيير الاعتقاد. ولا يبيح الخلاف تهديد أحد أو إيذاءه.", href: "/apostasy-freedom" },
  { tag: "الشريعة", q: "هل الشريعة قوانين قاسية؟", a: "تتضمن الشريعة مباحث مقاصدية وأحكامًا متنوعة. وللعقوبات شروط وإجراءات اختلف الفقهاء في تفاصيلها؛ فلا يصح اعتبارها مجرد ردع نظري أو تجاهل آثار تطبيقها.", href: "/sharia-myths" },
  { tag: "العلم", q: "هل يتعارض القرآن مع العلم؟", a: "القرآن نص ديني وليس كتابًا تجريبيًا. وتحتاج دعاوى توافق آية مع اكتشاف علمي إلى فحص لغوي وتاريخي وعلمي، ولا تُعرض التفسيرات المتغيرة كحقائق قطعية.", href: "/science-quran" },
  { tag: "الحديث", q: "كيف نثق بالسنّة بعد قرون؟", a: "طوّر المحدثون مناهج لنقد الأسانيد والمتون، واختلفوا في تصحيح بعض الأخبار ودلالتها. وتوثيق الحديث المحدد يحتاج إلى مصدر وحكم منسوب، لا إلى وصف المنهج وحده.", href: "/hadith-authority" },
  { tag: "القدر", q: "إذا كان كل شيء مقدَّرًا فلماذا الحساب؟", a: "تؤكد النصوص علم الله ومسؤولية الإنسان عن اختياره. شرح العلاقة بين المشيئة والقدرة والكسب يحتاج إلى تفصيل؛ ولا يُقاس علم الله بعلم المخلوق قياسًا تامًا.", href: "/qadar" },
  { tag: "الآخرة", q: "لماذا عذابٌ أبديّ على ذنبٍ محدود؟", a: "تربط النصوص الجزاء بالإيمان والعمل، وتؤكد عدل الله ورحمته. تفسير الخلود وتعيين مصير الأفراد يحتاجان إلى تفصيل، ولا يجوز الجزم بحكمة غيبية لم يثبت بها دليل.", href: "/hereafter" },
  { tag: "الكتب", q: "أليس في القرآن عنف كالعهد القديم؟", a: "تتطلب المقارنة قراءة النصوص وسياقاتها وتاريخ تفسيرها، دون افتراض أن جميع آيات القتال مقيدة بحرب واحدة، أو اختزال تراث ديني كامل في نصوص العنف.", href: "/old-testament-violence" },
  { tag: "اليهوديّة", q: "ما علاقة الإسلام باليهوديّة؟", a: "الإسلام يؤمن بموسى والتوراة المنزَّلة، ويختلف في مسألة التحريف وخاتميّة النبوّة وعالميّة الرسالة.", href: "/judaism-islam" },
  { tag: "الهندوسيّة", q: "التوحيد أم تعدّد الآلهة؟", a: "تتنوع مدارس الهندوسية في تصورات الإله والعبادة. تحتاج المقارنة بالتوحيد الإسلامي إلى تحديد النص والمدرسة، لا إلى مساواة معتقدات مختلفة من مقتطف واحد.", href: "/hinduism-islam" },
  { tag: "البوذيّة", q: "هل يمكن دينٌ بلا إله؟", a: "تتنوع المدارس البوذية في تناول المعاناة والوجود والمصير. نقارن هذه التصورات بالإيمان بالله واليوم الآخر دون اختزالها في جواب واحد.", href: "/buddhism-islam" },
  { tag: "الإلحاد", q: "أين الدليل على وجود الله؟", a: "يعرض النقاش مسالك عقلية مثل الحدوث والضبط الكوني والأخلاق، مع أسئلتها واعتراضاتها. لا تكفي تسمية الحجة لإثبات مقدماتها أو نفي جميع البدائل.", href: "/atheism-response" },
];

function ObjectionsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground" dir="rtl">
      <SiteHeader lang="ar" />
      <main id="main-content">

      <section className="pt-32 pb-14 px-6 text-center border-b border-border/50">
        <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">OBJECTIONS</div>
        <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-4">فهرس الشبهات</h1>
        <p className="font-arabic text-muted-foreground max-w-2xl mx-auto leading-loose">
          أسئلة شائعة، وإجابات تمهيدية، وروابط للتفصيل. نبيّن مواضع الخلاف وحدود الأدلة، ولا تغني الملخصات عن قراءة المصادر.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm font-arabic">
          <Link to="/ask" className="text-gold hover:underline">نموذج الأسئلة الموجّه ←</Link>
          <Link to="/questions" className="text-gold hover:underline">صفحة الأسئلة والشُّبهات ←</Link>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto space-y-4">
          {ITEMS.map((it, i) => (
            <article key={it.href + it.q} className="rounded-2xl border border-border/60 bg-card p-6 hover:border-gold/50 transition">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-display text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[11px] font-arabic px-2 py-0.5 rounded-full bg-secondary text-foreground/70">{it.tag}</span>
              </div>
              <h2 className="font-arabic text-xl md:text-2xl font-bold text-primary mb-2">{it.q}</h2>
              <p className="font-arabic leading-loose text-foreground/85 mb-3">{it.a}</p>
              <Link to={it.href} className="font-arabic text-sm text-gold hover:underline">
                الإجابة المفصّلة ←
              </Link>
            </article>
          ))}
        </div>

        <div className="max-w-4xl mx-auto mt-12 text-center">
          <p className="font-arabic text-foreground/70 mb-4">لم تجد سؤالك؟</p>
          <Link to="/contact" className="inline-block px-6 py-3 rounded-xl bg-gold-gradient text-white font-arabic font-semibold">
            اسأل مباشرةً
          </Link>
        </div>
      </section>
      <div className="px-6 pb-16"><ReviewedTrustBar slug="objections" /></div>
      </main>
      <SiteFooter lang="ar" />
    </div>
  );
}
