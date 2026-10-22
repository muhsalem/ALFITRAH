// خطة متابعة المسلم الجديد لمدة 40 يومًا
// 40-Day New Muslim Follow-Up Plan
// Each day has: title, focus area, short lesson, one practical action, one verse/hadith, source link.

export type Lang = "ar" | "en";

export interface DayLesson {
  day: number;
  ar: {
    title: string;
    focus: string;
    body: string;
    action: string;
    verse: string;
  };
  en: {
    title: string;
    focus: string;
    body: string;
    action: string;
    verse: string;
  };
  resource?: string;
}

// Focus areas map: 1-10 Foundations, 11-20 Worship, 21-30 Character & Family, 31-40 Community & Growth
export const FOLLOW_UP_PLAN: DayLesson[] = [
  {
    day: 1,
    ar: {
      title: "مبروك! أنت مسلم الآن",
      focus: "الأساسيّات",
      body: "الشهادة محت ما قبلها. اليوم بداية صفحة بيضاء. لا تستعجل — الإسلام يُبنى خطوة خطوة.",
      action: "اغتسل غُسلَ الإسلام (غسل كامل للجسد) ثمّ صلِّ ركعتين شكرًا لله.",
      verse: "﴿قُلْ لِلَّذِينَ كَفَرُوا إِنْ يَنْتَهُوا يُغْفَرْ لَهُمْ مَا قَدْ سَلَفَ﴾ [الأنفال: 38]",
    },
    en: {
      title: "Congratulations! You are Muslim now",
      focus: "Foundations",
      body: "The Shahada erased everything before it. Today is a blank page. Do not rush — Islam is built one step at a time.",
      action: "Take a full ritual bath (Ghusl), then pray two rakʿahs of gratitude.",
      verse: "\"Tell those who disbelieve: if they cease, what has passed will be forgiven.\" (Al-Anfāl 8:38)",
    },
    resource: "https://islamhouse.com/",
  },
  {
    day: 2,
    ar: {
      title: "مَن هو الله؟",
      focus: "الأساسيّات",
      body: "الله واحد، لا شريك له، ليس كمثله شيء. لم يلد ولم يولد. هو الخالق، الرزّاق، الرحيم.",
      action: "احفظ سورة الإخلاص (قُلْ هُوَ اللَّهُ أَحَدٌ…).",
      verse: "﴿قُلْ هُوَ اللَّهُ أَحَدٌ • اللَّهُ الصَّمَدُ • لَمْ يَلِدْ وَلَمْ يُولَدْ • وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ﴾",
    },
    en: {
      title: "Who is Allah?",
      focus: "Foundations",
      body: "Allah is One. No partner, no likeness. He begets not, nor was He begotten. He is the Creator, Provider, Most Merciful.",
      action: "Memorize Surah Al-Ikhlās (\"Say, He is Allah, the One…\").",
      verse: "\"Say, He is Allah, the One. Allah, the Eternal. He begets not, nor was He begotten, and there is none comparable to Him.\" (112)",
    },
  },
  {
    day: 3,
    ar: {
      title: "أركان الإسلام الخمسة",
      focus: "الأساسيّات",
      body: "الشهادتان، الصلاة، الزكاة، الصوم، الحجّ لمن استطاع. لا تقلق من كلّها الآن — ركّز على الصلاة أولًا.",
      action: "اكتب أركان الإسلام بخطّك واحتفظ بها.",
      verse: "«بُنِيَ الإسلامُ على خمس…» [متّفق عليه]",
    },
    en: {
      title: "The Five Pillars of Islam",
      focus: "Foundations",
      body: "Shahada, prayer, zakat, fasting, and pilgrimage (if able). Don't worry about all of them now — focus on prayer first.",
      action: "Write down the five pillars in your own handwriting and keep them.",
      verse: "\"Islam is built on five…\" (Bukhari & Muslim)",
    },
  },
  {
    day: 4,
    ar: {
      title: "أركان الإيمان الستّة",
      focus: "الأساسيّات",
      body: "الإيمان بالله، وملائكته، وكتبه، ورسله، واليوم الآخر، والقدر خيره وشرّه.",
      action: "تأمّل: ما الذي كنت تؤمن به من هذه قبل الإسلام؟ ما الجديد؟",
      verse: "﴿آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ﴾ [البقرة: 285]",
    },
    en: {
      title: "The Six Pillars of Faith",
      focus: "Foundations",
      body: "Belief in Allah, His angels, His books, His messengers, the Last Day, and divine decree — good and bad.",
      action: "Reflect: which of these did you already believe before Islam? What is new?",
      verse: "\"The Messenger believes in what was revealed to him from his Lord, and so do the believers.\" (2:285)",
    },
  },
  {
    day: 5,
    ar: {
      title: "الوضوء — طهارة قبل اللقاء",
      focus: "الأساسيّات",
      body: "قبل كل صلاة، تتوضّأ: تغسل يديك، فمك، أنفك، وجهك، ذراعيك، تمسح رأسك وأذنيك، وتغسل قدميك.",
      action: "شاهد فيديو الوضوء واتبعه مرة عمليًّا.",
      verse: "«لا تُقبل صلاةٌ بغير طهور» [مسلم]",
    },
    en: {
      title: "Wudu — purity before meeting Allah",
      focus: "Foundations",
      body: "Before each prayer, perform ablution: wash hands, mouth, nose, face, arms; wipe head and ears; wash feet.",
      action: "Watch a wudu video and practice it once, step by step.",
      verse: "\"No prayer is accepted without purification.\" (Muslim)",
    },
    resource: "https://islamhouse.com/en/videos/375698/",
  },
  {
    day: 6,
    ar: {
      title: "الصلاة — عمود الدين",
      focus: "الأساسيّات",
      body: "خمس صلوات في اليوم: الفجر، الظهر، العصر، المغرب، العشاء — وهي فرضٌ عليك من أوّل يوم. صلِّها بما تستطيع، والإتقان يأتي مع الوقت.",
      action: "صلِّ فروض اليوم كلّها، وابدأ بالتي يحين وقتها الآن.",
      verse: "﴿إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا﴾ [النساء: 103]",
    },
    en: {
      title: "Prayer — the pillar of religion",
      focus: "Foundations",
      body: "Five prayers a day: Fajr, Dhuhr, ʿAsr, Maghrib, ʿIshāʾ — obligatory from your very first day. Pray them as best you can; mastery comes with time.",
      action: "Pray all of today's prayers, starting with the next one that is due.",
      verse: "\"Prayer is decreed upon the believers at specific times.\" (4:103)",
    },
  },
  {
    day: 7,
    ar: {
      title: "الفاتحة — أعظم سورة",
      focus: "الأساسيّات",
      body: "تُقرأ في كل ركعة، وهي ركنٌ عند جمهور العلماء. ومن لم يحفظها بعد يقول في موضعها: «سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر» حتى يحفظها. سبع آيات فقط.",
      action: "احفظ الفاتحة نطقًا (بالصوت). لا يهمّ الفهم أوّلًا — الحفظ ثم المعنى.",
      verse: "«لا صلاة لمن لم يقرأ بفاتحة الكتاب» [متّفق عليه]",
    },
    en: {
      title: "Al-Fātiḥa — the greatest chapter",
      focus: "Foundations",
      body: "Recited in every rakʿah — a pillar of the prayer according to most scholars. Until you memorize it, say in its place: 'Subḥān Allāh, al-ḥamdu lillāh, lā ilāha illa Allāh, Allāhu akbar'. Only seven verses.",
      action: "Memorize Al-Fātiḥa phonetically first. Meaning comes after.",
      verse: "\"No prayer for one who does not recite Al-Fātiḥa.\" (Bukhari & Muslim)",
    },
  },
  {
    day: 8,
    ar: {
      title: "القرآن — كلام الله",
      focus: "الأساسيّات",
      body: "القرآن محفوظ بالنصّ نفسه من ١٤٠٠ سنة. اقرأه بترجمة تفهمها.",
      action: "استمع لسورة قصيرة اليوم (الفاتحة، الإخلاص، الفلق، الناس).",
      verse: "﴿إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ﴾ [الحجر: 9]",
    },
    en: {
      title: "The Qur'an — the word of Allah",
      focus: "Foundations",
      body: "The Qur'an is preserved word-for-word for 1400 years. Read it in a translation you understand.",
      action: "Listen to a short surah today (Fātiḥa, Ikhlās, Falaq, Nās).",
      verse: "\"Indeed, We sent down the Reminder, and We will surely preserve it.\" (15:9)",
    },
    resource: "https://quran.com/",
  },
  {
    day: 9,
    ar: {
      title: "النبي محمد ﷺ — القدوة",
      focus: "الأساسيّات",
      body: "خاتم الأنبياء، أرسله الله رحمة للعالمين. أخلاقه، صبره، رحمته — قدوة لكلّ زمان.",
      action: "اقرأ ملخّصًا قصيرًا عن سيرته (٥ دقائق).",
      verse: "﴿وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ﴾ [الأنبياء: 107]",
    },
    en: {
      title: "The Prophet Muhammad ﷺ — the role model",
      focus: "Foundations",
      body: "The seal of the prophets, sent as mercy to all worlds. His character, patience, and mercy — a model for every age.",
      action: "Read a short summary of his life (5 minutes).",
      verse: "\"We sent you only as a mercy to the worlds.\" (21:107)",
    },
  },
  {
    day: 10,
    ar: {
      title: "الطعام والشراب الحلال",
      focus: "الأساسيّات",
      body: "لا خمر، لا لحم خنزير، ولحم مذبوح ذبحًا شرعيًّا. اترك المحرّم الظاهر فورًا، وتعلّم تفاصيل الحلال بالتدريج.",
      action: "افحص خزانتك اليوم وأبعد المحرّم الظاهر.",
      verse: "﴿يَا أَيُّهَا الَّذِينَ آمَنُوا كُلُوا مِن طَيِّبَاتِ مَا رَزَقْنَاكُمْ﴾ [البقرة: 172]",
    },
    en: {
      title: "Halal food and drink",
      focus: "Foundations",
      body: "No alcohol, no pork, meat slaughtered Islamically. Leave the clear haram right away; learn the finer details of halal food gradually.",
      action: "Check your kitchen today and remove the obvious haram.",
      verse: "\"O believers, eat from the good things We have provided you.\" (2:172)",
    },
  },
  // Weeks 3-4: Worship deep dive
  {
    day: 11,
    ar: { title: "الفجر — بركة الصباح", focus: "العبادة", body: "هي والعشاء أثقلُ الصلوات على المنافقين، ومن أعظمها بركة. ركعتان فقط.", action: "اضبط منبّه الفجر الليلة. حاول غدًا.", verse: "«من صلّى الصبح فهو في ذمّة الله» [مسلم]" },
    en: { title: "Fajr — morning blessing", focus: "Worship", body: "Together with ʿIshāʾ, the heaviest prayer on hypocrites — and among the most blessed. Just two rakʿahs.", action: "Set your Fajr alarm tonight. Try tomorrow.", verse: "\"Whoever prays the dawn prayer is under the protection of Allah.\" (Muslim)" },
  },
  {
    day: 12,
    ar: { title: "أذكار الصباح والمساء", focus: "العبادة", body: "كلمات قصيرة تحميك طول اليوم من الشرّ.", action: "اقرأ آية الكرسي بعد كلّ صلاة مفروضة وقبل النوم.", verse: "«من قرأ آية الكرسي دبر كل صلاة مكتوبة لم يمنعه من دخول الجنة إلا أن يموت» [النسائي]" },
    en: { title: "Morning & evening remembrance", focus: "Worship", body: "Short words that protect you all day from harm.", action: "Recite Ayat al-Kursī after every obligatory prayer and before sleeping.", verse: "\"Whoever recites Ayat al-Kursī after every obligatory prayer, only death separates him from Paradise.\" (Nasa'i)" },
  },
  {
    day: 13,
    ar: { title: "الدعاء — سلاح المؤمن", focus: "العبادة", body: "ادعُ الله بأيّ لغة، بأيّ كلام. هو أقرب إليك من حبل الوريد.", action: "ادعُ الله ٣ دعوات محدّدة اليوم.", verse: "﴿ادْعُونِي أَسْتَجِبْ لَكُمْ﴾ [غافر: 60]" },
    en: { title: "Duʿāʾ — the believer's weapon", focus: "Worship", body: "Call on Allah in any language, in your own words. He is nearer to you than your jugular vein.", action: "Make three specific duʿās today.", verse: "\"Call on Me, I will answer you.\" (40:60)" },
  },
  {
    day: 14,
    ar: { title: "قراءة القرآن يوميًّا", focus: "العبادة", body: "صفحة واحدة يوميًّا تكفي للبداية. بترجمة تفهمها.", action: "اقرأ نصف صفحة من سورة البقرة أو الكهف.", verse: "«اقرءوا القرآن فإنه يأتي يوم القيامة شفيعًا لأصحابه» [مسلم]" },
    en: { title: "Daily Qur'an reading", focus: "Worship", body: "One page a day is enough at first. With a translation you understand.", action: "Read half a page from Sūrah al-Baqarah or al-Kahf.", verse: "\"Read the Qur'an — it will come as an intercessor for its companions on Judgment Day.\" (Muslim)" },
  },
  {
    day: 15,
    ar: { title: "الصلاة في وقتها", focus: "العبادة", body: "أحبّ الأعمال إلى الله. حمّل تطبيقًا للأوقات في مدينتك.", action: "حمّل تطبيق مواقيت الصلاة (Muslim Pro، أذان، أو ما شابه).", verse: "«أحبّ العمل إلى الله الصلاة على وقتها» [متّفق عليه]" },
    en: { title: "Prayer on time", focus: "Worship", body: "The most beloved deed to Allah. Install a prayer times app for your city.", action: "Install a prayer times app (Muslim Pro, Athan, etc.).", verse: "\"The most beloved deed to Allah is prayer at its time.\" (Bukhari & Muslim)" },
  },
  {
    day: 16,
    ar: { title: "المسجد — بيت المؤمن", focus: "العبادة", body: "زر أقرب مسجد. سلّم على الإمام، عرّف عن نفسك.", action: "زر مسجدًا اليوم أو هذا الأسبوع.", verse: "«من غدا إلى المسجد أو راح أعدّ الله له في الجنة نُزُلًا» [متّفق عليه]" },
    en: { title: "The mosque — home of the believer", focus: "Worship", body: "Visit the nearest mosque. Greet the imam, introduce yourself.", action: "Visit a mosque today or this week.", verse: "\"Whoever goes to the mosque, Allah prepares a dwelling for him in Paradise.\" (Bukhari & Muslim)" },
  },
  {
    day: 17,
    ar: { title: "الزكاة والصدقة", focus: "العبادة", body: "الزكاة ٢.٥٪ من المال المدَّخر إذا بلغ النصاب (قيمة ٨٥ غرامًا من الذهب تقريبًا) ومرّت عليه سنة هجريّة. الصدقة في أيّ وقت، بأيّ مبلغ.", action: "تصدّق بأيّ مبلغ اليوم — حتى دولار واحد.", verse: "«ما نقصت صدقة من مال» [مسلم]" },
    en: { title: "Zakat & charity", focus: "Worship", body: "Zakat is 2.5% on savings that reach the nisab (about the value of 85 g of gold) and are held for a lunar year. Charity is any time, any amount.", action: "Give any charity today — even one dollar.", verse: "\"Charity does not decrease wealth.\" (Muslim)" },
  },
  {
    day: 18,
    ar: { title: "الصوم — تدريب النفس", focus: "العبادة", body: "رمضان شهر الصوم. يمكن صوم الاثنين والخميس تطوّعًا للتدرّب.", action: "جرّب صوم يوم واحد هذا الأسبوع (فجر إلى مغرب).", verse: "﴿يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ﴾ [البقرة: 183]" },
    en: { title: "Fasting — training the soul", focus: "Worship", body: "Ramadan is the month of fasting. You can also fast Mondays & Thursdays voluntarily to practice.", action: "Try fasting one day this week (dawn to sunset).", verse: "\"O believers, fasting is prescribed for you.\" (2:183)" },
  },
  {
    day: 19,
    ar: { title: "الاستغفار", focus: "العبادة", body: "«أستغفر الله» — كلمتان تفتحان أبواب الرحمة.", action: "قل «أستغفر الله» ١٠٠ مرة اليوم.", verse: "﴿اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا﴾ [نوح: 10]" },
    en: { title: "Seeking forgiveness", focus: "Worship", body: "\"Astaghfirullāh\" — one word that opens the doors of mercy.", action: "Say \"Astaghfirullāh\" 100 times today.", verse: "\"Seek forgiveness from your Lord — indeed, He is ever-Forgiving.\" (71:10)" },
  },
  {
    day: 20,
    ar: { title: "الجمعة — عيد الأسبوع", focus: "العبادة", body: "صلاة الجمعة واجبة على الرجل. أفضل يوم في الأسبوع.", action: "خطّط لحضور صلاة الجمعة القادمة.", verse: "«خير يوم طلعت عليه الشمس يوم الجمعة» [مسلم]" },
    en: { title: "Friday — the weekly Eid", focus: "Worship", body: "Friday prayer is obligatory on men. The best day of the week.", action: "Plan to attend the next Friday prayer.", verse: "\"The best day the sun has risen upon is Friday.\" (Muslim)" },
  },
  // Character & Family
  {
    day: 21,
    ar: { title: "الصدق — أساس الأخلاق", focus: "الأخلاق والأسرة", body: "المسلم لا يكذب. الصدق ينجيك، والكذب يهلكك.", action: "راقب لسانك اليوم. تجنّب أيّ كذبة صغيرة.", verse: "«عليكم بالصدق فإن الصدق يهدي إلى البرّ» [متّفق عليه]" },
    en: { title: "Honesty — the base of character", focus: "Character & Family", body: "A Muslim does not lie. Truth saves you; lying destroys you.", action: "Watch your tongue today. Avoid any small lie.", verse: "\"Stick to truthfulness — for truth leads to righteousness.\" (Bukhari & Muslim)" },
  },
  {
    day: 22,
    ar: { title: "برّ الوالدين", focus: "الأخلاق والأسرة", body: "حتى لو كانا غير مسلمَين — البرّ واجب، لا الطاعة في المعصية.", action: "اتّصل بوالديك اليوم. لا تخبرهم بإسلامك إذا كان يؤذيهم — بل أظهر الأخلاق أوّلًا.", verse: "﴿وَبِالْوَالِدَيْنِ إِحْسَانًا﴾ [الإسراء: 23]" },
    en: { title: "Kindness to parents", focus: "Character & Family", body: "Even if non-Muslim — kindness is obligatory; obedience only in what does not disobey Allah.", action: "Call your parents today. Do not reveal your Islam if it will hurt them — show character first.", verse: "\"And to parents, be kind.\" (17:23)" },
  },
  {
    day: 23,
    ar: { title: "متى وكيف تخبر عائلتك؟", focus: "الأخلاق والأسرة", body: "لا تتسرّع. أظهر التحسّن أوّلًا — أخلاقًا، هدوءًا، احترامًا. ثم أخبرهم بحكمة.", action: "اكتب في دفترك: كيف ستخبر عائلتك؟ متى؟", verse: "﴿ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ﴾ [النحل: 125]" },
    en: { title: "When & how to tell your family", focus: "Character & Family", body: "Do not rush. Show improvement first — in character, calm, respect. Then tell them wisely.", action: "Write in your journal: how will you tell your family? When?", verse: "\"Invite to the way of your Lord with wisdom.\" (16:125)" },
  },
  {
    day: 24,
    ar: { title: "الأصدقاء والبيئة", focus: "الأخلاق والأسرة", body: "«المرء على دين خليله». ابحث عن مسلمين طيّبين. أبعد نفسك عن الخمر والمنكرات.", action: "ابحث عن حلقة/مجموعة مسلمين جدد في مدينتك.", verse: "«المرء على دين خليله فلينظر أحدكم من يخالل» [الترمذي]" },
    en: { title: "Friends & environment", focus: "Character & Family", body: "\"A person follows the religion of his friend.\" Find good Muslims. Stay away from alcohol and vice.", action: "Look for a new-Muslim circle or group in your city.", verse: "\"A person is on the religion of his friend — so let each look at whom he befriends.\" (Tirmidhi)" },
  },
  {
    day: 25,
    ar: { title: "اللباس والحياء", focus: "الأخلاق والأسرة", body: "الحياء من الإيمان. اللباس ساتر، محترم، غير لافت. للمرأة: الحجاب فريضة؛ ومن شقّ عليها الالتزام فلتستعن بالله وتجاهد نفسها برفق، ولا تيأس.", action: "راجع خزانتك — احتفظ بما يوافق الحياء.", verse: "«الحياء من الإيمان» [متّفق عليه]" },
    en: { title: "Dress & modesty", focus: "Character & Family", body: "Modesty is part of faith. Dress that covers, respects, does not draw attention. For women: the hijab is an obligation; if it feels hard, seek Allah's help and strive gently — never despair.", action: "Review your wardrobe — keep what fits modesty.", verse: "\"Modesty is part of faith.\" (Bukhari & Muslim)" },
  },
  {
    day: 26,
    ar: { title: "الغضب والصبر", focus: "الأخلاق والأسرة", body: "«ليس الشديد بالصرعة، إنما الشديد الذي يملك نفسه عند الغضب».", action: "عند الغضب اليوم: قل «أعوذ بالله من الشيطان الرجيم»، اجلس، اشرب ماءً.", verse: "﴿وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ﴾ [آل عمران: 134]" },
    en: { title: "Anger & patience", focus: "Character & Family", body: "\"The strong one is not the one who wrestles well, but the one who controls himself in anger.\"", action: "When angry today: say \"Aʿūdhu billāh min ash-shayṭān ar-rajīm,\" sit, drink water.", verse: "\"Those who restrain anger and pardon people.\" (3:134)" },
  },
  {
    day: 27,
    ar: { title: "المال الحلال", focus: "الأخلاق والأسرة", body: "لا رِبا، لا غشّ، لا سرقة، لا قِمار. الرزق الحلال بركة.", action: "راجع دخلك: هل فيه ربا أو حرام؟ لا تدخل في معاملة ربويّة جديدة، واسأل عالمًا موثوقًا عن التزاماتك القائمة.", verse: "﴿يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَذَرُوا مَا بَقِيَ مِنَ الرِّبَا﴾ [البقرة: 278]" },
    en: { title: "Halal income", focus: "Character & Family", body: "No riba (interest), no cheating, no theft, no gambling. Halal earnings bring blessing.", action: "Review your income: any interest or haram? Enter no new interest-based dealings, and ask a trusted scholar about existing commitments.", verse: "\"O believers, fear Allah and leave what remains of interest.\" (2:278)" },
  },
  {
    day: 28,
    ar: { title: "الزواج والعلاقات", focus: "الأخلاق والأسرة", body: "الإسلام يحرّم العلاقات خارج الزواج. الزواج طريق الطهر والسكينة.", action: "إن كنت في علاقة غير شرعيّة: استخر الله، شاور إمامًا موثوقًا.", verse: "﴿وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا﴾ [الروم: 21]" },
    en: { title: "Marriage & relationships", focus: "Character & Family", body: "Islam forbids relationships outside marriage. Marriage is the path of purity and tranquility.", action: "If in a non-marital relationship: pray istikhāra, consult a trusted imam.", verse: "\"Among His signs is that He created for you spouses from yourselves.\" (30:21)" },
  },
  {
    day: 29,
    ar: { title: "التوبة النصوح", focus: "الأخلاق والأسرة", body: "من ذنب وقعت فيه: توقّف، ندم، عزم ألّا تعود، وردّ الحقوق إن كانت.", action: "اذكر ذنبًا واحدًا تريد تركه اليوم — واعزم.", verse: "﴿إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ﴾ [البقرة: 222]" },
    en: { title: "Sincere repentance", focus: "Character & Family", body: "For any sin: stop it, feel regret, resolve not to return, and return rights owed if any.", action: "Name one sin you want to leave today — and resolve.", verse: "\"Indeed, Allah loves those who repent.\" (2:222)" },
  },
  {
    day: 30,
    ar: { title: "شكر النعم", focus: "الأخلاق والأسرة", body: "الهداية أعظم نعمة. اشكر الله كلّ يوم على الإسلام.", action: "اكتب ٥ نعم عندك — أوّلها: الإسلام.", verse: "﴿لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ﴾ [إبراهيم: 7]" },
    en: { title: "Gratitude", focus: "Character & Family", body: "Guidance is the greatest gift. Thank Allah every day for Islam.", action: "Write 5 blessings you have — first: Islam.", verse: "\"If you are grateful, I will surely increase you.\" (14:7)" },
  },
  // Community & growth
  {
    day: 31,
    ar: { title: "طلب العلم", focus: "المجتمع والنمو", body: "لا تتوقّف عن التعلّم. كتاب صغير، فيديو موثّق، درس أسبوعيّ.", action: "اختر كتابًا واحدًا للمسلم الجديد وابدأه.", verse: "«طلب العلم فريضة على كلّ مسلم» [ابن ماجه]" },
    en: { title: "Seeking knowledge", focus: "Community & Growth", body: "Never stop learning. A short book, a trusted video, a weekly class.", action: "Pick one book for new Muslims and begin it.", verse: "\"Seeking knowledge is an obligation on every Muslim.\" (Ibn Mājah)" },
    resource: "https://islamhouse.com/",
  },
  {
    day: 32,
    ar: { title: "الحذر من الفرق الضّالة", focus: "المجتمع والنمو", body: "التزم منهج أهل السنّة والجماعة. احذر من يدّعي نبوّة بعد محمد ﷺ (كالقاديانيّة والبهائيّة).", action: "راجع صفحتنا «فرق ضالّة» على الموقع.", verse: "«افترقت اليهود على إحدى وسبعين فرقة… وستفترق أمّتي على ثلاث وسبعين» [أبو داود]" },
    en: { title: "Beware deviant sects", focus: "Community & Growth", body: "Follow Ahl al-Sunnah wa al-Jamāʿah. Beware anyone claiming prophethood after Muhammad ﷺ (Qadianis, Bahais).", action: "Read our \"Deviant Sects\" page on this site.", verse: "\"The Jews split into 71 sects… my nation will split into 73.\" (Abu Dāwūd)" },
  },
  {
    day: 33,
    ar: { title: "الدعوة بالحال", focus: "المجتمع والنمو", body: "أخلاقك أوّل دعوة. لا تجادل — أظهر الإسلام بسلوكك.", action: "افعل إحسانًا لغير مسلم اليوم — دون كلام عن الدين.", verse: "﴿وَقُولُوا لِلنَّاسِ حُسْنًا﴾ [البقرة: 83]" },
    en: { title: "Silent daʿwah", focus: "Community & Growth", body: "Your character is the first daʿwah. Do not argue — show Islam by behavior.", action: "Do a kindness to a non-Muslim today — with no religious talk.", verse: "\"Speak kindly to people.\" (2:83)" },
  },
  {
    day: 34,
    ar: { title: "الصبر على الابتلاء", focus: "المجتمع والنمو", body: "قد تفقد أصدقاء، عملًا، أو دعم عائلة. الله يعوّض من صبر.", action: "اكتب ابتلاءً واحدًا واصبر عليه هذا الأسبوع.", verse: "﴿وَبَشِّرِ الصَّابِرِينَ﴾ [البقرة: 155]" },
    en: { title: "Patience through trials", focus: "Community & Growth", body: "You may lose friends, work, or family support. Allah compensates those who are patient.", action: "Write one trial and be patient with it this week.", verse: "\"Give glad tidings to the patient.\" (2:155)" },
  },
  {
    day: 35,
    ar: { title: "الجنة والنار — الغاية", focus: "المجتمع والنمو", body: "الدنيا قصيرة، الآخرة أبديّة. اعمل لما يبقى.", action: "تخيّل الجنة ٥ دقائق اليوم — كوقود لعملك.", verse: "﴿وَمَا الْحَيَاةُ الدُّنْيَا إِلَّا مَتَاعُ الْغُرُورِ﴾ [آل عمران: 185]" },
    en: { title: "Paradise & Fire — the goal", focus: "Community & Growth", body: "This life is short; the next is eternal. Work for what remains.", action: "Reflect on Paradise for 5 minutes today — as fuel for your actions.", verse: "\"The life of this world is nothing but the enjoyment of delusion.\" (3:185)" },
  },
  {
    day: 36,
    ar: { title: "اسم عربيّ إسلاميّ (اختياريّ)", focus: "المجتمع والنمو", body: "ليس شرطًا لتغيير اسمك. إذا أردت، اختر اسمًا يحمل معنى طيّبًا (عبد الله، عبد الرحمن…).", action: "ابحث عن اسم إسلاميّ ومعناه. لا تلزم نفسك.", verse: "«إنّ أحبّ أسمائكم إلى الله عبد الله وعبد الرحمن» [مسلم]" },
    en: { title: "An Arabic Islamic name (optional)", focus: "Community & Growth", body: "You do not have to change your name. If you wish, pick one with a good meaning (ʿAbdullāh, ʿAbdurraḥmān…).", action: "Look up an Islamic name and its meaning. Not obligatory.", verse: "\"The most beloved of your names to Allah are ʿAbdullāh and ʿAbd ar-Raḥmān.\" (Muslim)" },
  },
  {
    day: 37,
    ar: { title: "الحجّ — الحلم البعيد", focus: "المجتمع والنمو", body: "مرّة في العمر لمن استطاع. ادّخر، خطّط، وادعُ الله.", action: "شاهد فيديو عن الحجّ. تخيّل نفسك عند الكعبة.", verse: "﴿وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا﴾ [آل عمران: 97]" },
    en: { title: "Hajj — the distant dream", focus: "Community & Growth", body: "Once in a lifetime, for those able. Save, plan, and pray.", action: "Watch a video about Hajj. Imagine yourself at the Kaʿbah.", verse: "\"Pilgrimage to the House is a duty owed to Allah by those able to find a way.\" (3:97)" },
  },
  {
    day: 38,
    ar: { title: "أنت داعية الآن", focus: "المجتمع والنمو", body: "لست وحدك. غيرك يبحث عن الحقّ. كن جسرًا — بلطف.", action: "شارك رابط «الفرقان» مع صديق باحث.", verse: "﴿وَمَنْ أَحْسَنُ قَوْلًا مِّمَّن دَعَا إِلَى اللَّهِ﴾ [فصّلت: 33]" },
    en: { title: "You are a caller now", focus: "Community & Growth", body: "You are not alone. Others are searching for truth. Be a bridge — gently.", action: "Share the Al-Furqan link with a seeking friend.", verse: "\"Who is better in speech than one who calls to Allah?\" (41:33)" },
  },
  {
    day: 39,
    ar: { title: "مراجعة الرحلة", focus: "المجتمع والنمو", body: "٤٠ يومًا مرّت. اكتب: ماذا تعلّمت؟ ما الأصعب؟ ما الأجمل؟", action: "اكتب مذكّرة عن رحلتك واحتفظ بها.", verse: "﴿فَاذْكُرُونِي أَذْكُرْكُمْ﴾ [البقرة: 152]" },
    en: { title: "Reviewing the journey", focus: "Community & Growth", body: "40 days have passed. Write: what did you learn? What was hardest? Most beautiful?", action: "Write a journal entry about your journey and keep it.", verse: "\"Remember Me, I will remember you.\" (2:152)" },
  },
  {
    day: 40,
    ar: {
      title: "الاستمرار — الرحلة تبدأ الآن",
      focus: "المجتمع والنمو",
      body: "٤٠ يومًا أساس، لا نهاية. الإسلام حياة كاملة. استمرّ في الصلاة، القرآن، والصحبة الطيّبة. نحن هنا دومًا.",
      action: "التزم بشيءٍ واحدٍ ثابت اليوم فصاعدًا (مثلًا: صلاة الفجر يوميًّا).",
      verse: "«أحبّ الأعمال إلى الله أدومها وإن قلّ» [متّفق عليه]",
    },
    en: {
      title: "Continuing — the journey begins now",
      focus: "Community & Growth",
      body: "40 days are a foundation, not an end. Islam is a whole life. Keep prayer, Qur'an, good company. We are always here.",
      action: "Commit to one constant thing from today onward (e.g., Fajr daily).",
      verse: "\"The most beloved deeds to Allah are the most constant, even if small.\" (Bukhari & Muslim)",
    },
    resource: "https://islamhouse.com/",
  },
];

export function getDay(day: number): DayLesson | undefined {
  return FOLLOW_UP_PLAN.find((d) => d.day === day);
}

export const TOTAL_DAYS = FOLLOW_UP_PLAN.length;
