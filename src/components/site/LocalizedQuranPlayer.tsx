import { useRef, useState } from "react";
import { Play, Pause, Headphones } from "lucide-react";

type LangCode = "es" | "fr" | "de" | "pt" | "ru" | "hi" | "zh" | "ja" | "el" | "en";

type Track = {
  id: string;
  arName: string;
  src: string;
  arabic: string;
  translit: string;
};

const TRACKS: Track[] = [
  {
    id: "fatiha",
    arName: "الفاتحة",
    src: "https://server8.mp3quran.net/afs/001.mp3",
    arabic:
      "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
    translit:
      "Bismillāhi r-Raḥmāni r-Raḥīm · Al-ḥamdu lillāhi rabbi l-ʿālamīn · Ar-Raḥmāni r-Raḥīm · Māliki yawmi d-dīn · Iyyāka naʿbudu wa iyyāka nastaʿīn · Ihdinā ṣ-ṣirāṭa l-mustaqīm · Ṣirāṭa lladhīna anʿamta ʿalayhim ghayri l-maghḍūbi ʿalayhim wa la ḍ-ḍāllīn.",
  },
  {
    id: "ikhlas",
    arName: "الإخلاص",
    src: "https://server8.mp3quran.net/afs/112.mp3",
    arabic:
      "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
    translit:
      "Qul huwa Llāhu aḥad · Allāhu ṣ-ṣamad · Lam yalid wa lam yūlad · Wa lam yakun lahu kufuwan aḥad.",
  },
];

