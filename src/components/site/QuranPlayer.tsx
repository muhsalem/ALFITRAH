import { useRef, useState } from "react";
import { Play, Pause } from "lucide-react";

type Track = {
  id: string;
  arName: string;
  enName: string;
  src: string;
  translation: string;
};

const TRACKS: Track[] = [
  {
    id: "fatiha",
    arName: "سورة الفاتحة",
    enName: "Al-Fātiḥa · The Opening",
    src: "https://server8.mp3quran.net/afs/001.mp3",
    translation:
      "In the name of Allah, the Most Merciful — All praise is for Allah, Lord of all worlds — The Most Merciful — Master of the Day of Judgment — You alone we worship, You alone we ask for help — Guide us to the straight path — The path of those You have blessed, not of those who earned anger, nor of those who went astray.",
  },
  {
    id: "ikhlas",
    arName: "سورة الإخلاص",
    enName: "Al-Ikhlāṣ · Pure Sincerity",
    src: "https://server8.mp3quran.net/afs/112.mp3",
    translation:
      "Say: He is Allah, the One — Allah, the Eternal Refuge — He neither begets nor is born — And none is comparable to Him.",
  },
];

export function QuranPlayer({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const [active, setActive] = useState<string | null>(null);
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
      el.play();
      setActive(t.id);
    }
  }

  const title =
    lang === "ar" ? "اسمع كلامَ الله" : "Listen to the Word of God";
  const sub =
    lang === "ar"
      ? "بصوت الشيخ مشاري راشد العفاسي — تلاوة هادئة بترجمة معاني"
      : "Recited by Sh. Mishary Rashid Al-Afasy — with English meaning";

  return (
    <section id="listen" className="py-24 md:py-28 px-6 bg-secondary/40">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">
            LISTEN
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
                    <div className="font-arabic text-2xl font-bold text-primary">
                      {t.arName}
                    </div>
                    <div className="text-xs text-muted-foreground tracking-wide mt-1" dir="ltr">
                      {t.enName}
                    </div>
                  </div>
                </div>
                <p
                  className="text-sm md:text-base text-foreground/75 leading-relaxed mt-5 italic border-t border-border/40 pt-4"
                  dir="ltr"
                >
                  {t.translation}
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
      </div>
    </section>
  );
}
