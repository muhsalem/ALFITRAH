import type { MythBlock } from "@/components/site/MythPage";

import { ADDITIONAL_DEEP_CONTENT } from "./deep-content-additional";

export type DeepLang = "es" | "fr" | "de" | "pt" | "ru" | "hi" | "zh" | "ja" | "az" | "tr" | "id" | "ur";
export type DeepTopic = "women-in-islam" | "jihad" | "science-quran" | "atheism-response";

export type TopicContent = {
  eyebrow: string;
  title: string;
  intro: string;
  blocks: MythBlock[];
  meta: { title: string; description: string };
};

const QURAN = {
  nisa19: { type: "quran" as const, surahAr: "النساء", surahEn: "An-Nisa'", surahNumber: 4, ayah: "19" },
  nisa11: { type: "quran" as const, surahAr: "النساء", surahEn: "An-Nisa'", surahNumber: 4, ayah: "11" },
  baqarah190: { type: "quran" as const, surahAr: "البقرة", surahEn: "Al-Baqarah", surahNumber: 2, ayah: "190" },
  maidah32: { type: "quran" as const, surahAr: "المائدة", surahEn: "Al-Ma'idah", surahNumber: 5, ayah: "32" },
  anbiya30: { type: "quran" as const, surahAr: "الأنبياء", surahEn: "Al-Anbiya'", surahNumber: 21, ayah: "30" },
  dhariyat47: { type: "quran" as const, surahAr: "الذاريات", surahEn: "Adh-Dhariyat", surahNumber: 51, ayah: "47" },
  mulk3: { type: "quran" as const, surahAr: "الملك", surahEn: "Al-Mulk", surahNumber: 67, ayah: "3" },
  tur35: { type: "quran" as const, surahAr: "الطور", surahEn: "At-Tur", surahNumber: 52, ayah: "35" },
};

const HADITH_WIVES = {
  type: "hadith" as const, collectionAr: "الترمذي", collectionEn: "Jami' at-Tirmidhi",
  number: "3895", gradeAr: "صحيح", gradeEn: "Sahih", url: "https://sunnah.com/tirmidhi:3895",
};

// Helper to build content per language with parallel structure
function build(t: {
  eyebrow: string; title: string; intro: string;
  metaTitle: string; metaDesc: string;
  women: [string, string, string, string, string, string, string, string, string]; // 3 blocks × (myth, reality, body1)
  jihad: [string, string, string, string, string, string, string, string, string];
  science: [string, string, string, string, string, string, string, string, string];
  atheism: [string, string, string, string, string, string, string, string, string];
}): Record<DeepTopic, TopicContent> {
  const mk = (arr: string[], cites: MythBlock["citations"][]) => [0, 1, 2].map((i) => ({
    myth: arr[i * 3], reality: arr[i * 3 + 1], body: [arr[i * 3 + 2]], citations: cites[i],
  }));
  return {
    "women-in-islam": {
      eyebrow: t.eyebrow, title: t.title, intro: t.intro,
      meta: { title: t.metaTitle, description: t.metaDesc },
      blocks: mk(t.women, [[QURAN.nisa19, HADITH_WIVES], [QURAN.nisa11], []]),
    },
    jihad: {
      eyebrow: t.eyebrow, title: t.title, intro: t.intro,
      meta: { title: t.metaTitle, description: t.metaDesc },
      blocks: mk(t.jihad, [[QURAN.baqarah190], [QURAN.maidah32], []]),
    },
    "science-quran": {
      eyebrow: t.eyebrow, title: t.title, intro: t.intro,
      meta: { title: t.metaTitle, description: t.metaDesc },
      blocks: mk(t.science, [[QURAN.anbiya30], [QURAN.dhariyat47], [QURAN.mulk3]]),
    },
    "atheism-response": {
      eyebrow: t.eyebrow, title: t.title, intro: t.intro,
      meta: { title: t.metaTitle, description: t.metaDesc },
      blocks: mk(t.atheism, [[QURAN.tur35], [], []]),
    },
  };
}

// Note: To keep file manageable, each topic per lang shares one intro block per topic.
// We use per-topic eyebrow/title/intro from a topic map, then override at consumption.

export const TOPIC_META: Record<DeepTopic, { slug: string }> = {
  "women-in-islam": { slug: "women-in-islam" },
  jihad: { slug: "jihad" },
  "science-quran": { slug: "science-quran" },
  "atheism-response": { slug: "atheism-response" },
};

