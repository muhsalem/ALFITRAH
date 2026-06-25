// Simplified invitation content in the most-needed languages for non-Muslim seekers.
// Numbers reflect global search demand & non-Muslim populations exploring Islam.

export type LangContent = {
  code: string;
  name: string;          // native name
  dir: "ltr" | "rtl";
  badge: string;
  title: string;         // hero h1
  subtitle: string;
  intro: string;
  allahH: string;
  allah: string[];       // 3 short points
  prophetH: string;
  prophet: string;
  whyH: string;
  why: string[];         // 4 short reasons
  shahadaH: string;
  shahadaIntro: string;
  shahadaTranslation: string;
  shahadaAfter: string;
  ctaWhatsApp: string;
  ctaQuran: string;
  ctaChat: string;
  footer: string;
};

export const LANGS: Record<string, LangContent> = {
  es: {
    code: "es",
    name: "Español",
    dir: "ltr",
    badge: "UN VIAJE DE LUZ",
    title: "Busca la verdad antes de juzgar.",
    subtitle: "Una invitación serena a descubrir el Islam — sin presión, solo verdad.",
    intro:
      "¿Quién es Dios? ¿Quién fue Muhammad ﷺ? ¿Por qué el Islam? Aquí hallarás respuestas claras y honestas, en tu idioma.",
    allahH: "¿Quién es Allah?",
    allah: [
      "Allah es simplemente la palabra árabe para Dios — el mismo Dios de Abraham, Moisés y Jesús.",
      "El Único Dios — sin socios, sin hijo, sin imagen. Creador de todo.",
      "Su misericordia precede a Su ira. La puerta del arrepentimiento está abierta para toda alma.",
    ],
    prophetH: "¿Quién es Muhammad ﷺ?",
    prophet:
      "Un hombre de La Meca, llamado «el Veraz, el Digno de Confianza» incluso por sus enemigos. No sabía leer ni escribir, pero trajo un Libro que desafió a los poetas más elocuentes y describió realidades científicas no comprendidas hasta el siglo XX. No pidió riqueza ni reclamó divinidad: «Yo no soy más que un siervo de Allah y Su Mensajero».",
    whyH: "¿Por qué el Islam?",
    why: [
      "Un sentido para la vida: fuiste creado para adorar al Único Dios.",
      "Relación directa con Dios — sin sacerdote, sin intermediario.",
      "Justicia absoluta: ni un átomo de bien ni de mal se pierde.",
      "Paz interior: «Islam» viene de salām — paz.",
    ],
    shahadaH: "¿Cómo me hago musulmán?",
    shahadaIntro: "Es más sencillo de lo que crees. Una sola frase sincera:",
    shahadaTranslation:
      "«Atestiguo que no hay más dios que Allah, y atestiguo que Muhammad es el Mensajero de Allah.»",
    shahadaAfter:
      "Si lo dices con corazón sincero, te conviertes en musulmán. Todos tus pecados anteriores son perdonados — empiezas una página nueva, tan limpia como el día que naciste.",
    ctaWhatsApp: "Hablar con alguien por WhatsApp",
    ctaQuran: "Leer el Corán en tu idioma",
    ctaChat: "Pregúntale a Al-Bayyinah (IA)",
    footer: "Esta web es una caridad continua. Pedimos a Dios que guíe los corazones a través de ella.",
  },
  fr: {
    code: "fr",
    name: "Français",
    dir: "ltr",
    badge: "UN VOYAGE DE LUMIÈRE",
    title: "Cherche la vérité avant de juger.",
    subtitle: "Une invitation paisible à découvrir l'Islam — sans pression, juste la vérité.",
    intro:
      "Qui est Dieu ? Qui était Muhammad ﷺ ? Pourquoi l'Islam ? Vous trouverez ici des réponses claires et honnêtes, dans votre langue.",
    allahH: "Qui est Allah ?",
    allah: [
      "Allah est simplement le mot arabe pour Dieu — le même Dieu d'Abraham, Moïse et Jésus.",
      "Le Dieu Unique — sans associé, sans fils, sans image. Créateur de tout.",
      "Sa miséricorde précède Sa colère. La porte du repentir est ouverte à toute âme.",
    ],
    prophetH: "Qui est Muhammad ﷺ ?",
    prophet:
      "Un homme de La Mecque, appelé « le Véridique, le Digne de confiance » même par ses ennemis. Il ne savait ni lire ni écrire, et pourtant il apporta un Livre qui défia les plus grands poètes et décrivit des réalités scientifiques inconnues jusqu'au XXᵉ siècle. Il ne demanda aucune richesse, ne se prétendit aucune divinité : « Je ne suis qu'un serviteur d'Allah et Son Messager ».",
    whyH: "Pourquoi l'Islam ?",
    why: [
      "Un sens à la vie : vous avez été créé pour adorer le Dieu Unique.",
      "Une relation directe avec Dieu — sans prêtre, sans intermédiaire.",
      "Justice absolue : pas un atome de bien ou de mal ne se perd.",
      "Paix intérieure : « Islam » vient de salām — paix.",
    ],
    shahadaH: "Comment devenir musulman ?",
    shahadaIntro: "C'est plus simple que vous ne le pensez. Une seule phrase sincère :",
    shahadaTranslation:
      "« J'atteste qu'il n'y a de dieu qu'Allah, et j'atteste que Muhammad est le Messager d'Allah. »",
    shahadaAfter:
      "Si vous la dites d'un cœur sincère, vous devenez musulman. Tous vos péchés passés sont pardonnés — vous commencez une page nouvelle, aussi pure que le jour de votre naissance.",
    ctaWhatsApp: "Parler à quelqu'un sur WhatsApp",
    ctaQuran: "Lire le Coran dans votre langue",
    ctaChat: "Poser une question à Al-Bayyinah (IA)",
    footer: "Ce site est une œuvre de charité continue. Nous demandons à Dieu de guider les cœurs par elle.",
  },
  pt: {
    code: "pt",
    name: "Português",
    dir: "ltr",
    badge: "UMA JORNADA DE LUZ",
    title: "Busque a verdade antes de julgar.",
    subtitle: "Um convite sereno para descobrir o Islã — sem pressão, apenas verdade.",
    intro:
      "Quem é Deus? Quem foi Muhammad ﷺ? Por que o Islã? Aqui você encontra respostas claras e honestas, no seu idioma.",
    allahH: "Quem é Allah?",
    allah: [
      "Allah é simplesmente a palavra árabe para Deus — o mesmo Deus de Abraão, Moisés e Jesus.",
      "O Único Deus — sem sócios, sem filho, sem imagem. Criador de tudo.",
      "Sua misericórdia precede Sua ira. A porta do arrependimento está aberta a toda alma.",
    ],
    prophetH: "Quem é Muhammad ﷺ?",
    prophet:
      "Um homem de Meca, chamado «o Verdadeiro, o Digno de Confiança» até por seus inimigos. Não sabia ler nem escrever, mas trouxe um Livro que desafiou os maiores poetas e descreveu realidades científicas só compreendidas no século XX. Não pediu riqueza nem reclamou divindade: «Sou apenas um servo de Allah e Seu Mensageiro».",
    whyH: "Por que o Islã?",
    why: [
      "Um sentido para a vida: você foi criado para adorar o Único Deus.",
      "Relação direta com Deus — sem padre, sem intermediário.",
      "Justiça absoluta: nem um átomo de bem ou de mal se perde.",
      "Paz interior: «Islã» vem de salām — paz.",
    ],
    shahadaH: "Como me tornar muçulmano?",
    shahadaIntro: "É mais simples do que você imagina. Uma única frase sincera:",
    shahadaTranslation:
      "«Testemunho que não há deus senão Allah, e testemunho que Muhammad é o Mensageiro de Allah.»",
    shahadaAfter:
      "Se disser isso com coração sincero, você se torna muçulmano. Todos os seus pecados são perdoados — você começa uma página nova, tão limpa como o dia em que nasceu.",
    ctaWhatsApp: "Falar com alguém pelo WhatsApp",
    ctaQuran: "Ler o Alcorão no seu idioma",
    ctaChat: "Perguntar à Al-Bayyinah (IA)",
    footer: "Este site é uma caridade contínua. Pedimos a Deus que guie corações através dele.",
  },
  de: {
    code: "de",
    name: "Deutsch",
    dir: "ltr",
    badge: "EINE REISE DES LICHTS",
    title: "Suche die Wahrheit, bevor du urteilst.",
    subtitle: "Eine ruhige Einladung, den Islam zu entdecken — ohne Druck, nur Wahrheit.",
    intro:
      "Wer ist Gott? Wer war Muhammad ﷺ? Warum der Islam? Hier findest du klare, ehrliche Antworten in deiner Sprache.",
    allahH: "Wer ist Allah?",
    allah: [
      "Allah ist einfach das arabische Wort für Gott — derselbe Gott Abrahams, Moses und Jesu.",
      "Der eine einzige Gott — ohne Partner, ohne Sohn, ohne Bild. Schöpfer von allem.",
      "Seine Barmherzigkeit geht Seinem Zorn voraus. Die Tür der Reue steht jeder Seele offen.",
    ],
    prophetH: "Wer ist Muhammad ﷺ?",
    prophet:
      "Ein Mann aus Mekka, den selbst seine Feinde „den Wahrhaftigen, den Vertrauenswürdigen“ nannten. Er konnte weder lesen noch schreiben, doch er brachte ein Buch, das die größten Dichter herausforderte und wissenschaftliche Tatsachen beschrieb, die erst im 20. Jahrhundert verstanden wurden. Er verlangte keinen Reichtum und beanspruchte keine Göttlichkeit: „Ich bin nur ein Diener Allahs und Sein Gesandter.“",
    whyH: "Warum der Islam?",
    why: [
      "Ein Sinn für das Leben: Du wurdest erschaffen, um den Einen Gott anzubeten.",
      "Direkte Beziehung zu Gott — ohne Priester, ohne Vermittler.",
      "Absolute Gerechtigkeit: Kein Atom des Guten oder Bösen geht verloren.",
      "Innerer Frieden: „Islam“ kommt von salām — Frieden.",
    ],
    shahadaH: "Wie werde ich Muslim?",
    shahadaIntro: "Es ist einfacher, als du denkst. Ein einziger aufrichtiger Satz:",
    shahadaTranslation:
      "„Ich bezeuge, dass es keinen Gott gibt außer Allah, und ich bezeuge, dass Muhammad der Gesandte Allahs ist.“",
    shahadaAfter:
      "Wenn du dies aufrichtigen Herzens sprichst, wirst du Muslim. Alle früheren Sünden werden vergeben — du beginnst eine neue Seite, so rein wie am Tag deiner Geburt.",
    ctaWhatsApp: "Mit jemandem auf WhatsApp sprechen",
    ctaQuran: "Den Koran in deiner Sprache lesen",
    ctaChat: "Frag Al-Bayyinah (KI)",
    footer: "Diese Website ist eine fortwährende Wohltätigkeit. Wir bitten Gott, dass Er Herzen durch sie führt.",
  },
  ru: {
    code: "ru",
    name: "Русский",
    dir: "ltr",
    badge: "ПУТЬ СВЕТА",
    title: "Ищи истину, прежде чем судить.",
    subtitle: "Спокойное приглашение узнать ислам — без давления, только правда.",
    intro:
      "Кто такой Бог? Кем был Мухаммад ﷺ? Почему ислам? Здесь — ясные и честные ответы на твоём языке.",
    allahH: "Кто такой Аллах?",
    allah: [
      "Аллах — это просто арабское слово «Бог». Тот же Бог Авраама, Моисея и Иисуса.",
      "Единственный Бог — без сотоварищей, без сына, без образа. Творец всего.",
      "Его милость опережает Его гнев. Дверь покаяния открыта для каждой души.",
    ],
    prophetH: "Кто такой Мухаммад ﷺ?",
    prophet:
      "Человек из Мекки, которого даже враги называли «Правдивым и Надёжным». Он не умел ни читать, ни писать, но принёс Книгу, бросившую вызов величайшим поэтам и описавшую научные истины, понятые лишь в XX веке. Он не просил богатства и не претендовал на божественность: «Я лишь раб Аллаха и Его посланник».",
    whyH: "Почему ислам?",
    why: [
      "Смысл жизни: ты создан, чтобы поклоняться Единому Богу.",
      "Прямая связь с Богом — без священника, без посредника.",
      "Абсолютная справедливость: ни одно добро или зло не теряется.",
      "Внутренний мир: «ислам» от салям — мир.",
    ],
    shahadaH: "Как стать мусульманином?",
    shahadaIntro: "Это проще, чем кажется. Одна искренняя фраза:",
    shahadaTranslation:
      "«Свидетельствую, что нет божества, кроме Аллаха, и свидетельствую, что Мухаммад — посланник Аллаха».",
    shahadaAfter:
      "Если ты произнесёшь это искренне, ты становишься мусульманином. Все прежние грехи прощены — ты начинаешь чистую страницу, как в день своего рождения.",
    ctaWhatsApp: "Поговорить с кем-то в WhatsApp",
    ctaQuran: "Читать Коран на твоём языке",
    ctaChat: "Спроси Нур (ИИ)",
    footer: "Этот сайт — непрерывная милостыня. Просим Бога вести через него сердца.",
  },
  hi: {
    code: "hi",
    name: "हिन्दी",
    dir: "ltr",
    badge: "प्रकाश की यात्रा",
    title: "निर्णय से पहले सत्य खोजो।",
    subtitle: "इस्लाम को जानने का एक शांत निमंत्रण — कोई दबाव नहीं, केवल सत्य।",
    intro:
      "ईश्वर कौन है? मुहम्मद ﷺ कौन थे? इस्लाम क्यों? यहाँ आपकी भाषा में स्पष्ट और ईमानदार उत्तर हैं।",
    allahH: "अल्लाह कौन है?",
    allah: [
      "‘अल्लाह’ अरबी में ईश्वर का नाम है — वही ईश्वर जो इब्राहीम, मूसा और ईसा का था।",
      "एक ही ईश्वर — कोई साथी नहीं, कोई पुत्र नहीं, कोई रूप नहीं। सबका रचयिता।",
      "उसकी दया उसके क्रोध से पहले है। पश्चाताप का द्वार हर आत्मा के लिए खुला है।",
    ],
    prophetH: "मुहम्मद ﷺ कौन हैं?",
    prophet:
      "मक्का के एक व्यक्ति, जिन्हें उनके शत्रु भी ‘सत्यवादी और विश्वासपात्र’ कहते थे। वे न पढ़ सकते थे, न लिख सकते थे, फिर भी एक ऐसी पुस्तक लाए जिसने सबसे बड़े कवियों को चुनौती दी और 20वीं सदी में समझे गए वैज्ञानिक सत्य बताए। उन्होंने न धन माँगा, न ईश्वर होने का दावा किया: ‘मैं तो अल्लाह का दास और उसका दूत हूँ।’",
    whyH: "इस्लाम क्यों?",
    why: [
      "जीवन का अर्थ: तुम एक ईश्वर की उपासना के लिए बनाए गए हो।",
      "ईश्वर से सीधा संबंध — कोई पुरोहित नहीं, कोई मध्यस्थ नहीं।",
      "पूर्ण न्याय: एक कण भी अच्छाई या बुराई का व्यर्थ नहीं जाता।",
      "आंतरिक शांति: ‘इस्लाम’ शब्द ‘सलाम’ — शांति — से है।",
    ],
    shahadaH: "मैं मुसलमान कैसे बनूँ?",
    shahadaIntro: "यह जितना सोचते हो उससे आसान है। एक सच्चा वाक्य:",
    shahadaTranslation:
      "‘मैं गवाही देता हूँ कि अल्लाह के सिवा कोई पूज्य नहीं, और मुहम्मद अल्लाह के रसूल हैं।’",
    shahadaAfter:
      "यदि सच्चे मन से कहो, तुम मुसलमान बन जाते हो। पिछले सारे पाप क्षमा हो जाते हैं — एक नया, स्वच्छ पन्ना शुरू।",
    ctaWhatsApp: "WhatsApp पर बात करें",
    ctaQuran: "अपनी भाषा में क़ुरआन पढ़ें",
    ctaChat: "नूर (AI) से पूछें",
    footer: "यह वेबसाइट एक निरंतर सदका है। हम ईश्वर से प्रार्थना करते हैं कि वह दिलों को इसके माध्यम से मार्ग दिखाए।",
  },
  zh: {
    code: "zh",
    name: "中文",
    dir: "ltr",
    badge: "光的旅程",
    title: "在评判之前,先寻求真理。",
    subtitle: "一份平静的邀请,带你认识伊斯兰——没有压力,只有真理。",
    intro:
      "谁是真主?谁是穆罕默德 ﷺ?为什么是伊斯兰?在这里,你将以你的语言找到清晰、诚实的答案。",
    allahH: "谁是安拉?",
    allah: [
      "「安拉」只是阿拉伯语中「神」的称呼——与亚伯拉罕、摩西、耶稣所敬拜的是同一位神。",
      "独一的神——没有伙伴,没有儿子,没有形象。万物的创造者。",
      "祂的慈悲先于祂的愤怒。忏悔之门向每个灵魂敞开。",
    ],
    prophetH: "谁是穆罕默德 ﷺ?",
    prophet:
      "一位来自麦加的人,连他的敌人都称他为「诚实者、可信者」。他不会读写,却带来一部挑战最伟大诗人的经典,并描述了直到20世纪才被理解的科学事实。他不求财富,也不自称神性:「我只是安拉的仆人和使者」。",
    whyH: "为什么是伊斯兰?",
    why: [
      "生命的意义:你被造是为了敬拜独一的神。",
      "与神直接的关系——没有祭司,没有中介。",
      "绝对的公义:一丝善恶都不会被忽略。",
      "内心的平安:「伊斯兰」源自 salām——和平。",
    ],
    shahadaH: "我如何成为穆斯林?",
    shahadaIntro: "比你想象的更简单。只需一句真诚的话:",
    shahadaTranslation:
      "「我作证除安拉外别无应受拜的主,我作证穆罕默德是安拉的使者。」",
    shahadaAfter:
      "若你以真诚的心说出,你便成为穆斯林。一切过去的罪皆被赦免——你开启全新的一页,如初生婴儿般洁净。",
    ctaWhatsApp: "在 WhatsApp 上与人交谈",
    ctaQuran: "用你的语言阅读《古兰经》",
    ctaChat: "向 Al-Bayyinah(AI)提问",
    footer: "本网站是一份持续的施舍。我们祈求真主借此引导众心。",
  },
  ja: {
    code: "ja",
    name: "日本語",
    dir: "ltr",
    badge: "光の旅",
    title: "判断する前に、真理を求めよ。",
    subtitle: "イスラームを知るための静かな招待——強制はなく、ただ真実のみ。",
    intro:
      "神とは誰か?ムハンマド ﷺ とは誰か?なぜイスラームか?ここに、あなたの言語で誠実な答えがあります。",
    allahH: "アッラーとは?",
    allah: [
      "「アッラー」とはアラビア語で「神」の意。アブラハム、モーセ、イエスが拝した同じ神。",
      "唯一の神——配偶も子もなく、像もない。万物の創造主。",
      "その慈悲は怒りに先立つ。悔い改めの門はすべての魂に開かれている。",
    ],
    prophetH: "ムハンマド ﷺ とは?",
    prophet:
      "メッカの一人の人。敵さえも「誠実な者・信頼に足る者」と呼んだ。文字を読めず書けなかったが、最も雄弁な詩人たちを凌駕し、20世紀まで知られなかった科学的事実を含む書を伝えた。富も神性も求めず、「私はただアッラーの僕、その使徒である」と語った。",
    whyH: "なぜイスラームか?",
    why: [
      "人生の意味:あなたは唯一の神を礼拝するために創られた。",
      "神との直接の関係——司祭も仲介者も必要ない。",
      "絶対の正義:善も悪も一片も失われない。",
      "内なる平安:「イスラーム」は salām(平和)に由来する。",
    ],
    shahadaH: "どうすればムスリムになれるか?",
    shahadaIntro: "思うよりも簡単です。誠実な一文だけ:",
    shahadaTranslation:
      "「アッラーのほかに神はなく、ムハンマドはアッラーの使徒であると私は証言する。」",
    shahadaAfter:
      "誠実な心で唱えれば、あなたはムスリムとなります。過去の罪はすべて赦され、生まれた日のように清い新たな一頁が始まります。",
    ctaWhatsApp: "WhatsApp で相談する",
    ctaQuran: "あなたの言語でクルアーンを読む",
    ctaChat: "ノール(AI)に質問する",
    footer: "このサイトは継続的な施しです。神がこれを通じて心を導かれるよう祈ります。",
  },
};

export const LANG_LIST: { code: string; name: string; to: string }[] = [
  { code: "ar", name: "العربية", to: "/" },
  { code: "en", name: "English", to: "/en" },
  ...Object.values(LANGS).map((l) => ({ code: l.code, name: l.name, to: `/${l.code}` })),
];
