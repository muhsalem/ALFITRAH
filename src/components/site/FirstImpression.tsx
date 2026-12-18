import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  FIRST_IMPRESSION_EXPERIMENT,
  getVariant,
  trackAb,
  trackAbOnce,
  type AbVariant,
} from "@/lib/ab-client";

import { ReciterPicker } from "@/components/site/ReciterPicker";
import { QURAN_RECITERS, quranAudioUrl, type QuranReciter } from "@/lib/quran-reciters";

type Quote = { name: string; from: string; text: string };

const QUOTES_AR: Quote[] = [
  { name: "يوسف (سابقًا جوزيف)", from: "أمريكا — مسيحي سابق", text: "بحثتُ عن الله عشرين سنة… وجدتُه في سطرٍ واحد من الفاتحة." },
  { name: "مريم (سابقًا سارة)", from: "ألمانيا — ملحدة سابقة", text: "لم أُسلم خوفًا من النار، بل شوقًا لربٍّ يسمعني حين لا يسمعني أحد." },
  { name: "عبد الله (سابقًا راج)", from: "الهند — هندوسي سابق", text: "أوّل مرّة سجدتُ فيها لله وحده… بكيتُ كطفلٍ عاد إلى بيته." },
  { name: "أحمد (سابقًا تشين)", from: "الصين — بوذي سابق", text: "لم أعد أبحث عن سلامٍ داخلي… السلامُ وجدني حين استسلمتُ لله." },
];

const QUOTES_EN: Quote[] = [
  { name: "Yusuf (formerly Joseph)", from: "USA — ex-Christian", text: "I searched for God for 20 years… I found Him in a single line of Al-Fatiha." },
  { name: "Maryam (formerly Sarah)", from: "Germany — ex-atheist", text: "I didn't embrace Islam out of fear of hell — but longing for a Lord who hears me when no one else does." },
  { name: "Abdullah (formerly Raj)", from: "India — ex-Hindu", text: "The first time I prostrated to God alone… I cried like a child who came home." },
  { name: "Ahmad (formerly Chen)", from: "China — ex-Buddhist", text: "I stopped searching for inner peace. Peace found me the moment I surrendered to God." },
];

const FATIHA_AR = [
  "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
  "الرَّحْمَٰنِ الرَّحِيمِ",
  "مَالِكِ يَوْمِ الدِّينِ",
  "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
  "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
  "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
];

const FATIHA_EN = [
  "In the Name of Allah — the Most Merciful, the Especially Merciful.",
  "All praise is due to Allah, Lord of all the worlds.",
  "The Most Merciful, the Especially Merciful.",
  "Master of the Day of Judgment.",
  "You alone we worship, and You alone we ask for help.",
  "Guide us to the Straight Path —",
  "the path of those You have blessed, not of those who earned Your anger, nor of those who went astray.",
];


