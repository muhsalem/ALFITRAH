// Localized "milestone" landing pages: Where are you now? / Islam in 10 minutes /
// Return to Allah / Stay steadfast — in Arabic, English and French.
// Each page cross-links to the other three plus the deep hubs, so every
// language has a self-contained internal-link cluster.

export type LandingLang = "ar" | "en" | "fr";
export type LandingKey = "where-are-you" | "islam-10" | "return-to-allah" | "steadfast";

export type LandingCard = { title: string; body: string; to?: string };

export type LandingPage = {
  key: LandingKey;
  lang: LandingLang;
  dir: "rtl" | "ltr";
  eyebrow: string;
  title: string;
  subtitle: string;
  intro: string;
  cards: LandingCard[];
  ctaLabel: string;
  ctaTo: string;
  relatedTitle: string;
  metaTitle: string;
  metaDescription: string;
};

export const LANDING_LANGS: LandingLang[] = ["ar", "en", "fr"];

/** Path of a milestone page in a given language. */
export function landingPath(key: LandingKey, lang: LandingLang): string {
  return lang === "ar" ? `/${key}` : `/${lang}/${key}`;
}

export function landingAlternates(key: LandingKey) {
  const links = LANDING_LANGS.map((l) => ({
    rel: "alternate",
    hreflang: l as string,
    href: landingPath(key, l),
  }));
  links.push({ rel: "alternate", hreflang: "x-default", href: landingPath(key, "ar") });
  return links;
}

export function landingHead(page: LandingPage) {
  return {
    meta: [
      { title: page.metaTitle },
      { name: "description", content: page.metaDescription },
      { property: "og:title", content: page.metaTitle },
      { property: "og:description", content: page.metaDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: landingPath(page.key, page.lang) },
      ...landingAlternates(page.key),
    ],
  };
}

