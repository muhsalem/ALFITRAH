import { useState, useRef, useEffect } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { Link } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

// The assistant answers signed-in people only, so each request carries the session.
const transport = new DefaultChatTransport({
  api: "/api/chat",
  headers: async (): Promise<Record<string, string>> => {
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;
    return token ? { Authorization: `Bearer ${token}` } : {};
  },
});

export function DawahChat({ lang }: { lang: "ar" | "en" }) {
  const isAr = lang === "ar";
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSignedIn(!!data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => setSignedIn(!!session));
    return () => sub.subscription.unsubscribe();
  }, []);

  const initial: UIMessage[] = [
    {
      id: "welcome",
      role: "assistant",
      parts: [
        {
          type: "text",
          text: isAr
            ? "السلام عليكم 🌙\nأنا «الفطرة» — مساعدٌ هادئ للإجابة على أسئلتك حول الإسلام بصدق ومن مصادر موثوقة (القرآن والسنّة الصحيحة). اسألني أيّ شيء، بأيّ لغة."
            : "Peace be upon you 🌙\nI'm Al-Fitrah — a calm assistant answering honest questions about Islam from authentic sources (Qur'an & Sahih Hadith). Ask me anything, in any language.",
        },
      ],
    },
  ];

  const { messages, sendMessage, status, error } = useChat({
    id: "dawah",
    messages: initial,
    transport,
  });

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const busy = status === "submitted" || status === "streaming";

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    setInput("");
    await sendMessage({ text });
  };

  const suggestions = isAr
    ? ["هل القرآن محرَّف؟", "لماذا تعدد الزوجات؟", "ما الفرق بين الإسلام والمسيحية؟", "هل الإسلام يحترم العقل؟"]
    : ["Is the Qur'an preserved?", "Why polygamy?", "Islam vs Christianity?", "Does Islam respect reason?"];

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={`fixed bottom-24 ${isAr ? "left-5" : "right-5"} z-40 w-14 h-14 rounded-full bg-emerald-gradient text-emerald-foreground shadow-glow hover:scale-110 transition-transform flex items-center justify-center`}
        aria-label={isAr ? "اسأل الفطرة" : "Ask Al-Fitrah"}
        title={isAr ? "اسأل الفطرة (دردشة)" : "Ask Al-Fitrah (chat)"}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-gold rounded-full animate-pulse" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/60 backdrop-blur-sm p-0 md:p-6" onClick={() => setOpen(false)} dir={isAr ? "rtl" : "ltr"}>
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl h-[85vh] md:h-[600px] bg-card border border-border rounded-t-3xl md:rounded-3xl shadow-elegant flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-4 bg-primary text-primary-foreground">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-gold-gradient flex items-center justify-center text-primary font-display font-bold">ب</span>
                <div>
                  <div className="font-display font-semibold">{isAr ? "الفطرة — مساعد إسلامي" : "Al-Fitrah — Islamic Companion"}</div>
                  <div className="text-xs text-white/60">{isAr ? "مدعوم بالذكاء الاصطناعي • من القرآن والسنّة" : "AI assistant • Qur'an & Sunnah grounded"}</div>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white text-2xl leading-none">×</button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-background">
              {messages.map((m) => {
                const text = m.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
                const isUser = m.role === "user";
                return (
                  <div key={m.id} className={`flex ${isUser ? (isAr ? "justify-start" : "justify-end") : (isAr ? "justify-end" : "justify-start")}`}>
                    <div className={`max-w-[85%] px-4 py-3 rounded-2xl whitespace-pre-wrap leading-relaxed text-sm md:text-base ${isUser ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground border border-border"} ${isAr ? "font-arabic" : ""}`}>
                      {text || (busy ? "…" : "")}
                    </div>
                  </div>
                );
              })}
              {error && (
                <div className="text-xs text-destructive text-center">
                  {isAr ? "حدث خطأ. حاول مرة أخرى." : "Something went wrong. Please try again."}
                </div>
              )}
              <div ref={endRef} />
            </div>

            {!signedIn && (
              <div className={`p-5 border-t border-border bg-card text-center space-y-3 ${isAr ? "font-arabic" : ""}`}>
                <p className="text-sm text-foreground/80">
                  {isAr
                    ? "سجّل دخولك مجانًا لتسأل المساعد. القراءة وكل صفحات الموقع متاحة دون حساب."
                    : "Sign in for free to ask the assistant. Reading and every page of the site stay open without an account."}
                </p>
                <Link
                  to="/auth"
                  className="inline-block px-5 py-2.5 rounded-full bg-gold-gradient text-primary font-semibold"
                >
                  {isAr ? "تسجيل الدخول" : "Sign in"}
                </Link>
              </div>
            )}

            {signedIn && messages.length <= 1 && (
              <div className="px-5 pb-2 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => sendMessage({ text: s })}
                    className={`text-xs px-3 py-1.5 rounded-full bg-secondary hover:bg-gold/20 text-foreground border border-border transition ${isAr ? "font-arabic" : ""}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {signedIn && (
            <form onSubmit={onSubmit} className="p-4 border-t border-border bg-card flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={isAr ? "اكتب سؤالك…" : "Type your question…"}
                disabled={busy}
                className={`flex-1 px-4 py-3 rounded-full bg-secondary border border-border focus:outline-none focus:border-gold/60 ${isAr ? "font-arabic" : ""}`}
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                className="px-5 py-3 rounded-full bg-gold-gradient text-primary font-semibold disabled:opacity-50 transition"
              >
                {busy ? (isAr ? "…" : "…") : (isAr ? "إرسال" : "Send")}
              </button>
            </form>
            )}
            <p className="text-[10px] text-muted-foreground text-center pb-2 px-4">
              {isAr ? "هذا مساعد ذكي — للقضايا المصيرية راجع عالمًا موثوقًا." : "AI assistant — for critical matters consult a qualified scholar."}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
