import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitContactMessage } from "@/lib/contact.functions";

type Lang = "ar" | "en";

const t = {
  ar: {
    eyebrow: "تواصل معنا",
    title: "سؤالٌ في قلبك؟",
    subtitle: "أرسل سؤالك بسرّية وسنردّ بإذن الله — لا ضغط، لا أحكام.",
    name: "الاسم",
    email: "البريد الإلكتروني (اختياري)",
    message: "سؤالك",
    send: "إرسال",
    sending: "جارٍ الإرسال…",
    success: "وصلتنا رسالتك. جزاك الله خيرًا 🌿",
    error: "تعذّر الإرسال. حاول مرة أخرى.",
  },
  en: {
    eyebrow: "CONTACT US",
    title: "Have a question in your heart?",
    subtitle: "Send your question privately — no pressure, no judgement.",
    name: "Name",
    email: "Email (optional)",
    message: "Your question",
    send: "Send",
    sending: "Sending…",
    success: "Message received. May God bless you 🌿",
    error: "Could not send. Please try again.",
  },
};

export function ContactForm({ lang = "ar" }: { lang?: Lang }) {
  const submit = useServerFn(submitContactMessage);
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const L = t[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setStatus("loading");
    try {
      await submit({
        data: {
          name: String(fd.get("name") ?? ""),
          email: String(fd.get("email") ?? ""),
          message: String(fd.get("message") ?? ""),
          website: String(fd.get("website") ?? ""),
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
    <section id="contact" className="relative py-24 md:py-32 px-6" dir={dir}>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">
            {L.eyebrow}
          </div>
          <h2
            className={`text-4xl md:text-5xl font-bold text-primary mb-3 text-balance leading-tight ${
              lang === "ar" ? "font-arabic" : "font-display"
            }`}
          >
            {L.title}
          </h2>
          <p className="text-muted-foreground">{L.subtitle}</p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        <form
          onSubmit={onSubmit}
          className="space-y-4 bg-card border border-border/60 rounded-2xl p-6 md:p-8 shadow-elegant"
        >
          {/* honeypot */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

          <div>
            <label htmlFor={`contact-${lang}-name`} className="block text-sm font-semibold text-foreground/80 mb-2">{L.name}</label>
            <input
              required
              id={`contact-${lang}-name`}
              name="name"
              maxLength={100}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60 transition"
            />
          </div>
          <div>
            <label htmlFor={`contact-${lang}-email`} className="block text-sm font-semibold text-foreground/80 mb-2">{L.email}</label>
            <input
              type="email"
              id={`contact-${lang}-email`}
              name="email"
              maxLength={255}
              dir="ltr"
              className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60 transition"
            />
          </div>
          <div>
            <label htmlFor={`contact-${lang}-message`} className="block text-sm font-semibold text-foreground/80 mb-2">{L.message}</label>
            <textarea
              required
              id={`contact-${lang}-message`}
              name="message"
              rows={5}
              maxLength={2000}
              minLength={5}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60 transition resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full px-6 py-3.5 rounded-full bg-gold-gradient text-primary font-semibold hover:shadow-glow transition disabled:opacity-60"
          >
            {status === "loading" ? L.sending : L.send}
          </button>

          {status === "ok" && (
            <p className="text-emerald text-sm text-center font-semibold">{L.success}</p>
          )}
          {status === "err" && (
            <p className="text-destructive text-sm text-center font-semibold">{L.error}</p>
          )}
        </form>
      </div>
    </section>
  );
}
