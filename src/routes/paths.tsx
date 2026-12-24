import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { withoutPausedLinks } from "@/lib/fundraising";
import { TrustBar } from "@/components/site/TrustBar";
import { SiteFooter } from "@/components/site/SiteFooter";
import { StageProgress } from "@/components/site/StageProgress";
import { PageLanguageBar } from "@/components/site/PageLanguageBar";

/**
 * لوحة مسارات الدعوة: خمس مراحل من «غير مسلم» إلى «ممارس»،
 * لكلّ مرحلة سؤالها المحوريّ وشرحها ومحتواها وخطوتها العمليّة —
 * بأربع لغات: العربية، الإنجليزية، الفرنسية، والعربي المكتوب (Arabizi).
 */

type Lang = "ar" | "en" | "fr" | "az";

const LANGS: { id: Lang; label: string; dir: "rtl" | "ltr" }[] = [
  { id: "ar", label: "العربية", dir: "rtl" },
  { id: "en", label: "English", dir: "ltr" },
  { id: "fr", label: "Français", dir: "ltr" },
];

type L10n = Record<Lang, string>;
type Item = { href: string } & L10n;

type PathStage = {
  id: string;
  title: L10n;
  question: L10n;
  explain: L10n;
  action: L10n;
  items: Item[];
};

const UI: Record<string, L10n> = {
  pageTitle: {
    ar: "لوحة مسارات الدعوة",
    en: "Dawah paths board",
    fr: "Tableau des parcours",
    az: "Lawhet masarat el-da3wa",
  },
  intro: {
    ar: "من أوّل سؤال إلى أن تصير أنت من يدلّ غيره — كلّ مرحلة وسؤالها وشرحها وخطوتها.",
    en: "From your first question to guiding others — each stage with its question, explanation and step.",
    fr: "De votre première question jusqu'à guider les autres — chaque étape a sa question, son explication et son action.",
    az: "Men awel so2al le7ad ma tewaggah gherak — kol mar7ala w so2alha w shar7ha w khatwetha.",
  },
  question: { ar: "السؤال المحوريّ", en: "Core question", fr: "Question centrale", az: "El-so2al el-asasy" },
  explain: { ar: "شرح المرحلة", en: "What this stage means", fr: "Sens de cette étape", az: "Ya3ny eh el-mar7ala di" },
  action: { ar: "خطوة اليوم", en: "Today's step", fr: "Étape du jour", az: "Khatwet el-nharda" },
};