const AR: Record<LandingKey, Omit<LandingPage, "lang" | "dir" | "key">> = {
  "where-are-you": {
    eyebrow: "WHERE ARE YOU NOW?",
    title: "أين أنت الآن؟",
    subtitle: "اختر حالتك، ونأخذك مباشرةً إلى ما يناسبك — بلا ضغطٍ ولا وعظ.",
    intro: "أربع حالات فقط. اختر الأقرب إليك اليوم، ويمكنك تغييرها في أيّ وقت.",
    cards: [
      { title: "أتعرّف على الإسلام لأوّل مرّة", body: "من هو الله؟ ما الإسلام؟ بلغةٍ بسيطة.", to: "/explore" },
      { title: "لديّ أسئلة وشبهات", body: "أسئلة صادقة وأجوبة بالأدلّة، بلا تهرّب.", to: "/questions" },
      { title: "أسلمتُ حديثًا", body: "الخطوات الأولى: الطهارة، الصلاة، القرآن.", to: "/new-muslim-hub" },
      { title: "مسلمٌ أريد أن أعود", body: "طريق العودة إلى الله بلا جلدٍ للذات.", to: "/return-to-allah" },
    ],
    ctaLabel: "ابدأ الرحلة",
    ctaTo: "/journey",
    relatedTitle: "صفحاتٌ مرتبطة",
    metaTitle: "أين أنت الآن؟ — اختر مسارك في الفرقان",
    metaDescription:
      "اختر حالتك الآن: أتعرّف على الإسلام، لديّ أسئلة، أسلمتُ حديثًا، أو أريد العودة إلى الله — وستُوجَّه إلى المسار المناسب فورًا.",
  },
  "islam-10": {
    eyebrow: "ISLAM IN 10 MINUTES",
    title: "الإسلام في ١٠ دقائق",
    subtitle: "فكرةٌ واحدة في كلّ شاشة — من خلق الكون؟ ولماذا نحن هنا؟",
    intro: "عشر دقائق تكفي لفهم جوهر الإسلام قبل أن تحكم عليه.",
    cards: [
      { title: "من خلق هذا الكون؟", body: "لا شيء ينشأ من لا شيء — الأثر يدلّ على المؤثّر." },
      { title: "من هو الله؟", body: "واحدٌ لا شريك له، ليس كمثله شيء، رحيمٌ عدل." },
      { title: "من هو محمد ﷺ؟", body: "خاتم الأنبياء، سيرته موثّقة بأدقّ ما وثّقه التاريخ.", to: "/seerah" },
      { title: "وماذا بعد الموت؟", body: "حياةٌ ثانية فيها الحساب والعدل الكامل.", to: "/hereafter" },
    ],
    ctaLabel: "افتح التجربة التفاعليّة",
    ctaTo: "/islam-10",
    relatedTitle: "صفحاتٌ مرتبطة",
    metaTitle: "الإسلام في ١٠ دقائق — مقدّمة سريعة | الفرقان",
    metaDescription:
      "مقدّمة هادئة للإسلام في عشر دقائق: من خلق الكون؟ من هو الله؟ من هو محمد ﷺ؟ وماذا بعد الموت؟",
  },
  "return-to-allah": {
    eyebrow: "RETURN TO ALLAH",
    title: "عودةٌ إلى الله",
    subtitle: "بابُ التوبة مفتوح، ولا أحد أبعد من أن يعود.",
    intro: "لا نبدأ بلومك. نبدأ من حيث أنت، وبخطوةٍ واحدة صغيرة.",
    cards: [
      { title: "اعترافٌ بينك وبين الله", body: "لا تحتاج وسيطًا ولا اعترافًا أمام أحد." },
      { title: "صلاةٌ واحدة اليوم", body: "ابدأ بفرضٍ واحد في وقته، ثم الذي يليه.", to: "/prayer" },
      { title: "اقطع سببًا واحدًا", body: "احذف مصدر الفتنة بدل مقاومته كلّ يوم." },
      { title: "لا تعُد وحدك", body: "اطلب مرافقًا يمشي معك بلا أحكام.", to: "/buddy-match" },
    ],
    ctaLabel: "افتح مسار العودة",
    ctaTo: "/return-to-allah",
    relatedTitle: "صفحاتٌ مرتبطة",
    metaTitle: "عودة إلى الله — طريق التوبة بلا يأس | الفرقان",
    metaDescription:
      "خطوات عمليّة للعودة إلى الله بعد الانقطاع أو الذنب: التوبة، الصلاة، قطع الأسباب، والصحبة الصالحة.",
  },
  steadfast: {
    eyebrow: "STAY STEADFAST",
    title: "أَثبُت",
    subtitle: "بعد «أسلمتُ» أو «عدتُ» تأتي المرحلة الأهم: أن تبقى.",
    intro: "اثنا عشر محورًا صغيرًا، يبني كلٌّ منها عادةً تدوم.",
    cards: [
      { title: "الصلاة", body: "خمس صلوات في وقتها من أوّل يوم — والإتقان يأتي مع الوقت.", to: "/prayer" },
      { title: "القرآن", body: "وردٌ يوميّ ولو صفحة واحدة.", to: "/quran-first-time" },
      { title: "الأخلاق", body: "خُلقٌ واحد تراقبه كلّ شهر.", to: "/akhlaq" },
      { title: "الصحبة الصالحة", body: "صديقٌ واحد يعينك — الثبات وحيدًا أصعب.", to: "/buddy-match" },
    ],
    ctaLabel: "افتح برنامج الثبات",
    ctaTo: "/steadfast",
    relatedTitle: "صفحاتٌ مرتبطة",
    metaTitle: "أثبت — برنامج الثبات بعد الإسلام | الفرقان",
    metaDescription:
      "برنامج «أثبت»: اثنا عشر محورًا عمليًّا للثبات بعد الإسلام أو بعد التوبة — الصلاة، القرآن، الأخلاق، والصحبة.",
  },
};

