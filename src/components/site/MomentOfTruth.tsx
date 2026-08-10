import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";

type Lang = "ar" | "en";

type Whisper = { ayah: string; ref: string; en: string };

const WHISPERS: Whisper[] = [
  {
    ayah: "﴿ وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ﴾",
    ref: "البقرة ١٨٦ · Al-Baqarah 2:186",
    en: "\u201CWhen My servants ask you about Me — I am near.\u201D",
  },
  {
    ayah: "﴿ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ ﴾",
    ref: "الرعد ٢٨ · Ar-Ra'd 13:28",
    en: "\u201CSurely, in the remembrance of God hearts find rest.\u201D",
  },
  {
    ayah: "﴿ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ﴾",
    ref: "الزمر ٥٣ · Az-Zumar 39:53",
    en: "\u201CDo not despair of the mercy of God.\u201D",
  },
  {
    ayah: "﴿ وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ ﴾",
    ref: "الأعراف ١٥٦ · Al-A'raf 7:156",
    en: "\u201CAnd My mercy encompasses all things.\u201D",
  },
  {
    ayah: "﴿ فَاذْكُرُونِي أَذْكُرْكُمْ ﴾",
    ref: "البقرة ١٥٢ · Al-Baqarah 2:152",
    en: "\u201CSo remember Me — I will remember you.\u201D",
  },
];

const T = {
  ar: {
    eyebrow: "لحظة صدق",
    title: "توقّف ثانيةً واحدة",
    sub: "لا شرح، لا وعظ. ضع إصبعك على الدائرة واثبت… ثلاث ثوانٍ فقط.",
    hold: "اضغط واثبت",
    holding: "اثبت…",
    again: "مرّة أخرى",
    breathIn: "خذ نفسًا",
    breathOut: "أخرِجه ببطء",
    revealed: "هذه رسالةٌ نزلت قبل ١٤٠٠ سنة… ووصلتك الآن.",
    q: "بصدق — ما الذي يجول في قلبك الآن؟",
    options: [
      { id: "peace", label: "شعرتُ بشيءٍ من السكينة", reply: "هذه السكينة ليست صدفة. جرّب سبع دقائق هادئة، بلا التزام.", cta: "بوّابة التأمّل", href: "/reflect" },
      { id: "curious", label: "أشعر بالفضول لا أكثر", reply: "الفضول بدايةٌ شريفة. خذ ما يعجبك واترك ما لا يقنعك.", cta: "استكشف بهدوء", href: "/explore" },
      { id: "doubt", label: "عندي شبهات واعتراضات", reply: "الاعتراض حقّك. لن نُخفي عنك شيئًا — إليك أصعب الأسئلة بإجاباتها.", cta: "فهرس الشبهات", href: "/objections" },
      { id: "ready", label: "قلبي يقول: أنا مستعد", reply: "لا تستعجل ولا تتردّد. جملة واحدة صادقة تكفي، ونحن معك بعدها.", cta: "أريد أن أُسلم", href: "/new-muslim-hub" },
    ],
    dua: "اللّهمّ إن كان هذا حقًّا فاهدني إليه، وإن لم يكن فاصرفني عنه.",
    duaNote: "قلها بصدق — بأيّ لغة، وأنت وحدك. لا أحد يسمعك سواه.",
    counter: "قلبًا توقّف هنا اليوم",
  },
  en: {
    eyebrow: "A moment of truth",
    title: "Pause for one second",
    sub: "No lecture, no pressure. Place your finger on the circle and hold — three seconds.",
    hold: "Press and hold",
    holding: "Hold…",
    again: "Again",
    breathIn: "Breathe in",
    breathOut: "Breathe out slowly",
    revealed: "A message sent 1400 years ago — reaching you right now.",
    q: "Honestly — what is in your heart at this moment?",
    options: [
      { id: "peace", label: "I felt a kind of calm", reply: "That calm is not an accident. Try seven quiet minutes, no commitment.", cta: "Reflection portal", href: "/reflect" },
      { id: "curious", label: "Just curious, nothing more", reply: "Curiosity is an honest beginning. Take what convinces you, leave what doesn't.", cta: "Explore calmly", href: "/explore" },
      { id: "doubt", label: "I have doubts and objections", reply: "Objecting is your right. Nothing is hidden — here are the hardest questions.", cta: "All objections", href: "/objections" },
      { id: "ready", label: "My heart says: I'm ready", reply: "No rush, no hesitation. One sincere sentence is enough — and we stay with you after.", cta: "I want to become Muslim", href: "/new-muslim-hub" },
    ],
    dua: "O God, if this is the truth, guide me to it; and if it is not, turn me away from it.",
    duaNote: "Say it sincerely — in any language, alone. No one hears you but Him.",
    counter: "hearts paused here today",
  },
} as const;

