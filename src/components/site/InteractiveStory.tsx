import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Pause, Play, RotateCcw, ChevronLeft, ChevronRight } from "lucide-react";

type Lang = "ar" | "en";

type Slide = {
  time: string;
  headline: string;
  body: string;
  accent?: string;
};

type Background = {
  id: string;
  label: string;
  cta: string;
  href: string;
};

const STORY: Record<Lang, { title: string; subtitle: string; name: string; slides: Slide[]; followUpTitle: string; backgrounds: Background[]; replay: string; next: string; prev: string; pause: string; play: string }> = {
  ar: {
    title: "قصة تخيّلية للتوضيح — ٣٠ ثانية",
    subtitle: "رحلة «سارة» التخيّلية من التساؤل إلى الشهادة",
    name: "سارة · شخصية تخيّلية، لا شهادة موثّقة",
    slides: [
      { time: "اليوم 0", headline: "سؤال واحد لم يتركني", body: "«لماذا أنا هنا؟ ما الهدف من كلّ هذا؟» لم يجبني أحد بصدق." , accent: "من الفراغ…" },
      { time: "اليوم 3", headline: "فتحتُ القرآن أوّل مرّة", body: "قرأت سورة الرّحمن مترجمة. توقّفت عند: «فبأيّ آلاء ربّكما تكذّبان»." , accent: "شيء ما تحرّك…" },
      { time: "اليوم 12", headline: "تحدّثت مع شخص مطّلع على الإسلام", body: "طرحتُ كلّ شبهاتي — الحجاب، المرأة، العنف. أجاب بهدوء، بلا ضغط." , accent: "بدأت الصورة تتّضح…" },
      { time: "اليوم 21", headline: "نطقتُ الشهادتين", body: "«أشهد أن لا إله إلّا الله، وأشهد أنّ محمّدًا رسول الله». بكيت — لكنّه بكاء الرّاحة." , accent: "وُلدتُ من جديد." },
      { time: "اليوم 40", headline: "الآن — أشعر بهدوء أكبر", body: "أصلّي، أقرأ، ولديّ أخوات جدد. الطريق طويل، لكنّي لستُ وحدي." , accent: "هذه دعوتك أنت." },
    ],
    followUpTitle: "قصّة سارة قد تشبه قصّتك. من أنت الآن؟",
    backgrounds: [
      { id: "christian", label: "من خلفيّة مسيحيّة", cta: "ابدأ من هنا", href: "/for-christians" },
      { id: "atheist", label: "لا أؤمن بإله", cta: "لماذا يوجد إله؟", href: "/for-atheists" },
      { id: "curious", label: "فضوليّ فقط", cta: "استكشف بهدوء", href: "#explore" },
      { id: "seeker", label: "أبحث بصدق", cta: "ابدأ مسار الفطرة", href: "/journey" },
      { id: "ready", label: "أنا مستعدّ الآن", cta: "أريد أن أُسلم", href: "#shahada" },
    ],
    replay: "إعادة",
    next: "التالي",
    prev: "السابق",
    pause: "إيقاف",
    play: "تشغيل",
  },
  en: {
    title: "A fictional illustration — in 30 seconds",
    subtitle: "Sarah's fictional journey from questioning to peace",
    name: "Sarah · fictional character, not a verified testimonial",
    slides: [
      { time: "Day 0", headline: "One question wouldn't leave me", body: "'Why am I here? What's the point?' No one answered honestly.", accent: "From the void…" },
      { time: "Day 3", headline: "I opened the Qur'an for the first time", body: "I read Surah Ar-Rahman. I stopped at: 'Which of your Lord's favors will you deny?'", accent: "Something shifted…" },
      { time: "Day 12", headline: "I spoke to someone knowledgeable about Islam", body: "I asked every doubt — hijab, women, violence. He answered calmly, no pressure.", accent: "The picture cleared…" },
      { time: "Day 21", headline: "I took the Shahada", body: "'I bear witness there is no god but Allah, and Muhammad is His messenger.' I cried — tears of relief.", accent: "I was born again." },
      { time: "Day 40", headline: "Now — I feel calmer", body: "I pray, I read, I have new sisters. The road is long — but I'm not alone.", accent: "This is your invitation." },
    ],
    followUpTitle: "Sarah's story may look like yours. Who are you right now?",
    backgrounds: [
      { id: "christian", label: "From a Christian background", cta: "Start here", href: "/for-christians" },
      { id: "atheist", label: "I don't believe in God", cta: "Why God exists", href: "/for-atheists" },
      { id: "curious", label: "Just curious", cta: "Explore calmly", href: "#explore" },
      { id: "seeker", label: "Sincerely searching", cta: "Start the journey", href: "/journey" },
      { id: "ready", label: "I'm ready now", cta: "I want to embrace Islam", href: "#shahada" },
    ],
    replay: "Replay",
    next: "Next",
    prev: "Back",
    pause: "Pause",
    play: "Play",
  },
};

const SLIDE_MS = 6000; // ~6s × 5 slides = 30s

