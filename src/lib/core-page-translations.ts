import type { TranslationTrust } from "./page-translations";
import { EXTRA_PAGE_TRANSLATIONS } from "./core-page-translations-extra";
import { DAWAH_PAGE_TRANSLATIONS } from "./dawah-page-translations";
import { PATIENCE_FASTING_TRANSLATIONS } from "./patience-fasting-translations";
import { BATTLES_GHURBA_TRANSLATIONS } from "./battles-ghurba-translations";
import { WORLD_DAWAH_TRANSLATIONS } from "./world-dawah-translations";
import { WORLD_GUIDANCE_TRANSLATIONS } from "./world-guidance-translations";
import { OUTREACH_DAWAH_TRANSLATIONS } from "./outreach-dawah-translations";
import { OUTREACH_GUIDANCE_TRANSLATIONS } from "./outreach-guidance-translations";
import { ARABIC_GUIDANCE_TRANSLATIONS } from "./arabic-guidance-translations";

export type CorePageTranslation = {
  slug: string;
  locale: "ar" | "en" | "fr" | "az";
  title: string;
  summary: string;
  body: string;
  trust: TranslationTrust;
  reviewNote?: string;
};

const reviewedAt = "2026-09-24";

const trustByLocale: Record<CorePageTranslation["locale"], Omit<TranslationTrust, "sources">> = {
  ar: { translator: "فريق تحرير الفطرة", reviewer: "مراجعة تحريرية داخلية", reviewedAt, certainty: "informational" },
  en: { translator: "Al-Fitrah editorial team", reviewer: "Internal editorial review", reviewedAt, certainty: "informational" },
  fr: { translator: "Équipe éditoriale d’Al-Fitrah", reviewer: "Révision éditoriale interne", reviewedAt, certainty: "informational" },
  az: { translator: "Faree2 ta7rir Al-Fitrah", reviewer: "Moraga3a ta7ririyya dakhiliyya", reviewedAt, certainty: "informational" },
};

function entry(
  slug: string,
  locale: CorePageTranslation["locale"],
  title: string,
  summary: string,
  body: string,
  sources: number,
  certainty: TranslationTrust["certainty"] = "informational",
): CorePageTranslation {
  return { slug, locale, title, summary, body, trust: { ...trustByLocale[locale], sources, certainty } };
}