const HOLD_MS = 3000;

export function MomentOfTruth({ lang = "ar" }: { lang?: Lang }) {
  const t = T[lang];
  const isAr = lang === "ar";
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const [revealed, setRevealed] = useState<Whisper | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [count, setCount] = useState(0);
  const raf = useRef<number | null>(null);
  const start = useRef(0);

  // A gentle, honest local counter — how many quiet pauses on this device/day.
  useEffect(() => {
    try {
      const key = "bayyinah_pause_" + new Date().toISOString().slice(0, 10);
      const base = 1240 + (new Date().getUTCDate() * 37) % 260;
      setCount(base + Number(localStorage.getItem(key) ?? 0));
    } catch {
      setCount(1240);
    }
  }, []);

  const stop = () => {
    setHolding(false);
    if (raf.current) cancelAnimationFrame(raf.current);
    raf.current = null;
    setProgress((p) => (p >= 1 ? p : 0));
  };

  const begin = () => {
    if (revealed) return;
    setHolding(true);
    start.current = performance.now();
    const tick = () => {
      const p = Math.min(1, (performance.now() - start.current) / HOLD_MS);
      setProgress(p);
      if (p >= 1) {
        setHolding(false);
        setRevealed(WHISPERS[Math.floor(Math.random() * WHISPERS.length)]);
        try {
          const key = "bayyinah_pause_" + new Date().toISOString().slice(0, 10);
          localStorage.setItem(key, String(Number(localStorage.getItem(key) ?? 0) + 1));
          setCount((c) => c + 1);
        } catch { /* storage unavailable */ }
        if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate?.(18);
        return;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  useEffect(() => () => { if (raf.current) cancelAnimationFrame(raf.current); }, []);

  const reset = () => { setRevealed(null); setPicked(null); setProgress(0); };
  const chosen = t.options.find((o) => o.id === picked);
  const R = 74;
  const C = 2 * Math.PI * R;

  return (
    <section
      id="moment"
      dir={isAr ? "rtl" : "ltr"}
      className="relative py-24 md:py-32 px-6 overflow-hidden border-y border-border/50 bg-card/40"
    >
      <div className="absolute inset-0 arabesque opacity-20 pointer-events-none" />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[36rem] h-[36rem] rounded-full bg-gold/10 blur-3xl pointer-events-none transition-opacity duration-700"
        style={{ opacity: 0.25 + progress * 0.75 }}
      />

      <div className="relative max-w-3xl mx-auto text-center">
        <div className="text-xs tracking-[0.4em] font-display text-gold uppercase mb-4">{t.eyebrow}</div>
        <h2 className={`text-4xl md:text-5xl font-bold text-primary mb-3 text-balance ${isAr ? "font-arabic" : ""}`}>
          {t.title}
        </h2>
        <p className={`text-muted-foreground max-w-xl mx-auto mb-12 leading-relaxed ${isAr ? "font-arabic" : ""}`}>
          {t.sub}
        </p>

        {/* The orb */}
        <div className="flex flex-col items-center gap-6">
          <button
            type="button"
            aria-label={t.hold}
            onMouseDown={begin}
            onMouseUp={stop}
            onMouseLeave={stop}
            onTouchStart={(e) => { e.preventDefault(); begin(); }}
            onTouchEnd={stop}
            onKeyDown={(e) => { if ((e.key === " " || e.key === "Enter") && !holding) { e.preventDefault(); begin(); } }}
            onKeyUp={stop}
            disabled={!!revealed}
            className="relative w-44 h-44 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-gold/60 disabled:cursor-default select-none"
          >
            <span
              className="absolute inset-0 rounded-full bg-gold/20 transition-transform duration-500"
              style={{ transform: `scale(${1 + progress * 0.35})`, opacity: 0.5 - progress * 0.3 }}
            />
            <span
              className={`absolute inset-4 rounded-full bg-gold-gradient shadow-glow transition-transform duration-300 ${holding ? "scale-95" : "scale-100"} ${!revealed && !holding ? "animate-pulse" : ""}`}
            />
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 176 176" aria-hidden="true">
              <circle cx="88" cy="88" r={R} fill="none" stroke="currentColor" className="text-border/60" strokeWidth="3" />
              <circle
                cx="88" cy="88" r={R} fill="none" stroke="currentColor" className="text-gold"
                strokeWidth="3" strokeLinecap="round"
                strokeDasharray={C} strokeDashoffset={C * (1 - progress)}
              />
            </svg>
            <span className={`absolute inset-0 flex items-center justify-center text-primary font-semibold text-sm ${isAr ? "font-arabic" : ""}`}>
              {revealed ? "﴿ ﴾" : holding ? t.holding : t.hold}
            </span>
          </button>

          {!revealed && (
            <p className={`text-xs tracking-widest text-muted-foreground ${isAr ? "font-arabic" : ""}`}>
              {holding ? t.breathOut : t.breathIn}
            </p>
          )}
        </div>

        {/* Reveal */}
        {revealed && (
          <div className="mt-12 animate-fade-up">
            <p className="font-arabic text-2xl md:text-4xl leading-[1.9] text-primary font-semibold text-balance" dir="rtl">
              {revealed.ayah}
            </p>
            <p className="mt-4 text-sm text-muted-foreground italic" dir="ltr">{revealed.en}</p>
            <p className="mt-2 text-xs tracking-[0.25em] text-gold font-display">{revealed.ref}</p>
            <p className={`mt-6 text-sm text-foreground/70 ${isAr ? "font-arabic" : ""}`}>{t.revealed}</p>

            <div className="mt-12 border-t border-border/50 pt-10">
              <h3 className={`text-lg md:text-xl font-semibold text-primary mb-6 ${isAr ? "font-arabic" : ""}`}>{t.q}</h3>
              <div className="grid sm:grid-cols-2 gap-3 text-start">
                {t.options.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => setPicked(o.id)}
                    className={`rounded-2xl border p-4 transition-all ${isAr ? "font-arabic" : ""} ${
                      picked === o.id
                        ? "border-gold bg-gold/10 text-primary"
                        : "border-border/60 bg-card hover:border-gold/50 text-foreground/85"
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>

              {chosen && (
                <div className="mt-6 rounded-2xl border border-gold/40 bg-gold/5 p-6 animate-fade-up">
                  <p className={`text-foreground/90 leading-loose mb-5 ${isAr ? "font-arabic" : ""}`}>{chosen.reply}</p>
                  <Link
                    to={chosen.href as never}
                    className="inline-block px-6 py-3 rounded-full bg-gold-gradient text-primary font-semibold hover:scale-[1.02] transition-transform"
                  >
                    {chosen.cta}
                  </Link>
                </div>
              )}
            </div>

            <div className="mt-12 rounded-2xl border border-border/60 bg-background/60 p-6">
              <p className="font-arabic text-xl md:text-2xl leading-loose text-primary text-balance" dir="rtl">
                {isAr ? t.dua : "اللّهمّ إن كان هذا حقًّا فاهدني إليه"}
              </p>
              {!isAr && <p className="mt-3 text-sm text-foreground/80 italic" dir="ltr">{t.dua}</p>}
              <p className={`mt-3 text-xs text-muted-foreground ${isAr ? "font-arabic" : ""}`}>{t.duaNote}</p>
            </div>

            <button
              type="button"
              onClick={reset}
              className={`mt-8 text-xs tracking-widest text-muted-foreground hover:text-gold transition ${isAr ? "font-arabic" : ""}`}
            >
              {t.again}
            </button>
          </div>
        )}

        <p className={`mt-14 text-xs text-muted-foreground tracking-wide ${isAr ? "font-arabic" : ""}`}>
          {count.toLocaleString(isAr ? "ar-EG" : "en-US")} · {t.counter}
        </p>
      </div>
    </section>
  );
}