// Full translations of the two surahs per language.
const TR: Record<LangCode, Record<"fatiha" | "ikhlas", string>> = {
  es: {
    fatiha:
      "En el nombre de Allah, el Compasivo, el Misericordioso. Alabado sea Allah, Señor de los mundos. El Compasivo, el Misericordioso. Soberano del Día del Juicio. A Ti solo adoramos y a Ti solo pedimos ayuda. Guíanos por el camino recto — el camino de quienes has favorecido, no de los que incurrieron en Tu ira ni de los extraviados.",
    ikhlas:
      "Di: Él es Allah, Uno. Allah, el Eterno, del que todo depende. No engendra ni ha sido engendrado. Y nadie es igual a Él.",
  },
  fr: {
    fatiha:
      "Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux. Louange à Allah, Seigneur des mondes. Le Tout Miséricordieux, le Très Miséricordieux. Maître du Jour du Jugement. C'est Toi que nous adorons, c'est de Toi que nous implorons secours. Guide-nous dans le droit chemin — le chemin de ceux que Tu as comblés de faveurs, non de ceux qui ont subi Ta colère ni des égarés.",
    ikhlas:
      "Dis : Il est Allah, l'Unique. Allah, le Seul à être imploré pour ce que nous désirons. Il n'a jamais engendré, n'a pas été engendré. Et nul n'est égal à Lui.",
  },
  de: {
    fatiha:
      "Im Namen Allahs, des Allerbarmers, des Barmherzigen. (Alles) Lob gehört Allah, dem Herrn der Welten. Dem Allerbarmer, dem Barmherzigen. Dem Herrscher am Tag des Gerichts. Dir allein dienen wir, und zu Dir allein flehen wir um Hilfe. Leite uns den geraden Weg — den Weg derer, denen Du Gunst erwiesen hast, nicht derer, die Zorn erregen, und nicht der Irregehenden.",
    ikhlas:
      "Sag: Er ist Allah, ein Einer. Allah, der Überlegene. Er hat nicht gezeugt und ist nicht gezeugt worden. Und niemand ist Ihm ebenbürtig.",
  },
  pt: {
    fatiha:
      "Em nome de Allah, o Clemente, o Misericordioso. Louvado seja Allah, Senhor dos mundos. O Clemente, o Misericordioso. Soberano do Dia do Juízo. Só a Ti adoramos e só a Ti pedimos ajuda. Guia-nos ao caminho reto — o caminho daqueles a quem agraciaste, não dos que incorreram em Tua ira nem dos extraviados.",
    ikhlas:
      "Dize: Ele é Allah, Único. Allah, o Eterno, do qual tudo depende. Não gerou nem foi gerado. E ninguém é igual a Ele.",
  },
  ru: {
    fatiha:
      "Именем Аллаха, Милостивого, Милосердного. Хвала Аллаху, Господу миров. Милостивому, Милосердному. Владыке Дня воздаяния. Тебе одному мы поклоняемся и Тебя одного молим о помощи. Веди нас прямым путём — путём тех, кого Ты облагодетельствовал, не тех, на кого пал гнев, и не заблудших.",
    ikhlas:
      "Скажи: Он — Аллах Единый. Аллах Самодостаточный. Он не родил и не был рождён. И нет никого равного Ему.",
  },
  hi: {
    fatiha:
      "अल्लाह के नाम से जो अत्यंत कृपाशील और दयावान् है। सब प्रशंसा अल्लाह के लिए है, जो सारे संसारों का पालनहार है। अत्यंत कृपाशील, दयावान् है। न्याय के दिन का मालिक है। हम केवल तेरी ही उपासना करते हैं और केवल तुझी से मदद माँगते हैं। हमें सीधे मार्ग पर चला — उनका मार्ग जिन पर तूने अनुग्रह किया, न कि उनका जिन पर तेरा क्रोध हुआ और न ही भटके हुओं का।",
    ikhlas:
      "कहो: वह अल्लाह एक है। अल्लाह निरपेक्ष है। न किसी को जन्म दिया, न किसी से जन्मा है। और कोई उसके समान नहीं।",
  },
  zh: {
    fatiha:
      "奉至仁至慈的真主之名。一切赞颂,全归真主,众世界的主。至仁至慈的主。报应日的主。我们只崇拜你,只求你佑助。求你引导我们上正路——你所施恩者的道路,不是受谴怒者的道路,也不是迷误者的道路。",
    ikhlas:
      "你说:他是真主,是独一的主。真主是万物所依赖的。他没有生育,也没有被生。没有任何物可以做他的匹敌。",
  },
  ja: {
    fatiha:
      "慈悲あまねく慈愛深きアッラーの御名において。万有の主、アッラーにこそ凡ての称讃あれ。慈悲あまねく慈愛深き御方。審判の日の主宰者に。わたしたちはあなたにのみ崇め仕え、あなたにのみ御助けを請い願う。わたしたちを正しい道に導きたまえ——あなたが恵みを下された人々の道に、御怒りを受けし者、また踏み迷える人々の道ではなく。",
    ikhlas:
      "言え:彼はアッラー、唯一なる御方。アッラーは自足され、すべては彼に依る。御産みなさらないし、産まれられたのでもない。彼に比べ得る何ものもない。",
  },
  el: {
    fatiha:
      "Στο όνομα του Αλλάχ, του Παντελεήμονα, του Πολυεύσπλαχνου. Δόξα στον Αλλάχ, τον Κύριο των κόσμων. Τον Παντελεήμονα, τον Πολυεύσπλαχνο. Τον Κύριο της Ημέρας της Κρίσεως. Μόνο Εσένα λατρεύουμε και μόνο από Σένα ζητούμε βοήθεια. Οδήγησέ μας στον ίσιο δρόμο — τον δρόμο εκείνων που ευνόησες, όχι εκείνων που δέχτηκαν την οργή Σου, ούτε των πλανημένων.",
    ikhlas:
      "Πες: Αυτός είναι ο Αλλάχ, ο Ένας. Ο Αλλάχ, ο Αιώνιος, από τον οποίο εξαρτώνται τα πάντα. Δεν γέννησε ούτε γεννήθηκε. Και κανείς δεν είναι όμοιός Του.",
  },
  en: {
    fatiha:
      "In the name of Allah, the Most Merciful, the Especially Merciful. All praise is due to Allah, Lord of the worlds. The Most Merciful, the Especially Merciful. Sovereign of the Day of Recompense. It is You we worship and You we ask for help. Guide us to the straight path — the path of those You have blessed, not of those who earned anger, nor of those who went astray.",
    ikhlas:
      "Say: He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor is born, and none is comparable to Him.",
  },
};

