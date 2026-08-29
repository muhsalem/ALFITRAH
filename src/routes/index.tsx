import { landingHeadLinks } from "@/lib/hreflang";
import { createFileRoute } from "@tanstack/react-router";
import heroBg from "@/assets/hero-bayyinah.jpg";
import { SiteHeader } from "@/components/site/SiteHeader";
import { ContactForm } from "@/components/site/ContactForm";
import { ConvertNow } from "@/components/site/ConvertNow";
import { WhereAreYouQuiz } from "@/components/site/WhereAreYouQuiz";
import { TrustedSources } from "@/components/site/TrustedSources";
import { FiqhDisclaimer } from "@/components/site/FiqhDisclaimer";
import { DawahChat } from "@/components/site/DawahChat";
import { WeeklyEmail } from "@/components/site/WeeklyEmail";
import { ExploreOnly } from "@/components/site/ExploreOnly";
import { FirstImpression } from "@/components/site/FirstImpression";
import { MomentOfTruth } from "@/components/site/MomentOfTruth";
import { InteractiveStory } from "@/components/site/InteractiveStory";
import { SensitiveTopics } from "@/components/site/SensitiveTopics";
import { JourneyHub } from "@/components/site/JourneyHub";
import { Logomark } from "@/components/site/Logomark";
import {
  PersonaProvider,
  PersonaOnly,
  PersonaSwitcher,
} from "@/components/site/PersonaGate";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "البيّنة — تعرّف على الإسلام | Al-Bayyinah — Discover Islam" },
      { name: "description", content: "رحلة هادئة وصادقة لاكتشاف الإسلام: من هو الله؟ من هو محمد ﷺ؟ ولماذا الإسلام؟ A peaceful, honest invitation to discover Islam — without pressure." },
      { property: "og:title", content: "البيّنة — Discover Islam" },
      { property: "og:description", content: "Who is Allah? Who is Muhammad ﷺ? Why Islam? A calm bilingual journey." },
      { property: "og:image", content: "/og-image-ar.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "البيّنة — Al-Bayyinah · A Global Dawah Platform" },
      { property: "og:url", content: "/" },
      { name: "twitter:title", content: "Al-Bayyinah — Discover Islam" },
      { name: "twitter:description", content: "A peaceful invitation to discover Islam." },
      { name: "twitter:image", content: "/og-image-ar.jpg" },
    ],
    links: landingHeadLinks("ar"),
  }),
  component: Index,
});

type Bilingual = { ar: string; en: string };

function Section({
  id, eyebrow, title, children,
}: { id?: string; eyebrow?: string; title: Bilingual; children: React.ReactNode }) {
  return (
    <section id={id} className="relative py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14 text-center">
          {eyebrow && (
            <div className="inline-block text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">
              {eyebrow}
            </div>
          )}
          <h2 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-3 text-balance leading-tight">
            {title.ar}
          </h2>
          <p className="text-sm md:text-base text-muted-foreground tracking-wide" dir="ltr">
            {title.en}
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>
        {children}
      </div>
    </section>
  );
}

function PillarCard({ q, a, en, num }: { q: string; a: string; en: string; num: string }) {
  return (
    <article className="group relative bg-card border border-border/60 rounded-2xl p-8 md:p-10 hover:border-gold/50 transition-all duration-500 hover:shadow-elegant overflow-hidden">
      <div className="absolute top-6 left-6 font-display text-7xl text-gold/10 group-hover:text-gold/20 transition-colors" dir="ltr">
        {num}
      </div>
      <h3 className="font-arabic text-2xl md:text-3xl font-bold text-primary mb-4 relative">{q}</h3>
      <p className="font-arabic text-lg leading-loose text-foreground/85 mb-4 relative">{a}</p>
      <p className="text-sm text-muted-foreground leading-relaxed border-t border-border/50 pt-4 mt-4" dir="ltr">{en}</p>
    </article>
  );
}