const PATHS: PathStage[] = [
  {
    id: "non-muslim",
    title: {
      ar: "غير مسلم — أستكشف",
      en: "Not Muslim — exploring",
      fr: "Non-musulman — en exploration",
      az: "Mesh muslim — bastakshef",
    },
    question: {
      ar: "ما الإسلام أصلًا، ولماذا أصدّقه؟",
      en: "What is Islam, and why believe it?",
      fr: "Qu'est-ce que l'islam, et pourquoi y croire ?",
      az: "El-islam eh aslan, w leh asada2o?",
    },
    explain: {
      ar: "مرحلة الفضول والأسئلة: لا التزام ولا ضغط، فقط معلومة صحيحة من مصدرها وردّ هادئ على الشبهات.",
      en: "A stage of curiosity: no pressure and no commitment — just accurate information and calm answers to objections.",
      fr: "Une étape de curiosité : aucune pression, aucun engagement — une information exacte et des réponses calmes aux objections.",
      az: "Mar7alet el-fodool: mafish daght wala eltezam — ma3loma sa77a w rad hade2 3ala el-shobohat.",
    },
    action: {
      ar: "اقرأ «الإسلام في ١٠ دقائق»، ثم اكتب سؤالك الأصعب.",
      en: "Read “Islam in 10 minutes”, then write down your hardest question.",
      fr: "Lisez « L'islam en 10 minutes », puis notez votre question la plus difficile.",
      az: "E2ra “El-islam fe 10 da2aye2”, ba3dein ektib as3ab so2al 3andak.",
    },
    items: [
      { ar: "الإسلام في ١٠ دقائق", en: "Islam in 10 minutes", fr: "L'islam en 10 minutes", az: "El-islam fe 10 da2aye2", href: "/islam-10" },
      { ar: "أسئلة وشُبهات", en: "Questions & objections", fr: "Questions et objections", az: "As2ela w shobohat", href: "/questions" },
      { ar: "فهرس الشبهات", en: "Objections index", fr: "Index des objections", az: "Fehres el-shobohat", href: "/objections" },
      { ar: "قصص من اهتدى", en: "Convert stories", fr: "Récits de convertis", az: "2esas men ehtada", href: "/stories" },
      { ar: "القرآن لأوّل مرّة", en: "Quran for the first time", fr: "Le Coran pour la première fois", az: "El-Qur2an le awel mara", href: "/quran-first-time" },
      { ar: "تحدَّث إلى مرافق", en: "Talk to a companion", fr: "Parler à un accompagnant", az: "Etkallem ma3 mrafe2", href: "/companions" },
    ],
  },
  {
    id: "convinced",
    title: {
      ar: "مقتنع — على عتبة الشهادة",
      en: "Convinced — at the threshold",
      fr: "Convaincu — au seuil",
      az: "Me2tene3 — 3ala 3atabet el-shahada",
    },
    question: {
      ar: "كيف أُسلم عمليًّا، وماذا يتغيّر في حياتي؟",
      en: "How do I actually become Muslim, and what changes?",
      fr: "Comment devenir musulman concrètement, et qu'est-ce qui change ?",
      az: "Ezay aslam 3amalyan, w eh elly hayetghayar?",
    },
    explain: {
      ar: "القلب اطمأنّ لكن الخطوة مخيفة: هنا نوضّح معنى الشهادة، ونجهّز أوّل أسبوع، ونعالج الخوف من ردّ فعل الأهل.",
      en: "The heart is settled but the step feels heavy: here we explain the shahada, plan the first week, and address fear of family reactions.",
      fr: "Le cœur est convaincu mais le pas fait peur : on explique la chahada, on planifie la première semaine et on aborde la réaction de la famille.",
      az: "El-2alb etma2an bas el-khatwa mokhifa: hena nefahem el-shahada, w nerattib awel esbo3, w nekallem 3an khof rad fe3l el-ahl.",
    },
    action: {
      ar: "افهم الشهادة ومعناها، ثم رتّب أوّل ٧ أيّام.",
      en: "Understand the shahada, then plan your first 7 days.",
      fr: "Comprenez la chahada, puis planifiez vos 7 premiers jours.",
      az: "Efham el-shahada w ma3naha, ba3dein rattib awel 7 ayam.",
    },
    items: [
      { ar: "أين أنت الآن؟", en: "Where are you now?", fr: "Où en êtes-vous ?", az: "Enta fein delwa2ty?", href: "/where-are-you" },
      { ar: "دليل المسلم الجديد", en: "New Muslim hub", fr: "Espace nouveau musulman", az: "Dalil el-muslim el-gedid", href: "/new-muslim-hub" },
      { ar: "كيف أخبر أهلي؟", en: "Telling my family", fr: "Comment le dire à ma famille", az: "Ezay a2ol le ahly?", href: "/tell-family" },
      { ar: "مخاوف قبل الشهادة", en: "Pre-shahada concerns", fr: "Craintes avant la chahada", az: "Makhawef 2abl el-shahada", href: "/faq-non-muslims" },
      { ar: "جلسة إرشاد", en: "Guidance session", fr: "Séance d'accompagnement", az: "Galset ershad", href: "/guidance-session" },
    ],
  },
  {
    id: "new-muslim",
    title: {
      ar: "مسلم جديد — أوّل سنة",
      en: "New Muslim — first year",
      fr: "Nouveau musulman — première année",
      az: "Muslim gedid — awel sana",
    },
    question: {
      ar: "ما الأساسيّات التي أتعلّمها الآن؟",
      en: "What are the basics I need now?",
      fr: "Quelles bases dois-je apprendre maintenant ?",
      az: "Eh el-asasyat elly at3allemha delwa2ty?",
    },
    explain: {
      ar: "التعلّم بالتدريج لا بالدفعة الواحدة: الصلاة والطهارة أوّلًا، ثم الصيام والزكاة والسيرة، مع مرافق يجيب أسئلتك.",
      en: "Learn gradually, not all at once: prayer and purity first, then fasting, zakat and the Prophet's life — with a companion to answer questions.",
      fr: "Apprendre progressivement : la prière et la pureté d'abord, puis le jeûne, la zakat et la sira — avec un accompagnant pour vos questions.",
      az: "Et3allem bel-tadrig mesh mara wa7da: el-salah w el-tahara el-awel, ba3dein el-siyam w el-zakah w el-sira, ma3 mrafe2 yerod 3aleik.",
    },
    action: {
      ar: "صلِّ فروض اليوم بما تستطيع، وتعلَّم الوضوء.",
      en: "Pray today's obligatory prayers as best you can, and learn wudu.",
      fr: "Accomplissez les prières obligatoires d'aujourd'hui du mieux que vous pouvez, et apprenez les ablutions.",
      az: "Salli el-forood el-nharda 3ala add ma te2dar, w et3allem el-wodo2.",
    },
    items: [
      { ar: "الصلاة والوضوء", en: "Prayer & wudu", fr: "Prière et ablutions", az: "El-salah w el-wodo2", href: "/prayer" },
      { ar: "الطهارة", en: "Purity", fr: "La pureté", az: "El-tahara", href: "/taharah" },
      { ar: "الصيام ورمضان", en: "Fasting & Ramadan", fr: "Le jeûne et Ramadan", az: "El-siyam w Ramadan", href: "/fasting" },
      { ar: "الزكاة", en: "Zakat", fr: "La zakat", az: "El-zakah", href: "/zakat" },
      { ar: "السيرة النبويّة", en: "Life of the Prophet ﷺ", fr: "La vie du Prophète ﷺ", az: "El-sira el-nabaweya", href: "/seerah" },
      { ar: "المعجم الإسلاميّ", en: "Islamic glossary", fr: "Glossaire islamique", az: "El-mo3gam el-islamy", href: "/glossary" },
    ],
  },
  {
    id: "hesitant",
    title: {
      ar: "متردّد أو مبتعد",
      en: "Hesitant or distant",
      fr: "Hésitant ou éloigné",
      az: "Metaraded aw meb3ed",
    },
    question: {
      ar: "كيف أعود بعد انقطاع أو فتور؟",
      en: "How do I come back after drifting?",
      fr: "Comment revenir après m'être éloigné ?",
      az: "Ezay arga3 ba3d en2eta3 aw fotoor?",
    },
    explain: {
      ar: "لا يبدأ الرجوع بجلد الذات بل بخطوة صغيرة ثابتة: باب التوبة مفتوح، والتدرّج أبقى من الحماس المؤقّت.",
      en: "Returning does not start with self-blame but with one small, steady step: the door of repentance is open, and gradual change outlasts bursts of zeal.",
      fr: "Le retour ne commence pas par la culpabilité mais par un petit pas régulier : la porte du repentir est ouverte, et la progression dure plus que l'enthousiasme passager.",
      az: "El-rgo3 mabyebda2sh be gald el-zat, yebda2 be khatwa soghayara sabta: bab el-tawba maftoo7, w el-tadrig ab2a men el-7amas el-mo2a2at.",
    },
    action: {
      ar: "اختر معصيةً تتركها وطاعةً تبدأ بها — اليوم فقط.",
      en: "Pick one thing to leave and one to start — just for today.",
      fr: "Choisissez une chose à quitter et une à commencer — juste pour aujourd'hui.",
      az: "Ekhtar 7aga tesibha w 7aga tebtedi biha — el-nharda bas.",
    },
    items: [
      { ar: "عودة إلى الله", en: "Return to Allah", fr: "Revenir à Allah", az: "3awda ela Allah", href: "/return-to-allah" },
      { ar: "بوّابة التأمل", en: "Reflection portal", fr: "Espace de réflexion", az: "Bawabet el-ta2amol", href: "/reflect" },
      { ar: "برنامج «أثبت»", en: "Steadfast programme", fr: "Programme « Constance »", az: "Barnameg “Esbat”", href: "/steadfast" },
      { ar: "أبحث عن معنى", en: "Seeking meaning", fr: "En quête de sens", az: "Badawar 3ala ma3na", href: "/seeking-meaning" },
      { ar: "الأخلاق", en: "Character", fr: "Le caractère", az: "El-akhla2", href: "/akhlaq" },
    ],
  },
  {
    id: "practising",
    title: {
      ar: "ممارس — أنفع غيري",
      en: "Practising — helping others",
      fr: "Pratiquant — aider les autres",
      az: "Momares — anfa3 gheiry",
    },
    question: {
      ar: "كيف أنقل ما تعلّمته لغيري؟",
      en: "How do I pass this on?",
      fr: "Comment transmettre ce que j'ai appris ?",
      az: "Ezay ana2el elly et3allemto le gheiry?",
    },
    explain: {
      ar: "الدعوة بالحكمة والرفق: تعرف ما تقول وما تُحيل فيه إلى عالم، وتدعم غيرك بالمرافقة أو بالوقف والصدقة الجارية.",
      en: "Dawah with wisdom and gentleness: know what to answer and what to refer to a scholar, and support others by mentoring or by ongoing charity.",
      fr: "L'appel avec sagesse et douceur : savoir ce que l'on répond et ce que l'on renvoie à un savant, et soutenir les autres par l'accompagnement ou le waqf.",
      az: "El-da3wa bel-7ekma w el-refq: te3raf te2ol eh w te7awel eh le 3alem, w tesa3ed gherak bel-mrafa2a aw bel-wa2f.",
    },
    action: {
      ar: "ادعُ شخصًا واحدًا هذا الأسبوع، أو أهدِ صندوقًا لمسلم جديد.",
      en: "Invite one person this week, or gift a New Muslim box.",
      fr: "Invitez une personne cette semaine, ou offrez un coffret nouveau musulman.",
      az: "Ed3y shakhs wa7ed el-esbo3 da, aw ehdi sondo2 le muslim gedid.",
    },
    items: [
      { ar: "دليل الداعية", en: "Dawah playbook", fr: "Guide du prêcheur", az: "Dalil el-da3ya", href: "/playbook" },
      { ar: "أهدِ صندوق المسلم الجديد", en: "Gift a New Muslim box", fr: "Offrir un coffret", az: "Ehdi sondo2 el-muslim el-gedid", href: "/gift-send" },
      { ar: "كن مرافقًا", en: "Become a companion", fr: "Devenir accompagnant", az: "Kon mrafe2", href: "/buddy-match" },
      ...withoutPausedLinks([{ ar: "وقف وصدقة جارية", en: "Waqf & ongoing charity", fr: "Waqf et aumône continue", az: "Wa2f w sada2a garya", href: "/waqf" }]),
      { ar: "الموارد", en: "Resources", fr: "Ressources", az: "El-mawared", href: "/resources" },
    ],
  },
];

