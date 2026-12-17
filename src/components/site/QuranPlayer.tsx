import { useRef, useState } from "react";
import { Play, Pause, BookOpen, Headphones, ExternalLink } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { ReciterPicker } from "@/components/site/ReciterPicker";
import { QURAN_RECITERS, quranAudioUrl, type QuranReciter } from "@/lib/quran-reciters";
import { FavoriteVerseButton } from "@/components/site/FavoriteVerseButton";

type Track = {
  id: string;
  arName: string;
  enName: string;
  arabic: string;
  translation: string;
  ref: string;
  surah: number;
};

const TRACKS: Track[] = [
  {
    id: "fatiha",
    surah: 1,
    arName: "سورة الفاتحة",
    enName: "Al-Fātiḥa · The Opening",
    ref: "1 · 7 آيات",
    arabic:
      "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
    translation:
      "In the name of Allah, the Most Merciful — All praise is for Allah, Lord of all worlds — The Most Merciful — Master of the Day of Judgment — You alone we worship, You alone we ask for help — Guide us to the straight path — The path of those You have blessed, not of those who earned anger, nor of those who went astray.",
  },
  {
    id: "ikhlas",
    surah: 112,
    arName: "سورة الإخلاص",
    enName: "Al-Ikhlāṣ · Pure Sincerity",
    ref: "112 · 4 آيات",
    arabic:
      "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
    translation:
      "Say: He is Allah, the One — Allah, the Eternal Refuge — He neither begets nor is born — And none is comparable to Him.",
  },
  {
    id: "falaq",
    surah: 113,
    arName: "سورة الفلق",
    enName: "Al-Falaq · The Daybreak",
    ref: "113 · 5 آيات",
    arabic:
      "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
    translation:
      "Say: I seek refuge in the Lord of the daybreak — from the evil of what He created — from the evil of darkness when it settles — from the evil of those who blow on knots — and from the evil of the envier when he envies.",
  },
  {
    id: "nas",
    surah: 114,
    arName: "سورة الناس",
    enName: "An-Nās · Mankind",
    ref: "114 · 6 آيات",
    arabic:
      "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ",
    translation:
      "Say: I seek refuge in the Lord of mankind — the King of mankind — the God of mankind — from the evil of the retreating whisperer — who whispers in the breasts of mankind — from jinn and men.",
  },
  {
    id: "kawthar",
    surah: 108,
    arName: "سورة الكوثر",
    enName: "Al-Kawthar · Abundance",
    ref: "108 · 3 آيات",
    arabic:
      "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ ۝ فَصَلِّ لِرَبِّكَ وَانْحَرْ ۝ إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ",
    translation:
      "Indeed, We have granted you Al-Kawthar (abundance) — So pray to your Lord and sacrifice — Indeed, your enemy is the one cut off.",
  },
  {
    id: "asr",
    surah: 103,
    arName: "سورة العصر",
    enName: "Al-ʿAsr · The Time",
    ref: "103 · 3 آيات",
    arabic:
      "وَالْعَصْرِ ۝ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ ۝ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ",
    translation:
      "By time — Indeed, mankind is in loss — Except for those who believe and do righteous deeds, and advise one another to truth, and advise one another to patience.",
  },
];