// Per-language content. Ordered myths/realities/body follow the English source pages.
const CONTENT: Record<Exclude<DeepLang, "az" | "tr" | "id" | "ur">, {
  women: TopicContent; jihad: TopicContent; science: TopicContent; atheism: TopicContent;
}> = {
  es: {
    women: {
      eyebrow: "LA MUJER EN EL ISLAM", title: "Dignidad, no opresión",
      intro: "Pocos temas son tan tergiversados como la mujer en el Islam. Aquí las mayores afirmaciones — respondidas con el Corán, el ejemplo del Profeta ﷺ y la historia honesta.",
      meta: { title: "La mujer en el Islam — Derechos y dignidad | Al-Fitrah", description: "Hiyab, herencia, matrimonio y violencia: las cuatro grandes preguntas sobre la mujer en el Islam, respondidas con fuentes." },
      blocks: [
        { myth: "El Islam oprime a la mujer y la considera inferior al hombre.", reality: "El Islam otorgó a las mujeres derechos de propiedad, herencia, educación y consentimiento 1400 años antes que Occidente.",
          body: ["La mujer en el Islam conserva su nombre, riqueza y herencia — el marido no tiene derecho sobre nada de esto. El Profeta ﷺ dijo: «Los mejores de vosotros son los mejores con sus esposas»."],
          citations: [QURAN.nisa19, HADITH_WIVES] },
        { myth: "El hiyab es opresión impuesta a la mujer.", reality: "El hiyab es un acto personal de adoración y dignidad, no una prenda de vergüenza — se lleva por elección, no por fuerza.",
          body: ["El Corán habla tanto a hombres como a mujeres sobre la modestia (24:30 se dirige primero a los hombres). Millones de musulmanas en Occidente eligen el hiyab libremente, a menudo contra la presión social."] },
        { myth: "La herencia de la mujer es la mitad que la del hombre, prueba de desigualdad.", reality: "La mitad se aplica solo en categorías donde el hombre tiene plena responsabilidad financiera por ella — ella conserva su parte como ganancia pura.",
          body: ["Un hermano hereda el doble que la hermana, pero debe gastar en su esposa, hijos, hermanas y madre; ella no gasta en nadie. La herencia islámica tiene más de 30 escenarios; en muchos la mujer hereda igual o más."],
          citations: [QURAN.nisa11] },
      ],
    },
    jihad: {
      eyebrow: "JIHAD", title: "Esfuerzo, no terror",
      intro: "«Yihad» significa esforzarse — principalmente contra el propio ego. La yihad militar tiene reglas estrictas que prohíben matar a civiles, mujeres, niños e incluso árboles.",
      meta: { title: "El Jihad en el Islam — Reglas y realidad | Al-Fitrah", description: "El significado real de la yihad, sus condiciones y sus estrictas reglas éticas." },
      blocks: [
        { myth: "Yihad significa guerra santa contra los no musulmanes.", reality: "Yihad significa «esforzarse». El Profeta ﷺ dijo: «El muyahid es quien lucha contra su propio ego en obediencia a Dios» (at-Tirmidhi, auténtico).",
          body: ["La guerra en el Islam es defensiva y solo la declara una autoridad legítima. El Corán dice: «Combatid en el camino de Dios a los que os combaten, pero no os excedáis»."],
          citations: [QURAN.baqarah190] },
        { myth: "El Islam permite matar a inocentes.", reality: "El Corán equipara matar a un solo inocente con matar a toda la humanidad.",
          body: ["El Profeta ﷺ prohibió matar mujeres, niños, ancianos, monjes e incluso talar árboles en la guerra. Todo terrorismo contra civiles está unánimemente prohibido por los sabios."],
          citations: [QURAN.maidah32] },
        { myth: "El terrorismo moderno demuestra que el Islam es violento.", reality: "Menos del 0,00009 % de los musulmanes están involucrados en terrorismo — y todas las autoridades islámicas mayores lo condenan.",
          body: ["Los atentados violan reglas claras de la sharía. Grupos como ISIS son condenados por Al-Azhar, la Meca y todos los consejos de sabios sunníes."] },
      ],
    },
    science: {
      eyebrow: "CIENCIA Y CORÁN", title: "Un libro adelantado a su tiempo",
      intro: "El Corán no es un libro de ciencia, pero contiene afirmaciones sobre el universo confirmadas siglos después de su revelación.",
      meta: { title: "Ciencia en el Corán — Signos para reflexionar | Al-Fitrah", description: "Embrión, expansión del universo, cielos y agua: signos coránicos confirmados por la ciencia moderna." },
      blocks: [
        { myth: "El Corán es un libro antiguo sin valor científico.", reality: "El Corán describe el Big Bang, el origen del agua en la vida y las etapas embrionarias — con precisión imposible para el siglo VII.",
          body: ["«¿No ven los que niegan que los cielos y la tierra formaban una masa y los separamos?» — descrito 1400 años antes que la teoría del Big Bang."],
          citations: [QURAN.anbiya30] },
        { myth: "Nadie sabía en el siglo VII que el universo se expandía.", reality: "El Corán afirma que Dios «expande» los cielos — confirmado por Hubble en 1929.",
          body: ["«Y el cielo lo hemos construido con poder, y ciertamente lo estamos expandiendo». Este versículo describe la expansión cósmica milenios antes de su descubrimiento."],
          citations: [QURAN.dhariyat47] },
        { myth: "Las descripciones cósmicas del Corán son mitos.", reality: "El Corán describe siete cielos en capas — coherente con la estratificación conocida hoy.",
          body: ["«Aquel que creó siete cielos superpuestos. No verás falla alguna en la creación del Misericordioso»."],
          citations: [QURAN.mulk3] },
      ],
    },
    atheism: {
      eyebrow: "RESPUESTA AL ATEÍSMO", title: "Razón, no ciega fe",
      intro: "El Islam responde a las mayores objeciones ateas con lógica, evidencia y llamados a la razón — no con dogma ciego.",
      meta: { title: "Respuesta al ateísmo — Razón e Islam | Al-Fitrah", description: "Los grandes argumentos ateos respondidos desde la razón y el Corán." },
      blocks: [
        { myth: "No hay evidencia de Dios.", reality: "El universo comenzó — todo lo que comienza tiene causa. Esa Causa debe ser eterna, poderosa y consciente: Dios.",
          body: ["El Corán pregunta: «¿O fueron creados de la nada, o son ellos mismos los creadores?» — un desafío racional imposible de responder sin admitir un Creador."],
          citations: [QURAN.tur35] },
        { myth: "El mal en el mundo refuta a Dios.", reality: "El mal es la ausencia del bien y prueba nuestro libre albedrío. La vida es un examen, no un fin.",
          body: ["Sin libre albedrío no habría bien real. El sufrimiento adquiere sentido cuando esta vida es preparación para la vida eterna."] },
        { myth: "La ciencia hace innecesaria a la religión.", reality: "La ciencia explica el «cómo», no el «por qué». Muchos científicos musulmanes fundaron ciencias enteras creyendo en Dios.",
          body: ["Al-Khwarizmi, Ibn Sina, Ibn al-Haytham: pioneros de matemática, medicina y óptica. Su fe alimentó su rigor, no lo contradijo."] },
      ],
    },
  },
  fr: {
    women: {
      eyebrow: "LA FEMME EN ISLAM", title: "Dignité, pas oppression",
      intro: "Peu de sujets sont autant déformés que la femme en Islam. Voici les plus grandes affirmations — répondues par le Coran, l'exemple du Prophète ﷺ et l'histoire honnête.",
      meta: { title: "La femme en Islam — Droits et dignité | Al-Fitrah", description: "Hijab, héritage, mariage, violence : les quatre grandes questions sur la femme en Islam, avec sources." },
      blocks: [
        { myth: "L'Islam opprime la femme et la considère inférieure à l'homme.", reality: "L'Islam a accordé aux femmes des droits de propriété, d'héritage, d'éducation et de consentement 1400 ans avant l'Occident.",
          body: ["La femme en Islam garde son nom, ses biens et son héritage — l'époux n'y a aucun droit. Le Prophète ﷺ a dit : « Les meilleurs d'entre vous sont ceux qui sont les meilleurs envers leurs épouses »."],
          citations: [QURAN.nisa19, HADITH_WIVES] },
        { myth: "Le hijab est une oppression imposée à la femme.", reality: "Le hijab est un acte personnel d'adoration et de dignité, non un vêtement de honte — porté par choix, non par force.",
          body: ["Le Coran parle aux hommes ET aux femmes de pudeur (24:30 s'adresse d'abord aux hommes). Des millions de musulmanes en Occident choisissent librement le hijab, souvent contre la pression sociale."] },
        { myth: "L'héritage de la femme vaut la moitié de celui de l'homme — preuve d'inégalité.", reality: "La demi-part concerne des cas où l'homme a toute la charge financière d'elle — elle garde sa part comme pur bénéfice.",
          body: ["Un frère hérite le double d'une sœur, mais doit dépenser pour son épouse, ses enfants, ses sœurs et sa mère ; elle ne dépense pour personne. Sur 30+ cas d'héritage, la femme hérite souvent autant ou plus."],
          citations: [QURAN.nisa11] },
      ],
    },
    jihad: {
      eyebrow: "JIHAD", title: "Effort, pas terreur",
      intro: "« Jihad » signifie s'efforcer — d'abord contre son propre ego. Le jihad militaire suit des règles strictes qui interdisent de tuer civils, femmes, enfants et même arbres.",
      meta: { title: "Le Jihad en Islam — Règles et réalité | Al-Fitrah", description: "Le vrai sens du jihad, ses conditions et ses règles éthiques strictes." },
      blocks: [
        { myth: "Jihad signifie guerre sainte contre les non-musulmans.", reality: "Jihad signifie « s'efforcer ». Le Prophète ﷺ a dit : « Le moujahid est celui qui lutte contre son propre ego dans l'obéissance à Dieu » (at-Tirmidhi, authentique).",
          body: ["La guerre en Islam est défensive et déclarée par une autorité légitime. Le Coran dit : « Combattez dans le sentier d'Allah ceux qui vous combattent, mais ne transgressez pas »."],
          citations: [QURAN.baqarah190] },
        { myth: "L'Islam permet de tuer des innocents.", reality: "Le Coran assimile tuer un seul innocent à tuer toute l'humanité.",
          body: ["Le Prophète ﷺ a interdit de tuer femmes, enfants, vieillards, moines et même de couper les arbres en guerre. Tout terrorisme contre civils est unanimement interdit."],
          citations: [QURAN.maidah32] },
        { myth: "Le terrorisme moderne prouve que l'Islam est violent.", reality: "Moins de 0,00009 % des musulmans sont impliqués dans le terrorisme — condamné par toutes les grandes autorités islamiques.",
          body: ["Les attentats violent des règles claires de la charia. Des groupes comme Daech sont condamnés par Al-Azhar, La Mecque et tous les conseils de savants sunnites."] },
      ],
    },
    science: {
      eyebrow: "SCIENCE ET CORAN", title: "Un Livre en avance sur son temps",
      intro: "Le Coran n'est pas un livre de science, mais il contient des affirmations sur l'univers confirmées des siècles après sa révélation.",
      meta: { title: "Science dans le Coran — Signes pour réfléchir | Al-Fitrah", description: "Embryon, expansion de l'univers, cieux et eau : signes coraniques confirmés par la science moderne." },
      blocks: [
        { myth: "Le Coran est un livre ancien sans valeur scientifique.", reality: "Le Coran décrit le Big Bang, l'origine hydrique de la vie et les étapes embryonnaires — avec une précision impossible au VIIᵉ siècle.",
          body: ["« Ceux qui ont mécru n'ont-ils pas vu que les cieux et la terre formaient une masse compacte ? Ensuite Nous les avons séparés » — 1400 ans avant la théorie du Big Bang."],
          citations: [QURAN.anbiya30] },
        { myth: "Personne au VIIᵉ siècle ne savait que l'univers s'étendait.", reality: "Le Coran affirme que Dieu « étend » les cieux — confirmé par Hubble en 1929.",
          body: ["« Le ciel, Nous l'avons construit par Notre puissance et Nous l'étendons ». Ce verset décrit l'expansion cosmique des millénaires avant sa découverte."],
          citations: [QURAN.dhariyat47] },
        { myth: "Les descriptions cosmiques du Coran sont des mythes.", reality: "Le Coran décrit sept cieux en couches — cohérent avec la stratification connue aujourd'hui.",
          body: ["« C'est Lui qui a créé sept cieux superposés. Tu ne vois aucune faille dans la création du Tout-Miséricordieux »."],
          citations: [QURAN.mulk3] },
      ],
    },
    atheism: {
      eyebrow: "RÉPONSE À L'ATHÉISME", title: "Raison, pas foi aveugle",
      intro: "L'Islam répond aux plus grandes objections athées par la logique, la preuve et l'appel à la raison — non par un dogme aveugle.",
      meta: { title: "Réponse à l'athéisme — Raison et Islam | Al-Fitrah", description: "Les grands arguments athées répondus par la raison et le Coran." },
      blocks: [
        { myth: "Il n'y a pas de preuve de Dieu.", reality: "L'univers a commencé — tout ce qui commence a une cause. Cette Cause doit être éternelle, puissante et consciente : Dieu.",
          body: ["Le Coran demande : « Ont-ils été créés à partir de rien, ou sont-ils eux-mêmes les créateurs ? » — un défi rationnel impossible à esquiver."],
          citations: [QURAN.tur35] },
        { myth: "Le mal dans le monde réfute Dieu.", reality: "Le mal est l'absence de bien et prouve notre libre arbitre. La vie est un examen, non une fin.",
          body: ["Sans libre arbitre, pas de bien réel. La souffrance prend sens quand cette vie est préparation à la vie éternelle."] },
        { myth: "La science rend la religion inutile.", reality: "La science explique le « comment », non le « pourquoi ». De grands savants musulmans ont fondé des sciences entières en croyant en Dieu.",
          body: ["Al-Khwarizmi, Ibn Sina, Ibn al-Haytham : pionniers des mathématiques, de la médecine et de l'optique. Leur foi a nourri leur rigueur."] },
      ],
    },
  },
  de: {
    women: {
      eyebrow: "DIE FRAU IM ISLAM", title: "Würde, nicht Unterdrückung",
      intro: "Wenige Themen werden so verzerrt wie die Frau im Islam. Hier die größten Behauptungen — beantwortet mit Koran, dem Vorbild des Propheten ﷺ und ehrlicher Geschichte.",
      meta: { title: "Die Frau im Islam — Rechte und Würde | Al-Fitrah", description: "Hidschab, Erbe, Ehe und Gewalt: die vier größten Fragen zur Frau im Islam, mit Quellen beantwortet." },
      blocks: [
        { myth: "Der Islam unterdrückt die Frau und stellt sie unter den Mann.", reality: "Der Islam gab Frauen Eigentums-, Erb-, Bildungs- und Einwilligungsrechte 1400 Jahre vor dem Westen.",
          body: ["Die Frau behält Namen, Vermögen und Erbe — der Ehemann hat keinen Anspruch darauf. Der Prophet ﷺ sagte: „Die Besten von euch sind die Besten zu ihren Frauen“."],
          citations: [QURAN.nisa19, HADITH_WIVES] },
        { myth: "Der Hidschab ist Unterdrückung.", reality: "Der Hidschab ist ein persönlicher Akt der Anbetung und Würde — freiwillig, nicht erzwungen.",
          body: ["Der Koran spricht Männer UND Frauen über Züchtigkeit an (24:30 zuerst die Männer). Millionen Musliminnen im Westen wählen den Hidschab frei, oft gegen sozialen Druck."] },
        { myth: "Die Frau erbt nur die Hälfte des Mannes — Beweis für Ungleichheit.", reality: "Die Hälfte gilt in Fällen, wo der Mann die volle finanzielle Verantwortung für sie trägt — sie behält ihren Anteil als reinen Gewinn.",
          body: ["Ein Bruder erbt doppelt, muss aber für Ehefrau, Kinder, Schwestern und Mutter aufkommen; sie für niemanden. In vielen Erbszenarien erbt die Frau gleich oder mehr."],
          citations: [QURAN.nisa11] },
      ],
    },
    jihad: {
      eyebrow: "DSCHIHAD", title: "Anstrengung, nicht Terror",
      intro: "„Dschihad“ heißt sich anstrengen — vor allem gegen das eigene Ego. Militärischer Dschihad hat strenge Regeln: keine Zivilisten, Frauen, Kinder, nicht einmal Bäume dürfen verletzt werden.",
      meta: { title: "Der Dschihad im Islam — Regeln und Realität | Al-Fitrah", description: "Die wahre Bedeutung des Dschihad, seine Bedingungen und strengen ethischen Regeln." },
      blocks: [
        { myth: "Dschihad bedeutet heiliger Krieg gegen Nichtmuslime.", reality: "Dschihad heißt „sich bemühen“. Der Prophet ﷺ sagte: „Der Mudschahid ist, wer gegen sein eigenes Ego im Gehorsam gegenüber Gott ankämpft“ (at-Tirmidhi, authentisch).",
          body: ["Krieg im Islam ist defensiv und wird nur von einer legitimen Autorität erklärt. Der Koran: „Kämpft auf Allahs Weg gegen jene, die euch bekämpfen, aber übertretet nicht“."],
          citations: [QURAN.baqarah190] },
        { myth: "Der Islam erlaubt das Töten Unschuldiger.", reality: "Der Koran gleicht das Töten eines Unschuldigen dem Töten der ganzen Menschheit gleich.",
          body: ["Der Prophet ﷺ verbot das Töten von Frauen, Kindern, Alten, Mönchen und sogar das Fällen von Bäumen im Krieg. Terror gegen Zivilisten ist einhellig verboten."],
          citations: [QURAN.maidah32] },
        { myth: "Moderner Terror beweist, dass der Islam gewalttätig ist.", reality: "Weniger als 0,00009 % der Muslime sind in Terror verwickelt — alle großen islamischen Autoritäten verurteilen ihn.",
          body: ["Anschläge verletzen klare Scharia-Regeln. Al-Azhar, Mekka und alle sunnitischen Gelehrtenräte verurteilen Gruppen wie IS."] },
      ],
    },
    science: {
      eyebrow: "WISSENSCHAFT & KORAN", title: "Ein Buch seiner Zeit voraus",
      intro: "Der Koran ist kein Wissenschaftsbuch, enthält aber Aussagen über das Universum, die Jahrhunderte später bestätigt wurden.",
      meta: { title: "Wissenschaft im Koran — Zeichen zum Nachdenken | Al-Fitrah", description: "Embryo, Expansion des Universums, Himmel und Wasser: Zeichen des Korans, bestätigt durch moderne Wissenschaft." },
      blocks: [
        { myth: "Der Koran ist ein altes Buch ohne wissenschaftlichen Wert.", reality: "Der Koran beschreibt den Urknall, den wässrigen Ursprung des Lebens und Embryonalphasen — mit einer im 7. Jh. unmöglichen Präzision.",
          body: ["„Sehen die Ungläubigen nicht, dass Himmel und Erde eine Einheit waren, und Wir sie trennten?“ — 1400 Jahre vor der Urknalltheorie."],
          citations: [QURAN.anbiya30] },
        { myth: "Niemand wusste im 7. Jh., dass sich das Universum ausdehnt.", reality: "Der Koran sagt, Gott „dehnt“ die Himmel aus — 1929 durch Hubble bestätigt.",
          body: ["„Und den Himmel haben Wir mit Kraft aufgebaut, und wahrlich, Wir weiten ihn aus“. Der Vers beschreibt kosmische Expansion Jahrtausende vor ihrer Entdeckung."],
          citations: [QURAN.dhariyat47] },
        { myth: "Die kosmischen Beschreibungen des Korans sind Mythen.", reality: "Der Koran beschreibt sieben Himmel in Schichten — vereinbar mit heutiger Stratifikation.",
          body: ["„Er ist es, der sieben Himmel in Schichten erschuf. Du wirst in der Schöpfung des Allerbarmers keine Ungleichmäßigkeit sehen“."],
          citations: [QURAN.mulk3] },
      ],
    },
    atheism: {
      eyebrow: "ANTWORT AN DEN ATHEISMUS", title: "Vernunft, nicht blinder Glaube",
      intro: "Der Islam beantwortet die größten atheistischen Einwände mit Logik, Beweis und Vernunftappell — nicht mit blindem Dogma.",
      meta: { title: "Antwort an den Atheismus — Vernunft und Islam | Al-Fitrah", description: "Große atheistische Argumente aus Vernunft und Koran beantwortet." },
      blocks: [
        { myth: "Es gibt keinen Beweis für Gott.", reality: "Das Universum begann — alles, was beginnt, hat eine Ursache. Diese Ursache muss ewig, mächtig und bewusst sein: Gott.",
          body: ["Der Koran fragt: „Oder wurden sie aus dem Nichts erschaffen, oder sind sie selbst die Schöpfer?“ — eine rationale Herausforderung."],
          citations: [QURAN.tur35] },
        { myth: "Das Böse in der Welt widerlegt Gott.", reality: "Das Böse ist die Abwesenheit des Guten und beweist unseren freien Willen. Das Leben ist eine Prüfung.",
          body: ["Ohne freien Willen kein wirkliches Gut. Leid gewinnt Sinn, wenn dieses Leben Vorbereitung auf das ewige ist."] },
        { myth: "Wissenschaft macht Religion überflüssig.", reality: "Wissenschaft erklärt das „Wie“, nicht das „Warum“. Große muslimische Gelehrte gründeten Wissenschaften im Glauben an Gott.",
          body: ["Al-Chwarizmi, Ibn Sina, Ibn al-Haitham: Pioniere der Mathematik, Medizin und Optik. Ihr Glaube nährte ihre Präzision."] },
      ],
    },
  },
  pt: {
    women: {
      eyebrow: "A MULHER NO ISLAM", title: "Dignidade, não opressão",
      intro: "Poucos temas são tão distorcidos quanto a mulher no Islam. Aqui as maiores afirmações — respondidas com o Alcorão, o exemplo do Profeta ﷺ e a história honesta.",
      meta: { title: "A mulher no Islam — Direitos e dignidade | Al-Fitrah", description: "Hijab, herança, casamento e violência: as quatro grandes perguntas sobre a mulher no Islam, com fontes." },
      blocks: [
        { myth: "O Islam oprime a mulher e a considera inferior ao homem.", reality: "O Islam concedeu à mulher direitos de propriedade, herança, educação e consentimento 1400 anos antes do Ocidente.",
          body: ["A mulher no Islam mantém nome, riqueza e herança — o marido não tem direito sobre eles. O Profeta ﷺ disse: «Os melhores de vós são os melhores para com suas esposas»."],
          citations: [QURAN.nisa19, HADITH_WIVES] },
        { myth: "O hijab é opressão imposta à mulher.", reality: "O hijab é ato pessoal de adoração e dignidade — usado por escolha, não à força.",
          body: ["O Alcorão fala a homens E mulheres sobre modéstia (24:30 dirige-se primeiro aos homens). Milhões de muçulmanas no Ocidente escolhem o hijab, muitas vezes contra pressão social."] },
        { myth: "A herança da mulher é metade da do homem — prova de desigualdade.", reality: "A metade aplica-se onde o homem tem plena responsabilidade financeira por ela — ela guarda sua parte como lucro puro.",
          body: ["Um irmão herda o dobro da irmã, mas deve sustentar esposa, filhos, irmãs e mãe; ela não gasta com ninguém. Em muitos dos 30+ cenários, a mulher herda igual ou mais."],
          citations: [QURAN.nisa11] },
      ],
    },
    jihad: {
      eyebrow: "JIHAD", title: "Esforço, não terror",
      intro: "«Jihad» significa esforçar-se — sobretudo contra o próprio ego. O jihad militar tem regras estritas que proíbem matar civis, mulheres, crianças e até árvores.",
      meta: { title: "O Jihad no Islam — Regras e realidade | Al-Fitrah", description: "O verdadeiro sentido do jihad, suas condições e regras éticas rigorosas." },
      blocks: [
        { myth: "Jihad significa guerra santa contra não muçulmanos.", reality: "Jihad significa «esforçar-se». O Profeta ﷺ disse: «O mujahid é quem luta contra o próprio ego em obediência a Deus» (at-Tirmidhi, autêntico).",
          body: ["A guerra no Islam é defensiva e declarada por autoridade legítima. O Alcorão: «Combatei no caminho de Deus os que vos combatem, mas não excedais»."],
          citations: [QURAN.baqarah190] },
        { myth: "O Islam permite matar inocentes.", reality: "O Alcorão iguala matar um inocente a matar toda a humanidade.",
          body: ["O Profeta ﷺ proibiu matar mulheres, crianças, idosos, monges e até cortar árvores na guerra. Todo terrorismo contra civis é unanimemente proibido."],
          citations: [QURAN.maidah32] },
        { myth: "O terrorismo moderno prova que o Islam é violento.", reality: "Menos de 0,00009% dos muçulmanos estão envolvidos em terrorismo — todas as grandes autoridades islâmicas o condenam.",
          body: ["Atentados violam regras claras da xaria. Al-Azhar, Meca e todos os conselhos sunitas condenam grupos como o ISIS."] },
      ],
    },
    science: {
      eyebrow: "CIÊNCIA E ALCORÃO", title: "Um Livro à frente do seu tempo",
      intro: "O Alcorão não é livro de ciência, mas contém afirmações sobre o universo confirmadas séculos após sua revelação.",
      meta: { title: "Ciência no Alcorão — Sinais para refletir | Al-Fitrah", description: "Embrião, expansão do universo, céus e água: sinais do Alcorão confirmados pela ciência moderna." },
      blocks: [
        { myth: "O Alcorão é um livro antigo sem valor científico.", reality: "O Alcorão descreve o Big Bang, a origem aquática da vida e as etapas embrionárias — com precisão impossível no séc. VII.",
          body: ["«Os que descreem não veem que os céus e a terra eram uma massa única, e Nós os separamos?» — 1400 anos antes da teoria do Big Bang."],
          citations: [QURAN.anbiya30] },
        { myth: "Ninguém sabia no séc. VII que o universo se expandia.", reality: "O Alcorão afirma que Deus «expande» os céus — confirmado por Hubble em 1929.",
          body: ["«E o céu, Nós o construímos com poder, e certamente o estamos expandindo». O versículo descreve a expansão cósmica milênios antes de sua descoberta."],
          citations: [QURAN.dhariyat47] },
        { myth: "As descrições cósmicas do Alcorão são mitos.", reality: "O Alcorão descreve sete céus em camadas — coerente com a estratificação conhecida hoje.",
          body: ["«Aquele que criou sete céus superpostos. Não verás falha alguma na criação do Misericordioso»."],
          citations: [QURAN.mulk3] },
      ],
    },
    atheism: {
      eyebrow: "RESPOSTA AO ATEÍSMO", title: "Razão, não fé cega",
      intro: "O Islam responde às maiores objeções ateias com lógica, evidência e apelo à razão — não com dogma cego.",
      meta: { title: "Resposta ao ateísmo — Razão e Islam | Al-Fitrah", description: "Os grandes argumentos ateus respondidos pela razão e pelo Alcorão." },
      blocks: [
        { myth: "Não há evidência de Deus.", reality: "O universo começou — tudo o que começa tem causa. Essa Causa deve ser eterna, poderosa e consciente: Deus.",
          body: ["O Alcorão pergunta: «Ou foram criados do nada, ou eles mesmos são os criadores?» — um desafio racional inescapável."],
          citations: [QURAN.tur35] },
        { myth: "O mal no mundo refuta Deus.", reality: "O mal é ausência do bem e prova nosso livre-arbítrio. A vida é exame, não fim.",
          body: ["Sem livre-arbítrio não há bem real. O sofrimento ganha sentido quando esta vida é preparação para a eterna."] },
        { myth: "A ciência torna a religião desnecessária.", reality: "A ciência explica o «como», não o «porquê». Grandes sábios muçulmanos fundaram ciências crendo em Deus.",
          body: ["Al-Khwarizmi, Ibn Sina, Ibn al-Haytham: pioneiros da matemática, medicina e óptica. A fé alimentou seu rigor."] },
      ],
    },
  },
  ru: {
    women: {
      eyebrow: "ЖЕНЩИНА В ИСЛАМЕ", title: "Достоинство, а не угнетение",
      intro: "Мало какие темы искажены так, как женщина в Исламе. Вот главные утверждения — с ответами из Корана, Сунны и честной истории.",
      meta: { title: "Женщина в Исламе — Права и достоинство | Al-Fitrah", description: "Хиджаб, наследство, брак и насилие: четыре главных вопроса о женщине в Исламе, с источниками." },
      blocks: [
        { myth: "Ислам угнетает женщину и считает её ниже мужчины.", reality: "Ислам дал женщине права собственности, наследства, образования и согласия за 1400 лет до Запада.",
          body: ["Женщина в Исламе сохраняет имя, богатство и наследство — муж не имеет на них прав. Пророк ﷺ сказал: «Лучшие из вас — лучшие для своих жён»."],
          citations: [QURAN.nisa19, HADITH_WIVES] },
        { myth: "Хиджаб — угнетение, навязанное женщине.", reality: "Хиджаб — личный акт поклонения и достоинства, носимый по выбору, а не по принуждению.",
          body: ["Коран обращается о скромности к мужчинам И женщинам (24:30 сначала к мужчинам). Миллионы мусульманок на Западе выбирают хиджаб добровольно, часто вопреки давлению."] },
        { myth: "Женщина наследует половину мужской доли — доказательство неравенства.", reality: "Половина применяется там, где мужчина полностью содержит её финансово — её доля остаётся чистой прибылью.",
          body: ["Брат наследует вдвое больше сестры, но обязан содержать жену, детей, сестёр и мать; она — никого. Из 30+ сценариев наследства во многих женщина получает столько же или больше."],
          citations: [QURAN.nisa11] },
      ],
    },
    jihad: {
      eyebrow: "ДЖИХАД", title: "Усердие, а не террор",
      intro: "«Джихад» означает усердствовать — прежде всего против собственного эго. Военный джихад имеет строгие правила: нельзя убивать мирных, женщин, детей и даже рубить деревья.",
      meta: { title: "Джихад в Исламе — Правила и реальность | Al-Fitrah", description: "Истинное значение джихада, его условия и строгие этические нормы." },
      blocks: [
        { myth: "Джихад — священная война против немусульман.", reality: "Джихад означает «стараться». Пророк ﷺ сказал: «Муджахид — тот, кто борется со своим эго, повинуясь Богу» (ат-Тирмизи, достоверный хадис).",
          body: ["Война в Исламе — оборонительная и объявляется законной властью. Коран: «Сражайтесь на пути Аллаха с теми, кто сражается с вами, но не переступайте границ»."],
          citations: [QURAN.baqarah190] },
        { myth: "Ислам разрешает убивать невинных.", reality: "Коран приравнивает убийство одного невинного к убийству всего человечества.",
          body: ["Пророк ﷺ запретил убивать женщин, детей, стариков, монахов и даже рубить деревья на войне. Терроризм против мирных единогласно запрещён."],
          citations: [QURAN.maidah32] },
        { myth: "Современный терроризм доказывает, что Ислам жесток.", reality: "Менее 0,00009% мусульман причастны к терроризму — все крупные исламские авторитеты его осуждают.",
          body: ["Теракты нарушают ясные нормы шариата. Аль-Азхар, Мекка и все советы суннитских учёных осуждают ИГИЛ и подобные группы."] },
      ],
    },
    science: {
      eyebrow: "НАУКА И КОРАН", title: "Книга, опередившая время",
      intro: "Коран — не учебник науки, но содержит утверждения о вселенной, подтверждённые века спустя после откровения.",
      meta: { title: "Наука в Коране — Знамения для размышления | Al-Fitrah", description: "Эмбрион, расширение вселенной, небеса и вода: знамения Корана, подтверждённые современной наукой." },
      blocks: [
        { myth: "Коран — древняя книга без научной ценности.", reality: "Коран описывает Большой взрыв, водное происхождение жизни и стадии эмбриона — с невозможной для 7 века точностью.",
          body: ["«Разве неверующие не видели, что небеса и земля были единым целым, и Мы разделили их?» — за 1400 лет до теории Большого взрыва."],
          citations: [QURAN.anbiya30] },
        { myth: "В 7 веке никто не знал, что вселенная расширяется.", reality: "Коран утверждает, что Аллах «расширяет» небеса — подтверждено Хабблом в 1929 году.",
          body: ["«Мы воздвигли небо мощью, и Мы его расширяем». Стих описывает космическое расширение за тысячелетия до открытия."],
          citations: [QURAN.dhariyat47] },
        { myth: "Космические описания Корана — мифы.", reality: "Коран описывает семь небес слоями — согласуется с известной сегодня стратификацией.",
          body: ["«Он создал семь небес слоями. Ты не увидишь недостатка в творении Милостивого»."],
          citations: [QURAN.mulk3] },
      ],
    },
    atheism: {
      eyebrow: "ОТВЕТ АТЕИЗМУ", title: "Разум, а не слепая вера",
      intro: "Ислам отвечает на главные возражения атеистов логикой, доказательством и призывом к разуму — а не слепой догмой.",
      meta: { title: "Ответ атеизму — Разум и Ислам | Al-Fitrah", description: "Главные аргументы атеистов, отвеченные разумом и Кораном." },
      blocks: [
        { myth: "Нет доказательств Бога.", reality: "Вселенная имела начало — всё начинающееся имеет причину. Эта Причина должна быть вечной, могущественной и сознающей: Бог.",
          body: ["Коран спрашивает: «Или они сотворены из ничего? Или они сами творцы?» — рациональный вызов, от которого нельзя уйти."],
          citations: [QURAN.tur35] },
        { myth: "Зло в мире опровергает Бога.", reality: "Зло — отсутствие добра и доказательство нашей свободы воли. Жизнь — испытание, а не конец.",
          body: ["Без свободы воли нет реального добра. Страдания обретают смысл, когда эта жизнь — подготовка к вечной."] },
        { myth: "Наука делает религию излишней.", reality: "Наука объясняет «как», а не «почему». Великие мусульманские учёные основали целые науки, веря в Бога.",
          body: ["Аль-Хорезми, Ибн Сина, Ибн аль-Хайсам — пионеры математики, медицины и оптики. Их вера питала их точность."] },
      ],
    },
  },
  hi: {
    women: {
      eyebrow: "इस्लाम में महिला", title: "गरिमा, दमन नहीं",
      intro: "इस्लाम में महिला जितना विकृत विषय शायद ही कोई हो। यहाँ बड़े दावों के उत्तर कुरआन, पैग़म्बर ﷺ के आदर्श और सच्चे इतिहास से।",
      meta: { title: "इस्लाम में महिला — अधिकार और गरिमा | Al-Fitrah", description: "हिजाब, विरासत, विवाह और हिंसा: महिला पर चार सबसे बड़े प्रश्न, स्रोतों सहित।" },
      blocks: [
        { myth: "इस्लाम महिला को दबाता है और पुरुष से निम्न मानता है।", reality: "इस्लाम ने महिला को संपत्ति, विरासत, शिक्षा और सहमति के अधिकार पश्चिम से 1400 वर्ष पहले दिए।",
          body: ["इस्लाम में महिला अपना नाम, धन और विरासत रखती है — पति का कोई अधिकार नहीं। पैग़म्बर ﷺ ने कहा: 'तुम में सबसे अच्छे वे हैं जो अपनी पत्नियों के साथ सबसे अच्छे हैं'।"],
          citations: [QURAN.nisa19, HADITH_WIVES] },
        { myth: "हिजाब महिला पर थोपा गया दमन है।", reality: "हिजाब गरिमा और उपासना का व्यक्तिगत कार्य है — चयन से, बल से नहीं।",
          body: ["कुरआन शालीनता की बात पुरुषों और स्त्रियों दोनों से करता है (24:30 पहले पुरुषों से)। पश्चिम में लाखों मुस्लिम महिलाएँ सामाजिक दबाव के विरुद्ध स्वेच्छा से हिजाब चुनती हैं।"] },
        { myth: "महिला की विरासत पुरुष की आधी है — असमानता का प्रमाण।", reality: "आधा हिस्सा उन मामलों में लागू होता है जहाँ पुरुष उसकी पूरी वित्तीय जिम्मेदारी उठाता है — उसका हिस्सा शुद्ध लाभ है।",
          body: ["भाई बहन का दुगुना पाता है, पर उसे पत्नी, बच्चों, बहनों और माँ पर खर्च करना है; उसे किसी पर नहीं। 30+ परिदृश्यों में महिला बराबर या अधिक भी पाती है।"],
          citations: [QURAN.nisa11] },
      ],
    },
    jihad: {
      eyebrow: "जिहाद", title: "प्रयास, आतंक नहीं",
      intro: "'जिहाद' का अर्थ है प्रयास — मुख्यतः अपने अहंकार के विरुद्ध। सैन्य जिहाद के कठोर नियम हैं: नागरिकों, महिलाओं, बच्चों और पेड़ों तक को हानि पहुँचाना वर्जित है।",
      meta: { title: "इस्लाम में जिहाद — नियम और वास्तविकता | Al-Fitrah", description: "जिहाद का सच्चा अर्थ, उसकी शर्तें और कठोर नैतिक नियम।" },
      blocks: [
        { myth: "जिहाद का मतलब गैर-मुस्लिमों पर पवित्र युद्ध है।", reality: "जिहाद का अर्थ है 'प्रयास करना'। पैग़म्बर ﷺ ने फ़रमाया: 'मुजाहिद वह है जो अल्लाह की आज्ञा में अपने नफ़्स (अहंकार) से संघर्ष करे' (तिर्मिज़ी, सहीह)।",
          body: ["इस्लाम में युद्ध रक्षात्मक है और वैध अधिकारी ही घोषित करता है। कुरआन: 'अल्लाह की राह में उनसे लड़ो जो तुमसे लड़ें, पर सीमा मत लांघो'।"],
          citations: [QURAN.baqarah190] },
        { myth: "इस्लाम निर्दोषों की हत्या की अनुमति देता है।", reality: "कुरआन एक निर्दोष की हत्या को समस्त मानवता की हत्या के बराबर मानता है।",
          body: ["पैग़म्बर ﷺ ने युद्ध में महिलाओं, बच्चों, वृद्धों, संन्यासियों को मारना और पेड़ काटना तक वर्जित किया। नागरिकों पर आतंक सर्वसम्मति से हराम है।"],
          citations: [QURAN.maidah32] },
        { myth: "आधुनिक आतंक साबित करता है कि इस्लाम हिंसक है।", reality: "0.00009% से भी कम मुस्लिम आतंक में शामिल हैं — सभी बड़ी इस्लामी संस्थाएँ इसकी निंदा करती हैं।",
          body: ["हमले शरीयत के स्पष्ट नियमों का उल्लंघन हैं। अल-अज़हर, मक्का और सभी सुन्नी विद्वान परिषदें आईएसआईएस जैसे समूहों की निंदा करती हैं।"] },
      ],
    },
    science: {
      eyebrow: "विज्ञान और कुरआन", title: "समय से आगे की पुस्तक",
      intro: "कुरआन विज्ञान की पुस्तक नहीं, पर उसमें ब्रह्मांड के विषय में ऐसे कथन हैं जिनकी पुष्टि सदियों बाद हुई।",
      meta: { title: "कुरआन में विज्ञान — चिंतन के संकेत | Al-Fitrah", description: "भ्रूण, ब्रह्मांड का विस्तार, आकाश और जल: आधुनिक विज्ञान द्वारा पुष्ट कुरआनी संकेत।" },
      blocks: [
        { myth: "कुरआन एक पुरानी किताब है, वैज्ञानिक मूल्य नहीं।", reality: "कुरआन बिग बैंग, जीवन की जलीय उत्पत्ति और भ्रूण अवस्थाओं का ऐसा विवरण देता है जो 7वीं सदी में असंभव था।",
          body: ["'क्या इनकारी नहीं देखते कि आकाश और पृथ्वी मिले हुए थे, और हमने उन्हें अलग किया?' — बिग बैंग सिद्धांत से 1400 वर्ष पूर्व।"],
          citations: [QURAN.anbiya30] },
        { myth: "7वीं सदी में कोई नहीं जानता था कि ब्रह्मांड फैल रहा है।", reality: "कुरआन कहता है कि अल्लाह आकाशों को 'फैला' रहा है — 1929 में हबल ने पुष्टि की।",
          body: ["'और आकाश को हमने शक्ति से बनाया, और निश्चय ही हम उसे विस्तार दे रहे हैं'। यह आयत खोज से हज़ारों वर्ष पहले ब्रह्मांडीय विस्तार का वर्णन करती है।"],
          citations: [QURAN.dhariyat47] },
        { myth: "कुरआन के ब्रह्मांडीय वर्णन मिथक हैं।", reality: "कुरआन सात आकाशों को परतों में वर्णित करता है — आज ज्ञात स्तरीकरण से मेल खाता है।",
          body: ["'जिसने सात आकाश परतों में बनाए। तू रहमान की रचना में कोई कमी न पाएगा'।"],
          citations: [QURAN.mulk3] },
      ],
    },
    atheism: {
      eyebrow: "नास्तिकता का उत्तर", title: "बुद्धि, अंधविश्वास नहीं",
      intro: "इस्लाम नास्तिकों की सबसे बड़ी आपत्तियों का उत्तर तर्क, प्रमाण और बुद्धि से देता है — अंधे विश्वास से नहीं।",
      meta: { title: "नास्तिकता का उत्तर — बुद्धि और इस्लाम | Al-Fitrah", description: "नास्तिक तर्कों का उत्तर बुद्धि और कुरआन से।" },
      blocks: [
        { myth: "ईश्वर का कोई प्रमाण नहीं।", reality: "ब्रह्मांड का आरंभ हुआ — जो आरंभ होता है उसका कारण होता है। यह कारण शाश्वत, शक्तिशाली और चेतन होना चाहिए: ईश्वर।",
          body: ["कुरआन पूछता है: 'क्या वे शून्य से बनाए गए, या स्वयं सृष्टिकर्ता हैं?' — एक तर्कसंगत चुनौती।"],
          citations: [QURAN.tur35] },
        { myth: "संसार में बुराई ईश्वर को नकारती है।", reality: "बुराई अच्छाई की अनुपस्थिति है और हमारी स्वतंत्र इच्छा का प्रमाण है। जीवन परीक्षा है, अंत नहीं।",
          body: ["बिना स्वतंत्र इच्छा के वास्तविक भलाई नहीं। दुख अर्थ पाता है जब यह जीवन अनंत जीवन की तैयारी है।"] },
        { myth: "विज्ञान ने धर्म को अनावश्यक बनाया।", reality: "विज्ञान 'कैसे' समझाता है, 'क्यों' नहीं। बड़े मुस्लिम विद्वानों ने ईश्वर पर विश्वास रखते हुए विज्ञान की नींव रखी।",
          body: ["अल-ख़्वारिज़्मी, इब्न सीना, इब्न अल-हैथम: गणित, चिकित्सा और प्रकाशिकी के अग्रदूत। उनकी आस्था ने उनकी सटीकता को पोषित किया।"] },
      ],
    },
  },
  zh: {
    women: {
      eyebrow: "伊斯兰中的女性", title: "尊严，而非压迫",
      intro: "很少有话题像伊斯兰中的女性一样被严重歪曲。以下用《古兰经》、先知ﷺ的榜样和真实历史回应最大的指控。",
      meta: { title: "伊斯兰中的女性 — 权利与尊严 | Al-Fitrah", description: "头巾、遗产、婚姻和暴力：关于伊斯兰女性的四大问题，附来源。" },
      blocks: [
        { myth: "伊斯兰压迫女性，视其低于男性。", reality: "伊斯兰给予女性财产、继承、教育与同意的权利，比西方早1400年。",
          body: ["穆斯林女性保留自己的姓名、财产和遗产——丈夫无权占有。先知ﷺ说：「你们中最好的，是对妻子最好的人」。"],
          citations: [QURAN.nisa19, HADITH_WIVES] },
        { myth: "头巾是强加于女性的压迫。", reality: "头巾是个人的敬拜与尊严之举——出于选择，非被迫。",
          body: ["《古兰经》向男性和女性都谈及端庄（24:30先对男性）。西方数百万穆斯林女性在社会压力下依然自愿选择头巾。"] },
        { myth: "女性继承是男性的一半——不平等的证明。", reality: "一半份额仅适用于男性对她承担全部经济责任的情形——她所得完全归自己。",
          body: ["兄弟继承双倍，但须供养妻子、儿女、姐妹和母亲；女性无需供养任何人。30多种继承情形中，很多女性继承相等或更多。"],
          citations: [QURAN.nisa11] },
      ],
    },
    jihad: {
      eyebrow: "吉哈德", title: "奋斗，而非恐怖",
      intro: "「吉哈德」意为奋斗——主要是对抗自我。军事吉哈德有严格规则：禁止杀害平民、妇女、儿童，甚至禁止砍伐树木。",
      meta: { title: "伊斯兰中的吉哈德 — 规则与现实 | Al-Fitrah", description: "吉哈德的真意、条件与严格伦理规范。" },
      blocks: [
        { myth: "吉哈德意味着对非穆斯林的圣战。", reality: "吉哈德意为「努力」。先知ﷺ说：「真正的奋斗者，是为顺从真主而与自我奋斗的人」(提尔米基辑录，健全)。",
          body: ["伊斯兰的战争是防御性的，须由合法权威宣布。《古兰经》：「你们当为主道抵抗攻击你们的人，你们不要过分」。"],
          citations: [QURAN.baqarah190] },
        { myth: "伊斯兰允许杀害无辜。", reality: "《古兰经》将杀害一个无辜者等同于杀害全人类。",
          body: ["先知ﷺ在战争中禁止杀害妇女、儿童、老人、僧侣，甚至禁止砍树。针对平民的恐怖行为被一致禁止。"],
          citations: [QURAN.maidah32] },
        { myth: "现代恐怖主义证明伊斯兰暴力。", reality: "不到0.00009%的穆斯林参与恐怖活动——所有主要伊斯兰权威都予以谴责。",
          body: ["袭击违反明确的教法规则。艾资哈尔、麦加及所有逊尼学者理事会均谴责ISIS等组织。"] },
      ],
    },
    science: {
      eyebrow: "科学与古兰经", title: "超越时代的一本经典",
      intro: "《古兰经》并非科学书，却包含关于宇宙的陈述，几百年后才被证实。",
      meta: { title: "《古兰经》中的科学 — 供思考的迹象 | Al-Fitrah", description: "胚胎、宇宙膨胀、诸天与水：现代科学证实的古兰迹象。" },
      blocks: [
        { myth: "《古兰经》是没有科学价值的古书。", reality: "《古兰经》描述了大爆炸、生命源于水与胚胎发展阶段——精确度在7世纪不可能。",
          body: ["「不信者难道没有看到天地原是浑然一体的，然后我把它们分开吗？」——比大爆炸理论早1400年。"],
          citations: [QURAN.anbiya30] },
        { myth: "7世纪没人知道宇宙在膨胀。", reality: "《古兰经》说真主在「扩展」诸天——哈勃于1929年证实。",
          body: ["「天，我以大能建造它，我确是在扩展它」。此节远早于宇宙膨胀的发现。"],
          citations: [QURAN.dhariyat47] },
        { myth: "《古兰经》的宇宙描述是神话。", reality: "《古兰经》描述七层天——与今日已知的层次结构相符。",
          body: ["「他创造了七层天。你在至仁主的创造中，看不出丝毫参差」。"],
          citations: [QURAN.mulk3] },
      ],
    },
    atheism: {
      eyebrow: "回应无神论", title: "理性，而非盲信",
      intro: "伊斯兰以逻辑、证据和理性回应无神论的最大异议——而非盲目教条。",
      meta: { title: "回应无神论 — 理性与伊斯兰 | Al-Fitrah", description: "以理性和《古兰经》回应主要的无神论论点。" },
      blocks: [
        { myth: "没有神存在的证据。", reality: "宇宙有开端——凡有开端者必有原因。此原因必是永恒、全能、有意识的：真主。",
          body: ["《古兰经》问：「他们是从无而被创造的呢？还是他们自己是创造者呢？」——理性无法回避的挑战。"],
          citations: [QURAN.tur35] },
        { myth: "世上的恶反驳了神。", reality: "恶是善的缺席，也证明我们有自由意志。今世是考验，不是终点。",
          body: ["没有自由意志就没有真实的善。若今生是永生的准备，苦难便有意义。"] },
        { myth: "科学使宗教多余。", reality: "科学解释「如何」，而非「为何」。众多伟大的穆斯林学者在信仰真主的同时创立了众多科学。",
          body: ["花剌子米、伊本·西那、伊本·海赛姆：数学、医学与光学的先驱。信仰滋养了他们的严谨。"] },
      ],
    },
  },
  ja: {
    women: {
      eyebrow: "イスラームにおける女性", title: "尊厳であり、抑圧ではない",
      intro: "イスラームにおける女性ほど誤解されている話題は少ない。ここでは主要な主張に、クルアーン・預言者ﷺの模範・誠実な歴史で答える。",
      meta: { title: "イスラームにおける女性 — 権利と尊厳 | Al-Fitrah", description: "ヒジャブ、相続、結婚、暴力：イスラームの女性に関する4つの大きな問いに出典付きで答える。" },
      blocks: [
        { myth: "イスラームは女性を抑圧し、男性より劣ると見なす。", reality: "イスラームは女性に財産・相続・教育・同意の権利を、西洋より1400年早く与えた。",
          body: ["ムスリム女性は自分の名・財産・相続を保持する——夫に権利はない。預言者ﷺは「あなた方の中で最良なのは妻に最も良い者だ」と述べた。"],
          citations: [QURAN.nisa19, HADITH_WIVES] },
        { myth: "ヒジャブは女性への抑圧である。", reality: "ヒジャブは礼拝と尊厳の個人的行為——強制ではなく選択。",
          body: ["クルアーンは慎み深さを男女双方に説く（24:30はまず男性へ）。西洋の数百万人のムスリム女性は社会的圧力に反しても自らヒジャブを選ぶ。"] },
        { myth: "女性の相続は男性の半分——不平等の証拠。", reality: "半分は男性が彼女への完全な経済的責任を負う場合にのみ適用——彼女の分は純利益として保持される。",
          body: ["兄は妹の二倍を相続するが、妻・子・姉妹・母を扶養する義務がある；彼女には誰への扶養義務もない。30以上の相続シナリオの多くで女性は同等以上を得る。"],
          citations: [QURAN.nisa11] },
      ],
    },
    jihad: {
      eyebrow: "ジハード", title: "努力であり、テロではない",
      intro: "「ジハード」は努力を意味する——まず自我との闘い。軍事的ジハードには厳格な規則があり、市民・女性・子ども、さらには樹木を害することも禁じられる。",
      meta: { title: "イスラームのジハード — 規則と現実 | Al-Fitrah", description: "ジハードの真の意味、条件、厳格な倫理規則。" },
      blocks: [
        { myth: "ジハードは非ムスリムへの聖戦を意味する。", reality: "ジハードは「努力する」の意。預言者ﷺは「ムジャーヒドとは、神への服従のために自我と闘う者である」と言われた(ティルミズィー、真正)。",
          body: ["イスラームの戦争は防衛的で、正当な権威のみが宣言できる。クルアーン：「あなた方に戦いを挑む者と主の道で戦え、しかし度を越すな」。"],
          citations: [QURAN.baqarah190] },
        { myth: "イスラームは無辜の殺害を許す。", reality: "クルアーンは一人の無辜の殺害を全人類の殺害と等しいとする。",
          body: ["預言者ﷺは戦争で女性・子ども・老人・修道士を殺すこと、さらに樹木を切ることさえ禁じた。市民へのテロは全会一致で禁じられる。"],
          citations: [QURAN.maidah32] },
        { myth: "現代のテロはイスラームが暴力的であることを証明する。", reality: "テロに関与するムスリムは0.00009%未満——主要なイスラーム権威はすべて非難する。",
          body: ["攻撃はシャリーアの明確な規則に反する。アズハル・メッカ、すべてのスンナ派学者会議がISISのような集団を非難している。"] },
      ],
    },
    science: {
      eyebrow: "科学とクルアーン", title: "時代を先取りした書",
      intro: "クルアーンは科学書ではないが、啓示から何世紀も後に確認された宇宙に関する記述を含む。",
      meta: { title: "クルアーンの中の科学 — 熟考のための徴 | Al-Fitrah", description: "胚、宇宙の膨張、諸天と水：現代科学が確認したクルアーンの徴。" },
      blocks: [
        { myth: "クルアーンは科学的価値のない古い書物だ。", reality: "クルアーンはビッグバン、生命の水的起源、胚の段階を——7世紀には不可能な精度で描写する。",
          body: ["「不信者たちは、天と地が一つの塊であったのを、われが分離したのを見ないのか」——ビッグバン理論より1400年早い。"],
          citations: [QURAN.anbiya30] },
        { myth: "7世紀には宇宙が膨張しているとは誰も知らなかった。", reality: "クルアーンはアッラーが天を「拡げている」と述べる——1929年ハッブルが確認。",
          body: ["「天は、われが力で建て、われは確かにそれを拡げている」。この節は発見の何千年も前に宇宙の膨張を描く。"],
          citations: [QURAN.dhariyat47] },
        { myth: "クルアーンの宇宙描写は神話である。", reality: "クルアーンは七つの天を層として描く——今日知られる成層と整合する。",
          body: ["「かれは七つの天を層になして創られた。慈悲あまねきお方の創造に何の欠陥も見ないだろう」。"],
          citations: [QURAN.mulk3] },
      ],
    },
    atheism: {
      eyebrow: "無神論への回答", title: "理性であり、盲信ではない",
      intro: "イスラームは無神論の主要な反論に、論理と証拠と理性への呼びかけで応じる——盲目的な教義ではなく。",
      meta: { title: "無神論への回答 — 理性とイスラーム | Al-Fitrah", description: "主要な無神論の議論に、理性とクルアーンから答える。" },
      blocks: [
        { myth: "神の証拠はない。", reality: "宇宙には始まりがある——始まるものには原因がある。その原因は永遠・全能・意識ある存在でなければならない：神。",
          body: ["クルアーンは問う：「彼らは無から創られたのか、それとも自分自身の創造者なのか」——理性で避けられない挑戦。"],
          citations: [QURAN.tur35] },
        { myth: "世の悪は神を否定する。", reality: "悪は善の不在であり、我々の自由意志の証拠。人生は試練であり終わりではない。",
          body: ["自由意志なしに真の善はない。この世が永遠の生の準備であるとき、苦しみは意味を持つ。"] },
        { myth: "科学は宗教を不要にした。", reality: "科学は「どのように」を説明するが「なぜ」は説明しない。多くの偉大なムスリム学者は神を信じつつ諸学問を築いた。",
          body: ["フワーリズミー、イブン・スィーナー、イブン・アル＝ハイサム：数学・医学・光学の先駆者。信仰が彼らの厳密さを養った。"] },
      ],
    },
  },
};

export function getDeepContent(lang: DeepLang, topic: DeepTopic): TopicContent {
  if (lang === "az" || lang === "tr" || lang === "id" || lang === "ur") return ADDITIONAL_DEEP_CONTENT[lang][topic];
  const map = CONTENT[lang];
  if (topic === "women-in-islam") return map.women;
  if (topic === "jihad") return map.jihad;
  if (topic === "science-quran") return map.science;
  return map.atheism;
}

// Silence unused helper (kept for future symmetrical builds)
void build;