export const Route = createFileRoute("/paths")({
  head: () => ({
    meta: [
      { title: "لوحة مسارات الدعوة — من الاستكشاف إلى الممارسة · الفطرة" },
      {
        name: "description",
        content:
          "خمس مراحل واضحة: غير مسلم، مقتنع، مسلم جديد، متردّد، ممارس — بأربع لغات، لكلّ مرحلة سؤالها وشرحها ومحتواها وخطوتها.",
      },
      { property: "og:title", content: "لوحة مسارات الدعوة — الفطرة" },
      { property: "og:description", content: "اعرف مرحلتك، ثم امشِ خطوةً واحدة في كلّ مرّة — بالعربية والإنجليزية والفرنسية." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/paths" }],
  }),
  component: PathsPage,
});

function PathsPage() {
  const [lang, setLang] = useState<Lang>("ar");
  const dir = LANGS.find((l) => l.id === lang)?.dir ?? "rtl";
  const font = lang === "ar" ? "font-arabic" : "";

  return (
    <main className="min-h-screen bg-background text-foreground" dir={dir}>
      <SiteHeader lang={lang === "ar" ? "ar" : "en"} />
      <PageLanguageBar path="/paths" lang={lang === "ar" ? "ar" : "en"} />

      <section className="pt-32 pb-12 px-6 text-center border-b border-border/50">
        <div className="text-xs font-display text-gold mb-4">{lang === "ar" ? "مسارات الدعوة" : "DAWAH PATHS"}</div>
        <h1 className={`text-4xl md:text-6xl font-bold text-primary mb-4 ${font}`}>{UI["pageTitle"]![lang]}</h1>
        <p className={`text-muted-foreground max-w-2xl mx-auto leading-loose ${font}`}>{UI["intro"]![lang]}</p>

        <div className="mt-6 inline-flex flex-wrap justify-center gap-2" role="group" aria-label="Language">
          {LANGS.map((l) => (
            <button
              key={l.id}
              onClick={() => setLang(l.id)}
              aria-pressed={lang === l.id}
              className={`rounded-full px-4 py-1.5 text-xs border transition ${
                lang === l.id
                  ? "bg-gold-gradient text-white border-transparent"
                  : "border-border/60 text-muted-foreground hover:border-gold/60"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-14">
        <ol className="space-y-6">
          {PATHS.map((p, i) => (
            <li key={p.id}>
              <article className="rounded-3xl border border-border/60 bg-card p-6 md:p-8 hover:border-gold/50 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-8 shrink-0 rounded-full bg-gold-gradient text-white grid place-items-center text-sm font-bold">
                    {i + 1}
                  </span>
                  <h2 className={`text-xl md:text-2xl font-bold text-primary ${font}`}>{p.title[lang]}</h2>
                </div>

                <p className={`text-foreground/85 leading-loose mb-2 ${font}`}>
                  {UI["question"]![lang]}: <span className="text-gold">{p.question[lang]}</span>
                </p>

                <p className={`text-sm text-muted-foreground leading-loose mb-4 ${font}`}>
                  <span className="text-foreground/70">{UI["explain"]![lang]}: </span>
                  {p.explain[lang]}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {p.items.map((it) => (
                    <Link
                      key={it.href}
                      to={it.href}
                      className={`rounded-full border border-border/60 px-4 py-2 text-sm hover:border-gold/60 hover:text-gold transition ${font}`}
                    >
                      {it[lang]}
                    </Link>
                  ))}
                </div>

                <div className="rounded-2xl bg-secondary/40 border border-border/60 p-4">
                  <p className={`text-sm text-foreground/85 ${font}`}>
                    {UI["action"]![lang]}: <strong className="text-primary">{p.action[lang]}</strong>
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ol>
        <div className="mt-8 rounded-2xl border border-border/60 bg-secondary/30 p-5 text-center">
          <p className={`text-sm text-foreground/80 mb-3 ${font}`}>
            {lang === "ar"
              ? "تنقص لغتك مسارٌ أو ترجمة؟ أضف مسارًا عربيًّا أو إنجليزيًّا من صفحة الترجمة."
              : "Missing a path or a translation in your language? Add an Arabic or English version from the translation board."}
          </p>
          <Link
            to="/admin/translations"
            className="inline-flex items-center gap-2 rounded-full border border-gold/60 text-gold px-5 py-2 text-sm hover:bg-gold/10 transition"
          >
            {lang === "ar" ? "صفحة الترجمة في لوحة المحتوى" : "Translation board in /admin/cms"}
          </Link>
        </div>

        <StageProgress lang={lang === "ar" ? "ar" : "en"} />
        <TrustBar path="/paths" lang={lang === "ar" ? "ar" : "en"} />
      </section>

      <SiteFooter lang={lang === "ar" ? "ar" : "en"} />
    </main>
  );
}