export function QuranPlayer({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const [active, setActive] = useState<string | null>(null);
  const [mode, setMode] = useState<"listen" | "read">("listen");
  const [reciter, setReciter] = useState<QuranReciter>(QURAN_RECITERS[0]);
  const [audioError, setAudioError] = useState(false);
  const audios = useRef<Record<string, HTMLAudioElement | null>>({});

  function toggle(t: Track) {
    const el = audios.current[t.id];
    if (!el) return;
    Object.entries(audios.current).forEach(([id, a]) => {
      if (a && id !== t.id) {
        a.pause();
        a.currentTime = 0;
      }
    });
    if (active === t.id) {
      el.pause();
      setActive(null);
    } else {
      setAudioError(false);
      el.play().then(() => setActive(t.id)).catch(() => {
        setActive(null);
        setAudioError(true);
      });
    }
  }

  const title = lang === "ar" ? "كلامُ الله — اسمع واقرأ" : "The Word of God — Listen & Read";
  const sub =
    lang === "ar"
      ? `بصوت الشيخ ${reciter.arName} · مع النصّ العربي وترجمة المعاني`
      : `Recited by Sh. ${reciter.enName} · with Arabic text and English meaning`;

  return (
    <section id="listen" className="py-24 md:py-28 px-6 bg-secondary/40">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">
            QURAN
          </div>
          <h2
            className={`text-4xl md:text-5xl font-bold text-primary mb-3 text-balance ${
              lang === "ar" ? "font-arabic" : "font-display"
            }`}
          >
            {title}
          </h2>
          <p className="text-sm text-muted-foreground" dir={lang === "ar" ? "rtl" : "ltr"}>
            {sub}
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        <ReciterPicker lang={lang} value={reciter.id} onChange={(next) => {
          Object.values(audios.current).forEach((audio) => {
            if (audio) { audio.pause(); audio.currentTime = 0; }
          });
          setActive(null);
          setAudioError(false);
          setReciter(next);
        }} />
        {audioError && <p role="alert" className="text-center text-sm text-destructive mb-4">{lang === "ar" ? "تعذّر تشغيل التلاوة. حاول مجددًا أو اختر القارئ الآخر." : "Unable to play. Try again or choose the other reciter."}</p>}

        {/* Mode tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-full border border-border/60 bg-background p-1">
            <button
              onClick={() => setMode("listen")}
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm transition ${
                mode === "listen" ? "bg-gold-gradient text-primary font-semibold" : "text-foreground/70"
              }`}
            >
              <Headphones className="w-4 h-4" />
              {lang === "ar" ? "استمع" : "Listen"}
            </button>
            <button
              onClick={() => setMode("read")}
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm transition ${
                mode === "read" ? "bg-gold-gradient text-primary font-semibold" : "text-foreground/70"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              {lang === "ar" ? "اقرأ" : "Read"}
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {TRACKS.map((t) => {
            const playing = active === t.id;
            return (
              <div
                key={t.id}
                className="rounded-2xl border border-border/60 bg-background p-6 md:p-7 hover:border-gold/40 transition-colors"
              >
                <div className="flex items-center gap-5">
                  <button
                    onClick={() => toggle(t)}
                    aria-label={playing ? "Pause" : "Play"}
                    className="shrink-0 w-14 h-14 rounded-full bg-gold-gradient text-primary flex items-center justify-center hover:shadow-glow transition-shadow"
                  >
                    {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className="font-arabic text-2xl font-bold text-primary">{t.arName}</div>
                    <div className="text-xs text-muted-foreground tracking-wide mt-1 flex items-center gap-2" dir="ltr">
                      <span>{t.enName}</span>
                      <span className="text-gold">·</span>
                      <span>{t.ref}</span>
                    </div>
                  </div>
                </div>

                {mode === "read" && (
                  <>
                    <p className="font-arabic text-xl md:text-2xl text-primary leading-[2.4] text-right mt-6 border-t border-border/40 pt-5" dir="rtl">
                      {t.arabic}
                    </p>
                    <p className="text-sm md:text-base text-foreground/70 leading-relaxed mt-4 italic" dir="ltr">
                      {t.translation}
                    </p>
                  </>
                )}
                {mode === "listen" && (
                  <p className="text-sm text-foreground/70 leading-relaxed mt-5 italic border-t border-border/40 pt-4" dir="ltr">
                    {t.translation}
                  </p>
                )}

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <FavoriteVerseButton
                    lang={lang}
                    verse={{
                      id: `quran:${t.surah}`,
                      arabic: t.arabic,
                      translation: t.translation,
                      refAr: t.arName,
                      refEn: t.enName,
                      url: `https://quran.com/${t.surah}`,
                    }}
                  />
                  <Link
                    to="/favorites"
                    className="text-[11px] text-muted-foreground underline-offset-4 hover:text-gold hover:underline"
                  >
                    {lang === "ar" ? "آياتي المفضّلة" : "My saved verses"}
                  </Link>
                </div>

                <audio
                  ref={(el) => {
                    audios.current[t.id] = el;
                  }}
                  src={quranAudioUrl(reciter, t.surah)}
                  onError={() => { setActive(null); setAudioError(true); }}
                  onEnded={() => setActive(null)}
                  preload="none"
                />
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href="https://quran.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-gradient text-emerald-foreground text-sm font-semibold hover:scale-[1.02] transition"
          >
            <BookOpen className="w-4 h-4" />
            {lang === "ar" ? "اقرأ القرآن كاملًا — quran.com" : "Read the full Quran — quran.com"}
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href="https://mp3quran.net"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border text-sm hover:border-gold/60 transition"
          >
            <Headphones className="w-4 h-4" />
            {lang === "ar" ? "اسمع كل القراء — mp3quran.net" : "All reciters — mp3quran.net"}
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </section>
  );
}