export function FirstImpression({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const isAr = lang === "ar";
  const quotes = isAr ? QUOTES_AR : QUOTES_EN;
  const [idx, setIdx] = useState(0);
  const [rotating, setRotating] = useState(false);
  const [reciter, setReciter] = useState<QuranReciter>(QURAN_RECITERS[0]);
  const [playing, setPlaying] = useState(false);
  const [variant, setVariant] = useState<AbVariant>("A");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Assign variant + log impression once per visitor
  useEffect(() => {
    const v = getVariant(FIRST_IMPRESSION_EXPERIMENT);
    setVariant(v);
    trackAbOnce(FIRST_IMPRESSION_EXPERIMENT, v, "impression", { lang });
  }, [lang]);

  useEffect(() => {
    setRotating(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % quotes.length), 5500);
    return () => clearInterval(t);
  }, [quotes.length, rotating]);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      a.play()
        .then(() => {
          setPlaying(true);
          trackAbOnce(FIRST_IMPRESSION_EXPERIMENT, variant, "fatiha_play", {
            lang,
          });
        })
        .catch(() => setPlaying(false));
    }
  };

  const onQuoteDot = (i: number) => {
    setRotating(false);
    setIdx(i);
    trackAb(FIRST_IMPRESSION_EXPERIMENT, variant, "quote_click", { i });
  };

  const onCtaJourney = () => {
    trackAb(FIRST_IMPRESSION_EXPERIMENT, variant, "cta_journey_click", {
      lang,
    });
  };
  const onCtaReflect = () => {
    trackAb(FIRST_IMPRESSION_EXPERIMENT, variant, "cta_reflect_click", {
      lang,
    });
  };

  // Variant B swaps column order so Al-Fatiha (audio) appears first.
  const swap = variant === "B";

  const QuoteCard = (
    <article className="relative rounded-3xl border border-gold/30 bg-card p-8 md:p-10 shadow-elegant overflow-hidden">
      <div className="absolute top-4 end-6 text-6xl text-gold/15 font-display leading-none" dir="ltr">“</div>
      <div className="text-[11px] tracking-[0.35em] font-display text-gold mb-5 uppercase">
        {isAr ? "عبارات تخيّلية للتوضيح — ليست شهادات موثّقة" : "Fictional illustrations — not verified testimonials"}
      </div>
      <div key={idx} className="animate-fade-in min-h-[8.5rem]">
        <p
          className={`text-lg md:text-xl leading-loose text-foreground/90 text-balance ${
            isAr ? "font-arabic" : "font-display"
          }`}
        >
          {quotes[idx].text}
        </p>
        <div className="mt-5 flex items-center gap-3">
          <span className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center text-primary font-display font-bold text-sm">
            {quotes[idx].name[0]}
          </span>
          <div>
            <div className="text-sm font-bold text-primary">{quotes[idx].name}</div>
            <div className="text-xs text-muted-foreground">{quotes[idx].from}</div>
          </div>
        </div>
      </div>
      <button type="button" onClick={() => setRotating((value) => !value)} className="mt-4 text-sm underline text-muted-foreground">
        {isAr ? (rotating ? "إيقاف تبديل العبارات" : "تشغيل تبديل العبارات") : (rotating ? "Pause illustrations" : "Play illustrations")}
      </button>
      <div className="mt-6 flex gap-1.5">
        {quotes.map((_, i) => (
          <button
            key={i}
            aria-label={`quote ${i + 1}`}
            onClick={() => onQuoteDot(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === idx ? "w-8 bg-gold" : "w-2 bg-border hover:bg-gold/50"
            }`}
          />
        ))}
      </div>
    </article>
  );

  const FatihaCard = (
    <article className="relative rounded-3xl border border-emerald/30 bg-primary text-primary-foreground p-8 md:p-10 shadow-glow overflow-hidden">
      <div className="absolute inset-0 arabesque opacity-20 pointer-events-none" />
      <div className="relative">
        <div className="text-[11px] tracking-[0.35em] font-display text-gold mb-4 uppercase">
          {isAr ? "أوّل ٣٠ ثانية مع القرآن" : "Your first 30 seconds with the Qur'an"}
        </div>
        <h3 className={`text-2xl md:text-3xl font-bold mb-2 ${isAr ? "font-arabic" : "font-display"}`}>
          {isAr ? "سورة الفاتحة" : "Al-Fātiḥa — The Opening"}
        </h3>
        <p className="text-white/70 text-sm mb-6">
          {isAr
            ? "سبع آيات… تُقرأ في كلّ صلاة. اسمعها بقلبك، لا بأذنيك."
            : "Seven verses. Recited in every prayer. Listen with your heart, not just your ears."}
        </p>

        <ReciterPicker lang={lang} value={reciter.id} onChange={(next) => {
          if (audioRef.current) { audioRef.current.pause(); audioRef.current.currentTime = 0; }
          setPlaying(false);
          setReciter(next);
        }} />
        <button
          onClick={toggle}
          className="group inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gold-gradient text-primary font-semibold hover:scale-[1.02] transition-transform"
        >
          <span className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center">
            {playing ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            )}
          </span>
          {playing
            ? isAr ? "إيقاف" : "Pause"
            : isAr ? `استمع الآن (${reciter.arName})` : `Listen now (${reciter.enName})`}
        </button>

        <audio
          ref={audioRef}
          src={quranAudioUrl(reciter, 1)}
          preload="none"
          onEnded={() => {
            setPlaying(false);
            trackAbOnce(
              FIRST_IMPRESSION_EXPERIMENT,
              variant,
              "fatiha_complete",
              { lang },
            );
          }}
        />

        <div className="mt-6 space-y-2 max-h-56 overflow-y-auto pr-2">
          {(isAr ? FATIHA_AR : FATIHA_EN).map((line, i) => (
            <p
              key={i}
              className={`text-white/90 leading-relaxed ${
                isAr ? "font-arabic text-lg text-right" : "text-sm"
              }`}
            >
              {isAr ? (
                <>
                  <span className="text-gold text-xs align-super mx-1">{i + 1}</span>
                  {line}
                </>
              ) : (
                <>
                  <span className="text-gold text-xs me-2">{i + 1}.</span>
                  {line}
                </>
              )}
            </p>
          ))}
        </div>
      </div>
    </article>
  );

  return (
    <section
      data-ab-experiment={FIRST_IMPRESSION_EXPERIMENT}
      data-ab-variant={variant}
      className="relative py-16 md:py-20 px-6 border-y border-border/50 bg-gradient-to-b from-background via-secondary/20 to-background"
      dir={isAr ? "rtl" : "ltr"}
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-stretch">
        {swap ? (
          <>
            {FatihaCard}
            {QuoteCard}
          </>
        ) : (
          <>
            {QuoteCard}
            {FatihaCard}
          </>
        )}
      </div>

      {/* Conversion CTAs — both tracked, both anchored to visitor variant */}
      <div className="max-w-6xl mx-auto mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          to="/journey"
          onClick={onCtaJourney}
          className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-gold-gradient text-primary font-semibold hover:scale-[1.02] transition-transform"
        >
          {isAr ? "ابدأ رحلة القراءة" : "Start the reading journey"}
        </Link>
        <Link
          to="/reflect"
          onClick={onCtaReflect}
          className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-gold/40 text-foreground hover:border-gold hover:bg-gold/5 transition"
        >
          {isAr ? "أو جرّب بوّابة التأمل" : "Or try the reflection portal"}
        </Link>
      </div>
    </section>
  );
}