const UI: Record<LangCode, { title: string; sub: string; listen: string; more: string }> = {
  es: { title: "La Palabra de Dios — escucha y lee", sub: "Recitado por Sh. Mishary Al-Afasy · con traducción en tu idioma", listen: "Escuchar", more: "Leer el Corán completo" },
  fr: { title: "La Parole de Dieu — écoutez et lisez", sub: "Récité par Sh. Mishary Al-Afasy · avec traduction dans votre langue", listen: "Écouter", more: "Lire le Coran complet" },
  de: { title: "Das Wort Gottes — hören und lesen", sub: "Rezitiert von Sh. Mishary Al-Afasy · mit Übersetzung in deiner Sprache", listen: "Hören", more: "Den vollständigen Koran lesen" },
  pt: { title: "A Palavra de Deus — ouça e leia", sub: "Recitado pelo Sh. Mishary Al-Afasy · com tradução no seu idioma", listen: "Ouvir", more: "Ler o Alcorão completo" },
  ru: { title: "Слово Бога — слушайте и читайте", sub: "Читает шейх Мишари аль-Афаси · с переводом на ваш язык", listen: "Слушать", more: "Читать Коран полностью" },
  hi: { title: "ईश्वर की वाणी — सुनें और पढ़ें", sub: "क़ारी शेख़ मिशारी अल-अफ़ासी · आपकी भाषा में अनुवाद के साथ", listen: "सुनें", more: "पूरा क़ुरआन पढ़ें" },
  zh: { title: "真主的话语 — 聆听与阅读", sub: "由米沙里·阿法西 谢赫诵读 · 附您的语言译文", listen: "聆听", more: "阅读全本《古兰经》" },
  ja: { title: "神の言葉 — 聴いて読む", sub: "ミシャリ・アル=アファシ師の朗誦 · あなたの言語の訳文つき", listen: "聴く", more: "クルアーン全文を読む" },
  el: { title: "Ο Λόγος του Θεού — άκουσε και διάβασε", sub: "Απαγγελία από τον Sh. Mishary Al-Afasy · με μετάφραση στη γλώσσα σου", listen: "Άκουσε", more: "Διάβασε ολόκληρο το Κοράνιο" },
  en: { title: "The Word of God — listen & read", sub: "Recited by Sh. Mishary Al-Afasy · with translation in your language", listen: "Listen", more: "Read the full Qur'an" },
};

export function LocalizedQuranPlayer({ lang }: { lang: LangCode }) {
  const [active, setActive] = useState<string | null>(null);
  const audios = useRef<Record<string, HTMLAudioElement | null>>({});
  const ui = UI[lang] ?? UI.en;
  const trans = TR[lang] ?? TR.en;

  function toggle(id: string) {
    const el = audios.current[id];
    if (!el) return;
    Object.entries(audios.current).forEach(([k, a]) => {
      if (a && k !== id) {
        a.pause();
        a.currentTime = 0;
      }
    });
    if (active === id) {
      el.pause();
      setActive(null);
    } else {
      el.play().catch(() => setActive(null));
      setActive(id);
    }
  }

  return (
    <section id="listen" className="py-24 px-6 bg-secondary/40">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">
            QURAN
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-3 font-display text-balance">
            {ui.title}
          </h2>
          <p className="text-sm text-muted-foreground">{ui.sub}</p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        <div className="space-y-5">
          {TRACKS.map((t) => {
            const playing = active === t.id;
            const translation = trans[t.id as "fatiha" | "ikhlas"];
            return (
              <div
                key={t.id}
                className="rounded-2xl border border-border/60 bg-background p-6 md:p-7 hover:border-gold/40 transition-colors"
              >
                <div className="flex items-center gap-5">
                  <button
                    onClick={() => toggle(t.id)}
                    aria-label={ui.listen}
                    className="shrink-0 w-14 h-14 rounded-full bg-gold-gradient text-primary flex items-center justify-center hover:shadow-glow transition-shadow"
                  >
                    {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className="font-arabic text-2xl font-bold text-primary" dir="rtl" lang="ar">
                      {t.arName}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1 italic" dir="ltr">
                      {t.translit}
                    </div>
                  </div>
                </div>

                <p className="font-arabic text-lg md:text-2xl text-primary leading-[2.4] mt-5 border-t border-border/40 pt-5" dir="rtl" lang="ar">
                  {t.arabic}
                </p>
                <p className="text-sm md:text-base text-foreground/80 leading-relaxed mt-4">
                  {translation}
                </p>

                <audio
                  ref={(el) => {
                    audios.current[t.id] = el;
                  }}
                  src={t.src}
                  onEnded={() => setActive(null)}
                  preload="none"
                />
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href={`https://quran.com/1?translations=${
              { es: 83, fr: 31, de: 27, pt: 43, ru: 79, hi: 60, zh: 56, ja: 35, el: 47, en: 20 }[lang] ?? 20
            }`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-gradient text-emerald-foreground text-sm font-semibold hover:scale-[1.02] transition"
          >
            <Headphones className="w-4 h-4" />
            {ui.more} — quran.com
          </a>
        </div>
      </div>
    </section>
  );
}