export function InteractiveStory({ lang = "ar" }: { lang?: Lang }) {
  const c = STORY[lang];
  const isAr = lang === "ar";
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);
  const startRef = useRef<number>(Date.now());

  useEffect(() => {
    if (!playing || done) return;
    startRef.current = Date.now();
    setProgress(0);
    const tick = setInterval(() => {
      const elapsed = Date.now() - startRef.current;
      const pct = Math.min(100, (elapsed / SLIDE_MS) * 100);
      setProgress(pct);
      if (elapsed >= SLIDE_MS) {
        clearInterval(tick);
        if (i < c.slides.length - 1) {
          setI((v) => v + 1);
        } else {
          setDone(true);
          setPlaying(false);
        }
      }
    }, 60);
    return () => clearInterval(tick);
  }, [i, playing, done, c.slides.length]);

  function goto(idx: number) {
    if (idx < 0 || idx >= c.slides.length) return;
    setI(idx);
    setDone(false);
    setPlaying(true);
  }
  function replay() {
    setI(0);
    setProgress(0);
    setDone(false);
    setPlaying(true);
  }

  const slide = c.slides[i];

  return (
    <section
      id="story-30s"
      className="relative py-16 md:py-24 bg-gradient-to-b from-background via-primary/5 to-background"
      dir={isAr ? "rtl" : "ltr"}
    >
      <div className="max-w-3xl mx-auto px-6">
        <div className={`text-center mb-8 ${isAr ? "font-arabic" : ""}`}>
          <div className="inline-flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-gold font-display mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            {c.title}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-primary">{c.subtitle}</h2>
        </div>

        {/* Story frame */}
        <div className="relative rounded-3xl overflow-hidden border border-gold/30 bg-primary text-white shadow-elegant">
          {/* progress bars */}
          <div className="flex gap-1 p-3">
            {c.slides.map((_, idx) => (
              <div key={idx} className="h-1 flex-1 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full bg-gold transition-[width] duration-100 ease-linear"
                  style={{
                    width: idx < i ? "100%" : idx === i ? `${progress}%` : "0%",
                  }}
                />
              </div>
            ))}
          </div>

          {/* body */}
          <div className={`px-6 pb-8 pt-2 min-h-[320px] flex flex-col justify-between ${isAr ? "font-arabic" : ""}`}>
            <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-gold/80">
              <span>{c.name}</span>
              <span>{slide.time}</span>
            </div>

            <div key={i} className="my-6 animate-fade-in">
              {slide.accent && (
                <div className="text-sm text-gold/80 mb-3">{slide.accent}</div>
              )}
              <h3 className="text-2xl md:text-3xl font-bold text-white leading-snug mb-4">
                {slide.headline}
              </h3>
              <p className="text-white/85 leading-relaxed text-base md:text-lg">
                {slide.body}
              </p>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/10">
              <button
                onClick={() => goto(i - 1)}
                disabled={i === 0}
                aria-label={c.prev}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition"
              >
                {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              </button>

              <div className="flex items-center gap-2">
                {done ? (
                  <button
                    onClick={replay}
                    className={`inline-flex items-center gap-2 text-sm font-semibold px-4 h-10 rounded-full bg-white/10 hover:bg-white/20 transition ${isAr ? "font-arabic" : ""}`}
                  >
                    <RotateCcw className="w-4 h-4" /> {c.replay}
                  </button>
                ) : (
                  <button
                    onClick={() => setPlaying((v) => !v)}
                    aria-label={playing ? c.pause : c.play}
                    className="w-10 h-10 rounded-full bg-gold-gradient text-primary flex items-center justify-center shadow-glow hover:opacity-90 transition"
                  >
                    {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                )}
              </div>

              <button
                onClick={() => (i === c.slides.length - 1 ? (setDone(true), setPlaying(false)) : goto(i + 1))}
                aria-label={c.next}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition"
              >
                {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Follow-up by background — appears when done */}
        {done && (
          <div className={`mt-8 rounded-2xl border border-gold/30 bg-card/60 backdrop-blur-sm p-6 animate-fade-in ${isAr ? "font-arabic text-right" : ""}`}>
            <h3 className="text-lg md:text-xl font-bold text-primary mb-4">
              {c.followUpTitle}
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {c.backgrounds.map((b) => {
                const isHash = b.href.startsWith("#");
                const inner = (
                  <div className="flex items-center justify-between gap-3 w-full">
                    <span className="text-sm text-foreground/90">{b.label}</span>
                    <span className="text-xs font-bold text-gold shrink-0">
                      {b.cta} →
                    </span>
                  </div>
                );
                const cls =
                  "block w-full px-4 py-3 rounded-xl border border-border/60 hover:border-gold hover:bg-gold/5 transition";
                return isHash ? (
                  <a key={b.id} href={b.href} className={cls}>
                    {inner}
                  </a>
                ) : (
                  <Link key={b.id} to={b.href} className={cls}>
                    {inner}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