export const CORE_PAGE_TRANSLATIONS: CorePageTranslation[] = [
  entry("about", "ar", "من نحن", "الفطرة منصّة هادئة للتعريف بالإسلام ومرافقة من يبحث عنه أو يبدأ حياته مسلمًا.", `نقدّم الإسلام كما يعرّف نفسه: عبادة الله وحده، واتباع رسوله محمد ﷺ، وبناء حياة تقوم على الرحمة والعدل والصدق. نخاطب غير المسلم باحترام، ونترك له مساحة السؤال والتفكير بلا ضغط.

نرتّب المحتوى في مسارات واضحة: تعرّف على أصول الإيمان، اقرأ القرآن للمرة الأولى، اسأل عن الشبهات، أو ابدأ خطوات الصلاة والحياة اليومية. ونربط كل موضوع بمصادره، مع بيان ما هو متفق عليه وما فيه خلاف معتبر.

الفطرة منصّة تعليم وتعريف وليست جهة إفتاء. المسائل الشخصية والحساسة تحتاج إلى عالم مؤهل يعرف حال السائل وبلده. كما أن خدمة المرافقين للدعم والإرشاد العام، لا للحكم على الناس أو إصدار الفتاوى.`, 0),
  entry("about", "en", "About us", "Al-Fitrah is a calm place to explore Islam and find practical support when beginning life as a Muslim.", `We present Islam in its own terms: worship God alone, follow His messenger Muhammad, and build a life shaped by mercy, justice, and honesty. Non-Muslim visitors are welcomed with respect and given room to ask, reflect, and disagree without pressure.

Content is arranged as clear paths. You can learn the foundations of faith, read the Qur’an for the first time, examine difficult questions, or begin learning prayer and daily practice. Sources are shown, and we distinguish settled teachings from matters where qualified scholars differ.

Al-Fitrah is an educational platform, not a fatwa authority. Personal or sensitive rulings require a qualified local scholar who understands your circumstances. Our companions provide general support and a listening ear; they do not judge visitors or issue religious rulings.`, 0),
  entry("about", "fr", "Qui sommes-nous ?", "Al-Fitrah est un espace serein pour découvrir l’islam et être accompagné dans ses premiers pas comme musulman.", `Nous présentons l’islam selon ses propres sources : adorer Dieu seul, suivre Son messager Muhammad et construire une vie fondée sur la miséricorde, la justice et la sincérité. Les visiteurs non musulmans peuvent poser leurs questions, réfléchir et ne pas être d’accord, sans pression.

Le contenu suit des parcours clairs. Vous pouvez découvrir les fondements de la foi, lire le Coran pour la première fois, examiner des questions difficiles ou apprendre la prière et la pratique quotidienne. Les sources sont indiquées et les sujets de divergence savante sont signalés.

Al-Fitrah est une plateforme éducative, pas une autorité de fatwa. Les situations personnelles nécessitent un savant qualifié qui connaît votre contexte. Nos accompagnants offrent une écoute et une orientation générales ; ils ne jugent pas et ne délivrent pas d’avis religieux.`, 0),
  entry("about", "az", "Meen e7na?", "Al-Fitrah makan hadi 3ashan te3raf el-Islam w tela2i mosa3ada fe awel khatawatak.", `Bene2addem el-Islam zay ma howa: te3bod Allah lwa7do, tettabe3 rasoolo Muhammad, w tebni 7ayatak 3ala el-ra7ma wel-3adl wel-sed2. Ay za2er mesh Muslim ye2dar yes2al w yefakkar men gheir daght.

El-mo7tawa metratab fe masarat wad7a: osool el-iman, el-Qur'an le awel marra, el-as2ela el-sa3ba, wel-salah wel-7ayah el-yawmeyya. Benbayyen el-masader w benfarra2 ben el-omoor el-mottafa2 3aleha wel-masa2el elli feeha ekhtelaf mo3tabar.

Al-Fitrah mansa ta3leemeyya, mesh geha lel-fatwa. El-7alat el-shakhseyya te7tag 3alem mo2ahhal fahem zorofak. El-morafe2een leld3m wel-ershad el-3am, mesh lel-7okm 3ala el-nas aw esdar fatawa.`, 0),

  entry("prayer", "ar", "الصلاة والوضوء", "مدخل عملي مبسّط للطهارة والصلوات الخمس، مناسب لمن يتعلّم للمرة الأولى.", `الصلاة صلة يومية بالله، تؤدّى خمس مرات في أوقات معلومة. يبدأ المسلم بالوضوء: النية، ثم غسل الوجه واليدين إلى المرفقين، ومسح الرأس، وغسل القدمين إلى الكعبين بالترتيب.

استقبل القبلة إن استطعت، واستُر ما يجب ستره، ثم صلّ بحسب قدرتك. تعلّم الفاتحة والحركات الأساسية تدريجيًا؛ لا تؤخر الصلاة لأنك لم تتقن كل شيء بعد، واسأل معلّمًا موثوقًا عمّا يشكل عليك.

هذا ملخص تعليمي للمبتدئ. توجد تفاصيل فقهية معتبرة تختلف بين المذاهب، كما توجد أحكام خاصة بالمرض والسفر والعجز. في حالتك الشخصية ارجع إلى عالم مؤهل أو مسجد موثوق.`, 6, "agreed"),
  entry("prayer", "en", "Prayer and ablution", "A simple practical introduction to purification and the five daily prayers for first-time learners.", `Prayer is a daily meeting with God, observed five times at appointed periods. A Muslim begins with ablution: make the intention, wash the face and arms to the elbows, wipe the head, and wash the feet to the ankles in order.

Face the qiblah when able, cover appropriately, and pray according to your ability. Learn al-Fatihah and the main movements gradually. Do not abandon prayer because you have not mastered every detail; ask a trustworthy teacher when something is unclear.

This is a beginner’s educational summary. Recognised schools differ on some details, and special rulings apply to illness, travel, and disability. Ask a qualified scholar or trusted local mosque about your personal situation.`, 6, "agreed"),
  entry("prayer", "fr", "La prière et les ablutions", "Une introduction pratique aux ablutions et aux cinq prières quotidiennes, pensée pour les débutants.", `La prière est une rencontre quotidienne avec Dieu, accomplie cinq fois à des horaires déterminés. Le musulman commence par les ablutions : intention, lavage du visage et des bras jusqu’aux coudes, passage des mains sur la tête, puis lavage des pieds jusqu’aux chevilles.

Orientez-vous vers la qibla si vous le pouvez, couvrez-vous convenablement et priez selon vos capacités. Apprenez progressivement al-Fatiha et les mouvements essentiels. N’abandonnez pas la prière parce que tout n’est pas encore maîtrisé ; demandez conseil à une personne fiable.

Ceci est un résumé éducatif pour débutants. Certaines modalités diffèrent entre les écoles juridiques reconnues, et des règles particulières concernent la maladie, le voyage ou le handicap. Consultez un savant qualifié pour votre situation.`, 6, "agreed"),
  entry("prayer", "az", "El-salah wel-wodo2", "Madkhal 3amali baseet lel-tahara wel-khams salawat, monaseb lelli beyeta3allem awel marra.", `El-salah sela yawmeyya be Allah, khams marrat fe aw2at ma3roofa. Benebda2 bel-wodo2: el-neyya, ghasl el-wesh wel-edere3 le7ad el-marafe2, mas7 el-ras, w ghasl el-regleen le7ad el-ka3been bel-tarteeb.

Etwaggah lel-qibla law te2dar, estor elli lazem yetestar, w salli 3ala adretak. Et3allem el-Fati7a wel-7arakat el-asaseyya wa7da wa7da. Matseebsh el-salah 3ashan lesa mat2antsh kol el-tafaseel.

Da molakhas ta3leemi lel-mobtede2. Fe tafaseel fiqheyya mo3tabara betekhtalef ben el-mathaheb, w fe a7kam lel-marad wel-safar wel-3agz. Es2al 3alem mo2ahhal 3an 7altak el-shakhseyya.`, 6, "agreed"),

  entry("return-to-allah", "ar", "العودة إلى الله", "باب التوبة مفتوح مهما طال البعد، والبداية الصادقة يمكن أن تكون خطوة واحدة اليوم.", `لا تجعل الذنب يقنعك بأنك غير جدير بالعودة. ينهى القرآن عن القنوط من رحمة الله، والتوبة الصادقة تبدأ بترك الذنب، والندم عليه، والعزم على ألا تعود إليه، ورد حقوق الناس إن تعلقت بهم.

ابدأ بما تستطيع الآن: توضأ، وصلّ الصلاة الحاضرة، وقل لله بصدق إنك تريد الرجوع. أبعد السبب الذي يعيدك إلى الذنب، واختر رفقة آمنة، ولا تجعل التعثر اللاحق سببًا لترك الطريق كله.

لا تحتاج إلى الاعتراف بخطاياك لإنسان. إن تعلق الأمر بإدمان أو أذى أو خطر، فاجمع بين التوبة ومساعدة مختص موثوق. وللسؤال الفقهي الخاص تواصل مع عالم مؤهل يحفظ سرك ويراعي حالك.`, 5, "agreed"),
  entry("return-to-allah", "en", "Return to Allah", "The door of repentance remains open however long you have been away; one honest step today can begin the return.", `Do not let sin persuade you that you are unworthy of returning. The Qur’an forbids despair of God’s mercy. Sincere repentance means leaving the sin, regretting it, resolving not to return, and restoring people’s rights when they were harmed.

Begin with what you can do now: make ablution, pray the current prayer, and speak honestly to God about wanting to return. Remove the trigger that pulls you back, seek safe company, and do not let a later stumble make you abandon the whole path.

You do not need to confess your sins to another person. If addiction, harm, or danger is involved, combine repentance with help from a trusted professional. For a personal religious ruling, speak privately with a qualified scholar.`, 5, "agreed"),
  entry("return-to-allah", "fr", "Revenir à Allah", "La porte du repentir reste ouverte, quelle que soit la durée de l’éloignement ; un pas sincère peut tout recommencer.", `Ne laissez pas la faute vous convaincre que vous êtes indigne de revenir. Le Coran interdit de désespérer de la miséricorde de Dieu. Le repentir sincère consiste à quitter la faute, la regretter, décider de ne pas y revenir et rendre les droits des personnes lésées.

Commencez maintenant par ce qui est possible : faites les ablutions, accomplissez la prière présente et dites sincèrement à Dieu que vous voulez revenir. Éloignez ce qui vous ramène à la faute, cherchez une compagnie sûre et ne laissez pas une rechute interrompre tout le chemin.

Vous n’avez pas à confesser vos péchés à une personne. En cas de dépendance, de préjudice ou de danger, associez le repentir à l’aide d’un professionnel fiable. Pour une question religieuse personnelle, consultez confidentiellement un savant qualifié.`, 5, "agreed"),
  entry("return-to-allah", "az", "El-3awda le Allah", "Bab el-tawba maftoo7 mahma tal el-bo3d, w khatwa sad2a el-naharda momken tebda2 el-regoo3.", `Matkhalish el-zanb ye2na3ak ennak matestahelsh terga3. El-Qur'an byemna3 el-ya2s men ra7met Allah. El-tawba el-sad2a ya3ni teseeb el-zanb, tendam 3aleh, te3zem matarga3loosh, w teragga3 7o2oo2 el-nas law et2azet.

Ebda2 belli te2dar 3aleh delwa2ti: etwadda, salli el-salah el-7adrah, w kallim Allah besed2 ennak 3ayez terga3. Eb3ed 3an el-sabab elli byeraga3ak, w ekhtar so7ba amna. Law et3athart, matebatalsh el-taree2 kollo.

Mesh lazem te3taref bezoonobak le ay 7ad. Law fe edman aw aza aw khatar, egma3 ben el-tawba w mosa3adet mokhtas mowthoo2. Wel-so2al el-fiqhi el-khas es2al feeh 3alem mo2ahhal.`, 5, "agreed"),

  entry("paths", "ar", "مسارات رحلتك", "خريطة من خمس مراحل تساعدك على اختيار الخطوة المناسبة دون افتراض ما تؤمن به الآن.", `إن كنت غير مسلم وتستكشف، فابدأ بالتوحيد والقرآن وسيرة النبي ﷺ، واسأل بحرية عن الاعتراضات. إن اقتنعت وتفكر في الشهادة، تعرّف على معناها وما يلزمك بعدها من غير استعجال أو ضغط.

إن كنت مسلمًا جديدًا، فالأولوية للصلاة والأساسيات والرفقة الآمنة، لا لكثرة التفاصيل. وإن كنت مترددًا أو مثقلًا بالشكوك، فحدّد سؤالك واتبع مصادره وتحدث مع شخص مؤهل يحترم خصوصيتك.

أما الممارس، فمساره بناء الثبات والخلق والعلم النافع وخدمة الآخرين. هذه الخريطة ليست حكمًا على إيمانك؛ يمكنك الانتقال بين المراحل واختيار أقرب خطوة تحتاجها الآن.`, 0),
  entry("paths", "en", "Your journey paths", "A five-stage map that helps you choose a useful next step without assuming what you currently believe.", `If you are a non-Muslim exploring Islam, begin with the oneness of God, the Qur’an, and the life of Muhammad, and raise objections freely. If you are convinced and considering the testimony of faith, learn what it means and what follows without pressure or haste.

If you are a new Muslim, prioritise prayer, essentials, and safe companionship rather than too many details. If you feel hesitant or burdened by doubts, name the exact question, follow its sources, and speak with someone qualified who respects your privacy.

For a practising Muslim, the path focuses on consistency, character, beneficial knowledge, and service. This map does not measure your faith. Move between stages and choose the nearest helpful step for today.`, 0),
  entry("paths", "fr", "Les parcours de votre cheminement", "Une carte en cinq étapes pour choisir la prochaine action utile, sans présumer de vos convictions actuelles.", `Si vous êtes non musulman et découvrez l’islam, commencez par l’unicité de Dieu, le Coran et la vie de Muhammad, puis posez librement vos objections. Si vous êtes convaincu et envisagez l’attestation de foi, découvrez son sens et ses conséquences sans pression ni précipitation.

Si vous êtes nouveau musulman, donnez la priorité à la prière, aux bases et à une compagnie sûre, plutôt qu’à une accumulation de détails. Si vous hésitez ou portez des doutes, formulez précisément votre question, consultez ses sources et parlez à une personne qualifiée respectant votre vie privée.

Pour le musulman pratiquant, le parcours vise la constance, le bon comportement, la connaissance utile et le service. Cette carte ne mesure pas votre foi : passez d’une étape à l’autre et choisissez l’action la plus utile aujourd’hui.`, 0),
  entry("paths", "az", "Masarat re7letak", "Khareeta men khams mara7el 3ashan tekhtar el-khatwa el-monaseba men gheir ma neftarid enta mo2men be eh.", `Law enta mesh Muslim w betestakshef el-Islam, ebda2 bel-taw7eed wel-Qur'an w seeret el-Nabi, w es2al 3an ay e3terad be7orreya. Law e2tana3t w betfakkar fe el-shahada, e3raf ma3naha w eh elli ba3daha men gheir daght.

Law Muslim gedid, khalli awlaweytak el-salah wel-asaseyyat wel-so7ba el-amna, mesh ketret el-tafaseel. Law motaradded aw 3andak shokook, 7added so2alak, rag3 masadero, wetkallem ma3 7ad mo2ahhal ye7tarem khosooseytak.

Law betmares el-deen, masarak howa el-thabat wel-akhla2 wel-3elm el-nafe3 w khedmet el-nas. El-khareeta di mesh me2yas le imanak; ekhtar a2rab khatwa me7tagha el-naharda.`, 0),

  entry("faq-non-muslims", "ar", "أسئلة شائعة لغير المسلمين", "إجابات موجزة عن الله والقرآن والنبي والشريعة والمرأة والآخرة، مع احترام حقك في السؤال.", `الله في الإسلام هو الإله الواحد خالق الكون، إله إبراهيم وموسى وعيسى ومحمد عليهم السلام. الإسلام لا يطلب منك إلغاء عقلك، بل يدعوك إلى النظر والسؤال وقراءة القرآن في سياقه.

المسلمون لا يعبدون الكعبة؛ يتجهون إليها لتوحيد جهة الصلاة، والعبادة لله وحده. ولا يصبح الإنسان مسلمًا بالانتماء العرقي، بل بالإيمان والشهادة باختياره. الإكراه على الدين مرفوض بنص القرآن.

الأسئلة عن المرأة والجهاد والحدود تحتاج إلى سياق نصي وتاريخي وقانوني، ولا يصح اختزالها في مقطع واحد. اقرأ العرض المفصل ومصادره، وقارن بين النص والتطبيق البشري، واسألنا إن بقي اعتراض محدد.`, 8),
  entry("faq-non-muslims", "en", "Frequently asked questions about Islam", "Brief answers about God, the Qur’an, Muhammad, law, women, and the afterlife, with full respect for your questions.", `In Islam, Allah is the one Creator of the universe, the God of Abraham, Moses, Jesus, and Muhammad. Islam does not ask you to switch off reason; it repeatedly invites observation, questions, and reading the Qur’an in context.

Muslims do not worship the Ka‘bah. They face it to unite the direction of prayer while worship belongs to God alone. Islam is not an ethnicity; a person enters it by belief and a freely chosen testimony. The Qur’an explicitly rejects compulsion in religion.

Questions about women, warfare, and criminal law need textual, historical, and legal context and cannot be reduced to a short clip. Read the detailed discussion and its sources, distinguish scripture from human conduct, and ask us about any specific concern that remains.`, 8),
  entry("faq-non-muslims", "fr", "Questions fréquentes sur l’islam", "Des réponses courtes sur Dieu, le Coran, Muhammad, la loi, les femmes et l’au-delà, dans le respect de vos questions.", `En islam, Allah est l’unique Créateur de l’univers, le Dieu d’Abraham, de Moïse, de Jésus et de Muhammad. L’islam ne demande pas de renoncer à la raison ; il invite à observer, questionner et lire le Coran dans son contexte.

Les musulmans n’adorent pas la Kaaba. Ils s’orientent vers elle pour unifier la direction de la prière, tandis que l’adoration revient à Dieu seul. L’islam n’est pas une appartenance ethnique : on y entre par une foi et une attestation librement choisies. Le Coran rejette explicitement la contrainte religieuse.

Les questions sur les femmes, la guerre ou le droit pénal exigent un contexte textuel, historique et juridique. Consultez l’analyse détaillée et ses sources, distinguez le texte des comportements humains et posez-nous toute objection précise qui subsiste.`, 8),
  entry("faq-non-muslims", "az", "As2ela mashhoora 3an el-Islam", "Egabat mokhtasara 3an Allah wel-Qur'an wel-Nabi wel-sharee3a wel-mar2a wel-akhra, ma3 e7teram 7a2ak fe el-so2al.", `Allah fe el-Islam howa el-Elah el-wa7ed khali2 el-kawn, Elah Ibrahim w Mousa w 3eisa w Muhammad. El-Islam mesh beyotlob mennak telghi 3a2lak; bel-3aks, beyada3ook tet2ammel w tes2al w te2ra el-Qur'an fe siya2o.

El-moslimeen mesh bey3bodo el-Ka3ba. Beyetwagaho leha 3ashan yetta7edo fe ettigah el-salah, bas el-3ebada le Allah lwa7do. El-Islam mesh 3er2; el-insan beydkhol feeh bel-iman wel-shahada bekhtiyaro. El-Qur'an beyerfod el-ekrah fe el-deen.

As2elet el-mar2a wel-7arb wel-7odood me7taga siya2 nassi w tareekhi w qanoni. Matet7akamsh men clip wa7ed; e2ra el-shar7 wel-masader, w farra2 ben el-nass w tasarrofat el-bashar.`, 8),

  entry("companions", "ar", "المرافقون", "أشخاص للاستماع والإرشاد العام بلغتك، بلا ضغط ولا أحكام ولا فتاوى.", `المرافق يساعدك على ترتيب أسئلتك، الوصول إلى المحتوى المناسب، وفهم الخطوة التالية. يمكنك طلب من يناسب لغتك وموضوعك ووقتك، وإنهاء التواصل في أي وقت.

نحافظ على الخصوصية ونمنع الضغط الديني أو المالي أو العاطفي. لا يطلب المرافق أسرارًا لا يحتاجها، ولا ينفرد بقاصر، ولا يحل محل الطبيب أو المعالج أو جهة الطوارئ.

المرافق ليس مفتيًا. إذا كان سؤالك حكمًا شرعيًا شخصيًا فسيحيلك إلى عالم مؤهل، وإذا كان فيه خطر أو إساءة فستكون الأولوية لسلامتك والجهة المختصة في بلدك.`, 0),
  entry("companions", "en", "Companions", "People who listen and offer general guidance in your language, without pressure, judgement, or fatwas.", `A companion helps you organise your questions, find relevant content, and identify a sensible next step. You can request someone suited to your language, topic, and time, and you may end contact whenever you wish.

We protect privacy and prohibit religious, financial, or emotional pressure. A companion should not seek unnecessary secrets, meet a minor privately, or replace a doctor, therapist, emergency service, or safeguarding authority.

Companions are not muftis. A personal legal ruling is referred to a qualified scholar. If danger or abuse is involved, your immediate safety and the appropriate local service take priority.`, 0),
  entry("companions", "fr", "Les accompagnants", "Des personnes qui écoutent et orientent dans votre langue, sans pression, jugement ni fatwa.", `Un accompagnant vous aide à organiser vos questions, trouver le contenu pertinent et choisir une prochaine étape raisonnable. Vous pouvez demander une personne adaptée à votre langue, votre sujet et vos disponibilités, puis arrêter l’échange à tout moment.

Nous protégeons la vie privée et interdisons toute pression religieuse, financière ou émotionnelle. Un accompagnant ne doit pas rechercher des confidences inutiles, s’isoler avec un mineur ni remplacer un médecin, un thérapeute ou un service d’urgence.

Les accompagnants ne sont pas des muftis. Une question juridique personnelle est transmise à un savant qualifié. En cas de danger ou de maltraitance, votre sécurité immédiate et les services compétents de votre pays sont prioritaires.`, 0),
  entry("companions", "az", "El-morafe2een", "Nas tesma3ak w tedallak be loghtak, men gheir daght wala a7kam wala fatawa.", `El-morafe2 beysa3dak teratteb as2eltak, tewsal lel-mo7tawa el-monaseb, w te3raf el-khatwa el-gaya. Te2dar tekhtar 7ad monaseb le loghtak w mawdoo3ak w wa2tak, w tewa2af el-tawasol ay wa2t.

Ben7afez 3ala el-khosooseyya w benmna3 ay daght deeni aw mali aw 3atefi. El-morafe2 mayetlobsh asrar mesh me7tagha, w mayenfa3sh ye2abel qaser lwa7do, wala ya5od makan el-tabib aw el-mo3aleg aw el-taware2.

El-morafe2 mesh mofti. Law so2alak 7okm shar3i shakhsi, hay7awelak le 3alem mo2ahhal. Law fe khatar aw esa2a, salamtak wel-geha el-mokhtassa fe baladak homa el-awlaweyya.`, 0),
];

