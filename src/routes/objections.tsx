import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";

export const Route = createFileRoute("/objections")({
  head: () => ({
    meta: [
      { title: "فهرس الشبهات — إجابات موثّقة في مكان واحد · البيّنة" },
      { name: "description", content: "فهرس موحّد لأشهر الشبهات حول الإسلام: المرأة، الجهاد، الرقّ، الردّة، العلم، الحديث، القدر، والعنف في الكتب — مع إجابة مختصرة ورابط تفصيليّ." },
      { property: "og:title", content: "فهرس الشبهات — البيّنة" },
      { property: "og:description", content: "كل شبهة في سطر، وكل إجابة على بُعد نقرة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/objections" }],
  }),
  component: ObjectionsPage,
});

type Item = { q: string; a: string; href: string; tag: string };

const ITEMS: Item[] = [
  { tag: "المرأة", q: "هل الإسلام يظلم المرأة؟", a: "الإسلام أثبت للمرأة الذمّة الماليّة المستقلّة وحقّ التملّك والتعليم والاختيار في الزواج قبل أربعة عشر قرنًا. والاختلاف في بعض الأحكام مبنيّ على اختلاف المسؤوليّات لا على تفاضل إنسانيّ.", href: "/women-in-islam" },
  { tag: "الجهاد", q: "أليس الجهاد دعوة إلى العنف؟", a: "الجهاد في أصله بذل الجهد، وقتاله مقيّد بدفع العدوان وحماية المستضعفين، محكوم بقواعد صارمة تحرّم قتل النساء والأطفال والرهبان وقطع الشجر.", href: "/jihad" },
  { tag: "الإرهاب", q: "لماذا يقتل بعض المسلمين باسم الدين؟", a: "قتل النفس المعصومة من أعظم الكبائر، ونصوص الشريعة صريحة في تحريمه. أفعال الجماعات المتطرّفة أدانها علماء الأمّة، والحكم على الدين يكون بنصوصه لا بمخالفيه.", href: "/terrorism-islam" },
  { tag: "الرقّ", q: "لماذا لم يُلغِ الإسلام الرقّ دفعةً واحدة؟", a: "الإسلام أغلق منابع الاسترقاق تدريجيًّا وفتح أبواب العتق كفّارةً وقُربةً ومصرفًا من مصارف الزكاة، في نظامٍ عالميّ كان الرقّ فيه عصبَ الاقتصاد.", href: "/slavery-islam" },
  { tag: "الردّة", q: "أين حرّيّة الاعتقاد إذا كان المرتدّ يُقتل؟", a: "﴿لا إكراه في الدين﴾ أصلٌ محكم. وأحكام الردّة في السياق التاريخيّ ارتبطت بالخيانة العظمى للدولة لا بتغيير القناعة الشخصيّة الصامتة.", href: "/apostasy-freedom" },
  { tag: "الشريعة", q: "هل الشريعة قوانين قاسية؟", a: "مقاصد الشريعة حفظ الدين والنفس والعقل والنسل والمال. والحدود شروطها من الصعوبة بحيث تكاد تكون رادعًا نظريًّا، وتُدرأ بالشبهات.", href: "/sharia-myths" },
  { tag: "العلم", q: "هل يتعارض القرآن مع العلم؟", a: "القرآن ليس كتاب فيزياء، لكنّه لم يصطدم بحقيقة علميّة قطعيّة، وفيه إشارات كونيّة دقيقة لم تكن معروفة زمن نزوله.", href: "/science-quran" },
  { tag: "الحديث", q: "كيف نثق بالسنّة بعد قرون؟", a: "علم الإسناد والجرح والتعديل منظومة نقديّة فريدة في التاريخ البشريّ، وثّقت رواة الحديث اسمًا اسمًا وحكمت على كل خبر بحسب اتّصاله وضبط رواته.", href: "/hadith-authority" },
  { tag: "القدر", q: "إذا كان كل شيء مقدَّرًا فلماذا الحساب؟", a: "علم الله بما سيقع لا يجبر العبد عليه، كما أنّ علم المعلّم بنتيجة طالبه لا يصنعها. للإنسان إرادة حقيقيّة يُحاسَب بها.", href: "/qadar" },
  { tag: "الآخرة", q: "لماذا عذابٌ أبديّ على ذنبٍ محدود؟", a: "الجزاء مرتبط بالنيّة الخالدة لا بزمن الفعل، ورحمة الله سبقت غضبه: يغفر ما دون الشرك لمن شاء، ويضاعف الحسنات.", href: "/hereafter" },
  { tag: "الكتب", q: "أليس في القرآن عنف كالعهد القديم؟", a: "مقارنة منصفة بين النصوص وسياقاتها تُظهر أنّ آيات القتال في القرآن مقيّدة بالزمان والمكان والعدوان، ومحكومة بقواعد أخلاقيّة صريحة.", href: "/old-testament-violence" },
  { tag: "اليهوديّة", q: "ما علاقة الإسلام باليهوديّة؟", a: "الإسلام يؤمن بموسى والتوراة المنزَّلة، ويختلف في مسألة التحريف وخاتميّة النبوّة وعالميّة الرسالة.", href: "/judaism-islam" },
  { tag: "الهندوسيّة", q: "التوحيد أم تعدّد الآلهة؟", a: "في نصوص الأوبانيشاد إشاراتٌ إلى إلهٍ واحد لا صورة له — وهو جوهر ما جاء به الإسلام صافيًا بلا تمثال.", href: "/hinduism-islam" },
  { tag: "البوذيّة", q: "هل يمكن دينٌ بلا إله؟", a: "البوذيّة تعالج الألم لكنّها تترك سؤال الأصل والمصير معلّقًا. الإسلام يجيب: من خلقك، ولماذا، وإلى أين.", href: "/buddhism-islam" },
  { tag: "الإلحاد", q: "أين الدليل على وجود الله؟", a: "دليل الحدوث، ودقّة الضبط الكونيّ، والوعي الأخلاقيّ — ثلاثة مسالك عقليّة يصعب تفسيرها بالصدفة المجرّدة.", href: "/atheism-response" },
];

function ObjectionsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground" dir="rtl">
      <SiteHeader lang="ar" />

      <section className="pt-32 pb-14 px-6 text-center border-b border-border/50">
        <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">OBJECTIONS</div>
        <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-4">فهرس الشبهات</h1>
        <p className="font-arabic text-muted-foreground max-w-2xl mx-auto leading-loose">
          كلّ اعتراضٍ شائع في سطر، وإجابةٌ مختصرة، ورابطٌ إلى البحث المفصّل. لا مجاملة ولا تهرّب.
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
    </main>
  );
}