function Index() {
  return (
    <PersonaProvider lang="ar">
      <main id="main-content" tabIndex={-1} className="min-h-screen bg-background text-foreground">
        <SiteHeader lang="ar" />
        <PersonaSwitcher lang="ar" />

        {/* HERO */}
        <section id="top" className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <img src={heroBg} alt="" width={1920} height={1080} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-hero opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

          <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-20">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/30 bg-primary/30 backdrop-blur-sm mb-8 animate-fade-up">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              <span className="text-xs tracking-[0.3em] text-gold font-display uppercase">A Journey of Light</span>
            </div>

            <h1 className="font-arabic text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.15] mb-6 text-balance animate-fade-up" style={{ animationDelay: "0.1s" }}>
              ابحث عن <span className="bg-gold-gradient bg-clip-text text-transparent">الحقيقة</span>
              <br />
              <span className="text-3xl md:text-5xl lg:text-6xl font-normal text-white/90">قبل أن تحكم</span>
            </h1>

            <p className="text-base md:text-lg text-white/75 max-w-2xl mx-auto mb-4 leading-relaxed font-arabic animate-fade-up" style={{ animationDelay: "0.2s" }}>
              رحلة هادئة، صادقة، بلا ضغط — لاكتشاف ما هو الإسلام حقًا.
            </p>
            <p className="text-sm text-white/55 max-w-xl mx-auto mb-10 tracking-wide animate-fade-up" style={{ animationDelay: "0.3s" }} dir="ltr">
              A calm, honest invitation to discover Islam — no pressure, just truth.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: "0.4s" }}>
              <a href="#paths" className="px-7 py-3.5 rounded-full bg-gold-gradient text-primary font-semibold hover:shadow-glow transition-all hover:scale-[1.02]">
                اختر مسارك
              </a>
              <a href="#shahada" className="px-7 py-3.5 rounded-full border border-white/30 text-white hover:bg-white/10 transition backdrop-blur-sm">
                أنا مستعد للشهادة
              </a>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 text-xs tracking-[0.4em] animate-float font-display">
            SCROLL ↓
          </div>
        </section>

        {/* FIRST IMPRESSION */}
        <FirstImpression lang="ar" />

        {/* MOMENT OF TRUTH — tactile pause */}
        <MomentOfTruth lang="ar" />

        {/* 30-SECOND INTERACTIVE STORY */}
        <InteractiveStory lang="ar" />

        {/* AYAH BANNER */}
        <section className="relative py-20 px-6 arabesque border-y border-border/50">
          <div className="max-w-4xl mx-auto text-center">
            <p className="font-arabic text-2xl md:text-4xl lg:text-5xl leading-[1.8] text-primary font-semibold text-balance">
              ﴿ وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ ﴾
            </p>
            <p className="mt-6 text-sm md:text-base text-muted-foreground italic" dir="ltr">
              "And I did not create the jinn and mankind except to worship Me."
            </p>
            <p className="mt-2 text-xs tracking-[0.3em] text-gold font-display">— QURAN 51:56 (الذاريات)</p>
          </div>
        </section>

        {/* JOURNEY HUB — three doors */}
        <JourneyHub />

        {/* EXPLORE ONLY — for seekers */}
        <PersonaOnly show={["curious", "seeker", "doubts"]}>
          <ExploreOnly lang="ar" />
          <div className="max-w-4xl mx-auto px-4 -mt-4 mb-12">
            <Link
              to="/reflect"
              className="block rounded-2xl border border-primary/30 bg-gradient-to-l from-primary/10 to-transparent p-6 hover:border-primary/60 transition"
            >
              <div className="text-xs text-primary mb-1">جديد · بلا وعظ</div>
              <div className="text-xl font-semibold mb-1">بوّابة التأمل — ٦ جلسات روحية شخصية</div>
              <div className="text-sm text-muted-foreground">أسئلة صادقة، لحظات صمت، ونصوص هادئة. ٣–٥ دقائق لكل جلسة.</div>
            </Link>
          </div>
        </PersonaOnly>

        {/* WHO IS ALLAH */}
        <Section id="allah" eyebrow="THE ONE" title={{ ar: "مَن هو اللهُ؟", en: "Who is Allah?" }}>
          <div className="grid md:grid-cols-3 gap-6">
            <PillarCard num="01" q="الواحدُ الأحد" a="الله هو الإله الواحد، خالق كلّ شيء، ليس له شريك ولا ولد ولا صورة. هو نفسه إله إبراهيم وموسى وعيسى." en="Allah is the One God — Creator of all, without partner, son, or image. The same God of Abraham, Moses, and Jesus." />
            <PillarCard num="02" q="الرحمنُ الرحيم" a="رحمتُه سبقت غضبَه. يفتح بابَ التوبة لكلّ إنسان، مهما كان ماضيه. لا حاجة لوسيط بينك وبينه." en="His mercy precedes His wrath. The door of repentance is open to every soul — no intermediary needed." />
            <PillarCard num="03" q="القريبُ المجيب" a="﴿ وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ﴾ [البقرة: ١٨٦] — يسمعك حين تدعوه، بأيّ لغة، في أيّ مكان." en="'When My servants ask you about Me — I am near.' (Qur'an 2:186). He hears you in any language, anywhere." />
          </div>
        </Section>

        {/* WHO IS MUHAMMAD */}
        <section id="prophet" className="relative py-24 md:py-32 px-6 bg-primary text-primary-foreground overflow-hidden">
          <div className="absolute inset-0 arabesque opacity-30" />
          <div className="relative max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-block text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">THE MESSENGER</div>
              <h2 className="font-arabic text-4xl md:text-6xl font-bold mb-3 text-balance">مَن هو محمدٌ ﷺ؟</h2>
              <p className="text-sm text-white/60 tracking-wide" dir="ltr">Who is Muhammad ﷺ?</p>
              <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 font-arabic text-lg leading-loose text-white/90">
                <p><span className="text-gold font-bold">رجلٌ من مكة</span>، عاش قبل ١٤٠٠ سنة. عرفه قومُه قبل النبوّة بـ<span className="text-gold">«الصادق الأمين»</span> — حتى أعداؤه.</p>
                <p>لم يكتب، ولم يقرأ. ومع ذلك جاء بكتابٍ تحدّى به أبلغَ العرب، وأخبرَ عن أمورٍ علميةٍ لم تُعرَف إلا في القرن العشرين.</p>
                <p>لم يطلب مالًا، ولم يدّعِ ألوهية. قال فقط: <span className="text-gold">«إنّما أنا عبدٌ، فقولوا: عبدُ الله ورسوله»</span>.</p>
                <p>خاتمُ الأنبياء، يُكمل رسالة موسى وعيسى — رسالة التوحيد.</p>
              </div>

              <div className="space-y-4">
                {[
                  { ar: "الصادق الأمين", en: "The Truthful, The Trustworthy", tag: "BEFORE PROPHETHOOD" },
                  { ar: "رحمةٌ للعالمين", en: "A Mercy to All Worlds", tag: "QURAN 21:107" },
                  { ar: "خاتمُ النبيين", en: "The Seal of the Prophets", tag: "QURAN 33:40" },
                  { ar: "أُسوةٌ حسنة", en: "An Excellent Example", tag: "QURAN 33:21" },
                ].map((item) => (
                  <div key={item.en} className="group flex items-center justify-between gap-4 p-5 rounded-xl border border-white/15 hover:border-gold/60 hover:bg-white/5 transition-all">
                    <div>
                      <div className="font-arabic text-xl font-semibold text-white">{item.ar}</div>
                      <div className="text-xs text-white/50 mt-1" dir="ltr">{item.en}</div>
                    </div>
                    <div className="text-[10px] tracking-[0.2em] text-gold font-display">{item.tag}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* WHY ISLAM */}
        <Section id="why" eyebrow="THE INVITATION" title={{ ar: "لماذا الإسلام؟", en: "Why Islam?" }}>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { ar: "معنىً للحياة", en: "Meaning of life", body: "يجيب على أعمق سؤال: لماذا أنا هنا؟ خُلقتَ لعبادة الله وحده، ولتعيشَ حياةً كريمة بهدف." },
              { ar: "علاقةٌ مباشرة بالله", en: "Direct relationship with God", body: "بلا كاهن، ولا اعتراف، ولا وسيط. أنت وربّك مباشرة، في أيّ لحظة." },
              { ar: "عدالةٌ مطلقة", en: "Absolute justice", body: "لا أحد يُظلَم. كلّ ذرّة خيرٍ تُحصى، وكلّ ظلمٍ يُحاسَب — في الدنيا أو الآخرة." },
              { ar: "سلامٌ داخلي", en: "Inner peace", body: "الإسلام من «السَّلام». التسليم لله الواحد يُريح القلبَ من عبوديّة المال والشهوة والخوف." },
              { ar: "نظامُ حياةٍ كامل", en: "A complete way of life", body: "ليس مجرّد طقوس. هو أخلاق، ومعاملات، وأسرة، واقتصاد، وعلاقة بالطبيعة." },
              { ar: "كتابٌ محفوظ", en: "An unaltered scripture", body: "القرآن لم يُغيَّر حرفٌ واحدٌ منه منذ ١٤ قرنًا — نفس النصّ في كلّ مصحفٍ في الأرض." },
            ].map((c, i) => (
              <div key={c.en} className="group flex gap-5 p-7 rounded-2xl bg-card border border-border/60 hover:border-emerald/50 hover:shadow-elegant transition-all">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-emerald-gradient flex items-center justify-center text-emerald-foreground font-display font-bold">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <h3 className="font-arabic text-xl font-bold text-primary mb-1">{c.ar}</h3>
                  <p className="text-xs text-muted-foreground mb-3 tracking-wide" dir="ltr">{c.en}</p>
                  <p className="font-arabic leading-loose text-foreground/80">{c.body}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* SHAHADA */}
        <section id="shahada" className="relative py-28 md:py-40 px-6 bg-hero text-white overflow-hidden">
          <div className="absolute inset-0 arabesque opacity-40" />
          <div className="relative max-w-3xl mx-auto text-center">
            <div className="inline-block text-xs tracking-[0.4em] font-display text-gold mb-6 uppercase">THE MOMENT</div>
            <h2 className="font-arabic text-4xl md:text-6xl font-bold mb-6 text-balance">كيف تُصبح مسلمًا؟</h2>
            <p className="text-white/70 mb-12 text-sm tracking-wide" dir="ltr">It's simpler than you think. One sincere sentence.</p>

            <div className="relative bg-primary/40 backdrop-blur-md border border-gold/40 rounded-3xl p-10 md:p-14 mb-10 shadow-glow">
              <div className="absolute -top-px left-1/2 -translate-x-1/2 w-32 h-px bg-gold-gradient" />
              <p className="font-arabic text-3xl md:text-5xl lg:text-6xl font-bold leading-[1.8] text-balance">
                أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ
                <br />
                <span className="text-gold">وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ</span>
              </p>
              <p className="mt-8 text-white/70 italic text-sm md:text-base" dir="ltr">
                "I bear witness that there is no god but Allah,<br />and that Muhammad is the Messenger of Allah."
              </p>
            </div>

            <p className="font-arabic text-lg text-white/85 leading-loose mb-10 max-w-2xl mx-auto">
              هذه الشهادة، إن قُلتَها بقلبٍ صادق، تجعلك مسلمًا. تُغفر لك كلُّ ذنوبك السابقة، وتبدأ صفحةً جديدة — نظيفةً كيوم وُلدت.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/new-muslim-hub" className="px-8 py-4 rounded-full bg-gold-gradient text-primary font-semibold hover:scale-[1.02] transition-transform shadow-glow">
                دليل المسلم الجديد
              </Link>
              <Link to="/questions" className="px-8 py-4 rounded-full border border-white/30 text-white hover:bg-white/10 transition backdrop-blur-sm">
                عندي أسئلة أولًا
              </Link>
            </div>
          </div>
        </section>

        {/* SENSITIVE TOPICS — always visible for transparency */}
        <SensitiveTopics lang="ar" />

        {/* WEEKLY EMAIL */}
        <WeeklyEmail lang="ar" />

        {/* TRUSTED SOURCES */}
        <TrustedSources lang="ar" />

        {/* FIQH DISCLAIMER */}
        <FiqhDisclaimer lang="ar" />

        {/* CONTACT */}
        <ContactForm lang="ar" />

        {/* اختبار الدخول القصير: أين أنت الآن؟ */}
        <WhereAreYouQuiz />

        {/* Floating CTA */}
        <ConvertNow lang="ar" />

        {/* AI da'wah chat */}
        <DawahChat lang="ar" />

        {/* FOOTER */}
        <footer className="bg-background border-t border-border/50 py-14 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Logomark className="w-10 h-10" />
              <span className="font-display text-lg font-semibold text-primary tracking-widest">AL-BAYYINAH</span>
            </div>
            <p className="font-arabic text-foreground/85 max-w-2xl mx-auto leading-loose mb-4 text-balance">
              هذا الموقعُ صُنِعَ بحبٍّ ورعايةٍ واهتمام — رجاءَ أن يكون سببًا في هداية قلبٍ، ورحمةً وشفقةً بالعالمين.
              <br />
              لا أبتغي به أجرًا ولا شكرًا ولا ثناءً من أحد، وأرجو أن يبقى من بعد موتي صدقةً جارية وسببًا للهداية.
            </p>
            <p className="text-xs text-muted-foreground tracking-wider" dir="ltr">
              Made with love, mercy, and the sincere hope it guides one heart · Sadaqah Jāriyah · Free to share
            </p>
            <nav className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs">
              <Link to="/explore" className="text-muted-foreground hover:text-gold transition font-arabic">استكشِف</Link>
              <span className="text-border">•</span>
              <Link to="/why-bayyinah" className="text-muted-foreground hover:text-gold transition font-arabic">لماذا البيّنة؟</Link>
              <span className="text-border">•</span>

              <Link to="/questions" className="text-muted-foreground hover:text-gold transition font-arabic">أسئلة</Link>
              <span className="text-border">•</span>
              <Link to="/new-muslim-hub" className="text-muted-foreground hover:text-gold transition font-arabic">مسلم جديد</Link>
              <span className="text-border">•</span>
              <Link to="/privacy" className="text-muted-foreground hover:text-gold transition">سياسة الخصوصية</Link>
              <span className="text-border">•</span>
              <Link to="/terms" className="text-muted-foreground hover:text-gold transition">شروط الاستخدام</Link>
              <span className="text-border">•</span>
              <Link to="/en" className="text-muted-foreground hover:text-gold transition">English</Link>
            </nav>
          </div>
        </footer>
      </main>
    </PersonaProvider>
  );
}