export function getCorePageTranslation(
  slug: string,
  locale: string,
): Omit<CorePageTranslation, "locale"> & { locale: string } | null {
  // Old /t/az links share the Arabic text, never a separate review identity.
  locale = locale === "az" ? "ar" : locale;
  return (
    ARABIC_GUIDANCE_TRANSLATIONS.find((item) => item.slug === slug && item.locale === locale) ??
    CORE_PAGE_TRANSLATIONS.find((item) => item.slug === slug && item.locale === locale) ??
    EXTRA_PAGE_TRANSLATIONS.find((item) => item.slug === slug && item.locale === locale) ??
    DAWAH_PAGE_TRANSLATIONS.find((item) => item.slug === slug && item.locale === locale) ??
    PATIENCE_FASTING_TRANSLATIONS.find((item) => item.slug === slug && item.locale === locale) ??
    BATTLES_GHURBA_TRANSLATIONS.find((item) => item.slug === slug && item.locale === locale) ??
    WORLD_DAWAH_TRANSLATIONS.find((item) => item.slug === slug && item.locale === locale) ??
    WORLD_GUIDANCE_TRANSLATIONS.find((item) => item.slug === slug && item.locale === locale) ??
    OUTREACH_DAWAH_TRANSLATIONS.find((item) => item.slug === slug && item.locale === locale) ??
    OUTREACH_GUIDANCE_TRANSLATIONS.find((item) => item.slug === slug && item.locale === locale) ??
    null
  );
}