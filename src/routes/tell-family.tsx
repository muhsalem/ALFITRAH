import { createFileRoute, Link } from "@tanstack/react-router";
import { ReviewedTrustBar } from "@/components/site/ReviewedTrustBar";
import { PageLanguageBar } from "@/components/site/PageLanguageBar";
import { SiteHeader } from "@/components/site/SiteHeader";

export const Route = createFileRoute("/tell-family")({
  head: () => ({
    meta: [
      { title: "كيف أخبر أهلي أنّي أسلمت؟ — دليل عمليّ · الفطرة" },
      { name: "description", content: "دليل خطوة بخطوة لإخبار العائلة باعتناقك الإسلام: التوقيت، الكلمات، الردّ على ردود الفعل الصعبة، متى تؤجّل، وخطّة السلامة إن كان الإفصاح خطِرًا." },
      { property: "og:title", content: "كيف أخبر أهلي؟ — الفطرة" },
      { property: "og:description", content: "حوار هادئ مع الأسرة، مع حسن المعاملة وتقديم السلامة وطلب الدعم المختص." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/tell-family" }],
  }),
  component: TellFamilyPage,
});

const STEPS = [
  { t: "١. لا تستعجل", b: "قيّم ظروفك وسلامتك قبل الإفصاح. عند خوف الأذى، استعن بمساعدة محلية موثوقة واسأل عالمًا مؤهلًا عن حالتك؛ لا تجعل انتظار الإعلان سببًا لتأجيل دخول الإسلام." },
  { t: "٢. ابدأ بالسلوك لا بالخبر", b: "دع أهلك يرَون أثر الإسلام فيك أوّلًا: برٌّ أكثر، هدوءٌ أكبر، صدقٌ ووفاء. قد يساعد ذلك في الحوار، لكنه لا يضمن تقبّلهم للخبر." },
  { t: "٣. اختر الشخص الأقرب أوّلًا", b: "أخبر من تثق بعقله وهدوئه في العائلة، واجعله جسرًا لك مع البقيّة بدل مواجهة الجميع دفعةً واحدة." },
  { t: "٤. اختر المكان والزمان", b: "مكانٌ هادئ، لا في مناسبة عائليّة ولا في لحظة توتّر أو أزمة صحّيّة أو ماليّة." },
  { t: "٥. تكلّم بلغة القيم لا المصطلحات", b: "تجنّب المصطلحات الغريبة في أوّل حديث. قل: «وجدت طريقًا يجعلني أقرب إلى الله وأفضل معكم»، لا محاضرةً عقديّة." },
  { t: "٦. أكّد أنّك لم تفقدهم", b: "أوضح صراحةً: «ما زلت ابنكم/ابنتكم، وحبّي لكم ازداد — ديني يأمرني ببرّكم». اختر كلامًا صادقًا يعبّر عنك؛ لا توجد عبارة تضمن زوال المخاوف." },
  { t: "٧. استمع أكثر ممّا تتكلّم", b: "امنحهم مساحة للغضب أو البكاء دون أن تدافع عن كل كلمة. الصمت الرحيم أبلغ من الجدال." },
  { t: "٨. لا تجادل في أوّل جلسة", b: "لن تُقنعهم اليوم. هدفك أن تُطمئنهم، لا أن تنتصر. أجّل النقاش العقديّ إلى وقتٍ يطلبونه هم." },
  { t: "٩. اصبر على المدى الطويل", b: "كثيرٌ من العائلات تحتاج شهورًا أو سنوات للتقبّل. استمر في حسن المعاملة ما دام التواصل آمنًا، دون اعتبار رفضهم دليلًا على تقصيرك." },
];

const REACTIONS = [
  { q: "«خُدعت! غسلوا دماغك»", a: "«أفهم قلقك. هذا اختياري بعد تفكير، وأود أن نستمع إلى بعضنا بهدوء.» عدّل المثال ليوافق تجربتك، ولا تدّعِ بحثًا لم تقم به." },
  { q: "«تخلّيت عن عائلتك ودينهم»", a: "«لم أتخلَّ عنكم يومًا. ديني يأمرني ببرّكم حتى لو خالفتموني، وسأبقى قريبًا منكم.»" },
  { q: "«ماذا سيقول الناس؟»", a: "«لن أُحرجكم. لن أعلن شيئًا ولن أفرض شيئًا. هذا اختياري الشخصيّ وأنا أحترم مكانتكم.»" },
  { q: "«اخرج من البيت»", a: "خُذ الأمر بجدّية: ابحث عن مكان آمن وجهة حماية أو دعم محلية موثوقة؛ وفي الخطر العاجل اتصل بالطوارئ المحلية. لا تضمن المنصة توفير سكن أو تدخل عاجل." },
];

const SAFETY = [
  "إن كان الإفصاح قد يعرّضك لخطرٍ جسديّ أو طرد أو إجبار على الزواج — فلا تتعجل الإفصاح قبل إعداد خطة آمنة. اطلب حماية مختصة، واسأل عالمًا مؤهلًا عن الأحكام المتعلقة بحالتك.",
  "احتفظ بوثائقك (جواز السفر، الهويّة، الشهادات) ونسخةٍ رقميّة في مكانٍ آمن.",
  "خزّن مبلغًا احتياطيًّا ولو صغيرًا، وحدّد شخصًا واحدًا موثوقًا يمكنك المبيت عنده.",
  "انتبه إلى خصوصية جهازك وحساباتك إذا كان ذلك آمنًا؛ الإخفاء السريع لا يمحو سجل التصفح ولا يضمن عدم اكتشاف النشاط.",
  "اطلب مرشدًا عبر صفحة «طلب مرشد» — قد يفيدك الدعم، لكنه ليس بديلًا عن الحماية المختصة ولا يضمن نتيجة محددة.",
];

function TellFamilyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground" dir="rtl">
      <SiteHeader lang="ar" />

      <section className="pt-32 pb-14 px-6 text-center border-b border-border/50">
        <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">TELLING FAMILY</div>
        <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-4">كيف أخبر أهلي؟</h1>
        <p className="font-arabic text-muted-foreground max-w-2xl mx-auto leading-loose">
          أصعب لحظة في رحلة كثيرٍ من المسلمين الجدد. لست مضطرًّا لخوضها وحدك ولا اليوم.
        </p>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto space-y-4">
          {STEPS.map((s) => (
            <article key={s.t} className="rounded-2xl border border-border/60 bg-card p-6 hover:border-gold/50 transition">
              <h2 className="font-arabic text-xl md:text-2xl font-bold text-primary mb-2">{s.t}</h2>
              <p className="font-arabic leading-loose text-foreground/85">{s.b}</p>
            </article>
          ))}
        </div>

        <div className="max-w-4xl mx-auto mt-14">
          <h2 className="font-arabic text-2xl md:text-3xl font-bold text-primary mb-6 text-center">ردودٌ جاهزة على أصعب الجُمَل</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {REACTIONS.map((r) => (
              <div key={r.q} className="rounded-2xl border border-border/60 bg-card p-6">
                <p className="font-arabic text-foreground/60 mb-3">{r.q}</p>
                <p className="font-arabic leading-loose text-primary">{r.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-4xl mx-auto mt-14 rounded-2xl border border-gold/40 bg-card p-6">
          <h2 className="font-arabic text-2xl font-bold text-primary mb-4">خطّة السلامة</h2>
          <ul className="space-y-3">
            {SAFETY.map((s) => (
              <li key={s} className="flex gap-3 font-arabic leading-loose text-foreground/85">
                <span className="shrink-0 w-2 h-2 rounded-full bg-gold mt-3" aria-hidden />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="max-w-3xl mx-auto mt-12 text-center">
          <p className="font-arabic text-lg text-primary leading-loose mb-6 text-balance">
            ﴿ وَإِن جَاهَدَاكَ عَلَىٰ أَن تُشْرِكَ بِي مَا لَيْسَ لَكَ بِهِ عِلْمٌ فَلَا تُطِعْهُمَا ۖ وَصَاحِبْهُمَا فِي الدُّنْيَا مَعْرُوفًا ﴾ — لقمان: ١٥
          </p>
          <div className="flex flex-wrap justify-center gap-3 font-arabic text-sm">
            <Link to="/buddy-match" className="text-gold hover:underline">اطلب مرشدًا ←</Link>
            <Link to="/new-muslim-hub" className="text-gold hover:underline">دليل المسلم الجديد ←</Link>
            <Link to="/contact" className="text-gold hover:underline">تواصل معنا ←</Link>
          </div>
        </div>
        <ReviewedTrustBar slug="tell-family" />
        <PageLanguageBar path="/tell-family" />
      </section>
    </main>
  );
}