const EN: Record<LandingKey, Omit<LandingPage, "lang" | "dir" | "key">> = {
  "where-are-you": {
    eyebrow: "WHERE ARE YOU NOW?",
    title: "Where are you now?",
    subtitle: "Pick where you stand today — we take you straight there. No pressure, no preaching.",
    intro: "Four honest states. Choose the closest one; you can change it any time.",
    cards: [
      { title: "New to Islam", body: "Who is God? What is Islam? In plain language.", to: "/explore" },
      { title: "I have questions", body: "Honest objections with evidence-based answers.", to: "/questions" },
      { title: "I just became Muslim", body: "First steps: purification, prayer, Qur'an.", to: "/new-muslim-hub" },
      { title: "I want to come back", body: "A way back to God without self-loathing.", to: "/en/return-to-allah" },
    ],
    ctaLabel: "Begin the journey",
    ctaTo: "/journey",
    relatedTitle: "Related pages",
    metaTitle: "Where Are You Now? — Choose Your Path | Al-Furqan",
    metaDescription:
      "New to Islam, full of questions, newly Muslim, or returning to God? Pick your state and get taken to the right path instantly.",
  },
  "islam-10": {
    eyebrow: "ISLAM IN 10 MINUTES",
    title: "Islam in 10 minutes",
    subtitle: "One idea per screen — who made the universe, and why are we here?",
    intro: "Ten quiet minutes are enough to understand Islam before judging it.",
    cards: [
      { title: "Who created the universe?", body: "Nothing comes from nothing; the effect points to a cause." },
      { title: "Who is God?", body: "One, without partner, nothing like Him — merciful and just." },
      { title: "Who is Muhammad ﷺ?", body: "The final prophet, with the best-documented life in history." },
      { title: "What comes after death?", body: "A second life where perfect justice is done.", to: "/en/hereafter" },
    ],
    ctaLabel: "Open the interactive story",
    ctaTo: "/islam-10",
    relatedTitle: "Related pages",
    metaTitle: "Islam in 10 Minutes — A Calm Introduction | Al-Furqan",
    metaDescription:
      "A ten-minute introduction to Islam: who created the universe, who God is, who Muhammad ﷺ was, and what happens after death.",
  },
  "return-to-allah": {
    eyebrow: "RETURN TO ALLAH",
    title: "Return to Allah",
    subtitle: "The door of repentance is open, and nobody is too far gone.",
    intro: "We don't start with blame. We start where you are — with one small step.",
    cards: [
      { title: "A private admission", body: "No middleman, no confession before any human being." },
      { title: "One prayer today", body: "Start with a single prayer on time, then the next.", to: "/prayer" },
      { title: "Cut one cause", body: "Delete the source of temptation instead of fighting it daily." },
      { title: "Don't return alone", body: "Ask for a companion who walks with you without judging.", to: "/en/buddy-match" },
    ],
    ctaLabel: "Open the return path",
    ctaTo: "/return-to-allah",
    relatedTitle: "Related pages",
    metaTitle: "Return to Allah — Repentance Without Despair | Al-Furqan",
    metaDescription:
      "Practical steps back to God after distance or sin: repentance, prayer, cutting causes, and honest companionship.",
  },
  steadfast: {
    eyebrow: "STAY STEADFAST",
    title: "Stay steadfast",
    subtitle: "After \"I became Muslim\" or \"I came back\", the real stage begins: staying.",
    intro: "Twelve small axes, each one building a habit that lasts.",
    cards: [
      { title: "Prayer", body: "Five prayers on time — begin with one that never slips.", to: "/prayer" },
      { title: "Qur'an", body: "A daily portion, even a single page.", to: "/quran-first-time" },
      { title: "Character", body: "One trait you watch each month." },
      { title: "Good company", body: "One friend who supports you — alone is far harder.", to: "/en/buddy-match" },
    ],
    ctaLabel: "Open the steadfastness program",
    ctaTo: "/steadfast",
    relatedTitle: "Related pages",
    metaTitle: "Stay Steadfast — Life After Shahada | Al-Furqan",
    metaDescription:
      "The Steadfast program: twelve practical axes for staying firm after becoming Muslim or returning — prayer, Qur'an, character, company.",
  },
};

