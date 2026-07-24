import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitContactMessage } from "@/lib/contact.functions";
import { Sparkles, X, Copy, Check, Volume2, Square, MessageCircle, HelpCircle, ChevronUp } from "lucide-react";

type Lang = "ar" | "en";

const T = {
  ar: {
    fab: "أريد أن أُسلم الآن",
    fabSoft: "تحدّث معي — بلا ضغط",
    menuHeader: "كيف نساعدك الآن؟",
    optTalk: "تحدّث معي",
    optTalkDesc: "جلسة تأمّل قصيرة — بلا وعظ",
    optReady: "هل أنا مستعد؟",
    optReadyDesc: "أسئلة صادقة قبل الشهادة",
    optNow: "أُسلم الآن",
    optNowDesc: "الخطوة الكاملة — نحن معك",
    title: "أهلًا بك في «البيّنة» — رحلتك تبدأ الآن",
    subtitle: "خطوة واحدة صادقة تُغيّر حياتك كلّها. نحن معك.",
    name: "اسمك (أو كنيتك)",
    contact: "بريد إلكتروني أو واتساب (اختياري — للمتابعة)",
    when: "أفضل وقت للتواصل (اختياري)",
    note: "كلمة للداعية (اختياري)",
    send: "أعلن إسلامي الآن",
    sending: "جارٍ الإرسال…",
    success: "مبروك! بدأت حياةً جديدة 🌿",
    error: "تعذّر الإرسال. حاول مرة أخرى.",
    nextTitle: "ما الذي يحدث الآن؟",
    steps: [
      { t: "انطق الشهادة بصدق", b: "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ." },
      { t: "اغتسل غُسْلَ الإسلام", b: "غسلٌ كاملٌ للجسد — رمزٌ لبدايةٍ نقيّة." },
      { t: "تعلّم الوضوء والصلاة", b: "ابدأ بالفاتحة و٥ صلوات يوميًا. سنرسل لك أسهل دليل." },
      { t: "تواصل مع مسلمين موثوقين", b: "اطلب أقرب مسجد أو مرشد — لا تمشِ وحدك." },
    ],
    privacy: "بياناتك سرّية. لن تُعرض ولن تُباع.",
    close: "إغلاق",
  },
  en: {
    fab: "I want to embrace Islam now",
    fabSoft: "Talk to me — no pressure",
    menuHeader: "How can we help right now?",
    optTalk: "Talk to me",
    optTalkDesc: "A short reflection — no preaching",
    optReady: "Am I ready?",
    optReadyDesc: "Honest questions before Shahada",
    optNow: "I'm ready now",
    optNowDesc: "The full step — we are with you",
    title: "Welcome to Al-Bayyinah — your journey begins now",
    subtitle: "One sincere step that changes your whole life. We are with you.",
    name: "Your name (or nickname)",
    contact: "Email or WhatsApp (optional — for follow-up)",
    when: "Best time to contact you (optional)",
    note: "A note to the mentor (optional)",
    send: "Declare my Islam now",
    sending: "Sending…",
    success: "Congratulations! A new life begins 🌿",
    error: "Could not send. Please try again.",
    nextTitle: "What happens now?",
    steps: [
      { t: "Say the Shahada sincerely", b: "I bear witness that there is no god but Allah, and Muhammad is the Messenger of Allah." },
      { t: "Take a full bath (Ghusl)", b: "A full-body wash — a symbol of a pure new beginning." },
      { t: "Learn Wudu and Prayer", b: "Start with Al-Fātiḥa and 5 daily prayers. We'll send you the simplest guide." },
      { t: "Connect with trusted Muslims", b: "Ask for the nearest mosque or mentor — don't walk alone." },
    ],
    privacy: "Your data is private. Never displayed, never sold.",
    close: "Close",
  },
};

const SHAHADA_AR = "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ";
const SHAHADA_EN =
  "I bear witness that there is no god but Allah, and that Muhammad is the Messenger of Allah.";

const SEEN_KEY = "bayyinah_cta_seen_v1";

