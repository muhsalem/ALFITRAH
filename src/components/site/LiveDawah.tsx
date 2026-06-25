import { MessageCircle, Mail, Clock } from "lucide-react";

type Lang = "ar" | "en";

export function LiveDawah({ lang = "ar" }: { lang?: Lang }) {
  const isAr = lang === "ar";
  // Replace this number / email with the real da'wah contact later.
  const waNumber = "00000000000"; // e.g. "12025550123"
  const waText = encodeURIComponent(
    isAr
      ? "السلام عليكم، عندي سؤال عن الإسلام."
      : "Peace be upon you — I have a question about Islam.",
  );
  const waLink = `https://wa.me/${waNumber}?text=${waText}`;
  const mail = "mentor@al-bayyinah.org";

  return (
    <section
      id="live"
      dir={isAr ? "rtl" : "ltr"}
      className="py-24 md:py-28 px-6 bg-gradient-to-b from-background to-secondary/40"
    >
      <div className="max-w-4xl mx-auto text-center">
        <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">A LIVE HAND</div>
        <h2 className={`text-3xl md:text-5xl font-bold text-primary mb-4 text-balance ${isAr ? "font-arabic" : "font-display"}`}>
          {isAr ? "تحدّث مع داعيةٍ الآن" : "Talk to a mentor now"}
        </h2>
        <p className={`text-foreground/75 max-w-2xl mx-auto mb-10 leading-loose ${isAr ? "font-arabic text-lg" : ""}`}>
          {isAr
            ? "ليس عليك أن تواجه أسئلتك وحدك. تواصل معنا بأيّ وسيلة تُريحك — بلا ضغط، بلا حكم، بلا تكلفة."
            : "You don't have to face your questions alone. Reach us in any way that feels safe — no pressure, no judgment, no cost."}
        </p>

        <div className="grid md:grid-cols-3 gap-4 max-w-3xl mx-auto">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-3 p-7 rounded-2xl border border-border/60 bg-card hover:border-emerald/60 hover:shadow-elegant transition-all"
          >
            <span className="w-12 h-12 rounded-2xl bg-emerald-gradient text-emerald-foreground flex items-center justify-center">
              <MessageCircle className="w-5 h-5" />
            </span>
            <div className={`font-bold text-primary ${isAr ? "font-arabic" : ""}`}>WhatsApp</div>
            <div className="text-xs text-muted-foreground" dir="ltr">Instant chat</div>
          </a>
          <a
            href={`mailto:${mail}`}
            className="group flex flex-col items-center gap-3 p-7 rounded-2xl border border-border/60 bg-card hover:border-gold/60 hover:shadow-elegant transition-all"
          >
            <span className="w-12 h-12 rounded-2xl bg-gold-gradient text-primary flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </span>
            <div className={`font-bold text-primary ${isAr ? "font-arabic" : ""}`}>{isAr ? "البريد الإلكتروني" : "Email"}</div>
            <div className="text-xs text-muted-foreground" dir="ltr">{mail}</div>
          </a>
          <a
            href="#contact"
            className="group flex flex-col items-center gap-3 p-7 rounded-2xl border border-border/60 bg-card hover:border-primary/60 hover:shadow-elegant transition-all"
          >
            <span className="w-12 h-12 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </span>
            <div className={`font-bold text-primary ${isAr ? "font-arabic" : ""}`}>{isAr ? "احجز مكالمة" : "Schedule a call"}</div>
            <div className="text-xs text-muted-foreground" dir="ltr">Free · Private</div>
          </a>
        </div>

        <p className={`mt-8 text-xs text-muted-foreground ${isAr ? "font-arabic" : ""}`}>
          {isAr ? "بياناتك سرّية. لن تُعرض ولن تُباع." : "Your data is private — never displayed, never sold."}
        </p>
      </div>
    </section>
  );
}
