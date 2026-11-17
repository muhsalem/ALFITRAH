import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { setLangPref, applyDocumentLang, isRtlLang } from "@/lib/lang-pref";
import { LANGS, LANG_LIST, type LangContent } from "@/lib/translations";
import { LocalizedQuranPlayer } from "@/components/site/LocalizedQuranPlayer";
import heroBg from "@/assets/hero-bg.jpg";
import { Logomark } from "./Logomark";
import { FitrahTrustMark } from "./FitrahTrustMark";
import { Button } from "@/components/ui/button";

export function LanguageLanding({ code }: { code: keyof typeof LANGS }) {
  const c: LangContent = LANGS[code];
  const [open, setOpen] = useState(false);

  // Remember the visitor's language and keep <html lang/dir> in sync so
  // headings, margins and alignment behave correctly (incl. ur / fa RTL).
  useEffect(() => {
    setLangPref(c.code);
    applyDocumentLang(c.code);
  }, [c.code]);

  return (
    <main
      className={`min-h-screen bg-background text-foreground ${isRtlLang(c.code) ? "font-arabic text-right" : ""}`}
      dir={c.dir}
      lang={c.code}
    >
      {/* Header */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <Logomark className="size-8" />
            <span className="font-display text-lg font-semibold text-primary tracking-widest">
              AL-FITRAH · <span className="font-arabic" lang="ar">الفطرة</span>
            </span>
          </Link>

          <div className="relative">
            <Button variant="ghost"
              onClick={() => setOpen((v) => !v)}
              aria-label="Choose language" aria-expanded={open}
              className="text-xs font-display font-bold tracking-widest px-3 h-9 inline-flex items-center rounded-full border border-border/60 hover:border-gold/60 hover:text-gold transition"
            >
              🌐 {c.name}
            </Button>
            {open && (
              <div className="absolute end-0 mt-2 w-56 max-h-[70vh] overflow-auto rounded-xl border border-border/60 bg-background/95 backdrop-blur-xl shadow-elegant py-2 z-50">
                {LANG_LIST.map((l) => (
                  <Link
                    key={l.code}
                    to={l.to}
                    onClick={() => {
                      setLangPref(l.code);
                      setOpen(false);
                    }}
                    className="block px-4 py-2 text-sm hover:bg-accent hover:text-gold transition"
                  >
                    {l.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <img
          src={heroBg}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-hero opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/30 bg-primary/30 backdrop-blur-sm mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            <span className="text-xs tracking-[0.3em] text-gold font-display uppercase">
              {c.badge}
            </span>
          </div>

          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.15] mb-6 text-balance">
            {c.title}
          </h1>

          <p className="text-base md:text-lg text-white/80 max-w-2xl mx-auto mb-6 leading-relaxed">
            {c.subtitle}
          </p>
          <p className="text-sm md:text-base text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            {c.intro}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#shahada"
              className="px-7 py-3.5 rounded-full bg-gold-gradient text-primary font-semibold hover:shadow-glow transition"
            >
              {c.shahadaH}
            </a>
            <a
              href="#allah"
              className="px-7 py-3.5 rounded-full border border-white/30 text-white hover:bg-white/10 transition backdrop-blur-sm"
            >
              {c.allahH}
            </a>
          </div>
        </div>
      </section>

      {/* Allah */}
      <section id="allah" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-primary text-center mb-3">
            {c.allahH}
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-gold-gradient mb-12" />
          <div className="grid md:grid-cols-3 gap-5">
            {c.allah.map((p, i) => (
              <article
                key={i}
                className="rounded-2xl border border-border/60 bg-card p-7 hover:border-gold/50 transition"
              >
                <div className="font-display text-4xl text-gold/30 mb-3">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <p className="text-foreground/85 leading-relaxed">{p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Prophet */}
      <section className="relative py-24 px-6 bg-primary text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 arabesque opacity-30" />
        <div className="relative max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
            {c.prophetH}
          </h2>
          <div className="mx-auto h-px w-24 bg-gold-gradient mb-10" />
          <p className="text-lg leading-loose text-white/90 text-start">
            {c.prophet}
          </p>
        </div>
      </section>

      {/* Localized Qur'an listener — first-visit audio + translation */}
      <LocalizedQuranPlayer lang={c.code as Parameters<typeof LocalizedQuranPlayer>[0]["lang"]} />



      {/* Why */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-primary text-center mb-3">
            {c.whyH}
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-gold-gradient mb-12" />
          <div className="grid md:grid-cols-2 gap-5">
            {c.why.map((w, i) => (
              <div
                key={i}
                className="flex gap-5 p-6 rounded-2xl bg-card border border-border/60 hover:border-emerald/50 transition"
              >
                <div className="shrink-0 w-11 h-11 rounded-xl bg-emerald-gradient flex items-center justify-center text-emerald-foreground font-display font-bold">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <p className="text-foreground/85 leading-relaxed pt-1">{w}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars of faith */}
      <section className="py-24 px-6 bg-card/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-primary text-center mb-3">
            {c.pillarsH}
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-gold-gradient mb-12" />
          <ol className="grid md:grid-cols-2 gap-4">
            {c.pillars.map((p, i) => (
              <li
                key={i}
                className="flex gap-4 p-5 rounded-xl bg-background border border-border/50"
              >
                <span className="shrink-0 w-8 h-8 rounded-full bg-gold-gradient text-primary font-display font-bold flex items-center justify-center text-sm">
                  {i + 1}
                </span>
                <span className="text-foreground/85 leading-relaxed pt-1">{p}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Misconceptions */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-primary text-center mb-3">
            {c.mythsH}
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-gold-gradient mb-12" />
          <div className="space-y-4">
            {c.myths.map((m, i) => (
              <details
                key={i}
                className="group rounded-2xl border border-border/60 bg-card p-6 open:border-gold/50 transition"
              >
                <summary className="cursor-pointer font-display text-lg font-semibold text-foreground list-none flex items-start gap-3">
                  <span className="text-gold shrink-0">◆</span>
                  <span className="flex-1">{m.q}</span>
                  <span className="text-gold/60 group-open:rotate-45 transition">+</span>
                </summary>
                <p className="mt-4 text-foreground/80 leading-relaxed ps-7">{m.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Fears */}
      <section className="py-24 px-6 bg-card/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-primary text-center mb-3">
            {c.fearsH}
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-gold-gradient mb-6" />
          <p className="text-center text-foreground/70 max-w-2xl mx-auto mb-12">
            {c.fearsIntro}
          </p>
          <div className="grid gap-5">
            {c.fears.map((f, i) => (
              <div
                key={i}
                className="rounded-2xl border border-border/60 bg-background p-6 md:p-7"
              >
                <h3 className="font-display text-lg font-semibold text-gold mb-3">
                  {f.q}
                </h3>
                <p className="text-foreground/85 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Shahada */}
      <section
        id="shahada"
        className="relative py-28 px-6 bg-hero text-white overflow-hidden"
      >
        <div className="absolute inset-0 arabesque opacity-40" />
        <div className="relative max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            {c.shahadaH}
          </h2>
          <p className="text-white/75 mb-10">{c.shahadaIntro}</p>

          <div className="bg-primary/40 backdrop-blur-md border border-gold/40 rounded-3xl p-10 md:p-14 mb-10 shadow-glow">
            <p
              className="font-arabic text-3xl md:text-5xl font-bold leading-[1.8]"
              dir="rtl"
              lang="ar"
            >
              أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ
              <br />
              <span className="text-gold">
                وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ
              </span>
            </p>
            <p className="mt-8 text-white/85 italic">{c.shahadaTranslation}</p>
          </div>

          <p className="text-white/85 leading-relaxed mb-10 max-w-2xl mx-auto">
            {c.shahadaAfter}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(
                "I want to learn about Islam"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-full bg-gold-gradient text-primary font-semibold hover:scale-[1.02] transition shadow-glow"
            >
              {c.ctaWhatsApp}
            </a>
            <a
              href="https://quran.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-full bg-emerald-gradient text-emerald-foreground font-semibold hover:scale-[1.02] transition"
            >
              {c.ctaQuran}
            </a>
            <Link
              to="/en"
              className="px-7 py-3.5 rounded-full border border-white/30 text-white hover:bg-white/10 transition backdrop-blur-sm"
            >
              {c.ctaChat} →
            </Link>
          </div>
        </div>
      </section>

      {/* Next steps after Shahada */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-primary text-center mb-3">
            {c.nextH}
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-gold-gradient mb-6" />
          <p className="text-center text-foreground/70 max-w-2xl mx-auto mb-12">
            {c.nextIntro}
          </p>
          <ol className="space-y-4">
            {c.next.map((s, i) => (
              <li
                key={i}
                className="flex gap-5 p-6 rounded-2xl bg-card border border-border/60 hover:border-gold/50 transition"
              >
                <div className="shrink-0 w-11 h-11 rounded-full bg-gold-gradient text-primary font-display font-bold flex items-center justify-center">
                  {i + 1}
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                    {s.t}
                  </h3>
                  <p className="text-foreground/75 leading-relaxed">{s.b}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Deep topics */}
      {(() => {
        const DEEP: Record<string, { heading: string; topics: [string, string][] }> = {
          es: { heading: "Temas en profundidad", topics: [["women-in-islam","La mujer en el Islam"],["jihad","El Jihad"],["science-quran","Ciencia y Corán"],["atheism-response","Respuesta al ateísmo"]] },
          fr: { heading: "Sujets approfondis", topics: [["women-in-islam","La femme en Islam"],["jihad","Le Jihad"],["science-quran","Science et Coran"],["atheism-response","Réponse à l'athéisme"]] },
          de: { heading: "Vertiefende Themen", topics: [["women-in-islam","Die Frau im Islam"],["jihad","Dschihad"],["science-quran","Wissenschaft & Koran"],["atheism-response","Antwort an Atheismus"]] },
          pt: { heading: "Temas em profundidade", topics: [["women-in-islam","A mulher no Islam"],["jihad","O Jihad"],["science-quran","Ciência e Alcorão"],["atheism-response","Resposta ao ateísmo"]] },
          ru: { heading: "Углублённые темы", topics: [["women-in-islam","Женщина в Исламе"],["jihad","Джихад"],["science-quran","Наука и Коран"],["atheism-response","Ответ атеизму"]] },
          hi: { heading: "गहन विषय", topics: [["women-in-islam","इस्लाम में महिला"],["jihad","जिहाद"],["science-quran","विज्ञान और कुरआन"],["atheism-response","नास्तिकता का उत्तर"]] },
          zh: { heading: "深入主题", topics: [["women-in-islam","伊斯兰中的女性"],["jihad","吉哈德"],["science-quran","科学与古兰经"],["atheism-response","回应无神论"]] },
          ja: { heading: "深掘りのトピック", topics: [["women-in-islam","イスラームにおける女性"],["jihad","ジハード"],["science-quran","科学とクルアーン"],["atheism-response","無神論への回答"]] },
        };
        const d = DEEP[c.code as string];
        if (!d) return null;
        return (
          <section className="py-20 px-6 bg-card/30 border-y border-border/50">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-primary text-center mb-3">{d.heading}</h2>
              <div className="mx-auto mt-4 h-px w-24 bg-gold-gradient mb-10" />
              <div className="grid md:grid-cols-2 gap-4">
                {d.topics.map(([slug, title]) => (
                  <a
                    key={slug}
                    href={`/${c.code}/${slug}`}
                    className="group flex items-center justify-between gap-4 p-5 rounded-2xl border border-border/60 bg-background hover:border-gold/60 hover:bg-accent transition"
                  >
                    <span className="font-display text-lg font-semibold text-foreground group-hover:text-gold transition">{title}</span>
                    <span className="text-gold text-xl">→</span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        );
      })()}

      <footer className="bg-background border-t border-border/50 py-10 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <FitrahTrustMark lang={c.code} />
          <p className="mt-6 font-arabic text-primary" lang="ar">الفطرة — Al-Fitrah</p>
          <p className="text-foreground/75 max-w-xl mx-auto leading-relaxed mb-3">
            {c.footer}
          </p>
          <nav className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs">
            {LANG_LIST.map((l) => (
              <Link
                key={l.code}
                to={l.to}
                className="text-muted-foreground hover:text-gold transition"
              >
                {l.name}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </main>
  );
}