const FR: Record<LandingKey, Omit<LandingPage, "lang" | "dir" | "key">> = {
  "where-are-you": {
    eyebrow: "OÙ EN ÊTES-VOUS ?",
    title: "Où en êtes-vous ?",
    subtitle: "Choisissez votre situation — nous vous menons directement au bon parcours. Sans pression.",
    intro: "Quatre situations. Choisissez la plus proche de vous aujourd'hui ; vous pourrez changer plus tard.",
    cards: [
      { title: "Je découvre l'islam", body: "Qui est Dieu ? Qu'est-ce que l'islam ? En mots simples.", to: "/explore" },
      { title: "J'ai des questions", body: "Des objections sincères, des réponses argumentées.", to: "/questions" },
      { title: "Je viens de devenir musulman", body: "Premiers pas : purification, prière, Coran.", to: "/new-muslim-hub" },
      { title: "Je veux revenir à Dieu", body: "Un chemin de retour sans culpabilité écrasante.", to: "/fr/return-to-allah" },
    ],
    ctaLabel: "Commencer le parcours",
    ctaTo: "/journey",
    relatedTitle: "Pages liées",
    metaTitle: "Où en êtes-vous ? — Choisissez votre parcours | Al-Furqan",
    metaDescription:
      "Vous découvrez l'islam, vous avez des questions, vous venez de devenir musulman ou vous voulez revenir à Dieu ? Choisissez et accédez au bon parcours.",
  },
  "islam-10": {
    eyebrow: "L'ISLAM EN 10 MINUTES",
    title: "L'islam en 10 minutes",
    subtitle: "Une idée par écran — qui a créé l'univers, et pourquoi sommes-nous ici ?",
    intro: "Dix minutes suffisent pour comprendre l'essentiel avant de juger.",
    cards: [
      { title: "Qui a créé l'univers ?", body: "Rien ne naît de rien : l'effet indique une cause." },
      { title: "Qui est Dieu ?", body: "Un, sans associé, rien ne Lui ressemble — miséricordieux et juste." },
      { title: "Qui est Muhammad ﷺ ?", body: "Le dernier prophète, dont la vie est la mieux documentée de l'histoire." },
      { title: "Et après la mort ?", body: "Une seconde vie où la justice est parfaite." },
    ],
    ctaLabel: "Ouvrir l'expérience interactive",
    ctaTo: "/islam-10",
    relatedTitle: "Pages liées",
    metaTitle: "L'islam en 10 minutes — Introduction calme | Al-Furqan",
    metaDescription:
      "Une introduction de dix minutes à l'islam : la création de l'univers, qui est Dieu, qui était Muhammad ﷺ, et l'après-mort.",
  },
  "return-to-allah": {
    eyebrow: "REVENIR À DIEU",
    title: "Revenir à Dieu",
    subtitle: "La porte du repentir est ouverte ; personne n'est allé trop loin.",
    intro: "Nous ne commençons pas par le reproche, mais par un seul petit pas.",
    cards: [
      { title: "Un aveu privé", body: "Aucun intermédiaire, aucune confession devant un humain." },
      { title: "Une prière aujourd'hui", body: "Commencez par une prière à l'heure, puis la suivante.", to: "/prayer" },
      { title: "Coupez une cause", body: "Supprimez la source de la tentation plutôt que de lutter chaque jour." },
      { title: "Ne revenez pas seul", body: "Demandez un accompagnateur bienveillant.", to: "/buddy-match" },
    ],
    ctaLabel: "Ouvrir le parcours de retour",
    ctaTo: "/return-to-allah",
    relatedTitle: "Pages liées",
    metaTitle: "Revenir à Dieu — Le repentir sans désespoir | Al-Furqan",
    metaDescription:
      "Étapes concrètes pour revenir à Dieu après l'éloignement ou le péché : repentir, prière, couper les causes, bonne compagnie.",
  },
  steadfast: {
    eyebrow: "RESTER FERME",
    title: "Rester ferme",
    subtitle: "Après « je suis devenu musulman » ou « je suis revenu » commence l'étape essentielle : durer.",
    intro: "Douze axes simples, chacun construisant une habitude durable.",
    cards: [
      { title: "La prière", body: "Cinq prières à l'heure — commencez par une seule, stable.", to: "/prayer" },
      { title: "Le Coran", body: "Une portion quotidienne, même une seule page.", to: "/quran-first-time" },
      { title: "Le caractère", body: "Un trait à surveiller chaque mois." },
      { title: "La bonne compagnie", body: "Un ami qui vous soutient — seul, c'est bien plus dur.", to: "/buddy-match" },
    ],
    ctaLabel: "Ouvrir le programme de fermeté",
    ctaTo: "/steadfast",
    relatedTitle: "Pages liées",
    metaTitle: "Rester ferme — La vie après la Shahada | Al-Furqan",
    metaDescription:
      "Le programme « Rester ferme » : douze axes pratiques après la conversion ou le retour — prière, Coran, caractère, compagnie.",
  },
};

const BY_LANG: Record<LandingLang, Record<LandingKey, Omit<LandingPage, "lang" | "dir" | "key">>> = {
  ar: AR,
  en: EN,
  fr: FR,
};

export const LANDING_LABELS: Record<LandingLang, Record<LandingKey, string>> = {
  ar: {
    "where-are-you": "أين أنت الآن؟",
    "islam-10": "الإسلام في ١٠ دقائق",
    "return-to-allah": "عودة إلى الله",
    steadfast: "أَثبُت",
  },
  en: {
    "where-are-you": "Where are you now?",
    "islam-10": "Islam in 10 minutes",
    "return-to-allah": "Return to Allah",
    steadfast: "Stay steadfast",
  },
  fr: {
    "where-are-you": "Où en êtes-vous ?",
    "islam-10": "L'islam en 10 minutes",
    "return-to-allah": "Revenir à Dieu",
    steadfast: "Rester ferme",
  },
};

export function getLanding(key: LandingKey, lang: LandingLang): LandingPage {
  return {
    key,
    lang,
    dir: lang === "ar" ? "rtl" : "ltr",
    ...BY_LANG[lang][key],
  };
}