export function ConvertNow({ lang = "ar" }: { lang?: Lang }) {
  const submit = useServerFn(submitContactMessage);
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [returning, setReturning] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [copied, setCopied] = useState(false);
  const [playing, setPlaying] = useState(false);
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);
  const L = T[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    if (typeof window === "undefined") return;
    setReturning(window.localStorage.getItem(SEEN_KEY) === "1");
  }, []);

  function markSeen() {
    try {
      window.localStorage.setItem(SEEN_KEY, "1");
      setReturning(true);
    } catch {
      /* ignore */
    }
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function copyShahada() {
    const txt = `${SHAHADA_AR}\n${SHAHADA_EN}`;
    navigator.clipboard?.writeText(txt).then(
      () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      },
      () => setCopied(false),
    );
  }

  function playAudio() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (playing) {
      window.speechSynthesis.cancel();
      setPlaying(false);
      return;
    }
    const u = new SpeechSynthesisUtterance(SHAHADA_AR);
    u.lang = "ar-SA";
    u.rate = 0.78;
    u.pitch = 1;
    const voices = window.speechSynthesis.getVoices();
    const arVoice = voices.find((v) => v.lang?.toLowerCase().startsWith("ar"));
    if (arVoice) u.voice = arVoice;
    u.onend = () => setPlaying(false);
    u.onerror = () => setPlaying(false);
    utterRef.current = u;
    window.speechSynthesis.speak(u);
    setPlaying(true);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setStatus("loading");
    try {
      const name = String(fd.get("name") ?? "");
      const contact = String(fd.get("contact") ?? "");
      const when = String(fd.get("when") ?? "");
      const note = String(fd.get("note") ?? "");
      const message = `[SHAHADA INTENT]\nContact: ${contact || "—"}\nBest time: ${when || "—"}\nNote: ${note || "—"}`;
      await submit({
        data: {
          name: name || "New Muslim",
          email: contact.includes("@") ? contact : "",
          message,
          website: "",
          lang,
        },
      });
      setStatus("ok");
      form.reset();
    } catch (err) {
      console.error(err);
      setStatus("err");
    }
  }

  return (
    <>
      {/* Floating Action — progressive: soft menu on first visit, direct on return */}
      <div className={`fixed bottom-5 ${lang === "ar" ? "left-5" : "right-5"} z-40 flex flex-col items-stretch gap-2`} dir={dir}>
        {menuOpen && (
          <div className={`w-64 rounded-2xl bg-card border border-gold/40 shadow-elegant p-3 space-y-2 animate-fade-up ${lang === "ar" ? "font-arabic" : ""}`}>
            <div className="text-[10px] tracking-[0.3em] font-display text-gold uppercase text-center pb-1">
              {L.menuHeader}
            </div>
            <a
              href="/reflect"
              onClick={markSeen}
              className="flex items-start gap-3 rounded-xl p-3 hover:bg-secondary transition"
            >
              <MessageCircle className="w-5 h-5 text-gold mt-0.5 shrink-0" />
              <div>
                <div className="text-sm font-semibold text-primary">{L.optTalk}</div>
                <div className="text-xs text-muted-foreground">{L.optTalkDesc}</div>
              </div>
            </a>
            <a
              href="#pre-faq"
              onClick={() => {
                markSeen();
                setMenuOpen(false);
              }}
              className="flex items-start gap-3 rounded-xl p-3 hover:bg-secondary transition"
            >
              <HelpCircle className="w-5 h-5 text-gold mt-0.5 shrink-0" />
              <div>
                <div className="text-sm font-semibold text-primary">{L.optReady}</div>
                <div className="text-xs text-muted-foreground">{L.optReadyDesc}</div>
              </div>
            </a>
            <button
              type="button"
              onClick={() => {
                markSeen();
                setMenuOpen(false);
                setOpen(true);
              }}
              className="w-full flex items-start gap-3 rounded-xl p-3 bg-gold-gradient text-primary text-start hover:shadow-glow transition"
            >
              <Sparkles className="w-5 h-5 mt-0.5 shrink-0" />
              <div>
                <div className="text-sm font-bold">{L.optNow}</div>
                <div className="text-xs opacity-80">{L.optNowDesc}</div>
              </div>
            </button>
          </div>
        )}

        <button
          onClick={() => {
            if (returning) {
              markSeen();
              setOpen(true);
            } else {
              setMenuOpen((v) => !v);
            }
          }}
          aria-label={returning ? L.fab : L.fabSoft}
          aria-expanded={menuOpen}
          className={`group relative inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-gold-gradient text-white font-semibold shadow-glow hover:scale-[1.03] transition-transform duration-300 ease-out self-end ${
            lang === "ar" ? "font-arabic" : ""
          }`}
        >
          {menuOpen ? <ChevronUp className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
          <span className="text-sm md:text-base">{returning ? L.fab : L.fabSoft}</span>
          {returning && (
            <span className="absolute inset-0 rounded-full bg-gold/40 animate-ping opacity-40 -z-10" />
          )}
        </button>
      </div>

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in p-0 md:p-6"
          onClick={() => setOpen(false)}
          dir={dir}
        >
          <div
            className="relative bg-background w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-t-3xl md:rounded-3xl border border-gold/30 shadow-glow animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpen(false)}
              aria-label={L.close}
              className={`absolute top-4 ${lang === "ar" ? "left-4" : "right-4"} w-9 h-9 rounded-full bg-secondary hover:bg-accent flex items-center justify-center transition`}
            >
              <X className="w-4 h-4" />
            </button>

            <div className="p-6 md:p-10">
              <div className="text-center mb-6">
                <div className="inline-block text-[10px] tracking-[0.4em] font-display text-gold mb-3 uppercase">
                  THE MOMENT
                </div>
                <h2
                  className={`text-2xl md:text-4xl font-bold text-primary mb-2 text-balance ${
                    lang === "ar" ? "font-arabic" : "font-display"
                  }`}
                >
                  {L.title}
                </h2>
                <p className="text-sm text-muted-foreground">{L.subtitle}</p>
                <div className="mx-auto mt-4 h-px w-20 bg-gold-gradient" />
              </div>

              {/* Shahada banner with copy + audio */}
              <div className="bg-primary text-primary-foreground rounded-2xl p-5 md:p-7 mb-3 text-center arabesque-bg">
                <p
                  className="font-arabic text-xl md:text-3xl leading-[1.9] font-semibold select-all"
                  dir="rtl"
                >
                  أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ
                  <br />
                  <span className="text-gold">وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ</span>
                </p>
                <p className="mt-3 text-xs md:text-sm text-white/70 italic" dir="ltr">
                  {SHAHADA_EN}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
                <button
                  type="button"
                  onClick={copyShahada}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs rounded-full border border-border hover:border-gold/60 hover:text-gold transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied
                    ? lang === "ar"
                      ? "تم النسخ"
                      : "Copied"
                    : lang === "ar"
                      ? "انسخ النص"
                      : "Copy text"}
                </button>
                <button
                  type="button"
                  onClick={playAudio}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs rounded-full border border-border hover:border-gold/60 hover:text-gold transition"
                >
                  {playing ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  {playing
                    ? lang === "ar"
                      ? "إيقاف"
                      : "Stop"
                    : lang === "ar"
                      ? "تذكير صوتي"
                      : "Listen"}
                </button>
              </div>

              {status === "ok" ? (
                <div className="text-center py-8">
                  <div className="text-5xl mb-4">🌿</div>
                  <h3
                    className={`text-2xl font-bold text-emerald mb-3 ${
                      lang === "ar" ? "font-arabic" : "font-display"
                    }`}
                  >
                    {L.success}
                  </h3>
                  <div className={`text-start max-w-md mx-auto ${lang === "ar" ? "font-arabic" : ""}`}>
                    <h4 className="font-bold text-primary mb-3">{L.nextTitle}</h4>
                    <ol className="space-y-3">
                      {L.steps.map((s, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="shrink-0 w-7 h-7 rounded-full bg-gold-gradient text-primary text-sm font-bold flex items-center justify-center">
                            {i + 1}
                          </span>
                          <div>
                            <div className="font-semibold text-primary">{s.t}</div>
                            <div className="text-sm text-foreground/75 leading-relaxed">{s.b}</div>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubmit} className={`space-y-4 ${lang === "ar" ? "font-arabic" : ""}`}>
                  <div>
                    <label className="block text-sm font-semibold text-foreground/80 mb-2">{L.name}</label>
                    <input
                      required
                      name="name"
                      maxLength={100}
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground/80 mb-2">{L.contact}</label>
                    <input
                      name="contact"
                      maxLength={255}
                      dir="ltr"
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground/80 mb-2">{L.when}</label>
                    <input
                      type="datetime-local"
                      name="when"
                      dir="ltr"
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground/80 mb-2">{L.note}</label>
                    <textarea
                      name="note"
                      rows={3}
                      maxLength={1000}
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60 transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full px-6 py-4 rounded-full bg-gold-gradient text-primary font-bold text-lg hover:shadow-glow transition disabled:opacity-60"
                  >
                    {status === "loading" ? L.sending : L.send}
                  </button>

                  {status === "err" && (
                    <p className="text-destructive text-sm text-center font-semibold">{L.error}</p>
                  )}
                  <p className="text-xs text-muted-foreground text-center">{L.privacy}</p>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

